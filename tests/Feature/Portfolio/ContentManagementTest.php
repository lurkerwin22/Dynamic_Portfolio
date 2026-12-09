<?php

namespace Tests\Feature\Portfolio;

use App\Models\ContactMessage;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ContentManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_profile_can_be_created_and_updated_with_an_avatar(): void
    {
        $this->post(route('admin.profile.update'), [
            'name' => 'Jane Doe',
            'interests' => 'AI agents, Robotics, , AI agents',
            'avatar' => $this->fakeImage('me.png'),
        ])->assertRedirect(route('admin.profile.edit'));

        $profile = Profile::current();
        $this->assertSame(['AI agents', 'Robotics'], $profile->interests);
        Storage::disk('public')->assertExists($profile->avatar_path);

        $oldAvatar = $profile->avatar_path;

        $this->post(route('admin.profile.update'), [
            'name' => 'Jane D.',
            'remove_avatar' => '1',
        ])->assertRedirect();

        $this->assertSame(1, Profile::count());
        $this->assertNull(Profile::current()->avatar_path);
        Storage::disk('public')->assertMissing($oldAvatar);
    }

    public function test_profile_requires_a_name(): void
    {
        $this->post(route('admin.profile.update'), ['name' => ''])
            ->assertSessionHasErrors('name');
    }

    public function test_project_crud_with_image_upload(): void
    {
        $this->post(route('admin.projects.store'), [
            'title' => 'AI CV evaluator',
            'description' => 'Scores CVs with an LLM.',
            'technologies' => 'Laravel, React',
            'github_url' => 'https://github.com/jane/cv',
            'is_featured' => '1',
            'image' => $this->fakeImage('shot.png'),
        ])->assertRedirect(route('admin.projects.index'));

        $project = Project::firstOrFail();
        $this->assertTrue($project->is_featured);
        $this->assertSame(['Laravel', 'React'], $project->technologies);
        $firstImage = $project->image_path;
        Storage::disk('public')->assertExists($firstImage);

        // Update through method spoofing, as the multipart form does.
        $this->post(route('admin.projects.update', $project).'?_method=PUT', [
            'title' => 'AI CV evaluator v2',
            'description' => 'Scores CVs with an LLM.',
            'is_featured' => '0',
            'image' => $this->fakeImage('new.png'),
        ])->assertRedirect(route('admin.projects.index'));

        $project->refresh();
        $this->assertSame('AI CV evaluator v2', $project->title);
        $this->assertFalse($project->is_featured);
        Storage::disk('public')->assertMissing($firstImage);
        Storage::disk('public')->assertExists($project->image_path);

        $this->delete(route('admin.projects.destroy', $project))->assertRedirect();
        $this->assertDatabaseCount('projects', 0);
        Storage::disk('public')->assertMissing($project->image_path);
    }

    public function test_project_validation_rejects_bad_input(): void
    {
        $this->post(route('admin.projects.store'), [
            'title' => '',
            'description' => '',
            'github_url' => 'not a url',
            'image' => UploadedFile::fake()->create('evil.svg', 10, 'image/svg+xml'),
        ])->assertSessionHasErrors(['title', 'description', 'github_url', 'image']);
    }

    public function test_deleting_a_skill_category_deletes_its_skills(): void
    {
        $this->post(route('admin.skill-categories.store'), ['name' => 'Languages'])->assertRedirect();
        $category = SkillCategory::firstOrFail();

        $this->post(route('admin.skills.store'), ['skill_category_id' => $category->id, 'name' => 'PHP'])->assertRedirect();
        $this->post(route('admin.skills.store'), ['skill_category_id' => $category->id, 'name' => 'PHP'])
            ->assertSessionHasErrors('name');

        $this->assertSame(1, Skill::count());

        $this->delete(route('admin.skill-categories.destroy', $category))->assertRedirect();
        $this->assertSame(0, Skill::count());
    }

    public function test_experience_end_date_cannot_be_before_start_date(): void
    {
        $this->post(route('admin.experiences.store'), [
            'type' => 'internship',
            'title' => 'Intern',
            'organization' => 'Acme',
            'start_date' => '2025-06-01',
            'end_date' => '2025-01-01',
        ])->assertSessionHasErrors('end_date');

        $this->post(route('admin.experiences.store'), [
            'type' => 'internship',
            'title' => 'Intern',
            'organization' => 'Acme',
            'start_date' => '2025-06-01',
        ])->assertRedirect(route('admin.experiences.index'));

        $experience = Experience::firstOrFail();
        $this->put(route('admin.experiences.update', $experience), [
            'type' => 'work',
            'title' => 'Developer',
            'organization' => 'Acme',
            'start_date' => '2025-06-01',
            'end_date' => '2025-09-01',
        ])->assertRedirect();

        $this->assertSame('Developer', $experience->refresh()->title);
    }

    public function test_social_links_validate_urls_and_emails(): void
    {
        $this->post(route('admin.social-links.store'), ['platform' => 'linkedin', 'url' => 'javascript:alert(1)'])
            ->assertSessionHasErrors('url');
        $this->post(route('admin.social-links.store'), ['platform' => 'email', 'url' => 'me@example.com'])
            ->assertRedirect();
        $this->post(route('admin.social-links.store'), ['platform' => 'myspace', 'url' => 'https://x.test'])
            ->assertSessionHasErrors('platform');

        $this->assertSame(1, SocialLink::count());
    }

    public function test_competitions_can_be_created(): void
    {
        $this->post(route('admin.competitions.store'), [
            'type' => 'hackathon',
            'name' => 'NASA Space Apps',
            'role' => 'Team lead',
            'achievement' => 'Finalist',
            'event_date' => '2025-10-04',
        ])->assertRedirect(route('admin.competitions.index'));

        $this->assertDatabaseHas('competitions', ['name' => 'NASA Space Apps', 'achievement' => 'Finalist']);
    }

    public function test_messages_can_be_marked_read_and_deleted(): void
    {
        $message = ContactMessage::create(['name' => 'A', 'email' => 'a@example.com', 'message' => 'Hello there!']);

        $this->patch(route('admin.messages.update', $message))->assertRedirect();
        $this->assertNotNull($message->refresh()->read_at);

        $this->delete(route('admin.messages.destroy', $message))->assertRedirect();
        $this->assertDatabaseCount('contact_messages', 0);
    }

    /**
     * A real 1x1 PNG (works without the GD extension).
     */
    private function fakeImage(string $name): UploadedFile
    {
        return UploadedFile::fake()->createWithContent(
            $name,
            base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
        );
    }
}
