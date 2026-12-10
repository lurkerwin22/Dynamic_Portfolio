<?php

namespace Tests\Feature\Portfolio;

use App\Models\GithubRepository;
use App\Models\User;
use App\Services\GitHubService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class GitHubSyncTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config(['services.github.username' => 'lurkerwin22']);
        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_sync_mirrors_repositories_and_keeps_portfolio_fields(): void
    {
        // A repository that already exists locally with custom portfolio data.
        GithubRepository::create([
            'github_id' => 1,
            'name' => 'old-name',
            'full_name' => 'lurkerwin22/old-name',
            'html_url' => 'https://github.com/lurkerwin22/old-name',
            'is_visible' => true,
            'custom_description' => 'My own description',
            'notes' => 'Won a hackathon',
        ]);
        // A repository that no longer exists on GitHub.
        GithubRepository::create([
            'github_id' => 99,
            'name' => 'deleted',
            'full_name' => 'lurkerwin22/deleted',
            'html_url' => 'https://github.com/lurkerwin22/deleted',
        ]);

        Http::fake([
            'api.github.com/users/lurkerwin22/repos*' => Http::response([
                $this->repo(1, 'cv-evaluator', ['ai', 'laravel'], 5),
                $this->repo(2, 'glider', [], 1),
            ]),
        ]);

        $this->post(route('admin.github.sync'))->assertRedirect();

        Http::assertSent(fn ($request) => ! $request->hasHeader('Authorization')
            && str_contains($request->url(), 'per_page=100'));

        $this->assertSame(2, GithubRepository::count());

        $updated = GithubRepository::where('github_id', 1)->firstOrFail();
        $this->assertSame('cv-evaluator', $updated->name);
        $this->assertSame(['ai', 'laravel'], $updated->topics);
        $this->assertSame(5, $updated->stars);
        $this->assertTrue($updated->is_visible);
        $this->assertSame('My own description', $updated->custom_description);
        $this->assertSame('Won a hackathon', $updated->notes);

        $new = GithubRepository::where('github_id', 2)->firstOrFail();
        $this->assertFalse($new->is_visible);
        $this->assertNotNull($new->synced_at);
    }

    public function test_sync_follows_pagination(): void
    {
        $firstPage = array_map(fn ($i) => $this->repo($i, "repo-{$i}"), range(1, 100));

        Http::fakeSequence('api.github.com/*')
            ->push($firstPage)
            ->push([$this->repo(101, 'repo-101')]);

        $this->post(route('admin.github.sync'))->assertRedirect();

        $this->assertSame(101, GithubRepository::count());
    }

    public function test_rate_limit_errors_are_reported_without_changing_data(): void
    {
        GithubRepository::create([
            'github_id' => 1,
            'name' => 'kept',
            'full_name' => 'lurkerwin22/kept',
            'html_url' => 'https://github.com/lurkerwin22/kept',
        ]);

        Http::fake([
            'api.github.com/*' => Http::response(['message' => 'API rate limit exceeded'], 403, [
                'X-RateLimit-Remaining' => '0',
                'X-RateLimit-Reset' => (string) now()->addMinutes(30)->timestamp,
            ]),
        ]);

        $this->post(route('admin.github.sync'))
            ->assertRedirect()
            ->assertInertiaFlash('toast.type', 'error');

        $this->assertSame(1, GithubRepository::count());
    }

    public function test_unknown_user_returns_a_helpful_error(): void
    {
        Http::fake(['api.github.com/*' => Http::response(['message' => 'Not Found'], 404)]);

        $this->post(route('admin.github.sync'))
            ->assertRedirect()
            ->assertInertiaFlash('toast.message', 'GitHub user "lurkerwin22" was not found. Check GITHUB_USERNAME in your .env file.');
    }

    public function test_portfolio_fields_can_be_edited_and_visibility_toggled(): void
    {
        $repo = GithubRepository::create([
            'github_id' => 1,
            'name' => 'repo',
            'full_name' => 'lurkerwin22/repo',
            'description' => 'Original',
            'html_url' => 'https://github.com/lurkerwin22/repo',
        ]);

        $this->patch(route('admin.github.toggle', $repo))->assertRedirect();
        $this->assertTrue($repo->refresh()->is_visible);

        $this->put(route('admin.github.update', $repo), [
            'is_visible' => true,
            'custom_title' => 'Nice name',
            'custom_description' => 'Better description',
            'description' => 'attempt to overwrite GitHub data',
        ])->assertRedirect(route('admin.github.index'));

        $repo->refresh();
        $this->assertSame('Nice name', $repo->custom_title);
        $this->assertSame('Original', $repo->description);
    }

    public function test_ssl_certificate_errors_explain_the_fix(): void
    {
        Http::fake(['api.github.com/*' => Http::failedConnection('cURL error 60: SSL certificate problem: unable to get local issuer certificate')]);

        $this->post(route('admin.github.sync'))
            ->assertRedirect()
            ->assertInertiaFlash('toast.type', 'error')
            ->assertInertiaFlash('toast.message', "PHP could not verify GitHub's SSL certificate (cURL error 60). Your PHP installation is missing its CA certificate bundle: set curl.cainfo and openssl.cafile in php.ini (see the README's Troubleshooting section), then restart the server.");
    }

    public function test_unexpected_failures_do_not_crash_the_page(): void
    {
        $this->mock(GitHubService::class, function ($mock) {
            $mock->shouldReceive('sync')->andThrow(new \RuntimeException('Disk is full'));
        });

        $this->post(route('admin.github.sync'))
            ->assertRedirect()
            ->assertInertiaFlash('toast.type', 'error');
    }

    /**
     * @param  list<string>  $topics
     * @return array<string, mixed>
     */
    private function repo(int $id, string $name, array $topics = [], int $stars = 0): array
    {
        return [
            'id' => $id,
            'name' => $name,
            'full_name' => "lurkerwin22/{$name}",
            'description' => "Description of {$name}",
            'language' => 'PHP',
            'topics' => $topics,
            'stargazers_count' => $stars,
            'forks_count' => 0,
            'html_url' => "https://github.com/lurkerwin22/{$name}",
            'homepage' => '',
            'fork' => false,
            'archived' => false,
            'pushed_at' => '2026-11-01T10:00:00Z',
        ];
    }
}
