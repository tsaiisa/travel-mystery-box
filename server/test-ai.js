
const path = require("path");

require("dotenv").config({

    path: path.join(
        __dirname,
        "../.env"
    ),

    quiet: true

});

const {
    generateWithFallback,
    getGeminiConfig,
    getErrorStatus
} = require("./geminiService");


async function testAI() {

    console.log("==============================");
    console.log("Gemini AI 備援機制連線測試");
    console.log("==============================");

    const apiKey =
        process.env.GEMINI_API_KEY;

    if (!apiKey) {

        throw new Error(
            "找不到 Gemini API Key"
        );

    }

    const { GoogleGenAI } =
        await import("@google/genai");

    const ai = new GoogleGenAI({

        apiKey

    });

    const config = getGeminiConfig();

    console.log(
        "主要模型：",
        config.primaryModel
    );

    console.log(
        "備援模型：",
        config.models.slice(1)
    );

    console.log("");

    const result =
        await generateWithFallback(

            ai,

            "請使用繁體中文，以100字以內推薦一個台灣旅遊景點，並說明推薦原因。"

        );

    console.log("");
    console.log("==============================");
    console.log("Gemini AI 串接成功！");
    console.log("==============================");

    console.log(
        "實際使用模型：",
        result.model
    );

    console.log(
        "是否使用備援：",
        result.fallbackUsed ? "是" : "否"
    );

    console.log(
        "總嘗試次數：",
        result.attemptCount
    );

    console.log("");
    console.log("AI 回傳內容：");
    console.log(result.text);

    console.log("");
    console.log("模型執行紀錄：");

    console.table(result.attempts);

}


testAI().catch(error => {

    console.error("");
    console.error("Gemini AI 串接失敗：");

    console.error(
        "HTTP 狀態：",
        getErrorStatus(error)
    );

    console.error(error.message);

    if (error.attempts) {

        console.table(error.attempts);

    }

    process.exitCode = 1;

});
