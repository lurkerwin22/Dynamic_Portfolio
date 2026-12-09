<?php

namespace App\Models;

use App\Models\Concerns\HasStoredImage;
use App\Models\Contracts\HasImage;
use App\Support\Markdown;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * Hackathons, competitions and events the owner took part in.
 *
 * @property int $id
 * @property string $type
 * @property string $name
 * @property string|null $organizer
 * @property string|null $location
 * @property Carbon|null $event_date
 * @property string|null $role
 * @property string|null $achievement
 * @property string|null $description
 * @property string|null $image_path
 * @property string|null $url
 * @property int $sort_order
 */
#[Fillable(['type', 'name', 'organizer', 'location', 'event_date', 'role', 'achievement', 'description', 'image_path', 'url', 'sort_order'])]
class Competition extends Model implements HasImage
{
    use HasStoredImage;

    public const TYPES = ['hackathon', 'competition', 'event'];

    /**
     * @var list<string>
     */
    protected $appends = ['image_url', 'description_html'];

    /**
     * @param  Builder<self>  $query
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderByDesc('event_date')->orderByDesc('id');
    }

    /**
     * @return Attribute<string|null, never>
     */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(fn () => $this->storedImageUrl());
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
            'event_date' => 'date:Y-m-d',
        ];
    }
}
