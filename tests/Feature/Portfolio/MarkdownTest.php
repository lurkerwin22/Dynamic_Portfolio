<?php

namespace Tests\Feature\Portfolio;

use App\Models\Project;
use App\Models\User;
use App\Support\Markdown;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class MarkdownTest extends TestCase
{
    use RefreshDatabase;

    public function test_markdown_is_rendered(): void
    {
        $html = Markdown::toHtml("**Bold** and *italic*\n\n- one\n- two\n\n[Site](https://example.com)");

        $this->assertStringContainsString('<strong>Bold</strong>', $html);
        $this->assertStringContainsString('<em>italic</em>', $html);
        $this->assertStringContainsString('<li>one</li>', $html);
        $this->assertStringContainsString('<a href="https://example.com">Site</a>', $html);
    }

    public function test_raw_html_and_unsafe_links_are_removed(): void
    {
        $html = Markdown::toHtml('<script>alert(1)</script><img src=x onerror=alert(1)> [x](javascript:alert(1))');

        $this->assertStringNotContainsString('<script', $html);
        $this->assertStringNotContainsString('onerror', $html);
        $this->assertStringNotContainsString('javascript:', $html);
    }

    public function test_empty_text_renders_nothing(): void
    {
        $this->assertNull(Markdown::toHtml(null));
        $this->assertNull(Markdown::toHtml("  \n "));
    }

    public function test_the_public_page_receives_rendered_descriptions(): void
    {
        Project::create(['title' => 'Demo', 'description' => 'Uses **Laravel**']);

        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('projects.0.description', 'Uses **Laravel**')
                ->where('projects.0.description_html', '<p>Uses <strong>Laravel</strong></p>'));
    }

    public function test_admins_can_preview_markdown(): void
    {
        $this->actingAs(User::factory()->admin()->create());

        $this->postJson(route('admin.markdown.preview'), ['text' => '# Title'])
            ->assertOk()
            ->assertJson(['html' => '<h1>Title</h1>']);
    }

    public function test_guests_and_non_admins_cannot_use_the_preview(): void
    {
        $this->postJson(route('admin.markdown.preview'), ['text' => 'x'])->assertUnauthorized();

        $this->actingAs(User::factory()->create());
        $this->postJson(route('admin.markdown.preview'), ['text' => 'x'])->assertForbidden();
    }
}
