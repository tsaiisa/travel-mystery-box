
/**
 * Travel Mystery Box
 * Raspberry Pi 5 硬體控制 API
 * 支援 Windows 模擬模式
 */

const express = require("express");
const router = express.Router();

const hardware = require(
  "../hardware/hardwareController"
);

// 統一成功回傳格式
function sendSuccess(res, message, data) {
  return res.json({
    success: true,
    message,
    data
  });
}

// 1. 取得硬體狀態
router.get("/status", (req, res) => {
  return sendSuccess(
    res,
    "成功取得硬體狀態",
    hardware.getStatus()
  );
});

// 2. 控制 LED
router.post("/led", (req, res) => {
  const { enabled } = req.body || {};

  if (typeof enabled !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "enabled 必須是 true 或 false"
    });
  }

  const status = hardware.setLED(enabled);

  return sendSuccess(
    res,
    enabled ? "LED 已開啟" : "LED 已關閉",
    status
  );
});

// 3. 控制蜂鳴器
router.post("/buzzer", (req, res) => {
  const { enabled } = req.body || {};

  if (typeof enabled !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "enabled 必須是 true 或 false"
    });
  }

  const status = hardware.setBuzzer(enabled);

  return sendSuccess(
    res,
    enabled
      ? "蜂鳴器已開啟"
      : "蜂鳴器已關閉",
    status
  );
});

// 4. 模擬按下實體盲盒按鈕
router.post("/button", (req, res) => {
  const status = hardware.pressButton();

  return sendSuccess(
    res,
    "虛擬盲盒按鈕已成功觸發",
    status
  );
});

// 5. 重設硬體
router.post("/reset", (req, res) => {
  const status = hardware.resetHardware();

  return sendSuccess(
    res,
    "硬體裝置已重設",
    status
  );
});

// 6. 硬體健康檢查
router.get("/health", (req, res) => {
  return res.json({
    success: true,
    service: "Travel Mystery Box Hardware API",
    mode: hardware.getStatus().mode,
    ready: hardware.getStatus().ready,
    connected: hardware.getStatus().connected,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
