
// =====================================
// Travel Mystery Box 旅行盲盒
// 智慧篩選與預算估算系統
// =====================================

let lastDestination = null;

let isOpening = false;

let currentDestination = null;

let currentConditions = null;

let currentItinerary = null;

let isGeneratingAI = false;

let aiRequestId = 0;

let currentTripId = null;

// =====================================
// 旅行地圖狀態
// =====================================

let travelMap = null;

let travelMapMarkers = null;

// 景點地圖狀態

let attractionMarkers = new Map();

let mapRequestId = 0;

let currentMapAttractions = [];

// =====================================
// AI 行程地圖狀態
// =====================================

let aiTravelMap = null;

let aiTravelMarkers = null;

let aiMapDays = [];

let selectedAIDay = "all";

let aiMapRequestId = 0;

let isGeneratingAIMap = false;

// =====================================
// 天氣資訊狀態
// =====================================

let currentWeather = null;

let weatherRequestId = 0;

let isLoadingWeather = false;

// 台灣地圖初始中心

const TAIWAN_CENTER = [23.7, 120.95];

// 台灣 22 縣市代表座標

const destinationCoordinates = {

    "台北": [25.0330, 121.5654],

    "新北": [25.0120, 121.4657],

    "基隆": [25.1276, 121.7392],

    "桃園": [24.9937, 121.3010],

    "新竹市": [24.8138, 120.9675],

    "新竹縣": [24.8387, 121.0177],

    "苗栗": [24.5602, 120.8214],

    "台中": [24.1477, 120.6736],

    "彰化": [24.0756, 120.5440],

    "南投": [23.9609, 120.9719],

    "雲林": [23.7092, 120.4313],

    "嘉義市": [23.4801, 120.4491],

    "嘉義縣": [23.4592, 120.2901],

    "台南": [22.9997, 120.2270],

    "高雄": [22.6273, 120.3014],

    "屏東": [22.6761, 120.4942],

    "宜蘭": [24.7570, 121.7530],

    "花蓮": [23.9911, 121.6112],

    "台東": [22.7554, 121.1500],

    "澎湖": [23.5655, 119.5793],

    "金門": [24.4320, 118.3171],

    "連江": [26.1505, 119.9499]

};


const FAVORITES_KEY = "travelMysteryFavorites";

const HISTORY_KEY = "travelMysteryHistory";

// 等待指定時間
function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// 彩色紙花特效
function launchConfetti() {

    const container =
        document.getElementById("confetti-container");

    container.replaceChildren();

    const colors = [
        "#f8d77b",
        "#a9cce8",
        "#f6c6c7",
        "#b8d8ba",
        "#c9b6e4",
        "#ffab76"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.backgroundColor =
            colors[
                Math.floor(Math.random() * colors.length)
            ];

        confetti.style.animationDuration =
            2 + Math.random() * 2 + "s";

        confetti.style.animationDelay =
            Math.random() * 0.6 + "s";

        container.appendChild(confetti);
    }

    setTimeout(() => {
        container.replaceChildren();
    }, 5000);
}

// 旅行盲盒開箱動畫
async function playOpeningAnimation(destination) {

    const overlay =
        document.getElementById("opening-overlay");

    const giftBox =
        document.getElementById("gift-box");

    const countdown =
        document.getElementById("opening-countdown");

    const title =
        document.getElementById("opening-title");

    const message =
        document.getElementById("opening-message");

    // 重設開箱畫面
    giftBox.textContent = "🎁";

    giftBox.classList.remove("revealed");

    title.textContent =
        "正在尋找你的命定旅程...";

    message.textContent =
        "正在準備你的旅行驚喜！";

    countdown.textContent = "3";

    overlay.classList.remove("hidden");

    // 開始倒數
    for (let i = 3; i >= 1; i--) {

        countdown.textContent = i;

        await sleep(1000);
    }

    // 揭曉目的地
    giftBox.textContent = "🎉";

    giftBox.classList.add("revealed");

    title.textContent = "恭喜開箱成功！";

    countdown.textContent = destination.name;

    message.textContent =
        "你的下一段冒險即將開始！";

    launchConfetti();

    await sleep(1500);

    overlay.classList.add("hidden");
}

// 各出發地所屬區域
const cityRegions = {
    "台北": "北部",
    "新北": "北部",
    "基隆": "北部",
    "桃園": "北部",
    "新竹": "北部",
    "新竹市": "北部",
    "新竹縣": "北部",
    "苗栗": "中部",
    "台中": "中部",
    "彰化": "中部",
    "南投": "中部",
    "雲林": "中部",
    "嘉義市": "南部",
    "嘉義縣": "南部",
    "台南": "南部",
    "高雄": "南部",
    "屏東": "南部",
    "宜蘭": "東部",
    "花蓮": "東部",
    "台東": "東部",
    "澎湖": "離島",
    "金門": "離島",
    "連江": "離島"
};

// 區域之間的交通費估算
// 金額為每人來回交通費基準
const transportMatrix = {
    "北部": {
        "北部": 300,
        "中部": 700,
        "南部": 1200,
        "東部": 900,
        "離島": 3500
    },

    "中部": {
        "北部": 700,
        "中部": 300,
        "南部": 700,
        "東部": 1200,
        "離島": 3500
    },

    "南部": {
        "北部": 1200,
        "中部": 700,
        "南部": 300,
        "東部": 900,
        "離島": 3000
    },

    "東部": {
        "北部": 900,
        "中部": 1200,
        "南部": 900,
        "東部": 500,
        "離島": 4500
    }
};

// 金額格式化
function formatMoney(amount) {
    return "NT$ " + Math.round(amount).toLocaleString("zh-TW");
}

// 讀取使用者條件


function getTravelConditions() {
    return {
        departure: document.getElementById("departure").value,

        budget: Number(document.getElementById("budget").value),

        days: Number(document.getElementById("days").value),

        people: Number(document.getElementById("people").value),

        transport: document.getElementById("transport").value,

        style: document.getElementById("style").value,

        travelDate: document.getElementById("travel-date").value || getTaiwanToday()
    };
}


// =====================================
// 交通費估算
// =====================================

function calculateTransport(destination, conditions) {

    const departureRegion =
        cityRegions[conditions.departure] || "北部";

    const destinationRegion = destination.region;

    const baseCost =
        transportMatrix[departureRegion]?.[destinationRegion]
        || 1000;

    let transportCost = baseCost;

    switch (conditions.transport) {

        case "大眾運輸":
            transportCost = baseCost;
            break;

        case "汽車":

            // 每輛汽車最多以四名旅客估算
            const cars = Math.ceil(conditions.people / 4);

            const totalCarCost =
                baseCost * 1.6 * cars;

            transportCost =
                totalCarCost / conditions.people;

            break;

        case "機車":
            transportCost = baseCost * 0.6;
            break;

        default:
            // 不限交通方式時，先採大眾運輸估算
            transportCost = baseCost;
    }

    // 加入每日當地交通費
    const localTransport =
        conditions.days * 100;

    return Math.round(
        transportCost + localTransport
    );
}

// =====================================
// 旅遊預算計算
// =====================================

function calculateBudget(destination, conditions) {

    const days = conditions.days;

    const nights = Math.max(days - 1, 0);

    const people = conditions.people;

    // 每人交通費
    const transport =
        calculateTransport(destination, conditions);

    // 每人餐飲費
    const food =
        destination.dailyFood * days;

    // 以兩人房為住宿估算基準
    const roomPrice =
        destination.accommodation * 2;

    const rooms = Math.ceil(people / 2);

    // 每人住宿費
    const hotel = Math.round(
        roomPrice * rooms * nights / people
    );

    // 每人景點及活動費
    const activity =
        destination.dailyActivity * days;

    // 每人總費用
    const total =
        transport + food + hotel + activity;

    return {
        transport,
        food,
        hotel,
        activity,
        total,
        groupTotal: total * people
    };
}

// =====================================
// 交通與天數適合度判斷
// =====================================

function isSuitable(destination, conditions) {

    const departureRegion =
        cityRegions[conditions.departure];

    // 離島至少安排三天
    if (destination.region === "離島") {

        if (conditions.days < 3) {
            return false;
        }

        // 暫時不支援汽車或機車跨海交通
        if (
            conditions.transport === "汽車" ||
            conditions.transport === "機車"
        ) {
            return false;
        }
    }

    // 一日遊避免距離過遠
    if (conditions.days === 1) {

        const baseCost =
            transportMatrix[departureRegion]?.[destination.region]
            || 1000;

        if (baseCost > 700) {
            return false;
        }
    }

    // 機車旅行避免跨區長途移動
    if (conditions.transport === "機車") {

        if (departureRegion !== destination.region) {
            return false;
        }
    }

    return true;
}

// =====================================
// 智慧條件篩選
// =====================================

function filterDestinations(conditions) {

    return travelDestinations
        .map(destination => {

            return {
                ...destination,

                estimatedBudget:
                    calculateBudget(destination, conditions)
            };

        })
        .filter(destination => {

            // 旅行風格
            const matchStyle =
                conditions.style === "不限" ||
                destination.styles.includes(conditions.style);

            // 預算限制
            const matchBudget =
                destination.estimatedBudget.total
                <= conditions.budget;

            // 避免抽到相同出發地
            const differentCity =
                destination.name !== conditions.departure &&
                !(
                    conditions.departure === "新竹" &&
                    destination.name.startsWith("新竹")
                );

            // 交通及天數適合度
            const suitable =
                isSuitable(destination, conditions);

            return (
                matchStyle &&
                matchBudget &&
                differentCity &&
                suitable
            );

        });
}

// =====================================
// 隨機抽選驚喜任務
// =====================================

function randomMission(destination) {

    const missions = destination.missions;

    const index = Math.floor(
        Math.random() * missions.length
    );

    return missions[index];
}

// =====================================
// 顯示抽選結果
// =====================================

function showResult(destination, conditions, count) {


    // 儲存目前抽選結果
    currentDestination = destination;

    currentConditions = { ...conditions };

    currentItinerary = null;
    resetAITravelMap();
    // 為每次抽選建立獨立的旅行編號

    currentTripId = globalThis.crypto?.randomUUID
        ? globalThis.crypto.randomUUID()
        : Date.now().toString(36) +
        Math.random().toString(36).slice(2);

    document.getElementById("favorite-message")
        .textContent = "";

    updateFavoriteButton();

    // 自動取得目的地天氣
    loadDestinationWeather(destination, conditions);

    // 自動更新訂房訂票平台
    renderBookingSection(destination, conditions);

    // 讓舊的 AI 請求失效
    aiRequestId++;

    isGeneratingAI = false;

    // 清除上一次的 AI 行程
    document.getElementById("ai-result")
        .classList.add("hidden");

    document.getElementById("ai-loading")
        .classList.add("hidden");

    document.getElementById("ai-error")
        .classList.add("hidden");

    document.getElementById("ai-itinerary")
        .textContent = "";

    const aiButton =
        document.getElementById("generate-ai-button");

    aiButton.disabled = false;

    aiButton.textContent =
        "✨ 生成我的 AI 旅行行程";

    const budget = destination.estimatedBudget;

    document.getElementById("destination-name")
        .textContent = destination.name;

    document.getElementById("destination-description")
        .textContent = destination.description;

    document.getElementById("candidate-count")
        .textContent =
        `共有 ${count} 個目的地符合你的旅行條件`;

    document.getElementById("total-budget")
        .textContent = formatMoney(budget.total);

    document.getElementById("transport-cost")
        .textContent = formatMoney(budget.transport);

    document.getElementById("food-cost")
        .textContent = formatMoney(budget.food);

    document.getElementById("hotel-cost")
        .textContent = formatMoney(budget.hotel);

    document.getElementById("activity-cost")
        .textContent = formatMoney(budget.activity);

    const remaining =
        conditions.budget - budget.total;

    document.getElementById("budget-status")
        .textContent =
        conditions.budget === 999999
        ? "✓ 不限預算"
        : `✓ 符合預算，預計剩餘 ${formatMoney(remaining)}`;

    const peopleLabel =
        conditions.people === 5
        ? "以 5 人為基準"
        : `${conditions.people} 人`;

    document.getElementById("group-budget")
        .textContent =
        `${peopleLabel}預估總費用：${formatMoney(budget.groupTotal)}`;

    // 顯示推薦景點
    const attractionsList =
        document.getElementById("attractions-list");

    attractionsList.replaceChildren();

    destination.attractions.forEach(attraction => {

        const link = document.createElement("a");

        link.className = "attraction-tag";

        link.textContent = "📍 " + attraction;

        link.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(destination.name + " " + attraction);

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        attractionsList.appendChild(link);

    });

    // 顯示隨機旅行任務
    document.getElementById("mission")
        .textContent = randomMission(destination);

    const result = document.getElementById("result");

    result.classList.remove("hidden");

    result.scrollIntoView({
        behavior: "smooth"
    });
    // 自動儲存這次盲盒抽選紀錄
    saveTravelHistory();
    // 更新旅行地圖
    updateTravelMap(destination);
}

// =====================================
// 旅行盲盒抽選
// =====================================


async function drawDestination() {
    // 避免重複點擊
    if (isOpening) {
        return;
    }
    // 讓上一次景點查詢結果失效
    mapRequestId++;
    // 清除上一趟旅行的 AI 地圖
    resetAITravelMap();
    // 清除上一趟旅行的天氣
    resetWeather();
    // 清除上一趟旅行的訂房訂票資料
    resetBookingSection();
    // 取消舊行程的顯示資格
    aiRequestId++;

    isGeneratingAI = false;

    currentDestination = null;

    currentConditions = null;

    currentItinerary = null;

    currentTripId = null;

    document.getElementById("ai-loading")
        .classList.add("hidden");

    document.getElementById("ai-result")
        .classList.add("hidden");

    document.getElementById("ai-error")
        .classList.add("hidden");
    const conditions = getTravelConditions();

    console.log("旅行條件：", conditions);

    let candidates =
        filterDestinations(conditions);

    const candidateCount = candidates.length;

    console.log(
        "符合條件的目的地：",
        candidates
    );

    // 沒有符合條件的目的地
    if (candidates.length === 0) {

        document.getElementById("result")
            .classList.add("hidden");

        alert(
            "目前沒有符合條件的旅遊目的地！\n\n" +
            "你可以嘗試：\n" +
            "1. 提高旅遊預算\n" +
            "2. 減少旅行天數\n" +
            "3. 調整交通方式\n" +
            "4. 選擇不限旅行風格"
        );

        return;
    }

    // 避免連續抽到相同目的地
    if (candidates.length > 1) {

        candidates = candidates.filter(
            destination =>
                destination.name !== lastDestination
        );
    }

    // 隨機抽選
    const randomIndex =
        Math.floor(Math.random() * candidates.length);

    const selected = candidates[randomIndex];

    const drawButton =
        document.getElementById("draw-button");

    const redrawButton =
        document.getElementById("redraw-button");

    // 鎖定抽選按鈕
    isOpening = true;

    drawButton.disabled = true;

    redrawButton.disabled = true;

    try {

        // 播放開箱動畫
        await playOpeningAnimation(selected);

        lastDestination = selected.name;

        // 顯示旅行結果
        showResult(
            selected,
            conditions,
            candidateCount
        );

        const result =
            document.getElementById("result");

        result.classList.remove("reveal-animation");

        void result.offsetWidth;

        result.classList.add("reveal-animation");
        // 回傳盲盒抽選成功
        return true;

    } catch (error) {
        console.error("開箱發生錯誤：", error);
        alert("開箱發生錯誤，請重新嘗試。");
        return false;
    } finally {

        // 恢復按鈕及關閉開箱視窗
        isOpening = false;

        drawButton.disabled = false;

        redrawButton.disabled = false;

        document.getElementById("opening-overlay")
            .classList.add("hidden");
    }
}

// =====================================
// 按鈕事件
// =====================================

// 一般旅行盲盒按鈕
document.getElementById("draw-button")
    .addEventListener("click", () => {

        openIntegratedTravelBox("web");

    });


// 重新抽選旅行盲盒按鈕
document.getElementById("redraw-button")
    .addEventListener("click", () => {

        openIntegratedTravelBox("web");

    });

console.log("Travel Mystery Box 前端載入成功！");

console.log("智慧篩選與預算估算系統啟動成功！");

// =====================================
// AI 自動生成旅行行程
// =====================================

async function generateAIItinerary() {

    if (isGeneratingAI || isOpening) {
        return;
    }

    if (!currentDestination || !currentConditions) {

        alert("請先抽選旅行目的地！");

        return;
    }

    const requestId = ++aiRequestId;

    const button =
        document.getElementById("generate-ai-button");

    const loading =
        document.getElementById("ai-loading");

    const result =
        document.getElementById("ai-result");

    const errorBox =
        document.getElementById("ai-error");

    const itinerary =
        document.getElementById("ai-itinerary");

    isGeneratingAI = true;
    // 重新生成 AI 行程時清除舊地圖
    resetAITravelMap();

    button.disabled = true;

    button.textContent =
        "✨ AI 正在規劃中...";

    loading.classList.remove("hidden");

    result.classList.add("hidden");

    errorBox.classList.add("hidden");

    try {

        const response = await fetch(
            "/api/ai/itinerary",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    destination:
                        currentDestination.name,

                    ...currentConditions,

                    attractions:
                        currentDestination.attractions,

                    estimatedBudget:
                        currentDestination.estimatedBudget

                })

            }
        );

        const data = await response.json();

        // 避免舊行程覆蓋新的抽選結果
        if (requestId !== aiRequestId) {
            return;
        }

        if (!response.ok || !data.success) {

            throw new Error(
                data.message || "AI 行程生成失敗"
            );
        }

        currentItinerary = data.itinerary;
        // 將 AI 行程同步至收藏及歷史紀錄

        updateSavedItinerary();

        itinerary.textContent = data.itinerary;

        result.classList.remove("hidden");

        button.textContent =
            "🔄 重新生成 AI 行程";

        result.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

        console.log(
            "AI 旅行行程生成成功！",
            data
        );
        return true;
    } catch (error) {

        if (requestId !== aiRequestId) {
            return;
        }

        console.error(
            "AI 行程生成錯誤：",
            error
        );

        errorBox.textContent =
            "AI 暫時無法生成行程：" +
            error.message +
            " 你仍然可以查看原本的推薦景點及預算。";

        errorBox.classList.remove("hidden");

        button.textContent =
            "🔄 再試一次";
        return false;
    } finally {

        if (requestId === aiRequestId) {

            loading.classList.add("hidden");

            button.disabled = false;

            isGeneratingAI = false;
        }
    }
}

// AI 行程生成按鈕事件

document.getElementById("generate-ai-button")
    .addEventListener(
        "click",
        generateAIItinerary
    );

// =====================================
// 收藏與歷史紀錄儲存系統
// =====================================

function loadRecords(key) {

    try {

        const data = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        return Array.isArray(data) ? data : [];

    } catch (error) {

        console.error("讀取旅行紀錄失敗：", error);

        return [];
    }
}

function saveRecords(key, records) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(records)
        );

        return true;

    } catch (error) {

        console.error("儲存旅行紀錄失敗：", error);

        alert("無法儲存旅行紀錄，可能是瀏覽器儲存空間不足。");

        return false;
    }
}

function createTripRecord() {

    if (!currentDestination || !currentConditions) {

        return null;
    }

    return {

        id: currentTripId,

        destination: currentDestination.name,

        description: currentDestination.description,

        conditions: { ...currentConditions },

        estimatedBudget:
            currentDestination.estimatedBudget,

        attractions:
            currentDestination.attractions || [],

        mission:
            document.getElementById("mission")
                ?.textContent || "",

        itinerary: currentItinerary || "",

        createdAt: new Date().toISOString()
    };
}

// 自動儲存抽選紀錄

function saveTravelHistory() {

    const record = createTripRecord();

    if (!record) return;

    const history = loadRecords(HISTORY_KEY);

    history.unshift(record);

    // 最多保留最近 100 筆紀錄

    saveRecords(
        HISTORY_KEY,
        history.slice(0, 100)
    );

    renderTravelRecords();
}

// 更新 AI 行程至歷史及收藏

function updateSavedItinerary() {

    if (!currentTripId) return;

    [HISTORY_KEY, FAVORITES_KEY].forEach(key => {

        const records = loadRecords(key);

        const index = records.findIndex(
            item => item.id === currentTripId
        );

        if (index !== -1) {

            records[index].itinerary =
                currentItinerary || "";

            saveRecords(key, records);
        }
    });

    renderTravelRecords();
}

// =====================================
// 收藏旅行計畫
// =====================================

function updateFavoriteButton() {

    const button =
        document.getElementById("favorite-button");

    const favorites =
        loadRecords(FAVORITES_KEY);

    const isFavorite = favorites.some(
        item => item.id === currentTripId
    );

    button.classList.toggle(
        "is-favorite",
        isFavorite
    );

    button.textContent = isFavorite
        ? "❤️ 已收藏這趟旅行"
        : "🤍 收藏這趟旅行";
}

function toggleFavorite() {

    if (isOpening) return;

    const record = createTripRecord();

    if (!record) {

        alert("請先抽選旅行目的地！");

        return;
    }

    let favorites =
        loadRecords(FAVORITES_KEY);

    const index = favorites.findIndex(
        item => item.id === record.id
    );

    const message =
        document.getElementById("favorite-message");

    if (index !== -1) {

        favorites.splice(index, 1);

        if (!saveRecords(FAVORITES_KEY, favorites)) {
            return;
        }

        message.textContent =
            "已取消收藏";

    } else {

        favorites.unshift(record);

        if (!saveRecords(FAVORITES_KEY, favorites)) {
            return;
        }

        message.textContent =
            "❤️ 已成功收藏這趟旅行！";
    }

    updateFavoriteButton();

    renderTravelRecords();
}

document.getElementById("favorite-button")
    .addEventListener("click", toggleFavorite);

// =====================================
// 顯示旅行紀錄卡片
// =====================================

function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function createRecordCard(record, type) {

    const card = document.createElement("article");

    card.className = "travel-record-card";

    const conditions = record.conditions || {};

    const budget = record.estimatedBudget || {};

    const date = new Date(
        record.createdAt
    ).toLocaleString("zh-TW");

    const price = Number.isFinite(budget.total)
        ? formatMoney(budget.total)
        : "尚未估算";

    card.innerHTML = `

        <div class="record-date">
            ${escapeHTML(date)}
        </div>

        <h3>
            📍 ${escapeHTML(record.destination)}
        </h3>

        <div class="record-info">

            🚩 出發地：
            ${escapeHTML(conditions.departure)}

            <br>

            📅 出發日期：
            ${escapeHTML(conditions.travelDate || "未設定")}

            <br>

            📅 天數：
            ${escapeHTML(conditions.days)} 天

            <br>

            👥 人數：
            ${escapeHTML(conditions.people)} 人

            <br>

            🚆 交通：
            ${escapeHTML(conditions.transport)}

            <br>

            🎨 風格：
            ${escapeHTML(conditions.style)}

            <br>

            ✨ AI 行程：
            ${record.itinerary
                ? "已生成"
                : "尚未生成"}

        </div>

        <div class="record-budget">

            ${escapeHTML(price)} / 人

        </div>

        <div class="record-actions">

            <button class="record-view-button"
                    type="button">

                查看行程

            </button>

            ${type === "history" ? `

                <button class="record-save-button"
                        type="button">

                    收藏

                </button>

            ` : ""}

            <button class="record-delete-button"
                    type="button">

                刪除

            </button>

        </div>

        <div class="record-details hidden"></div>

    `;

    // 查看完整旅行內容

    const viewButton =
        card.querySelector(".record-view-button");

    const details =
        card.querySelector(".record-details");

    viewButton.addEventListener("click", () => {

        const isHidden =
            details.classList.toggle("hidden");

        viewButton.textContent = isHidden
            ? "查看行程"
            : "收起行程";

        const attractions =
            Array.isArray(record.attractions)
                ? record.attractions.join("、")
                : "";

        details.textContent =

            `【目的地介紹】\n${record.description || ""}\n\n` +

            `【推薦景點】\n${attractions}\n\n` +

            `【旅行驚喜任務】\n${record.mission || "無"}\n\n` +

            `【AI 專屬行程】\n${record.itinerary || "尚未生成 AI 行程"}\n\n` +

            "※ AI 行程及費用僅供參考，出發前請再次確認。";
    });

    // 刪除紀錄

    card.querySelector(".record-delete-button")
        .addEventListener("click", () => {

            if (!confirm("確定要刪除這筆旅行紀錄嗎？")) {

                return;
            }

            const key = type === "favorite"
                ? FAVORITES_KEY
                : HISTORY_KEY;

            const records = loadRecords(key)
                .filter(item => item.id !== record.id);

            if (saveRecords(key, records)) {

                renderTravelRecords();

                updateFavoriteButton();
            }
        });

    // 從歷史紀錄加入收藏

    const saveButton =
        card.querySelector(".record-save-button");

    if (saveButton) {

        const alreadySaved =
            loadRecords(FAVORITES_KEY)
                .some(item => item.id === record.id);

        if (alreadySaved) {

            saveButton.textContent = "已收藏";

            saveButton.disabled = true;
        }

        saveButton.addEventListener("click", () => {

            const favorites =
                loadRecords(FAVORITES_KEY);

            if (favorites.some(
                item => item.id === record.id
            )) {

                return;
            }

            favorites.unshift(record);

            if (saveRecords(FAVORITES_KEY, favorites)) {

                renderTravelRecords();

                updateFavoriteButton();
            }
        });
    }

    return card;
}

// =====================================
// 更新旅行手帳畫面
// =====================================

function renderTravelRecords() {

    const favorites =
        loadRecords(FAVORITES_KEY);

    const history =
        loadRecords(HISTORY_KEY);

    document.getElementById("favorites-count")
        .textContent = favorites.length;

    document.getElementById("history-count")
        .textContent = history.length;

    const favoritesList =
        document.getElementById("favorites-list");

    const historyList =
        document.getElementById("history-list");

    favoritesList.innerHTML = "";

    historyList.innerHTML = "";

    // 顯示收藏

    if (favorites.length === 0) {

        favoritesList.innerHTML = `

            <div class="records-empty">

                <h3>🤍 還沒有收藏</h3>

                <p>
                    快去開啟旅行盲盒，
                    收藏喜歡的旅程吧！
                </p>

            </div>

        `;

    } else {

        favorites.forEach(record => {

            favoritesList.appendChild(
                createRecordCard(record, "favorite")
            );
        });
    }

    // 顯示歷史紀錄

    if (history.length === 0) {

        historyList.innerHTML = `

            <div class="records-empty">

                <h3>🕒 還沒有旅行紀錄</h3>

                <p>
                    每次開啟旅行盲盒，
                    都會留下專屬紀錄。
                </p>

            </div>

        `;

    } else {

        history.forEach(record => {

            historyList.appendChild(
                createRecordCard(record, "history")
            );
        });
    }

    document.getElementById("clear-history-button")
        .disabled = history.length === 0;
}

// =====================================
// 收藏與歷史紀錄頁籤
// =====================================

const favoritesTab =
    document.getElementById("favorites-tab");

const historyTab =
    document.getElementById("history-tab");

favoritesTab.addEventListener("click", () => {

    favoritesTab.classList.add("active");

    historyTab.classList.remove("active");

    document.getElementById("favorites-panel")
        .classList.remove("hidden");

    document.getElementById("history-panel")
        .classList.add("hidden");
});

historyTab.addEventListener("click", () => {

    historyTab.classList.add("active");

    favoritesTab.classList.remove("active");

    document.getElementById("history-panel")
        .classList.remove("hidden");

    document.getElementById("favorites-panel")
        .classList.add("hidden");
});

// 清除全部歷史紀錄

document.getElementById("clear-history-button")
    .addEventListener("click", () => {

        if (!confirm(
            "確定要清除全部歷史紀錄嗎？收藏的旅行不會被刪除。"
        )) {

            return;
        }

        if (saveRecords(HISTORY_KEY, [])) {

            renderTravelRecords();
        }
    });

// 網站載入時顯示已儲存的資料

renderTravelRecords();

// =====================================
// 初始化旅行地圖
// =====================================

function initTravelMap() {

    const mapElement =
        document.getElementById("travel-map");

    // 確認地圖容器存在

    if (!mapElement) return;

    // 確認 Leaflet 已載入

    if (typeof L === "undefined") {

        console.error("Leaflet 地圖套件尚未載入");

        document.getElementById("map-status")
            .textContent = "地圖載入失敗，請檢查網路連線。";

        return;
    }

    // 避免重複建立地圖

    if (travelMap) {

        travelMap.invalidateSize();

        return;
    }

    // 建立台灣地圖

    travelMap = L.map("travel-map")
        .setView(TAIWAN_CENTER, 7);

    // 載入 OpenStreetMap 圖資

    L.tileLayer(

        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',

            maxZoom: 19
        }

    ).addTo(travelMap);

    // 建立地圖標記圖層

    travelMapMarkers =
        L.layerGroup().addTo(travelMap);

    console.log("Travel Mystery Box 地圖初始化成功！");
}

// =====================================
// 建立自訂地圖標記
// =====================================

function createTravelMarkerIcon(type) {

    const icons = {

        destination: "🎁",

        attraction: "📍",

        ai: "✨"

    };

    return L.divIcon({

        className: "travel-marker",

        html: `
            <div class="travel-pin travel-pin-${type}">
                ${icons[type] || "📍"}
            </div>
        `,

        iconSize: [36, 36],

        iconAnchor: [18, 18],

        popupAnchor: [0, -18]

    });
}

// =====================================
// 更新旅行目的地地圖
// =====================================

function updateTravelMap(destination) {

    initTravelMap();

    if (!travelMap || !travelMapMarkers) {

        return;
    }

    // 清除上一次的地圖標記

    travelMapMarkers.clearLayers();
    // 清除舊景點的查詢與標記紀錄

    mapRequestId++;

    attractionMarkers.clear();

    currentMapAttractions = [];

    document.getElementById("map-attractions-list")
        .textContent = "";

    // 更新目的地名稱

    document.getElementById("map-destination-name")
        .textContent = destination.name;

    // 取得目的地座標

    const coordinates =
        destinationCoordinates[destination.name];

    if (!coordinates) {

        document.getElementById("map-status")
            .textContent = "目前沒有此目的地的座標資料。";

        travelMap.setView(TAIWAN_CENTER, 7);

        return;
    }

    // 建立 Google Maps 導航網址

    const navigationUrl =

        "https://www.google.com/maps/dir/?api=1&destination=" +

        encodeURIComponent(
            destination.name + " 台灣"
        );

    // 建立目的地標記

    const marker = L.marker(

        coordinates,

        {
            icon: createTravelMarkerIcon("destination")
        }

    ).addTo(travelMapMarkers);

    // 建立地圖資訊視窗

    marker.bindPopup(`

        <div class="travel-map-popup">

            <h3>
                🎁 ${escapeHTML(destination.name)}
            </h3>

            <p>
                ${escapeHTML(destination.description)}
            </p>

            <a href="${navigationUrl}"
               target="_blank"
               rel="noopener noreferrer">

                🧭 Google Maps 導航

            </a>

        </div>

    `);

    // 等待地圖容器完成顯示

    requestAnimationFrame(() => {

        travelMap.invalidateSize();

        travelMap.setView(coordinates, 12);

        marker.openPopup();

    });

    document.getElementById("map-status")
        .textContent =
            `已定位至 ${destination.name}，可點擊地圖標記查看資訊。`;

    console.log(

        "旅行地圖已更新：",

        destination.name,

        coordinates

    );
    // 自動載入推薦景點座標
    loadMapAttractions(destination);
}

// =====================================
// 地圖控制按鈕
// =====================================

// 查看全台灣

document.getElementById("reset-map-button")
    .addEventListener("click", () => {

        if (!travelMap) return;

        travelMap.closePopup();

        travelMap.setView(

            TAIWAN_CENTER,

            7

        );

    });

// 回到目前旅行目的地

document.getElementById("focus-map-button")
    .addEventListener("click", () => {

        if (!travelMap || !currentDestination) {

            return;
        }

        const coordinates =
            destinationCoordinates[
                currentDestination.name
            ];

        if (!coordinates) return;

        travelMap.setView(

            coordinates,

            12

        );

    });

// =====================================
// 取得景點座標
// =====================================

async function getAttractionCoordinates(name, city) {

    try {

        const params = new URLSearchParams({

            name: name,

            city: city

        });

        const response = await fetch(

            "/api/geocode?" + params.toString()

        );

        if (!response.ok) {

            throw new Error("景點座標 API 查詢失敗");
        }

        const result = await response.json();

        if (!result.success || !result.data) {

            return null;
        }

        return result.data;

    } catch (error) {

        console.error(
            "無法取得景點座標：",
            name,
            error
        );

        return null;
    }
}

// =====================================
// 建立 Google Maps 導航網址
// =====================================

function createNavigationUrl(name, city) {

    return (

        "https://www.google.com/maps/dir/?api=1&destination=" +

        encodeURIComponent(
            `${name} ${city} 台灣`
        )

    );
}

// =====================================
// 建立推薦景點地圖標記
// =====================================

function addAttractionMarker(
    location,
    type = "attraction"
) {

    if (!travelMap || !travelMapMarkers) {

        return null;
    }

    if (
        !location ||
        !Number.isFinite(location.lat) ||
        !Number.isFinite(location.lng)
    ) {

        return null;
    }

    const markerKey =
        `${location.city}-${location.name}`;

    // 避免重複建立相同景點標記

    if (attractionMarkers.has(markerKey)) {

        return attractionMarkers.get(markerKey);
    }

    const marker = L.marker(

        [location.lat, location.lng],

        {
            icon: createTravelMarkerIcon(type)
        }

    ).addTo(travelMapMarkers);

    const navigationUrl =
        createNavigationUrl(
            location.name,
            location.city
        );

    const label = type === "ai"
        ? "✨ AI 推薦景點"
        : "📍 系統推薦景點";

    marker.bindPopup(`

        <div class="travel-map-popup">

            <small>
                ${label}
            </small>

            <h3>
                ${escapeHTML(location.name)}
            </h3>

            <p>
                ${escapeHTML(
                    location.address || location.city
                )}
            </p>

            <a href="${escapeHTML(navigationUrl)}"
               target="_blank"
               rel="noopener noreferrer">

                🧭 Google Maps 導航

            </a>

        </div>

    `);

    attractionMarkers.set(
        markerKey,
        marker
    );

    return marker;
}

// =====================================
// 建立景點導航卡片
// =====================================

function createAttractionCard(
    name,
    city,
    index,
    location,
    marker
) {

    const card = document.createElement("div");

    card.className = "map-attraction-card";

    const navigationUrl =
        createNavigationUrl(name, city);

    const address = location
        ? location.address || city
        : "尚未取得座標，可使用 Google Maps 搜尋";

    card.innerHTML = `

        <div class="map-attraction-number">

            ${index + 1}

        </div>

        <div class="map-attraction-content">

            <h4>
                ${escapeHTML(name)}
            </h4>

            <p>
                ${escapeHTML(address)}
            </p>

        </div>

        <div class="map-attraction-actions">

            <button
                class="map-locate-button"
                type="button"
                ${marker ? "" : "disabled"}>

                📍 定位

            </button>

            <a class="map-navigation-button"
               href="${escapeHTML(navigationUrl)}"
               target="_blank"
               rel="noopener noreferrer">

                🧭 導航

            </a>

        </div>

    `;

    // 點擊定位按鈕

    const locateButton =
        card.querySelector(".map-locate-button");

    locateButton.addEventListener("click", () => {

        if (!travelMap || !marker || !location) {

            return;
        }

        travelMap.setView(

            [location.lat, location.lng],

            16

        );

        marker.openPopup();

        document.getElementById("travel-map")
            .scrollIntoView({

                behavior: "smooth",

                block: "center"

            });
    });

    return card;
}

// =====================================
// 載入推薦景點地圖
// =====================================

async function loadMapAttractions(destination) {

    const requestId = ++mapRequestId;

    const list =
        document.getElementById("map-attractions-list");

    const status =
        document.getElementById("map-status");

    const attractions = Array.isArray(
        destination.attractions
    )
        ? [...new Set(destination.attractions)]
        : [];

    currentMapAttractions = [];

    list.innerHTML = "";

    if (attractions.length === 0) {

        status.textContent =
            "目前沒有推薦景點資料。";

        return;
    }

    const progress = document.createElement("div");

    progress.className = "map-progress";

    progress.textContent =
        "正在查詢推薦景點座標...";

    list.appendChild(progress);

    const bounds = [];

    let successCount = 0;

    // 加入目的地代表座標

    const cityCoordinates =
        destinationCoordinates[destination.name];

    if (cityCoordinates) {

        bounds.push(cityCoordinates);
    }

    // 依序查詢景點

    for (let i = 0; i < attractions.length; i++) {

        if (requestId !== mapRequestId) {

            return;
        }

        const name = attractions[i];

        progress.textContent =

            `正在查詢 ${i + 1} / ${attractions.length}：${name}`;

        status.textContent =

            `正在取得 ${name} 的地圖座標...`;

        const location =
            await getAttractionCoordinates(

                name,

                destination.name

            );

        // 避免重新抽選後顯示舊景點

        if (requestId !== mapRequestId) {

            return;
        }

        let marker = null;

        if (location) {

            marker = addAttractionMarker(

                location,

                "attraction"

            );

            if (marker) {

                successCount++;

                currentMapAttractions.push(location);

                bounds.push([

                    location.lat,

                    location.lng

                ]);
            }
        }

        // 建立景點導航卡片

        const card = createAttractionCard(

            name,

            destination.name,

            i,

            location,

            marker

        );

        list.appendChild(card);
    }

    if (requestId !== mapRequestId) {

        return;
    }

    progress.textContent =

        `已完成 ${successCount} / ${attractions.length} 個景點定位`;

    status.textContent =

        `已載入 ${destination.name} 的推薦景點。` +

        (successCount < attractions.length

            ? " 部分景點尚未取得座標，仍可使用導航功能。"

            : " 點擊地圖標記即可查看詳細資訊。");

    // 標示地圖資料來源

    const sourceNote = document.createElement("p");

    sourceNote.className = "map-source-note";

    sourceNote.innerHTML = `
        景點座標來源：
        <a href="https://www.openstreetmap.org/copyright"
           target="_blank"
           rel="noopener noreferrer">
            © OpenStreetMap contributors
        </a>
        / Nominatim。
        座標及地址可能存在誤差，請於出發前確認。
    `;

    list.appendChild(sourceNote);

    // 自動調整地圖範圍

    if (travelMap && bounds.length > 1) {

        travelMap.closePopup();

        travelMap.fitBounds(bounds, {

            padding: [40, 40],

            maxZoom: 14

        });
    }

    console.log(

        "推薦景點地圖載入完成：",

        currentMapAttractions

    );
}

// =====================================
// 初始化 AI 行程地圖
// =====================================

function initAITravelMap() {

    const mapElement =
        document.getElementById("ai-travel-map");

    if (!mapElement) return false;

    if (typeof L === "undefined") {

        console.error("Leaflet 尚未載入");

        return false;
    }

    if (aiTravelMap) {

        aiTravelMap.invalidateSize();

        return true;
    }

    aiTravelMap = L.map("ai-travel-map")

        .setView(TAIWAN_CENTER, 7);

    L.tileLayer(

        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

        {

            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',

            maxZoom: 19

        }

    ).addTo(aiTravelMap);

    aiTravelMarkers =
        L.layerGroup().addTo(aiTravelMap);

    console.log("AI 行程地圖初始化成功！");

    return true;
}

// =====================================
// AI 景點編號標記
// =====================================

function createAINumberIcon(number) {

    return L.divIcon({

        className: "travel-marker",

        html: `
            <div class="ai-number-pin">
                ${Number(number)}
            </div>
        `,

        iconSize: [40, 40],

        iconAnchor: [20, 20],

        popupAnchor: [0, -20]

    });
}

function addAIMapMarker(place, day, index) {

    if (
        !aiTravelMap ||
        !aiTravelMarkers ||
        !place.location
    ) {

        return null;
    }

    const location = place.location;

    if (
        !Number.isFinite(location.lat) ||
        !Number.isFinite(location.lng)
    ) {

        return null;
    }

    const marker = L.marker(

        [location.lat, location.lng],

        {

            icon: createAINumberIcon(index + 1)

        }

    ).addTo(aiTravelMarkers);

    const navigationUrl =
        createNavigationUrl(

            place.name,

            place.city

        );

    marker.bindPopup(`

        <div class="travel-map-popup">

            <small>
                DAY ${day} · 第 ${index + 1} 站
            </small>

            <h3>
                ✨ ${escapeHTML(place.name)}
            </h3>

            <p>
                ${escapeHTML(
                    location.address || place.city
                )}
            </p>

            <a href="${escapeHTML(navigationUrl)}"
               target="_blank"
               rel="noopener noreferrer">

                🧭 Google Maps 導航

            </a>

        </div>

    `);

    return marker;
}

// =====================================
// 建立 AI 每日行程頁籤
// =====================================

function renderAIDayTabs() {

    const tabs =
        document.getElementById("ai-day-tabs");

    tabs.innerHTML = "";

    const options = [

        {

            value: "all",

            label: "全部行程"

        },

        ...aiMapDays.map(item => ({

            value: String(item.day),

            label: `DAY ${item.day}`

        }))

    ];

    options.forEach(option => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "ai-day-tab";

        button.textContent = option.label;

        button.classList.toggle(

            "active",

            selectedAIDay === option.value

        );

        button.addEventListener("click", () => {

            selectedAIDay = option.value;

            renderAIDayTabs();

            renderAITravelMap();

        });

        tabs.appendChild(button);
    });
}

// =====================================
// 建立每日 Google Maps 路線
// =====================================

function createDailyRouteUrl(places) {

    if (!Array.isArray(places) ||
        places.length === 0) {

        return null;
    }

    const locations = places.map(place =>

        `${place.name} ${place.city} 台灣`

    );

    if (locations.length === 1) {

        return createNavigationUrl(

            places[0].name,

            places[0].city

        );
    }

    const params = new URLSearchParams({

        api: "1",

        origin: locations[0],

        destination:
            locations[locations.length - 1]

    });

    const waypoints = locations.slice(1, -1);

    if (waypoints.length > 0) {

        params.set(

            "waypoints",

            waypoints.join("|")

        );
    }

    const transport =
        currentConditions?.transport;

    if (transport === "汽車") {

        params.set("travelmode", "driving");

    } else if (transport === "大眾運輸") {

        params.set("travelmode", "transit");

    } else if (transport === "機車") {

        params.set("travelmode", "two-wheeler");
    }

    return (

        "https://www.google.com/maps/dir/?" +

        params.toString()

    );
}

// =====================================
// 顯示 AI 行程地圖
// =====================================

function renderAITravelMap() {

    if (!initAITravelMap()) return;

    aiTravelMarkers.clearLayers();

    aiTravelMap.closePopup();

    const list = document.getElementById(

        "ai-map-attractions-list"

    );

    const routeActions = document.getElementById(

        "ai-route-actions"

    );

    const status = document.getElementById(

        "ai-map-status"

    );

    list.innerHTML = "";

    routeActions.innerHTML = "";

    const visibleDays = selectedAIDay === "all"

        ? aiMapDays

        : aiMapDays.filter(item =>

            String(item.day) === selectedAIDay

        );

    const bounds = [];

    let totalCount = 0;

    let locatedCount = 0;

    visibleDays.forEach(item => {

        const heading =
            document.createElement("div");

        heading.className = "ai-day-heading";

        heading.textContent =

            `DAY ${item.day}｜${item.title}`;

        list.appendChild(heading);

        if (item.places.length === 0) {

            const empty =
                document.createElement("p");

            empty.textContent =
                "這一天沒有可辨識的景點。";

            list.appendChild(empty);
        }

        item.places.forEach((place, index) => {

            totalCount++;

            const marker = addAIMapMarker(

                place,

                item.day,

                index

            );

            if (marker && place.location) {

                locatedCount++;

                bounds.push([

                    place.location.lat,

                    place.location.lng

                ]);
            }

            // 沿用 8-2 景點導航卡片

            const card = createAttractionCard(

                place.name,

                place.city,

                index,

                place.location,

                null

            );

            const locateButton =
                card.querySelector(
                    ".map-locate-button"
                );

            // 使用 AI 地圖進行定位

            locateButton.disabled = !marker;

            locateButton.addEventListener(

                "click",

                () => {

                    if (!marker || !place.location) {

                        return;
                    }

                    aiTravelMap.setView(

                        [

                            place.location.lat,

                            place.location.lng

                        ],

                        16

                    );

                    marker.openPopup();

                    document.getElementById(

                        "ai-travel-map"

                    ).scrollIntoView({

                        behavior: "smooth",

                        block: "center"

                    });
                }
            );

            list.appendChild(card);
        });

        // 建立每日路線導航按鈕

        const routeUrl =
            createDailyRouteUrl(item.places);

        if (routeUrl) {

            const routeButton =
                document.createElement("a");

            routeButton.className =
                "ai-route-button";

            routeButton.href = routeUrl;

            routeButton.target = "_blank";

            routeButton.rel =
                "noopener noreferrer";

            routeButton.textContent =

                `🧭 DAY ${item.day} Google Maps 導航`;

            routeActions.appendChild(routeButton);
        }
    });

    status.textContent =

        `已定位 ${locatedCount} / ${totalCount} 個 AI 行程景點。`;

    if (locatedCount < totalCount) {

        status.textContent +=

            " 部分景點尚未取得座標，仍可使用導航連結。";
    }

    requestAnimationFrame(() => {

        aiTravelMap.invalidateSize();

        if (bounds.length === 1) {

            aiTravelMap.setView(bounds[0], 15);

        } else if (bounds.length > 1) {

            aiTravelMap.fitBounds(bounds, {

                padding: [35, 35],

                maxZoom: 14

            });

        } else {

            const coordinates =
                destinationCoordinates[
                    currentDestination?.name
                ];

            aiTravelMap.setView(

                coordinates || TAIWAN_CENTER,

                coordinates ? 12 : 7

            );
        }
    });
}

// =====================================
// 自動生成 AI 行程地圖
// =====================================

async function generateAITravelMap() {

    if (
        isGeneratingAIMap ||
        isOpening ||
        isGeneratingAI
    ) {

        return;
    }

    if (
        !currentItinerary ||
        !currentDestination ||
        !currentConditions
    ) {

        alert("請先生成 AI 旅行行程！");

        return;
    }

    const requestId = ++aiMapRequestId;

    const button =
        document.getElementById(
            "generate-ai-map-button"
        );

    const loading =
        document.getElementById("ai-map-loading");

    const progress =
        document.getElementById("ai-map-progress");

    const content =
        document.getElementById("ai-map-content");

    const errorBox =
        document.getElementById("ai-map-error");

    isGeneratingAIMap = true;

    button.disabled = true;

    button.textContent =
        "✨ 正在生成 AI 地圖...";

    loading.classList.remove("hidden");

    content.classList.add("hidden");

    errorBox.classList.add("hidden");

    progress.textContent =
        "正在整理每日旅行景點...";

    try {

        // 取得結構化的每日景點資料

        const response = await fetch(

            "/api/ai/attractions",

            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body: JSON.stringify({

                    itinerary: currentItinerary,

                    destination:
                        currentDestination.name,

                    days: currentConditions.days

                })
            }
        );

        const data = await response.json();

        if (requestId !== aiMapRequestId) {

            return;
        }

        if (
            !response.ok ||
            !data.success ||
            !Array.isArray(data.days)
        ) {

            throw new Error(

                data.message ||
                "AI 景點整理失敗"

            );
        }

        const total = data.days.reduce(

            (sum, item) =>

                sum + item.places.length,

            0

        );

        let completed = 0;

        const newDays = [];

        // 暫存本次已查詢過的景點

        const locationCache = new Map();

        // 依序取得每一天的景點座標

        for (const item of data.days) {

            const places = [];

            for (const place of item.places) {

                if (requestId !== aiMapRequestId) {

                    return;
                }

                progress.textContent =

                    `正在定位 ${completed + 1} / ${total}：${place.name}`;

                const key =

                    `${place.city}-${place.name}`;

                let location;

                if (locationCache.has(key)) {

                    location =
                        locationCache.get(key);

                } else {

                    location =
                        await getAttractionCoordinates(

                            place.name,

                            place.city

                        );

                    locationCache.set(

                        key,

                        location

                    );
                }

                if (requestId !== aiMapRequestId) {

                    return;
                }

                places.push({

                    ...place,

                    location: location || null

                });

                completed++;
            }

            newDays.push({

                day: item.day,

                title: item.title,

                places

            });
        }

        if (requestId !== aiMapRequestId) {

            return;
        }

        aiMapDays = newDays;

        selectedAIDay = "all";

        content.classList.remove("hidden");

        if (!initAITravelMap()) {

            throw new Error("AI 地圖初始化失敗");
        }

        renderAIDayTabs();

        renderAITravelMap();

        button.textContent =
            "🔄 重新生成 AI 行程地圖";

        console.log(

            "AI 行程地圖生成成功：",

            aiMapDays

        );

    } catch (error) {

        if (requestId !== aiMapRequestId) {

            return;
        }

        console.error(

            "AI 行程地圖生成失敗：",

            error

        );

        content.classList.add("hidden");

        errorBox.textContent =

            "AI 行程地圖生成失敗：" +

            error.message;

        errorBox.classList.remove("hidden");

        button.textContent = "🔄 再試一次";

    } finally {

        if (requestId === aiMapRequestId) {

            loading.classList.add("hidden");

            button.disabled = false;

            isGeneratingAIMap = false;
        }
    }
}

// AI 行程地圖按鈕事件

document.getElementById(

    "generate-ai-map-button"

).addEventListener(

    "click",

    generateAITravelMap

);

// =====================================
// 清除舊的 AI 行程地圖
// =====================================

function resetAITravelMap() {

    // 讓舊的非同步查詢失效

    aiMapRequestId++;

    isGeneratingAIMap = false;

    aiMapDays = [];

    selectedAIDay = "all";

    if (aiTravelMarkers) {

        aiTravelMarkers.clearLayers();
    }

    if (aiTravelMap) {

        aiTravelMap.closePopup();
    }

    document.getElementById("ai-day-tabs")

        .textContent = "";

    document.getElementById(
        "ai-map-attractions-list"
    ).textContent = "";

    document.getElementById(
        "ai-route-actions"
    ).textContent = "";

    document.getElementById("ai-map-status")

        .textContent = "";

    document.getElementById("ai-map-content")

        .classList.add("hidden");

    document.getElementById("ai-map-loading")

        .classList.add("hidden");

    document.getElementById("ai-map-error")

        .classList.add("hidden");

    const button =
        document.getElementById(
            "generate-ai-map-button"
        );

    button.disabled = false;

    button.textContent =
        "✨ 生成 AI 行程地圖";
}

// =====================================
// 初始化旅行日期
// =====================================


function getTaiwanToday() {
    const parts = new Intl.DateTimeFormat(
        "en-CA",
        {
            timeZone: "Asia/Taipei",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }
    ).formatToParts(new Date());

    const values = Object.fromEntries(
        parts.map(part => [
            part.type,
            part.value
        ])
    );

    return `${values.year}-${values.month}-${values.day}`;
}


function initTravelDate() {

    const input =
        document.getElementById("travel-date");

    const today = getTaiwanToday();

    input.min = today;

    if (!input.value || input.value < today) {

        input.value = today;
    }
}

initTravelDate();

// =====================================
// 天氣代碼轉換
// =====================================

function getWeatherInfo(code) {

    const weatherCodes = {

        0: ["☀️", "晴天"],

        1: ["🌤️", "大致晴朗"],

        2: ["⛅", "晴時多雲"],

        3: ["☁️", "陰天"],

        45: ["🌫️", "有霧"],

        48: ["🌫️", "霧凇"],

        51: ["🌦️", "小毛毛雨"],

        53: ["🌦️", "中度毛毛雨"],

        55: ["🌧️", "強毛毛雨"],

        56: ["🌧️", "輕度凍毛毛雨"],

        57: ["🌧️", "強凍毛毛雨"],

        61: ["🌧️", "小雨"],

        63: ["🌧️", "中雨"],

        65: ["🌧️", "大雨"],

        66: ["🌧️", "輕度凍雨"],

        67: ["🌧️", "強凍雨"],

        71: ["❄️", "小雪"],

        73: ["❄️", "中雪"],

        75: ["❄️", "大雪"],

        77: ["❄️", "雪粒"],

        80: ["🌦️", "小陣雨"],

        81: ["🌧️", "中度陣雨"],

        82: ["🌧️", "強陣雨"],

        85: ["🌨️", "小陣雪"],

        86: ["🌨️", "強陣雪"],

        95: ["⛈️", "雷雨"],

        96: ["⛈️", "雷雨伴隨冰雹"],

        99: ["⛈️", "雷雨伴隨強冰雹"]

    };

    const result =
        weatherCodes[code] || ["🌡️", "未知天氣"];

    return {

        icon: result[0],

        description: result[1]

    };
}

function formatWeatherValue(value, unit = "") {

    return Number.isFinite(value)

        ? `${Math.round(value)}${unit}`

        : "--";
}

// =====================================
// 計算旅行期間日期
// =====================================

function getTripDates(startDate, days) {

    const dates = [];

    const start = new Date(

        `${startDate}T00:00:00Z`

    );

    if (Number.isNaN(start.getTime())) {

        return dates;
    }

    for (let i = 0; i < days; i++) {

        const date = new Date(start);

        date.setUTCDate(

            date.getUTCDate() + i

        );

        dates.push(

            date.toISOString().slice(0, 10)

        );
    }

    return dates;
}

function getDailyWeather(data, date) {

    const daily = data?.daily;

    if (!daily || !Array.isArray(daily.time)) {

        return null;
    }

    const index = daily.time.indexOf(date);

    if (index === -1) return null;

    return {

        date: date,

        code: daily.weather_code?.[index],

        high: daily.temperature_2m_max?.[index],

        low: daily.temperature_2m_min?.[index],

        rain:
            daily.precipitation_probability_max?.[index],

        sunrise: daily.sunrise?.[index],

        sunset: daily.sunset?.[index]

    };
}

// =====================================
// 旅行天氣準備建議
// =====================================

function generateWeatherAdvice(tripWeather) {

    const advice = [];

    const available = tripWeather.filter(Boolean);

    if (available.length === 0) {

        return [

            "📅 旅行日期尚未有天氣預報，請接近出發日期時再次查詢。"

        ];
    }

    if (available.some(day =>

        Number.isFinite(day.rain) &&
        day.rain >= 60

    )) {

        advice.push(

            "☔ 建議攜帶雨傘、防水鞋及防水背包，並準備室內景點備案。"

        );
    }

    if (available.some(day =>

        Number.isFinite(day.high) &&
        day.high >= 30

    )) {

        advice.push(

            "☀️ 氣溫偏高，建議攜帶防曬用品、水壺及透氣衣物。"

        );
    }

    if (available.some(day =>

        Number.isFinite(day.low) &&
        day.low < 15

    )) {

        advice.push(

            "🧥 氣溫偏低，建議攜帶保暖外套及長袖衣物。"

        );
    }

    if (available.some(day =>

        Number.isFinite(day.high) &&
        Number.isFinite(day.low) &&
        day.high - day.low >= 8

    )) {

        advice.push(

            "🌡️ 日夜溫差較大，建議採用洋蔥式穿搭。"

        );
    }

    if (available.some(day =>

        [95, 96, 99].includes(day.code)

    )) {

        advice.push(

            "⛈️ 預報可能出現雷雨，請避免山區、水域及空曠地區活動，並留意官方氣象警報。"

        );
    }

    if (available.length < tripWeather.length) {

        advice.push(

            "📅 部分旅行日期尚未提供預報，請於出發前再次確認。"

        );
    }

    if (advice.length === 0) {

        advice.push(

            "🎒 目前沒有觸發特殊天氣提醒，建議攜帶水壺、薄外套及基本雨具。"

        );
    }

    advice.push(

        "📌 山區及海邊天氣可能與市區不同，出發前請確認實際景點天氣。"

    );

    return advice;
}

// =====================================
// 顯示旅行天氣資訊
// =====================================

function renderWeather(data, conditions) {

    const current = data.current;

    const daily = data.daily;

    const info =
        getWeatherInfo(current.weather_code);

    // 目前天氣

    document.getElementById("weather-icon")
        .textContent = info.icon;

    document.getElementById("weather-temperature")
        .textContent = formatWeatherValue(
            current.temperature_2m,
            "°C"
        );

    document.getElementById("weather-description")
        .textContent = info.description;

    document.getElementById("weather-feels-like")
        .textContent = formatWeatherValue(
            current.apparent_temperature,
            "°C"
        );

    document.getElementById("weather-humidity")
        .textContent = formatWeatherValue(
            current.relative_humidity_2m,
            "%"
        );

    document.getElementById("weather-wind")
        .textContent = formatWeatherValue(
            current.wind_speed_10m,
            " km/h"
        );

    // 計算旅行期間

    const tripDates = getTripDates(

        conditions.travelDate || getTaiwanToday(),

        conditions.days

    );

    // 未來七天天氣預報

    const forecast =
        document.getElementById("weather-forecast");

    forecast.innerHTML = "";

    daily.time.forEach(date => {

        const day = getDailyWeather(data, date);

        const weather = getWeatherInfo(day.code);

        const card = document.createElement("div");

        card.className = "weather-day-card";

        if (tripDates.includes(date)) {

            card.classList.add("trip-day");
        }

        card.innerHTML = `

            <div class="weather-day-date">

                ${escapeHTML(date.slice(5).replace("-", "/"))}

            </div>

            <div class="weather-day-icon">

                ${weather.icon}

            </div>

            <div class="weather-day-temp">

                ${formatWeatherValue(day.high, "°")}

                /

                ${formatWeatherValue(day.low, "°")}

            </div>

            <div class="weather-day-rain">

                💧 ${formatWeatherValue(day.rain, "%")}

            </div>

        `;

        forecast.appendChild(card);
    });

    // 顯示旅行期間天氣

    const tripList =
        document.getElementById("trip-weather-list");

    tripList.innerHTML = "";

    const tripWeather = tripDates.map(date =>

        getDailyWeather(data, date)

    );

    tripDates.forEach((date, index) => {

        const day = tripWeather[index];

        const card = document.createElement("div");

        card.className = "trip-weather-card";

        if (!day) {

            card.innerHTML = `

                <strong>

                    DAY ${index + 1}｜${escapeHTML(date)}

                </strong>

                <p class="trip-weather-warning">

                    尚未提供此日期的天氣預報。

                </p>

            `;

        } else {

            const weather =
                getWeatherInfo(day.code);

            card.innerHTML = `

                <strong>

                    DAY ${index + 1}｜${escapeHTML(date)}

                </strong>

                <br>

                ${weather.icon}

                ${weather.description}

                <br>

                🌡️ 氣溫：

                ${formatWeatherValue(day.low, "°C")}

                ～

                ${formatWeatherValue(day.high, "°C")}

                <br>

                💧 降雨機率：

                ${formatWeatherValue(day.rain, "%")}

                <br>

                🌅 日出：

                ${escapeHTML(day.sunrise?.slice(11, 16) || "--")}

                ｜🌇 日落：

                ${escapeHTML(day.sunset?.slice(11, 16) || "--")}

            `;
        }

        tripList.appendChild(card);
    });

    // 顯示旅行準備建議

    const adviceContent =
        document.getElementById(
            "weather-advice-content"
        );

    adviceContent.innerHTML = "";

    generateWeatherAdvice(tripWeather)
        .forEach(message => {

            const p = document.createElement("p");

            p.textContent = message;

            adviceContent.appendChild(p);
        });

    // 顯示天氣資料時間

    document.getElementById("weather-updated")
        .textContent =

            "天氣資料時間（台灣時間）：" +

            (current.time || "--").replace("T", " ");
}

// =====================================
// 自動取得目的地天氣
// =====================================

async function loadDestinationWeather(
    destination,
    conditions
) {

    const requestId = ++weatherRequestId;

    const loading =
        document.getElementById("weather-loading");

    const content =
        document.getElementById("weather-content");

    const errorBox =
        document.getElementById("weather-error");

    const button =
        document.getElementById(
            "refresh-weather-button"
        );

    document.getElementById("weather-destination")
        .textContent =

            `📍 ${destination.name}｜目的地天氣`;

    loading.classList.remove("hidden");

    content.classList.add("hidden");

    errorBox.classList.add("hidden");

    isLoadingWeather = true;

    button.disabled = true;

    button.textContent = "正在取得天氣...";

    currentWeather = null;

    try {

        // 沿用第八階段的縣市座標

        const coordinates =
            destinationCoordinates[destination.name];

        if (!coordinates) {

            throw new Error("找不到目的地座標");
        }

        const params = new URLSearchParams({

            lat: String(coordinates[0]),

            lng: String(coordinates[1])

        });

        const response = await fetch(

            "/api/weather?" + params.toString()

        );

        const result = await response.json();

        // 防止舊天氣覆蓋新目的地

        if (requestId !== weatherRequestId) {

            return;
        }

        if (
            !response.ok ||
            !result.success ||
            !result.data?.current ||
            !Array.isArray(result.data?.daily?.time)
        ) {

            throw new Error(

                result.message ||
                "天氣資訊取得失敗"

            );
        }

        currentWeather = result.data;

        renderWeather(

            currentWeather,

            conditions

        );

        content.classList.remove("hidden");

        console.log(

            "目的地天氣載入成功：",

            destination.name,

            currentWeather

        );

    } catch (error) {

        if (requestId !== weatherRequestId) {

            return;
        }

        console.error(

            "天氣載入失敗：",

            error

        );

        errorBox.textContent =

            "暫時無法取得天氣資訊：" +

            error.message;

        errorBox.classList.remove("hidden");

    } finally {

        if (requestId === weatherRequestId) {

            loading.classList.add("hidden");

            button.disabled = false;

            button.textContent =

                "🔄 更新天氣資訊";

            isLoadingWeather = false;
        }
    }
}

// =====================================
// 重置天氣資訊
// =====================================

function resetWeather() {

    weatherRequestId++;

    currentWeather = null;

    isLoadingWeather = false;

    document.getElementById("weather-content")
        .classList.add("hidden");

    document.getElementById("weather-loading")
        .classList.add("hidden");

    document.getElementById("weather-error")
        .classList.add("hidden");

    document.getElementById("weather-forecast")
        .textContent = "";

    document.getElementById("trip-weather-list")
        .textContent = "";

    document.getElementById("weather-advice-content")
        .textContent = "";

    document.getElementById("weather-destination")
        .textContent = "尚未選擇目的地";

    const button =
        document.getElementById(
            "refresh-weather-button"
        );

    button.disabled = false;

    button.textContent = "🔄 更新天氣資訊";
}

// =====================================
// 手動更新天氣
// =====================================

document.getElementById("refresh-weather-button")
    .addEventListener("click", () => {

        if (
            isLoadingWeather ||
            isOpening ||
            !currentDestination ||
            !currentConditions
        ) {

            return;
        }

        loadDestinationWeather(

            currentDestination,

            currentConditions

        );
    });

// =====================================
// 訂房訂票平台：目的地名稱對照
// =====================================

const bookingCityNames = {

    "台北": "Taipei",

    "新北": "New Taipei City",

    "基隆": "Keelung",

    "桃園": "Taoyuan",

    "新竹市": "Hsinchu City",

    "新竹縣": "Hsinchu County",

    "苗栗": "Miaoli",

    "台中": "Taichung",

    "彰化": "Changhua",

    "南投": "Nantou",

    "雲林": "Yunlin",

    "嘉義市": "Chiayi City",

    "嘉義縣": "Chiayi County",

    "台南": "Tainan",

    "高雄": "Kaohsiung",

    "屏東": "Pingtung",

    "宜蘭": "Yilan",

    "花蓮": "Hualien",

    "台東": "Taitung",

    "澎湖": "Penghu",

    "金門": "Kinmen",

    "連江": "Matsu Islands"

};

function getBookingCityName(destinationName) {

    return bookingCityNames[destinationName]
        || destinationName;
}

// =====================================
// 計算預訂日期
// =====================================

function getBookingDates(conditions) {

    const startDate =
        conditions.travelDate || getTaiwanToday();

    const days = Number(conditions.days);

    // 沿用第九階段的日期計算函式

    const tripDates = getTripDates(
        startDate,
        days
    );

    const endDate =
        tripDates[tripDates.length - 1]
        || startDate;

    return {

        checkIn: startDate,

        checkOut: endDate,

        startDate: startDate,

        endDate: endDate,

        nights: Math.max(0, days - 1)

    };
}

// =====================================
// 建立第三方平台預訂連結
// =====================================

function createBookingLinks(
    destination,
    conditions
) {

    const city = destination.name;

    const englishCity =
        getBookingCityName(city);

    const dates =
        getBookingDates(conditions);

    const people =
        Number(conditions.people);

    // 預設每間房安排兩人

    const rooms =
        Math.max(1, Math.ceil(people / 2));

    // ================================
    // Booking.com
    // ================================

    const bookingParams =
        new URLSearchParams({

            ss: `${englishCity}, Taiwan`,

            checkin: dates.checkIn,

            checkout: dates.checkOut,

            group_adults: String(people),

            group_children: "0",

            no_rooms: String(rooms)

        });

    const bookingUrl =
        "https://www.booking.com/searchresults.zh-tw.html?"
        + bookingParams.toString();

    // ================================
    // Agoda
    // ================================

    const agodaUrl =
        "https://www.agoda.com/zh-tw/";

    // ================================
    // 台灣高鐵
    // ================================

    const thsrUrl =
        "https://www.thsrc.com.tw/";

    // ================================
    // 台灣鐵路
    // ================================

    const railwayUrl =
        "https://www.railway.gov.tw/";

    // ================================
    // Klook
    // ================================

    const klookUrl =
        "https://www.klook.com/zh-TW/search/result/?query="
        + encodeURIComponent(city);

    // ================================
    // KKday
    // ================================

    const kkdayUrl =
        "https://www.kkday.com/zh-tw/product/productlist?keyword="
        + encodeURIComponent(city);

    // ================================
    // Google Maps 交通及租車搜尋
    // ================================

    const rentalUrl =
        "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(city + " 租車 台灣");

    const scooterUrl =
        "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(city + " 機車出租 台灣");

    const parkingUrl =
        "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(city + " 停車場 台灣");

    const airportUrl =
        "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(city + " 機場 台灣");

    const ferryUrl =
        "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(city + " 客運碼頭 台灣");

    return {

        booking: bookingUrl,

        agoda: agodaUrl,

        thsr: thsrUrl,

        railway: railwayUrl,

        klook: klookUrl,

        kkday: kkdayUrl,

        rental: rentalUrl,

        scooter: scooterUrl,

        parking: parkingUrl,

        airport: airportUrl,

        ferry: ferryUrl

    };
}

// =====================================
// 建立預訂平台卡片
// =====================================

function createBookingCard(platform) {

    const card =
        document.createElement("div");

    card.className =
        "booking-platform-card";

    const icon =
        document.createElement("div");

    icon.className =
        "booking-platform-icon";

    icon.textContent =
        platform.icon;

    const name =
        document.createElement("div");

    name.className =
        "booking-platform-name";

    name.textContent =
        platform.name;

    const tag =
        document.createElement("span");

    tag.className =
        "booking-platform-tag";

    tag.textContent =
        platform.tag;

    const description =
        document.createElement("p");

    description.className =
        "booking-platform-description";

    description.textContent =
        platform.description;

    const button =
        document.createElement("a");

    button.className =
        "booking-platform-button";

    button.href =
        platform.url;

    button.target =
        "_blank";

    button.rel =
        "noopener noreferrer";

    button.textContent =
        platform.buttonText || "前往平台 ↗";

    card.append(

        icon,

        name,

        tag,

        description,

        button

    );

    return card;
}

// =====================================
// 顯示住宿預訂平台
// =====================================

function renderHotelBooking(
    destination,
    conditions,
    links
) {

    const section =
        document.getElementById(
            "hotel-booking-section"
        );

    const list =
        document.getElementById(
            "hotel-booking-list"
        );

    const info =
        document.getElementById(
            "hotel-booking-info"
        );

    const dates =
        getBookingDates(conditions);

    list.innerHTML = "";

    // 一日遊不需要住宿

    if (dates.nights === 0) {

        section.classList.add("hidden");

        return;
    }

    section.classList.remove("hidden");

    info.textContent =

        `入住：${dates.checkIn} ｜ ` +

        `退房：${dates.checkOut} ｜ ` +

        `共 ${dates.nights} 晚`;

    const platforms = [

        {

            icon: "🏨",

            name: "Booking.com",

            tag: "自動帶入住宿條件",

            description:
                `搜尋${destination.name}的飯店、民宿及青年旅館。`,

            url: links.booking,

            buttonText: "搜尋住宿 ↗"

        },

        {

            icon: "🛏️",

            name: "Agoda",

            tag: "住宿價格比較",

            description:
                `前往 Agoda 搜尋${destination.name}住宿，並比較不同房型與價格。`,

            url: links.agoda,

            buttonText: "前往 Agoda ↗"

        }

    ];

    platforms.forEach(platform => {

        list.appendChild(

            createBookingCard(platform)

        );
    });
}

// =====================================
// 智慧交通訂票推薦
// =====================================

function renderTransportBooking(
    destination,
    conditions,
    links
) {

    const list =
        document.getElementById(
            "transport-booking-list"
        );

    const info =
        document.getElementById(
            "transport-booking-info"
        );

    list.innerHTML = "";

    const platforms = [];

    const transport =
        conditions.transport;

    const city =
        destination.name;

    const islandCities = [

        "澎湖",

        "金門",

        "連江"

    ];

    const isIsland =
        islandCities.includes(city);

    const highSpeedRailCities = [

        "台北",

        "新北",

        "桃園",

        "新竹市",

        "新竹縣",

        "苗栗",

        "台中",

        "彰化",

        "雲林",

        "嘉義市",

        "嘉義縣",

        "台南",

        "高雄"

    ];

    info.textContent =

        `出發地：${conditions.departure} → ` +

        `目的地：${city} ｜ ` +

        `交通方式：${transport}`;

    // ================================
    // 離島交通
    // ================================

    if (isIsland) {

        platforms.push({

            icon: "✈️",

            name: "機場交通資訊",

            tag: "離島交通",

            description:
                `查詢${city}的機場位置及相關交通資訊。`,

            url: links.airport,

            buttonText: "查詢機場 ↗"

        });

        platforms.push({

            icon: "🚢",

            name: "船班與碼頭資訊",

            tag: "離島交通",

            description:
                `查詢${city}的客運碼頭，船班須另外向營運業者確認。`,

            url: links.ferry,

            buttonText: "查詢碼頭 ↗"

        });

    } else {

        // ============================
        // 大眾運輸
        // ============================

        if (
            transport === "大眾運輸" ||
            transport === "不限"
        ) {

            if (
                highSpeedRailCities.includes(city)
            ) {

                platforms.push({

                    icon: "🚄",

                    name: "台灣高鐵",

                    tag: "快速城際交通",

                    description:
                        "查詢高鐵時刻、票價及車票，部分地區需另外轉乘。",

                    url: links.thsr,

                    buttonText: "前往高鐵 ↗"

                });
            }

            platforms.push({

                icon: "🚆",

                name: "台灣鐵路",

                tag: "鐵路交通",

                description:
                    "查詢台鐵時刻、票價及車票，請確認目的地附近車站。",

                url: links.railway,

                buttonText: "前往台鐵 ↗"

            });
        }
    }

    // ================================
    // 汽車交通
    // ================================

    if (
        transport === "汽車" ||
        transport === "不限"
    ) {

        platforms.push({

            icon: "🚗",

            name: "汽車租借",

            tag: "自駕旅行",

            description:
                `搜尋${city}附近的汽車租借服務。`,

            url: links.rental,

            buttonText: "搜尋租車 ↗"

        });
    }

    // ================================
    // 機車交通
    // ================================

    if (
        transport === "機車" ||
        transport === "不限"
    ) {

        platforms.push({

            icon: "🛵",

            name: "機車租借",

            tag: "自由探索",

            description:
                `搜尋${city}附近的機車租借服務。`,

            url: links.scooter,

            buttonText: "搜尋機車 ↗"

        });
    }

    // ================================
    // 停車資訊
    // ================================

    if (
        transport === "汽車" ||
        transport === "機車"
    ) {

        platforms.push({

            icon: "🅿️",

            name: "目的地停車場",

            tag: "停車資訊",

            description:
                `搜尋${city}的停車場及停車資訊。`,

            url: links.parking,

            buttonText: "搜尋停車場 ↗"

        });
    }

    platforms.forEach(platform => {

        list.appendChild(

            createBookingCard(platform)

        );
    });
}

// =====================================
// 景點門票與旅遊體驗
// =====================================

function renderActivityBooking(
    destination,
    conditions,
    links
) {

    const list =
        document.getElementById(
            "activity-booking-list"
        );

    list.innerHTML = "";

    const city =
        destination.name;

    const platforms = [

        {

            icon: "🎟️",

            name: "Klook",

            tag: "景點門票與特色體驗",

            description:
                `探索${city}的景點門票、旅遊活動及特色體驗。`,

            url: links.klook,

            buttonText: "探索 Klook ↗"

        },

        {

            icon: "🎒",

            name: "KKday",

            tag: "在地旅行體驗",

            description:
                `搜尋${city}的一日遊、文化體驗及特色旅遊行程。`,

            url: links.kkday,

            buttonText: "探索 KKday ↗"

        }

    ];

    platforms.forEach(platform => {

        list.appendChild(

            createBookingCard(platform)

        );
    });
}

// =====================================
// 更新完整訂房訂票資訊
// =====================================

function renderBookingSection(
    destination,
    conditions
) {

    if (!destination || !conditions) {

        return;
    }

    const section =
        document.getElementById(
            "booking-section"
        );

    const dates =
        getBookingDates(conditions);

    const links =
        createBookingLinks(
            destination,
            conditions
        );

    // 目的地

    document.getElementById(
        "booking-destination"
    ).textContent =

        `📍 ${destination.name}｜` +

        `${conditions.days} 天旅行`;

    // 出發日期

    document.getElementById(
        "booking-start-date"
    ).textContent =
        dates.startDate;

    // 返程日期

    document.getElementById(
        "booking-end-date"
    ).textContent =
        dates.endDate;

    // 旅行人數

    document.getElementById(
        "booking-people"
    ).textContent =
        `${conditions.people} 人`;

    // 住宿晚數

    document.getElementById(
        "booking-nights"
    ).textContent =

        dates.nights === 0

            ? "不需住宿"

            : `${dates.nights} 晚`;

    // 交通方式

    document.getElementById(
        "booking-transport"
    ).textContent =
        conditions.transport;

    // 每人預算

    document.getElementById(
        "booking-budget"
    ).textContent =

        conditions.budget === 999999

            ? "不限預算"

            : formatMoney(conditions.budget);

    // 顯示住宿平台

    renderHotelBooking(

        destination,

        conditions,

        links

    );

    // 顯示交通平台

    renderTransportBooking(

        destination,

        conditions,

        links

    );

    // 顯示旅遊體驗平台

    renderActivityBooking(

        destination,

        conditions,

        links

    );

    // 顯示完整預訂區域

    section.classList.remove("hidden");

    console.log(

        "訂房訂票平台整合成功：",

        {

            destination: destination.name,

            dates,

            people: conditions.people,

            transport: conditions.transport,

            links

        }
    );
}

// =====================================
// 清除舊的訂房訂票資訊
// =====================================

function resetBookingSection() {

    document.getElementById(
        "booking-section"
    ).classList.add("hidden");

    document.getElementById(
        "booking-destination"
    ).textContent =
        "📍 尚未選擇目的地";

    const summaryIds = [

        "booking-start-date",

        "booking-end-date",

        "booking-people",

        "booking-nights",

        "booking-transport",

        "booking-budget"

    ];

    summaryIds.forEach(id => {

        document.getElementById(id)
            .textContent = "--";

    });

    document.getElementById(
        "hotel-booking-info"
    ).textContent = "";

    document.getElementById(
        "transport-booking-info"
    ).textContent = "";

    document.getElementById(
        "hotel-booking-list"
    ).innerHTML = "";

    document.getElementById(
        "transport-booking-list"
    ).innerHTML = "";

    document.getElementById(
        "activity-booking-list"
    ).innerHTML = "";
}

// =========================================
// 11-4 旅行盲盒與 Raspberry Pi 硬體整合
// =========================================

// 防止整合流程重複執行
let isIntegratedOpening = false;

// =========================================
// 智慧盲盒 2.0 即時進度控制
// =========================================

let hwWorkflowStates = [
    "waiting",
    "waiting",
    "waiting",
    "waiting"
];


// 更新單一階段

function setHardwareWorkflowStep(
    step,
    state
) {

    if (step < 1 || step > 4) {
        return;
    }

    hwWorkflowStates[step - 1] = state;

    const card =
        document.getElementById(
            `hw-step-${step}`
        );

    const status =
        document.getElementById(
            `hw-step-status-${step}`
        );

    const statusText = {

        waiting: "等待中",

        active: "執行中",

        completed: "已完成",

        skipped: "已略過",

        failed: "執行失敗"

    };

    if (card) {

        card.classList.remove(
            "active",
            "completed",
            "skipped",
            "failed"
        );

        if (state !== "waiting") {

            card.classList.add(state);

        }

    }

    if (status) {

        status.textContent =
            statusText[state] || "等待中";

    }

    updateHardwareWorkflowProgress();

}


// 更新進度條

function updateHardwareWorkflowProgress() {

    const completedCount =
        hwWorkflowStates.filter(state =>

            state === "completed" ||
            state === "skipped"

        ).length;

    const progress = completedCount * 25;

    const bar =
        document.getElementById(
            "hw-progress-bar"
        );

    const percent =
        document.getElementById(
            "hw-progress-percent"
        );

    const track =
        document.getElementById(
            "hw-progress-track"
        );

    if (bar) {

        bar.style.width = `${progress}%`;

        bar.classList.toggle(
            "complete",
            progress === 100
        );

        bar.classList.toggle(
            "failed",
            hwWorkflowStates.includes("failed")
        );

    }

    if (percent) {

        percent.textContent = `${progress}%`;

    }

    if (track) {

        track.setAttribute(
            "aria-valuenow",
            String(progress)
        );

    }

}


// 重設四階段進度

function resetHardwareWorkflow() {

    for (let step = 1; step <= 4; step++) {

        setHardwareWorkflowStep(
            step,
            "waiting"
        );

    }

    const destinationBox =
        document.getElementById(
            "hw-workflow-destination"
        );

    const destinationName =
        document.getElementById(
            "hw-destination-name"
        );

    if (destinationBox) {

        destinationBox.hidden = true;

    }

    if (destinationName) {

        destinationName.textContent =
            "尚未抽選";

    }

}


// 顯示抽選目的地

function showHardwareWorkflowDestination(name) {

    const box =
        document.getElementById(
            "hw-workflow-destination"
        );

    const text =
        document.getElementById(
            "hw-destination-name"
        );

    if (text) {

        text.textContent = name;

    }

    if (box) {

        box.hidden = false;

    }

}


// 將目前執行階段標記為失敗

function failHardwareWorkflow() {

    const activeIndex =
        hwWorkflowStates.indexOf("active");

    if (activeIndex !== -1) {

        setHardwareWorkflowStep(
            activeIndex + 1,
            "failed"
        );

    }

}


// =========================================
// 更新硬體整合狀態
// =========================================

function updateHardwareIntegrationStatus(
    message,
    type = "idle"
) {

    const statusBox =
        document.getElementById(
            "hw-integration-status"
        );

    const hardwareButton =
        document.getElementById(
            "hw-trigger-button"
        );

    if (statusBox) {

        statusBox.textContent = message;

        statusBox.classList.remove(
            "processing",
            "success",
            "error"
        );

        if (type !== "idle") {

            statusBox.classList.add(type);

        }

    }

    if (hardwareButton) {

        hardwareButton.classList.toggle(
            "processing",
            type === "processing"
        );

    }

}


// =========================================
// 更新旅行盲盒按鈕狀態
// =========================================

function setIntegratedButtonsDisabled(disabled) {

    const buttonIds = [

        "draw-button",

        "redraw-button",

        "generate-ai-button"

    ];

    buttonIds.forEach(id => {

        const button =
            document.getElementById(id);

        if (button) {

            button.disabled = disabled;

        }

    });

}


// =========================================
// 統一旅行盲盒觸發流程
// =========================================


// =========================================
// 智慧旅行盲盒 2.0 統一觸發流程
// =========================================

async function openIntegratedTravelBox(
    source = "web"
) {

    // 防止重複觸發

    if (
        isIntegratedOpening ||
        isOpening ||
        isGeneratingAI
    ) {

        return false;

    }

    isIntegratedOpening = true;

    let hardwareTriggered = false;

    setIntegratedButtonsDisabled(true);

    resetHardwareWorkflow();

    window.TravelHardware?.syncButtons?.();

    try {

        // =================================
        // 第一階段：硬體裝置觸發
        // =================================

        setHardwareWorkflowStep(
            1,
            "active"
        );

        updateHardwareIntegrationStatus(

            "正在啟動 Raspberry Pi 虛擬硬體裝置...",

            "processing"

        );

        if (
            typeof window.TravelHardware?.trigger
                === "function"
        ) {

            try {

                hardwareTriggered =
                    await window.TravelHardware.trigger();

            } catch (error) {

                console.warn(
                    "[Integration] 硬體觸發失敗：",
                    error
                );

            }

        }

        if (hardwareTriggered) {

            setHardwareWorkflowStep(
                1,
                "completed"
            );

        } else if (source === "hardware") {

            setHardwareWorkflowStep(
                1,
                "failed"
            );

            updateHardwareIntegrationStatus(

                "虛擬硬體觸發失敗，請確認 API 連線。",

                "error"

            );

            return false;

        } else {

            setHardwareWorkflowStep(
                1,
                "skipped"
            );

        }


        // =================================
        // 第二階段：抽選旅行目的地
        // =================================

        setHardwareWorkflowStep(
            2,
            "active"
        );

        updateHardwareIntegrationStatus(

            hardwareTriggered

                ? "硬體觸發成功，正在抽選旅行目的地..."

                : "硬體暫時離線，正在使用一般網頁模式抽選...",

            "processing"

        );

        const drawSuccess =
            await drawDestination();

        if (
            drawSuccess !== true ||
            !currentDestination ||
            !currentConditions
        ) {

            setHardwareWorkflowStep(
                2,
                "failed"
            );

            updateHardwareIntegrationStatus(

                "目的地抽選失敗，請確認旅遊條件。",

                "error"

            );

            return false;

        }

        setHardwareWorkflowStep(
            2,
            "completed"
        );

        showHardwareWorkflowDestination(
            currentDestination.name
        );

        setIntegratedButtonsDisabled(true);


        // =================================
        // 第三階段：Gemini AI 行程生成
        // =================================

        setHardwareWorkflowStep(
            3,
            "active"
        );

        updateHardwareIntegrationStatus(

            `已抽中「${currentDestination.name}」，Gemini AI 正在生成專屬旅行行程...`,

            "processing"

        );

        const aiSuccess =
            await generateAIItinerary();

        if (
            aiSuccess !== true ||
            !currentItinerary
        ) {

            setHardwareWorkflowStep(
                3,
                "failed"
            );

            updateHardwareIntegrationStatus(

                `已抽中「${currentDestination.name}」，但 AI 行程生成失敗，請使用原本的 AI 按鈕重試。`,

                "error"

            );

            return false;

        }

        setHardwareWorkflowStep(
            3,
            "completed"
        );


        // =================================
        // 第四階段：旅行盲盒完成
        // =================================

        setHardwareWorkflowStep(
            4,
            "completed"
        );

        updateHardwareIntegrationStatus(

            hardwareTriggered

                ? `🎉 智慧旅行盲盒開啟成功！目的地：${currentDestination.name}，AI 行程已生成。`

                : `🎉 旅行盲盒開啟成功！目的地：${currentDestination.name}，AI 行程已生成，本次略過硬體觸發。`,

            "success"

        );

        console.log(
            "[Integration] 智慧盲盒 2.0 整合成功",
            {
                source,
                hardwareTriggered,
                destination:
                    currentDestination.name
            }
        );

        return true;

    } catch (error) {

        console.error(
            "[Integration] 整合失敗：",
            error
        );

        failHardwareWorkflow();

        updateHardwareIntegrationStatus(

            `旅行盲盒開啟失敗：${error.message}`,

            "error"

        );

        return false;

    } finally {

        isIntegratedOpening = false;

        setIntegratedButtonsDisabled(false);

        const aiButton =
            document.getElementById(
                "generate-ai-button"
            );

        if (aiButton) {

            aiButton.disabled =

                !currentDestination ||

                !currentConditions ||

                isGeneratingAI;

        }

        window.TravelHardware?.syncButtons?.();

    }

}



// =========================================
// 提供虛擬硬體模組呼叫
// =========================================

window.TravelBoxIntegration = {

    open: openIntegratedTravelBox,

    isBusy: function () {

        return (
            isIntegratedOpening ||
            isOpening ||
            isGeneratingAI
        );

    }

};


// =========================================
// 初始化整合狀態
// =========================================

updateHardwareIntegrationStatus(

    "準備就緒！可使用一般盲盒按鈕或虛擬 Raspberry Pi 按鈕開啟旅行盲盒。",

    "idle"

);

console.log(

    "[Integration] 旅行盲盒與 Raspberry Pi 整合模組載入成功！"

);
// =========================================
// 初始化智慧盲盒控制中心 2.0
// =========================================

function initHardwareWorkflowUI() {

    resetHardwareWorkflow();

    updateHardwareIntegrationStatus(

        "準備就緒！請使用一般盲盒按鈕或虛擬 Raspberry Pi 按鈕開啟旅行盲盒。",

        "idle"

    );

    console.log(
        "[Integration] 智慧盲盒控制中心 2.0 載入成功！"
    );

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initHardwareWorkflowUI
    );

} else {

    initHardwareWorkflowUI();

}