let myMap;
let myPlacemark = null;

function init() {
    myMap = new ymaps.Map('map', {
        center: [55.76, 37.64],
        zoom: 10
    }, {
        searchControlProvider: 'yandex#search'
    });

    myMap.events.add('click', function (e) {
        const coords = e.get('coords');

        mapLat = coords[0];
        mapLng = coords[1];

        if (myPlacemark) {
            myPlacemark.geometry.setCoordinates(coords);
        } else {
            myPlacemark = new ymaps.Placemark(coords, {
                hintContent: 'Метка',
                balloonContent: 'Координаты: ' + coords
            }, {
                preset: 'islands#redDotIcon'
            });
            myMap.geoObjects.add(myPlacemark);
        }

        myPlacemark.properties.set('balloonContent', 'Координаты: ' + coords);
        myPlacemark.balloon.open();
    });
}


