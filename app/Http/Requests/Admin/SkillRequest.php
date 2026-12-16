<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use App\Models\Skill;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SkillRequest extends FormRequest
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
        /** @var Skill|null $skill */
        $skill = $this->route('skill');

        return [
            'skill_category_id' => ['required', 'integer', 'exists:skill_categories,id'],
            'level' => ['required', Rule::in(['beginner', 'intermediate', 'expert'])],
            'name' => [
                'required', 'string', 'max:80',
                Rule::unique('skills', 'name')
                    ->where('skill_category_id', $this->integer('skill_category_id'))
                    ->ignore($skill),
            ],
            'sort_order' => $this->sortOrderRules(),
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return ['skill_category_id' => 'category'];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['name.unique' => 'This skill already exists in the selected category.'];
    }
}
