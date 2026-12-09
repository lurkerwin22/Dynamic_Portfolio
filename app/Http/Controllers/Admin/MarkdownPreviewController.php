<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\Markdown;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MarkdownPreviewController extends Controller
{
    /**
     * Render Markdown for the dashboard's live preview, using the same
     * renderer as the public portfolio.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'text' => ['nullable', 'string', 'max:10000'],
        ]);

        return response()->json([
            'html' => Markdown::toHtml($validated['text'] ?? null) ?? '',
        ]);
    }
}
