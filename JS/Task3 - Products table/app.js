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

