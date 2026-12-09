<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Admin\Concerns\NormalizesPortfolioInput;
use App\Models\Competition;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CompetitionRequest extends FormRequest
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
            'type' => ['required', Rule::in(Competition::TYPES)],
            'name' => ['required', 'string', 'max:150'],
            'organizer' => ['nullable', 'string', 'max:120'],
            'location' => ['nullable', 'string', 'max:120'],
            'event_date' => ['nullable', 'date'],
            'role' => ['nullable', 'string', 'max:120'],
            'achievement' => ['nullable', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:3000'],
            'url' => ['nullable', 'url:http,https', 'max:255'],
            'sort_order' => $this->sortOrderRules(),
            'image' => $this->imageRules(),
            'remove_image' => ['boolean'],
        ];
    }
}
