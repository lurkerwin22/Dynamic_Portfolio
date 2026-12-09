<?php

namespace App\Models\Concerns;

use Illuminate\Support\Facades\Storage;

/**
 * Shared helpers for models that keep an uploaded image on the "public" disk.
 */
trait HasStoredImage
{
    /**
     * Remove the stored image file when the model is deleted.
     */
    protected static function bootHasStoredImage(): void
    {
        static::deleted(function (self $model) {
            $model->deleteStoredImage();
        });
    }

    /**
     * The column that stores the image path.
     */
    public function imageColumn(): string
    {
        return 'image_path';
    }

    /**
     * Get a root-relative URL for the stored image, or null.
     */
    protected function storedImageUrl(): ?string
    {
        $path = $this->getAttribute($this->imageColumn());

        return $path ? '/storage/'.ltrim($path, '/') : null;
    }

    /**
     * Delete the stored image file, if any.
     */
    public function deleteStoredImage(): void
    {
        $path = $this->getAttribute($this->imageColumn());

        if ($path) {
            Storage::disk('public')->delete($path);
        }
    }
}
