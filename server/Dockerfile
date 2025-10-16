FROM node:18-alpine AS base

WORKDIR /usr/src/app

COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./

RUN npm install --omit=dev --ignore-scripts || \
    (npm install --include=dev --ignore-scripts && npm prune --omit=dev)

COPY tsconfig.json tsconfig.build.json* ./
COPY src ./src

RUN npm run build

FROM node:18-alpine AS production

WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY --from=base /usr/src/app/package*.json ./
COPY --from=base /usr/src/app/node_modules ./node_modules
COPY --from=base /usr/src/app/dist ./dist
COPY .env.example ./

EXPOSE 3000
CMD ["node", "dist/index.js"]
