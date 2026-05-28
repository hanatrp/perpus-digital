<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\BookController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Auth\MemberAuthController;

Route::get('/', [BookController::class, 'catalog'])->name('catalog');

// Member Portal Routes
Route::get('/member/login', [MemberAuthController::class, 'showLoginForm'])->name('member.login');
Route::post('/member/login', [MemberAuthController::class, 'login'])->name('member.login.post');
Route::post('/member/logout', [MemberAuthController::class, 'logout'])->name('member.logout');
Route::get('/member/dashboard', [MemberAuthController::class, 'dashboard'])->name('member.dashboard');

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Library System Admin Resources
    Route::resource('books', BookController::class);
    Route::resource('members', MemberController::class);
    
    Route::get('/transactions', [TransactionController::class, 'index'])->name('transactions.index');
    Route::post('/transactions/checkout', [TransactionController::class, 'checkout'])->name('transactions.checkout');
    Route::post('/transactions/{transaction}/checkin', [TransactionController::class, 'checkin'])->name('transactions.checkin');
});

require __DIR__.'/auth.php';
