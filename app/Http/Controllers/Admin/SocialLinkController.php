<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SocialLinkRequest;
use App\Models\SocialLink;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SocialLinkController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/social-links/index', [
            'links' => SocialLink::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/social-links/form', [
            'link' => null,
            'platforms' => SocialLink::PLATFORMS,
        ]);
    }

    public function store(SocialLinkRequest $request): RedirectResponse
    {
        SocialLink::create($request->validated());
        $this->toast('Social link added.');

        return to_route('admin.social-links.index');
    }

    public function edit(SocialLink $socialLink): Response
    {
        return Inertia::render('admin/social-links/form', [
            'link' => $socialLink,
            'platforms' => SocialLink::PLATFORMS,
        ]);
    }

    public function update(SocialLinkRequest $request, SocialLink $socialLink): RedirectResponse
    {
        $socialLink->update($request->validated());
        $this->toast('Social link updated.');

        return to_route('admin.social-links.index');
    }

    public function destroy(SocialLink $socialLink): RedirectResponse
    {
        $socialLink->delete();
        $this->toast('Social link deleted.');

        return to_route('admin.social-links.index');
    }
}
