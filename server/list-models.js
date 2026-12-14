
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "../.env"),
    quiet: true
});

async function listModels() {

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("找不到 GEMINI_API_KEY");
    }

    console.log("==============================");
    console.log("正在查詢 Gemini AI 模型...");
    console.log("==============================");

    let pageToken = "";
    const models = [];

    do {

        const url = new URL(
            "https://generativelanguage.googleapis.com/v1beta/models"
        );

        url.searchParams.set("pageSize", "100");

        if (pageToken) {
            url.searchParams.set("pageToken", pageToken);
        }

        const response = await fetch(url, {
            headers: {
                "x-goog-api-key": apiKey
            },
            signal: AbortSignal.timeout(20000)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error?.message ||
                `HTTP ${response.status}`
            );
        }

        models.push(...(data.models || []));

        pageToken = data.nextPageToken || "";

    } while (pageToken);

    const availableModels = models.filter(model =>
        model.supportedGenerationMethods?.includes(
            "generateContent"
        )
    );

    console.log("");
    console.log("支援文字生成功能的模型：");
    console.log("");

    availableModels.forEach((model, index) => {

        console.log(
            `${index + 1}. ${model.name.replace(/^models\//, "")}`
        );

    });

    console.log("");
    console.log("==============================");
    console.log("目前設定的主要模型：");
    console.log(process.env.GEMINI_MODEL);
    console.log("==============================");
    console.log("模型清單查詢成功！");
}

listModels().catch(error => {

    console.error("模型查詢失敗：");
    console.error(error.message);

    process.exitCode = 1;

});
