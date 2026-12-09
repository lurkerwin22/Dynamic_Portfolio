<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class GithubRepositoryRequest extends FormRequest
{
    use NormalizesPortfolioInput;

    protected function prepareForValidation(): void
    {
        $this->mergeDefaultSortOrder();
    }

    /**
     * Only portfolio-specific fields are editable; GitHub data stays untouched.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'is_visible' => ['boolean'],
            'custom_title' => ['nullable', 'string', 'max:120'],
            'custom_description' => ['nullable', 'string', 'max:1000'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'sort_order' => $this->sortOrderRules(),
        ];
    }
}
