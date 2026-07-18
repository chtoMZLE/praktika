<?php

$file = 'counter.txt';

if (!file_exists($file)) {
    file_put_contents($file, "0");
}

$count = file_get_contents($file);

$count = (int)$count;

$count = $count + 1;

file_put_contents($file, $count);

$time = date("H:i");

?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Счётчик посещений</title>
</head>
<body>

<p>
    Страница была загружена <?php echo $count; ?> раз.
    Текущее время <?php echo $time; ?>.
</p>

</body>
</html>