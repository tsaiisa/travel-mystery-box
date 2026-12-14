
# Travel Mystery Box
## Raspberry Pi 5 Deployment Guide

## 1. 專題介紹

Travel Mystery Box 是結合人工智慧、旅遊資訊、
地圖導航及物聯網硬體模擬的智慧旅行規劃網站。

使用者可以設定旅行條件，透過盲盒方式抽選目的地，
並使用 Gemini AI 自動生成旅行行程。

## 2. 系統技術

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Gemini AI API
- Leaflet
- OpenStreetMap
- Weather API
- Hardware Simulator
- Raspberry Pi 5 Deployment Configuration

## 3. 目前執行環境

- Windows
- Cursor
- Node.js
- Hardware Simulation Mode

本專題目前使用虛擬硬體模擬模式。

LED、蜂鳴器及實體按鈕均透過軟體模擬，
不需要連接實體 Raspberry Pi 5。

## 4. 未來部署目標

- Raspberry Pi 5
- Raspberry Pi OS 64-bit
- ARM64
- Node.js 22 或更新的受支援 LTS 版本
- 網路連線

部署腳本已建立，尚未進行 Raspberry Pi 實機驗證。

## 5. Windows 啟動方式

在專案根目錄執行：

    npm ci

建立並設定 .env。

執行：

    npm run check:deployment

啟動伺服器：

    npm start

瀏覽器開啟：

    http://localhost:3000

若使用不同 PORT，請依照實際設定調整。

## 6. Raspberry Pi 部署方式

安裝 Raspberry Pi OS 64-bit。

確認已安裝 Node.js 與 npm：

    node -v
    npm -v

將專案程式碼複製至 Raspberry Pi。

不要複製 Windows 的 node_modules 資料夾。

進入專案目錄：

    cd ~/travel-mystery-box

設定部署腳本權限：

    chmod +x deployment/install.sh
    chmod +x deployment/start.sh

執行安裝：

    bash deployment/install.sh

如果尚未設定 .env，
請填入 Gemini API Key 與模型名稱，
再重新執行安裝腳本。

啟動伺服器：

    bash deployment/start.sh

取得 Raspberry Pi 區域網路 IP：

    hostname -I

使用同一區域網路的電腦或手機，
透過 Raspberry Pi IP 與 PORT 開啟網站。

## 7. 系統資訊 API

GET /api/system/info

GET /api/system/health

GET /api/hardware/status

GET /api/hardware/health

## 8. 硬體模擬功能

- 虛擬 LED 開關
- 虛擬蜂鳴器開關
- 虛擬盲盒按鈕
- 按鈕觸發次數
- 最近觸發時間
- 硬體狀態重設
- 旅行盲盒自動抽選
- AI 行程自動生成
- 四階段執行進度

## 9. 安全注意事項

Gemini API Key 儲存在後端 .env。

不得將 API Key 寫入前端 JavaScript。

不得公開 .env。

部署時應重新安裝 node_modules。

目前網站適合本機或可信任的區域網路展示。

若公開至網際網路，需額外加入身分驗證、
API 頻率限制及 HTTPS 等安全機制。

## 10. 實作限制

本專題已進行 Windows 環境下的網站及硬體模擬開發。

Raspberry Pi 5 為預定部署平台。

目前未進行實體 Raspberry Pi 5 部署測試，
亦未進行實體 GPIO、LED 或蜂鳴器控制測試。

目前的部署版本仍採用硬體模擬模式。
