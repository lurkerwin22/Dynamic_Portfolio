
# Frontend build tools
FROM node:22-bookworm AS node

# PHP and Apache base
FROM php:8.4-apache-bookworm AS base

RUN apt-get update && apt-get install -y --no-install-recommends \
    libicu-dev \
    libzip-dev \
    libpng-dev \
    libjpeg62-turbo-dev \
    libfreetype6-dev \
    libonig-dev \
    libsqlite3-dev \
    && docker-php-ext-configure gd \
        --with-freetype \
        --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" \
        pdo_sqlite \
        intl \
        zip \
        gd \
        exif \
        bcmath \
        mbstring \
        opcache \
    && a2enmod rewrite headers \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Build stage
FROM base AS build

COPY --from=node /usr/local/ /usr/local/
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY composer.json composer.lock ./

RUN composer install \
    --no-dev \
    --no-interaction \
    --no-progress \
    --no-scripts \
    --prefer-dist \
    --optimize-autoloader

COPY package.json package-lock.json ./

RUN npm install --include=optional --no-audit --no-fund

COPY . .

RUN mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    bootstrap/cache \
    database

RUN composer dump-autoload --no-dev --classmap-authoritative

RUN php artisan wayfinder:generate --with-form

RUN npm run build

RUN touch database/database.sqlite \
    && APP_ENV=production \
       APP_KEY=base64:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA= \
       DB_CONNECTION=sqlite \
       DB_DATABASE=/app/database/database.sqlite \
       php artisan migrate --force

# Final runtime
FROM base AS runtime

COPY --from=build --chown=www-data:www-data /app /app

COPY docker/portfolio.conf /etc/apache2/sites-available/portfolio.conf

RUN sed -i 's/Listen 80/Listen 10000/' /etc/apache2/ports.conf \
    && a2dissite 000-default \
    && a2ensite portfolio \
    && chown -R www-data:www-data \
        /app/storage \
        /app/bootstrap/cache \
        /app/database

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

CMD ["apache2-foreground"]
