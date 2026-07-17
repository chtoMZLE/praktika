var STORAGE_KEY = "simpleSpreadsheetData";

var rowCount = 3;
var colCount = 4;

var data = {};

function loadFromStorage() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        var parsed = JSON.parse(saved);
        rowCount = parsed.rowCount;
        colCount = parsed.colCount;
        data = parsed.data;
    }
}

function saveToStorage() {
    var toSave = {
        rowCount: rowCount,
        colCount: colCount,
        data: data
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
}


loadFromStorage();
