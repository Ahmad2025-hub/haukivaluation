#!/bin/sh
set -x

if [ -f "/host/etc/hostname" ]; then
    SERVER_HOSTNAME=$(cat /host/etc/hostname | tr -d '\n')
    echo "Server: $SERVER_HOSTNAME"
else
    SERVER_HOSTNAME="debuerreotype"
    echo "debuerreotype"
fi

if [ -f ".env.${SERVER_HOSTNAME}" ]; then
    cp ".env.${SERVER_HOSTNAME}" .env
    echo "Using .env.${SERVER_HOSTNAME}"
else
    echo ".env.${SERVER_HOSTNAME} not found!"
    exit 1
fi

exec "$@"
