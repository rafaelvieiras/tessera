# Everything a contributor needs, in one place.
# `make` with no target builds the binary with the editor it already has.

BINARY  := tessera
PKG     := ./cmd/tessera
VERSION ?= $(shell git describe --tags --always --dirty 2>/dev/null || echo dev)
LDFLAGS := -s -w -X main.version=$(VERSION)

.PHONY: all build web test lint run fmt clean check

all: build

build:
	CGO_ENABLED=0 go build -trimpath -ldflags "$(LDFLAGS)" -o $(BINARY) $(PKG)

web:
	cd web && npm ci --no-fund --no-audit && npm run build

test:
	go test ./...

lint:
	go vet ./...

fmt:
	gofmt -l -w .

run: build
	./$(BINARY)

# What CI runs: formatting, vet, tests, and a check that the committed editor
# bundle matches a fresh build.
check:
	@test -z "$$(gofmt -l . | grep -v '^web/')" || (echo "gofmt needed:"; gofmt -l . | grep -v '^web/'; exit 1)
	go vet ./...
	go test ./...
	$(MAKE) web
	@git diff --exit-code --stat internal/assets/dist || \
		(echo "internal/assets/dist is out of date: run 'make web' and commit"; exit 1)

clean:
	rm -f $(BINARY)
