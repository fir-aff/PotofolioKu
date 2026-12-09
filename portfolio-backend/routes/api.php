<?php

use App\Http\Controllers\API\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/profile', [PortfolioController::class, 'profile']);
Route::get('/projects', [PortfolioController::class, 'projects']);
Route::get('/projects/{slug}', [PortfolioController::class, 'projectDetail']);
Route::get('/project-categories', [PortfolioController::class, 'projectCategories']);
Route::get('/experiences', [PortfolioController::class, 'experiences']);
Route::get('/skills', [PortfolioController::class, 'skills']);
Route::get('/achievements', [PortfolioController::class, 'achievements']);
Route::post('/messages', [PortfolioController::class, 'storeMessage']);
