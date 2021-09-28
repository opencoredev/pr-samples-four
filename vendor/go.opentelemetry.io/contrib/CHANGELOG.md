# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.20.0] - 2021-04-23

### Changed

- The `go.opentelemetry.io/contrib/instrumentation/go.mongodb.org/mongo-driver/mongo/otelmongo` instrumentation now accepts a `WithCommandAttributeDisabled`, 
   so the caller can specify whether to opt-out of tracing the mongo command. ([ref])
- Upgrade to v0.20.0 of `go.opentelemetry.io/otel`. ([ref])
- The B3 and Jaeger propagators now store their debug or deferred state in the context.Context instead of the SpanContext. ([ref])

## [0.19.0] - 2021-03-19

### Changed

- Upgrade to v0.19.0 of `go.opentelemetry.io/otel`.

## [0.18.0] - 2021-03-04

### Fixed

- `otelmemcache` no longer sets span status to OK instead of leaving it unset. ([ref])
- Fix goroutine leak in gRPC `StreamClientInterceptor`. ([ref])

### Removed

- Remove service name from `otelmemcache` configuration and span attributes. ([ref])

## [0.17.0] - 2021-02-15

### Added

- Add `ot-tracer` propagator ([ref])

### Changed

- Rename project default branch from `master` to `main`.

### Fixed

- Added failure message for AWS ECS resource detector for better debugging ([ref])
- Goroutine leak in gRPC StreamClientInterceptor while streamer returns an error. ([ref])

## [0.16.0] - 2021-01-13

### Fixed

- Fix module path for AWS ECS resource detector ([ref])

## [0.15.1] - 2020-12-14

### Added

- Add registry link check to `Makefile` and pre-release script. ([ref])
- A new AWS X-Ray ID Generator ([ref])
- Migrate CircleCI jobs to GitHub Actions ([ref])
- Add CodeQL GitHub Action ([ref])
- Add gosec workflow to GitHub Actions ([ref])

### Fixed

- Fixes the body replacement in otelhttp to not to mutate a nil body. ([ref])

## [0.15.0] - 2020-12-11

### Added

- A new Amazon EKS resource detector. ([ref])
- A new `gcp.CloudRun` detector for detecting resource from a Cloud Run instance. ([ref])

## [0.14.0] - 2020-11-20

### Added

- `otelhttp.{Get,Head,Post,PostForm}` convenience wrappers for their `http` counterparts. ([ref])
- The AWS detector now adds the cloud zone, host image ID, host type, and host name to the returned `Resource`. ([ref])
- Add Amazon ECS Resource Detector for AWS X-Ray. ([ref])
- Add propagator for AWS X-Ray ([ref])

### Changed

- Add semantic version to `Tracer` / `Meter` created by instrumentation packages `otelsaram`, `otelrestful`, `otelmongo`, `otelhttp` and `otelhttptrace`. ([ref])
- Update instrumentation guidelines about tracer / meter semantic version. ([ref])
- Replace internal tracer and meter helpers by helpers from `go.opentelemetry.io/otel`. ([ref])
- gRPC instrumentation sets span attribute `rpc.grpc.status_code`. ([ref])

## Fixed

- `/detectors/aws` no longer fails if instance metadata is not available (e.g. not running in AWS) ([ref])
- The AWS detector now returns a partial resource and an appropriate error if it encounters an error part way through determining a `Resource` identity. ([ref])
- The `host` instrumentation unit test has been updated to not depend on the system it runs on. ([ref])

## [0.13.0] - 2020-10-09

## Added

- A Jaeger propagator. ([ref])

## Changed

- The `go.opentelemetry.io/contrib/instrumentation/google.golang.org/grpc/otelgrpc` package instrumentation no longer accepts a `Tracer` as an argument to the interceptor function.
   Instead, a new `WithTracerProvider` option is added to configure the `TracerProvider` used when creating the `Tracer` for the instrumentation. ([ref])
- The `go.opentelemetry.io/contrib/instrumentation/gopkg.in/macaron.v1/otelmacaron` instrumentation now accepts a `TracerProvider` rather than a `Tracer`. ([ref])
- Remove `go.opentelemetry.io/otel/sdk` dependency from instrumentation. ([ref])
- Use `httpsnoop` in `go.opentelemetry.io/contrib/instrumentation/github.com/gorilla/mux/otelmux` to ensure `http.ResponseWriter` additional interfaces are preserved. ([ref])

### Fixed

- The `go.opentelemetry.io/contrib/instrumentation/github.com/labstack/echo/otelecho.Middleware` no longer sends duplicate errors to the global `ErrorHandler`. ([ref], [ref])
- The import comment in `go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp` is now correctly quoted. ([ref])
- The B3 propagator sets the sample bitmask when the sampling decision is `debug`. ([ref])

## [0.12.0] - 2020-09-25

### Changed

- Replace `WithTracer` with `WithTracerProvider` in the `go.opentelemetry.io/contrib/instrumentation/gopkg.in/macaron.v1/otelmacaron` instrumentation. ([ref])

### Added

- Benchmark tests for the gRPC instrumentation. ([ref])
- Integration testing for the gRPC instrumentation. ([ref])
- Allow custom labels to be added to net/http metrics. ([ref])
- Added B3 propagator, moving it out of open.telemetry.io/otel repo. ([ref])

### Changed

- Unify instrumentation about provider options for `go.mongodb.org/mongo-driver`, `gin-gonic/gin`, `gorilla/mux`,
  `labstack/echo`, `emicklei/go-restful`, `bradfitz/gomemcache`, `Shopify/sarama`, `net/http` and `beego`. ([ref])
- Update instrumentation guidelines about uniform provider options. Also, update style guide. ([ref])
- Make config struct of instrumentation unexported. ([ref])
- Instrumentations have been updated to adhere to the [configuration style guide's](https://github.com/open-telemetry/opentelemetry-go/blob/master/CONTRIBUTING.md#config)
   updated recommendation to use `newConfig()` instead of `configure()`. ([ref])
- A new instrumentation naming scheme is implemented to avoid package name conflicts for instrumented packages while still remaining discoverable. ([ref])
  - `google.golang.org/grpc` -> `google.golang.org/grpc/otelgrpc`
  - `go.mongodb.org/mongo-driver` -> `go.mongodb.org/mongo-driver/mongo/otelmongo`
  - `net/http` -> `net/http/otelhttp`
  - `net/http/httptrace` -> `net/http/httptrace/otelhttptrace`
  - `github.com/labstack/echo` -> `github.com/labstack/echo/otelecho`
  - `github.com/bradfitz/gomemcache` -> `github.com/bradfitz/gomemcache/memcache/otelmemcache`
  - `github.com/gin-gonic/gin` -> `github.com/gin-gonic/gin/otelgin`
  - `github.com/gocql/gocql` -> `github.com/gocql/gocql/otelgocql`
  - `github.com/emicklei/go-restful` -> `github.com/emicklei/go-restful/otelrestful`
  - `github.com/Shopify/sarama` -> `github.com/Shopify/sarama/otelsarama`
  - `github.com/gorilla/mux` -> `github.com/gorilla/mux/otelmux`
  - `github.com/astaxie/beego` -> `github.com/astaxie/beego/otelbeego`
  - `gopkg.in/macaron.v1` -> `gopkg.in/macaron.v1/otelmacaron`
- Rename `OTelBeegoHandler` to `Handler` in the `go.opentelemetry.io/contrib/instrumentation/github.com/astaxie/beego/otelbeego` package. ([ref])

## [0.11.0] - 2020-08-25

### Added

- Top-level `Version()` and `SemVersion()` functions defining the current version of the contrib package. ([ref])
- Instrumentation for the `github.com/astaxie/beego` package. ([ref])
- Instrumentation for the `github.com/bradfitz/gomemcache` package. ([ref])
- Host metrics instrumentation. ([ref])
- Cortex histogram and distribution support. ([ref])
- Cortex example project. ([ref])
- Cortex HTTP authentication. ([ref])

### Changed

- Remove service name as a parameter of Sarama instrumentation. ([ref])
- Replace `WithTracer` with `WithTracerProvider` in Sarama instrumentation. ([ref])
- Switch to use common top-level module `SemVersion()` when creating versioned tracer in `bradfitz/gomemcache`. ([ref])
- Use `IntegrationShouldRun` in `gomemcache_test`. ([ref])
- Use Go 1.15 for CI builds. ([ref])
- Improved configuration for `runtime` instrumentation. ([ref])

### Fixed

- Update dependabot configuration to include newly added `bradfitz/gomemcache` package. ([ref])
- Correct `runtime` instrumentation name. ([ref])

## [0.10.1] - 2020-08-13

### Added

- The `go.opentelemetry.io/contrib/instrumentation/google.golang.org/grpc` module has been added to replace the instrumentation that had previoiusly existed in the `go.opentelemetry.io/otel/instrumentation/grpctrace` package. ([ref])
- Instrumentation for the stdlib `net/http` and `net/http/httptrace` packages. ([ref])
- Initial Cortex exporter. ([ref], [ref], [ref], [ref], [ref])

### Fixed

- Bump google.golang.org/grpc from 1.30.0 to 1.31.0. ([ref])
- Bump go.mongodb.org/mongo-driver from 1.3.5 to 1.4.0 in /instrumentation/go.mongodb.org/mongo-driver. ([ref])
- Bump google.golang.org/grpc in /instrumentation/github.com/gin-gonic/gin. ([ref])
- Bump google.golang.org/grpc in /instrumentation/github.com/labstack/echo. ([ref])
- Bump google.golang.org/grpc from 1.30.0 to 1.31.0 in /instrumentation/github.com/Shopify/sarama. ([ref])
- Bump cloud.google.com/go from 0.61.0 to 0.63.0 in /detectors/gcp. ([ref], [ref])
- Bump github.com/aws/aws-sdk-go from 1.33.15 to 1.34.1 in /detectors/aws. ([ref], [ref], [ref], [ref], [ref], [ref])
- Bump github.com/golangci/golangci-lint from 1.29.0 to 1.30.0 in /tools. ([ref])
- Setup CI to run tests that require external resources (Cassandra and MongoDB). ([ref])
- Bump github.com/Shopify/sarama from 1.26.4 to 1.27.0 in /instrumentation/github.com/Shopify/sarama. ([ref])

## [0.10.0] - 2020-07-31

This release upgrades its [go.opentelemetry.io/otel]([ref]) dependency to v0.10.0 and includes new instrumentation for popular Kafka and Cassandra clients.

### Added

- A detector that generate resources from GCE instance. ([ref])
- A detector that generate resources from AWS instances. ([ref])
- Instrumentation for the Kafka client github.com/Shopify/sarama. ([ref], [ref])
- Links and status message for mock span in the internal testing library. ([ref])
- Instrumentation for the Cassandra client github.com/gocql/gocql. ([ref])
- A detector that generate resources from GKE clusters. ([ref])

### Fixed

- Bump github.com/aws/aws-sdk-go from 1.33.8 to 1.33.15 in /detectors/aws. ([ref], [ref], [ref], [ref])
- Bump github.com/golangci/golangci-lint from 1.28.3 to 1.29.0 in /tools. ([ref])

## [0.9.0] - 2020-07-20

This release upgrades its [go.opentelemetry.io/otel]([ref]) dependency to v0.9.0.

### Fixed

- Bump github.com/emicklei/go-restful/v3 from 3.0.0 to 3.2.0 in /instrumentation/github.com/emicklei/go-restful. ([ref])
- Update dependabot configuration to correctly check all included packages. ([ref])
- Update `RELEASING.md` with correct `tag.sh` command. ([ref])

## [0.8.0] - 2020-07-10

This release upgrades its [go.opentelemetry.io/otel]([ref]) dependency to v0.8.0, includes minor fixes, and new instrumentation.

### Added

- Create this `CHANGELOG.md`. ([ref])
- Add `emicklei/go-restful/v3` trace instrumentation. ([ref])

### Changed

- Update `CONTRIBUTING.md` to ask for updates to `CHANGELOG.md` with each pull request. ([ref])
- Move all `github.com` package instrumentation under a `github.com` directory. ([ref])

### Fixed

- Update README to include information about external instrumentation.
   To start, this includes native instrumentation found in the `go-redis/redis` package. ([ref])
- Bump github.com/golangci/golangci-lint from 1.27.0 to 1.28.2 in /tools. ([ref], [ref], [ref])
- Bump go.mongodb.org/mongo-driver from 1.3.4 to 1.3.5 in /instrumentation/go.mongodb.org/mongo-driver. ([ref])

## [0.7.0] - 2020-06-29

This release upgrades its [go.opentelemetry.io/otel]([ref]) dependency to v0.7.0.

### Added

- Create `RELEASING.md` instructions. ([ref])
- Apply transitive dependabot go.mod updates as part of a new automatic Github workflow. ([ref])
- New dependabot integration to automate package upgrades. ([ref])
- Add automatic tag generation script for release. ([ref])

### Changed

- Upgrade Datadog metrics exporter to include Resource tags. ([ref])
- Added output validation to Datadog example. ([ref])
- Move Macaron package to match layout guidelines. ([ref])
- Update top-level README and instrumentation README. ([ref])
- Bump google.golang.org/grpc from 1.29.1 to 1.30.0. ([ref])
- Bump github.com/golangci/golangci-lint from 1.21.0 to 1.27.0 in /tools. ([ref])
- Bump go.mongodb.org/mongo-driver from 1.3.2 to 1.3.4 in /instrumentation/go.mongodb.org/mongo-driver. ([ref])
- Bump github.com/stretchr/testify from 1.5.1 to 1.6.1. ([ref])
- Bump gopkg.in/macaron.v1 from 1.3.5 to 1.3.9 in /instrumentation/macaron. ([ref])
- Bump github.com/gin-gonic/gin from 1.6.2 to 1.6.3 in /instrumentation/gin-gonic/gin. ([ref])
- Bump github.com/DataDog/datadog-go from 3.5.0+incompatible to 3.7.2+incompatible in /exporters/metric/datadog. ([ref])
- Replaced `internal/trace/http.go` helpers with `api/standard` helpers from otel-go repo. ([ref])

## [0.6.1] - 2020-06-08

First official tagged release of `contrib` repository.

### Added

- `labstack/echo` trace instrumentation ([ref])
- `mongodb` trace instrumentation ([ref])
- Go Runtime metrics ([ref])
- `gorilla/mux` trace instrumentation ([ref])
- `gin-gonic` trace instrumentation ([ref])
- `macaron` trace instrumentation ([ref])
- `dogstatsd` metrics exporter ([ref])
- `datadog` metrics exporter ([ref])
- Tags to all modules in repository
- Repository folder structure and automated build ([ref])

### Changes

- Prefix support for dogstatsd ([ref])
- Update Go Runtime package to use batch observer ([ref])

[Unreleased]: [ref]
[0.20.0]: [ref]
[0.19.0]: [ref]
[0.18.0]: [ref]
[0.17.0]: [ref]
[0.16.0]: [ref]
[0.15.1]: [ref]
[0.15.0]: [ref]
[0.14.0]: [ref]
[0.13.0]: [ref]
[0.12.0]: [ref]
[0.11.0]: [ref]
[0.10.1]: [ref]
[0.10.0]: [ref]
[0.9.0]: [ref]
[0.8.0]: [ref]
[0.7.0]: [ref]
[0.6.1]: [ref]
