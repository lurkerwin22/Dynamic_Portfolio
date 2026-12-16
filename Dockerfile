FROM node:22-bookworm AS node

FROM dunglas/frankenphp:1-php8.4-bookworm AS base

RUN install-php-extensions intl zip pdo_sqlite sqlite3 gd exif bcmath

WORKDIR /app

FROM base AS build

COPY --from=node /usr/local/ /usr/local/
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./

RUN composer install --no-dev --no-interaction --no-progress --no-scripts --prefer-dist --optimize-autoloader
COPY package.json package-lock.json ./

RUN npm install --include=optional --no-audit --no-fund

COPY . .

RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views bootstrap/cache database

RUN composer dump-autoload --no-dev --classmap-authoritative

RUN php artisan wayfinder:generate --with-form

RUN npm run build

RUN touch database/database.sqlite \
    && APP_ENV=production \
       APP_KEY=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= \
       DB_CONNECTION=sqlite \
       DB_DATABASE=/app/database/database.sqlite \
       php artisan migrate --force

FROM base AS runtime

COPY --from=build --chown=www-data:www-data /app /app

COPY Caddyfile /etc/frankenphp/Caddyfile

RUN chown -R www-data:www-data /app/storage /app/bootstrap/cache /app/database

ENV PORT=10000 \
    APP_ENV=production \
    APP_DEBUG=false \
    LOG_CHANNEL=stderr \
    CACHE_STORE=array \
    SESSION_DRIVER=cookie \
    QUEUE_CONNECTION=sync \
    DB_CONNECTION=sqlite \
    DB_DATABASE=/app/database/database.sqlite

EXPOSE 10000

USER www-data

CMD ["frankenphp", "run", "--config", "/etc/frankenphp/Caddyfile"]
