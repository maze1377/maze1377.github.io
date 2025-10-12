# Multi-stage Dockerfile for Next.js 15 static export build
# Optimized for production deployment with minimal image size

# Stage 1: Dependencies
FROM node:24-alpine AS deps
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci --only=production

# Stage 2: Builder
FROM node:20-alpine AS builder
WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Set environment variables for build
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build the Next.js application with static export
RUN npm run build

# Stage 3: Runner (optional - for local testing)
# This stage can be used to serve the static files locally with a simple server
FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Install a simple static file server
RUN npm install -g serve

# Copy the static export output
COPY --from=builder /app/out ./out

# Expose port 3000
EXPOSE 3000

# Serve the static files
CMD ["serve", "-s", "out", "-l", "3000"]
