<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\SubjectApiController;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'app' => 'StudentSync API',
        'timestamp' => now()->toIso8601String(),
    ]);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);

    Route::get('/subjects', [SubjectApiController::class, 'index']);
    Route::post('/subjects', [SubjectApiController::class, 'store']);
    Route::get('/subjects/{subject}', [SubjectApiController::class, 'show']);
    Route::put('/subjects/{subject}', [SubjectApiController::class, 'update']);
    Route::patch('/subjects/{subject}', [SubjectApiController::class, 'update']);
    Route::delete('/subjects/{subject}', [SubjectApiController::class, 'destroy']);
});
