FROM oven/bun:latest

WORKDIR /app

# Copy package manifest and lockfile first for layer caching
COPY package.json bun.lock ./

# Install only production dependencies
RUN bun install --production

# Copy application source
COPY . .

ENV NODE_ENV=production

# Expose app port
EXPOSE 3001

# Run the app with Bun directly. If you prefer a npm-like start script,
# change this to: CMD ["bun", "run", "start"]

CMD ["sh","./start.sh"]