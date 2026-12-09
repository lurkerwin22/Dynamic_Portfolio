<?php

namespace App\Models;

use App\Support\Markdown;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $type
 * @property string $title
 * @property string $organization
 * @property string|null $location
 * @property Carbon $start_date
 * @property Carbon|null $end_date
 * @property string|null $description
 * @property int $sort_order
 */
#[Fillable(['type', 'title', 'organization', 'location', 'start_date', 'end_date', 'description', 'sort_order'])]
class Experience extends Model
{
    /**
     * @var list<string>
     */
    protected $appends = ['description_html'];

    public const TYPES = ['work', 'internship', 'activity'];

    /**
     * Current positions first, then most recent.
     *
     * @param  Builder<self>  $query
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')
            ->orderByRaw('end_date IS NOT NULL')
            ->orderByDesc('start_date');
    }

    /**
     * The description rendered from Markdown to safe HTML.
     *
     * @return Attribute<string|null, never>
     */
    protected function descriptionHtml(): Attribute
    {
        return Attribute::get(fn () => Markdown::toHtml($this->description));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_date' => 'date:Y-m-d',
            'end_date' => 'date:Y-m-d',
        ];
    }
}
