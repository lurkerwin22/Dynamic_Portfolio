<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ProjectRequest extends FormRequest
{
    use NormalizesPortfolioInput;

    protected function prepareForValidation(): void
    {
        $this->mergeListFromString('technologies');
        $this->mergeDefaultSortOrder();
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:120'],
            'description' => ['required', 'string', 'max:3000'],
            'technologies' => ['array', 'max:20'],
            'technologies.*' => ['string', 'max:40'],
            'github_url' => ['nullable', 'url:http,https', 'max:255'],
            'demo_url' => ['nullable', 'url:http,https', 'max:255'],
            'is_featured' => ['boolean'],
            'sort_order' => $this->sortOrderRules(),
            'image' => $this->imageRules(),
            'remove_image' => ['boolean'],
        ];
    }
}
