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

function renderTable() {
    var table = document.getElementById("spreadsheet");
    table.innerHTML = "";

    var COLUMN_WIDTH = 80;
    table.style.width = (colCount * COLUMN_WIDTH) + "px";

    for (var r = 0; r < rowCount; r++) {
        var tr = document.createElement("tr");

        for (var c = 0; c < colCount; c++) {
            var td = document.createElement("td");
            var key = r + "-" + c;

            td.textContent = data[key] ? data[key] : "";
            td.dataset.row = r;
            td.dataset.col = c;

            td.addEventListener("dblclick", function () {
                startEdit(this);
            });

            tr.appendChild(td);
        }

        table.appendChild(tr);
    }
}


function startEdit(cell) {
    var row = cell.dataset.row;
    var col = cell.dataset.col;
    var key = row + "-" + col;
    var oldValue = data[key] ? data[key] : "";

    cell.innerHTML = "";

    var input = document.createElement("input");
    input.type = "text";
    input.value = oldValue;
    cell.appendChild(input);
    input.focus();

    function finishEdit() {
        var newValue = input.value;
        if (newValue === "") {
            delete data[key];
        } else {
            data[key] = newValue;
        }
        saveToStorage();
        renderTable();
    }

    input.addEventListener("blur", finishEdit);
    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            input.blur();
        }
    });
}

function addColumn() {
    colCount++;
    saveToStorage();
    renderTable();
}

function addRow() {
    rowCount++;
    saveToStorage();
    renderTable();
}

function removeColumn() {
    if (colCount <= 1) {
        alert("Нельзя удалить последний столбец!");
        return;
    }

    var lastColIndex = colCount - 1;

    if (columnHasData(lastColIndex)) {
        var sure = confirm("В последнем столбце есть данные. Удалить столбец вместе с данными?");
        if (!sure) {
            return;
        }
    }

    for (var r = 0; r < rowCount; r++) {
        delete data[r + "-" + lastColIndex];
    }

    colCount--;
    saveToStorage();
    renderTable();
}

function removeRow() {
    if (rowCount <= 1) {
        alert("Нельзя удалить последнюю строку!");
        return;
    }

    var lastRowIndex = rowCount - 1;

    if (rowHasData(lastRowIndex)) {
        var sure = confirm("В последней строке есть данные. Удалить строку вместе с данными?");
        if (!sure) {
            return;
        }
    }

    for (var c = 0; c < colCount; c++) {
        delete data[lastRowIndex + "-" + c];
    }

    rowCount--;
    saveToStorage();
    renderTable();
}

function columnHasData(colIndex) {
    for (var r = 0; r < rowCount; r++) {
        if (data[r + "-" + colIndex]) {
            return true;
        }
    }
    return false;
}

function rowHasData(rowIndex) {
    for (var c = 0; c < colCount; c++) {
        if (data[rowIndex + "-" + c]) {
            return true;
        }
    }
    return false;
}

loadFromStorage();
renderTable();