<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Competition;
use App\Models\ContactMessage;
use App\Models\Experience;
use App\Models\GithubRepository;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SocialLink;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('dashboard', [
            'hasProfile' => Profile::query()->exists(),
            'counts' => [
                'skills' => Skill::query()->count(),
                'experiences' => Experience::query()->count(),
                'projects' => Project::query()->count(),
                'competitions' => Competition::query()->count(),
                'socialLinks' => SocialLink::query()->count(),
                'repositories' => GithubRepository::query()->count(),
                'visibleRepositories' => GithubRepository::query()->visible()->count(),
                'unreadMessages' => ContactMessage::query()->whereNull('read_at')->count(),
            ],
            'lastSyncedAt' => GithubRepository::query()->max('synced_at'),
            'recentMessages' => ContactMessage::query()
                ->latest()
                ->limit(5)
                ->get(['id', 'name', 'email', 'subject', 'read_at', 'created_at']),
        ]);
    }
}
