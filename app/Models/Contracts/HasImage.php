<?php

namespace App\Models\Contracts;

use App\Models\Concerns\HasStoredImage;

/**
 * A model that stores one uploaded image on the "public" disk.
 *
 * @see HasStoredImage
 */
interface HasImage
{
    /**
     * The column that stores the image path.
     */
    public function imageColumn(): string;

    /**
     * Delete the stored image file, if any.
     */
    public function deleteStoredImage(): void;
}
