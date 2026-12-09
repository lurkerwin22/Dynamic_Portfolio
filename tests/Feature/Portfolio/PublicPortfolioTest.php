<?php

namespace Tests\Feature\Portfolio;

use App\Models\Competition;
use App\Models\Experience;
use App\Models\GithubRepository;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPortfolioTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_portfolio_renders_when_the_database_is_empty(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('portfolio')
                ->where('profile', null)
                ->has('projects', 0)
                ->has('skillCategories', 0)
                ->has('repositories', 0));
    }

    public function test_the_portfolio_shows_database_content(): void
    {
        Profile::create(['name' => 'Jane Doe', 'headline' => 'Developer', 'interests' => ['AI', 'Robotics']]);
        SocialLink::create(['platform' => 'github', 'url' => 'https://github.com/jane']);
        $category = SkillCategory::create(['name' => 'Languages']);
        Skill::create(['skill_category_id' => $category->id, 'name' => 'PHP']);
        SkillCategory::create(['name' => 'Empty category']);
        Experience::create(['type' => 'work', 'title' => 'Intern', 'organization' => 'Acme', 'start_date' => '2025-01-01']);
        Project::create(['title' => 'CV evaluator', 'description' => 'AI tool', 'technologies' => ['Laravel']]);
        Competition::create(['type' => 'hackathon', 'name' => 'Hack Day', 'achievement' => '1st place']);
        GithubRepository::create($this->repository(['name' => 'shown', 'is_visible' => true]));
        GithubRepository::create($this->repository(['github_id' => 2, 'name' => 'hidden', 'is_visible' => false]));

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('portfolio')
                ->where('profile.name', 'Jane Doe')
                ->where('profile.interests', ['AI', 'Robotics'])
                ->has('socialLinks', 1)
                ->has('skillCategories', 1) // empty categories are hidden
                ->where('skillCategories.0.skills.0.name', 'PHP')
                ->has('experiences', 1)
                ->where('projects.0.technologies', ['Laravel'])
                ->has('competitions', 1)
                ->has('repositories', 1)
                ->where('repositories.0.name', 'shown'));
    }

    public function test_visitors_can_send_a_contact_message(): void
    {
        $this->post(route('contact.store'), [
            'name' => 'Visitor',
            'email' => 'visitor@example.com',
            'subject' => 'Hello',
            'message' => 'I would like to talk about a project.',
        ])->assertRedirect();

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'visitor@example.com',
            'subject' => 'Hello',
        ]);
    }

    public function test_contact_messages_are_validated(): void
    {
        $this->post(route('contact.store'), ['name' => '', 'email' => 'not-an-email', 'message' => 'short'])
            ->assertSessionHasErrors(['name', 'email', 'message']);

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_honeypot_submissions_are_not_stored(): void
    {
        $this->post(route('contact.store'), [
            'name' => 'Bot',
            'email' => 'bot@example.com',
            'message' => 'Buy cheap things right now!',
            'website' => 'https://spam.example',
        ])->assertRedirect();

        $this->assertDatabaseCount('contact_messages', 0);
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function repository(array $overrides = []): array
    {
        return array_merge([
            'github_id' => 1,
            'name' => 'repo',
            'full_name' => 'jane/repo',
            'html_url' => 'https://github.com/jane/repo',
        ], $overrides);
    }
}
