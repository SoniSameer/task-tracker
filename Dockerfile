# Stage 1: install packages
FROM node:26-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Stage 2: build the app
FROM deps AS builder
COPY . .
RUN npm run build

# Stage for browser tests
FROM deps AS e2e
RUN npx playwright install --with-deps chromium
COPY . .

# Stage 3: keep only what's needed to run
FROM node:26-slim AS runner
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]