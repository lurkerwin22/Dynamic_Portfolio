<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Single-row table holding the portfolio owner's public profile.
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('headline')->nullable();
            $table->string('location')->nullable();
            $table->string('email')->nullable();
            $table->text('intro')->nullable();
            $table->text('about')->nullable();
            $table->json('interests')->nullable();
            $table->string('avatar_path')->nullable();
            $table->string('resume_url')->nullable();
            $table->timestamps();
        });

        Schema::create('social_links', function (Blueprint $table) {
            $table->id();
            $table->string('platform');
            $table->string('url');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('skill_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('skills', function (Blueprint $table) {
            $table->id();
            $table->foreignId('skill_category_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['skill_category_id', 'name']);
        });

        Schema::create('experiences', function (Blueprint $table) {
            $table->id();
            $table->string('type'); // work, internship, activity
            $table->string('title');
            $table->string('organization');
            $table->string('location')->nullable();
            $table->date('start_date');
            $table->date('end_date')->nullable();
            $table->text('description')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->json('technologies')->nullable();
            $table->string('image_path')->nullable();
            $table->string('github_url')->nullable();
            $table->string('demo_url')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('competitions', function (Blueprint $table) {
            $table->id();
            $table->string('type'); // hackathon, competition, event
            $table->string('name');
            $table->string('organizer')->nullable();
            $table->string('location')->nullable();
            $table->date('event_date')->nullable();
            $table->string('role')->nullable();
            $table->string('achievement')->nullable();
            $table->text('description')->nullable();
            $table->string('image_path')->nullable();
            $table->string('url')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('github_repositories', function (Blueprint $table) {
            $table->id();
            // Data mirrored from GitHub (overwritten on every sync).
            $table->unsignedBigInteger('github_id')->unique();
            $table->string('name');
            $table->string('full_name');
            $table->text('description')->nullable();
            $table->string('language')->nullable();
            $table->json('topics')->nullable();
            $table->unsignedInteger('stars')->default(0);
            $table->unsignedInteger('forks')->default(0);
            $table->string('html_url');
            $table->string('homepage')->nullable();
            $table->boolean('is_fork')->default(false);
            $table->boolean('is_archived')->default(false);
            $table->timestamp('pushed_at')->nullable();
            $table->timestamp('synced_at')->nullable();
            // Portfolio-only fields (never overwritten by a sync).
            $table->boolean('is_visible')->default(false);
            $table->string('custom_title')->nullable();
            $table->text('custom_description')->nullable();
            $table->text('notes')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('subject')->nullable();
            $table->text('message');
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('github_repositories');
        Schema::dropIfExists('competitions');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('experiences');
        Schema::dropIfExists('skills');
        Schema::dropIfExists('skill_categories');
        Schema::dropIfExists('social_links');
        Schema::dropIfExists('profiles');
    }
};
