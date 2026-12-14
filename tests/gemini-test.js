
const assert = require("node:assert/strict");

const {
    generateWithFallback
} = require("../server/geminiService");

let passed = 0;
let failed = 0;

const options = {

    models: [
        "primary-model",
        "fallback-model-1",
        "fallback-model-2"
    ],

    retryCount: 1,

    retryDelayMs: 0

};


// =====================================
// 建立模擬 Gemini AI
// =====================================

function createMockAI(handler) {

    const calls = [];

    return {

        calls,

        models: {

            async generateContent(request) {

                calls.push(request.model);

                return handler(
                    request.model,
                    calls.length
                );

            }

        }

    };

}


function createError(status) {

    const error = new Error(
        `Mock Gemini HTTP ${status}`
    );

    error.status = status;

    return error;

}


async function test(name, callback) {

    try {

        await callback();

        passed++;

        console.log(`[PASS] ${name}`);

    } catch (error) {

        failed++;

        console.error(`[FAIL] ${name}`);

        console.error(error.message);

    }

}


// =====================================
// 測試案例
// =====================================

async function runTests() {

    console.log("==============================");
    console.log("Gemini Fallback Logic Test");
    console.log("==============================");


    // 1. 主要模型直接成功

    await test(
        "Primary model succeeds",
        async () => {

            const ai = createMockAI(() => ({

                text: "主要模型生成成功"

            }));

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.model,
                "primary-model"
            );

            assert.equal(
                result.fallbackUsed,
                false
            );

            assert.equal(
                ai.calls.length,
                1
            );

        }
    );


    // 2. 主要模型重試成功

    await test(
        "Primary model retry succeeds",
        async () => {

            const ai = createMockAI(
                (model, count) => {

                    if (count === 1) {

                        throw createError(503);

                    }

                    return {
                        text: "重試成功"
                    };

                }
            );

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.model,
                "primary-model"
            );

            assert.equal(
                result.attemptCount,
                2
            );

        }
    );


    // 3. 第一備援模型成功

    await test(
        "First fallback succeeds",
        async () => {

            const ai = createMockAI(model => {

                if (model === "primary-model") {

                    throw createError(503);

                }

                return {
                    text: "第一備援成功"
                };

            });

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.model,
                "fallback-model-1"
            );

            assert.equal(
                result.fallbackUsed,
                true
            );

            assert.equal(
                ai.calls.length,
                3
            );

        }
    );


    // 4. 第二備援模型成功

    await test(
        "Second fallback succeeds",
        async () => {

            const ai = createMockAI(model => {

                if (
                    model !== "fallback-model-2"
                ) {

                    throw createError(503);

                }

                return {
                    text: "第二備援成功"
                };

            });

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.model,
                "fallback-model-2"
            );

            assert.equal(
                ai.calls.length,
                4
            );

        }
    );


    // 5. 所有模型都失敗

    await test(
        "All models unavailable",
        async () => {

            const ai = createMockAI(() => {

                throw createError(503);

            });

            await assert.rejects(

                () => generateWithFallback(
                    ai,
                    "測試",
                    options
                ),

                error => error.status === 503

            );

            assert.equal(
                ai.calls.length,
                4
            );

        }
    );


    // 6. API Key 或權限錯誤直接停止

    await test(
        "Authentication error stops retry",
        async () => {

            const ai = createMockAI(() => {

                throw createError(401);

            });

            await assert.rejects(

                () => generateWithFallback(
                    ai,
                    "測試",
                    options
                ),

                error => error.status === 401

            );

            assert.equal(
                ai.calls.length,
                1
            );

        }
    );


    // 7. 429 直接切換備援模型

    await test(
        "Rate limit switches model",
        async () => {

            const ai = createMockAI(model => {

                if (model === "primary-model") {

                    throw createError(429);

                }

                return {
                    text: "備援生成成功"
                };

            });

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.fallbackUsed,
                true
            );

            assert.equal(
                ai.calls.length,
                2
            );

        }
    );


    // 8. AI 回傳空白內容

    await test(
        "Empty response switches model",
        async () => {

            const ai = createMockAI(model => ({

                text:
                    model === "primary-model"
                        ? ""
                        : "有效行程內容"

            }));

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.model,
                "fallback-model-1"
            );

            assert.equal(
                ai.calls.length,
                3
            );

        }
    );


    // 9. 模型不存在時切換備援

    await test(
        "Unavailable model switches fallback",
        async () => {

            const ai = createMockAI(model => {

                if (model === "primary-model") {

                    throw createError(404);

                }

                return {
                    text: "備援模型成功"
                };

            });

            const result =
                await generateWithFallback(
                    ai,
                    "測試",
                    options
                );

            assert.equal(
                result.model,
                "fallback-model-1"
            );

            assert.equal(
                ai.calls.length,
                2
            );

        }
    );


    console.log("");
    console.log("==============================");
    console.log("GEMINI TEST SUMMARY");
    console.log("==============================");

    console.log("Total:", passed + failed);
    console.log("Passed:", passed);
    console.log("Failed:", failed);

    if (failed === 0) {

        console.log(
            "ALL GEMINI FALLBACK TESTS PASSED."
        );

    } else {

        process.exitCode = 1;

    }

}


runTests().catch(error => {

    console.error(error.message);

    process.exitCode = 1;

});
