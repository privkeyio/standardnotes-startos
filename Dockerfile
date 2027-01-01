FROM node:22.24.0-alpine@sha256:83d923b3c7447fd998cbada9d918d67f64efc7375a104f4ce681f0e8cd496400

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
