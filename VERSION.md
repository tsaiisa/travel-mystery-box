
# Travel Mystery Box｜智慧旅行盲盒

## 專案版本

- Version：1.0.0
- Release：Final Project
- 開發年份：2026
- 開發環境：Windows
- 開發工具：Cursor
- 部署目標：Raspberry Pi 5
- 硬體執行模式：Simulation

## 專案主要功能

1. 個人化旅遊條件設定
2. 隨機旅行目的地抽選
3. 旅行盲盒開啟動畫
4. Gemini AI 智慧旅行行程生成
5. 收藏與歷史紀錄
6. Leaflet 互動式地圖
7. 景點座標查詢與導航
8. AI 行程地圖化
9. 天氣資訊串接
10. 訂房與訂票平台整合
11. Raspberry Pi 5 虛擬硬體控制
12. 智慧盲盒控制中心 2.0
13. Raspberry Pi 5 部署準備
14. Gemini AI 自動備援與重試

## AI 模型配置

主要模型：
- gemini-3.5-flash-lite

備援模型：
- gemini-3.8-flash
- gemini-2.5-flash

## 測試成果

- 自動化系統測試：25/25 通過
- Gemini AI 備援模擬測試：9/9 通過
- Windows 部署前檢查：通過
- 虛擬硬體模擬測試：通過
- AI 與 IoT 整合測試：通過
- 安全性自動化測試：20/20 通過
- 自動化測試合計：54/54 通過

## 系統安全性設計

- Gemini API Key 儲存於後端環境變數。
- 前端程式碼不包含 API Key。
- Express 僅公開 public 靜態資源。
- 私密設定及後端原始碼禁止直接存取。
- API 請求資料格式驗證。
- API JSON 請求大小限制。
- AI API 請求次數限制。
- HTTP 基礎安全性標頭。
- Express 框架識別資訊隱藏。
- 自動化敏感資訊掃描。
- 自動化安全性測試。

## 系統限制

- 目前採用 Raspberry Pi 5 虛擬硬體模擬模式。
- 已建立 Raspberry Pi 5 部署程式及操作說明。
- 尚未進行實體 Raspberry Pi 5 部署及 GPIO 測試。
- AI 行程生成依賴外部 Gemini API 服務。
- 地圖及天氣功能需要網路連線。
- AI 生成的旅遊資訊仍需使用者自行查證。
- 訂房與訂票功能提供外部平台連結，
  不包含實際交易或付款功能。
