<?php

$file = 'guestbook.csv';

if (!file_exists($file)) {
    file_put_contents($file, "");
}

$error = ""; 

$entries = [];

$f = fopen($file, "r");
if ($f) {
    while (($row = fgetcsv($f)) !== false) {
        $entries[] = $row;
    }
    fclose($f);
}