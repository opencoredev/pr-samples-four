# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security

## [0.20.0] - 2021-04-23

### Added

- The OTLP exporter now has two new convenience functions, `NewExportPipeline` and `InstallNewPipeline`, setup and install the exporter in tracing and metrics pipelines. ([ref])
- Adds semantic conventions for exceptions. ([ref])
- Added Jaeger Environment variables: `OTEL_EXPORTER_JAEGER_AGENT_HOST`, `OTEL_EXPORTER_JAEGER_AGENT_PORT`
  These environment variables can be used to override Jaeger agent hostname and port ([ref])
- Option `ExportTimeout` was added to batch span processor. ([ref])
- `trace.TraceFlags` is now a defined type over `byte` and `WithSampled(bool) TraceFlags` and `IsSampled() bool` methods have been added to it. ([ref])
- The `Event` and `Link` struct types from the `go.opentelemetry.io/otel` package now include a `DroppedAttributeCount` field to record the number of attributes that were not recorded due to configured limits being reached. ([ref])
- The Jaeger exporter now reports dropped attributes for a Span event in the exported log. ([ref])
- Adds test to check BatchSpanProcessor ignores `OnEnd` and `ForceFlush` post `Shutdown`. ([ref])
- Extract resource attributes from the `OTEL_RESOURCE_ATTRIBUTES` environment variable and merge them with the `resource.Default` resource as well as resources provided to the `TracerProvider` and metric `Controller`. ([ref])
- Added `WithOSType` resource configuration option to set OS (Operating System) type resource attribute (`os.type`). ([ref])
- Added `WithProcess*` resource configuration options to set Process resource attributes. ([ref])
  - `process.pid`
  - `process.executable.name`
  - `process.executable.path`
  - `process.command_args`
  - `process.owner`
  - `process.runtime.name`
  - `process.runtime.version`
  - `process.runtime.description`
- Adds `k8s.node.name` and `k8s.node.uid` attribute keys to the `semconv` package. ([ref])
- Added support for configuring OTLP/HTTP and OTLP/gRPC Endpoints, TLS Certificates, Headers, Compression and Timeout via Environment Variables. ([ref], [ref] and [ref])
  - `OTEL_EXPORTER_OTLP_ENDPOINT`
  - `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT`
  - `OTEL_EXPORTER_OTLP_METRICS_ENDPOINT`
  - `OTEL_EXPORTER_OTLP_HEADERS`
  - `OTEL_EXPORTER_OTLP_TRACES_HEADERS`
  - `OTEL_EXPORTER_OTLP_METRICS_HEADERS`
  - `OTEL_EXPORTER_OTLP_COMPRESSION`
  - `OTEL_EXPORTER_OTLP_TRACES_COMPRESSION`
  - `OTEL_EXPORTER_OTLP_METRICS_COMPRESSION`
  - `OTEL_EXPORTER_OTLP_TIMEOUT`
  - `OTEL_EXPORTER_OTLP_TRACES_TIMEOUT`
  - `OTEL_EXPORTER_OTLP_METRICS_TIMEOUT`
  - `OTEL_EXPORTER_OTLP_CERTIFICATE`
  - `OTEL_EXPORTER_OTLP_TRACES_CERTIFICATE`
  - `OTEL_EXPORTER_OTLP_METRICS_CERTIFICATE`
- Adds `otlpgrpc.WithTimeout` option for configuring timeout to the otlp/gRPC exporter. ([ref])

### Fixed

- The `Span.IsRecording` implementation from `go.opentelemetry.io/otel/sdk/trace` always returns false when not being sampled. ([ref])
- The Jaeger exporter now correctly sets tags for the Span status code and message.
  This means it uses the correct tag keys (`"otel.status_code"`, `"otel.status_description"`) and does not set the status message as a tag unless it is set on the span. ([ref])
- The Jaeger exporter now correctly records Span event's names using the `"event"` key for a tag.
  Additionally, this tag is overridden, as specified in the OTel specification, if the event contains an attribute with that key. ([ref])
- Zipkin Exporter: Ensure mapping between OTel and Zipkin span data complies with the specification. ([ref])
- Fixed typo for default service name in Jaeger Exporter. ([ref])
- Fix flaky OTLP for the reconnnection of the client connection. ([ref], [ref])

### Changed

- Span `RecordError` now records an `exception` event to comply with the semantic convention specification. ([ref])
- Jaeger exporter was updated to use thrift v0.14.1. ([ref])
- Migrate from using internally built and maintained version of the OTLP to the one hosted at `go.opentelemetry.io/proto/otlp`. ([ref])
- Migrate from using `github.com/gogo/protobuf` to `google.golang.org/protobuf` to match `go.opentelemetry.io/proto/otlp`. ([ref])
- The storage of a local or remote Span in a `context.Context` using its SpanContext is unified to store just the current Span.
  The Span's SpanContext can now self-identify as being remote or not.
  This means that `"go.opentelemetry.io/otel/trace".ContextWithRemoteSpanContext` will now overwrite any existing current Span, not just existing remote Spans, and make it the current Span in a `context.Context`. ([ref])
- Improve OTLP/gRPC exporter connection errors. ([ref])
- Information about a parent span context in a `"go.opentelemetry.io/otel/export/trace".SpanSnapshot` is unified in a new `Parent` field.
  The existing `ParentSpanID` and `HasRemoteParent` fields are removed in favor of this. ([ref])
- The `ParentContext` field of the `"go.opentelemetry.io/otel/sdk/trace".SamplingParameters` is updated to hold a `context.Context` containing the parent span.
  This changes it to make `SamplingParameters` conform with the OpenTelemetry specification. ([ref])
- Updated Jaeger Environment Variables: `JAEGER_ENDPOINT`, `JAEGER_USER`, `JAEGER_PASSWORD`
  to `OTEL_EXPORTER_JAEGER_ENDPOINT`, `OTEL_EXPORTER_JAEGER_USER`, `OTEL_EXPORTER_JAEGER_PASSWORD` 
  in compliance with OTel spec ([ref])
- Modify `BatchSpanProcessor.ForceFlush` to abort after timeout/cancellation. ([ref])
- The `DroppedAttributeCount` field of the `Span` in the `go.opentelemetry.io/otel` package now only represents the number of attributes dropped for the span itself.
  It no longer is a conglomerate of itself, events, and link attributes that have been dropped. ([ref])
- Make `ExportSpans` in Jaeger Exporter honor context deadline. ([ref])
- Modify Zipkin Exporter default service name, use default resouce's serviceName instead of empty. ([ref])
- The `go.opentelemetry.io/otel/sdk/export/trace` package is merged into the `go.opentelemetry.io/otel/sdk/trace` package. ([ref])
- The prometheus.InstallNewPipeline example is moved from comment to example test ([ref])
- The convenience functions for the stdout exporter have been updated to return the `TracerProvider` implementation and enable the shutdown of the exporter. ([ref])
- Replace the flush function returned from the Jaeger exporter's convenience creation functions (`InstallNewPipeline` and `NewExportPipeline`) with the `TracerProvider` implementation they create.
  This enables the caller to shutdown and flush using the related `TracerProvider` methods. ([ref])
- Updated the Jaeger exporter to have a default enpoint, `http://localhost:14250`, for the collector. ([ref])
- Changed the function `WithCollectorEndpoint` in the Jaeger exporter to no longer accept an endpoint as an argument.
  The endpoint can be passed with the `CollectorEndpointOption` using the `WithEndpoint` function or by setting the `OTEL_EXPORTER_JAEGER_ENDPOINT` environment variable value appropriately. ([ref])
- The Jaeger exporter no longer batches exported spans itself, instead it relies on the SDK's `BatchSpanProcessor` for this functionality. ([ref])
- The Jaeger exporter creation functions (`NewRawExporter`, `NewExportPipeline`, and `InstallNewPipeline`) no longer accept the removed `Option` type as a variadic argument. ([ref])

### Removed

- Removed Jaeger Environment variables: `JAEGER_SERVICE_NAME`, `JAEGER_DISABLED`, `JAEGER_TAGS`
  These environment variables will no longer be used to override values of the Jaeger exporter ([ref])
- No longer set the links for a `Span` in `go.opentelemetry.io/otel/sdk/trace` that is configured to be a new root.
  This is unspecified behavior that the OpenTelemetry community plans to standardize in the future.
  To prevent backwards incompatible changes when it is specified, these links are removed. ([ref])
- Setting error status while recording error with Span from oteltest package. ([ref])
- The concept of a remote and local Span stored in a context is unified to just the current Span.
  Because of this `"go.opentelemetry.io/otel/trace".RemoteSpanContextFromContext` is removed as it is no longer needed.
  Instead, `"go.opentelemetry.io/otel/trace".SpanContextFromContex` can be used to return the current Span.
  If needed, that Span's `SpanContext.IsRemote()` can then be used to determine if it is remote or not. ([ref])
- The `HasRemoteParent` field of the `"go.opentelemetry.io/otel/sdk/trace".SamplingParameters` is removed.
  This field is redundant to the information returned from the `Remote` method of the `SpanContext` held in the `ParentContext` field. ([ref])
- The `trace.FlagsDebug` and `trace.FlagsDeferred` constants have been removed and will be localized to the B3 propagator. ([ref])
- Remove `Process` configuration, `WithProcessFromEnv` and `ProcessFromEnv`, and type from the Jaeger exporter package.
  The information that could be configured in the `Process` struct should be configured in a `Resource` instead. ([ref], [ref])
- Remove the `WithDisabled` option from the Jaeger exporter.
  To disable the exporter unregister it from the `TracerProvider` or use a no-operation `TracerProvider`. ([ref])
- Removed the functions `CollectorEndpointFromEnv` and `WithCollectorEndpointOptionFromEnv` from the Jaeger exporter.
  These functions for retrieving specific environment variable values are redundant of other internal functions and
  are not intended for end user use. ([ref])
- Removed the Jaeger exporter `WithSDKOptions` `Option`.
  This option was used to set SDK options for the exporter creation convenience functions.
  These functions are provided as a way to easily setup or install the exporter with what are deemed reasonable SDK settings for common use cases.
  If the SDK needs to be configured differently, the `NewRawExporter` function and direct setup of the SDK with the desired settings should be used. ([ref])
- The `WithBufferMaxCount` and `WithBatchMaxCount` `Option`s from the Jaeger exporter are removed.
  The exporter no longer batches exports, instead relying on the SDK's `BatchSpanProcessor` for this functionality. ([ref])
- The Jaeger exporter `Option` type is removed.
  The type is no longer used by the exporter to configure anything.
  All of the previous configuration these options provided were duplicates of SDK configuration.
  They have all been removed in favor of using the SDK configuration and focuses the exporter configuration to be only about the endpoints it will send telemetry to. ([ref])

## [0.19.0] - 2021-03-18

### Added

- Added `Marshaler` config option to `otlphttp` to enable otlp over json or protobufs. ([ref])
- A `ForceFlush` method to the `"go.opentelemetry.io/otel/sdk/trace".TracerProvider` to flush all registered `SpanProcessor`s. ([ref])
- Added `WithSampler` and `WithSpanLimits` to tracer provider. ([ref], [ref])
- `"go.opentelemetry.io/otel/trace".SpanContext` now has a `remote` property, and `IsRemote()` predicate, that is true when the `SpanContext` has been extracted from remote context data. ([ref])
- A `Valid` method to the `"go.opentelemetry.io/otel/attribute".KeyValue` type. ([ref])

### Changed

- `trace.SpanContext` is now immutable and has no exported fields. ([ref])
  - `trace.NewSpanContext()` can be used in conjunction with the `trace.SpanContextConfig` struct to initialize a new `SpanContext` where all values are known.
- Update the `ForceFlush` method signature to the `"go.opentelemetry.io/otel/sdk/trace".SpanProcessor` to accept a `context.Context` and return an error. ([ref])
- Update the `Shutdown` method to the `"go.opentelemetry.io/otel/sdk/trace".TracerProvider` return an error on shutdown failure. ([ref])
- The SimpleSpanProcessor will now shut down the enclosed `SpanExporter` and gracefully ignore subsequent calls to `OnEnd` after `Shutdown` is called. ([ref])
- `"go.opentelemetry.io/sdk/metric/controller.basic".WithPusher` is replaced with `WithExporter` to provide consistent naming across project. ([ref])
- Added non-empty string check for trace `Attribute` keys. ([ref])
- Add `description` to SpanStatus only when `StatusCode` is set to error. ([ref])
- Jaeger exporter falls back to `resource.Default`'s `service.name` if the exported Span does not have one. ([ref])
- Jaeger exporter populates Jaeger's Span Process from Resource. ([ref])
- Renamed the `LabelSet` method of `"go.opentelemetry.io/otel/sdk/resource".Resource` to `Set`. ([ref])
- Changed `WithSDK` to `WithSDKOptions` to accept variadic arguments of `TracerProviderOption` type in `go.opentelemetry.io/otel/exporters/trace/jaeger` package. ([ref])
- Changed `WithSDK` to `WithSDKOptions` to accept variadic arguments of `TracerProviderOption` type in `go.opentelemetry.io/otel/exporters/trace/zipkin` package. ([ref])

### Removed

- Removed `serviceName` parameter from Zipkin exporter and uses resource instead. ([ref])
- Removed `WithConfig` from tracer provider to avoid overriding configuration. ([ref])
- Removed the exported `SimpleSpanProcessor` and `BatchSpanProcessor` structs.
   These are now returned as a SpanProcessor interface from their respective constructors. ([ref])
- Removed `WithRecord()` from `trace.SpanOption` when creating a span. ([ref])
- Removed setting status to `Error` while recording an error as a span event in `RecordError`. ([ref])
- Removed `jaeger.WithProcess` configuration option. ([ref])
- Removed `ApplyConfig` method from `"go.opentelemetry.io/otel/sdk/trace".TracerProvider` and the now unneeded `Config` struct. ([ref])

### Fixed

- Jaeger Exporter: Ensure mapping between OTEL and Jaeger span data complies with the specification. ([ref])
- `SamplingResult.TraceState` is correctly propagated to a newly created span's `SpanContext`. ([ref])
- The `otel-collector` example now correctly flushes metric events prior to shutting down the exporter. ([ref])
- Do not set span status message in `SpanStatusFromHTTPStatusCode` if it can be inferred from `http.status_code`. ([ref])
- Synchronization issues in global trace delegate implementation. ([ref])
- Reduced excess memory usage by global `TracerProvider`. ([ref])

## [0.18.0] - 2021-03-03

### Added

- Added `resource.Default()` for use with meter and tracer providers. ([ref])
- `AttributePerEventCountLimit` and `AttributePerLinkCountLimit` for `SpanLimits`. ([ref])
- Added `Keys()` method to `propagation.TextMapCarrier` and `propagation.HeaderCarrier` to adapt `http.Header` to this interface. ([ref])
- Added `code` attributes to `go.opentelemetry.io/otel/semconv` package. ([ref])
- Compatibility testing suite in the CI system for the following systems. ([ref])
   | OS      | Go Version | Architecture |
   | ------- | ---------- | ------------ |
   | Ubuntu  | 1.15       | amd64        |
   | Ubuntu  | 1.14       | amd64        |
   | Ubuntu  | 1.15       | 386          |
   | Ubuntu  | 1.14       | 386          |
   | MacOS   | 1.15       | amd64        |
   | MacOS   | 1.14       | amd64        |
   | Windows | 1.15       | amd64        |
   | Windows | 1.14       | amd64        |
   | Windows | 1.15       | 386          |
   | Windows | 1.14       | 386          |

### Changed

- Replaced interface `oteltest.SpanRecorder` with its existing implementation
  `StandardSpanRecorder`. ([ref])
- Default span limit values to 128. ([ref])
- Rename `MaxEventsPerSpan`, `MaxAttributesPerSpan` and `MaxLinksPerSpan` to `EventCountLimit`, `AttributeCountLimit` and `LinkCountLimit`, and move these fields into `SpanLimits`. ([ref])
- Renamed the `otel/label` package to `otel/attribute`. ([ref])
- Vendor the Jaeger exporter's dependency on Apache Thrift. ([ref])
- Parallelize the CI linting and testing. ([ref])
- Stagger timestamps in exact aggregator tests. ([ref])
- Changed all examples to use `WithBatchTimeout(5 * time.Second)` rather than `WithBatchTimeout(5)`. ([ref])
- Prevent end-users from implementing some interfaces ([ref])
```
      "otel/exporters/otlp/otlphttp".Option
      "otel/exporters/stdout".Option
      "otel/oteltest".Option
      "otel/trace".TracerOption
      "otel/trace".SpanOption
      "otel/trace".EventOption
      "otel/trace".LifeCycleOption
      "otel/trace".InstrumentationOption
      "otel/sdk/resource".Option
      "otel/sdk/trace".ParentBasedSamplerOption
      "otel/sdk/trace".ReadOnlySpan
      "otel/sdk/trace".ReadWriteSpan
```
### Removed

- Removed attempt to resample spans upon changing the span name with `span.SetName()`. ([ref])
- The `test-benchmark` is no longer a dependency of the `precommit` make target. ([ref])
- Removed the `test-386` make target.
   This was replaced with a full compatibility testing suite (i.e. multi OS/arch) in the CI system. ([ref])

### Fixed

- The sequential timing check of timestamps in the stdout exporter are now setup explicitly to be sequential ([ref]). ([ref])
- Windows build of Jaeger tests now compiles with OS specific functions ([ref]). ([ref])
- The sequential timing check of timestamps of go.opentelemetry.io/otel/sdk/metric/aggregator/lastvalue are now setup explicitly to be sequential ([ref]). ([ref])
- Validate tracestate header keys with vendors according to the W3C TraceContext specification ([ref]). ([ref])
- The OTLP exporter includes related labels for translations of a GaugeArray ([ref]). ([ref])

## [0.17.0] - 2021-02-12

### Changed

- Rename project default branch from `master` to `main`. ([ref])
- Reverse order in which `Resource` attributes are merged, per change in spec. ([ref])
- Add tooling to maintain "replace" directives in go.mod files automatically. ([ref])
- Create new modules: otel/metric, otel/trace, otel/oteltest, otel/sdk/export/metric, otel/sdk/metric ([ref])
- Move metric-related public global APIs from otel to otel/metric/global. ([ref])

## Fixed

- Fixed otlpgrpc reconnection issue.
- The example code in the README.md of `go.opentelemetry.io/otel/exporters/otlp` is moved to a compiled example test and used the new `WithAddress` instead of `WithEndpoint`. ([ref])
- The otel-collector example now uses the default OTLP receiver port of the collector.

## [0.16.0] - 2021-01-13

### Added

- Add the `ReadOnlySpan` and `ReadWriteSpan` interfaces to provide better control for accessing span data. ([ref])
- `NewGRPCDriver` function returns a `ProtocolDriver` that maintains a single gRPC connection to the collector. ([ref])
- Added documentation about the project's versioning policy. ([ref])
- Added `NewSplitDriver` for OTLP exporter that allows sending traces and metrics to different endpoints. ([ref])
- Added codeql worfklow to GitHub Actions ([ref])
- Added Gosec workflow to GitHub Actions ([ref])
- Add new HTTP driver for OTLP exporter in `exporters/otlp/otlphttp`. Currently it only supports the binary protobuf payloads. ([ref])
- Add an OpenCensus exporter bridge. ([ref])

### Changed

- Rename `internal/testing` to `internal/internaltest`. ([ref])
- Rename `export.SpanData` to `export.SpanSnapshot` and use it only for exporting spans. ([ref])
- Store the parent's full `SpanContext` rather than just its span ID in the `span` struct. ([ref])
- Improve span duration accuracy. ([ref])
- Migrated CI/CD from CircleCI to GitHub Actions ([ref])
- Remove duplicate checkout from GitHub Actions workflow ([ref])
- Metric `array` aggregator renamed `exact` to match its `aggregation.Kind` ([ref])
- Metric `exact` aggregator includes per-point timestamps ([ref])
- Metric stdout exporter uses MinMaxSumCount aggregator for ValueRecorder instruments ([ref])
- `NewExporter` from `exporters/otlp` now takes a `ProtocolDriver` as a parameter. ([ref])
- Many OTLP Exporter options became gRPC ProtocolDriver options. ([ref])
- Unify endpoint API that related to OTel exporter. ([ref])
- Optimize metric histogram aggregator to re-use its slice of buckets. ([ref])
- Metric aggregator Count() and histogram Bucket.Counts are consistently `uint64`. (1430)
- Histogram aggregator accepts functional options, uses default boundaries if none given. ([ref])
- `SamplingResult` now passed a `Tracestate` from the parent `SpanContext` ([ref])
- Moved gRPC driver for OTLP exporter to `exporters/otlp/otlpgrpc`. ([ref])
- The `TraceContext` propagator now correctly propagates `TraceState` through the `SpanContext`. ([ref])
- Metric Push and Pull Controller components are combined into a single "basic" Controller:
  - `WithExporter()` and `Start()` to configure Push behavior
  - `Start()` is optional; use `Collect()` and `ForEach()` for Pull behavior
  - `Start()` and `Stop()` accept Context. ([ref])
- The `Event` type is moved from the `otel/sdk/export/trace` package to the `otel/trace` API package. ([ref])

### Removed

- Remove `errUninitializedSpan` as its only usage is now obsolete. ([ref])
- Remove Metric export functionality related to quantiles and summary data points: this is not specified ([ref])
- Remove DDSketch metric aggregator; our intention is to re-introduce this as an option of the histogram aggregator after [new OTLP histogram data types]([ref]) are released ([ref])

### Fixed

- `BatchSpanProcessor.Shutdown()` will now shutdown underlying `export.SpanExporter`. ([ref])

## [0.15.0] - 2020-12-10

### Added

- The `WithIDGenerator` `TracerProviderOption` is added to the `go.opentelemetry.io/otel/trace` package to configure an `IDGenerator` for the `TracerProvider`. ([ref])

### Changed

- The Zipkin exporter now uses the Span status code to determine. ([ref])
- `NewExporter` and `Start` functions in `go.opentelemetry.io/otel/exporters/otlp` now receive `context.Context` as a first parameter. ([ref])
- Move the OpenCensus example into `example` directory. ([ref])
- Moved the SDK's `internal.IDGenerator` interface in to the `sdk/trace` package to enable support for externally-defined ID generators. ([ref])
- Bump `github.com/google/go-cmp` from 0.5.3 to 0.5.4 ([ref])
- Bump `github.com/golangci/golangci-lint` in `/internal/tools` ([ref])

### Fixed

- Metric SDK `SumObserver` and `UpDownSumObserver` instruments correctness fixes. ([ref])

## [0.14.0] - 2020-11-19

### Added

- An `EventOption` and the related `NewEventConfig` function are added to the `go.opentelemetry.io/otel` package to configure Span events. ([ref])
- A `TextMapPropagator` and associated `TextMapCarrier` are added to the `go.opentelemetry.io/otel/oteltest` package to test `TextMap` type propagators and their use. ([ref])
- `SpanContextFromContext` returns `SpanContext` from context. ([ref])
- `TraceState` has been added to `SpanContext`. ([ref])
- `DeploymentEnvironmentKey` added to `go.opentelemetry.io/otel/semconv` package. ([ref])
- Add an OpenCensus to OpenTelemetry tracing bridge. ([ref])
- Add a parent context argument to `SpanProcessor.OnStart` to follow the specification. ([ref])
- Add missing tests for `sdk/trace/attributes_map.go`. ([ref])

### Changed

- Move the `go.opentelemetry.io/otel/api/trace` package into `go.opentelemetry.io/otel/trace` with the following changes. ([ref]) ([ref])
  - `ID` has been renamed to `TraceID`.
  - `IDFromHex` has been renamed to `TraceIDFromHex`.
  - `EmptySpanContext` is removed.
- Move the `go.opentelemetry.io/otel/api/trace/tracetest` package into `go.opentelemetry.io/otel/oteltest`. ([ref])
- OTLP Exporter updates:
  - supports OTLP v0.6.0 ([ref], [ref])
  - supports configurable aggregation temporality (default: Cumulative, optional: Stateless). ([ref])
- The Sampler is now called on local child spans. ([ref])
- The `Kind` type from the `go.opentelemetry.io/otel/api/metric` package was renamed to `InstrumentKind` to more specifically describe what it is and avoid semantic ambiguity. ([ref])
- The `MetricKind` method of the `Descriptor` type in the `go.opentelemetry.io/otel/api/metric` package was renamed to `Descriptor.InstrumentKind`.
   This matches the returned type and fixes misuse of the term metric. ([ref])
- Move test harness from the `go.opentelemetry.io/otel/api/apitest` package into `go.opentelemetry.io/otel/oteltest`. ([ref])
- Move the `go.opentelemetry.io/otel/api/metric/metrictest` package into `go.opentelemetry.io/oteltest` as part of [ref]. ([ref])
- Move the `go.opentelemetry.io/otel/api/metric` package into `go.opentelemetry.io/otel/metric` as part of [ref]. ([ref])
- Move the `go.opentelemetry.io/otel/api/metric/registry` package into `go.opentelemetry.io/otel/metric/registry` as a part of [ref]. ([ref])
- Move the `Number` type (together with related functions) from `go.opentelemetry.io/otel/api/metric` package into `go.opentelemetry.io/otel/metric/number` as a part of [ref]. ([ref])
- The function signature of the Span `AddEvent` method in `go.opentelemetry.io/otel` is updated to no longer take an unused context and instead take a required name and a variable number of `EventOption`s. ([ref])
- The function signature of the Span `RecordError` method in `go.opentelemetry.io/otel` is updated to no longer take an unused context and instead take a required error value and a variable number of `EventOption`s. ([ref])
- Move the `go.opentelemetry.io/otel/api/global` package to `go.opentelemetry.io/otel`. ([ref]) ([ref])
- Move the `Version` function from `go.opentelemetry.io/otel/sdk` to `go.opentelemetry.io/otel`. ([ref])
- Rename correlation context header from `"otcorrelations"` to `"baggage"` to match the OpenTelemetry specification. ([ref])
- Fix `Code.UnmarshalJSON` to work with valid JSON only. ([ref])
- The `resource.New()` method changes signature to support builtin attributes and functional options, including `telemetry.sdk.*` and
  `host.name` semantic conventions; the former method is renamed `resource.NewWithAttributes`. ([ref])
- The Prometheus exporter now exports non-monotonic counters (i.e. `UpDownCounter`s) as gauges. ([ref])
- Correct the `Span.End` method documentation in the `otel` API to state updates are not allowed on a span after it has ended. ([ref])
- Updated span collection limits for attribute, event and link counts to 1000 ([ref])
- Renamed `semconv.HTTPUrlKey` to `semconv.HTTPURLKey`. ([ref])

### Removed

- The `ErrInvalidHexID`, `ErrInvalidTraceIDLength`, `ErrInvalidSpanIDLength`, `ErrInvalidSpanIDLength`, or `ErrNilSpanID` from the `go.opentelemetry.io/otel` package are unexported now. ([ref])
- The `AddEventWithTimestamp` method on the `Span` interface in `go.opentelemetry.io/otel` is removed due to its redundancy.
   It is replaced by using the `AddEvent` method with a `WithTimestamp` option. ([ref])
- The `MockSpan` and `MockTracer` types are removed from `go.opentelemetry.io/otel/oteltest`.
   `Tracer` and `Span` from the same module should be used in their place instead. ([ref])
- `WorkerCount` option is removed from `go.opentelemetry.io/otel/exporters/otlp`. ([ref])
- Remove the following labels types: INT32, UINT32, UINT64 and FLOAT32. ([ref])

### Fixed

- Rename `MergeItererator` to `MergeIterator` in the `go.opentelemetry.io/otel/label` package. ([ref])
- The `go.opentelemetry.io/otel/api/global` packages global TextMapPropagator now delegates functionality to a globally set delegate for all previously returned propagators. ([ref])
- Fix condition in `label.Any`. ([ref])
- Fix global `TracerProvider` to pass options to its configured provider. ([ref])
- Fix missing handler for `ExactKind` aggregator in OTLP metrics transformer ([ref])

## [0.13.0] - 2020-10-08

### Added

- OTLP Metric exporter supports Histogram aggregation. ([ref])
- The `Code` struct from the `go.opentelemetry.io/otel/codes` package now supports JSON marshaling and unmarshaling as well as implements the `Stringer` interface. ([ref])
- A Baggage API to implement the OpenTelemetry specification. ([ref])
- Add Shutdown method to sdk/trace/provider, shutdown processors in the order they were registered. ([ref])

### Changed

- Set default propagator to no-op propagator. ([ref])
- The `HTTPSupplier`, `HTTPExtractor`, `HTTPInjector`, and `HTTPPropagator` from the `go.opentelemetry.io/otel/api/propagation` package were replaced with unified `TextMapCarrier` and `TextMapPropagator` in the `go.opentelemetry.io/otel/propagation` package. ([ref]) ([ref])
- The `New` function from the `go.opentelemetry.io/otel/api/propagation` package was replaced with `NewCompositeTextMapPropagator` in the `go.opentelemetry.io/otel` package. ([ref])
- The status codes of the `go.opentelemetry.io/otel/codes` package have been updated to match the latest OpenTelemetry specification.
   They now are `Unset`, `Error`, and `Ok`.
   They no longer track the gRPC codes. ([ref])
- The `StatusCode` field of the `SpanData` struct in the `go.opentelemetry.io/otel/sdk/export/trace` package now uses the codes package from this package instead of the gRPC project. ([ref])
- Move the `go.opentelemetry.io/otel/api/baggage` package into `go.opentelemetry.io/otel/baggage`. ([ref]) ([ref])
- A `Shutdown` method of `SpanProcessor` and all its implementations receives a context and returns an error. ([ref])

### Fixed

- Copies of data from arrays and slices passed to `go.opentelemetry.io/otel/label.ArrayValue()` are now used in the returned `Value` instead of using the mutable data itself. ([ref])

### Removed

- The `ExtractHTTP` and `InjectHTTP` functions from the `go.opentelemetry.io/otel/api/propagation` package were removed. ([ref])
- The `Propagators` interface from the `go.opentelemetry.io/otel/api/propagation` package was removed to conform to the OpenTelemetry specification.
   The explicit `TextMapPropagator` type can be used in its place as this is the `Propagator` type the specification defines. ([ref])
- The `SetAttribute` method of the `Span` from the `go.opentelemetry.io/otel/api/trace` package was removed given its redundancy with the `SetAttributes` method. ([ref])
- The internal implementation of Baggage storage is removed in favor of using the new Baggage API functionality. ([ref])
- Remove duplicate hostname key `HostHostNameKey` in Resource semantic conventions. ([ref])
- Nested array/slice support has been removed. ([ref])

## [0.12.0] - 2020-09-24

### Added

- A `SpanConfigure` function in `go.opentelemetry.io/otel/api/trace` to create a new `SpanConfig` from `SpanOption`s. ([ref])
- In the `go.opentelemetry.io/otel/api/trace` package, `NewTracerConfig` was added to construct new `TracerConfig`s.
   This addition was made to conform with our project option conventions. ([ref])
- Instrumentation library information was added to the Zipkin exporter. ([ref])
- The `SpanProcessor` interface now has a `ForceFlush()` method. ([ref])
- More semantic conventions for k8s as resource attributes. ([ref])

### Changed

- Add reconnecting udp connection type to Jaeger exporter.
   This change adds a new optional implementation of the udp conn interface used to detect changes to an agent's host dns record.
   It then adopts the new destination address to ensure the exporter doesn't get stuck. This change was ported from [ref]. ([ref])
- Replace `StartOption` and `EndOption` in `go.opentelemetry.io/otel/api/trace` with `SpanOption`.
   This change is matched by replacing the `StartConfig` and `EndConfig` with a unified `SpanConfig`. ([ref])
- Replace the `LinkedTo` span option in `go.opentelemetry.io/otel/api/trace` with `WithLinks`.
   This is be more consistent with our other option patterns, i.e. passing the item to be configured directly instead of its component parts, and provides a cleaner function signature. ([ref])
- The `go.opentelemetry.io/otel/api/trace` `TracerOption` was changed to an interface to conform to project option conventions. ([ref])
- Move the `B3` and `TraceContext` from within the `go.opentelemetry.io/otel/api/trace` package to their own `go.opentelemetry.io/otel/propagators` package.
    This removal of the propagators is reflective of the OpenTelemetry specification for these propagators as well as cleans up the `go.opentelemetry.io/otel/api/trace` API. ([ref])
- Rename Jaeger tags used for instrumentation library information to reflect changes in OpenTelemetry specification. ([ref])
- Rename `ProbabilitySampler` to `TraceIDRatioBased` and change semantics to ignore parent span sampling status. ([ref])
- Move `tools` package under `internal`. ([ref])
- Move `go.opentelemetry.io/otel/api/correlation` package to `go.opentelemetry.io/otel/api/baggage`. ([ref])
   The `correlation.CorrelationContext` propagator has been renamed `baggage.Baggage`.  Other exported functions and types are unchanged.
- Rename `ParentOrElse` sampler to `ParentBased` and allow setting samplers depending on parent span. ([ref])
- In the `go.opentelemetry.io/otel/api/trace` package, `SpanConfigure` was renamed to `NewSpanConfig`. ([ref])
- Change `dependabot.yml` to add a `Skip Changelog` label to dependabot-sourced PRs. ([ref])
- The [configuration style guide](https://github.com/open-telemetry/opentelemetry-go/blob/master/CONTRIBUTING.md#config) has been updated to
   recommend the use of `newConfig()` instead of `configure()`. ([ref])
- The `otlp.Config` type has been unexported and changed to `otlp.config`, along with its initializer. ([ref])
- Ensure exported interface types include parameter names and update the
   Style Guide to reflect this styling rule. ([ref])
- Don't consider unset environment variable for resource detection to be an error. ([ref])
- Rename `go.opentelemetry.io/otel/api/metric.ConfigureInstrument` to `NewInstrumentConfig` and
  `go.opentelemetry.io/otel/api/metric.ConfigureMeter` to `NewMeterConfig`.
- ValueObserver instruments use LastValue aggregator by default. ([ref])
- OTLP Metric exporter supports LastValue aggregation. ([ref])
- Move the `go.opentelemetry.io/otel/api/unit` package to `go.opentelemetry.io/otel/unit`. ([ref])
- Rename `Provider` to `MeterProvider` in the `go.opentelemetry.io/otel/api/metric` package. ([ref])
- Rename `NoopProvider` to `NoopMeterProvider` in the `go.opentelemetry.io/otel/api/metric` package. ([ref])
- Rename `NewProvider` to `NewMeterProvider` in the `go.opentelemetry.io/otel/api/metric/metrictest` package. ([ref])
- Rename `Provider` to `MeterProvider` in the `go.opentelemetry.io/otel/api/metric/registry` package. ([ref])
- Rename `NewProvider` to `NewMeterProvider` in the `go.opentelemetry.io/otel/api/metri/registryc` package. ([ref])
- Rename `Provider` to `TracerProvider` in the `go.opentelemetry.io/otel/api/trace` package. ([ref])
- Rename `NoopProvider` to `NoopTracerProvider` in the `go.opentelemetry.io/otel/api/trace` package. ([ref])
- Rename `Provider` to `TracerProvider` in the `go.opentelemetry.io/otel/api/trace/tracetest` package. ([ref])
- Rename `NewProvider` to `NewTracerProvider` in the `go.opentelemetry.io/otel/api/trace/tracetest` package. ([ref])
- Rename `WrapperProvider` to `WrapperTracerProvider` in the `go.opentelemetry.io/otel/bridge/opentracing` package. ([ref])
- Rename `NewWrapperProvider` to `NewWrapperTracerProvider` in the `go.opentelemetry.io/otel/bridge/opentracing` package. ([ref])
- Rename `Provider` method of the pull controller to `MeterProvider` in the `go.opentelemetry.io/otel/sdk/metric/controller/pull` package. ([ref])
- Rename `Provider` method of the push controller to `MeterProvider` in the `go.opentelemetry.io/otel/sdk/metric/controller/push` package. ([ref])
- Rename `ProviderOptions` to `TracerProviderConfig` in the `go.opentelemetry.io/otel/sdk/trace` package. ([ref])
- Rename `ProviderOption` to `TracerProviderOption` in the `go.opentelemetry.io/otel/sdk/trace` package. ([ref])
- Rename `Provider` to `TracerProvider` in the `go.opentelemetry.io/otel/sdk/trace` package. ([ref])
- Rename `NewProvider` to `NewTracerProvider` in the `go.opentelemetry.io/otel/sdk/trace` package. ([ref])
- Renamed `SamplingDecision` values to comply with OpenTelemetry specification change. ([ref])
- Renamed Zipkin attribute names from `ot.status_code & ot.status_description` to `otel.status_code & otel.status_description`. ([ref])
- The default SDK now invokes registered `SpanProcessor`s in the order they were registered with the `TracerProvider`. ([ref])
- Add test of spans being processed by the `SpanProcessor`s in the order they were registered. ([ref])

### Removed

- Remove the B3 propagator from `go.opentelemetry.io/otel/propagators`. It is now located in the
   `go.opentelemetry.io/contrib/propagators/` module. ([ref])
- Remove the semantic convention for HTTP status text, `HTTPStatusTextKey` from package `go.opentelemetry.io/otel/semconv`. ([ref])

### Fixed

- Zipkin example no longer mentions `ParentSampler`, corrected to `ParentBased`. ([ref])
- Fix missing shutdown processor in otel-collector example. ([ref])
- Fix missing shutdown processor in basic and namedtracer examples. ([ref])

## [0.11.0] - 2020-08-24

### Added

- Support for exporting array-valued attributes via OTLP. ([ref])
- `Noop` and `InMemory` `SpanBatcher` implementations to help with testing integrations. ([ref])
- Support for filtering metric label sets. ([ref])
- A dimensionality-reducing metric Processor. ([ref])
- Integration tests for more OTel Collector Attribute types. ([ref])
- A new `WithSpanProcessor` `ProviderOption` is added to the `go.opentelemetry.io/otel/sdk/trace` package to create a `Provider` and automatically register the `SpanProcessor`. ([ref])

### Changed

- Rename `sdk/metric/processor/test` to `sdk/metric/processor/processortest`. ([ref])
- Rename `sdk/metric/controller/test` to `sdk/metric/controller/controllertest`. ([ref])
- Rename `api/testharness` to `api/apitest`. ([ref])
- Rename `api/trace/testtrace` to `api/trace/tracetest`. ([ref])
- Change Metric Processor to merge multiple observations. ([ref])
- The `go.opentelemetry.io/otel/bridge/opentracing` bridge package has been made into its own module.
   This removes the package dependencies of this bridge from the rest of the OpenTelemetry based project. ([ref])
- Renamed `go.opentelemetry.io/otel/api/standard` package to `go.opentelemetry.io/otel/semconv` to avoid the ambiguous and generic name `standard` and better describe the package as containing OpenTelemetry semantic conventions. ([ref])
- The environment variable used for resource detection has been changed from `OTEL_RESOURCE_LABELS` to `OTEL_RESOURCE_ATTRIBUTES` ([ref])
- Replace `WithSyncer` with `WithBatcher` in examples. ([ref])
- Replace the `google.golang.org/grpc/codes` dependency in the API with an equivalent `go.opentelemetry.io/otel/codes` package. ([ref])
- Merge the `go.opentelemetry.io/otel/api/label` and `go.opentelemetry.io/otel/api/kv` into the new `go.opentelemetry.io/otel/label` package. ([ref])
- Unify Callback Function Naming.
   Rename `*Callback` with `*Func`. ([ref])
- CI builds validate against last two versions of Go, dropping 1.13 and adding 1.15. ([ref])
- The `go.opentelemetry.io/otel/sdk/export/trace` interfaces `SpanSyncer` and `SpanBatcher` have been replaced with a specification compliant `Exporter` interface.
   This interface still supports the export of `SpanData`, but only as a slice.
   Implementation are also required now to return any error from `ExportSpans` if one occurs as well as implement a `Shutdown` method for exporter clean-up. ([ref])
- The `go.opentelemetry.io/otel/sdk/trace` `NewBatchSpanProcessor` function no longer returns an error.
   If a `nil` exporter is passed as an argument to this function, instead of it returning an error, it now returns a `BatchSpanProcessor` that handles the export of `SpanData` by not taking any action. ([ref])
- The `go.opentelemetry.io/otel/sdk/trace` `NewProvider` function to create a `Provider` no longer returns an error, instead only a `*Provider`.
   This change is related to `NewBatchSpanProcessor` not returning an error which was the only error this function would return. ([ref])

### Removed

- Duplicate, unused API sampler interface. ([ref])
   Use the [`Sampler` interface](https://github.com/open-telemetry/opentelemetry-go/blob/v0.11.0/sdk/trace/sampling.go) provided by the SDK instead.
- The `grpctrace` instrumentation was moved to the `go.opentelemetry.io/contrib` repository and out of this repository.
   This move includes moving the `grpc` example to the `go.opentelemetry.io/contrib` as well. ([ref])
- The `WithSpan` method of the `Tracer` interface.
   The functionality this method provided was limited compared to what a user can provide themselves.
   It was removed with the understanding that if there is sufficient user need it can be added back based on actual user usage. ([ref])
- The `RegisterSpanProcessor` and `UnregisterSpanProcessor` functions.
   These were holdovers from an approach prior to the TracerProvider design. They were not used anymore. ([ref])
- The `oterror` package. ([ref])
- The `othttp` and `httptrace` instrumentations were moved to `go.opentelemetry.io/contrib`. ([ref])

### Fixed

- The `semconv.HTTPServerMetricAttributesFromHTTPRequest()` function no longer generates the high-cardinality `http.request.content.length` label. ([ref])
- Correct instrumentation version tag in Jaeger exporter. ([ref])
- The SDK span will now set an error event if the `End` method is called during a panic (i.e. it was deferred). ([ref])
- Move internally generated protobuf code from the `go.opentelemetry.io/otel` to the OTLP exporter to reduce dependency overhead. ([ref])
- The `otel-collector` example referenced outdated collector processors. ([ref])

## [0.10.0] - 2020-07-29

This release migrates the default OpenTelemetry SDK into its own Go module, decoupling the SDK from the API and reducing dependencies for instrumentation packages.

### Added

- The Zipkin exporter now has `NewExportPipeline` and `InstallNewPipeline` constructor functions to match the common pattern.
    These function build a new exporter with default SDK options and register the exporter with the `global` package respectively. ([ref])
- Add propagator option for gRPC instrumentation. ([ref])
- The `testtrace` package now tracks the `trace.SpanKind` for each span. ([ref])

### Changed

- Replace the `RegisterGlobal` `Option` in the Jaeger exporter with an `InstallNewPipeline` constructor function.
   This matches the other exporter constructor patterns and will register a new exporter after building it with default configuration. ([ref])
- The trace (`go.opentelemetry.io/otel/exporters/trace/stdout`) and metric (`go.opentelemetry.io/otel/exporters/metric/stdout`) `stdout` exporters are now merged into a single exporter at `go.opentelemetry.io/otel/exporters/stdout`.
   This new exporter was made into its own Go module to follow the pattern of all exporters and decouple it from the `go.opentelemetry.io/otel` module. ([ref], [ref])
- Move the `go.opentelemetry.io/otel/exporters/test` test package to `go.opentelemetry.io/otel/sdk/export/metric/metrictest`. ([ref])
- The `go.opentelemetry.io/otel/api/kv/value` package was merged into the parent `go.opentelemetry.io/otel/api/kv` package. ([ref])
  - `value.Bool` was replaced with `kv.BoolValue`.
  - `value.Int64` was replaced with `kv.Int64Value`.
  - `value.Uint64` was replaced with `kv.Uint64Value`.
  - `value.Float64` was replaced with `kv.Float64Value`.
  - `value.Int32` was replaced with `kv.Int32Value`.
  - `value.Uint32` was replaced with `kv.Uint32Value`.
  - `value.Float32` was replaced with `kv.Float32Value`.
  - `value.String` was replaced with `kv.StringValue`.
  - `value.Int` was replaced with `kv.IntValue`.
  - `value.Uint` was replaced with `kv.UintValue`.
  - `value.Array` was replaced with `kv.ArrayValue`.
- Rename `Infer` to `Any` in the `go.opentelemetry.io/otel/api/kv` package. ([ref])
- Change `othttp` to use the `httpsnoop` package to wrap the `ResponseWriter` so that optional interfaces (`http.Hijacker`, `http.Flusher`, etc.) that are implemented by the original `ResponseWriter`are also implemented by the wrapped `ResponseWriter`. ([ref])
- Rename `go.opentelemetry.io/otel/sdk/metric/aggregator/test` package to `go.opentelemetry.io/otel/sdk/metric/aggregator/aggregatortest`. ([ref])
- Make the SDK into its own Go module called `go.opentelemetry.io/otel/sdk`. ([ref])
- Changed the default trace `Sampler` from `AlwaysOn` to `ParentOrElse(AlwaysOn)`. ([ref])

### Removed

- The `IndexedAttribute` function from the `go.opentelemetry.io/otel/api/label` package was removed in favor of `IndexedLabel` which it was synonymous with. ([ref])

### Fixed

- Bump github.com/golangci/golangci-lint from 1.28.3 to 1.29.0 in /tools. ([ref])
- Bump github.com/google/go-cmp from 0.5.0 to 0.5.1. ([ref])
- Use `global.Handle` for span export errors in the OTLP exporter. ([ref])
- Correct Go language formatting in the README documentation. ([ref])
- Remove default SDK dependencies from the `go.opentelemetry.io/otel/api` package. ([ref])
- Remove default SDK dependencies from the `go.opentelemetry.io/otel/instrumentation` package. ([ref])
- Move documented examples for `go.opentelemetry.io/otel/instrumentation/grpctrace` interceptors into Go example tests. ([ref])

## [0.9.0] - 2020-07-20

### Added

- A new Resource Detector interface is included to allow resources to be automatically detected and included. ([ref])
- A Detector to automatically detect resources from an environment variable. ([ref])
- Github action to generate protobuf Go bindings locally in `internal/opentelemetry-proto-gen`. ([ref])
- OTLP .proto files from `open-telemetry/opentelemetry-proto` imported as a git submodule under `internal/opentelemetry-proto`.
   References to `github.com/open-telemetry/opentelemetry-proto` changed to `go.opentelemetry.io/otel/internal/opentelemetry-proto-gen`. ([ref])

### Changed

- Non-nil value `struct`s for key-value pairs will be marshalled using JSON rather than `Sprintf`. ([ref])

### Removed

- Removed dependency on `github.com/open-telemetry/opentelemetry-collector`. ([ref])

## [0.8.0] - 2020-07-09

### Added

- The `B3Encoding` type to represent the B3 encoding(s) the B3 propagator can inject.
   A value for HTTP supported encodings (Multiple Header: `MultipleHeader`, Single Header: `SingleHeader`) are included. ([ref])
- The `FlagsDeferred` trace flag to indicate if the trace sampling decision has been deferred. ([ref])
- The `FlagsDebug` trace flag to indicate if the trace is a debug trace. ([ref])
- Add `peer.service` semantic attribute. ([ref])
- Add database-specific semantic attributes. ([ref])
- Add semantic convention for `faas.coldstart` and `container.id`. ([ref])
- Add http content size semantic conventions. ([ref])
- Include `http.request_content_length` in HTTP request basic attributes. ([ref])
- Add semantic conventions for operating system process resource attribute keys. ([ref])
- The Jaeger exporter now has a `WithBatchMaxCount` option to specify the maximum number of spans sent in a batch. ([ref])

### Changed

- Update `CONTRIBUTING.md` to ask for updates to `CHANGELOG.md` with each pull request. ([ref])
- Use lowercase header names for B3 Multiple Headers. ([ref])
- The B3 propagator `SingleHeader` field has been replaced with `InjectEncoding`.
   This new field can be set to combinations of the `B3Encoding` bitmasks and will inject trace information in these encodings.
   If no encoding is set, the propagator will default to `MultipleHeader` encoding. ([ref])
- The B3 propagator now extracts from either HTTP encoding of B3 (Single Header or Multiple Header) based on what is contained in the header.
   Preference is given to Single Header encoding with Multiple Header being the fallback if Single Header is not found or is invalid.
   This behavior change is made to dynamically support all correctly encoded traces received instead of having to guess the expected encoding prior to receiving. ([ref])
- Extend semantic conventions for RPC. ([ref])
- To match constant naming conventions in the `api/standard` package, the `FaaS*` key names are appended with a suffix of `Key`. ([ref])
  - `"api/standard".FaaSName` -> `FaaSNameKey`
  - `"api/standard".FaaSID` -> `FaaSIDKey`
  - `"api/standard".FaaSVersion` -> `FaaSVersionKey`
  - `"api/standard".FaaSInstance` -> `FaaSInstanceKey`

### Removed

- The `FlagsUnused` trace flag is removed.
   The purpose of this flag was to act as the inverse of `FlagsSampled`, the inverse of `FlagsSampled` is used instead. ([ref])
- The B3 header constants (`B3SingleHeader`, `B3DebugFlagHeader`, `B3TraceIDHeader`, `B3SpanIDHeader`, `B3SampledHeader`, `B3ParentSpanIDHeader`) are removed.
   If B3 header keys are needed [the authoritative OpenZipkin package constants](https://pkg.go.dev/github.com/openzipkin/zipkin-go@v0.2.2/propagation/b3?tab=doc#pkg-constants) should be used instead. ([ref])

### Fixed

- The B3 Single Header name is now correctly `b3` instead of the previous `X-B3`. ([ref])
- The B3 propagator now correctly supports sampling only values (`b3: 0`, `b3: 1`, or `b3: d`) for a Single B3 Header. ([ref])
- The B3 propagator now propagates the debug flag.
   This removes the behavior of changing the debug flag into a set sampling bit.
   Instead, this now follow the B3 specification and omits the `X-B3-Sampling` header. ([ref])
- The B3 propagator now tracks "unset" sampling state (meaning "defer the decision") and does not set the `X-B3-Sampling` header when injecting. ([ref])
- Bump github.com/itchyny/gojq from 0.10.3 to 0.10.4 in /tools. ([ref])
- Bump github.com/opentracing/opentracing-go from v1.1.1-0.20190913142402-a7454ce5950e to v1.2.0. ([ref])
- The tracing time conversion for OTLP spans is now correctly set to `UnixNano`. ([ref])
- Ensure span status is not set to `Unknown` when no HTTP status code is provided as it is assumed to be `200 OK`. ([ref])
- Ensure `httptrace.clientTracer` closes `http.headers` span. ([ref])
- Prometheus exporter will not apply stale updates or forget inactive metrics. ([ref])
- Add test for api.standard `HTTPClientAttributesFromHTTPRequest`. ([ref])
- Bump github.com/golangci/golangci-lint from 1.27.0 to 1.28.1 in /tools. ([ref], [ref])
- Update otel-colector example to use the v0.5.0 collector. ([ref])
- The `grpctrace` instrumentation uses a span name conforming to the OpenTelemetry semantic conventions (does not contain a leading slash (`/`)). ([ref])
- The `grpctrace` instrumentation includes an `rpc.method` attribute now set to the gRPC method name. ([ref], [ref])
- The `grpctrace` instrumentation `rpc.service` attribute now contains the package name if one exists.
   This is in accordance with OpenTelemetry semantic conventions. ([ref])
- Correlation Context extractor will no longer insert an empty map into the returned context when no valid values are extracted. ([ref])
- Bump google.golang.org/api from 0.28.0 to 0.29.0 in /exporters/trace/jaeger. ([ref])
- Bump github.com/itchyny/gojq from 0.10.4 to 0.11.0 in /tools. ([ref])
- Bump github.com/golangci/golangci-lint from 1.28.1 to 1.28.2 in /tools. ([ref])

## [0.7.0] - 2020-06-26

This release implements the v0.5.0 version of the OpenTelemetry specification.

### Added

- The othttp instrumentation now includes default metrics. ([ref])
- This CHANGELOG file to track all changes in the project going forward.
- Support for array type attributes. ([ref])
- Apply transitive dependabot go.mod dependency updates as part of a new automatic Github workflow. ([ref])
- Timestamps are now passed to exporters for each export. ([ref])
- Add new `Accumulation` type to metric SDK to transport telemetry from `Accumulator`s to `Processor`s.
   This replaces the prior `Record` `struct` use for this purpose. ([ref])
- New dependabot integration to automate package upgrades. ([ref])
- `Meter` and `Tracer` implementations accept instrumentation version version as an optional argument.
   This instrumentation version is passed on to exporters. ([ref]) ([ref]) ([ref])
- The OTLP exporter includes the instrumentation version in telemetry it exports. ([ref])
- Environment variables for Jaeger exporter are supported. ([ref])
- New `aggregation.Kind` in the export metric API. ([ref])
- New example that uses OTLP and the collector. ([ref])
- Handle errors in the span `SetName` during span initialization. ([ref])
- Default service config to enable retries for retry-able failed requests in the OTLP exporter and an option to override this default. ([ref])
- New `go.opentelemetry.io/otel/api/oterror` package to uniformly support error handling and definitions for the project. ([ref])
- New `global` default implementation of the `go.opentelemetry.io/otel/api/oterror.Handler` interface to be used to handle errors prior to an user defined `Handler`.
   There is also functionality for the user to register their `Handler` as well as a convenience function `Handle` to handle an error with this global `Handler`([ref])
- Options to specify propagators for httptrace and grpctrace instrumentation. ([ref])
- The required `application/json` header for the Zipkin exporter is included in all exports. ([ref])
- Integrate HTTP semantics helpers from the contrib repository into the `api/standard` package. [ref]

### Changed

- Rename `Integrator` to `Processor` in the metric SDK. ([ref])
- Rename `AggregationSelector` to `AggregatorSelector`. ([ref])
- Rename `SynchronizedCopy` to `SynchronizedMove`. ([ref])
- Rename `simple` integrator to `basic` integrator. ([ref])
- Merge otlp collector examples. ([ref])
- Change the metric SDK to support cumulative, delta, and pass-through exporters directly.
   With these changes, cumulative and delta specific exporters are able to request the correct kind of aggregation from the SDK. ([ref])
- The `Aggregator.Checkpoint` API is renamed to `SynchronizedCopy` and adds an argument, a different `Aggregator` into which the copy is stored. ([ref])
- The `export.Aggregator` contract is that `Update()` and `SynchronizedCopy()` are synchronized with each other.
   All the aggregation interfaces (`Sum`, `LastValue`, ...) are not meant to be synchronized, as the caller is expected to synchronize aggregators at a higher level after the `Accumulator`.
   Some of the `Aggregators` used unnecessary locking and that has been cleaned up. ([ref])
- Use of `metric.Number` was replaced by `int64` now that we use `sync.Mutex` in the `MinMaxSumCount` and `Histogram` `Aggregators`. ([ref])
- Replace `AlwaysParentSample` with `ParentSample(fallback)` to match the OpenTelemetry v0.5.0 specification. ([ref])
- Rename `sdk/export/metric/aggregator` to `sdk/export/metric/aggregation`. [ref]
- Send configured headers with every request in the OTLP exporter, instead of just on connection creation. ([ref])
- Update error handling for any one off error handlers, replacing, instead, with the `global.Handle` function. ([ref])
- Rename `plugin` directory to `instrumentation` to match the OpenTelemetry specification. ([ref])
- Makes the argument order to Histogram and DDSketch `New()` consistent. ([ref])

### Removed

- `Uint64NumberKind` and related functions from the API. ([ref])
- Context arguments from `Aggregator.Checkpoint` and `Integrator.Process` as they were unused. ([ref])
- `SpanID` is no longer included in parameters for sampling decision to match the OpenTelemetry specification. ([ref])

### Fixed

- Upgrade OTLP exporter to opentelemetry-proto matching the opentelemetry-collector v0.4.0 release. ([ref])
- Allow changes to `go.sum` and `go.mod` when running dependabot tidy-up. ([ref])
- Bump github.com/stretchr/testify from 1.4.0 to 1.6.1. ([ref])
- Bump github.com/prometheus/client_golang from 1.7.0 to 1.7.1 in /exporters/metric/prometheus. ([ref])
- Bump google.golang.org/grpc from 1.29.1 to 1.30.0 in /exporters/trace/jaeger. ([ref])
- Bump google.golang.org/grpc from 1.29.1 to 1.30.0 in /exporters/trace/zipkin. ([ref])
- Bumps github.com/golang/protobuf from 1.3.2 to 1.4.2 ([ref])
- Bump github.com/stretchr/testify from 1.4.0 to 1.6.1 in /exporters/otlp ([ref])
- Bump github.com/golangci/golangci-lint from 1.25.1 to 1.27.0 in /tools ([ref])
- Bump github.com/prometheus/client_golang from 1.5.0 to 1.7.0 in /exporters/metric/prometheus ([ref])
- Bump github.com/stretchr/testify from 1.4.0 to 1.6.1 in /exporters/trace/jaeger ([ref])
- Bump github.com/benbjohnson/clock from 1.0.0 to 1.0.3 ([ref])
- Bump github.com/stretchr/testify from 1.4.0 to 1.6.1 in /exporters/trace/zipkin ([ref])
- Bump github.com/itchyny/gojq from 0.10.1 to 0.10.3 in /tools ([ref])
- Bump github.com/stretchr/testify from 1.4.0 to 1.6.1 in /exporters/metric/prometheus ([ref])
- Bump google.golang.org/grpc from 1.27.1 to 1.29.1 in /exporters/trace/zipkin ([ref])
- Bump google.golang.org/grpc from 1.27.1 to 1.29.1 in /exporters/trace/jaeger ([ref])
- Bump github.com/google/go-cmp from 0.4.0 to 0.5.0 ([ref])
- Bump github.com/google/go-cmp from 0.4.0 to 0.5.0 in /exporters/trace/jaeger ([ref])
- Bump github.com/google/go-cmp from 0.4.0 to 0.5.0 in /exporters/otlp ([ref])
- Bump google.golang.org/api from 0.20.0 to 0.28.0 in /exporters/trace/jaeger ([ref])
- Set span status from HTTP status code in the othttp instrumentation. ([ref])
- Fixed typo in push controller comment. ([ref])
- The `Aggregator` testing has been updated and cleaned. ([ref])
- `metric.Number(0)` expressions are replaced by `0` where possible. ([ref])
- Fixed `global` `handler_test.go` test failure. [ref]
- Fixed `BatchSpanProcessor.Shutdown` to wait until all spans are processed. ([ref])
- Fixed OTLP example's accidental early close of exporter. ([ref])
- Ensure zipkin exporter reads and closes response body. ([ref])
- Update instrumentation to use `api/standard` keys instead of custom keys. ([ref])
- Clean up tools and RELEASING documentation. ([ref])

## [0.6.0] - 2020-05-21

### Added

- Support for `Resource`s in the prometheus exporter. ([ref])
- New pull controller. ([ref])
- New `UpDownSumObserver` instrument. ([ref])
- OpenTelemetry collector demo. ([ref])
- New `SumObserver` instrument. ([ref])
- New `UpDownCounter` instrument. ([ref])
- New timeout `Option` and configuration function `WithTimeout` to the push controller. ([ref])
- New `api/standards` package to implement semantic conventions and standard key-value generation. ([ref])

### Changed

- Rename `Register*` functions in the metric API to `New*` for all `Observer` instruments. ([ref])
- Use `[]float64` for histogram boundaries, not `[]metric.Number`. ([ref])
- Change OTLP example to use exporter as a trace `Syncer` instead of as an unneeded `Batcher`. ([ref])
- Replace `WithResourceAttributes()` with `WithResource()` in the trace SDK. ([ref])
- The prometheus exporter now uses the new pull controller. ([ref])
- Rename `ScheduleDelayMillis` to `BatchTimeout` in the trace `BatchSpanProcessor`.([ref])
- Support use of synchronous instruments in asynchronous callbacks ([ref])
- Move `Resource` from the `Export` method parameter into the metric export `Record`. ([ref])
- Rename `Observer` instrument to `ValueObserver`. ([ref])
- The push controller now has a method (`Provider()`) to return a `metric.Provider` instead of the old `Meter` method that acted as a `metric.Provider`. ([ref])
- Replace `Measure` instrument by `ValueRecorder` instrument. ([ref])
- Rename correlation context header from `"Correlation-Context"` to `"otcorrelations"` to match the OpenTelemetry specification. 727)

### Fixed

- Ensure gRPC `ClientStream` override methods do not panic in grpctrace package. ([ref])
- Disable parts of `BatchSpanProcessor` test until a fix is found. ([ref])
- Fix `string` case in `kv` `Infer` function. ([ref])
- Fix panic in grpctrace client interceptors. ([ref])
- Refactor the `api/metrics` push controller and add `CheckpointSet` synchronization. ([ref])
- Rewrite span batch process queue batching logic. ([ref])
- Remove the push controller named Meter map. ([ref])
- Fix Histogram aggregator initial state (fix [ref]). ([ref])
- Ensure golang alpine image is running `golang-1.14` for examples. ([ref])
- Added test for grpctrace `UnaryInterceptorClient`. ([ref])
- Rearrange `api/metric` code layout. ([ref])

## [0.5.0] - 2020-05-13

### Added

- Batch `Observer` callback support. ([ref])
- Alias `api` types to root package of project. ([ref])
- Create basic `othttp.Transport` for simple client instrumentation. ([ref])
- `SetAttribute(string, interface{})` to the trace API. ([ref])
- Jaeger exporter option that allows user to specify custom http client. ([ref])
- `Stringer` and `Infer` methods to `key`s. ([ref])

### Changed

- Rename `NewKey` in the `kv` package to just `Key`. ([ref])
- Move `core` and `key` to `kv` package. ([ref])
- Make the metric API `Meter` a `struct` so the abstract `MeterImpl` can be passed and simplify implementation. ([ref])
- Rename SDK `Batcher` to `Integrator` to match draft OpenTelemetry SDK specification. ([ref])
- Rename SDK `Ungrouped` integrator to `simple.Integrator` to match draft OpenTelemetry SDK specification. ([ref])
- Rename SDK `SDK` `struct` to `Accumulator` to match draft OpenTelemetry SDK specification. ([ref])
- Move `Number` from `core` to `api/metric` package. ([ref])
- Move `SpanContext` from `core` to `trace` package. ([ref])
- Change traceparent header from `Traceparent` to `traceparent` to implement the W3C specification. ([ref])

### Fixed

- Update tooling to run generators in all submodules. ([ref])
- gRPC interceptor regexp to match methods without a service name. ([ref])
- Use a `const` for padding 64-bit B3 trace IDs. ([ref])
- Update `mockZipkin` listen address from `:0` to `127.0.0.1:0`. ([ref])
- Left-pad 64-bit B3 trace IDs with zero. ([ref])
- Propagate at least the first W3C tracestate header. ([ref])
- Remove internal `StateLocker` implementation. ([ref])
- Increase instance size CI system uses. ([ref])
- Add a `key` benchmark and use reflection in `key.Infer()`. ([ref])
- Fix internal `global` test by using `global.Meter` with `RecordBatch()`. ([ref])
- Reimplement histogram using mutex instead of `StateLocker`. ([ref])
- Switch `MinMaxSumCount` to a mutex lock implementation instead of `StateLocker`. ([ref])
- Update documentation to not include any references to `WithKeys`. ([ref])
- Correct misspelling. ([ref])
- Fix clobbering of the span context if extraction fails. ([ref])
- Bump `golangci-lint` and work around the corrupting bug. ([ref]) ([ref])

## [0.4.3] - 2020-04-24

### Added

- `Dockerfile` and `docker-compose.yml` to run example code. ([ref])
- New `grpctrace` package that provides gRPC client and server interceptors for both unary and stream connections. ([ref])
- New `api/label` package, providing common label set implementation. ([ref])
- Support for JSON marshaling of `Resources`. ([ref])
- `TraceID` and `SpanID` implementations for `Stringer` interface. ([ref])
- `RemoteAddrKey` in the othttp plugin to include the HTTP client address in top-level spans. ([ref])
- `WithSpanFormatter` option to the othttp plugin. ([ref])
- Updated README to include section for compatible libraries and include reference to the contrib repository. ([ref])
- The prometheus exporter now supports exporting histograms. ([ref])
- A `String` method to the `Resource` to return a hashable identifier for a now unique resource. ([ref])
- An `Iter` method to the `Resource` to return an array `AttributeIterator`. ([ref])
- An `Equal` method to the `Resource` test the equivalence of resources. ([ref])
- An iterable structure (`AttributeIterator`) for `Resource` attributes.

### Changed

- zipkin export's `NewExporter` now requires a `serviceName` argument to ensure this needed values is provided. ([ref])
- Pass `Resources` through the metrics export pipeline. ([ref])

### Removed

- `WithKeys` option from the metric API. ([ref])

### Fixed

- Use the `label.Set.Equivalent` value instead of an encoding in the batcher. ([ref])
- Correct typo `trace.Exporter` to `trace.SpanSyncer` in comments. ([ref])
- Use type names for return values in jaeger exporter. ([ref])
- Increase the visibility of the `api/key` package by updating comments and fixing usages locally. ([ref])
- `Checkpoint` only after `Update`; Keep records in the `sync.Map` longer. ([ref])
- Do not cache `reflect.ValueOf()` in metric Labels. ([ref])
- Batch metrics exported from the OTLP exporter based on `Resource` and labels. ([ref])
- Add error wrapping to the prometheus exporter. ([ref])
- Update the OTLP exporter batching of traces to use a unique `string` representation of an associated `Resource` as the batching key. ([ref])
- Update OTLP `SpanData` transform to only include the `ParentSpanID` if one exists. ([ref])
- Update `Resource` internal representation to uniquely and reliably identify resources. ([ref])
- Check return value from `CheckpointSet.ForEach` in prometheus exporter. ([ref])
- Ensure spans created by httptrace client tracer reflect operation structure. ([ref])
- Create a new recorder rather than reuse when multiple observations in same epoch for asynchronous instruments. [ref]
- The default port the OTLP exporter uses to connect to the OpenTelemetry collector is updated to match the one the collector listens on by default. ([ref])


## [0.4.2] - 2020-03-31

### Fixed

- Fix `pre_release.sh` to update version in `sdk/opentelemetry.go`. ([ref])
- Fix time conversion from internal to OTLP in OTLP exporter. ([ref])

## [0.4.1] - 2020-03-31

### Fixed

- Update `tag.sh` to create signed tags. ([ref])

## [0.4.0] - 2020-03-30

### Added

- New API package `api/metric/registry` that exposes a `MeterImpl` wrapper for use by SDKs to generate unique instruments. ([ref])
- Script to verify examples after a new release. ([ref])

### Removed

- The dogstatsd exporter due to lack of support.
   This additionally removes support for statsd. ([ref])
- `LabelSet` from the metric API.
   This is replaced by a `[]core.KeyValue` slice. ([ref])
- `Labels` from the metric API's `Meter` interface. ([ref])

### Changed

- The metric `export.Labels` became an interface which the SDK implements and the `export` package provides a simple, immutable implementation of this interface intended for testing purposes. ([ref])
- Renamed `internal/metric.Meter` to `MeterImpl`. ([ref])
- Renamed `api/global/internal.obsImpl` to `asyncImpl`. ([ref])

### Fixed

- Corrected missing return in mock span. ([ref])
- Update License header for all source files to match CNCF guidelines and include a test to ensure it is present. ([ref]) ([ref])
- Update to v0.3.0 of the OTLP in the OTLP exporter. ([ref])
- Update pre-release script to be compatible between GNU and BSD based systems. ([ref])
- Add a `RecordBatch` benchmark. ([ref])
- Moved span transforms of the OTLP exporter to the internal package. ([ref])
- Build both go-1.13 and go-1.14 in circleci to test for all supported versions of Go. ([ref])
- Removed unneeded allocation on empty labels in OLTP exporter. ([ref])
- Update `BatchedSpanProcessor` to process the queue until no data but respect max batch size. ([ref])
- Update project documentation godoc.org links to pkg.go.dev. ([ref])

## [0.3.0] - 2020-03-21

This is a first official beta release, which provides almost fully complete metrics, tracing, and context propagation functionality.
There is still a possibility of breaking changes.

### Added

- Add `Observer` metric instrument. ([ref])
- Add global `Propagators` functionality to enable deferred initialization for propagators registered before the first Meter SDK is installed. ([ref])
- Simplified export setup pipeline for the jaeger exporter to match other exporters. ([ref])
- The zipkin trace exporter. ([ref])
- The OTLP exporter to export metric and trace telemetry to the OpenTelemetry collector. ([ref]) ([ref]) ([ref])
- The `StatusMessage` field was add to the trace `Span`. ([ref])
- Context propagation in OpenTracing bridge in terms of OpenTelemetry context propagation. ([ref])
- The `Resource` type was added to the SDK. ([ref])
- The global API now supports a `Tracer` and `Meter` function as shortcuts to getting a global `*Provider` and calling these methods directly. ([ref])
- The metric API now defines a generic `MeterImpl` interface to support general purpose `Meter` construction.
   Additionally, `SyncImpl` and `AsyncImpl` are added to support general purpose instrument construction. ([ref])
- A metric `Kind` is added to represent the `MeasureKind`, `ObserverKind`, and `CounterKind`. ([ref])
- Scripts to better automate the release process. ([ref])

### Changed

- Default to to use `AlwaysSampler` instead of `ProbabilitySampler` to match OpenTelemetry specification. ([ref])
- Renamed `AlwaysSampleSampler` to `AlwaysOnSampler` in the trace API. ([ref])
- Renamed `NeverSampleSampler` to `AlwaysOffSampler` in the trace API. ([ref])
- The `Status` field of the `Span` was changed to `StatusCode` to disambiguate with the added `StatusMessage`. ([ref])
- Updated the trace `Sampler` interface conform to the OpenTelemetry specification. ([ref])
- Rename metric API `Options` to `Config`. ([ref])
- Rename metric `Counter` aggregator to be `Sum`. ([ref])
- Unify metric options into `Option` from instrument specific options. ([ref])
- The trace API's `TraceProvider` now support `Resource`s. ([ref])
- Correct error in zipkin module name. ([ref])
- The jaeger trace exporter now supports `Resource`s. ([ref])
- Metric SDK now supports `Resource`s.
   The `WithResource` option was added to configure a `Resource` on creation and the `Resource` method was added to the metric `Descriptor` to return the associated `Resource`. ([ref])
- Replace `ErrNoLastValue` and `ErrEmptyDataSet` by `ErrNoData` in the metric SDK. ([ref])
- The stdout trace exporter now supports `Resource`s. ([ref])
- The metric `Descriptor` is now included at the API instead of the SDK. ([ref])
- Replace `Ordered` with an iterator in `export.Labels`. ([ref])

### Removed

- The vendor specific Stackdriver. It is now hosted on 3rd party vendor infrastructure. ([ref])
- The `Unregister` method for metric observers as it is not in the OpenTelemetry specification. ([ref])
- `GetDescriptor` from the metric SDK. ([ref])
- The `Gauge` instrument from the metric API. ([ref])

### Fixed

- Make histogram aggregator checkpoint consistent. ([ref])
- Update README with import instructions and how to build and test. ([ref])
- The default label encoding was updated to be unique. ([ref])
- Use `NewRoot` in the othttp plugin for public endpoints. ([ref])
- Fix data race in `BatchedSpanProcessor`. ([ref])
- Skip test-386 for Mac OS 10.15.x (Catalina and upwards). [ref]
- Use a variable-size array to represent ordered labels in maps. ([ref])
- Update the OTLP protobuf and update changed import path. ([ref])
- Use `StateLocker` implementation in `MinMaxSumCount`. ([ref])
- Eliminate goroutine leak in histogram stress test. ([ref])
- Update OTLP exporter with latest protobuf. ([ref])
- Add filters to the othttp plugin. ([ref])
- Provide an implementation of the `Header*` filters that do not depend on Go 1.14. ([ref])
- Encode labels once during checkpoint.
   The checkpoint function is executed in a single thread so we can do the encoding lazily before passing the encoded version of labels to the exporter.
   This is a cheap and quick way to avoid encoding the labels on every collection interval. ([ref])
- Run coverage over all packages in `COVERAGE_MOD_DIR`. ([ref])

## [0.2.3] - 2020-03-04

### Added

- `RecordError` method on `Span`s in the trace API to Simplify adding error events to spans. ([ref])
- Configurable push frequency for exporters setup pipeline. ([ref])

### Changed

- Rename the `exporter` directory to `exporters`.
   The `go.opentelemetry.io/otel/exporter/trace/jaeger` package was mistakenly released with a `v1.0.0` tag instead of `v0.1.0`.
   This resulted in all subsequent releases not becoming the default latest.
   A consequence of this was that all `go get`s pulled in the incompatible `v0.1.0` release of that package when pulling in more recent packages from other otel packages.
   Renaming the `exporter` directory to `exporters` fixes this issue by renaming the package and therefore clearing any existing dependency tags.
   Consequentially, this action also renames *all* exporter packages. ([ref])

### Removed

- The `CorrelationContextHeader` constant in the `correlation` package is no longer exported. ([ref])

## [0.2.2] - 2020-02-27

### Added

- `HTTPSupplier` interface in the propagation API to specify methods to retrieve and store a single value for a key to be associated with a carrier. ([ref])
- `HTTPExtractor` interface in the propagation API to extract information from an `HTTPSupplier` into a context. ([ref])
- `HTTPInjector` interface in the propagation API to inject information into an `HTTPSupplier.` ([ref])
- `Config` and configuring `Option` to the propagator API. ([ref])
- `Propagators` interface in the propagation API to contain the set of injectors and extractors for all supported carrier formats. ([ref])
- `HTTPPropagator` interface in the propagation API to inject and extract from an `HTTPSupplier.` ([ref])
- `WithInjectors` and `WithExtractors` functions to the propagator API to configure injectors and extractors to use. ([ref])
- `ExtractHTTP` and `InjectHTTP` functions to apply configured HTTP extractors and injectors to a passed context. ([ref])
- Histogram aggregator. ([ref])
- `DefaultPropagator` function and have it return `trace.TraceContext` as the default context propagator. ([ref])
- `AlwaysParentSample` sampler to the trace API. ([ref])
- `WithNewRoot` option function to the trace API to specify the created span should be considered a root span. ([ref])


### Changed

- Renamed `WithMap` to `ContextWithMap` in the correlation package. ([ref])
- Renamed `FromContext` to `MapFromContext` in the correlation package. ([ref])
- Move correlation context propagation to correlation package. ([ref])
- Do not default to putting remote span context into links. ([ref])
- Propagators extrac
- `Tracer.WithSpan` updated to accept `StartOptions`. ([ref])
- Renamed `MetricKind` to `Kind` to not stutter in the type usage. ([ref])
- Renamed the `export` package to `metric` to match directory structure. ([ref])
- Rename the `api/distributedcontext` package to `api/correlation`. ([ref])
- Rename the `api/propagators` package to `api/propagation`. ([ref])
- Move the propagators from the `propagators` package into the `trace` API package. ([ref])
- Update `Float64Gauge`, `Int64Gauge`, `Float64Counter`, `Int64Counter`, `Float64Measure`, and `Int64Measure` metric methods to use value receivers instead of pointers. ([ref])
- Moved all dependencies of tools package to a tools directory. ([ref])

### Removed

- Binary propagators. ([ref])
- NOOP propagator. ([ref])

### Fixed

- Upgraded `github.com/golangci/golangci-lint` from `v1.21.0` to `v1.23.6` in `tools/`. ([ref])
- Fix a possible nil-dereference crash ([ref])
- Correct comments for `InstallNewPipeline` in the stdout exporter. ([ref])
- Correct comments for `InstallNewPipeline` in the dogstatsd exporter. ([ref])
- Correct comments for `InstallNewPipeline` in the prometheus exporter. ([ref])
- Initialize `onError` based on `Config` in prometheus exporter. ([ref])
- Correct module name in prometheus exporter README. ([ref])
- Removed tracer name prefix from span names. ([ref])
- Fix `aggregator_test.go` import package comment. ([ref])
- Improved detail in stdout exporter. ([ref])
- Fix a dependency issue (generate target should depend on stringer, not lint target) in Makefile. ([ref])
- Reorders the Makefile targets within `precommit` target so we generate files and build the code before doing linting, so we can get much nicer errors about syntax errors from the compiler. ([ref])
- Reword function documentation in gRPC plugin. ([ref])
- Send the `span.kind` tag to Jaeger from the jaeger exporter. ([ref])
- Fix `metadataSupplier` in the jaeger exporter to overwrite the header if existing instead of appending to it. ([ref])
- Upgraded to Go 1.13 in CI. ([ref])
- Correct opentelemetry.io URL in trace SDK documentation. ([ref])
- Refactored reference counting logic in SDK determination of stale records. ([ref])
- Add call to `runtime.Gosched` in instrument `acquireHandle` logic to not block the collector. ([ref])

## [0.2.1.1] - 2020-01-13

### Fixed

- Use stateful batcher on Prometheus exporter fixing regresion introduced in [ref]. ([ref])

## [0.2.1] - 2020-01-08

### Added

- Global meter forwarding implementation.
   This enables deferred initialization for metric instruments registered before the first Meter SDK is installed. ([ref])
- Global trace forwarding implementation.
   This enables deferred initialization for tracers registered before the first Trace SDK is installed. ([ref])
- Standardize export pipeline creation in all exporters. ([ref])
- A testing, organization, and comments for 64-bit field alignment. ([ref])
- Script to tag all modules in the project. ([ref])

### Changed

- Renamed `propagation` package to `propagators`. ([ref])
- Renamed `B3Propagator` propagator to `B3`. ([ref])
- Renamed `TextFormatPropagator` propagator to `TextFormat`. ([ref])
- Renamed `BinaryPropagator` propagator to `Binary`. ([ref])
- Renamed `BinaryFormatPropagator` propagator to `BinaryFormat`. ([ref])
- Renamed `NoopTextFormatPropagator` propagator to `NoopTextFormat`. ([ref])
- Renamed `TraceContextPropagator` propagator to `TraceContext`. ([ref])
- Renamed `SpanOption` to `StartOption` in the trace API. ([ref])
- Renamed `StartOptions` to `StartConfig` in the trace API. ([ref])
- Renamed `EndOptions` to `EndConfig` in the trace API. ([ref])
- `Number` now has a pointer receiver for its methods. ([ref])
- Renamed `CurrentSpan` to `SpanFromContext` in the trace API. ([ref])
- Renamed `SetCurrentSpan` to `ContextWithSpan` in the trace API. ([ref])
- Renamed `Message` in Event to `Name` in the trace API. ([ref])
- Prometheus exporter no longer aggregates metrics, instead it only exports them. ([ref])
- Renamed `HandleImpl` to `BoundInstrumentImpl` in the metric API. ([ref])
- Renamed `Float64CounterHandle` to `Float64CounterBoundInstrument` in the metric API. ([ref])
- Renamed `Int64CounterHandle` to `Int64CounterBoundInstrument` in the metric API. ([ref])
- Renamed `Float64GaugeHandle` to `Float64GaugeBoundInstrument` in the metric API. ([ref])
- Renamed `Int64GaugeHandle` to `Int64GaugeBoundInstrument` in the metric API. ([ref])
- Renamed `Float64MeasureHandle` to `Float64MeasureBoundInstrument` in the metric API. ([ref])
- Renamed `Int64MeasureHandle` to `Int64MeasureBoundInstrument` in the metric API. ([ref])
- Renamed `Release` method for bound instruments in the metric API to `Unbind`. ([ref])
- Renamed `AcquireHandle` method for bound instruments in the metric API to `Bind`. ([ref])
- Renamed the `File` option in the stdout exporter to `Writer`. ([ref])
- Renamed all `Options` to `Config` for all metric exports where this wasn't already the case.

### Fixed

- Aggregator import path corrected. ([ref])
- Correct links in README. ([ref])
- The README was updated to match latest code changes in its examples. ([ref])
- Don't capitalize error statements. ([ref])
- Fix ignored errors. ([ref])
- Fix ambiguous variable naming. ([ref])
- Removed unnecessary type casting. ([ref])
- Use named parameters. ([ref])
- Updated release schedule. ([ref])
- Correct http-stackdriver example module name. ([ref])
- Removed the `http.request` span in `httptrace` package. ([ref])
- Add comments in the metrics SDK ([ref])
- Initialize checkpoint when creating ddsketch aggregator to prevent panic when merging into a empty one. ([ref]) ([ref])
- Add documentation of compatible exporters in the README. ([ref])
- Typo fix. ([ref])
- Simplify span check logic in SDK tracer implementation. ([ref])

## [0.2.0] - 2019-12-03

### Added

- Unary gRPC tracing example. ([ref])
- Prometheus exporter. ([ref])
- Dogstatsd metrics exporter. ([ref])

### Changed

- Rename `MaxSumCount` aggregation to `MinMaxSumCount` and add the `Min` interface for this aggregation. ([ref])
- Rename `GetMeter` to `Meter`. ([ref])
- Rename `HTTPTraceContextPropagator` to `TraceContextPropagator`. ([ref])
- Rename `HTTPB3Propagator` to `B3Propagator`. ([ref])
- Rename `HTTPTraceContextPropagator` to `TraceContextPropagator`. ([ref])
- Move `/global` package to `/api/global`. ([ref])
- Rename `GetTracer` to `Tracer`. ([ref])

### Removed

- `SetAttribute` from the `Span` interface in the trace API. ([ref])
- `AddLink` from the `Span` interface in the trace API. ([ref])
- `Link` from the `Span` interface in the trace API. ([ref])

### Fixed

- Exclude example directories from coverage report. ([ref])
- Lint make target now implements automatic fixes with `golangci-lint` before a second run to report the remaining issues. ([ref])
- Drop `GO111MODULE` environment variable in Makefile as Go 1.13 is the project specified minimum version and this is environment variable is not needed for that version of Go. ([ref])
- Run the race checker for all test. ([ref])
- Redundant commands in the Makefile are removed. ([ref])
- Split the `generate` and `lint` targets of the Makefile. ([ref])
- Renames `circle-ci` target to more generic `ci` in Makefile. ([ref])
- Add example Prometheus binary to gitignore. ([ref])
- Support negative numbers with the `MaxSumCount`. ([ref])
- Resolve race conditions in `push_test.go` identified in [ref]. ([ref])
- Use `/usr/bin/env bash` as a shebang in scripts rather than `/bin/bash`. ([ref])
- Trace benchmark now tests both `AlwaysSample` and `NeverSample`.
   Previously it was testing `AlwaysSample` twice. ([ref])
- Trace benchmark now uses a `[]byte` for `TraceID` to fix failing test. ([ref])
- Added a trace benchmark to test variadic functions in `setAttribute` vs `setAttributes` ([ref])
- The `defaultkeys` batcher was only using the encoded label set as its map key while building a checkpoint.
   This allowed distinct label sets through, but any metrics sharing a label set could be overwritten or merged incorrectly.
   This was corrected. ([ref])


## [0.1.2] - 2019-11-18

### Fixed

- Optimized the `simplelru` map for attributes to reduce the number of allocations. ([ref])
- Removed unnecessary unslicing of parameters that are already a slice. ([ref])

## [0.1.1] - 2019-11-18

This release contains a Metrics SDK with stdout exporter and supports basic aggregations such as counter, gauges, array, maxsumcount, and ddsketch.

### Added

- Metrics stdout export pipeline. ([ref])
- Array aggregation for raw measure metrics. ([ref])
- The core.Value now have a `MarshalJSON` method. ([ref])

### Removed

- `WithService`, `WithResources`, and `WithComponent` methods of tracers. ([ref])
- Prefix slash in `Tracer.Start()` for the Jaeger example. ([ref])

### Changed

- Allocation in LabelSet construction to reduce GC overhead. ([ref])
- `trace.WithAttributes` to append values instead of replacing ([ref])
- Use a formula for tolerance in sampling tests. ([ref])
- Move export types into trace and metric-specific sub-directories. ([ref])
- `SpanKind` back to being based on an `int` type. ([ref])

### Fixed

- URL to OpenTelemetry website in README. ([ref])
- Name of othttp default tracer. ([ref])
- `ExportSpans` for the stackdriver exporter now handles `nil` context. ([ref])
- CI modules cache to correctly restore/save from/to the cache. ([ref])
- Fix metric SDK race condition between `LoadOrStore` and the assignment `rec.recorder = i.meter.exporter.AggregatorFor(rec)`. ([ref])
- README now reflects the new code structure introduced with these changes. ([ref])
- Make the basic example work. ([ref])

## [0.1.0] - 2019-11-04

This is the first release of open-telemetry go library.
It contains api and sdk for trace and meter.

### Added

- Initial OpenTelemetry trace and metric API prototypes.
- Initial OpenTelemetry trace, metric, and export SDK packages.
- A wireframe bridge to support compatibility with OpenTracing.
- Example code for a basic, http-stackdriver, http, jaeger, and named tracer setup.
- Exporters for Jaeger, Stackdriver, and stdout.
- Propagators for binary, B3, and trace-context protocols.
- Project information and guidelines in the form of a README and CONTRIBUTING.
- Tools to build the project and a Makefile to automate the process.
- Apache-2.0 license.
- CircleCI build CI manifest files.
- CODEOWNERS file to track owners of this project.


[Unreleased]: [ref]
[0.20.0]: [ref]
[0.19.0]: [ref]
[0.18.0]: [ref]
[0.17.0]: [ref]
[0.16.0]: [ref]
[0.15.0]: [ref]
[0.14.0]: [ref]
[0.13.0]: [ref]
[0.12.0]: [ref]
[0.11.0]: [ref]
[0.10.0]: [ref]
[0.9.0]: [ref]
[0.8.0]: [ref]
[0.7.0]: [ref]
[0.6.0]: [ref]
[0.5.0]: [ref]
[0.4.3]: [ref]
[0.4.2]: [ref]
[0.4.1]: [ref]
[0.4.0]: [ref]
[0.3.0]: [ref]
[0.2.3]: [ref]
[0.2.2]: [ref]
[0.2.1.1]: [ref]
[0.2.1]: [ref]
[0.2.0]: [ref]
[0.1.2]: [ref]
[0.1.1]: [ref]
[0.1.0]: [ref]
