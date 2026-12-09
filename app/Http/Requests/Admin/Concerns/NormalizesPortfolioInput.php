<?php

namespace App\Http\Requests\Admin\Concerns;

/**
 * Small input clean-ups shared by the dashboard forms.
 */
trait NormalizesPortfolioInput
{
    /**
     * Turn a comma-separated string ("React, Laravel") into a clean list.
     */
    protected function mergeListFromString(string $key): void
    {
        $value = $this->input($key);

        if (is_string($value)) {
            $items = array_values(array_unique(array_filter(
                array_map('trim', explode(',', $value)),
                fn (string $item) => $item !== '',
            )));

            $this->merge([$key => $items]);
        } elseif ($value === null) {
            $this->merge([$key => []]);
        }
    }

    /**
     * Default an empty sort order to zero.
     */
    protected function mergeDefaultSortOrder(): void
    {
        if ($this->input('sort_order') === null || $this->input('sort_order') === '') {
            $this->merge(['sort_order' => 0]);
        }
    }

    /**
     * Shared rule for the optional display-order field.
     *
     * @return list<string>
     */
    protected function sortOrderRules(): array
    {
        return ['required', 'integer', 'min:0', 'max:9999'];
    }

    /**
     * Shared rule for uploaded images (SVG is excluded on purpose).
     *
     * @return list<string>
     */
    protected function imageRules(): array
    {
        return ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'];
    }
}
