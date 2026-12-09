<?php

namespace App\Support;

use Illuminate\Support\Str;

/**
 * Safe Markdown rendering for portfolio descriptions.
 *
 * Uses the CommonMark parser bundled with Laravel (GitHub-flavored), strips
 * raw HTML and drops unsafe links such as javascript: URLs.
 */
class Markdown
{
    public static function toHtml(?string $text): ?string
    {
        if ($text === null || trim($text) === '') {
            return null;
        }

        return trim(Str::markdown($text, [
            'html_input' => 'strip',
            'allow_unsafe_links' => false,
            'max_nesting_level' => 20,
        ]));
    }
}
