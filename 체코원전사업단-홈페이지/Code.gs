const SHEET_ID = '1IYAu3jgAC_nrkTzlU8cOQEy_0FnzoprPx0chwvLzFoM';
const FOLDER_ID = '1agvT6V31YyaQWmFnH60revlxrzGOug8t';

function handleRequest(e) {
  try {
    let data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else {
      data = e.parameter;
    }
    
    // --- 1. 로그인 처리 ---
    if (data.action === 'login') {
      const name = data.name;
      const empId = data.empId;
      const email = data.email;

      const ss = SpreadsheetApp.openById(SHEET_ID);
      const sheet = ss.getSheetByName('member');

      if (!sheet) {
        return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": "'member' 시트를 찾을 수 없습니다." }))
          .setMimeType(ContentService.MimeType.JSON);
      }

      const values = sheet.getDataRange().getValues();
      let isValid = false;

      // Start from row 1 (index 1) to skip headers
      for (let i = 1; i < values.length; i++) {
        const rowName = values[i][1];
        const rowEmpId = values[i][2];
        const rowEmail = values[i][3];

        if (String(rowName).trim() === String(name).trim() &&
            String(rowEmpId).trim() === String(empId).trim() &&
            String(rowEmail).trim() === String(email).trim()) {
          isValid = true;
          break;
        }
      }

      if (isValid) {
        return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
          .setMimeType(ContentService.MimeType.JSON);
      } else {
        return ContentService.createTextOutput(JSON.stringify({ "result": "fail", "message": "입력하신 성명, 사번, 이메일 정보와 일치하는 데이터가 없습니다." }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    // --- 2. 게시판 글쓰기 처리 ---
    if (data.action === 'post_board') {
      let fileUrl = '';
      let fileName = '';
      let isImage = false;
      
      if (data.fileBase64 && data.fileName) {
        const folder = DriveApp.getFolderById(FOLDER_ID);
        const decoded = Utilities.base64Decode(data.fileBase64);
        const blob = Utilities.newBlob(decoded, data.fileMimeType, data.fileName);
        const file = folder.createFile(blob);
        
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        
        fileUrl = file.getDownloadUrl();
        if (data.fileMimeType && data.fileMimeType.startsWith('image/')) {
          fileUrl = "https://drive.google.com/uc?id=" + file.getId();
        }
        
        fileName = data.fileName;
        isImage = data.fileMimeType ? data.fileMimeType.startsWith('image/') : false;
      }
      
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const sheet = ss.getSheets()[0]; // 첫번째 시트를 게시판으로 사용
      
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Timestamp", "Affiliation", "Name", "Password", "Content", "FileName", "FileUrl", "IsImage"]);
      }
      
      const timestamp = new Date().toISOString();
      sheet.appendRow([
        timestamp,
        data.affiliation || '',
        data.name || '',
        data.password || '',
        data.content || '',
        fileName,
        fileUrl,
        isImage
      ]);
      
      return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // --- 3. 게시판 목록 불러오기 (기본값) ---
    if (!data.action || data.action === 'get_board') {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const sheet = ss.getSheets()[0];
      const values = sheet.getDataRange().getValues();
      const posts = [];
      
      for (let i = 1; i < values.length; i++) {
        if (values[i][2] || values[i][4]) {
          posts.push({
            id: i.toString(),
            date: values[i][0],
            affiliation: values[i][1],
            name: values[i][2],
            content: values[i][4],
            fileName: values[i][5],
            fileUrl: values[i][6],
            isImage: values[i][7] === true || values[i][7] === 'TRUE' || values[i][7] === 'true'
          });
        }
      }
      
      return ContentService.createTextOutput(JSON.stringify({ "result": "success", "data": posts.reverse() }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": "알 수 없는 요청입니다." }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  return handleRequest(e);
}

function doGet(e) {
  return handleRequest(e);
}
