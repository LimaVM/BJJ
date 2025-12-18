# Build Next.js app
FROM node:22-bookworm-slim AS builder

ENV NODE_ENV=production

WORKDIR /app

# Install dependencies with npm
COPY package.json package-lock.json ./
RUN npm ci

# Build application
COPY . .
RUN npm run build

# Production image using Next.js standalone output
FROM node:22-bookworm-slim AS runner

ENV NODE_ENV=production
ENV PORT=3000

WORKDIR /app

# Copy the standalone build output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Expose port for the application server
EXPOSE 3000

CMD ["node", "server.js"]
