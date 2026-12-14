# 🎁 Travel Mystery Box｜智慧旅行盲盒
## 🎓 課程與專題基本資料

| 項目 | 內容 |
|---|---|
| 學校 | 國立中央大學 |
| 系所 | 企業管理學系 |
| 課號 | 1151-BA5077 |
| 課程名稱 | AIoT 產品發展與實作 |
| 學號 | 113401512 |
| 姓名 | 蔡佳珍 |
| 指導老師 | 劉書銘 |
| 作品名稱 | Travel Mystery Box 智慧旅行盲盒 |
| 專題類型 | 個人專題 |
| 學期 | 115 學年度第一學期 |
| 作品版本 | v1.0.0 |

---

# 🎁 Travel Mystery Box｜智慧旅行盲盒
> 讓旅行不再只是計畫，而是一場充滿驚喜的探索。

![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow)
![Express](https://img.shields.io/badge/Express-Backend-black)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4)
![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-5-C51A4A)
![Hardware](https://img.shields.io/badge/Hardware-Simulation-orange)
![Tests](https://img.shields.io/badge/Tests-54%2F54%20Passed-brightgreen)

---

## 📖 專案介紹

Travel Mystery Box（智慧旅行盲盒）是一款結合人工智慧、
旅遊資訊整合與 AIoT 虛擬硬體控制的互動式旅行規劃網站。

使用者只需要輸入出發地、旅行天數、旅行人數、
預算、交通方式及旅遊風格，即可透過旅行盲盒
隨機抽選符合條件的旅遊目的地。

系統進一步透過 Google Gemini AI 生成個人化旅行行程，
並整合互動式地圖、景點導航、天氣資訊、
訂房訂票平台及收藏與歷史紀錄功能。

本專案亦以 Raspberry Pi 5 作為硬體部署目標，
建立虛擬按鈕、LED、蜂鳴器及智慧盲盒控制中心，
展示 AI 與 IoT 技術整合的應用方式。

目前系統於 Windows 環境完成開發及測試，
硬體部分採用 Simulation 模擬模式，
並提供 Raspberry Pi 5 部署程式及操作說明。

---

## 🎯 開發動機

現代旅遊平台雖然提供大量景點、住宿及交通資訊，
但使用者仍需要花費許多時間搜尋、比較及規劃行程。

對於沒有明確旅遊目的地、缺乏規劃經驗，
或希望體驗不同旅行方式的使用者而言，
旅遊規劃本身可能成為一項負擔。

因此，本專案透過盲盒抽選機制結合生成式 AI，
降低旅遊規劃的時間成本，
並增加旅行過程中的探索感與趣味性。

同時透過 AIoT 虛擬硬體整合，
展示未來將網頁服務與實體互動裝置結合的可能性。

---

## 📚 與課程內容的關聯

本專題以「AIoT 產品發展與實作」為核心，結合人工智慧、物聯網控制概念、網頁應用開發及外部資訊服務，將課程相關技術應用於智慧旅遊情境，建立具有實際應用價值的旅行規劃系統。

### 課程技術與專題應用對照

| 課程相關技術 | 本專題實際應用 |
| 人工智慧（AI） | 使用 Google Gemini API 生成個人化旅行行程。 |
| 生成式人工智慧 | 根據使用者的預算、天數、交通方式及旅遊風格生成旅遊建議。 |
| 物聯網（IoT） | 建立虛擬按鈕、LED、蜂鳴器及硬體狀態監控機制。 |
| AIoT 系統整合 | 整合虛擬硬體觸發、旅行盲盒抽選及 AI 行程生成。 |
| Raspberry Pi 5 | 建立硬體模擬環境、平台偵測及 Linux 部署程式。 |
| API 串接 | 整合 Gemini AI、地圖、景點座標及天氣資訊服務。 |
| 前後端系統開發 | 使用 HTML、CSS、JavaScript、Node.js 及 Express 建立互動式網站。 |
| 人機互動設計 | 設計旅行盲盒動畫、智慧控制中心及四階段執行進度。 |
| 資料管理 | 使用 LocalStorage 與 JSON 保存收藏及歷史紀錄。 |
| 資訊安全 | 實作 API Key 保護、請求驗證、流量限制及安全性測試。 |
| 系統測試與除錯 | 建立 54 項自動化測試，驗證系統功能、AI 備援及安全性。 |
| 版本控制 | 使用 Git 與 GitHub 進行程式碼管理及專題成果展示。 |

### AIoT 整合應用

本專題不僅使用人工智慧生成旅遊行程，也透過虛擬硬體控制模組模擬物聯網裝置的互動方式。

當使用者觸發虛擬按鈕時，系統會啟動 LED 與蜂鳴器模擬狀態、抽選旅遊目的地，並透過後端 API 呼叫 Gemini AI 生成個人化行程，呈現從硬體事件觸發、資料處理到人工智慧服務的完整整合流程。

### 課程學習成果

透過本專題的開發，實際練習了從產品構想、需求分析、系統設計、程式開發、API 串接、功能整合、系統測試到版本管理的完整產品開發流程。

本專題亦展示人工智慧與物聯網技術在智慧旅遊領域的應用可能性，將課程相關技術轉化為可操作的網站產品。

目前硬體部分採用 Simulation 模擬模式，已完成 Raspberry Pi 5 部署準備，但尚未進行實體裝置部署與 GPIO 測試。

---

## ✨ 主要功能

### 1. 個人化旅遊條件設定

使用者可以依照自己的需求設定：

- 出發地
- 旅行天數
- 旅行人數
- 每人旅行預算
- 交通方式
- 旅行風格

系統依據設定條件篩選適合的旅遊目的地。

### 2. 旅行盲盒抽選

- 隨機抽選符合條件的旅遊目的地。
- 提供盲盒開啟動畫。
- 顯示目的地及推薦景點。
- 提供預估旅行費用。
- 支援重新抽選功能。

### 3. Gemini AI 智慧行程規劃

透過 Google Gemini API 生成個人化旅行行程。

生成內容包含：

- 旅行主題
- 每日詳細行程
- 景點安排
- 美食推薦
- 交通方式建議
- 住宿建議
- 預估旅行費用
- 驚喜旅行任務
- 旅行注意事項

AI 生成的資訊僅供旅遊規劃參考，
實際價格、營業時間及交通班次仍須自行確認。

### 4. AI 自動備援與重試機制

為降低單一 AI 模型暫時無法提供服務的影響，
本專案建立多模型備援與重試機制。

預設模型配置：

| 模型類型 | 模型名稱 |
| --- | --- |
| 主要模型 | gemini-3.5-flash-lite |
| 第一備援模型 | gemini-3.8-flash |
| 第二備援模型 | gemini-2.5-flash |

主要功能：

- 暫時性錯誤自動重試。
- 主要模型失敗時切換備援模型。
- 處理 HTTP 429、503 等暫時性錯誤。
- 非暫時性驗證錯誤停止重試。
- 回傳實際使用模型與嘗試次數。
- 避免單一模型失效直接中斷服務。

模型可用性與使用額度依 Google Gemini API
及使用者帳號權限而定，可透過環境變數調整。

### 5. 收藏與歷史紀錄

- 收藏喜歡的旅行目的地。
- 保存旅行盲盒抽選紀錄。
- 保存已生成的 AI 旅行行程。
- 支援查看及管理歷史紀錄。
- 使用瀏覽器本機儲存保存資料。

### 6. 互動式地圖與導航

- 使用 Leaflet 建立互動式地圖。
- 整合 OpenStreetMap 地圖資訊。
- 查詢景點座標。
- 顯示景點地圖標記。
- 提供 Google Maps 外部導航連結。
- 將 AI 生成的旅行行程轉換為地圖標記。

### 7. 天氣資訊整合

- 查詢旅遊目的地天氣資訊。
- 提供氣溫及天氣狀況。
- 協助使用者安排旅行活動。
- 提供旅遊規劃參考資訊。

### 8. 訂房與訂票平台整合

- 提供住宿搜尋平台連結。
- 提供交通訂票平台連結。
- 提供旅遊活動及票券搜尋連結。
- 降低使用者另外搜尋相關資訊的時間。

本功能提供外部平台導引，
不包含站內訂房、實際交易或付款功能。

### 9. Raspberry Pi 5 虛擬硬體控制

建立 AIoT 虛擬硬體模擬模組，包含：

- 虛擬實體按鈕。
- LED 燈號模擬。
- 蜂鳴器狀態模擬。
- 按鈕觸發次數統計。
- 最後觸發時間紀錄。
- 硬體狀態查詢。
- 硬體重設功能。
- LED 與蜂鳴器自動關閉機制。

目前所有硬體功能皆於 Simulation 模式執行，
不需要連接實體 Raspberry Pi 即可操作。

### 10. 智慧盲盒控制中心 2.0

整合旅行盲盒、Gemini AI 與虛擬硬體控制，
並提供四階段執行進度顯示。

執行流程：

1. 觸發虛擬硬體按鈕。
2. 抽選旅行目的地。
3. 生成 Gemini AI 旅行行程。
4. 完成智慧旅行盲盒。

控制中心可顯示：

- 硬體連線狀態。
- 硬體執行模式。
- LED 與蜂鳴器狀態。
- 旅行目的地。
- 系統執行進度。
- AIoT 整合執行結果。

### 11. Raspberry Pi 5 部署準備

本專案提供：

- 作業系統與硬體平台偵測。
- Node.js 執行環境檢查。
- 必要檔案與套件檢查。
- Linux 安裝腳本。
- Linux 啟動腳本。
- systemd 服務設定範本。
- Raspberry Pi 5 部署操作說明。

目前已完成 Windows 環境部署前檢查，
尚未進行 Raspberry Pi 5 實機部署及 GPIO 測試。

### 12. 系統安全性設計

- Gemini API Key 儲存於後端環境變數。
- 前端程式碼不包含真實 API Key。
- 使用 .gitignore 排除敏感設定。
- Express 僅公開 public 靜態資源。
- API 請求資料格式驗證。
- JSON 請求大小限制為 100 KB。
- AI API 每個來源 IP 每分鐘最多五次請求。
- HTTP 基礎安全性標頭。
- 隱藏 Express 框架識別標頭。
- 自動化敏感資訊掃描。
- 自動化安全性測試。

---

## 🛠️ 使用技術

| 類別 | 技術 |
| --- | --- |
| 前端 | HTML5、CSS3、JavaScript |
| 後端 | Node.js、Express.js |
| 人工智慧 | Google Gemini API |
| AI SDK | @google/genai |
| 地圖 | Leaflet、OpenStreetMap |
| 導航 | Google Maps |
| 天氣 | 外部天氣資訊 API |
| 資料儲存 | LocalStorage、JSON |
| 環境變數 | dotenv |
| API 安全性 | express-rate-limit |
| AIoT | Raspberry Pi 5 Simulation |
| 自動化測試 | Node.js Assert、Fetch API |
| 開發工具 | Cursor |
| 版本控制 | Git、GitHub |
| 開發環境 | Windows |
| 部署目標 | Raspberry Pi OS / ARM64 |

---

## 🏗️ 系統架構

```mermaid
flowchart TD
    A["使用者"] --> B["Travel Mystery Box 網頁"]
    B --> C["旅行條件設定"]
    C --> D["旅行盲盒抽選"]
    B --> E["智慧盲盒控制中心"]
    B --> F["Node.js Express 後端"]

    D --> F
    E --> F

    F --> G["API 驗證與安全性機制"]
    G --> H["Gemini AI 備援服務"]
    G --> I["虛擬硬體控制模組"]
    G --> J["地圖與天氣相關服務"]

    H --> K["主要 Gemini 模型"]
    H --> L["第一備援模型"]
    H --> M["第二備援模型"]

    I --> N["虛擬按鈕"]
    I --> O["LED 模擬"]
    I --> P["蜂鳴器模擬"]

    J --> Q["外部資訊 API"]

    H --> R["個人化旅行行程"]
    R --> B

    B --> S["收藏與歷史紀錄"]
    B --> T["訂房與訂票平台"]

    S --> U["LocalStorage"]
```

---

## 🔄 系統操作流程

```mermaid
flowchart TD
    A["開啟旅行盲盒網站"] --> B["設定旅行條件"]
    B --> C["按下旅行盲盒按鈕"]
    C --> D["觸發虛擬硬體"]
    D --> E["抽選旅遊目的地"]
    E --> F["發送 AI 行程生成請求"]
    F --> G["API 安全性檢查"]

    G --> H{"請求是否符合規則"}
    H -->|否| I["顯示錯誤提示"]
    H -->|是| J["呼叫主要 Gemini 模型"]

    J --> K{"AI 生成成功"}
    K -->|否| L["依錯誤類型重試或切換模型"]
    L --> M{"備援或重試成功"}
    M -->|否| I
    M -->|是| N["顯示 AI 旅行行程"]

    K -->|是| N

    N --> O["查看地圖與景點"]
    N --> P["查看天氣資訊"]
    N --> Q["查看訂房訂票平台"]
    N --> R["收藏旅行行程"]
    N --> S["完成智慧旅行盲盒"]
```

---

## 📂 專案目錄結構

```text
travel-mystery-box/
│
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── destinations.js
│   ├── hardware.js
│   └── favicon.svg
│
├── server/
│   ├── server.js
│   ├── geminiService.js
│   ├── hardwareRoutes.js
│   ├── systemRoutes.js
│   ├── securityMiddleware.js
│   ├── list-models.js
│   └── test-ai.js
│
├── hardware/
│   ├── hardwareController.js
│   └── testHardware.js
│
├── deployment/
│   ├── platform.js
│   ├── check-deployment.js
│   ├── install.sh
│   ├── start.sh
│   ├── travel-mystery-box.service
│   └── README.md
│
├── tests/
│   ├── system-test.js
│   ├── gemini-test.js
│   ├── security-test.js
│   ├── system-test-report.json
│   └── security-test-report.json
│
├── docs/
│   └── test-results/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── VERSION.md
└── README.md
```

### 資料夾說明

| 資料夾 | 用途 |
| --- | --- |
| public | 網站前端程式碼 |
| server | 後端 API 與 AI 服務 |
| hardware | AIoT 虛擬硬體控制 |
| deployment | Raspberry Pi 5 部署相關程式 |
| tests | 自動化測試程式 |
| docs | 專題測試成果紀錄 |

---

## ⚙️ 系統安裝與執行

### 1. 環境需求

執行本專案前，請確認已安裝：

- Node.js 22 或以上版本（建議使用受支援的 LTS 版本）
- npm
- Git
- 網頁瀏覽器
- Google Gemini API Key
- 網路連線

本專案不需要實體 Raspberry Pi 即可執行模擬模式。

### 2. 下載專案

可透過 GitHub Repository 的 Code 按鈕下載專案，
或使用 Git Clone。

```bash
git clone https://github.com/tsaiisa/travel-mystery-box.git
cd travel-mystery-box
```

### 3. 安裝 npm 套件

```bash
npm ci
```

此指令會依照 package-lock.json 安裝必要套件。

### 4. 建立環境變數

Windows PowerShell：

```powershell
Copy-Item .env.example .env
```

Linux / macOS：

```bash
cp .env.example .env
```

開啟 .env，設定以下內容：

```env
PORT=3001

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite

GEMINI_FALLBACK_MODELS=gemini-3.8-flash,gemini-2.5-flash
GEMINI_RETRY_COUNT=1
GEMINI_RETRY_DELAY_MS=2000

HARDWARE_MODE=simulation
DEPLOYMENT_TARGET=raspberry-pi-5
```

請將 YOUR_GEMINI_API_KEY 替換為自己的 API Key。

Google AI Studio：

https://aistudio.google.com/apikey

請勿將含有真實 API Key 的 .env 上傳至 GitHub。

若預設模型無法使用，可執行：

```bash
node server/list-models.js
```

查詢目前 API Key 可列出的模型，
並依照實際可用性調整模型設定。

### 5. 檢查執行環境

```bash
npm run check:deployment
```

Windows 環境出現 Raspberry Pi 實機相關警告屬預期情況。

### 6. 啟動網站

```bash
npm start
```

### 7. 開啟瀏覽器

預設網站網址：

http://localhost:3001

若修改 PORT 環境變數，
請使用對應的連接埠開啟網站。

---

## 🎮 網站操作方式

1. 開啟 Travel Mystery Box 網站。
2. 設定出發地、旅行天數及旅行人數。
3. 選擇預算、交通方式及旅行風格。
4. 按下開啟旅行盲盒按鈕。
5. 等待系統抽選旅遊目的地。
6. 等待 Gemini AI 生成個人化旅行行程。
7. 查看景點地圖及導航資訊。
8. 查看目的地天氣資訊。
9. 使用訂房及訂票平台連結。
10. 收藏喜歡的旅行行程。
11. 查看旅行歷史紀錄。

亦可透過智慧盲盒控制中心 2.0 的虛擬按鈕，
觸發 AIoT 整合旅行盲盒流程。

---

## 🔌 API 介面

### AI 行程生成 API

| Method | Endpoint | 功能 |
| --- | --- | --- |
| POST | /api/ai/itinerary | 生成 AI 旅行行程 |

請求範例：

```json
{
  "destination": "宜蘭",
  "departure": "桃園",
  "budget": 5000,
  "days": 2,
  "people": 2,
  "transport": "大眾運輸",
  "style": "自然系",
  "attractions": [],
  "estimatedBudget": {
    "total": 10000
  }
}
```

成功回傳格式示意：

```json
{
  "success": true,
  "destination": "宜蘭",
  "model": "gemini-3.5-flash-lite",
  "fallbackUsed": false,
  "attemptCount": 1,
  "itinerary": "AI 生成的旅行行程內容"
}
```

### 虛擬硬體 API

| Method | Endpoint | 功能 |
| --- | --- | --- |
| GET | /api/hardware/health | 硬體服務健康檢查 |
| GET | /api/hardware/status | 查詢硬體狀態 |
| POST | /api/hardware/led | 控制虛擬 LED |
| POST | /api/hardware/buzzer | 控制虛擬蜂鳴器 |
| POST | /api/hardware/button | 觸發虛擬按鈕 |
| POST | /api/hardware/reset | 重設硬體狀態 |

LED 與蜂鳴器控制請求範例：

```json
{
  "enabled": true
}
```

### 系統 API

| Method | Endpoint | 功能 |
| --- | --- | --- |
| GET | /api/system/health | 系統健康檢查 |
| GET | /api/system/info | 查詢執行環境與部署資訊 |

---

## 🧪 自動化測試

本專案已完成系統功能、AI 備援及安全性自動化測試。

## 📸 作品成果展示

以下為本專題實際執行及功能測試的成果紀錄。

### 1. 網站首頁

![網站首頁](docs/screenshots/01-homepage.png.png)

### 2. 個人化旅遊條件設定

![旅遊條件設定](docs/screenshots/02-travel-settings.png.png)

### 3. 旅行盲盒抽選結果

![旅行盲盒](docs/screenshots/03-mystery-box.png.png)

### 4. Gemini AI 智慧行程規劃

![AI 行程規劃](docs/screenshots/04-ai-itinerary.png.png)

### 5. 互動式地圖與景點導航

![互動式地圖](docs/screenshots/05-map.png.png)

### 6. 天氣資訊整合

![天氣資訊](docs/screenshots/06-weather.png.png)

### 7. 訂房與訂票平台整合

![訂房訂票](docs/screenshots/07-booking.png.png)

### 8. 收藏與歷史紀錄

![收藏與歷史紀錄](docs/screenshots/08-history.png.png)

### 9. AIoT 智慧盲盒控制中心

![AIoT 虛擬硬體控制](docs/screenshots/09-aiot-control.png.png)

### 10. 自動化測試成果

![自動化測試](docs/screenshots/10-test-results.png.png)

### 測試成果統計

| 測試項目 | 通過數量 | 通過率 |
|---|---:|---:|
| 系統功能測試 | 25/25 | 100% |
| Gemini AI 備援測試 | 9/9 | 100% |
| 安全性測試 | 20/20 | 100% |
| 合計 | 54/54 | 100% |

本專題已完成 GitHub 全新下載版本的安裝、執行及功能驗收。

完整測試紀錄：[查看測試成果](docs/test-results/)

---

### 測試成果

| 測試類型 | 測試數量 | 通過數量 | 通過率 |
| --- | ---: | ---: | ---: |
| 系統功能測試 | 25 | 25 | 100% |
| Gemini AI 備援模擬測試 | 9 | 9 | 100% |
| 安全性測試 | 20 | 20 | 100% |
| 合計 | 54 | 54 | 100% |

以上為專案開發環境中的測試成果，
不代表所有可能的使用情境皆已驗證。

### 1. 系統功能測試

請先於第一個 Terminal 啟動網站：

```bash
npm start
```

於第二個 Terminal 執行：

```bash
npm run test:system
```

測試內容包含：

- 網站資源載入。
- 系統 API。
- 硬體 API。
- LED 與蜂鳴器控制。
- 虛擬按鈕觸發。
- 硬體自動關閉。
- 不合法請求驗證。
- 私密檔案存取限制。

### 2. Gemini AI 備援模擬測試

```bash
npm run test:gemini
```

測試內容包含：

- 主要模型正常回應。
- 暫時性錯誤重試。
- 第一備援模型切換。
- 第二備援模型切換。
- 所有模型失敗處理。
- API 驗證錯誤處理。
- HTTP 429 錯誤處理。
- 空白 AI 回應處理。
- HTTP 404 模型錯誤處理。

此測試使用模擬 AI 回應，
不會實際消耗 Gemini API 額度。

### 3. 安全性測試

請先啟動網站，並避免同時操作旅行盲盒。

```bash
npm run test:security
```

測試內容包含：

- API Key 設定檢查。
- 環境變數範本檢查。
- Git 忽略規則檢查。
- 前端與後端敏感資訊掃描。
- 私密檔案存取限制。
- HTTP 安全性標頭。
- API 請求驗證。
- AI API 請求次數限制。

測試會刻意觸發 AI API 請求次數限制。
測試完成後，請等待至少 60 秒，
或重新啟動伺服器再進行正常操作。

### 4. 虛擬硬體測試

```bash
npm run test:hardware
```

### 5. 部署前檢查

```bash
npm run check:deployment
```

### 6. 實際 Gemini AI 連線測試

```bash
npm run test:ai
```

此測試會實際呼叫 Gemini API，
可能消耗 API 使用額度。

### 7. 平台資訊查詢

```bash
npm run platform
```

---

## 📊 測試成果紀錄

專案測試報告保存於：

```text
docs/test-results/
```

包含：

- system-test-report.json
- gemini-test-report.txt
- security-test-report.json
- deployment-report.txt
- hardware-test-report.txt

---

## 🍓 Raspberry Pi 5 部署說明

本專案以 Raspberry Pi 5 作為未來部署目標，
並提供 Linux 安裝、啟動及部署檢查程式。

建議環境：

- Raspberry Pi 5
- Raspberry Pi OS 64-bit
- ARM64
- Node.js 22 或以上版本
- npm
- 網路連線

下載專案後，進入專案資料夾：

```bash
chmod +x deployment/install.sh
chmod +x deployment/start.sh
```

執行安裝：

```bash
bash deployment/install.sh
```

若首次執行建立了 .env 範本，
請先設定自己的 Gemini API Key，再重新執行安裝。

啟動網站：

```bash
bash deployment/start.sh
```

查詢 Raspberry Pi IP 位址：

```bash
hostname -I
```

若伺服器允許區域網路連線，
且網路與防火牆設定正確，
即可透過同一區域網路中的瀏覽器存取：

```text
http://RASPBERRY_PI_IP:3001
```

完整部署操作說明：

[deployment/README.md](deployment/README.md)

注意：上述為部署準備及預定操作流程。
本專案尚未完成 Raspberry Pi 5 實機部署驗證，
目前硬體控制功能仍採用 Simulation 模式。

---

## 🔒 安全性與隱私

本專案不會將真實 Gemini API Key 儲存於前端程式碼。

所有 Gemini AI 請求皆由後端伺服器處理，
並透過 .env 環境變數讀取 API Key。

請勿公開以下檔案：

```text
.env
node_modules/
backups/
server/geocode-cache.json
```

使用者的收藏與歷史紀錄主要儲存於瀏覽器本機，
清除瀏覽器網站資料可能導致紀錄消失。

旅行條件及相關提示詞會傳送至 Gemini API，
請勿輸入不必要的個人敏感資訊。

本專案的安全性設計以課程專題及本機展示為主，
若部署為公開服務，仍須增加適當的身分驗證、
HTTPS、跨來源存取管理、整體使用額度限制
及其他正式環境安全措施。

---

## ❓ 常見問題

### 網站無法啟動

請確認已安裝 Node.js，並執行：

```bash
npm ci
```

確認 .env 已建立，且 PORT 未被其他程式占用。

### Gemini API Key 無法讀取

確認專案最外層存在 .env，
且 GEMINI_API_KEY 已正確設定。

修改 .env 後需要重新啟動伺服器。

### Gemini API 出現 HTTP 503

代表 AI 服務可能暫時無法使用。

系統會依照設定進行重試及備援模型切換。
若所有模型仍無法使用，請稍後再試。

### Gemini API 出現 HTTP 429

可能原因：

- Gemini API 使用額度或頻率限制。
- 本專案的 AI API 請求次數限制。

請等待適當時間後重新操作，
並確認 Gemini API 帳號使用額度。

### 沒有 Raspberry Pi 可以執行嗎？

可以。

本專案目前使用虛擬硬體模擬模式，
不需要實際連接 Raspberry Pi 5。

### GitHub 上的程式碼可以直接執行網站嗎？

GitHub Repository 主要用於儲存及公開原始碼。

本專案需要 Node.js Express 後端及 Gemini API Key，
因此下載專案後，必須完成環境設定並啟動伺服器。

---

## 📌 系統限制

- AI 行程生成依賴外部 Gemini API。
- AI 模型可能受到服務狀態及使用額度影響。
- 地圖與天氣資訊需要網路連線。
- AI 生成內容可能存在錯誤或過時資訊。
- 旅行費用為預估值，並非即時報價。
- 訂房訂票功能不包含實際付款或交易。
- 收藏及歷史紀錄目前採用瀏覽器本機儲存。
- 虛擬硬體狀態可能於伺服器重啟後重設。
- 尚未完成 Raspberry Pi 5 實機部署及 GPIO 測試。
- 尚未建立正式公開網站的使用者登入機制。

---

## 🚀 未來發展方向

- Raspberry Pi 5 實體按鈕與 GPIO 整合。
- 實體 LED 及蜂鳴器控制。
- 使用者帳號與登入功能。
- 雲端資料庫及跨裝置同步。
- 即時交通與旅遊資訊整合。
- 更完整的旅遊預算最佳化。
- AI 個人化旅遊推薦。
- 多人共同旅行規劃。
- 正式網站部署及服務安全性強化。

---

## 👩‍💻 開發者資訊

- 專案名稱：Travel Mystery Box｜智慧旅行盲盒
- 開發者：蔡佳珍
- 學校：國立中央大學
- 系所：企業管理學系
- 課程：AIoT 產品發展與實作
- 專案類型：AIoT 課程專題
- 開發年份：2026
- 專案版本：1.0.0

---

## 📚 相關技術資源

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [Google Gemini API](https://ai.google.dev/)
- [Google AI Studio](https://aistudio.google.com/)
- [Leaflet](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Raspberry Pi](https://www.raspberrypi.com/)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)

# 🎁 Travel Mystery Box｜智慧旅行盲盒

> 讓旅行不再只是計畫，而是一場充滿驚喜的探索。

![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow)
![Express](https://img.shields.io/badge/Express-Backend-black)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4)
![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-5-C51A4A)
![Hardware](https://img.shields.io/badge/Hardware-Simulation-orange)
![Tests](https://img.shields.io/badge/Tests-54%2F54%20Passed-brightgreen)

---

## 📖 專案介紹

Travel Mystery Box（智慧旅行盲盒）是一款結合人工智慧、
旅遊資訊整合與 AIoT 虛擬硬體控制的互動式旅行規劃網站。

使用者只需要輸入出發地、旅行天數、旅行人數、
預算、交通方式及旅遊風格，即可透過旅行盲盒
隨機抽選符合條件的旅遊目的地。

系統進一步透過 Google Gemini AI 生成個人化旅行行程，
並整合互動式地圖、景點導航、天氣資訊、
訂房訂票平台及收藏與歷史紀錄功能。

本專案亦以 Raspberry Pi 5 作為硬體部署目標，
建立虛擬按鈕、LED、蜂鳴器及智慧盲盒控制中心，
展示 AI 與 IoT 技術整合的應用方式。

目前系統於 Windows 環境完成開發及測試，
硬體部分採用 Simulation 模擬模式，
並提供 Raspberry Pi 5 部署程式及操作說明。

---

## 🎯 開發動機

現代旅遊平台雖然提供大量景點、住宿及交通資訊，
但使用者仍需要花費許多時間搜尋、比較及規劃行程。

對於沒有明確旅遊目的地、缺乏規劃經驗，
或希望體驗不同旅行方式的使用者而言，
旅遊規劃本身可能成為一項負擔。

因此，本專案透過盲盒抽選機制結合生成式 AI，
降低旅遊規劃的時間成本，
並增加旅行過程中的探索感與趣味性。

同時透過 AIoT 虛擬硬體整合，
展示未來將網頁服務與實體互動裝置結合的可能性。

---

## ✨ 主要功能

### 1. 個人化旅遊條件設定

使用者可以依照自己的需求設定：

- 出發地
- 旅行天數
- 旅行人數
- 每人旅行預算
- 交通方式
- 旅行風格

系統依據設定條件篩選適合的旅遊目的地。

### 2. 旅行盲盒抽選

- 隨機抽選符合條件的旅遊目的地。
- 提供盲盒開啟動畫。
- 顯示目的地及推薦景點。
- 提供預估旅行費用。
- 支援重新抽選功能。

### 3. Gemini AI 智慧行程規劃

透過 Google Gemini API 生成個人化旅行行程。

生成內容包含：

- 旅行主題
- 每日詳細行程
- 景點安排
- 美食推薦
- 交通方式建議
- 住宿建議
- 預估旅行費用
- 驚喜旅行任務
- 旅行注意事項

AI 生成的資訊僅供旅遊規劃參考，
實際價格、營業時間及交通班次仍須自行確認。

### 4. AI 自動備援與重試機制

為降低單一 AI 模型暫時無法提供服務的影響，
本專案建立多模型備援與重試機制。

預設模型配置：

| 模型類型 | 模型名稱 |
| --- | --- |
| 主要模型 | gemini-3.5-flash-lite |
| 第一備援模型 | gemini-3.8-flash |
| 第二備援模型 | gemini-2.5-flash |

主要功能：

- 暫時性錯誤自動重試。
- 主要模型失敗時切換備援模型。
- 處理 HTTP 429、503 等暫時性錯誤。
- 非暫時性驗證錯誤停止重試。
- 回傳實際使用模型與嘗試次數。
- 避免單一模型失效直接中斷服務。

模型可用性與使用額度依 Google Gemini API
及使用者帳號權限而定，可透過環境變數調整。

### 5. 收藏與歷史紀錄

- 收藏喜歡的旅行目的地。
- 保存旅行盲盒抽選紀錄。
- 保存已生成的 AI 旅行行程。
- 支援查看及管理歷史紀錄。
- 使用瀏覽器本機儲存保存資料。

### 6. 互動式地圖與導航

- 使用 Leaflet 建立互動式地圖。
- 整合 OpenStreetMap 地圖資訊。
- 查詢景點座標。
- 顯示景點地圖標記。
- 提供 Google Maps 外部導航連結。
- 將 AI 生成的旅行行程轉換為地圖標記。

### 7. 天氣資訊整合

- 查詢旅遊目的地天氣資訊。
- 提供氣溫及天氣狀況。
- 協助使用者安排旅行活動。
- 提供旅遊規劃參考資訊。

### 8. 訂房與訂票平台整合

- 提供住宿搜尋平台連結。
- 提供交通訂票平台連結。
- 提供旅遊活動及票券搜尋連結。
- 降低使用者另外搜尋相關資訊的時間。

本功能提供外部平台導引，
不包含站內訂房、實際交易或付款功能。

### 9. Raspberry Pi 5 虛擬硬體控制

建立 AIoT 虛擬硬體模擬模組，包含：

- 虛擬實體按鈕。
- LED 燈號模擬。
- 蜂鳴器狀態模擬。
- 按鈕觸發次數統計。
- 最後觸發時間紀錄。
- 硬體狀態查詢。
- 硬體重設功能。
- LED 與蜂鳴器自動關閉機制。

目前所有硬體功能皆於 Simulation 模式執行，
不需要連接實體 Raspberry Pi 即可操作。

### 10. 智慧盲盒控制中心 2.0

整合旅行盲盒、Gemini AI 與虛擬硬體控制，
並提供四階段執行進度顯示。

執行流程：

1. 觸發虛擬硬體按鈕。
2. 抽選旅行目的地。
3. 生成 Gemini AI 旅行行程。
4. 完成智慧旅行盲盒。

控制中心可顯示：

- 硬體連線狀態。
- 硬體執行模式。
- LED 與蜂鳴器狀態。
- 旅行目的地。
- 系統執行進度。
- AIoT 整合執行結果。

### 11. Raspberry Pi 5 部署準備

本專案提供：

- 作業系統與硬體平台偵測。
- Node.js 執行環境檢查。
- 必要檔案與套件檢查。
- Linux 安裝腳本。
- Linux 啟動腳本。
- systemd 服務設定範本。
- Raspberry Pi 5 部署操作說明。

目前已完成 Windows 環境部署前檢查，
尚未進行 Raspberry Pi 5 實機部署及 GPIO 測試。

### 12. 系統安全性設計

- Gemini API Key 儲存於後端環境變數。
- 前端程式碼不包含真實 API Key。
- 使用 .gitignore 排除敏感設定。
- Express 僅公開 public 靜態資源。
- API 請求資料格式驗證。
- JSON 請求大小限制為 100 KB。
- AI API 每個來源 IP 每分鐘最多五次請求。
- HTTP 基礎安全性標頭。
- 隱藏 Express 框架識別標頭。
- 自動化敏感資訊掃描。
- 自動化安全性測試。

---

## 🛠️ 使用技術

| 類別 | 技術 |
| --- | --- |
| 前端 | HTML5、CSS3、JavaScript |
| 後端 | Node.js、Express.js |
| 人工智慧 | Google Gemini API |
| AI SDK | @google/genai |
| 地圖 | Leaflet、OpenStreetMap |
| 導航 | Google Maps |
| 天氣 | 外部天氣資訊 API |
| 資料儲存 | LocalStorage、JSON |
| 環境變數 | dotenv |
| API 安全性 | express-rate-limit |
| AIoT | Raspberry Pi 5 Simulation |
| 自動化測試 | Node.js Assert、Fetch API |
| 開發工具 | Cursor |
| 版本控制 | Git、GitHub |
| 開發環境 | Windows |
| 部署目標 | Raspberry Pi OS / ARM64 |

---

## 🏗️ 系統架構

```mermaid
flowchart TD
    A["使用者"] --> B["Travel Mystery Box 網頁"]
    B --> C["旅行條件設定"]
    C --> D["旅行盲盒抽選"]
    B --> E["智慧盲盒控制中心"]
    B --> F["Node.js Express 後端"]

    D --> F
    E --> F

    F --> G["API 驗證與安全性機制"]
    G --> H["Gemini AI 備援服務"]
    G --> I["虛擬硬體控制模組"]
    G --> J["地圖與天氣相關服務"]

    H --> K["主要 Gemini 模型"]
    H --> L["第一備援模型"]
    H --> M["第二備援模型"]

    I --> N["虛擬按鈕"]
    I --> O["LED 模擬"]
    I --> P["蜂鳴器模擬"]

    J --> Q["外部資訊 API"]

    H --> R["個人化旅行行程"]
    R --> B

    B --> S["收藏與歷史紀錄"]
    B --> T["訂房與訂票平台"]

    S --> U["LocalStorage"]
```

---

## 🔄 系統操作流程

```mermaid
flowchart TD
    A["開啟旅行盲盒網站"] --> B["設定旅行條件"]
    B --> C["按下旅行盲盒按鈕"]
    C --> D["觸發虛擬硬體"]
    D --> E["抽選旅遊目的地"]
    E --> F["發送 AI 行程生成請求"]
    F --> G["API 安全性檢查"]

    G --> H{"請求是否符合規則"}
    H -->|否| I["顯示錯誤提示"]
    H -->|是| J["呼叫主要 Gemini 模型"]

    J --> K{"AI 生成成功"}
    K -->|否| L["依錯誤類型重試或切換模型"]
    L --> M{"備援或重試成功"}
    M -->|否| I
    M -->|是| N["顯示 AI 旅行行程"]

    K -->|是| N

    N --> O["查看地圖與景點"]
    N --> P["查看天氣資訊"]
    N --> Q["查看訂房訂票平台"]
    N --> R["收藏旅行行程"]
    N --> S["完成智慧旅行盲盒"]
```

---

## 📂 專案目錄結構

```text
travel-mystery-box/
│
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── destinations.js
│   ├── hardware.js
│   └── favicon.svg
│
├── server/
│   ├── server.js
│   ├── geminiService.js
│   ├── hardwareRoutes.js
│   ├── systemRoutes.js
│   ├── securityMiddleware.js
│   ├── list-models.js
│   └── test-ai.js
│
├── hardware/
│   ├── hardwareController.js
│   └── testHardware.js
│
├── deployment/
│   ├── platform.js
│   ├── check-deployment.js
│   ├── install.sh
│   ├── start.sh
│   ├── travel-mystery-box.service
│   └── README.md
│
├── tests/
│   ├── system-test.js
│   ├── gemini-test.js
│   ├── security-test.js
│   ├── system-test-report.json
│   └── security-test-report.json
│
├── docs/
│   └── test-results/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── VERSION.md
└── README.md
```

### 資料夾說明

| 資料夾 | 用途 |
| --- | --- |
| public | 網站前端程式碼 |
| server | 後端 API 與 AI 服務 |
| hardware | AIoT 虛擬硬體控制 |
| deployment | Raspberry Pi 5 部署相關程式 |
| tests | 自動化測試程式 |
| docs | 專題測試成果紀錄 |

---

## ⚙️ 系統安裝與執行

### 1. 環境需求

執行本專案前，請確認已安裝：

- Node.js 22 或以上版本（建議使用受支援的 LTS 版本）
- npm
- Git
- 網頁瀏覽器
- Google Gemini API Key
- 網路連線

本專案不需要實體 Raspberry Pi 即可執行模擬模式。

### 2. 下載專案

可透過 GitHub Repository 的 Code 按鈕下載專案，
或使用 Git Clone。

```bash
git clone <YOUR_REPOSITORY_URL>
cd travel-mystery-box
```

請將 YOUR_REPOSITORY_URL 替換為實際 Repository 網址。

### 3. 安裝 npm 套件

```bash
npm ci
```

此指令會依照 package-lock.json 安裝必要套件。

### 4. 建立環境變數

Windows PowerShell：

```powershell
Copy-Item .env.example .env
```

Linux / macOS：

```bash
cp .env.example .env
```

開啟 .env，設定以下內容：

```env
PORT=3001

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite

GEMINI_FALLBACK_MODELS=gemini-3.8-flash,gemini-2.5-flash
GEMINI_RETRY_COUNT=1
GEMINI_RETRY_DELAY_MS=2000

HARDWARE_MODE=simulation
DEPLOYMENT_TARGET=raspberry-pi-5
```

請將 YOUR_GEMINI_API_KEY 替換為自己的 API Key。

Google AI Studio：

https://aistudio.google.com/apikey

請勿將含有真實 API Key 的 .env 上傳至 GitHub。

若預設模型無法使用，可執行：

```bash
node server/list-models.js
```

查詢目前 API Key 可列出的模型，
並依照實際可用性調整模型設定。

### 5. 檢查執行環境

```bash
npm run check:deployment
```

Windows 環境出現 Raspberry Pi 實機相關警告屬預期情況。

### 6. 啟動網站

```bash
npm start
```

### 7. 開啟瀏覽器

預設網站網址：

http://localhost:3001

若修改 PORT 環境變數，
請使用對應的連接埠開啟網站。

---

## 🎮 網站操作方式

1. 開啟 Travel Mystery Box 網站。
2. 設定出發地、旅行天數及旅行人數。
3. 選擇預算、交通方式及旅行風格。
4. 按下開啟旅行盲盒按鈕。
5. 等待系統抽選旅遊目的地。
6. 等待 Gemini AI 生成個人化旅行行程。
7. 查看景點地圖及導航資訊。
8. 查看目的地天氣資訊。
9. 使用訂房及訂票平台連結。
10. 收藏喜歡的旅行行程。
11. 查看旅行歷史紀錄。

亦可透過智慧盲盒控制中心 2.0 的虛擬按鈕，
觸發 AIoT 整合旅行盲盒流程。

---

## 🔌 API 介面

### AI 行程生成 API

| Method | Endpoint | 功能 |
| --- | --- | --- |
| POST | /api/ai/itinerary | 生成 AI 旅行行程 |

請求範例：

```json
{
  "destination": "宜蘭",
  "departure": "桃園",
  "budget": 5000,
  "days": 2,
  "people": 2,
  "transport": "大眾運輸",
  "style": "自然系",
  "attractions": [],
  "estimatedBudget": {
    "total": 10000
  }
}
```

成功回傳格式示意：

```json
{
  "success": true,
  "destination": "宜蘭",
  "model": "gemini-3.5-flash-lite",
  "fallbackUsed": false,
  "attemptCount": 1,
  "itinerary": "AI 生成的旅行行程內容"
}
```

### 虛擬硬體 API

| Method | Endpoint | 功能 |
| --- | --- | --- |
| GET | /api/hardware/health | 硬體服務健康檢查 |
| GET | /api/hardware/status | 查詢硬體狀態 |
| POST | /api/hardware/led | 控制虛擬 LED |
| POST | /api/hardware/buzzer | 控制虛擬蜂鳴器 |
| POST | /api/hardware/button | 觸發虛擬按鈕 |
| POST | /api/hardware/reset | 重設硬體狀態 |

LED 與蜂鳴器控制請求範例：

```json
{
  "enabled": true
}
```

### 系統 API

| Method | Endpoint | 功能 |
| --- | --- | --- |
| GET | /api/system/health | 系統健康檢查 |
| GET | /api/system/info | 查詢執行環境與部署資訊 |

---

## 🧪 自動化測試

本專案已完成系統功能、AI 備援及安全性自動化測試。

### 測試成果

| 測試類型 | 測試數量 | 通過數量 | 通過率 |
| --- | ---: | ---: | ---: |
| 系統功能測試 | 25 | 25 | 100% |
| Gemini AI 備援模擬測試 | 9 | 9 | 100% |
| 安全性測試 | 20 | 20 | 100% |
| 合計 | 54 | 54 | 100% |

以上為專案開發環境中的測試成果，
不代表所有可能的使用情境皆已驗證。

### 1. 系統功能測試

請先於第一個 Terminal 啟動網站：

```bash
npm start
```

於第二個 Terminal 執行：

```bash
npm run test:system
```

測試內容包含：

- 網站資源載入。
- 系統 API。
- 硬體 API。
- LED 與蜂鳴器控制。
- 虛擬按鈕觸發。
- 硬體自動關閉。
- 不合法請求驗證。
- 私密檔案存取限制。

### 2. Gemini AI 備援模擬測試

```bash
npm run test:gemini
```

測試內容包含：

- 主要模型正常回應。
- 暫時性錯誤重試。
- 第一備援模型切換。
- 第二備援模型切換。
- 所有模型失敗處理。
- API 驗證錯誤處理。
- HTTP 429 錯誤處理。
- 空白 AI 回應處理。
- HTTP 404 模型錯誤處理。

此測試使用模擬 AI 回應，
不會實際消耗 Gemini API 額度。

### 3. 安全性測試

請先啟動網站，並避免同時操作旅行盲盒。

```bash
npm run test:security
```

測試內容包含：

- API Key 設定檢查。
- 環境變數範本檢查。
- Git 忽略規則檢查。
- 前端與後端敏感資訊掃描。
- 私密檔案存取限制。
- HTTP 安全性標頭。
- API 請求驗證。
- AI API 請求次數限制。

測試會刻意觸發 AI API 請求次數限制。
測試完成後，請等待至少 60 秒，
或重新啟動伺服器再進行正常操作。

### 4. 虛擬硬體測試

```bash
npm run test:hardware
```

### 5. 部署前檢查

```bash
npm run check:deployment
```

### 6. 實際 Gemini AI 連線測試

```bash
npm run test:ai
```

此測試會實際呼叫 Gemini API，
可能消耗 API 使用額度。

### 7. 平台資訊查詢

```bash
npm run platform
```

---

## 📊 測試成果紀錄

專案測試報告保存於：

```text
docs/test-results/
```

包含：

- system-test-report.json
- gemini-test-report.txt
- security-test-report.json
- deployment-report.txt
- hardware-test-report.txt

---

## 🍓 Raspberry Pi 5 部署說明

本專案以 Raspberry Pi 5 作為未來部署目標，
並提供 Linux 安裝、啟動及部署檢查程式。

建議環境：

- Raspberry Pi 5
- Raspberry Pi OS 64-bit
- ARM64
- Node.js 22 或以上版本
- npm
- 網路連線

下載專案後，進入專案資料夾：

```bash
chmod +x deployment/install.sh
chmod +x deployment/start.sh
```

執行安裝：

```bash
bash deployment/install.sh
```

若首次執行建立了 .env 範本，
請先設定自己的 Gemini API Key，再重新執行安裝。

啟動網站：

```bash
bash deployment/start.sh
```

查詢 Raspberry Pi IP 位址：

```bash
hostname -I
```

若伺服器允許區域網路連線，
且網路與防火牆設定正確，
即可透過同一區域網路中的瀏覽器存取：

```text
http://RASPBERRY_PI_IP:3001
```

完整部署操作說明：

[deployment/README.md](deployment/README.md)

注意：上述為部署準備及預定操作流程。
本專案尚未完成 Raspberry Pi 5 實機部署驗證，
目前硬體控制功能仍採用 Simulation 模式。

---

## 🔒 安全性與隱私

本專案不會將真實 Gemini API Key 儲存於前端程式碼。

所有 Gemini AI 請求皆由後端伺服器處理，
並透過 .env 環境變數讀取 API Key。

請勿公開以下檔案：

```text
.env
node_modules/
backups/
server/geocode-cache.json
```

使用者的收藏與歷史紀錄主要儲存於瀏覽器本機，
清除瀏覽器網站資料可能導致紀錄消失。

旅行條件及相關提示詞會傳送至 Gemini API，
請勿輸入不必要的個人敏感資訊。

本專案的安全性設計以課程專題及本機展示為主，
若部署為公開服務，仍須增加適當的身分驗證、
HTTPS、跨來源存取管理、整體使用額度限制
及其他正式環境安全措施。

---

## ❓ 常見問題

### 網站無法啟動

請確認已安裝 Node.js，並執行：

```bash
npm ci
```

確認 .env 已建立，且 PORT 未被其他程式占用。

### Gemini API Key 無法讀取

確認專案最外層存在 .env，
且 GEMINI_API_KEY 已正確設定。

修改 .env 後需要重新啟動伺服器。

### Gemini API 出現 HTTP 503

代表 AI 服務可能暫時無法使用。

系統會依照設定進行重試及備援模型切換。
若所有模型仍無法使用，請稍後再試。

### Gemini API 出現 HTTP 429

可能原因：

- Gemini API 使用額度或頻率限制。
- 本專案的 AI API 請求次數限制。

請等待適當時間後重新操作，
並確認 Gemini API 帳號使用額度。

### 沒有 Raspberry Pi 可以執行嗎？

可以。

本專案目前使用虛擬硬體模擬模式，
不需要實際連接 Raspberry Pi 5。

### GitHub 上的程式碼可以直接執行網站嗎？

GitHub Repository 主要用於儲存及公開原始碼。

本專案需要 Node.js Express 後端及 Gemini API Key，
因此下載專案後，必須完成環境設定並啟動伺服器。

---

## 📌 系統限制

- AI 行程生成依賴外部 Gemini API。
- AI 模型可能受到服務狀態及使用額度影響。
- 地圖與天氣資訊需要網路連線。
- AI 生成內容可能存在錯誤或過時資訊。
- 旅行費用為預估值，並非即時報價。
- 訂房訂票功能不包含實際付款或交易。
- 收藏及歷史紀錄目前採用瀏覽器本機儲存。
- 虛擬硬體狀態可能於伺服器重啟後重設。
- 尚未完成 Raspberry Pi 5 實機部署及 GPIO 測試。
- 尚未建立正式公開網站的使用者登入機制。

---

## 🚀 未來發展方向

- Raspberry Pi 5 實體按鈕與 GPIO 整合。
- 實體 LED 及蜂鳴器控制。
- 使用者帳號與登入功能。
- 雲端資料庫及跨裝置同步。
- 即時交通與旅遊資訊整合。
- 更完整的旅遊預算最佳化。
- AI 個人化旅遊推薦。
- 多人共同旅行規劃。
- 正式網站部署及服務安全性強化。

---

## 👩‍💻 開發者資訊

- 專案名稱：Travel Mystery Box｜智慧旅行盲盒
- 開發者：蔡佳珍
- 學校：國立中央大學
- 系所：企業管理學系
- 課程：AIoT 產品發展與實作
- 專案類型：AIoT 課程專題
- 開發年份：2026
- 專案版本：1.0.0

---

## 📚 相關技術資源

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [Google Gemini API](https://ai.google.dev/)
- [Google AI Studio](https://aistudio.google.com/)
- [Leaflet](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Raspberry Pi](https://www.raspberrypi.com/)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)

---

## 📄 專案聲明

本專案為課程學習及技術展示用途。

外部 API、地圖、旅遊平台及相關服務之權利，
均屬各原始服務提供者所有。

公開本 Repository 不代表已授予他人任意重製、
修改或商業使用本專案原始碼的授權。

---

**Travel Mystery Box — Discover the Unexpected.**
讓每一次旅行，都成為一場未知的驚喜。
---

## 📄 專案聲明

本專案為課程學習及技術展示用途。

外部 API、地圖、旅遊平台及相關服務之權利，
均屬各原始服務提供者所有。

公開本 Repository 不代表已授予他人任意重製、
修改或商業使用本專案原始碼的授權。

---

**Travel Mystery Box — Discover the Unexpected.**

讓每一次旅行，都成為一場未知的驚喜。
