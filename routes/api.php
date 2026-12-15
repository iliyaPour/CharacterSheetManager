<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CampaignController;
use App\Http\Controllers\Api\CampaignItemController;
use App\Http\Controllers\Api\CampaignRollController;
use App\Http\Controllers\Api\CharacterSheetController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/campaigns', [CampaignController::class, 'index']);
    Route::post('/campaigns', [CampaignController::class, 'store']);
    Route::post('/campaigns/join', [CampaignController::class, 'join']);
    Route::get('/campaigns/{campaign}', [CampaignController::class, 'show']);
    Route::patch('/campaigns/{campaign}/settings', [CampaignController::class, 'updateSettings']);
    Route::delete('/campaigns/{campaign}', [CampaignController::class, 'destroy']);

    Route::get('/campaigns/{campaign}/items', [CampaignItemController::class, 'index']);
    Route::post('/campaigns/{campaign}/items', [CampaignItemController::class, 'store']);
    Route::put('/campaigns/{campaign}/items/{item}', [CampaignItemController::class, 'update']);
    Route::delete('/campaigns/{campaign}/items/{item}', [CampaignItemController::class, 'destroy']);

    Route::get('/campaigns/{campaign}/rolls', [CampaignRollController::class, 'index']);
    Route::post('/campaigns/{campaign}/rolls', [CampaignRollController::class, 'store']);

    Route::apiResource('sheets', CharacterSheetController::class);
});