<?php

use App\Http\Controllers\ReportController;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::resource('reports', ReportController::class)
    ->only(['store', 'show'])
    ->withoutMiddleware([PreventRequestForgery::class]);
