<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\VaultController;
use App\Http\Controllers\DashboardController;  // ← ADD THIS LINE
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public routes
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::get('/games', [GameController::class, 'index'])->name('games.index');
Route::get('/games/{id}', [GameController::class, 'show'])->name('games.show');

// Protected routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard with real data - CHANGED THIS LINE!
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Vault routes
    Route::get('/vault', [VaultController::class, 'index'])->name('vault.index');
    Route::post('/vault', [VaultController::class, 'store'])->name('vault.store');
    Route::patch('/vault/{vaultEntry}', [VaultController::class, 'update'])->name('vault.update');
    Route::delete('/vault/{vaultEntry}', [VaultController::class, 'destroy'])->name('vault.destroy');
});

// Profile routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';