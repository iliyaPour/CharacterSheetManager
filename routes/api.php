<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CampaignCombatController;
use App\Http\Controllers\Api\CampaignController;
use App\Http\Controllers\Api\CampaignItemController;
use App\Http\Controllers\Api\CampaignMediaController;
use App\Http\Controllers\Api\CampaignMonsterController;
use App\Http\Controllers\Api\CampaignRollController;
use App\Http\Controllers\Api\CampaignSessionController;
use App\Http\Controllers\Api\CharacterSheetController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::get('/user', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::patch('/auth/profile', [AuthController::class, 'updateProfile']);
    Route::put('/auth/password', [AuthController::class, 'updatePassword']);
    Route::delete('/auth/account', [AuthController::class, 'destroyAccount']);

    Route::get('/reminders', [CampaignSessionController::class, 'reminders']);

    Route::get('/campaigns', [CampaignController::class, 'index']);
    Route::post('/campaigns', [CampaignController::class, 'store']);
    Route::post('/campaigns/join', [CampaignController::class, 'join']);
    Route::get('/campaigns/{campaign}', [CampaignController::class, 'show']);
    Route::patch('/campaigns/{campaign}/settings', [CampaignController::class, 'updateSettings']);
    Route::post('/campaigns/{campaign}/regenerate-code', [CampaignController::class, 'regenerateCode']);
    Route::post('/campaigns/{campaign}/party-long-rest', [CampaignController::class, 'partyLongRest']);
    Route::delete('/campaigns/{campaign}/rolls', [CampaignController::class, 'clearRolls']);
    Route::delete('/campaigns/{campaign}/players/{user}', [CampaignController::class, 'kickPlayer']);
    Route::post('/campaigns/{campaign}/sheets/{sheet}/unlink', [CampaignController::class, 'unlinkSheet']);
    Route::delete('/campaigns/{campaign}', [CampaignController::class, 'destroy']);

    Route::post('/campaigns/{campaign}/sessions', [CampaignSessionController::class, 'store']);
    Route::post('/campaigns/{campaign}/sessions/start', [CampaignSessionController::class, 'start']);
    Route::post('/sessions/{session}/heartbeat', [CampaignSessionController::class, 'heartbeat']);
    Route::post('/campaigns/{campaign}/sessions/{session}/end', [CampaignSessionController::class, 'end']);
    Route::delete('/campaigns/{campaign}/sessions/{session}', [CampaignSessionController::class, 'destroy']);

    Route::get('/campaigns/{campaign}/media', [CampaignMediaController::class, 'index']);
    Route::post('/campaigns/{campaign}/media', [CampaignMediaController::class, 'store']);
    Route::get('/campaigns/{campaign}/media/{media}/download', [CampaignMediaController::class, 'download']);
    Route::delete('/campaigns/{campaign}/media', [CampaignMediaController::class, 'clear']);
    Route::delete('/campaigns/{campaign}/media/{media}', [CampaignMediaController::class, 'destroy']);

    Route::get('/campaigns/{campaign}/items', [CampaignItemController::class, 'index']);
    Route::post('/campaigns/{campaign}/items', [CampaignItemController::class, 'store']);
    Route::put('/campaigns/{campaign}/items/{item}', [CampaignItemController::class, 'update']);
    Route::delete('/campaigns/{campaign}/items/{item}', [CampaignItemController::class, 'destroy']);

    Route::get('/campaigns/{campaign}/monsters', [CampaignMonsterController::class, 'index']);
    Route::post('/campaigns/{campaign}/monsters', [CampaignMonsterController::class, 'store']);
    Route::put('/campaigns/{campaign}/monsters/{monster}', [CampaignMonsterController::class, 'update']);
    Route::post('/campaigns/{campaign}/monsters/{monster}/image', [CampaignMonsterController::class, 'uploadImage']);
    Route::delete('/campaigns/{campaign}/monsters/{monster}/image', [CampaignMonsterController::class, 'deleteImage']);
    Route::delete('/campaigns/{campaign}/monsters/{monster}', [CampaignMonsterController::class, 'destroy']);

    Route::get('/campaigns/{campaign}/combat', [CampaignCombatController::class, 'show']);
    Route::post('/campaigns/{campaign}/combat/start', [CampaignCombatController::class, 'start']);
    Route::post('/campaigns/{campaign}/combat/next-turn', [CampaignCombatController::class, 'nextTurn']);
    Route::post('/campaigns/{campaign}/combat/draft-action', [CampaignCombatController::class, 'draftAction']);
    Route::post('/campaigns/{campaign}/combat/resolve-save', [CampaignCombatController::class, 'resolveSave']);
    Route::patch('/campaigns/{campaign}/combat/pending-modifier', [CampaignCombatController::class, 'updatePendingModifier']);
    Route::post('/campaigns/{campaign}/combat/allow-reroll', [CampaignCombatController::class, 'allowReroll']);
    Route::post('/campaigns/{campaign}/combat/end-turn', [CampaignCombatController::class, 'endTurn']);
    Route::post('/campaigns/{campaign}/combat/skip-turn', [CampaignCombatController::class, 'skipTurn']);
    Route::post('/campaigns/{campaign}/combat/apply-damage', [CampaignCombatController::class, 'applyDamage']);
    Route::post('/campaigns/{campaign}/combat/combatants', [CampaignCombatController::class, 'storeCombatant']);
    Route::patch('/campaigns/{campaign}/combat/combatants/{combatant}', [CampaignCombatController::class, 'updateCombatant']);
    Route::patch('/campaigns/{campaign}/combat/combatants/{combatant}/economy', [CampaignCombatController::class, 'updateEconomy']);
    Route::delete('/campaigns/{campaign}/combat/combatants/{combatant}', [CampaignCombatController::class, 'destroyCombatant']);
    Route::post('/campaigns/{campaign}/combat/end', [CampaignCombatController::class, 'end']);

    Route::get('/campaigns/{campaign}/rolls', [CampaignRollController::class, 'index']);
    Route::post('/campaigns/{campaign}/rolls', [CampaignRollController::class, 'store']);

    Route::apiResource('sheets', CharacterSheetController::class);
    Route::post('/sheets/{sheet}/avatar', [CharacterSheetController::class, 'uploadAvatar']);
    Route::delete('/sheets/{sheet}/avatar', [CharacterSheetController::class, 'deleteAvatar']);

    Route::prefix('admin')->middleware('admin')->group(function () {
        Route::get('/overview', [AdminController::class, 'overview']);

        Route::get('/users', [AdminController::class, 'users']);
        Route::post('/users', [AdminController::class, 'storeUser']);
        Route::put('/users/{user}', [AdminController::class, 'updateUser']);
        Route::delete('/users/{user}', [AdminController::class, 'destroyUser']);

        Route::get('/campaigns', [AdminController::class, 'campaigns']);
        Route::put('/campaigns/{campaign}', [AdminController::class, 'updateCampaign']);
        Route::delete('/campaigns/{campaign}', [AdminController::class, 'destroyCampaign']);

        Route::get('/sheets', [AdminController::class, 'sheets']);
        Route::delete('/sheets/{sheet}', [AdminController::class, 'destroySheet']);

        Route::post('/maintenance/purge-media', [AdminController::class, 'purgeMedia']);
    });
});