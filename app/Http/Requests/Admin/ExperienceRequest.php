<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use App\Models\Experience;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ExperienceRequest extends FormRequest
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
        return [
            'type' => ['required', Rule::in(Experience::TYPES)],
            'title' => ['required', 'string', 'max:120'],
            'organization' => ['required', 'string', 'max:120'],
            'location' => ['nullable', 'string', 'max:120'],
            'start_date' => ['required', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'description' => ['nullable', 'string', 'max:3000'],
            'sort_order' => $this->sortOrderRules(),
        ];
    }
}
