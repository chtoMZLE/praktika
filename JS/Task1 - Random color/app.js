const button = document.getElementById('colorBtn');
const block = document.getElementById('colorBlock');
const widthInput = document.getElementById('width');
const heightInput = document.getElementById('height');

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

function updateBlockSize() {
    const widthValue = widthInput.value;
    const heightValue = heightInput.value;

    if (widthValue) {
        block.style.width = widthValue + 'px';
    }

    if (heightValue) {
        block.style.height = heightValue + 'px';
    }
}

widthInput.addEventListener('input', updateBlockSize);
heightInput.addEventListener('input', updateBlockSize);