/* Holiday Practice Hub: Google Sheet receiver.

   Paste this into Extensions > Apps Script in the practice Google Sheet,
   then follow tools/practice-sheet/SETUP.md. It only accepts a 4-digit
   practice code, an event id, a lesson number and a score. No names. */

var RESULTS = "Results";
var PROGRESS = "Progress";

// Run once from the Apps Script editor to build the two tabs.
function setup() {
  var results = sheet_(RESULTS);
  results.getRange(1, 1, 1, 7)
    .setValues([["Time", "Code", "Event", "Lesson", "Score", "Out of", "Lesson name"]])
    .setFontWeight("bold");
  results.setFrozenRows(1);

  var progress = sheet_(PROGRESS);
  progress.getRange("A1").setFormula(
    '=IFERROR(QUERY(Results!B:G, "select B, max(E) where B is not null group by B pivot G label B \'Code\'", 1), "No scores yet")');
  progress.getRange("A1:1").setFontWeight("bold");
  progress.setFrozenRows(1);
  progress.setFrozenColumns(1);
  SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(progress);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var code = String(d.code || "");
    var event = String(d.event || "");
    var lesson = Number(d.lesson), score = Number(d.score), total = Number(d.total);
    if (!/^\d{4}$/.test(code) || !/^[a-z0-9-]{1,40}$/.test(event) ||
        !whole_(lesson, 1, 20) || !whole_(total, 1, 50) || !whole_(score, 0, total)) {
      return text_("rejected");
    }
    // The leading apostrophe keeps codes like 0042 as text, so the zeros stay.
    sheet_(RESULTS).appendRow([new Date(), "'" + code, event, lesson, score, total, event + " L" + lesson]);
    return text_("ok");
  } catch (err) {
    return text_("error");
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app URL in a browser is a quick connection check.
function doGet() {
  return text_("The practice sheet is connected.");
}

function sheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function whole_(n, min, max) {
  return Math.floor(n) === n && n >= min && n <= max;
}

function text_(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT);
}
