<?php

namespace App\Http\Controllers\Admin\Concerns;

use App\Models\Contracts\HasImage;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

trait HandlesImageUploads
{
    /**
     * Store a new upload (replacing the old file) or remove the current image.
     *
     * Returns the attribute changes to merge into the model.
     *
     * @return array<string, string|null>
     */
    protected function imageAttributes(Request $request, Model&HasImage $model, string $input, string $directory): array
    {
        $column = $model->imageColumn();
        $file = $request->file($input);

        if ($file !== null && ! is_array($file)) {
            $path = $file->store($directory, 'public');

            if ($path === false) {
                throw ValidationException::withMessages([$input => 'The image could not be saved. Please try again.']);
            }

            $model->deleteStoredImage();

            return [$column => $path];
        }

        if ($request->boolean('remove_'.$input)) {
            $model->deleteStoredImage();

            return [$column => null];
        }

        return [];
    }
}
