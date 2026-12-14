
/**
 * Travel Mystery Box
 * Raspberry Pi 5 硬體模擬控制模組
 * 目前使用 Windows 模擬模式
 */

const hardwareState = {
  mode: "simulation",
  device: "Raspberry Pi 5",
  connected: false,
  ready: true,
  led: false,
  buzzer: false,
  buttonPressCount: 0,
  lastTriggered: null,
  status: "idle"
};

let ledTimer = null;
let buzzerTimer = null;

// 取得目前硬體狀態
function getStatus() {
  return { ...hardwareState };
}

// 控制 LED 燈號
function setLED(value) {
  clearTimeout(ledTimer);
  hardwareState.led = Boolean(value);

  console.log(
    "[Hardware] LED:",
    hardwareState.led ? "ON" : "OFF"
  );

  return getStatus();
}

// 控制蜂鳴器
function setBuzzer(value) {
  clearTimeout(buzzerTimer);
  hardwareState.buzzer = Boolean(value);

  console.log(
    "[Hardware] Buzzer:",
    hardwareState.buzzer ? "ON" : "OFF"
  );

  return getStatus();
}

// 模擬實體按鈕
function pressButton() {
  hardwareState.buttonPressCount += 1;
  hardwareState.lastTriggered =
    new Date().toISOString();

  hardwareState.status = "triggered";

  setLED(true);
  setBuzzer(true);

  console.log("[Hardware] 盲盒按鈕已觸發");

  buzzerTimer = setTimeout(() => {
    setBuzzer(false);
  }, 500);

  ledTimer = setTimeout(() => {
    setLED(false);
    hardwareState.status = "idle";
  }, 3000);

  return getStatus();
}

// 重設硬體狀態
function resetHardware() {
  clearTimeout(ledTimer);
  clearTimeout(buzzerTimer);

  hardwareState.led = false;
  hardwareState.buzzer = false;
  hardwareState.buttonPressCount = 0;
  hardwareState.lastTriggered = null;
  hardwareState.status = "idle";

  console.log("[Hardware] 裝置已重設");

  return getStatus();
}

// 匯出硬體控制功能
module.exports = {
  getStatus,
  setLED,
  setBuzzer,
  pressButton,
  resetHardware
};
