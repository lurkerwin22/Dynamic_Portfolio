<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProfileRequest;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    use HandlesImageUploads;

    public function edit(): Response
    {
        return Inertia::render('admin/profile', [
            'profile' => Profile::current(),
        ]);
    }

    public function update(ProfileRequest $request): RedirectResponse
    {
        $profile = Profile::current() ?? new Profile;

        $profile->fill($request->safe()->except(['avatar', 'remove_avatar']));
        $profile->fill($this->imageAttributes($request, $profile, 'avatar', 'avatars'));
        $profile->save();

        $this->toast('Profile saved.');

        return to_route('admin.profile.edit');
    }
}
