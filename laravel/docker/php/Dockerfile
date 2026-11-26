FROM php:8.6-cli-trixie

ARG XDEBUG_REF=5e19866c1766e38c527f9f94faa170370dc4209f

RUN apt-get update && apt-get install -y --no-install-recommends \
        git unzip libzip-dev $PHPIZE_DEPS \
    && docker-php-ext-install zip pdo_mysql \
    && curl -fsSL "https://github.com/xdebug/xdebug/archive/${XDEBUG_REF}.tar.gz" | tar -xz -C /tmp \
    && cd /tmp/xdebug-* \
    && phpize && ./configure --enable-xdebug && make -j"$(nproc)" && make install \
    && docker-php-ext-enable xdebug \
    && cd / && rm -rf /tmp/xdebug-* \
    && apt-get purge -y --auto-remove $PHPIZE_DEPS \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
