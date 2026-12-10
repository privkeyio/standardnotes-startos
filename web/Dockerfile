# Upstream publishes the web app as an amd64-only image of static files; they run on any arch.
FROM --platform=linux/amd64 standardnotes/web:f4710a5bc9d8e619bb13533f9e9a9e02fba2b811@sha256:0ab741d620c55b5fe80e2d2a51ecc49f387584db0bda6aae1fe2fc4eb656f01c AS web

FROM nginx:1.29.3-alpine

COPY --from=web /usr/share/nginx/html /usr/share/nginx/html

# Point the app at the origin it is served from; the home server has no websocket service.
RUN find /usr/share/nginx/html -name '*.map' -delete && \
    sed -i \
      -e 's|window.defaultSyncServer = "[^"]*"|window.defaultSyncServer = window.location.origin|' \
      -e 's|window.defaultFilesHost = "[^"]*"|window.defaultFilesHost = window.location.origin|' \
      -e 's|window.websocketUrl = "[^"]*"|window.websocketUrl = ""|' \
      /usr/share/nginx/html/index.html && \
    grep -q 'defaultSyncServer = window.location.origin' /usr/share/nginx/html/index.html && \
    grep -q 'websocketUrl = ""' /usr/share/nginx/html/index.html

COPY web/nginx.conf /etc/nginx/conf.d/default.conf
