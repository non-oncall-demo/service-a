# Service A's image for the demo repository (D8 contract sheet C-76, C-77; design 15). The source of
# .github/workflows/service-a-image.yml's build: copy this file to the root of non-oncall-demo/service-a
# (H-5). Built for linux/amd64 and linux/arm64 as one index, whose digest CI submits with the SBOM.
#
# The base is the Alpine Node image L4 checked to carry no OSV advisory once its package managers are
# gone (design/units/L4-test-data.md 결정 11) [추정: as of 2026-12-06; R-2 shows what it carries then].
# So the advisories CI's SBOM brings to Non-OnCall are those of the service's own dependencies.

FROM node:24.23.0-alpine@sha256:c20202e30389495313c0525dea9595a486ff2b09dda6bdf40bf95706e2498a54 AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# Production dependencies only, exactly as the lockfile pins them, with no install script run.
RUN npm ci --omit=dev --ignore-scripts

FROM node:24.23.0-alpine@sha256:c20202e30389495313c0525dea9595a486ff2b09dda6bdf40bf95706e2498a54
# npm, yarn and corepack come with the image and would bring their own bundled advisories (L4).
RUN rm -rf /usr/local/lib/node_modules /opt/yarn-v* \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
    /usr/local/bin/yarn /usr/local/bin/yarnpkg
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
USER node
# Service A is a module without a server. The demo only needs it to load and keep running: an
# instance that exits never becomes ready, and 9 condition 4 would hold every case open.
CMD ["node", "-e", "require('./src/api.js'); process.on('SIGTERM', () => process.exit(0)); setInterval(() => {}, 3600000);"]
