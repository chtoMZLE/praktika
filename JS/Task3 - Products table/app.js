let allProducts = [];

let realUrl = "http://exercise.develop.maximaster.ru/service/products/";

// сервис отдаёт данные только внутри платформы (нужна сессия/логин),
// поэтому с локального сервера напрямую он недоступен - см. переписку с ботом

// === реальный вариант (раскомментировать, если решение будет тестироваться
// на самой платформе, где уже есть авторизация) ===
// var url = realUrl;

// === демо вариант для защиты: локальный файл с тестовыми данными,
// логика работы полностью идентична реальной ===
let url = "products.json";

document.getElementById("updateBtn").addEventListener("click", updateTable);

loadData();

function loadData() {
    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("сервер ответил с ошибкой " + response.status);
            }
            return response.json();
        })
        .then(function (data) {
            allProducts = data;
            renderTable(allProducts);
        })
        .catch(function (error) {
            document.getElementById("errorBlock").innerText = "Не удалось загрузить данные с сервера (" + error.message + ")";
            console.log(error);
        });
}

function updateTable() {
    let errorBlock = document.getElementById("errorBlock");
    errorBlock.innerText = "";

    let fromField = document.getElementById("priceFrom");
    let toField = document.getElementById("priceTo");

    let fromInput = fromField.value.trim() === "" ? fromField.placeholder : fromField.value;
    let toInput = toField.value.trim() === "" ? toField.placeholder : toField.value;

    let from = Number(fromInput);
    let to = Number(toInput);

    if (isNaN(from) || isNaN(to)) {
        errorBlock.innerText = "Введите корректные числовые значения цены";
        return;
    }

    if (from < 0 || to < 0) {
        errorBlock.innerText = "Цена не может быть отрицательной";
        return;
    }

    if (from > to && !(from === 0 && to === 0)) {
        errorBlock.innerText = "Значение «Цена от» не может быть больше «Цена до»";
        return;
    }

    if (from === 0 && to === 0) {
        renderTable(allProducts);
        return;
    }

    let filtered = allProducts.filter(function (item) {
        return item.price >= from && item.price <= to;
    });

    renderTable(filtered);
}

function renderTable(products) {
    let tableBlock = document.getElementById("tableBlock");

    if (products.length === 0) {
        tableBlock.innerHTML = "<div class='empty'>Нет данных, попадающих под условие фильтра</div>";
        return;
    }

    let html = "<table>";
    html += "<tr><th>ID</th><th>Название</th><th>Количество</th><th>Цена за единицу</th><th>Сумма</th></tr>";

    for (let i = 0; i < products.length; i++) {
        let item = products[i];
        let sum = item.price * item.quantity;

        html += "<tr>";
        html += "<td>" + (i + 1) + "</td>";
        html += "<td>" + item.name + "</td>";
        html += "<td>" + item.quantity + "</td>";
        html += "<td>" + item.price + "</td>";
        html += "<td>" + sum + "</td>";
        html += "</tr>";
    }

    html += "</table>";
    tableBlock.innerHTML = html;
}