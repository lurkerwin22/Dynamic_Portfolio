<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ProfileRequest extends FormRequest
{
    use NormalizesPortfolioInput;

    protected function prepareForValidation(): void
    {
        $this->mergeListFromString('interests');
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'headline' => ['nullable', 'string', 'max:160'],
            'location' => ['nullable', 'string', 'max:120'],
            'email' => ['nullable', 'email', 'max:255'],
            'intro' => ['nullable', 'string', 'max:600'],
            'about' => ['nullable', 'string', 'max:5000'],
            'interests' => ['array', 'max:20'],
            'interests.*' => ['string', 'max:60'],
            'resume_url' => ['nullable', 'url:http,https', 'max:255'],
            'avatar' => $this->imageRules(),
            'remove_avatar' => ['boolean'],
        ];
    }
}
