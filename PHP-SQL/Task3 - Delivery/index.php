<?php
require_once 'functions.php';

$cities = getCities();
$defaultCity = 'Москва';
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Калькулятор доставки</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>

<h1>Калькулятор доставки</h1>

<div class="calc-wrap">

    <form id="deliveryForm">

        <select name="city" id="city">
            <?php foreach ($cities as $city): ?>
                <option value="<?php echo htmlspecialchars($city); ?>"
                    <?php if ($city == $defaultCity) echo 'selected="selected"'; ?>>
                    <?php echo htmlspecialchars($city); ?>
                </option>
            <?php endforeach; ?>
        </select>

        <input type="text" name="weight" id="weight" placeholder="Вес, кг">

        <button type="submit" id="calcBtn">Рассчитать</button>

    </form>

    <div id="result"></div>

</div>

<script src="app.js"></script>
</body>
</html>