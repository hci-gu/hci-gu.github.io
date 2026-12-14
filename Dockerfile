# Build using the saved public content; no CMS token or service access is needed.
FROM node:22-alpine AS builder
RUN npm install -g pnpm@7.33.7
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
RUN pnpm install --frozen-lockfile
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# Compatible with a non-root user and OpenShift's arbitrary UID.
FROM nginxinc/nginx-unprivileged:stable-alpine AS runner
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
