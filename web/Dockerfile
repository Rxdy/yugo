# Contexte de build : la racine du dépôt (docker build -f web/Dockerfile .)
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY api/package.json api/
COPY web/package.json web/
RUN npm ci -w @yugo/web
COPY web web
RUN npm run build -w @yugo/web

FROM nginxinc/nginx-unprivileged:1.29-alpine
# Le modèle est complété au démarrage avec YUGO_COMMIT (route de santé de bam).
COPY web/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/web/dist /usr/share/nginx/html
ENV YUGO_COMMIT=inconnu
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
