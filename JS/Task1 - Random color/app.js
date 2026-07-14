const button = document.getElementById('colorBtn');
const block = document.getElementById('colorBlock');

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

button.addEventListener('click', function () {
    const newColor = getRandomColor();
    block.style.backgroundColor = newColor;
});

