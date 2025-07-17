FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci --silent

ENV PUBLIC_BASE_PATH=/evaluation

COPY . .

RUN npx svelte-kit sync

RUN npm run build

FROM node:20-alpine AS production

WORKDIR /app

RUN apk add --no-cache curl

RUN addgroup -g 1001 -S nodejs
RUN adduser -S sveltekit -u 1001

COPY --from=builder --chown=sveltekit:nodejs /app/build ./build
COPY --from=builder --chown=sveltekit:nodejs /app/package*.json ./

RUN npm ci --silent

COPY --chown=sveltekit:nodejs .env.* ./
COPY --chown=sveltekit:nodejs docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh

RUN chown -R sveltekit:nodejs /app

USER sveltekit

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl --silent --fail http://localhost:3000/evaluation || exit 1

ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["node", "--env-file=.env", "build"]
