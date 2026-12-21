FROM node:22-slim

RUN apt-get update && apt-get install -y --no-install-recommends g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev --no-audit --no-fund

COPY . .

RUN mkdir -p /app/temp && chown -R node:node /app/temp

USER node

EXPOSE 5000

CMD ["node", "index.js"]
