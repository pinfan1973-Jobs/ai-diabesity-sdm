/**
 * Diabesity 診前互動衛教（SDM）匿名統計接收程式
 * 部署方式：Google 試算表 → 擴充功能 → Apps Script → 貼上本檔 → 部署 → 網頁應用程式
 *
 * 隱私原則：本程式僅接收匿名偏好與提問摘要，不收集姓名、病歷號、電話或身分證字號。
 */

const SHEET_NAME = "SDM_Records";
const HEADERS = [
  "送出時間",
  "匿名代號",
  "舒適預算",
  "時間承諾",
  "職業／作息",
  "健康狀況勾選",
  "優先目標",
  "用藥方式偏好",
  "最在意副作用",
  "系統排序 #1",
  "系統排序 #2",
  "病人主動勾選藥物",
  "AI 額外提問（待問醫師）"
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const sheet = getOrCreateSheet();
    const row = [
      new Date(),
      String(data.sessionId || "").slice(0, 40),
      String(data.budget || "").slice(0, 100),
      String(data.commitment || "").slice(0, 100),
      String(data.persona || "").slice(0, 100),
      String(data.conditions || "").slice(0, 300),
      String(data.goal || "").slice(0, 100),
      String(data.route || "").slice(0, 100),
      String(data.sideEffectWorry || "").slice(0, 100),
      String(data.top1 || "").slice(0, 100),
      String(data.top2 || "").slice(0, 100),
      String(data.pickedDrugs || "").slice(0, 200),
      String(data.extraQuestions || "").slice(0, 1000)
    ];
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "Diabesity SDM Anonymous Logger" }))
    .setMimeType(ContentService.MimeType.JSON);
}
