<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $platform
 * @property string $url
 * @property int $sort_order
 */
#[Fillable(['platform', 'url', 'sort_order'])]
class SocialLink extends Model
{
    /**
     * Platforms the dashboard offers (the icon on the public site follows the platform).
     */
    public const PLATFORMS = ['github', 'linkedin', 'x', 'facebook', 'instagram', 'youtube', 'devpost', 'email', 'website', 'other'];

    /**
     * @param  Builder<self>  $query
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderBy('id');
    }
}
