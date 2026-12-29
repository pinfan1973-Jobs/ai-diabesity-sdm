# Diabesity 診前互動衛教與醫病共享決策（SDM）工具

這是一個**純前端、零建置依賴**的互動式網頁，專為糖尿病合併肥胖（diabesity）病人在候診區使用而設計。病人透過手機掃描 QR code，花 2–3 分鐘點選互動問答，即可了解適合自己與醫師討論的藥物方向，並產出一份**「帶進診間的決策摘要」**。

## 線上網址與 QR Code

- **病人掃描網址（糖尿病合併肥胖版）**：https://pinfan1973-jobs.github.io/ai-diabesity-sdm/
- **可列印 QR Code 海報（糖尿病版）**：https://pinfan1973-jobs.github.io/ai-diabesity-sdm/qr-poster.html
- **病人掃描網址（無糖尿病單純減重版）**：https://pinfan1973-jobs.github.io/ai-diabesity-sdm/obesity/
- **可列印 QR Code 海報（無糖尿病版）**：https://pinfan1973-jobs.github.io/ai-diabesity-sdm/obesity/qr-poster.html
- **Repository**：https://github.com/pinfan1973-Jobs/ai-diabesity-sdm
- **高解析 QR Code 圖檔**：`clinic-qr.png`（更新網頁並 `git push` 後自動同步，**QR code 不用重印**）

## 核心特色

- **純靜態零成本架構**：HTML / CSS / JS，免登入、免伺服器、零 API 成本，所有輸入資料皆留在病人手機端。
- **7 步「零尷尬」引導流程（已對齊診前語音摘要《關掉飢餓噪音防海嘯式反彈》順序）**：
  1. 用藥方式與對針頭的接受度（口服／每週一針／都可以）
  2. 早晨作息規律性／職業型態（同步自 `AI Diabesity SDM` 之《10種行業的不同減重選擇》）
  3. 核心器官的保護目標
  4. 每月自費或健保預算考量（校正後金額：0 元健保優先／每月 NT\$ 3,000～6,000／每月 NT\$ 4,000～9,000 以上）
  5. 時間軸承諾（一年黃金習慣重塑期／3～6 個月／穩健控糖不設期限）
  6. 健康狀況（複選：心血管、脂肪肝／MASH、心衰竭、CKD、高 HbA1c、腸胃敏感、胰臟炎、低血糖風險）
  7. 最在意的副作用（複選；9 個獨立單一選項打亂排序；勾選 3 項以上優先考量猛健樂）
- **AI 同理心回應**：每個選項後皆給予溫暖、不帶評判的安撫回應。
- **4 種核心藥物（已移除台灣停用之善纖達）**：
  1. 猛健樂（Mounjaro）｜Tirzepatide
  2. 週纖達（Wegovy）｜Semaglutide 2.4 mg
  3. 瑞倍適（Rybelsus）｜口服 Semaglutide
  4. 排糖藥（SGLT2i，口服；符合條件可健保給付，若自費費用亦明顯低於針劑與瑞倍適）
- **三色護欄「問問 AI 小幫手」**：
  - 🟢 **一般衛教問題**：依知識庫白話回答
  - 🟡 **需個別評估的專業問題**：不亂猜、不開處方，**自動加入「診間摘要」**交給醫師
  - 🔴 **紅旗警訊**：醒目提醒立即通知現場醫護或急診就醫

## 檔案結構

- `index.html` — 主頁面結構（含歡迎頁、7 步對話區、4 頁籤結果區）
- `styles.css` — 手機優先、高對比、三色對話氣泡與列印樣式
- `app.js` — 對話引擎、配對邏輯、三色護欄 AI 小幫手、防快取資料載入與離線 fallback
- `data/drugs.json` — 4 種核心藥物資料
- `data/questions.json` — 7 步互動問答與同理回應
- `data/personas.json` — 10 種職業／生活作息人設與專屬衛教提醒
- `data/faq.json` — 11 個高頻常見問題（6 大分類）
- `audio/intro-audio.m4a` — 診前語音摘要（《關掉飢餓噪音防海嘯式反彈》，4:58）
- `clinic-qr.png` — 600×600 高解析 QR code 圖片
- `qr-poster.html` — 可直接列印的候診區 QR code 海報頁
- `NOTEBOOKLM_IMPORT_GUIDE.md` — 從 NotebookLM 匯入資料的提示詞指南
- `REFERENCES.md` — 核心臨床試驗參考文獻、DOI 與 T2D vs. 非糖尿病減重幅度對照表
- `google-apps-script/Code.gs` — Google Sheet 匿名統計接收程式（對應試算表：`雲嘉減重病人的偏好的試算表`，工作表：`SDM_Records`）
- `GOOGLE_SHEET_SETUP.md` — Google Sheet 3 分鐘設定教學
- `agent.md` — 本專案說明與維護指引

## 開發與維護規範（Agent 指引）

- 變更藥物資料、問答選項、職業情境或 FAQ 時，請同步更新 `data/*.json` 與 `app.js` 中的 `DEFAULT_DATA`。
- 推送前務必執行 `node --check app.js` 與 JSON 解析檢查，避免語法錯誤影響線上頁面。
- 介面文案一律維持**繁體中文**、白話且對長輩友善。
- 任何臨床建議皆須保留「僅供診前衛教與醫病共享決策討論，不替代醫師處方」原則。
