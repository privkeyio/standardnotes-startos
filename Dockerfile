FROM node:22.23.5-alpine@sha256:4e5e4d771c83a7427bf92fa7706b43a3bb0e0374ff2583319a4af2e46e05e694

RUN apk add --no-cache g++ make python3 openssl bash

WORKDIR /opt/server

COPY server/ ./

# Keep native dependency installation and the server on the same Node runtime.
RUN corepack enable && \
    yarn install --immutable && \
    CI=true yarn build

# The home server keeps its data at ${__dirname}/../data of dist/bin/server.js.
RUN rm -rf packages/home-server/dist/data && ln -s /data packages/home-server/dist/data

COPY activate-premium.js packages/home-server/
