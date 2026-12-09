<?php

namespace App\Models;

use App\Models\Concerns\HasStoredImage;
use App\Models\Contracts\HasImage;
use App\Support\Markdown;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string|null $headline
 * @property string|null $location
 * @property string|null $email
 * @property string|null $intro
 * @property string|null $about
 * @property list<string>|null $interests
 * @property string|null $avatar_path
 * @property string|null $resume_url
 */
#[Fillable(['name', 'headline', 'location', 'email', 'intro', 'about', 'interests', 'avatar_path', 'resume_url'])]
class Profile extends Model implements HasImage
{
    use HasStoredImage;

    /**
     * @var list<string>
     */
    protected $appends = ['avatar_url', 'about_html'];

    /**
     * The portfolio has a single profile row.
     */
    public static function current(): ?self
    {
        return static::query()->oldest('id')->first();
    }

    public function imageColumn(): string
    {
        return 'avatar_path';
    }

    /**
     * @return Attribute<string|null, never>
     */
    protected function avatarUrl(): Attribute
    {
        return Attribute::get(fn () => $this->storedImageUrl());
    }

    /**
     * The about rendered from Markdown to safe HTML.
     *
     * @return Attribute<string|null, never>
     */
    protected function aboutHtml(): Attribute
    {
        return Attribute::get(fn () => Markdown::toHtml($this->about));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'interests' => 'array',
        ];
    }
}
