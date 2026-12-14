
const path = require("path");
const fs = require("fs");
const assert = require("node:assert/strict");

require("dotenv").config({
    path: path.join(__dirname, "../.env"),
    quiet: true
});

const PORT = process.env.PORT || 3000;

const BASE_URL = `http://localhost:${PORT}`;

const results = [];


// =====================================
// 測試工具
// =====================================

function sleep(ms) {

    return new Promise(resolve => {

        setTimeout(resolve, ms);

    });

}


async function request(
    endpoint,
    method = "GET",
    body = null
) {

    const options = {

        method,

        headers: {
            "Content-Type": "application/json"
        },

        signal: AbortSignal.timeout(15000)

    };

    if (body !== null) {

        options.body = JSON.stringify(body);

    }

    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        options
    );

    return response;

}


async function requestJSON(
    endpoint,
    method = "GET",
    body = null
) {

    const response = await request(
        endpoint,
        method,
        body
    );

    const data = await response.json();

    assert.equal(response.ok, true);

    assert.equal(data.success, true);

    return data;

}


async function test(name, callback) {

    const start = Date.now();

    try {

        await callback();

        results.push({

            name,

            status: "PASS",

            durationMs: Date.now() - start

        });

        console.log(`[PASS] ${name}`);

    } catch (error) {

        results.push({

            name,

            status: "FAIL",

            durationMs: Date.now() - start,

            error: error.message

        });

        console.log(`[FAIL] ${name}`);

        console.log(`       ${error.message}`);

    }

}


// =====================================
// 完整系統測試
// =====================================

async function runTests() {

    console.log("");

    console.log("====================================");

    console.log("Travel Mystery Box System Test");

    console.log("====================================");

    console.log("Server:", BASE_URL);

    console.log("");

    // 確認伺服器已啟動

    try {

        await requestJSON("/api/system/health");

    } catch (error) {

        console.error(
            "Cannot connect to the server."
        );

        console.error(
            "Please run npm start first."
        );

        console.error(error.message);

        process.exitCode = 1;

        return;

    }


    // =================================
    // 1. 網站資源測試
    // =================================

    console.log("\n[1] Website Resources");

    await test("Homepage", async () => {

        const response = await request("/");

        assert.equal(response.status, 200);

        const html = await response.text();

        assert.ok(
            html.includes("hw-trigger-button")
        );

        assert.ok(
            html.includes("hw-progress-bar")
        );

        assert.ok(
            html.includes("hw-integration-status")
        );

    });


    await test("Main JavaScript", async () => {

        const response = await request("/app.js");

        assert.equal(response.status, 200);

        const content = await response.text();

        assert.ok(
            content.includes("drawDestination")
        );

    });


    await test("Stylesheet", async () => {

        const response = await request("/styles.css");

        assert.equal(response.status, 200);

        const content = await response.text();

        assert.ok(
            content.includes(".hw-workflow-panel")
        );

    });


    await test("Destination database", async () => {

        const response = await request(
            "/destinations.js"
        );

        assert.equal(response.status, 200);

        const content = await response.text();

        assert.ok(content.length > 0);

    });


    await test("Hardware frontend module", async () => {

        const response = await request(
            "/hardware.js"
        );

        assert.equal(response.status, 200);

        const content = await response.text();

        assert.ok(
            content.includes("TravelHardware")
        );

    });


    // =================================
    // 2. 系統 API 測試
    // =================================

    console.log("\n[2] System API");

    await test("System health API", async () => {

        const result = await requestJSON(
            "/api/system/health"
        );

        assert.equal(result.status, "running");

        assert.equal(
            result.hardwareMode,
            "simulation"
        );

    });


    await test("System information API", async () => {

        const result = await requestJSON(
            "/api/system/info"
        );

        assert.equal(
            result.data.targetDevice,
            "Raspberry Pi 5"
        );

        assert.equal(
            result.data.hardwareMode,
            "simulation"
        );

        assert.equal(
            result.data.physicalHardwareConnected,
            false
        );

    });


    // =================================
    // 3. 硬體 API 測試
    // =================================

    console.log("\n[3] Hardware API");

    await test("Hardware health", async () => {

        const result = await requestJSON(
            "/api/hardware/health"
        );

        assert.equal(result.mode, "simulation");

        assert.equal(result.ready, true);

        assert.equal(result.connected, false);

    });


    await test("Hardware status", async () => {

        const result = await requestJSON(
            "/api/hardware/status"
        );

        assert.equal(
            result.data.mode,
            "simulation"
        );

        assert.equal(result.data.ready, true);

    });


    await test("Initial hardware reset", async () => {

        const result = await requestJSON(
            "/api/hardware/reset",
            "POST"
        );

        assert.equal(
            result.data.buttonPressCount,
            0
        );

        assert.equal(result.data.led, false);

        assert.equal(result.data.buzzer, false);

    });


    // =================================
    // 4. LED 測試
    // =================================

    console.log("\n[4] LED Control");

    await test("LED ON", async () => {

        const result = await requestJSON(
            "/api/hardware/led",
            "POST",
            { enabled: true }
        );

        assert.equal(result.data.led, true);

    });


    await test("LED OFF", async () => {

        const result = await requestJSON(
            "/api/hardware/led",
            "POST",
            { enabled: false }
        );

        assert.equal(result.data.led, false);

    });


    // =================================
    // 5. 蜂鳴器測試
    // =================================

    console.log("\n[5] Buzzer Control");

    await test("Buzzer ON", async () => {

        const result = await requestJSON(
            "/api/hardware/buzzer",
            "POST",
            { enabled: true }
        );

        assert.equal(result.data.buzzer, true);

    });


    await test("Buzzer OFF", async () => {

        const result = await requestJSON(
            "/api/hardware/buzzer",
            "POST",
            { enabled: false }
        );

        assert.equal(result.data.buzzer, false);

    });


    // =================================
    // 6. 盲盒硬體觸發測試
    // =================================

    console.log("\n[6] Hardware Button");

    await test("Trigger hardware button", async () => {

        const result = await requestJSON(
            "/api/hardware/button",
            "POST"
        );

        assert.equal(
            result.data.buttonPressCount,
            1
        );

        assert.equal(result.data.led, true);

        assert.equal(result.data.buzzer, true);

        assert.equal(
            result.data.status,
            "triggered"
        );

        assert.ok(result.data.lastTriggered);

    });


    await test("Automatic buzzer OFF", async () => {

        await sleep(1000);

        const result = await requestJSON(
            "/api/hardware/status"
        );

        assert.equal(result.data.buzzer, false);

    });


    await test("Automatic LED OFF", async () => {

        await sleep(3000);

        const result = await requestJSON(
            "/api/hardware/status"
        );

        assert.equal(result.data.led, false);

        assert.equal(result.data.status, "idle");

    });


    await test("Second button trigger", async () => {

        const result = await requestJSON(
            "/api/hardware/button",
            "POST"
        );

        assert.equal(
            result.data.buttonPressCount,
            2
        );

    });


    await test("Final hardware reset", async () => {

        const result = await requestJSON(
            "/api/hardware/reset",
            "POST"
        );

        assert.equal(
            result.data.buttonPressCount,
            0
        );

        assert.equal(result.data.led, false);

        assert.equal(result.data.buzzer, false);

        assert.equal(result.data.status, "idle");

    });


    // =================================
    // 7. 錯誤處理測試
    // =================================

    console.log("\n[7] Error Handling");

    await test("Invalid LED input", async () => {

        const response = await request(
            "/api/hardware/led",
            "POST",
            { enabled: "invalid" }
        );

        assert.equal(response.status, 400);

        const result = await response.json();

        assert.equal(result.success, false);

    });


    await test("Invalid buzzer input", async () => {

        const response = await request(
            "/api/hardware/buzzer",
            "POST",
            { enabled: 123 }
        );

        assert.equal(response.status, 400);

        const result = await response.json();

        assert.equal(result.success, false);

    });


    // =================================
    // 8. 敏感檔案安全測試
    // =================================

    console.log("\n[8] Basic Security");

    const privatePaths = [

        "/.env",

        "/package.json",

        "/server/server.js",

        "/hardware/hardwareController.js"

    ];

    for (const endpoint of privatePaths) {

        await test(
            `Private file: ${endpoint}`,
            async () => {

                const response = await request(
                    endpoint
                );

                assert.ok(

                    [403, 404].includes(
                        response.status
                    ),

                    `Expected 403 or 404, received ${response.status}`

                );

            }
        );

    }


    // =================================
    // 9. 測試結果
    // =================================

    const passed = results.filter(
        item => item.status === "PASS"
    ).length;

    const failed = results.filter(
        item => item.status === "FAIL"
    ).length;

    const summary = {

        project: "Travel Mystery Box",

        testType: "Local System API Test",

        timestamp: new Date().toISOString(),

        environment: process.platform,

        hardwareMode: "simulation",

        total: results.length,

        passed,

        failed,

        results

    };

    const reportPath = path.join(
        __dirname,
        "system-test-report.json"
    );

    fs.writeFileSync(

        reportPath,

        JSON.stringify(summary, null, 2),

        "utf8"

    );

    console.log("");

    console.log("====================================");

    console.log("SYSTEM TEST SUMMARY");

    console.log("====================================");

    console.log("Total:", results.length);

    console.log("Passed:", passed);

    console.log("Failed:", failed);

    console.log("");

    console.log(
        "Report: tests/system-test-report.json"
    );

    if (failed === 0) {

        console.log(
            "ALL AUTOMATED SYSTEM TESTS PASSED."
        );

    } else {

        console.log(
            "SOME SYSTEM TESTS FAILED."
        );

        process.exitCode = 1;

    }

}


runTests().catch(error => {

    console.error(error.message);

    process.exitCode = 1;

});
