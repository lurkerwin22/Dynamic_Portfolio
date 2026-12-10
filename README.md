# Dynamic Portfolio

A personal developer portfolio with a private admin dashboard. Everything on the public site (profile, skills, experience, projects, hackathons, GitHub repositories) is stored in the database and edited from the dashboard, so no code changes are needed to update it.

Built with Laravel 13, Inertia.js, React 19, TypeScript, Tailwind CSS 4 and SQLite.

## Features

### Public portfolio (`/`)

- **Home**: name, headline, location, introduction, profile photo, CV link and social links.
- **About**: biography and interests.
- **Skills**: grouped by category.
- **Experience**: work, internships and activities, current roles first.
- **Projects**: alternating image/text rows, with featured projects first. A project without an image gets a generated cover. Selected GitHub repositories are listed below as cards.
- **Hackathons & competitions**: a timeline with dates, roles, achievement badges, photos and links.
- **Contact**: a form that saves messages to the dashboard, with a hidden anti-spam field and a rate limit.
- Responsive, keyboard accessible, and respects the reduced-motion setting.
- Sections with no content are hidden automatically, along with their menu links.

### Admin dashboard (`/dashboard`)

- An overview with content counts and recent messages.
- Create, edit and delete:
    - profile and About text, with photo upload
    - social links
    - skill categories and skills
    - experience
    - projects, with image upload
    - hackathons, competitions and events, with photo upload
- **GitHub repositories**: sync your public repos, choose which ones appear, and add your own title, description and notes without changing anything on GitHub.
- **Messages**: read, mark as read or unread, and delete contact form messages.
- **Markdown** in every long description field, with a **Write / Preview** toggle (details below).
- Every form is validated on the server. Replacing or deleting an image also deletes the old file.
- Only administrators can access the dashboard.

## Requirements

- **PHP 8.4 or newer**, with the `pdo_sqlite`, `fileinfo` and `mbstring` extensions. The locked dependencies (Symfony 8) do not install on PHP 8.3.
- **Composer 2**
- **Node.js 22.18+ or 24.11+**, with npm (required by the Vite+ build tool)
- **Git**, optional

Check your versions:

```bash
php -v
composer -V
node -v
```

## Installation

From the project folder (the one that contains `artisan`):

```bash
composer install
npm install
cp .env.example .env          # Windows PowerShell: copy .env.example .env
php artisan key:generate
php artisan migrate           # answer "yes" to create the SQLite database
php artisan storage:link      # makes uploaded images public
php artisan app:create-admin  # creates your administrator account
npm run build
```

Then start the site:

```bash
php artisan serve
```

- Portfolio: http://127.0.0.1:8000
- Dashboard: http://127.0.0.1:8000/login, using the admin account you just created

For development with hot reload, run `composer dev` instead of `npm run build` + `php artisan serve`. It starts the development server and Vite together.

## First steps after logging in

1. **Profile & About**: fill in your name, headline and introduction. These appear at the top of the site.
2. **Social links**: add GitHub, LinkedIn and others.
3. **Skills**: create categories such as "Languages" or "Frameworks", then add skills to them.
4. **Experience**, **Projects** and **Hackathons**: add your entries.
5. **GitHub repos**: click **Fetch repositories**, then **Show** the ones you want on the portfolio.

Changes appear on the public site immediately.

## Configuration

Settings in `.env`:

| Variable          | Default            | Purpose                                                              |
| ----------------- | ------------------ | -------------------------------------------------------------------- |
| `APP_NAME`        | `Laravel`          | Shown in the dashboard sidebar and browser tab. Set it to your name. |
| `APP_URL`         | `http://localhost` | The site's public URL. Set it to your real URL in production.        |
| `GITHUB_USERNAME` | `lurkerwin22`      | The GitHub account whose public repositories are synced.             |

## GitHub integration

- Repositories are fetched from the public GitHub REST API. **No token is needed.**
- Unauthenticated requests are limited by GitHub to **60 per hour per IP address**. A sync uses one request per 100 repositories, so this is plenty for manual syncs.
- Each sync updates the name, description, language, topics, stars, forks, homepage, fork and archived status, and last push date.
- Your **portfolio-only fields** are never overwritten by a sync: visibility, custom title, custom description, extra notes and display order.
- Repositories that were deleted or made private on GitHub are removed on the next sync, including their custom fields.
- If GitHub is unreachable, rate-limited, or the username doesn't exist, the dashboard shows a clear message and your stored data is left unchanged.

## Markdown in descriptions

These fields support Markdown:

- profile **About me**
- **experience** descriptions
- **project** descriptions
- **hackathon / competition** descriptions
- **GitHub repository** portfolio descriptions

Each of these fields has **Write** and **Preview** tabs in the dashboard. The preview is rendered by the server with the same code as the public site, so what you see is exactly what visitors get.

Supported syntax (GitHub-flavored Markdown):

```markdown
**bold**, _italic_, `code`, [a link](https://example.com)

- bullet lists

1. numbered lists

> quotes

| tables | too |
| ------ | --- |
```

For safety, raw HTML is stripped and unsafe links such as `javascript:` are removed before anything is displayed. Rendering uses the CommonMark library already bundled with Laravel, so no extra package is needed.

## Site icon

Put your logo at `public/images/logo.png` (a square PNG, ideally 512×512). It is used automatically as the browser tab icon and the home-screen icon on phones. If the file is missing, the default icons are used. After replacing the file, refresh the page; if the old icon still shows, hard-refresh with Ctrl+F5.

## Database

SQLite by default (`database/database.sqlite`).

| Table                 | Contents                                                       |
| --------------------- | -------------------------------------------------------------- |
| `users`               | Accounts. `is_admin` controls dashboard access.                |
| `profiles`            | A single row with your public profile.                         |
| `social_links`        | Platform, URL and display order.                               |
| `skill_categories`    | Skill groups.                                                  |
| `skills`              | Belongs to a category and is deleted with it.                  |
| `experiences`         | Work, internships and activities.                              |
| `projects`            | Projects, technologies (JSON), image, links and featured flag. |
| `competitions`        | Hackathons, competitions and events.                           |
| `github_repositories` | Mirrored GitHub data plus portfolio-only fields.               |
| `contact_messages`    | Messages from the contact form.                                |

Uploaded images are stored in `storage/app/public` (`avatars/`, `projects/`, `competitions/`) and served from `/storage/...` once `php artisan storage:link` has been run.

## Admin access

- Public registration is **disabled**. Create administrators with:

    ```bash
    php artisan app:create-admin
    ```

- Only users with `is_admin = true` can open `/dashboard` and `/admin/*`. Other logged-in users get a 403 page.
- Login, password reset, two-factor authentication, passkeys and account settings come from the Laravel starter kit and work as before.

## Project structure

```
app/
  Http/Controllers/Admin/      Dashboard controllers (CRUD, GitHub sync, Markdown preview)
  Http/Controllers/PortfolioController.php   Public page and contact form
  Http/Requests/Admin/         Validation for every dashboard form
  Models/                      Profile, SocialLink, SkillCategory, Skill, Experience,
                               Project, Competition, GithubRepository, ContactMessage
  Services/GitHubService.php   GitHub API client and sync
  Support/Markdown.php         Safe Markdown rendering
database/migrations/           Schema
resources/js/
  pages/portfolio.tsx          Public portfolio
  pages/admin/                 Dashboard pages
  components/portfolio/        Public site components
  components/admin/            Dashboard form components (image upload, Markdown editor…)
routes/web.php                 Public and admin routes
tests/Feature/Portfolio/       Feature tests
```

## Useful commands

| Command                        | What it does                                                  |
| ------------------------------ | ------------------------------------------------------------- |
| `php artisan serve`            | Start the PHP development server.                             |
| `composer dev`                 | Start the server, queue, logs and Vite (hot reload) together. |
| `npm run build`                | Build the frontend for production.                            |
| `php artisan test`             | Run the test suite.                                           |
| `composer test`                | Run linting, type checks and tests.                           |
| `npm run types:check`          | Type-check the TypeScript code.                               |
| `php artisan migrate`          | Apply database migrations.                                    |
| `php artisan app:create-admin` | Create an administrator account.                              |

## Tests

```bash
php artisan test
```

The feature tests cover:

- dashboard access rules
- every create/edit/delete flow, including image uploads and replacements
- form validation
- the contact form and its anti-spam field
- GitHub sync, using faked API responses: pagination, preserved custom fields, rate limits and unknown users
- Markdown rendering and sanitizing

## Troubleshooting

**`Cannot find native binding` / `is not a valid Win32 application` when running `npm run build`**
A native file of the build tool was downloaded incompletely or blocked. Reinstall the packages:

```powershell
Remove-Item -Recurse -Force node_modules
npm cache clean --force
npm install
```

If it still fails, check that your antivirus didn't quarantine a `.node` file inside `node_modules`. Also check that `node -p "process.arch"` prints `x64`, and that you are not using a Node.js from an Anaconda environment (`conda deactivate`).

**`composer install` complains about the PHP version**
Install PHP 8.4 or newer, for example through XAMPP, Laragon or Herd.

**`npm run build` fails while downloading fonts**
The build downloads the fonts (Instrument Sans and Bricolage Grotesque) from fonts.bunny.net, so it needs an internet connection.

**Uploaded images don't show**
Run `php artisan storage:link` once, and make sure `APP_URL` matches the address you use.

**`403` on `/dashboard`**
The logged-in account isn't an administrator. Create one with `php artisan app:create-admin`.

**GitHub sync says "PHP could not verify GitHub's SSL certificate (cURL error 60)"**
This is common on Windows: PHP has no list of trusted certificates, so it can't open HTTPS connections. To fix it:

1. Download `cacert.pem` from https://curl.se/docs/caextract.html and save it, for example as `C:\php\extras\ssl\cacert.pem`.
2. Find your `php.ini` with `php --ini`, open it, and set (remove the leading `;` if present):

    ```ini
    extension=curl
    extension=openssl
    curl.cainfo = "C:\php\extras\ssl\cacert.pem"
    openssl.cafile = "C:\php\extras\ssl\cacert.pem"
    ```

3. Stop `php artisan serve` (Ctrl+C), start it again, and click **Sync now**.

Any other sync error is shown in the dashboard, and the full details are written to `storage/logs/laravel.log`.

**GitHub sync says the rate limit was reached**
Wait for the time shown in the message. The limit is per IP address, so other tools on your network count toward it.

**Contact messages don't arrive by email**
They aren't emailed: messages are saved in the dashboard under **Messages**.

## Deployment notes

- Set `APP_ENV=production`, `APP_DEBUG=false` and the real `APP_URL` in `.env`.
- Run `composer install --no-dev --optimize-autoloader`, `npm run build`, `php artisan migrate --force`, `php artisan storage:link`, then `php artisan config:cache` and `php artisan route:cache`.
- Make sure `storage/`, `bootstrap/cache/` and the SQLite file and its folder are writable by the web server.
- Back up `database/database.sqlite` and `storage/app/public`. Together they hold all your content.

## License

MIT
