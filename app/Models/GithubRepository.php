<?php

namespace App\Models;

use App\Support\Markdown;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * A public repository mirrored from GitHub, plus portfolio-only overrides.
 *
 * @property int $id
 * @property int $github_id
 * @property string $name
 * @property string $full_name
 * @property string|null $description
 * @property string|null $language
 * @property list<string>|null $topics
 * @property int $stars
 * @property int $forks
 * @property string $html_url
 * @property string|null $homepage
 * @property bool $is_fork
 * @property bool $is_archived
 * @property Carbon|null $pushed_at
 * @property Carbon|null $synced_at
 * @property bool $is_visible
 * @property string|null $custom_title
 * @property string|null $custom_description
 * @property string|null $notes
 * @property int $sort_order
 */
#[Fillable([
    'github_id', 'name', 'full_name', 'description', 'language', 'topics', 'stars', 'forks',
    'html_url', 'homepage', 'is_fork', 'is_archived', 'pushed_at', 'synced_at',
    'is_visible', 'custom_title', 'custom_description', 'notes', 'sort_order',
])]
class GithubRepository extends Model
{
    /**
     * @var list<string>
     */
    protected $appends = ['custom_description_html'];

    /**
     * Fields that come from GitHub and are refreshed on every sync.
     */
    public const SYNCED_FIELDS = [
        'name', 'full_name', 'description', 'language', 'topics', 'stars', 'forks',
        'html_url', 'homepage', 'is_fork', 'is_archived', 'pushed_at', 'synced_at',
    ];

    /**
     * @param  Builder<self>  $query
     */
    public function scopeVisible(Builder $query): void
    {
        $query->where('is_visible', true);
    }

    /**
     * @param  Builder<self>  $query
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderByDesc('stars')->orderByDesc('pushed_at');
    }

    /**
     * The custom description rendered from Markdown to safe HTML.
     *
     * @return Attribute<string|null, never>
     */
    protected function customDescriptionHtml(): Attribute
    {
        return Attribute::get(fn () => Markdown::toHtml($this->custom_description));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'topics' => 'array',
            'is_fork' => 'boolean',
            'is_archived' => 'boolean',
            'is_visible' => 'boolean',
            'pushed_at' => 'datetime',
            'synced_at' => 'datetime',
        ];
    }
}
