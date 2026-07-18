<?php

function createAuthContext()
{
    $authString = base64_encode(SERVICE_LOGIN . ':' . SERVICE_PASSWORD);

    return stream_context_create([
        'http' => [
            'header' => "Authorization: Basic $authString\r\n",
            'ignore_errors' => true 
        ]
    ]);
}