<?php

header('Content-Type: application/json; charset=utf-8');

require_once 'config.php';
require_once 'auth.php';

$city = isset($_POST['city']) ? trim($_POST['city']) : '';
$weight = isset($_POST['weight']) ? $_POST['weight'] : '';

if ($city === '' || !ctype_digit((string)$weight) || (int)$weight <= 0) {
    echo json_encode([
        'price' => 0,
        'message' => 'Некорректные данные формы',
        'status' => 'error'
    ]);
    exit;
}

$weight = (int)$weight;

$serviceUrl = 'http://exercise.develop.maximaster.ru/service/delivery/?city='
    . urlencode($city) . '&weight=' . urlencode($weight);

$response = @file_get_contents($serviceUrl, false, createAuthContext());

if ($response === false) {
    echo json_encode([
        'price' => 0,
        'message' => 'Сервис расчёта доставки временно недоступен, попробуйте позже',
        'status' => 'error'
    ]);
    exit;
}

echo $response;