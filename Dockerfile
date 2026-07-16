# Use official Bun image
FROM oven/bun:1.2.4-alpine AS base
WORKDIR /usr/src/app

# Copy package configurations and lockfile
COPY package.json bun.lock tsconfig.json turbo.json ./
COPY server/package.json ./server/
COPY client/package.json ./client/
COPY shared/package.json ./shared/

# Install dependencies (ignore postinstall scripts until code is copied)
RUN bun install --frozen-lockfile --ignore-scripts

# Copy all source files
COPY shared/ ./shared/
COPY server/ ./server/
COPY client/ ./client/

# Build full-stack app for single-origin
RUN bun run build:single

# Set environment
ENV NODE_ENV=production
EXPOSE 3000

# Start Hono server
CMD ["bun", "run", "start:single"]
