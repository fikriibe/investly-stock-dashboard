FROM node:21.4.0-alpine3.18

WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --chown=nextjs:nodejs ./.next/standalone /app/
COPY --chown=nextjs:nodejs ./.next/static /app/.next/static
COPY --chown=nextjs:nodejs ./public /app/public

USER nextjs

CMD ["node", "server.js"]