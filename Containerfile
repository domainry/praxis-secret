FROM golang:1.27.5-alpine AS build
WORKDIR /src
COPY backend/go.mod backend/go.sum ./
RUN go mod download
COPY backend/cmd ./cmd
COPY backend/internal ./internal
RUN mkdir -p /out /rootfs/app/data /rootfs/app/config /rootfs/var/lib/praxis-secret \
    && chown -R 10001:10001 /rootfs/app /rootfs/var/lib/praxis-secret \
    && CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/praxis-secret ./cmd/runtime

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build --chown=10001:10001 /rootfs/app /app
COPY --from=build /rootfs/var/lib /var/lib
WORKDIR /app
COPY --from=build /out/praxis-secret /usr/local/bin/praxis-secret
ENV DATABASE_DRIVER=postgres
USER 10001:10001
EXPOSE 31942
ENTRYPOINT ["/usr/local/bin/praxis-secret"]
HEALTHCHECK --interval=10s --timeout=2s --retries=6 CMD ["/usr/local/bin/praxis-secret", "--healthcheck", "http://127.0.0.1:31942/ready"]
