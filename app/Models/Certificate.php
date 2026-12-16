<?php

namespace App\Models;

use App\Models\Concerns\HasStoredImage;
use App\Models\Contracts\HasImage;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/** @property int $id @property string $title @property string $issuer @property Carbon|null $issued_at @property string|null $credential_url @property string|null $image_path @property int $sort_order */
#[Fillable(['title', 'issuer', 'issued_at', 'credential_url', 'image_path', 'sort_order'])]
class Certificate extends Model implements HasImage
{
    use HasStoredImage;

    protected $appends = ['image_url'];

    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order')->orderByDesc('issued_at')->orderByDesc('id');
    }

    protected function imageUrl(): Attribute
    {
        return Attribute::get(fn () => $this->storedImageUrl());
    }

    protected function casts(): array
    {
        return ['issued_at' => 'date:Y-m-d'];
    }
}
