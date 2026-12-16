<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CertificateRequest extends FormRequest
{
    use NormalizesPortfolioInput;

    protected function prepareForValidation(): void
    {
        $this->mergeDefaultSortOrder();
    }

    /** @return array<string, ValidationRule|array<mixed>|string> */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:180'],
            'issuer' => ['required', 'string', 'max:150'],
            'issued_at' => ['nullable', 'date'],
            'credential_url' => ['nullable', 'url:http,https', 'max:255'],
            'sort_order' => $this->sortOrderRules(),
            'image' => $this->imageRules(),
            'remove_image' => ['boolean'],
        ];
    }
}
