
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const {
    getPlatformInfo
} = require("./platform");

const ROOT = path.join(__dirname, "..");

require("dotenv").config({
    path: path.join(ROOT, ".env"),
    quiet: true
});

let passed = 0;
let failed = 0;
let warnings = 0;


// 顯示檢查結果
function check(name, condition) {

    if (condition) {

        console.log(`[PASS] ${name}`);
        passed++;

    } else {

        console.log(`[FAIL] ${name}`);
        failed++;

    }

}


function warn(message) {

    console.log(`[WARN] ${message}`);
    warnings++;

}


console.log("");
console.log("====================================");
console.log("Travel Mystery Box Deployment Check");
console.log("====================================");
console.log("");


// =====================================
// 1. 執行環境
// =====================================

const platform = getPlatformInfo();

console.log("Environment:", platform.environment);
console.log("Architecture:", platform.architecture);
console.log("Node.js:", platform.nodeVersion);
console.log("Target:", platform.targetDevice);
console.log("Hardware mode:", platform.hardwareMode);
console.log("");

const nodeMajor = Number(
    process.versions.node.split(".")[0]
);

check(
    "Node.js 22 or newer",
    nodeMajor >= 22
);


// =====================================
// 2. 專案檔案
// =====================================

const requiredFiles = [

    "package.json",
    "package-lock.json",
    ".env",
    ".env.example",

    "public/index.html",
    "public/styles.css",
    "public/app.js",
    "public/destinations.js",
    "public/hardware.js",

    "server/server.js",
    "server/hardwareRoutes.js",
    "server/systemRoutes.js",
    "server/securityMiddleware.js",
    "server/geminiService.js",
    "tests/security-test.js",
    "tests/gemini-test.js",

    "hardware/hardwareController.js",

    "deployment/platform.js",
    "deployment/install.sh",
    "deployment/start.sh",
    "deployment/travel-mystery-box.service",
    "deployment/README.md"

];

console.log("");
console.log("Checking project files...");

requiredFiles.forEach(file => {

    check(
        file,
        fs.existsSync(
            path.join(ROOT, file)
        )
    );

});


// =====================================
// 3. JavaScript 語法
// =====================================

console.log("");
console.log("Checking JavaScript syntax...");

const jsFiles = [

    "public/app.js",
    "public/hardware.js",
    "public/destinations.js",

    "server/server.js",
    "server/hardwareRoutes.js",
    "server/systemRoutes.js",

    "hardware/hardwareController.js",

    "deployment/platform.js",
    "deployment/check-deployment.js"

];

jsFiles.forEach(file => {

    const result = spawnSync(

        process.execPath,

        [
            "--check",
            path.join(ROOT, file)
        ],

        {
            encoding: "utf8"
        }

    );

    check(
        `Syntax: ${file}`,
        result.status === 0
    );

    if (result.status !== 0 && result.stderr) {

        console.log(result.stderr);

    }

});


// =====================================
// 4. 必要套件
// =====================================

console.log("");
console.log("Checking dependencies...");

const dependencies = [

    "express",
    "cors",
    "dotenv",
    "@google/genai",
    "express-rate-limit"
]

dependencies.forEach(name => {

    try {

        require.resolve(name, {
            paths: [ROOT]
        });

        check(name, true);

    } catch {

        check(name, false);

    }

});


// =====================================
// 5. 環境變數
// =====================================

console.log("");
console.log("Checking environment variables...");

const port = Number(
    process.env.PORT || 3000
);

check(

    "Valid server port",

    Number.isInteger(port) &&
    port >= 1 &&
    port <= 65535

);

const apiKey =
    process.env.GEMINI_API_KEY?.trim();

check(

    "Gemini API Key configured",

    Boolean(apiKey) &&
    apiKey !== "YOUR_API_KEY"

);

if (!process.env.GEMINI_MODEL?.trim()) {

    warn(
        "GEMINI_MODEL not specified. Server defaults may be used."
    );

}

check(

    "Hardware mode: simulation",

    (
        process.env.HARDWARE_MODE ||
        "simulation"
    ) === "simulation"

);


// =====================================
// 6. 硬體模擬模組
// =====================================

console.log("");
console.log("Checking hardware simulator...");

try {

    const hardware = require(
        "../hardware/hardwareController"
    );

    const state = hardware.getStatus();

    check(
        "Hardware simulator loaded",
        Boolean(state)
    );

    check(
        "Simulation mode",
        state.mode === "simulation"
    );

    check(
        "Hardware ready",
        state.ready === true
    );

    check(
        "Physical hardware not required",
        state.connected === false
    );

} catch (error) {

    check("Hardware simulator", false);

    console.error(error.message);

}


// =====================================
// 7. 部署環境
// =====================================

console.log("");
console.log("Checking deployment environment...");

if (!platform.isRaspberryPi) {

    warn(
        "Not running on a physical Raspberry Pi."
    );

    warn(
        "Physical deployment and GPIO have not been tested."
    );

}

if (platform.architecture !== "arm64") {

    warn(
        "Current architecture is not ARM64."
    );

}


// =====================================
// 8. 檢查結果
// =====================================

console.log("");
console.log("====================================");
console.log("Deployment Check Summary");
console.log("====================================");

console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Warnings:", warnings);

if (failed === 0) {

    console.log("");
    console.log(
        "Local deployment pre-check PASSED."
    );

    console.log(
        "Physical Raspberry Pi deployment still requires verification."
    );

    process.exitCode = 0;

} else {

    console.log("");
    console.log(
        "Deployment pre-check FAILED."
    );

    process.exitCode = 1;

}
