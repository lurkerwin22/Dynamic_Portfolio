<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CompetitionRequest;
use App\Models\Competition;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CompetitionController extends Controller
{
    use HandlesImageUploads;

    public function index(): Response
    {
        return Inertia::render('admin/competitions/index', [
            'competitions' => Competition::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/competitions/form', [
            'competition' => null,
            'types' => Competition::TYPES,
        ]);
    }

    public function store(CompetitionRequest $request): RedirectResponse
    {
        $competition = new Competition($request->safe()->except(['image', 'remove_image']));
        $competition->fill($this->imageAttributes($request, $competition, 'image', 'competitions'));
        $competition->save();

        $this->toast('Entry added.');

        return to_route('admin.competitions.index');
    }

    public function edit(Competition $competition): Response
    {
        return Inertia::render('admin/competitions/form', [
            'competition' => $competition,
            'types' => Competition::TYPES,
        ]);
    }

    public function update(CompetitionRequest $request, Competition $competition): RedirectResponse
    {
        $competition->fill($request->safe()->except(['image', 'remove_image']));
        $competition->fill($this->imageAttributes($request, $competition, 'image', 'competitions'));
        $competition->save();

        $this->toast('Entry updated.');

        return to_route('admin.competitions.index');
    }

    public function destroy(Competition $competition): RedirectResponse
    {
        $competition->delete();
        $this->toast('Entry deleted.');

        return to_route('admin.competitions.index');
    }
}
