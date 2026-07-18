document.addEventListener('DOMContentLoaded', function () {

    var form = document.getElementById('deliveryForm');
    var resultBlock = document.getElementById('result');

    form.addEventListener('submit', function (e) {

        e.preventDefault();

        var city = document.getElementById('city').value;
        var weight = document.getElementById('weight').value;

        if (weight === '' || isNaN(weight) || weight <= 0) {
            resultBlock.innerHTML = '<span class="error">Введите корректный вес груза</span>';
            return;
        }

        resultBlock.innerHTML = 'Считаем...';

        var xhr = new XMLHttpRequest();
        xhr.open('POST', 'calculate.php', true);
        xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

        xhr.onload = function () {

            if (xhr.status !== 200) {
                resultBlock.innerHTML = '<span class="error">Ошибка запроса к серверу</span>';
                return;
            }

            var data;

            try {
                data = JSON.parse(xhr.responseText);
            } catch (err) {
                resultBlock.innerHTML = '<span class="error">Не удалось разобрать ответ сервера</span>';
                return;
            }

            if (data.status === 'OK') {
                resultBlock.innerHTML = data.message;
            } else {
                resultBlock.innerHTML = '<span class="error">' + data.message + '</span>';
            }
        };

        xhr.onerror = function () {
            resultBlock.innerHTML = '<span class="error">Ошибка запроса к серверу</span>';
        };

        xhr.send('city=' + encodeURIComponent(city) + '&weight=' + encodeURIComponent(weight));
    });

});