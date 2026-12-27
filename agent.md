# Diabesity 診前互動衛教與醫病共享決策（SDM）工具

這是一個**純前端、零建置依賴**的互動式網頁原型，專為糖尿病合併肥胖（diabesity）病人在候診區使用而設計。病人透過手機掃描 QR code，花 2–3 分鐘點選互動問答，即可了解適合自己與醫師討論的藥物方向，並產出一份**「帶進診間的決策摘要」**。

## 特色

- **方案 A 架構**：純靜態網頁（HTML / CSS / JS），免登入、免伺服器、零 API 成本，所有輸入資料皆留在病人手機端，隱私安全。
- **長輩與手機友善**：對話氣泡引導、大按鈕觸控、高對比字體，支援列印／另存 PDF。
- **內容與介面分離**：所有藥物資料、問答流程、FAQ 皆存放於 `data/` 資料夾內的 JSON 檔案，方便隨時用 **NotebookLM** 審定內容替換。
- **雙模式運作**：部署於伺服器（如 GitHub Pages）時自動讀取 `data/*.json`；若直接雙擊 `index.html` 開啟，會自動使用 `app.js` 內的同步預設資料，不會出現空白錯誤。

## 檔案結構

- `index.html` — 主頁面結構
- `styles.css` — 溫暖、清晰的醫療衛教視覺樣式
- `app.js` — 對話流程引擎、藥物配對邏輯、FAQ 與 SDM 摘要
- `data/drugs.json` — 藥物比較資料庫
- `data/questions.json` — 互動問答步驟定義
- `data/faq.json` — 常見問題標準回答
- `NOTEBOOKLM_IMPORT_GUIDE.md` — 從 NotebookLM 匯入資料的提示詞指南
- `agent.md` — 本專案說明與協作指引

## 本機預覽

方式一：直接雙擊 `index.html` 即可體驗。  
方式二（推薦，可即時預覽 `data/*.json` 修改結果）：

```bash
python -m http.server 8000
```

然後用瀏覽器打開 `http://localhost:8000`。

## 部署到 GitHub Pages（產生 QR Code 給病人掃描）

1. 將此資料夾推上 GitHub repository。
2. 到 GitHub repo 的 **Settings → Pages**。
3. Source 選擇 `main` branch、資料夾選擇 `/ (root)`，按 Save。
4. 取得公開網址後，即可產生 QR code 貼在診間或候診區。

> **提醒**：初版 `data/*.json` 內為台灣臨床常見藥物類別範本，上線給病人使用前，請務必以您審核過的臨床內容（如 NotebookLM 筆記本）替換與校對。

## 開發與維護規範（Agent 指引）

- 變更藥物資料、問答選項或 FAQ 時，請同步更新 `data/*.json` 與 `app.js` 中的 `DEFAULT_DATA`，確保直接雙擊開啟 `index.html` 時也能顯示最新內容。
- 介面文案一律維持**繁體中文**、白話且對長輩友善。
- 任何臨床建議皆須保留「僅供診前衛教與醫病共享決策討論，不替代醫師處方」的原則。
