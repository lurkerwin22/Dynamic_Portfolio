<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use App\Models\SkillCategory;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SkillCategoryRequest extends FormRequest
{
    use NormalizesPortfolioInput;

    protected function prepareForValidation(): void
    {
        $this->mergeDefaultSortOrder();
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        /** @var SkillCategory|null $category */
        $category = $this->route('skill_category');

        return [
            'name' => ['required', 'string', 'max:80', Rule::unique('skill_categories', 'name')->ignore($category)],
            'sort_order' => $this->sortOrderRules(),
        ];
    }
}
