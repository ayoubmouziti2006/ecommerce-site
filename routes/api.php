<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ApiAuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\ContactController;

// -- Public routes
Route::post('/contact', [ContactController::class, 'store']);

Route::post('/register', [ApiAuthController::class, 'register']);
Route::post('/login',    [ApiAuthController::class, 'login']);

Route::get('/categories',      [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);

Route::get('/products',      [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);

Route::get('/products/{id}/reviews', [ReviewController::class, 'index']);

// chatbot endpoint (public)
Route::post('/chatbot', [\App\Http\Controllers\Api\ChatbotController::class, 'chat']);

// -- Authenticated user routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [ApiAuthController::class, 'logout']);
    Route::put('/user/settings', [ApiAuthController::class, 'updateSettings']);

    Route::get('/cart',                       [CartController::class, 'index']);
    Route::post('/cart/add',                  [CartController::class, 'add']);
    Route::put('/cart/update',                [CartController::class, 'updateQuantity']);
    Route::delete('/cart/remove/{productId}', [CartController::class, 'remove']);
    Route::delete('/cart/clear',              [CartController::class, 'clear']);

    Route::post('/checkout',           [OrderController::class, 'checkout']);
    Route::get('/orders',              [OrderController::class, 'index']);
    Route::get('/orders/{id}',         [OrderController::class, 'show']);
    Route::post('/orders/{id}/cancel', [OrderController::class, 'cancel']);

    Route::post('/products/{id}/reviews', [ReviewController::class, 'store']);
});

// -- Admin routes
Route::prefix('admin')->middleware(['auth:sanctum', 'is_admin'])->group(function () {
    Route::post('/categories',        [CategoryController::class, 'store']);
    Route::put('/categories/{id}',    [CategoryController::class, 'update']);
    Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);

    Route::get('/products',           [ProductController::class, 'index']);
    Route::get('/products/{id}',      [ProductController::class, 'show']);
    Route::post('/products',          [ProductController::class, 'store']);
    Route::put('/products/{id}',      [ProductController::class, 'update']);
    Route::delete('/products/{id}',   [ProductController::class, 'destroy']);

    Route::get('/orders',                  [OrderController::class, 'allOrders']);
    Route::post('/orders/{id}/status',     [OrderController::class, 'updateStatus']);
    Route::post('/orders/{id}/cancel',     [OrderController::class, 'adminCancel']);

    Route::get('/reviews/stats', [ReviewController::class, 'adminStats']);
    Route::get('/reviews', [ReviewController::class, 'adminIndex']);
    Route::get('/contact-messages', [ContactController::class, 'adminIndex']);
});