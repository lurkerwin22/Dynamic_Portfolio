<?php

namespace App\Exceptions;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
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

    /**
     * The request never got a response (network, SSL or timeout problem).
     */
    public static function unreachable(?string $reason = null): self
    {
        $reason = (string) $reason;

        if (str_contains($reason, 'cURL error 60') || stripos($reason, 'SSL certificate') !== false || stripos($reason, 'certificate verify') !== false) {
            return new self(
                "PHP could not verify GitHub's SSL certificate (cURL error 60). Your PHP installation is missing its CA certificate bundle: set curl.cainfo and openssl.cafile in php.ini (see the README's Troubleshooting section), then restart the server."
            );
        }

        if (str_contains($reason, 'cURL error 28') || stripos($reason, 'timed out') !== false) {
            return new self('GitHub took too long to respond. Check your internet connection and try again.');
        }

        if (str_contains($reason, 'cURL error 6') || stripos($reason, 'resolve host') !== false) {
            return new self('Could not find api.github.com. Check your internet connection, VPN or proxy and try again.');
        }

        return new self(
            'Could not reach GitHub'.($reason !== '' ? ': '.Str::limit($reason, 200) : '. Check your internet connection and try again.')
        );
    }
}
