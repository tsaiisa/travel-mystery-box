
"use strict";

const fs = require("fs");
const path = require("path");
const assert = require("node:assert/strict");

const root = path.join(__dirname, "..");

require("dotenv").config({

    path: path.join(root, ".env"),

    quiet: true

});

const PORT = process.env.PORT || 3001;

const BASE_URL = `http://localhost:${PORT}`;

const results = [];

let passed = 0;
let failed = 0;


// =====================================
// 測試工具
// =====================================

async function test(name, callback) {

    const startedAt = Date.now();

    try {

        await callback();

        passed++;

        results.push({

            name,

            status: "PASS",

            durationMs: Date.now() - startedAt

        });

        console.log(`[PASS] ${name}`);

    } catch (error) {

        failed++;

        results.push({

            name,

            status: "FAIL",

            durationMs: Date.now() - startedAt

        });

        console.error(`[FAIL] ${name}`);

        // 不輸出原始檔案內容或敏感資訊
        console.error("請檢查此項安全設定。");

    }

}


function readFile(relativePath) {

    return fs.readFileSync(

        path.join(root, relativePath),

        "utf8"

    );

}


function collectFiles(directory) {

    const files = [];

    for (const entry of fs.readdirSync(

        directory,

        { withFileTypes: true }

    )) {

        const fullPath = path.join(
            directory,
            entry.name
        );

        if (entry.isDirectory()) {

            if (
                entry.name !== "node_modules" &&
                entry.name !== ".git"
            ) {

                files.push(
                    ...collectFiles(fullPath)
                );

            }

        } else if (entry.isFile()) {

            files.push(fullPath);

        }

    }

    return files;

}


function scanSecrets(files) {

    const apiKey =
        process.env.GEMINI_API_KEY || "";

    const googleKeyPattern =
        /AIza[0-9A-Za-z_-]{35}/;

    const suspiciousFiles = [];

    for (const file of files) {

        const content = fs.readFileSync(
            file,
            "utf8"
        );

        const containsCurrentKey =
            apiKey.length >= 10 &&
            content.includes(apiKey);

        const containsGoogleKey =
            googleKeyPattern.test(content);

        if (
            containsCurrentKey ||
            containsGoogleKey
        ) {

            suspiciousFiles.push(
                path.relative(root, file)
            );

        }

    }

    if (suspiciousFiles.length > 0) {

        console.error(
            "可能含有敏感資訊的檔案："
        );

        for (const file of suspiciousFiles) {

            console.error(file);

        }

    }

    assert.equal(
        suspiciousFiles.length,
        0
    );

}


async function request(url, options = {}) {

    return fetch(

        `${BASE_URL}${url}`,

        {

            ...options,

            signal: AbortSignal.timeout(10000)

        }

    );

}


async function checkPrivateFile(url) {

    const response = await request(url);

    assert.ok(

        [403, 404].includes(response.status)

    );

    await response.text();

}


// =====================================
// 安全性測試
// =====================================

async function runTests() {

    console.log("==============================");
    console.log("Travel Mystery Box Security Test");
    console.log("==============================");

    // 確認網站正在執行

    try {

        const response = await request(
            "/api/system/health"
        );

        assert.equal(response.status, 200);

        const data = await response.json();

        assert.equal(data.success, true);

    } catch {

        console.error(
            "伺服器尚未啟動，請先執行 npm start"
        );

        process.exitCode = 1;

        return;

    }


    // 1. 確認 API Key 已設定

    await test(
        "Gemini API Key configured",
        async () => {

            assert.ok(

                process.env.GEMINI_API_KEY &&
                process.env.GEMINI_API_KEY.length >= 10

            );

        }
    );


    // 2. .env.example 不包含 API Key

    await test(
        "Environment example contains no key",
        async () => {

            const content =
                readFile(".env.example");

            assert.ok(

                /^GEMINI_API_KEY=[ \t]*\r?$/m
                    .test(content)

            );

            scanSecrets([
                path.join(root, ".env.example")
            ]);

        }
    );


    // 3. .gitignore 基本規則

    await test(
        "Sensitive files are gitignored",
        async () => {

            const rules = readFile(".gitignore")
                .split(/\r?\n/)
                .map(line => line.trim());

            assert.ok(rules.includes(".env"));

            assert.ok(rules.includes(".env.*"));

            assert.ok(
                rules.includes("!.env.example")
            );

            assert.ok(
                rules.includes("node_modules/")
            );

            assert.ok(
                rules.includes("backups/")
            );

        }
    );


    // 4. 前端敏感資訊掃描

    await test(
        "Frontend contains no API key",
        async () => {

            const files = collectFiles(

                path.join(root, "public")

            );

            scanSecrets(files);

        }
    );


    // 5. 後端與其他程式碼掃描

    await test(
        "Source code contains no hardcoded key",
        async () => {

            const folders = [

                "server",

                "hardware",

                "deployment",

                "tests"

            ];

            const files = folders.flatMap(

                folder => collectFiles(
                    path.join(root, folder)
                )

            );

            scanSecrets(files);

        }
    );


    // 6. 專題成果資料掃描

    await test(
        "Project documents contain no API key",
        async () => {

            const files = collectFiles(

                path.join(root, "docs")

            );

            for (const name of [

                "README.md",

                "VERSION.md",

                "package.json",

                "package-lock.json"

            ]) {

                const file = path.join(root, name);

                if (fs.existsSync(file)) {

                    files.push(file);

                }

            }

            scanSecrets(files);

        }
    );


    // 7-14. 私密檔案禁止存取

    const privateFiles = [

        "/.env",

        "/.env.example",

        "/.gitignore",

        "/package.json",

        "/server/server.js",

        "/server/geminiService.js",

        "/hardware/hardwareController.js",

        "/tests/system-test-report.json"

    ];

    for (const file of privateFiles) {

        await test(

            `Private resource blocked: ${file}`,

            async () => {

                await checkPrivateFile(file);

            }

        );

    }


    // 15. Express 框架資訊隱藏

    await test(
        "Express identification header disabled",
        async () => {

            const response = await request("/");

            assert.equal(

                response.headers.get(
                    "x-powered-by"
                ),

                null

            );

            await response.text();

        }
    );


    // 16. 基礎安全標頭

    await test(
        "Security headers enabled",
        async () => {

            const response = await request("/");

            assert.equal(

                response.headers.get(
                    "x-content-type-options"
                ),

                "nosniff"

            );

            assert.equal(

                response.headers.get(
                    "x-frame-options"
                ),

                "DENY"

            );

            assert.equal(

                response.headers.get(
                    "referrer-policy"
                ),

                "strict-origin-when-cross-origin"

            );

            await response.text();

        }
    );


    // 17. 不合法的 AI 請求

    await test(
        "Invalid AI request rejected",
        async () => {

            const response = await request(

                "/api/ai/itinerary",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        destination: "",

                        days: -1,

                        people: 0,

                        budget: -100

                    })

                }

            );

            assert.equal(response.status, 400);

            const data = await response.json();

            assert.equal(data.success, false);

        }
    );


    // 18. 不合法的硬體控制請求

    await test(
        "Invalid hardware request rejected",
        async () => {

            const response = await request(

                "/api/hardware/led",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        enabled: "invalid"

                    })

                }

            );

            assert.equal(response.status, 400);

            const data = await response.json();

            assert.equal(data.success, false);

        }
    );


    // 19. AI API 請求次數限制
    // 全部使用不合法的旅行條件
    // 不會進入 Gemini AI 生成程序

    await test(
        "AI API rate limiting works",
        async () => {

            let rateLimited = false;

            for (let i = 0; i < 6; i++) {

                const response = await request(

                    "/api/ai/itinerary",

                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body: JSON.stringify({})

                    }

                );

                if (response.status === 429) {

                    const data =
                        await response.json();

                    assert.equal(
                        data.success,
                        false
                    );

                    rateLimited = true;

                    break;

                }

                assert.equal(
                    response.status,
                    400
                );

                await response.text();

            }

            assert.equal(rateLimited, true);

        }
    );


    // 20. 公開網站仍可正常存取

    await test(
        "Public website remains accessible",
        async () => {

            const response = await request("/");

            assert.equal(response.status, 200);

            const html = await response.text();

            assert.ok(
                html.includes("hw-trigger-button")
            );

        }
    );


    // =====================================
    // 保存安全性測試報告
    // =====================================

    const report = {

        project: "Travel Mystery Box",

        testType: "Local Security Test",

        timestamp: new Date().toISOString(),

        total: passed + failed,

        passed,

        failed,

        results

    };

    const reportPath = path.join(

        __dirname,

        "security-test-report.json"

    );

    fs.writeFileSync(

        reportPath,

        JSON.stringify(report, null, 2),

        "utf8"

    );


    console.log("");
    console.log("==============================");
    console.log("SECURITY TEST SUMMARY");
    console.log("==============================");

    console.log("Total:", passed + failed);
    console.log("Passed:", passed);
    console.log("Failed:", failed);

    console.log(
        "Report: tests/security-test-report.json"
    );

    if (failed === 0) {

        console.log(
            "ALL SECURITY TESTS PASSED."
        );

    } else {

        process.exitCode = 1;

    }

}


runTests().catch(() => {

    console.error(
        "安全性測試執行失敗，請檢查設定。"
    );

    process.exitCode = 1;

});
