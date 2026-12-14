
"use strict";

// =====================================
// Gemini AI 自動重試與備援模型服務
// =====================================

function sleep(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}


// =====================================
// 取得 Gemini 錯誤狀態碼
// =====================================

function getErrorStatus(error) {

    const candidates = [
        error?.status,
        error?.statusCode,
        error?.code,
        error?.response?.status,
        error?.error?.code
    ];

    for (const value of candidates) {

        const status = Number(value);

        if (
            Number.isInteger(status) &&
            status >= 400 &&
            status <= 599
        ) {
            return status;
        }
    }

    // 部分 SDK 錯誤會將 JSON 放在 message 中

    try {

        const parsed = JSON.parse(error.message);

        const status = Number(
            parsed?.error?.code
        );

        if (
            Number.isInteger(status) &&
            status >= 400 &&
            status <= 599
        ) {
            return status;
        }

    } catch {
        // 非 JSON 錯誤訊息
    }

    const message = String(
        error?.message || ""
    );

    if (/\bUNAVAILABLE\b/i.test(message)) {
        return 503;
    }

    if (/\bRESOURCE_EXHAUSTED\b/i.test(message)) {
        return 429;
    }

    if (/\bDEADLINE_EXCEEDED\b/i.test(message)) {
        return 504;
    }

    return 500;
}


// =====================================
// 判斷是否為暫時性錯誤
// =====================================

function isRetryableError(status) {

    return [
        429,
        500,
        502,
        503,
        504
    ].includes(status);

}


// =====================================
// 取得模型設定
// =====================================

function getGeminiConfig() {

    const primaryModel = (
        process.env.GEMINI_MODEL ||
        "gemini-3.5-flash-lite"
    ).trim();

    const fallbackModels = (
        process.env.GEMINI_FALLBACK_MODELS || ""
    )
        .split(",")
        .map(model => model.trim())
        .filter(Boolean);

    const models = [
        ...new Set([
            primaryModel,
            ...fallbackModels
        ])
    ].slice(0, 3);

    const retryCount = Number(
        process.env.GEMINI_RETRY_COUNT ?? 1
    );

    const retryDelayMs = Number(
        process.env.GEMINI_RETRY_DELAY_MS ?? 2000
    );

    return {

        primaryModel,

        models,

        retryCount:
            Number.isInteger(retryCount)
                ? Math.min(
                    Math.max(retryCount, 0),
                    1
                )
                : 1,

        retryDelayMs:
            Number.isFinite(retryDelayMs)
                ? Math.min(
                    Math.max(retryDelayMs, 0),
                    10000
                )
                : 2000

    };

}


// =====================================
// Gemini 行程生成核心功能
// =====================================

async function generateWithFallback(
    ai,
    prompt,
    options = {}
) {

    if (
        typeof prompt !== "string" ||
        !prompt.trim()
    ) {
        throw new Error("AI 提示詞不可為空");
    }

    const config = getGeminiConfig();

    const models =
        options.models || config.models;

    const retryCount =
        options.retryCount ?? config.retryCount;

    const retryDelayMs =
        options.retryDelayMs ?? config.retryDelayMs;

    const attempts = [];

    let lastError = null;

    console.log("==============================");
    console.log("[Gemini] 開始生成 AI 內容");
    console.log("[Gemini] 模型順序：", models);
    console.log("==============================");

    for (
        let modelIndex = 0;
        modelIndex < models.length;
        modelIndex++
    ) {

        const model = models[modelIndex];

        // 只有主要模型允許額外重試

        const maxAttempts =
            modelIndex === 0
                ? retryCount + 1
                : 1;

        for (
            let attempt = 1;
            attempt <= maxAttempts;
            attempt++
        ) {

            const startedAt = Date.now();

            console.log(
                `[Gemini] 使用模型：${model}`
            );

            console.log(
                `[Gemini] 嘗試次數：${attempt}/${maxAttempts}`
            );

            try {

                const response =
                    await ai.models.generateContent({

                        model,

                        contents: prompt,

                        config: {
                            httpOptions: {
                                timeout: 45000
                            }
                        }

                    });

                const text = response.text;

                if (
                    typeof text !== "string" ||
                    !text.trim()
                ) {

                    const emptyError = new Error(
                        "AI 沒有回傳文字內容"
                    );

                    emptyError.status = 502;

                    throw emptyError;

                }

                attempts.push({

                    model,

                    attempt,

                    success: true,

                    durationMs:
                        Date.now() - startedAt

                });

                console.log(
                    `[Gemini] 生成成功：${model}`
                );

                return {

                    text: text.trim(),

                    model,

                    fallbackUsed:
                        modelIndex > 0,

                    attemptCount:
                        attempts.length,

                    attempts

                };

            } catch (error) {

                const status =
                    getErrorStatus(error);

                lastError = error;

                attempts.push({

                    model,

                    attempt,

                    success: false,

                    status,

                    durationMs:
                        Date.now() - startedAt

                });

                console.warn(
                    `[Gemini] 模型失敗：${model}`
                );

                console.warn(
                    `[Gemini] HTTP 狀態：${status}`
                );

                // API Key、權限或請求格式錯誤
                // 不應持續呼叫其他模型

                if (
                    !isRetryableError(status) &&
                    status !== 404
                ) {

                    const fatalError = new Error(
                        "Gemini API 發生非暫時性錯誤"
                    );

                    fatalError.status = status;
                    fatalError.attempts = attempts;

                    throw fatalError;

                }

                // 429 直接切換模型
                // 404 代表目前模型可能無法使用

                if (
                    status === 429 ||
                    status === 404
                ) {
                    break;
                }

                // 主要模型遇到暫時性錯誤時重試

                if (attempt < maxAttempts) {

                    console.log(
                        `[Gemini] 等待 ${retryDelayMs} ms 後重試`
                    );

                    await sleep(retryDelayMs);

                }

            }

        }

        if (modelIndex < models.length - 1) {

            console.log(
                `[Gemini] 切換備援模型：${models[modelIndex + 1]}`
            );

        }

    }

    // 所有模型均失敗

    const finalError = new Error(
        "所有 Gemini AI 模型暫時無法提供服務"
    );

    const lastStatus =
        getErrorStatus(lastError);

    finalError.status =
        lastStatus === 429 ? 429 : 503;

    finalError.attempts = attempts;

    throw finalError;

}


module.exports = {

    getGeminiConfig,

    getErrorStatus,

    isRetryableError,

    generateWithFallback

};
