# 從 Gemini NotebookLM 匯入資料指南

這個網頁工具採用「**資料與介面分離**」設計。您不用改寫網頁程式碼，只要把 NotebookLM 裡整理好的資料轉換成 JSON，貼進 `data/` 資料夾即可更新。

## 步驟一：在 NotebookLM 產生結構化藥物清單

打開您的糖尿病減重 NotebookLM 筆記本，貼上以下提示詞：

```text
請嚴格根據本筆記本內的資料，為我整理一份給糖尿病合併肥胖（diabesity）病人閱讀的「繁體中文」用藥比較 JSON。
語氣要溫暖、白話、避免艱深術語，不要自行編造筆記本裡沒有的內容。

請依照以下格式輸出 JSON：
{
  "drugs": [
    {
      "id": "英文小寫代號",
      "name": "藥物類別或學名（例：Tirzepatide）",
      "shortName": "簡短按鈕名稱",
      "category": "針劑 或 口服",
      "route": "weekly_injection 或 oral 或 daily_injection",
      "routeLabel": "給藥方式白話說明",
      "glycemicEffect": "控糖效果描述",
      "glycemicScore": 1到5的整數,
      "weightLossEffect": "減重效果描述",
      "weightLossScore": 1到5的整數,
      "cardioRenal": "心腎保護說明",
      "costLevel": "nhi 或 mixed 或 self_pay",
      "costLabel": "健保/自費方向說明",
      "hypoRisk": "低血糖風險說明",
      "commonSideEffects": ["副作用1", "副作用2"],
      "cautions": ["注意事項或禁忌症1", "注意事項2"],
      "suitableFor": ["適合族群描述1", "適合族群描述2"],
      "summary": "一句話總結這個選項的特點"
    }
  ]
}
```

## 步驟二：在 NotebookLM 產生常見問題 Q&A

```text
請嚴格根據本筆記本內的資料，整理 8–12 個糖尿病病人在選擇減重藥物前最常問的問題與白話解答（繁體中文），
並依以下 JSON 格式輸出：
{
  "faqs": [
    {
      "id": "簡短英文代號",
      "category": "分類（例：用藥方式、副作用處理、減重期待、費用給付）",
      "question": "病人的常見問題？",
      "answer": "清楚、簡短、不超過 4 句的標準解答。"
    }
  ]
}
```

## 步驟三：貼入專案或交給我幫您整合

- 您可直接將輸出的 JSON 覆蓋到 `data/drugs.json` 與 `data/faq.json`。
- 或者把 NotebookLM 的文字直接貼到對話中，我會幫您校對格式並同步更新 `data/` 與 `app.js` 內的離線 fallback 資料。
