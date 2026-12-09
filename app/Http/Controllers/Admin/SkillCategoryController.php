<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SkillCategoryRequest;
use App\Models\SkillCategory;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SkillCategoryController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('admin/skills/category-form', ['category' => null]);
    }

    public function store(SkillCategoryRequest $request): RedirectResponse
    {
        SkillCategory::create($request->validated());
        $this->toast('Category added.');

        return to_route('admin.skills.index');
    }

    public function edit(SkillCategory $skillCategory): Response
    {
        return Inertia::render('admin/skills/category-form', ['category' => $skillCategory]);
    }

    public function update(SkillCategoryRequest $request, SkillCategory $skillCategory): RedirectResponse
    {
        $skillCategory->update($request->validated());
        $this->toast('Category updated.');

        return to_route('admin.skills.index');
    }

    public function destroy(SkillCategory $skillCategory): RedirectResponse
    {
        $skillCategory->delete();
        $this->toast('Category and its skills deleted.');

        return to_route('admin.skills.index');
    }
}
