<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactMessageRequest;
use App\Models\Certificate;
use App\Models\Competition;
use App\Models\ContactMessage;
use App\Models\Experience;
use App\Models\GithubRepository;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    /**
     * The public, single-page portfolio.
     */
    public function show(): Response
    {
        return Inertia::render('portfolio', [
            'profile' => Profile::current(),
            'certificates' => Certificate::query()->ordered()->get(),
            'socialLinks' => SocialLink::query()->ordered()->get(['id', 'platform', 'url']),
            'skillCategories' => SkillCategory::query()
                ->ordered()
                ->whereHas('skills')
                ->with('skills:id,skill_category_id,name,level')
                ->get(['id', 'name']),
            'experiences' => Experience::query()->ordered()->get(),
            'projects' => Project::query()->ordered()->get(),
            'repositories' => GithubRepository::query()->visible()->ordered()->get([
                'id', 'name', 'description', 'language', 'topics', 'stars', 'forks',
                'html_url', 'homepage', 'custom_title', 'custom_description', 'notes',
            ]),
            'competitions' => Competition::query()->ordered()->get(),
        ]);
    }

    /**
     * Store a message sent from the contact form.
     */
    public function contact(ContactMessageRequest $request): RedirectResponse
    {
        // Silently drop submissions that filled in the hidden honeypot field.
        if (blank($request->input('website'))) {
            ContactMessage::create($request->safe()->except('website'));
        }

        $this->toast('Thanks! Your message has been sent.');

        return back();
    }
}
