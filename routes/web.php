<?php

use App\Http\Controllers\PasienController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
    
Route::get('/', function () {
    return Inertia::render('auth/login', [
        'canResetPassword' => true,
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth'])->prefix('data-pasien')->controller(PasienController::class)->group(function () {
    Route::get('/', 'index')->name('data-pasien.index');
    Route::post('/', 'store')->name('data-pasien.store');
    Route::put('/{id}', 'update')->name('data-pasien.update'); // ✅ Gunakan {id}
    Route::delete('/{id}', 'destroy')->name('data-pasien.destroy'); // ✅ Gunakan {id}
});

require __DIR__.'/settings.php';