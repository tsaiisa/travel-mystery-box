
const hardware = require("./hardwareController");

console.log("==========================");
console.log("Travel Mystery Box");
console.log("Raspberry Pi 5 硬體模擬測試");
console.log("==========================");

console.log("\n測試一：初始裝置狀態");
console.log(hardware.getStatus());

console.log("\n測試二：開啟 LED");
console.log(hardware.setLED(true));

console.log("\n測試三：關閉 LED");
console.log(hardware.setLED(false));

console.log("\n測試四：開啟蜂鳴器");
console.log(hardware.setBuzzer(true));

console.log("\n測試五：關閉蜂鳴器");
console.log(hardware.setBuzzer(false));

console.log("\n測試六：模擬按下盲盒按鈕");
console.log(hardware.pressButton());

setTimeout(() => {
  console.log("\n測試七：自動恢復待機狀態");
  console.log(hardware.getStatus());

  console.log("\n測試八：重設裝置");
  console.log(hardware.resetHardware());

  console.log("\n==========================");
  console.log("硬體模擬測試流程執行完成！");
  console.log("==========================");
}, 3500);
