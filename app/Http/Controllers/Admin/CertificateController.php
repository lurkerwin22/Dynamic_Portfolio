<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\HandlesImageUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CertificateRequest;
use App\Models\Certificate;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CertificateController extends Controller
{
    use HandlesImageUploads;

    public function index(): Response
    {
        return Inertia::render('admin/certificates/index', ['certificates' => Certificate::query()->ordered()->get()]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/certificates/form', ['certificate' => null]);
    }

    public function store(CertificateRequest $request): RedirectResponse
    {
        $certificate = new Certificate($request->safe()->except(['image', 'remove_image']));
        $certificate->fill($this->imageAttributes($request, $certificate, 'image', 'certificates'));
        $certificate->save();
        $this->toast('Certificate added.');

        return to_route('admin.certificates.index');
    }

    public function edit(Certificate $certificate): Response
    {
        return Inertia::render('admin/certificates/form', ['certificate' => $certificate]);
    }

    public function update(CertificateRequest $request, Certificate $certificate): RedirectResponse
    {
        $certificate->fill($request->safe()->except(['image', 'remove_image']));
        $certificate->fill($this->imageAttributes($request, $certificate, 'image', 'certificates'));
        $certificate->save();
        $this->toast('Certificate updated.');

        return to_route('admin.certificates.index');
    }

    public function destroy(Certificate $certificate): RedirectResponse
    {
        $certificate->delete();
        $this->toast('Certificate deleted.');

        return to_route('admin.certificates.index');
    }
}
