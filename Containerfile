FROM golang:1.27.4-alpine AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/praxis-secret .

FROM alpine:3.22
RUN apk add --no-cache ca-certificates \
    && addgroup -S praxis \
    && adduser -S -G praxis praxis
WORKDIR /app
COPY --from=build /out/praxis-secret /usr/local/bin/praxis-secret
RUN mkdir -p /app/data /app/config /var/lib/praxis-secret \
    && chown -R praxis:praxis /app /var/lib/praxis-secret
USER praxis
EXPOSE 31942
ENTRYPOINT ["/usr/local/bin/praxis-secret"]
