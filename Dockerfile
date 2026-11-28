# Build the editor, then the binary, then throw the toolchains away.
#
# The final stage is scratch: the binary is static (CGO_ENABLED=0) and every
# asset is embedded, so the image carries nothing else. That is how the container
# ends up ~14 MB and the process at ~12 MB of RSS.

FROM node:22-alpine AS editor
WORKDIR /src/web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-fund --no-audit
COPY web/ ./
RUN npm run build

FROM golang:1.24-alpine AS build
WORKDIR /src
ENV CGO_ENABLED=0
COPY go.mod ./
RUN go mod download
COPY cmd ./cmd
COPY internal ./internal
# A fresh bundle replaces the committed one, so the image never ships a stale
# editor even if the checkout forgot to rebuild it.
COPY --from=editor /src/internal/assets/dist/ ./internal/assets/dist/
ARG VERSION=dev
RUN go build -trimpath -ldflags "-s -w -X main.version=${VERSION}" -o /out/tessera ./cmd/tessera

FROM scratch
COPY --from=build /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/ca-certificates.crt
COPY --from=build /out/tessera /tessera

# Nobody needs root to serve a JSON file.
USER 65532:65532
WORKDIR /data

ENV TESSERA_ADDR=:8484 \
    TESSERA_CONFIG=/data/config.json

EXPOSE 8484

# The image has no shell and no curl, so a Docker healthcheck cannot live here.
# Point an orchestrator at GET /healthz instead.
ENTRYPOINT ["/tessera"]
