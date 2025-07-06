# docker-entrypoint.sh
REAL_HOSTNAME=$(hostname -f 2>/dev/null || hostname)
SHORT_HOSTNAME=$(hostname -s 2>/dev/null || hostname)

if [ -f ".env.${REAL_HOSTNAME}" ]; then
    cp ".env.${REAL_HOSTNAME}" .env
elif [ -f ".env.${SHORT_HOSTNAME}" ]; then
    cp ".env.${SHORT_HOSTNAME}" .env
fi

exec "$@"