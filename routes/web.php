<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;

Route::get('/', [StudentController::class, 'home'])
    ->name('home');

Route::get('/profile', [StudentController::class, 'profile'])
    ->name('profile');

Route::get('/subjects', [StudentController::class, 'subjects'])
    ->name('subjects');

Route::get('/about', [StudentController::class, 'about'])
    ->name('about');