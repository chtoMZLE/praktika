<?php

require_once 'config.php';
require_once 'auth.php';

function getCities()
{
    $cacheDir = __DIR__ . '/cache';
    $cacheFile = $cacheDir . '/cities.txt';
    $serviceUrl = 'http://exercise.develop.maximaster.ru/service/city/';

    if (!is_dir($cacheDir)) {
        mkdir($cacheDir, 0777, true);
    }

    $needRequest = false;

    if (!file_exists($cacheFile)) {
        $needRequest = true;
    } else {
        $fileDate = date('Y-m-d', filemtime($cacheFile));
        $today = date('Y-m-d');

        if ($fileDate != $today) {
            $needRequest = true;
        }
    }

    if ($needRequest) {
        $json = @file_get_contents($serviceUrl, false, createAuthContext());

        if ($json !== false) {
            file_put_contents($cacheFile, $json);
        } else {
            if (file_exists($cacheFile)) {
                $json = file_get_contents($cacheFile);
            } else {
                $json = '[]';
            }
        }
    } else {
        $json = file_get_contents($cacheFile);
    }

    $cities = json_decode($json, true);

    if (!is_array($cities)) {
        $cities = [];
    }

    return $cities;
}