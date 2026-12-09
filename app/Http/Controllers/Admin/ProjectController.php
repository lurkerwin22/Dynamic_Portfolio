<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProjectRequest;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    use HandlesImageUploads;

    public function index(): Response
    {
        return Inertia::render('admin/projects/index', [
            'projects' => Project::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/projects/form', ['project' => null]);
    }

    public function store(ProjectRequest $request): RedirectResponse
    {
        $project = new Project($request->safe()->except(['image', 'remove_image']));
        $project->fill($this->imageAttributes($request, $project, 'image', 'projects'));
        $project->save();

        $this->toast('Project added.');

        return to_route('admin.projects.index');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('admin/projects/form', ['project' => $project]);
    }

    public function update(ProjectRequest $request, Project $project): RedirectResponse
    {
        $project->fill($request->safe()->except(['image', 'remove_image']));
        $project->fill($this->imageAttributes($request, $project, 'image', 'projects'));
        $project->save();

        $this->toast('Project updated.');

        return to_route('admin.projects.index');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();
        $this->toast('Project deleted.');

        return to_route('admin.projects.index');
    }
}
