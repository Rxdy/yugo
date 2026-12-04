# Contexte de build : la racine du dépôt (docker build -f api/Dockerfile .)
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY api/package.json api/
COPY web/package.json web/
RUN npm ci -w @yugo/api
COPY api api
RUN npm run build -w @yugo/api

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY api/package.json api/
COPY web/package.json web/
RUN npm ci -w @yugo/api --omit=dev

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app/api
COPY --from=deps /app/node_modules /app/node_modules
COPY --from=build /app/api/dist dist
COPY --from=build /app/api/drizzle drizzle
COPY api/package.json .
# Le volume nommé hérite de ce dossier : sans lui il serait créé par root et l'écriture échouerait.
RUN mkdir -p /data/principal && chown node:node /data/principal
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=20s \
  CMD node -e "fetch('http://127.0.0.1:3000/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", "dist/main.js"]
