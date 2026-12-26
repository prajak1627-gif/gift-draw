// หลังบ้านของเว็บจับของขวัญ (ผูกกับ Google Sheet)
// ตั้งรหัสที่ Project Settings > Script properties : PASSCODE = รหัสของคุณ
const STATE = 'state';

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const req = JSON.parse(e.postData.contents);
    const pass = PropertiesService.getScriptProperties().getProperty('PASSCODE');
    if (!pass) return out_({ ok: false, error: 'ยังไม่ได้ตั้ง PASSCODE ใน Script properties' });
    if (req.key !== pass) return out_({ ok: false, auth: true, error: 'รหัสไม่ถูกต้อง' });

    lock.waitLock(20000);
    const sh = sheet_(STATE);
    const rev = Number(sh.getRange('A1').getValue()) || 0;
    const json = String(sh.getRange('A2').getValue() || '');
    const data = json ? JSON.parse(json) : null;

    if (req.action === 'load') return out_({ ok: true, rev: rev, data: data });
    if (req.action !== 'save') return out_({ ok: false, error: 'ไม่รู้จักคำสั่ง' });
    if (req.rev !== rev) return out_({ ok: false, conflict: true, rev: rev, data: data });

    const text = JSON.stringify(req.data);
    if (text.length > 49000) return out_({ ok: false, error: 'รายชื่อยาวเกินที่เก็บได้' });
    sh.getRange('A1:A2').setValues([[rev + 1], [text]]);
    writeReports_(req.data);
    return out_({ ok: true, rev: rev + 1 });
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

// ชีตสำหรับเปิดอ่าน สร้างใหม่ทุกครั้งที่บันทึก (แก้ในชีตไม่มีผลกับหน้าเว็บ)
function writeReports_(d) {
  const g = d.game;
  const gifts = g ? Object.keys(g.drawn).map(function (p, i) {
    const n = g.drawn[p];
    return [i + 1, safe_(g.people[p]), n + 1, safe_(g.gifts[n])];
  }) : [];
  table_('ผลจับของขวัญ', ['ลำดับ', 'ผู้จับ', 'หมายเลขของขวัญ', 'ของขวัญ'], gifts);
  const lucky = ((d.lucky && d.lucky.won) || []).map(function (n, i) { return [i + 1, safe_(n)]; });
  table_('ผู้โชคดี', ['ลำดับ', 'ชื่อ'], lucky);
}

function table_(name, head, rows) {
  const sh = sheet_(name);
  sh.clearContents();
  const all = [head].concat(rows);
  sh.getRange(1, 1, all.length, head.length).setValues(all);
}

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

// กันชื่อที่ขึ้นต้นด้วย = + - @ ถูกตีความเป็นสูตร
function safe_(v) {
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
