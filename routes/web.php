<?php

use App\Http\Controllers\Admin\CertificateController;
use App\Http\Controllers\Admin\CompetitionController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ExperienceController;
use App\Http\Controllers\Admin\GithubRepositoryController;
use App\Http\Controllers\Admin\MarkdownPreviewController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\SkillCategoryController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\Admin\SocialLinkController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

// Public portfolio
Route::get('/', [PortfolioController::class, 'show'])->name('home');
Route::post('contact', [PortfolioController::class, 'contact'])
    ->middleware('throttle:5,1')
    ->name('contact.store');

// Admin dashboard (authenticated administrators only)
Route::middleware(['auth', 'verified', 'can:access-admin'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::post('profile', [ProfileController::class, 'update'])->name('profile.update');

        Route::resource('social-links', SocialLinkController::class)->except('show');

        Route::resource('skills', SkillController::class)->except('show');
        Route::resource('certificates', CertificateController::class)->except('show');
        Route::resource('skill-categories', SkillCategoryController::class)->except(['index', 'show']);

        Route::resource('experiences', ExperienceController::class)->except('show');
        Route::resource('projects', ProjectController::class)->except('show');
        Route::resource('competitions', CompetitionController::class)->except('show');

        Route::get('github', [GithubRepositoryController::class, 'index'])->name('github.index');
        Route::post('github/sync', [GithubRepositoryController::class, 'sync'])
            ->middleware('throttle:10,1')
            ->name('github.sync');
        Route::get('github/{repository}/edit', [GithubRepositoryController::class, 'edit'])->name('github.edit');
        Route::put('github/{repository}', [GithubRepositoryController::class, 'update'])->name('github.update');
        Route::patch('github/{repository}/toggle', [GithubRepositoryController::class, 'toggle'])->name('github.toggle');

        Route::post('markdown/preview', MarkdownPreviewController::class)
            ->middleware('throttle:60,1')
            ->name('markdown.preview');

        Route::get('messages', [ContactMessageController::class, 'index'])->name('messages.index');
        Route::patch('messages/{message}', [ContactMessageController::class, 'update'])->name('messages.update');
        Route::delete('messages/{message}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');
    });
});

require __DIR__.'/settings.php';
