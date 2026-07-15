const script = document.createElement('script');
script.src = `https://api-maps.yandex.ru/2.1/?apikey=${YANDEX_MAPS_API_KEY}&lang=ru_RU`;
script.onload = function () {
    ymaps.ready(init);
};
document.head.appendChild(script);