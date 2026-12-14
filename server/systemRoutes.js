
const express = require("express");

const router = express.Router();

const {
    getPlatformInfo
} = require("../deployment/platform");

const hardware = require(
    "../hardware/hardwareController"
);


// 系統資訊 API
router.get("/info", (req, res) => {

    try {

        const platform = getPlatformInfo();

        const hardwareState =
            hardware.getStatus();

        res.json({

            success: true,

            data: {

                project: platform.project,

                environment:
                    platform.environment,

                platform:
                    platform.platform,

                architecture:
                    platform.architecture,

                nodeVersion:
                    platform.nodeVersion,

                targetDevice:
                    platform.targetDevice,

                isRaspberryPi:
                    platform.isRaspberryPi,

                raspberryPiModel:
                    platform.raspberryPiModel,

                hardwareMode:
                    hardwareState.mode,

                hardwareReady:
                    hardwareState.ready,

                physicalHardwareConnected:
                    hardwareState.connected,

                deploymentTargetSupported:
                    platform.deploymentTargetSupported,

                uptimeSeconds:
                    platform.uptimeSeconds

            }

        });

    } catch (error) {

        console.error(
            "[System] Error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Unable to get system information"

        });

    }

});


// 系統健康檢查 API
router.get("/health", (req, res) => {

    res.json({

        success: true,

        service: "Travel Mystery Box",

        status: "running",

        hardwareMode:
            hardware.getStatus().mode,

        timestamp:
            new Date().toISOString()

    });

});


module.exports = router;
