FROM node:25-alpine AS builder

WORKDIR /build

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM caddy:2.11-alpine

RUN rm -rf /usr/share/caddy/*

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /build/dist /srv