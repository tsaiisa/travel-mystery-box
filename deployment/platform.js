
const os = require("os");
const fs = require("fs");

// 讀取 Raspberry Pi 裝置型號
function getRaspberryPiModel() {

    if (process.platform !== "linux") {
        return null;
    }

    try {

        return fs.readFileSync(
            "/proc/device-tree/model",
            "utf8"
        ).replace(/\0/g, "").trim();

    } catch {

        return null;

    }

}


// 取得執行環境資訊
function getPlatformInfo() {

    const platform = process.platform;

    const architecture = process.arch;

    const raspberryPiModel =
        getRaspberryPiModel();

    const isRaspberryPi = Boolean(
        raspberryPiModel &&
        raspberryPiModel.includes("Raspberry Pi")
    );

    let environment = "Unknown";

    if (isRaspberryPi) {

        environment = "Raspberry Pi";

    } else if (platform === "win32") {

        environment = "Windows";

    } else if (platform === "linux") {

        environment = "Linux";

    } else if (platform === "darwin") {

        environment = "macOS";

    }

    return {

        project: "Travel Mystery Box",

        environment,

        platform,

        architecture,

        nodeVersion: process.version,

        isRaspberryPi,

        raspberryPiModel,

        targetDevice: "Raspberry Pi 5",

        hardwareMode: "simulation",

        physicalHardwareConnected: false,

        deploymentTargetSupported:
            platform === "linux" &&
            architecture === "arm64",

        cpuCores: os.cpus().length,

        totalMemoryGB: Number(
            (
                os.totalmem() /
                1024 / 1024 / 1024
            ).toFixed(2)
        ),

        freeMemoryGB: Number(
            (
                os.freemem() /
                1024 / 1024 / 1024
            ).toFixed(2)
        ),

        uptimeSeconds: Math.floor(
            process.uptime()
        )

    };

}


// 直接執行時顯示環境資訊
if (require.main === module) {

    console.log(
        JSON.stringify(
            getPlatformInfo(),
            null,
            2
        )
    );

}


module.exports = {
    getPlatformInfo,
    getRaspberryPiModel
};
