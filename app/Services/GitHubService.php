<?php

namespace App\Services;

use App\Exceptions\GitHubSyncException;
use App\Models\GithubRepository;
use Carbon\CarbonInterface;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

/**
 * Fetches public repositories from the GitHub REST API (no token needed)
 * and mirrors them into the github_repositories table.
 */
class GitHubService
{
    private const API_URL = 'https://api.github.com';

    private const PER_PAGE = 100;

    private const MAX_PAGES = 10;

    public function username(): string
    {
        return (string) config('services.github.username');
    }

    /**
     * Fetch every public repository owned by the configured user.
     *
     * @return list<array<string, mixed>>
     *
     * @throws GitHubSyncException
     */
    public function fetchRepositories(): array
    {
        $username = $this->username();
        $repositories = [];

        for ($page = 1; $page <= self::MAX_PAGES; $page++) {
            try {
                $response = Http::baseUrl(self::API_URL)
                    ->withHeaders([
                        'Accept' => 'application/vnd.github+json',
                        'X-GitHub-Api-Version' => '2022-11-28',
                        'User-Agent' => config('app.name', 'Laravel').' portfolio',
                    ])
                    ->connectTimeout(10)
                    ->timeout(20)
                    // Retry brief network hiccups; HTTP errors are handled below.
                    ->retry(2, 500, fn ($exception) => $exception instanceof ConnectionException, throw: false)
                    ->get('/users/'.rawurlencode($username).'/repos', [
                        'type' => 'owner',
                        'sort' => 'updated',
                        'per_page' => self::PER_PAGE,
                        'page' => $page,
                    ]);
            } catch (ConnectionException $exception) {
                report($exception);

                throw GitHubSyncException::unreachable($exception->getMessage());
            }

            if ($response->failed()) {
                throw GitHubSyncException::fromResponse($response, $username);
            }

            $batch = $response->json();

            if (! is_array($batch) || ! array_is_list($batch)) {
                throw GitHubSyncException::unreachable('GitHub returned an unexpected response.');
            }

            array_push($repositories, ...$batch);

            if (count($batch) < self::PER_PAGE) {
                break;
            }
        }

        return $repositories;
    }

    /**
     * Mirror GitHub data into the database. Portfolio-only fields
     * (visibility, custom title/description, notes, order) are preserved.
     *
     * @return array{created: int, updated: int, removed: int}
     *
     * @throws GitHubSyncException
     */
    public function sync(): array
    {
        $repositories = $this->fetchRepositories();
        $now = now();
        $created = 0;
        $updated = 0;
        $removed = 0;

        DB::transaction(function () use ($repositories, $now, &$created, &$updated, &$removed) {
            $seen = [];

            foreach ($repositories as $data) {
                $githubId = (int) $data['id'];
                $seen[] = $githubId;

                $repository = GithubRepository::query()->firstOrNew(['github_id' => $githubId]);
                $repository->exists ? $updated++ : $created++;

                $repository->fill($this->mapRepository($data, $now));
                $repository->save();
            }

            // Repositories that were deleted or made private on GitHub.
            $removed = GithubRepository::query()->whereNotIn('github_id', $seen)->delete();
        });

        return ['created' => $created, 'updated' => $updated, 'removed' => $removed];
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function mapRepository(array $data, CarbonInterface $syncedAt): array
    {
        return [
            'name' => (string) $data['name'],
            'full_name' => (string) $data['full_name'],
            'description' => $data['description'] ?? null,
            'language' => $data['language'] ?? null,
            'topics' => array_values($data['topics'] ?? []),
            'stars' => (int) ($data['stargazers_count'] ?? 0),
            'forks' => (int) ($data['forks_count'] ?? 0),
            'html_url' => (string) $data['html_url'],
            'homepage' => ($data['homepage'] ?? '') !== '' ? $data['homepage'] : null,
            'is_fork' => (bool) ($data['fork'] ?? false),
            'is_archived' => (bool) ($data['archived'] ?? false),
            'pushed_at' => isset($data['pushed_at']) ? Carbon::parse($data['pushed_at']) : null,
            'synced_at' => $syncedAt,
        ];
    }
}
