<?php

namespace App\Http\Controllers\Admin;

use App\Exceptions\GitHubSyncException;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\GithubRepositoryRequest;
use App\Models\GithubRepository;
use App\Services\GitHubService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class GithubRepositoryController extends Controller
{
    public function index(GitHubService $github): Response
    {
        return Inertia::render('admin/github/index', [
            'username' => $github->username(),
            'repositories' => GithubRepository::query()
                ->orderByDesc('is_visible')
                ->ordered()
                ->get(),
            'lastSyncedAt' => GithubRepository::query()->max('synced_at'),
        ]);
    }

    /**
     * Pull the latest public repositories from GitHub.
     */
    public function sync(GitHubService $github): RedirectResponse
    {
        try {
            $result = $github->sync();
        } catch (GitHubSyncException $exception) {
            $this->toast($exception->getMessage(), 'error');

            return back();
        } catch (Throwable $exception) {
            // Never show a 500 page for a failed sync; log it and explain.
            report($exception);
            $this->toast('Sync failed: '.Str::limit($exception->getMessage(), 200).' (details in storage/logs/laravel.log)', 'error');

            return back();
        }

        $this->toast(sprintf(
            'Synced with GitHub: %d new, %d updated, %d removed.',
            $result['created'],
            $result['updated'],
            $result['removed'],
        ));

        return back();
    }

    public function edit(GithubRepository $repository): Response
    {
        return Inertia::render('admin/github/edit', ['repository' => $repository]);
    }

    public function update(GithubRepositoryRequest $request, GithubRepository $repository): RedirectResponse
    {
        $repository->update($request->validated());
        $this->toast('Repository details saved.');

        return to_route('admin.github.index');
    }

    /**
     * Quickly show or hide a repository on the portfolio.
     */
    public function toggle(GithubRepository $repository): RedirectResponse
    {
        $repository->update(['is_visible' => ! $repository->is_visible]);

        return back();
    }
}
