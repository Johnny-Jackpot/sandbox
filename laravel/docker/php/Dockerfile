FROM php:8.5-fpm-trixie

ENV TERM=xterm-256color
RUN sed -i 's/#force_color_prompt=yes/force_color_prompt=yes/' ~/.bashrc && \
    echo "alias ls='ls --color=auto'" >> ~/.bashrc && \
    echo "alias grep='grep --color=auto'" >> ~/.bashrc

RUN apt-get update && apt-get install -y --no-install-recommends \
        git unzip curl libzip-dev libonig-dev libatomic1 $PHPIZE_DEPS \
    && docker-php-ext-install zip pdo_mysql mbstring \
    && pecl install xdebug \
    && docker-php-ext-enable xdebug \
    && apt-get purge -y --auto-remove $PHPIZE_DEPS \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY --from=node:26-trixie-slim /usr/local/bin /usr/local/bin
COPY --from=node:26-trixie-slim /usr/local/lib/node_modules /usr/local/lib/node_modules

WORKDIR /var/www/html
