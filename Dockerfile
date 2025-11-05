# Use Node.js 18 Alpine as base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install dependencies first (for better caching)
COPY package*.json ./
RUN npm ci --frozen-lockfile

# Copy source code
COPY . .

# Generate Prisma client for Alpine Linux
RUN npx prisma generate

# Build the application
RUN npm run build

# Copy Prisma migrations for runtime
COPY prisma/migrations ./prisma/migrations

# Expose port
EXPOSE 3000

# Set environment variables
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Start the application
CMD ["npm", "start"]