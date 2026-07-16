let allProducts = [];

let url = "http://exercise.develop.maximaster.ru/service/products/";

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

