<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SkillRequest;
use App\Models\Skill;
use App\Models\SkillCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SkillController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/skills/index', [
            'categories' => SkillCategory::query()->ordered()->with('skills')->get(),
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('admin/skills/form', [
            'skill' => null,
            'categories' => SkillCategory::query()->ordered()->get(['id', 'name']),
            'defaultCategoryId' => $request->integer('category') ?: null,
        ]);
    }

    public function store(SkillRequest $request): RedirectResponse
    {
        Skill::create($request->validated());
        $this->toast('Skill added.');

        return to_route('admin.skills.index');
    }

    public function edit(Skill $skill): Response
    {
        return Inertia::render('admin/skills/form', [
            'skill' => $skill,
            'categories' => SkillCategory::query()->ordered()->get(['id', 'name']),
            'defaultCategoryId' => null,
        ]);
    }

    public function update(SkillRequest $request, Skill $skill): RedirectResponse
    {
        $skill->update($request->validated());
        $this->toast('Skill updated.');

        return to_route('admin.skills.index');
    }

    public function destroy(Skill $skill): RedirectResponse
    {
        $skill->delete();
        $this->toast('Skill deleted.');

        return to_route('admin.skills.index');
    }
}
