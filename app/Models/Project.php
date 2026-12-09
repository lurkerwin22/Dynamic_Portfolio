<?php

namespace App\Models;

use App\Models\Concerns\HasStoredImage;
use App\Models\Contracts\HasImage;
use App\Support\Markdown;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $title
 * @property string $description
 * @property list<string>|null $technologies
 * @property string|null $image_path
 * @property string|null $github_url
 * @property string|null $demo_url
 * @property bool $is_featured
 * @property int $sort_order
 */
#[Fillable(['title', 'description', 'technologies', 'image_path', 'github_url', 'demo_url', 'is_featured', 'sort_order'])]
class Project extends Model implements HasImage
{
    use HasStoredImage;

    /**
     * @var list<string>
     */
    protected $appends = ['image_url', 'description_html'];

    /**
     * Featured first, then by manual order, newest first.
     *
     * @param  Builder<self>  $query
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderByDesc('is_featured')->orderBy('sort_order')->orderByDesc('id');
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
            'technologies' => 'array',
            'is_featured' => 'boolean',
        ];
    }
}
