function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var p = (e && e.parameter) || {};
  function clean(v) {
    v = String(v || "").slice(0, 300);
    return /^[=+\-@]/.test(v) ? "'" + v : v;
  }
  sheet.appendRow([new Date(), clean(p.name), clean(p.phone), clean(p.business),
    clean(p.clients), clean(p.workers), clean(p.modules), clean(p.interest), clean(p.language)]);
  return ContentService.createTextOutput("ok");
}
