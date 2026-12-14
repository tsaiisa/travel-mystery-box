const express = require("express");
const hardwareRoutes = require("./hardwareRoutes");
const systemRoutes = require("./systemRoutes");
const path = require("path");
const cors = require("cors");
const {
    generateWithFallback,
    getErrorStatus
} = require("./geminiService");
const {
    aiRateLimiter,
    securityHeaders
} = require("./securityMiddleware");
require("dotenv").config({
  path: path.join(__dirname, "../.env")
});

const app = express();
// 關閉 Express 框架識別標頭
app.disable("x-powered-by");
app.use(securityHeaders);
const PORT = process.env.PORT || 3001;

// 允許接收 JSON 資料
app.use(
    express.json({
        limit: "100kb"
    })
);
app.use("/api/hardware", hardwareRoutes);
app.use("/api/system", systemRoutes);
app.use(cors());

// 載入前端網站
app.use(express.static(
  path.join(__dirname, "../public")
));

// 測試伺服器是否正常運作
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Travel Mystery Box 伺服器運作正常！"
  });
});


// =====================================
// Gemini AI 旅遊行程生成 API
// =====================================

app.post(
    "/api/ai/itinerary",
    aiRateLimiter,
    async (req, res) => {

    try {

        const {
            destination,
            departure,
            budget,
            days,
            people,
            transport,
            style,
            attractions,
            estimatedBudget
        } = req.body;

        // 檢查必要資料
        if (
            typeof destination !== "string" ||
            !destination.trim() ||
            !Number.isInteger(days) ||
            days < 1 ||
            days > 4 ||
            !Number.isInteger(people) ||
            people < 1 ||
            people > 5 ||
            !Number.isFinite(budget) ||
            budget <= 0
        ) {

            return res.status(400).json({
                success: false,
                message: "旅行條件不完整或格式錯誤"
            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {

            throw new Error(
                "找不到 Gemini API Key"
            );
        }

        const { GoogleGenAI } =
            await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: apiKey
        });

        const budgetText =
            budget === 999999
            ? "不限預算"
            : `每人新台幣 ${budget} 元`;

        const prompt = `
你是一位專業的台灣旅遊行程規劃助手。

請使用繁體中文，根據以下旅行條件，
生成一份實用、有趣且個人化的旅行行程。

【使用者旅行條件】

出發地：${departure}
目的地：${destination}
旅行天數：${days} 天
旅行人數：${people} 人
旅行預算：${budgetText}
交通方式：${transport}
旅行風格：${style}

【系統推薦景點】

${Array.isArray(attractions)
    ? attractions.join("、")
    : "由 AI 推薦"}

【系統預估每人費用】

${estimatedBudget?.total ?? "尚未估算"} 元

【行程規劃要求】

1. 必須安排完整的 ${days} 天行程。
2. 每天安排早上、中午、下午及晚上。
3. 包含建議時間、景點及活動。
4. 推薦當地特色美食。
5. 提供景點之間的交通建議。
6. 盡量減少不必要的長途移動。
7. 依照使用者的交通方式規劃。
8. 提供每人旅遊費用估算。
9. 設計一項有趣且安全的旅行驚喜任務。
10. 盡量符合使用者的旅遊預算。
11. 考慮出發及返程所需時間。
12. 不要捏造即時票價、營業時間、
    交通班次或訂房資訊。
13. 無法確認的資訊請提醒使用者查證。
14. 若預算不足，請明確提醒。

【輸出格式】

旅行主題

第一天行程
早上：
中午：
下午：
晚上：

依照旅行天數繼續安排。

推薦美食

交通建議

住宿建議（若為多日旅行）

每人預算估算

旅行驚喜任務

旅行注意事項

請使用清楚的段落及純文字格式，
不要使用 Markdown 表格或大量特殊符號。
        `;

        console.log(
            "正在生成 AI 旅遊行程：",
            destination
        );

        const aiResult = await generateWithFallback(
            ai,
            prompt
        );

        const itinerary = aiResult.text;

        if (!itinerary) {

            throw new Error(
                "AI 沒有回傳行程內容"
            );
        }

        console.log(
            "AI 旅遊行程生成成功：",
            destination
        );

        res.json({

            success: true,

            destination: destination,

            model: aiResult.model,

            fallbackUsed: aiResult.fallbackUsed,

            attemptCount: aiResult.attemptCount,

            itinerary: itinerary

        });

    } catch (error) {

        console.error(
            "AI 行程生成失敗：",
            error.message
        );

        const status = getErrorStatus(error);

        if (status === 503 || status === 429) {

            return res.status(status).json({

                success: false,

                message:
                    "主要與備援 AI 模型目前皆無法提供服務，請稍後再試。"

            });

        }

        res.status(500).json({

            success: false,

            message: "AI 行程生成失敗，請稍後再試。"

        });
    }
});


// =====================================
// 景點座標查詢 API
// =====================================

const geocodeFs = require("fs");

const geocodeCachePath = path.join(
    __dirname,
    "geocode-cache.json"
);

// Nominatim 查詢快取

let geocodeCache = {};

try {

    if (geocodeFs.existsSync(geocodeCachePath)) {

        geocodeCache = JSON.parse(
            geocodeFs.readFileSync(
                geocodeCachePath,
                "utf8"
            )
        );
    }

} catch (error) {

    console.error("座標快取讀取失敗：", error.message);
}

// 儲存座標快取

function saveGeocodeCache() {

    try {

        geocodeFs.writeFileSync(
            geocodeCachePath,
            JSON.stringify(geocodeCache, null, 2),
            "utf8"
        );

    } catch (error) {

        console.error(
            "座標快取儲存失敗：",
            error.message
        );
    }
}

// 建立查詢佇列，避免同時發送大量請求

let geocodeQueue = Promise.resolve();

let lastGeocodeRequest = 0;

function queueGeocode(task) {

    const next = geocodeQueue.then(async () => {

        const elapsed =
            Date.now() - lastGeocodeRequest;

        const wait =
            Math.max(0, 1200 - elapsed);

        if (wait > 0) {

            await new Promise(resolve =>
                setTimeout(resolve, wait)
            );
        }

        lastGeocodeRequest = Date.now();

        return task();
    });

    geocodeQueue = next.catch(() => {});

    return next;
}

// 查詢景點座標

app.get("/api/geocode", async (req, res) => {

    try {

        const name = String(
            req.query.name || ""
        ).trim();

        const city = String(
            req.query.city || ""
        ).trim();

        if (
            !name ||
            !city ||
            name.length > 100 ||
            city.length > 20
        ) {

            return res.status(400).json({

                success: false,

                message: "請提供正確的景點及縣市名稱"

            });
        }

        const cacheKey = `${city}-${name}`;

        // 檢查是否曾經查詢過

        if (
            Object.hasOwn(geocodeCache, cacheKey)
        ) {

            return res.json({

                success: true,

                cached: true,

                data: geocodeCache[cacheKey]

            });
        }

        const result = await queueGeocode(async () => {

            // 進入佇列後再次檢查快取

            if (
                Object.hasOwn(geocodeCache, cacheKey)
            ) {

                return geocodeCache[cacheKey];
            }

            const params = new URLSearchParams({

                q: `${name} ${city} 台灣`,

                format: "jsonv2",

                limit: "1",

                countrycodes: "tw",

                "accept-language": "zh-TW"

            });

            const url =
                "https://nominatim.openstreetmap.org/search?" +
                params.toString();

            console.log(
                "正在查詢景點座標：",
                city,
                name
            );

            const response = await fetch(url, {

                headers: {

                    "User-Agent":
                        "TravelMysteryBox-StudentProject/1.0",

                    "Accept": "application/json"

                },

                signal: AbortSignal.timeout(15000)

            });

            if (!response.ok) {

                throw new Error(
                    `Nominatim HTTP ${response.status}`
                );
            }

            const data = await response.json();

            // 找不到景點

            if (!Array.isArray(data) || data.length === 0) {

                return null;
            }

            const place = data[0];

            const latitude = Number(place.lat);

            const longitude = Number(place.lon);

            if (
                !Number.isFinite(latitude) ||
                !Number.isFinite(longitude)
            ) {

                return null;
            }

            const location = {

                name: name,

                city: city,

                lat: latitude,

                lng: longitude,

                address: place.display_name || "",

                osmId: place.osm_id || null

            };

            // 儲存成功查詢的結果

            geocodeCache[cacheKey] = location;

            saveGeocodeCache();

            return location;
        });

        res.json({

            success: true,

            cached: false,

            data: result

        });

    } catch (error) {

        console.error(
            "景點座標查詢失敗：",
            error.message
        );

        res.status(502).json({

            success: false,

            message: "暫時無法取得景點座標"

        });
    }
});

// =====================================
// AI 每日行程景點提取 API
// =====================================

app.post("/api/ai/attractions", async (req, res) => {

    try {

        const {
            itinerary,
            destination,
            days
        } = req.body;

        if (
            typeof itinerary !== "string" ||
            !itinerary.trim() ||
            itinerary.length > 30000 ||
            typeof destination !== "string" ||
            !destination.trim() ||
            !Number.isInteger(days) ||
            days < 1 ||
            days > 4
        ) {

            return res.status(400).json({

                success: false,

                message: "AI 行程資料不完整"

            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {

            throw new Error("找不到 Gemini API Key");
        }

        const { GoogleGenAI } =
            await import("@google/genai");

        const ai = new GoogleGenAI({

            apiKey: apiKey

        });

        const prompt = `
你是一位台灣旅遊行程資料整理助手。

請從以下旅遊行程中提取每日實際安排造訪的景點。

目的地：${destination}
旅行天數：${days} 天

【原始旅行行程】

${itinerary}

【提取規則】

1. 依照每天的造訪順序排列景點。
2. 使用繁體中文及完整景點名稱。
3. 只提取原始行程中確實安排的景點。
4. 不可以自行新增景點。
5. 不要提取交通工具、車站轉乘或返程地點。
6. 不要提取沒有明確名稱的餐廳或住宿。
7. 每天最多提取 6 個景點。
8. 同一天不要重複相同景點。
9. city 必須填寫景點實際所在的台灣縣市。
10. 不要自行捏造經緯度。
11. 若有多個備選行程，只選擇其中一個，
    不要將互斥的備選景點全部加入。
12. 若沒有明確景點，該天 places 回傳空陣列。
13. 請回傳完整的 ${days} 天資料。

只回傳以下 JSON 格式：

{
    "days": [
        {
            "day": 1,
            "title": "第一天旅行主題",
            "places": [
                {
                    "name": "景點名稱",
                    "city": "所在縣市"
                }
            ]
        }
    ]
}
        `;

        console.log(

            "正在提取 AI 行程景點：",

            destination

        );

        const response =
            await ai.models.generateContent({

                model: process.env.GEMINI_MODEL,

                contents: prompt,

                config: {

                    responseMimeType: "application/json"

                }

            });

        if (!response.text) {

            throw new Error("AI 未回傳景點資料");
        }

        const parsed = JSON.parse(response.text);

        if (!Array.isArray(parsed.days)) {

            throw new Error("AI 景點格式錯誤");
        }

        // 整理及驗證 AI 回傳資料

        const validDays = [];

        for (let day = 1; day <= days; day++) {

            const item = parsed.days.find(
                entry => entry?.day === day
            );

            const places = Array.isArray(item?.places)

                ? item.places.filter(place =>

                    typeof place?.name === "string" &&
                    place.name.trim() &&
                    place.name.length <= 100 &&
                    typeof place.city === "string" &&
                    place.city.trim() &&
                    place.city.length <= 20

                ).slice(0, 6)

                : [];

            const uniquePlaces = new Map();

            places.forEach(place => {

                const name = place.name.trim();

                const city = place.city.trim();

                uniquePlaces.set(`${city}-${name}`, {

                    name,

                    city

                });
            });

            validDays.push({

                day,

                title: typeof item?.title === "string"

                    ? item.title.slice(0, 100)

                    : `第 ${day} 天`,

                places: [...uniquePlaces.values()]

            });
        }

        console.log(

            "AI 行程景點提取成功：",

            validDays

        );

        res.json({

            success: true,

            days: validDays

        });

    } catch (error) {

        console.error(

            "AI 景點提取失敗：",

            error.message

        );

        res.status(500).json({

            success: false,

            message: "暫時無法整理 AI 行程景點，請稍後再試。"

        });
    }
});

// =====================================
// Open-Meteo 天氣資訊 API
// =====================================

// 天氣資料快取

const weatherCache = new Map();

// 快取有效時間：10 分鐘

const WEATHER_CACHE_TIME = 10 * 60 * 1000;

app.get("/api/weather", async (req, res) => {

    try {

        const lat = Number(req.query.lat);

        const lng = Number(req.query.lng);

        // 檢查座標

        if (
            !req.query.lat ||
            !req.query.lng ||
            !Number.isFinite(lat) ||
            !Number.isFinite(lng) ||
            lat < -90 ||
            lat > 90 ||
            lng < -180 ||
            lng > 180
        ) {

            return res.status(400).json({

                success: false,

                message: "請提供正確的經緯度"

            });
        }

        const cacheKey =
            `${lat.toFixed(3)},${lng.toFixed(3)}`;

        const cached = weatherCache.get(cacheKey);

        // 檢查快取是否仍有效

        if (
            cached &&
            Date.now() - cached.timestamp
                < WEATHER_CACHE_TIME
        ) {

            return res.json({

                success: true,

                cached: true,

                data: cached.data

            });
        }

        // 設定 Open-Meteo 查詢參數

        const params = new URLSearchParams({

            latitude: String(lat),

            longitude: String(lng),

            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "weather_code",
                "wind_speed_10m",
                "is_day"
            ].join(","),

            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "precipitation_probability_max",
                "sunrise",
                "sunset"
            ].join(","),

            timezone: "Asia/Taipei",

            forecast_days: "7",

            temperature_unit: "celsius",

            wind_speed_unit: "kmh"

        });

        const url =

            "https://api.open-meteo.com/v1/forecast?" +

            params.toString();

        console.log(

            "正在查詢天氣：",

            lat,

            lng

        );

        const response = await fetch(url, {

            signal: AbortSignal.timeout(15000)

        });

        if (!response.ok) {

            throw new Error(

                `Open-Meteo HTTP ${response.status}`

            );
        }

        const data = await response.json();

        if (!data.current || !data.daily) {

            throw new Error("天氣資料格式錯誤");
        }

        // 限制快取數量

        if (weatherCache.size >= 200) {

            const firstKey =
                weatherCache.keys().next().value;

            weatherCache.delete(firstKey);
        }

        // 儲存天氣快取

        weatherCache.set(cacheKey, {

            timestamp: Date.now(),

            data: data

        });

        res.json({

            success: true,

            cached: false,

            data: data

        });

    } catch (error) {

        console.error(

            "天氣查詢失敗：",

            error.message

        );

        res.status(502).json({

            success: false,

            message: "暫時無法取得天氣資訊"

        });
    }
});

// 啟動伺服器
app.listen(PORT, "0.0.0.0", () => {
  console.log("==============================");
  console.log("Travel Mystery Box 啟動成功！");
  console.log(`網站：http://localhost:${PORT}`);
  console.log("==============================");
});