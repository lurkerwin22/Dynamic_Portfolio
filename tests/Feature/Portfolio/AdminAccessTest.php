<?php

namespace Tests\Feature\Portfolio;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @return array<string, array{string}>
     */
    public static function adminPages(): array
    {
        return [
            'profile' => ['admin.profile.edit'],
            'social links' => ['admin.social-links.index'],
            'skills' => ['admin.skills.index'],
            'experiences' => ['admin.experiences.index'],
            'projects' => ['admin.projects.index'],
            'competitions' => ['admin.competitions.index'],
            'github' => ['admin.github.index'],
            'messages' => ['admin.messages.index'],
            'new project' => ['admin.projects.create'],
            'new skill category' => ['admin.skill-categories.create'],
        ];
    }

    #[DataProvider('adminPages')]
    public function test_guests_are_redirected_to_login(string $route): void
    {
        $this->get(route($route))->assertRedirect(route('login'));
    }

    #[DataProvider('adminPages')]
    public function test_non_admin_users_are_forbidden(string $route): void
    {
        $this->actingAs(User::factory()->create());

        $this->get(route($route))->assertForbidden();
    }

    #[DataProvider('adminPages')]
    public function test_admins_can_open_every_page(string $route): void
    {
        $this->actingAs(User::factory()->admin()->create());

        $this->get(route($route))->assertOk();
    }

    public function test_guests_cannot_change_content(): void
    {
        $this->post(route('admin.projects.store'), ['title' => 'x', 'description' => 'y'])
            ->assertRedirect(route('login'));
        $this->post(route('admin.github.sync'))->assertRedirect(route('login'));

        $this->assertDatabaseCount('projects', 0);
    }

    public function test_create_admin_command_creates_a_verified_admin(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Administrator name', 'Admin')
            ->expectsQuestion('Administrator email', 'Admin@Example.com')
            ->expectsQuestion('Password (minimum 12 characters)', 'a-long-password-123')
            ->expectsQuestion('Confirm password', 'a-long-password-123')
            ->assertSuccessful();

        $user = User::where('email', 'admin@example.com')->firstOrFail();
        $this->assertTrue($user->is_admin);
        $this->assertNotNull($user->email_verified_at);
    }
}
