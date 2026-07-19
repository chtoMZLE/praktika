<?php

namespace App;

class ProductValidator
{
    public static function validate(array $data): array
    {
        $errors = [];

        if (!isset($data['name']) || trim((string)$data['name']) === '') {
            $errors[] = 'Поле "name" обязательно и не может быть пустым';
        }

        if (!isset($data['quantity']) || !is_numeric($data['quantity']) || (int)$data['quantity'] < 0) {
            $errors[] = 'Поле "quantity" должно быть неотрицательным числом';
        }

        if (!isset($data['price']) || !is_numeric($data['price']) || (float)$data['price'] < 0) {
            $errors[] = 'Поле "price" должно быть неотрицательным числом';
        }

        return $errors;
    }
}