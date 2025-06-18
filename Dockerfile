# Install dependencies
FROM node:22-slim AS deps
WORKDIR /app
# Only copy package manifests to leverage Docker cache
COPY package.json package-lock.json ./
RUN npm ci

# Build the Next.js app
FROM deps AS builder
WORKDIR /app
COPY . .
RUN npm run build

# Production image
FROM node:22-slim AS runner
WORKDIR /app

# Only copy production dependencies
COPY --from=deps /app/node_modules ./node_modules
# Copy build output and necessary files
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/package.json ./package.json

# Expose the port and define startup
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "run", "start"]
