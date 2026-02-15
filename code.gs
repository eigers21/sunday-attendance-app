function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const memberSheet = ss.getSheetByName('Member') || ss.insertSheet('Member');
  const logSheet = ss.getSheetByName('Log') || ss.insertSheet('Log');
  
  // --- 1. Member List (Modified for Ver 9.6) ---
  // Read A1:B50 (Col A = Full Name/ID, Col B = Display Name for Table)
  const membersValues = memberSheet.getRange("A1:B50").getValues();
  const members = membersValues
    .filter(row => {
      const s = String(row[0]).trim();
      return s !== '' && s !== '名前' && s !== 'Name' && s !== 'Member';
    })
    .map(row => ({
      name: String(row[0]).trim(),
      // If Col B is empty, fallback to Col A
      displayName: (row[1] && String(row[1]).trim() !== "") ? String(row[1]).trim() : String(row[0]).trim()
    }));

  // --- 2. Attendance Log ---
  const targetDate = (e && e.parameter) ? e.parameter.date : null;
  let attendance = [];
  
  const lastLog = logSheet.getLastRow();
  let logData = [];
  if (lastLog > 1) {
    // Get all data
    logData = logSheet.getRange(2, 1, lastLog - 1, 5).getValues();
    
    if (targetDate) {
      attendance = logData
        .filter(row => {
          let rowDateStr = "";
          if (row[0] instanceof Date) {
            // Force JST
            rowDateStr = Utilities.formatDate(row[0], "Asia/Tokyo", "yyyy-MM-dd");
          } else {
            // String match - handle explicit quote prefix if present
            rowDateStr = String(row[0]).replace(/^'/, "").trim(); 
          }
          // Compare YYYY-MM-DD
          return rowDateStr === String(targetDate);
        })
        .map(row => ({
          name: row[1],
          status: row[2],
          comment: row[3],
          timestamp: row[4]
        }));
    }
  }

  // --- Debug: Return Bottom 5 rows of Log ---
  // This solves the mystery of "where did my data go?"
  let debugRawLogBottom = [];
  if (lastLog > 1) {
    const startRow = Math.max(2, lastLog - 4); // Show last 5
    debugRawLogBottom = logSheet.getRange(startRow, 1, (lastLog - startRow + 1), 5).getValues()
       .map(row => row.map(cell => cell instanceof Date ? Utilities.formatDate(cell, "Asia/Tokyo", "yyyy-MM-dd") : cell));
  }

  const result = {
    members: members,
    attendance: attendance,
    debug_raw_member: membersValues.slice(0, 5).flat().map(String),
    debug_raw_log_bottom: debugRawLogBottom, // NEW: Check bottom of sheet
    debug_log_count: lastLog // NEW: Check total rows
  };

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const logSheet = ss.getSheetByName('Log') || ss.insertSheet('Log');
  
  if (logSheet.getLastRow() === 0) {
    logSheet.appendRow(['日付', '名前', '出欠', '備考', 'タイムスタンプ']);
  }

  const data = JSON.parse(e.postData.contents);
  const dateStr = data.date; // "2026-03-29"
  const name = data.name;
  const status = data.status;
  const comment = data.comment || '';
  const timestamp = new Date(); // current time

  const lastRow = logSheet.getLastRow();
  let updated = false;

  // Update Logic
  if (lastRow > 1) {
    const ranges = logSheet.getRange(2, 1, lastRow - 1, 2).getValues();
    for (let i = 0; i < ranges.length; i++) {
       let rowDateStr = "";
       if (ranges[i][0] instanceof Date) {
         rowDateStr = Utilities.formatDate(ranges[i][0], "Asia/Tokyo", "yyyy-MM-dd");
       } else {
         rowDateStr = String(ranges[i][0]).replace(/^'/, "").trim();
       }

       if (rowDateStr === dateStr && String(ranges[i][1]) === name) {
         logSheet.getRange(i + 2, 3).setValue(status);
         logSheet.getRange(i + 2, 4).setValue(comment);
         logSheet.getRange(i + 2, 5).setValue(timestamp);
         updated = true;
         break;
       }
    }
  }

  if (!updated) {
    // FORCE STRING STORAGE for Date by prefixing with '
    // This prevents Google Sheets from auto-converting to 1900-01-01 or shifting timezones
    logSheet.appendRow(["'" + dateStr, name, status, comment, timestamp]);
  }

  return ContentService.createTextOutput(JSON.stringify({ status: 'success', updated: updated }))
    .setMimeType(ContentService.MimeType.JSON);
}
