<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure CORS settings for your application. This
    | configuration is used by the HandleCors middleware to handle CORS
    | requests appropriately.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie', 'sanctum/auth/*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => env('CORS_ALLOWED_ORIGINS', [
        // during development we allow everything; production can override via .env
        '*',
        // explicit list kept for reference but ignored when using '*'
        'localhost:3000',
        'localhost:5173',
        'localhost:8000',
        'http://localhost:3000',
        'http://localhost:5173',
        'http://localhost:8000',
        '127.0.0.1:3000',
        '127.0.0.1:5173',
        '127.0.0.1:8000',
    ]),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => ['Authorization'],

    'max_age' => 3600,

    'supports_credentials' => true,

];
