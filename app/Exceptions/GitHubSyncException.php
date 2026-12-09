<?php

namespace App\Exceptions;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Carbon;
use RuntimeException;

/**
 * A GitHub API failure, with a message that is safe to show in the dashboard.
 */
class GitHubSyncException extends RuntimeException
{
    public static function fromResponse(Response $response, string $username): self
    {
        $remaining = $response->header('X-RateLimit-Remaining');

        if (in_array($response->status(), [403, 429], true) && ($remaining === '0' || $response->status() === 429)) {
            $reset = (int) $response->header('X-RateLimit-Reset');
            $when = $reset > 0
                ? Carbon::createFromTimestamp($reset)->diffForHumans()
                : 'in a little while';

            return new self("GitHub's rate limit for unauthenticated requests (60 per hour) has been reached. Try again {$when}.");
        }

        if ($response->status() === 404) {
            return new self("GitHub user \"{$username}\" was not found. Check GITHUB_USERNAME in your .env file.");
        }

        return new self("GitHub returned an unexpected error (HTTP {$response->status()}). Please try again later.");
    }

    public static function unreachable(): self
    {
        return new self('Could not reach GitHub. Check your internet connection and try again.');
    }
}
