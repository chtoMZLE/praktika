<?php

$file = 'guestbook.csv';

if (!file_exists($file)) {
    file_put_contents($file, "");
}

$error = ""; 

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $name = trim($_POST['name']);
    $message = trim($_POST['message']);

    if ($message === "") {
        $error = "Сообщение не может быть пустым!";
    } else {

        if ($name === "") {
            $name = "Анонимно";
        }

        $date = date("d.m.Y H:i");

        $f = fopen($file, "a");

        fputcsv($f, [$date, $name, $message]);

        fclose($f);

        header("Location: index.php");
        exit;
    }
}

$entries = [];

$f = fopen($file, "r");
if ($f) {
    while (($row = fgetcsv($f)) !== false) {
        $entries[] = $row;
    }
    fclose($f);
}