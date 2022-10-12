# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/) and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

NOTE: As semantic versioning states all 0.y.z releases can contain breaking changes in API (flags, grpc API, any backward compatibility)

We use *breaking :warning:* to mark changes that are not backward compatible (relates only to v0.y.z releases.)

## Unreleased

- [[ref]]([ref]) Build with Go 1.19.

### Fixed
- [[ref]]([ref]) Receive: Log labels correctly in writer debug messages.
- [[ref]]([ref]) Receive: Fix recreating already pruned tenants.
- [[ref]]([ref]) Store: Upgrade minio-go/v7 to fix panic caused by leaked goroutines.
- [[ref]]([ref]) Compact: Fix crash in GatherNoCompactionMarkFilter.NoCompactMarkedBlocks.
- [[ref]]([ref]) Compact: Enable metadata cache.

### Added
* [[ref]]([ref]) Query: add `--grpc-compression` flag that controls the compression used in gRPC client. With the flag it is now possible to compress the traffic between Query and StoreAPI nodes - you get lower network usage in exchange for a bit higher CPU/RAM usage.
- [[ref]]([ref]) Query Frontend: Add sharded queries metrics.
- [[ref]]([ref]) Query Frontend: Introduce new optional parameters (`query-range.min-split-interval`, `query-range.max-split-interval`, `query-range.horizontal-shards`) to implement more dynamic horizontal query splitting.
- [[ref]]([ref]) Store: Add metric `thanos_bucket_store_empty_postings_total` for number of empty postings when fetching series.
- [[ref]]([ref]) Compactor: Support disable block viewer UI.
- [[ref]]([ref]) Query Frontend/Store: Add support connecting to redis using TLS.
- [[ref]]([ref]) Store: Support disable block viewer UI.
- [[ref]]([ref]) Tracing: Add OpenTelemetry Protocol exporter.
- [[ref]]([ref]) Objstore: Support specifying S3 storage class.

### Changed

- [[ref]]([ref]) Query: Use k-way merging for the proxying logic. The proxying sub-system now uses much less resources (~25-80% less CPU usage, ~30-50% less RAM usage according to our benchmarks). Reduces query duration by a few percent on queries with lots of series.
- [[ref]]([ref]) Compact: update `--debug.accept-malformed-index` flag to apply to downsampling. Previously the flag only applied to compaction, and fatal errors would still occur when downsampling was attempted.
- [[ref]]([ref]) Objstore: Update objstore to latest version which includes a refactored Azure Storage Account implementation with a new SDK.
- [[ref]]([ref]) Store: Remove hardcoded labels in shard matcher.
- [[ref]]([ref]) Query: Inject unshardable le label in query analyzer.
- [[ref]]([ref]) Receive: Make active/head series limiting configuration per tenant by adding it to new limiting config.
- [[ref]]([ref]) Tracing: Change Jaeger exporter from OpenTracing to OpenTelemetry. *Options `RPC Metrics`, `Gen128Bit` and `Disabled` are now deprecated and won't have any effect when set :warning:.*
- [[ref]]([ref]) *: Upgrade Prometheus to v2.39.0.
- [[ref]]([ref]) *: Upgrade Prometheus to v2.39.1.

### Removed

## [v0.28.1](https://code.example.com/thanos-io/thanos/tree/release-0.28) - 2022.10.06

### Fixed

- [[ref]]([ref]) Store: Upgrade minio-go/v7 to fix panic caused by leaked goroutines.

## [v0.28.0](https://code.example.com/thanos-io/thanos/tree/release-0.28) - 2022.08.26

### Fixed
- [[ref]]([ref]) Receive: Handle exemplar storage errors as conflict error.
- [[ref]]([ref]) Query: Set struct return by query API alerts same as prometheus API.
- [[ref]]([ref]) Query/Receiver: Fix querying exemplars from multi-tenant receivers.
- [[ref]]([ref]) Query: Fix data race between Respond() and query/queryRange functions. Fixes [[ref]]([ref]).

### Added

- [[ref]]([ref]) Sidecar: Added `--prometheus.get_config_interval` and `--prometheus.get_config_timeout` allowing to configure parameters for getting Prometheus config.
- [[ref]]([ref]) HTTP metrics: export number of in-flight HTTP requests.
- [[ref]]([ref]) Receive: Export metrics regarding size of remote write requests.
- [[ref]]([ref]) Receive: Automatically remove stale tenants.
- [[ref]]([ref]) Receive: Add new tenant metrics to example dashboard.
- [[ref]]([ref]) Compact/Store: Added `--block-files-concurrency` allowing to configure number of go routines for downloading and uploading block files during compaction.
- [[ref]]([ref]) Receive: Expose TSDB stats as metrics for all tenants.
- [[ref]]([ref]) Compact: Added `--compact.blocks-fetch-concurrency` allowing to configure number of goroutines for downloading blocks during compactions.
- [[ref]]([ref]) Query: Expose endpoint info timeout as a hidden flag `--endpoint.info-timeout`.
- [[ref]]([ref]) Receive: Add per request limits for remote write. Added four new hidden flags `--receive.write-request-limits.max-size-bytes`, `--receive.write-request-limits.max-series`, `--receive.write-request-limits.max-samples` and `--receive.write-request-limits.max-concurrency` for limiting requests max body size, max amount of series, max amount of samples and max amount of concurrent requests.
- [[ref]]([ref]) Receive: Meta-monitoring based active series limiting (experimental). This mode is only available if Receiver is in Router or RouterIngestor mode, and config is provided. Added four new hidden flags `receive.tenant-limits.max-head-series` for the max active series for the tenant, `receive.tenant-limits.meta-monitoring-url` for the Meta-monitoring URL, `receive.tenant-limits.meta-monitoring-query` for specifying the PromQL query to execute and `receive.tenant-limits.meta-monitoring-client` for specifying HTTP client configs.
- [[ref]]([ref]) Query: Added `--query.active-query-path` flag, allowing the user to configure the directory to create an active query tracking file, `queries.active`, for different resolution.
- [[ref]]([ref]) Receive: Added experimental support to enable chunk write queue via `--tsdb.write-queue-size` flag.
- [[ref]]([ref]) Receive: Add support for gRPC compression with snappy.
- [[ref]]([ref]) Receive: Validate labels in write requests.
- [[ref]]([ref]) Mixin: Add Alert ThanosQueryOverload to Mixin.
- [[ref]]([ref]) Query/Query Frontend: Implement vertical sharding at query frontend for range queries.
- [[ref]]([ref]) Query Frontend: Support instant query vertical sharding.
- [[ref]]([ref]) Compact: Skip erroneous empty non `*AggrChunk` chunks during 1h downsampling of 5m resolution blocks.
- [[ref]]([ref]) Query: Support custom lookback delta from request in query api.
- [[ref]]([ref]) Receive: Allow remote write request limits to be defined per file and tenant.

### Changed

- [[ref]]([ref]) Promclient: Ignore 405 status codes for Prometheus buildVersion requests.
- [[ref]]([ref]) Azure: Reduce memory usage by not buffering file downloads entirely in memory.
- [[ref]]([ref]) Update Prometheus deps to v2.36.2.
- [[ref]]([ref]) Update Prometheus deps to v2.37.0.
- [[ref]]([ref]) Store: Improve index header reading performance by sorting values first.
- [[ref]]([ref]) Store: Filter external labels from matchers on LabelValues/LabelNames to improve performance.

## [v0.27.0](https://code.example.com/thanos-io/thanos/tree/release-0.27) - 2022.07.05

### Fixed
- [[ref]]([ref]) Receive: Fix deadlock on interrupt in routerOnly mode.
- [[ref]]([ref]) Store: fix groupcache handling of slashes.
- [[ref]]([ref]) Receive: Fix Ketama hashring replication consistency.

### Added

- [[ref]]([ref]) Thanos Object Store: Add the `prefix` option to buckets.
- [[ref]]([ref]) S3: Add option to force DNS style lookup.
- [[ref]]([ref]) Cache: Add cache metrics to groupcache.
- [[ref]]([ref]) Receive: Add relabeling support.
- [[ref]]([ref]) Receive: Add support for consistent hashrings.
- [[ref]]([ref]) Receive: Implement api/v1/status/tsdb.

### Changed

- [[ref]]([ref]) Query: Close() after using query. This should reduce bumps in memory allocations.
- [[ref]]([ref]) Ruler: *Breaking if you have not set this value (`--eval-interval`) yourself and rely on that value. :warning:*. Change the default evaluation interval from 30s to 1 minute in order to be compliant with Prometheus alerting compliance specification: https://github.com/prometheus/compliance/blob/main/alert_generator/specification.md#executing-an-alerting-rule.

### Removed

- [[ref]]([ref]) Compactor: Remove an unused flag `--block-sync-concurrency`.

## [v0.26.0](https://code.example.com/thanos-io/thanos/tree/release-0.26) - 2022.05.05

### Fixed
- [[ref]]([ref]) Blocks: Use correct separators for filesystem paths and object storage paths respectively.
- [[ref]]([ref]) Query: Ignore cache on queries with deduplication off.
- [[ref]]([ref]) Reloader: Force trigger reload when config rollbacked.

### Added

- [[ref]]([ref]) Query Frontend: Add `--query-frontend.forward-header` flag, forward headers to downstream querier.
- [[ref]]([ref]) Querier: Expose Query and QueryRange APIs through GRPC.
- [[ref]]([ref]) Add support for [ppc64le](https://en.wikipedia.org/wiki/Ppc64).

### Changed

- [[ref]]([ref]) Tracing: Chanced client for Stackdriver which deprecated "type: STACKDRIVER" in tracing YAML configuration. Use `type: GOOGLE_CLOUD` instead (`STACKDRIVER` type remains for backward compatibility).
- [[ref]]([ref]) All: Upgraded the TLS version from TLS1.2 to TLS1.3.
- [[ref]]([ref]) Rule: Add ruler labels as external labels in stateless ruler mode.
- [[ref]]([ref]) Cache: Add timeout for groupcache's fetch operation.
- [[ref]]([ref]) Tools: Thanos tools bucket downsample is now running continously.
- [[ref]]([ref]) Tools: Bucket verify tool ignores blocks with deletion markers.
- [[ref]]([ref]) Query: Promote negative offset and `@` modifier to stable features as per Prometheus [[ref]]([ref]).
- [[ref]]([ref]) InfoAPI: Set store API unavailable when stores are not ready.
- [[ref]]([ref]) Update Prometheus deps v2.33.5.
- [[ref]]([ref]) DNS: Fix miekgdns resolver to work with CNAME records too.

### Removed

- [[ref]]([ref]) UI: Remove old Prometheus UI.

## [v0.25.2](https://code.example.com/thanos-io/thanos/tree/release-0.25) - 2022.03.24

### Fixed

- [[ref]]([ref]) Exemplars: Return empty data instead of `nil` if no data available.
- [[ref]]([ref]) Store: Fix data race in advertised label set in bucket store.
- [[ref]]([ref]) Ruler: Make ruler use the correct WAL directory.

## [v0.25.1](https://code.example.com/thanos-io/thanos/tree/release-0.25) - 2022.03.09

The binaries published with this release are built with Go1.17.8 to avoid [CVE-2022-24921](https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2022-24921).

### Fixed

- [[ref]]([ref]) Rebuild Thanos for v0.25.1 with Go 1.17.8

## [v0.25.0](https://code.example.com/thanos-io/thanos/tree/release-0.25) - 2022.02.23

### Added

- [[ref]]([ref]) Receive: option to extract tenant from client certificate
- [[ref]]([ref]) Block: Do not upload DebugMeta files to obj store.
- [[ref]]([ref]) Compactor, Store, Tools: Loading block metadata now only filters out duplicates within a source (or compaction group if replica labels are configured), and does so in parallel over sources.
- [[ref]]([ref]) S3: Create an empty map in the case SSE-KMS is used and no KMSEncryptionContext is passed.
- [[ref]]([ref]) Tools `tools bucket ls`: Added a new flag `exclude-delete` to exclude blocks marked for deletion.
- [[ref]]([ref]) Compactor: Added tracing support for compaction.
- [[ref]]([ref]) Compactor: Add flag --max-time / --min-time to filter blocks that are ready to be compacted.
- [[ref]]([ref]) Tracing: add `traceid_128bit` support for jaeger.
- [[ref]]([ref]) Query: add initial query pushdown for a subset of aggregations. Can be enabled with `--enable-feature=query-pushdown` on Thanos Query.
- [[ref]]([ref]) Cache: Support redis cache backend.
- [[ref]]([ref]) Store: Support tls_config configuration for the s3 minio client.
- [[ref]]([ref]) Store: Support tls_config configuration for connecting with Azure storage.
- [[ref]]([ref]) COS: Support `endpoint` configuration for vpc internal endpoint.
- [[ref]]([ref]) Compactor: Adding minimum retention flag validation for downsampling retention.
- [[ref]]([ref]) S3: Add a pure AWS-SDK auth for S3 storage.
- [[ref]]([ref]) Query: Add matcher support to Rules endpoint.
- [[ref]]([ref]) Bucket replicate: Added flag `--ignore-marked-for-deletion` to avoid replication of blocks with the deletion mark.
- [[ref]]([ref]) Receive: Add tenant tag for tracing spans.
- [[ref]]([ref]) Rule: Added ability to specify multiple remote write targets.
- [[ref]]([ref]) Store: Add Groupcache as a cache backend.

### Changed

- [[ref]]([ref]) UI: Improve graph color.
- [[ref]]([ref]) UI: Optimize Target, Alert and Service Discovery page and on each of them add a search bar.
- [[ref]]([ref]) Store: Make `queryStats` log with human-readable format.

### Fixed

- [[ref]]([ref]) UI: Filter block rows in bucket UI according to searched block ID.
- [[ref]]([ref]) Prober: Decrease 'changing probe status' log spamming.
- [[ref]]([ref]) Tracing: Fixing force tracing with Jaeger.
- [[ref]]([ref]) Bucket verify: Fixed bug causing wrong number of blocks to be checked.
- [[ref]]([ref]) UI: Show 'minus' icon and add tooltip when store min / max time is not available.
- [[ref]]([ref]) Mixin: adhere to RFC 1123 compatible component naming.
- [[ref]]([ref]) Tools `thanos bucket inspect`: Fix time formatting.
- [[ref]]([ref]) COS: Support multi-part upload, fix upload issue when index size is larger than 5GB.
- [[ref]]([ref]) Query: Set default times for `query_exemplars` API.
- [[ref]]([ref]) Store: Fix race condition in filesystem client's `Delete()`.

## [v0.24.0](https://code.example.com/thanos-io/thanos/tree/release-0.24) - 2021.12.22

### Added

- [[ref]]([ref]) Build: Upgrade to `bingo v0.5.2` and implements `gotesplit` to allow for parallelism in our GitHub e2e tests.
- [[ref]]([ref]) Tools `thanos bucket inspect`: Add flag `--output` to provide output method (table,csv,tsv).
- [[ref]]([ref]) Query: *breaking :warning:* Add `--endpoint` flag to the querier. The `--store` flag will eventually be replaced.
- [[ref]]([ref]) Azure: Support authentication using user-assigned managed identity
- [[ref]]([ref]) Query: Add `exemplar.partial-response` flag to control partial response.
- [[ref]]([ref]) Query: Add `enable-feature` flag to enable negative offsets and `@` modifier, similar to Prometheus.
- [[ref]]([ref]) Query: Add cache name to tracing spans.
- [[ref]]([ref]) Store: Add metric to capture timestamp of the last loaded block.
- [[ref]]([ref]) S3: Add capability to use custom AWS STS Endpoint.
- [[ref]]([ref]) Compactor: add `block-viewer.global.sync-block-timeout` flag to set the timeout of synchronization block metas.
- [[ref]]([ref]) Compactor: added Prometheus metrics for tracking the progress of compaction and downsampling.
- [[ref]]([ref]) UI: add mark deletion and no compaction to the Block UI.
- [[ref]]([ref]) UI: add filter compaction level to the Block UI.
- [[ref]]([ref]) Rule: add stateless mode to ruler according to https://thanos.io/tip/proposals-done/202005-scalable-rule-storage.md/. Continue [ref]
- [[ref]]([ref]) Sidecar: add `--prometheus.http-client` and `--prometheus.http-client-file` flag for sidecar to connect Prometheus with basic auth or TLS.
- [[ref]]([ref]) Query: add `--alert.query-url` which is used in the user interface for rules/alerts pages. By default the HTTP listen address is used for this URL.
- [[ref]]([ref]) Mixin: Add Query Frontend Grafana dashboard.
- [[ref]]([ref]) Compactor: added Prometheus metric for tracking the progress of retention.
- [[ref]]([ref]) Query: Add `--endpoint-strict` flag to statically configure Thanos API server endpoints. It is similar to `--store-strict` but supports passing any Thanos gRPC APIs: StoreAPI, MetadataAPI, RulesAPI, TargetsAPI and ExemplarsAPI.
- [[ref]]([ref]) Rule: Support ruleGroup limit introduced by Prometheus v2.31.0.
- [[ref]]([ref]) Query: Add validation for querier address flags.

### Fixed

- [[ref]]([ref]) Sidecar, Mixin: Rename `ThanosSidecarUnhealthy` to `ThanosSidecarNoConnectionToStartedPrometheus`; Remove `ThanosSidecarPrometheusDown` alert; Remove unused `thanos_sidecar_last_heartbeat_success_time_seconds` metrics.
- [[ref]]([ref]) Fetcher: Fix discovered data races.
- [[ref]]([ref]) Query: Fix possible panic on stores endpoint.
- [[ref]]([ref]) Store: validate block sync concurrency parameter.
- [[ref]]([ref]) Examples: Fix the interactive test for MacOS users.
- [[ref]]([ref]) Store: Fix data race in BucketedBytes pool.
- [[ref]]([ref]) Query Frontend: Add "X-Request-ID" field and other fields to start call log.
- [[ref]]([ref]) Store: Fix panic when the application is stopped.
- [[ref]]([ref]) Query: Fix data race in exemplars server.
- [[ref]]([ref]) Query: Fix data race in metadata, rules, and targets servers.
- [[ref]]([ref]) Query: Fix deadlock in endpointset.
- [[ref]]([ref]) Azure: Only create an http client once, to conserve memory.
- [[ref]]([ref]) Compact/downsample: fix deadlock if error occurs with some backlog of blocks; fixes [this pull request]([ref]). Affected versions are 0.22.0 - 0.23.1.

### Changed

- [[ref]]([ref]) UI: Remove the old PromQL editor.
- [[ref]]([ref]) Receive: Remove gRPC message size limit, which fixes errors commonly seen when receivers forward messages within a hashring.

## [v0.23.2](https://code.example.com/thanos-io/thanos/tree/release-0.23) - 2021.12.22

### Fixed

- [[ref]]([ref]) Query: Fix deadlock in endpointset.
- [[ref]]([ref]) Compact/downsample: fix deadlock if error occurs with some backlog of blocks; fixes [this pull request]([ref]). Affected versions are 0.22.0 - 0.23.1.
- [[ref]]([ref]) Sidecar: set Sidecar to NOT READY when it cannot establish a connection with Prometheus
- [[ref]]([ref]) UI: Remove the old PromQL editor

## [v0.23.1](https://code.example.com/thanos-io/thanos/tree/release-0.23) - 2021.10.1

- [[ref]]([ref]) EndpointSet: Do not use unimplemented yet new InfoAPI to obtain metadata (avoids unnecessary HTTP roundtrip, instrumentation/alerts spam and logs).

## [v0.23.2](https://code.example.com/thanos-io/thanos/tree/release-0.23) - 2021.12.22

### Fixed

- [[ref]]([ref]) Query: Fix deadlock in endpointset.
- [[ref]]([ref]) Compact/downsample: fix deadlock if error occurs with some backlog of blocks; fixes [this pull request]([ref]). Affected versions are 0.22.0 - 0.23.1.

## [v0.23.1](https://code.example.com/thanos-io/thanos/tree/release-0.23) - 2021.10.1

### Fixed

- [[ref]]([ref]) Endpointset: Do not use info client to obtain metadata.

## [v0.23.0](https://code.example.com/thanos-io/thanos/tree/release-0.23) - 2021.09.23

### Added

- [[ref]]([ref]) Tools `thanos bucket web`: Add flag `--selector.relabel-config-file` / `--selector.relabel-config` / `--max-time` / `--min-time` to filter served blocks.
- [[ref]]([ref]) Store: Add `http_config` option for COS object store client.
- [[ref]]([ref]) Query/Store: Add memcached auto discovery support for all caching clients.
- [[ref]]([ref]) UI: Add search to the Block UI.
- [[ref]]([ref]) Logging: Add `duration_ms` in int64 to the logs for easier log filtering.
- [[ref]]([ref]) UI: Highlighting blocks overlap in the Block UI.
- [[ref]]([ref]) Compact: Add flag `compact.skip-block-with-out-of-order-chunks` to skip blocks with out-of-order chunks during compaction instead of halting.
- [[ref]]([ref]) Store: Add `Baidu BOS` object storage, see [documents](docs/storage.md#baidu-bos) for further information.
- [[ref]]([ref]) Compact: Add `thanos_compact_downsample_duration_seconds` histogram metric.
- [[ref]]([ref]) Reloader: Expose metrics in config reloader to give info on the last operation.
- [[ref]]([ref]) Tracing: Added consistent tags to Series call from Querier about number important series statistics: `processed.series`, `processed.samples`, `processed.samples` and `processed.bytes`. This will give admin idea of how much data each component processes per query.
- [[ref]]([ref]) Query-frontend: Make HTTP downstream tripper (client) configurable via parameters `--query-range.downstream-tripper-config` and `--query-range.downstream-tripper-config-file`. If your downstream URL is localhost or 127.0.0.1 then it is strongly recommended to bump `max_idle_conns_per_host` to at least 100 so that `query-frontend` could properly use HTTP keep-alive connections and thus reduce the latency of `query-frontend` by about 20%.

### Fixed

- [[ref]]([ref]) Rule: Fix temporary rule filename composition issue.
- [[ref]]([ref]) UI: Fix incorrect html escape sequence used for '>' symbol.
- [[ref]]([ref]) Mixin: Fix "all jobs" selector in thanos mixin dashboards.
- [[ref]]([ref]) Azure: Fix Azure MSI Rate Limit.

### Changed

- [[ref]]([ref]) Query: Switch to miekgdns DNS resolver as the default one.
- [[ref]]([ref]) Update Prometheus/Cortex dependencies and implement LabelNames() pushdown as a result; provides massive speed-up for the labels API in Thanos Query.
- [[ref]]([ref]) *breaking :warning:*: `--store` (in the future, to be renamed to `--endpoints`) now supports passing any APIs from Thanos gRPC APIs: StoreAPI, MetadataAPI, RulesAPI, TargetsAPI and ExemplarsAPI (in oppose in the past you have to put it in hidden `--targets`, `--rules` etc flags). `--store` will now automatically detect what APIs server exposes.
- [[ref]]([ref]) Moved Prometheus dependency to v2.30.

## [v0.22.0](https://code.example.com/thanos-io/thanos/tree/release-0.22) - 2021.07.22

### Added

- [[ref]]([ref]) Add error logs to receiver when write request rejected with invalid replica
- [[ref]]([ref]) UI: Add sorting and filtering to flags page
- [[ref]]([ref]) Tracing: Add tracing to exemplar APIs.
- [[ref]]([ref]) Add environment variable substitution to all YAML configuration flags.
- [[ref]]([ref]) Add penalty based deduplication mode for compactor.
- [[ref]]([ref]) Receive: Enable exemplars ingestion and querying.
- [[ref]]([ref]) Tools: Added `--delete-blocks` to bucket rewrite tool to mark the original blocks for deletion after rewriting is done.
- [[ref]]([ref]) Azure: Adds more configuration options for Azure blob storage. This allows for pipeline and reader specific configuration. Implements HTTP transport configuration options. These options allows for more fine-grained control on timeouts and retries. Implements MSI authentication as second method of authentication via a service principal token.
- [[ref]]([ref]) Tools: Add retention command for applying retention policy on the bucket.
- [[ref]]([ref]) Compact: Add flag `downsample.concurrency` to specify the concurrency of downsampling blocks.

### Fixed

- [[ref]]([ref]) Fix the experimental PromQL editor when used on multiple line.
- [[ref]]([ref]) ThanosSidecarUnhealthy doesn't fire if the sidecar is never healthy
- [[ref]]([ref]) Receive: fix bug in forwarding remote-write requests within the hashring via gRPC when TLS is enabled on the HTTP server but not on the gRPC server.
- [[ref]]([ref]) Ruler: fix SIGHUP reload signal not working.

### Changed

- [[ref]]([ref]) Receive: use the S2 library for decoding Snappy data; saves about 5-7% of CPU time in the Receive component when handling incoming remote write requests
- [[ref]]([ref]) Build: do not upgrade apline version

## [v0.21.1]([ref]) - 2021.06.04

### Fixed

- [[ref]]([ref]) Sidecar: reloader: fix output config file permission

## [v0.21.0]([ref]) - 2021.06.03

### Added

- [[ref]]([ref]) Mixin: new alert ThanosReceiveTrafficBelowThreshold to flag if the ingestion average of the last hour dips below 50% of the ingestion average for the last 12 hours.
- [[ref]]([ref]) Store: `LabelNames` and `LabelValues` now support label matchers.
- [[ref]]([ref]) Sidecar: Added matchers support to `LabelValues`
- [[ref]]([ref]) Docker: Busybox image updated to latest (1.33.1)
- [[ref]]([ref]) Added Tag Configuration Support Lightstep Tracing
- [[ref]]([ref]) Query API: Adds optional `Stats param` to return stats for query APIs
- [[ref]]([ref]) Rule: Add `--alert.relabel-config` / `--alert.relabel-config-file` allowing to specify alert relabel configurations like [Prometheus](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#relabel_config)
- [[ref]]([ref]) Add TLS and basic authentication to Thanos APIs
- [[ref]]([ref]) UI: add dark theme
- [[ref]]([ref]) Tools: Added `--rewrite.to-relabel-config` to bucket rewrite tool to support series relabel from given blocks.

### Fixed

- [[ref]]([ref]) Tools: Add glob support for filepath in tools command

### Changed

- [[ref]]([ref]) Query: federated exemplars API only add replica labels to series labels, not to exemplar labels.

## [v0.20.2]([ref]) - 2021.05.20

### Fixed

- [[ref]]([ref]) UI: Fix infinite redirection loop on root (/).

## [v0.20.1]([ref]) - 2021.04.30

### Fixed

- [[ref]]([ref]) Query: match external labels for exemplars API.

### Changed

-

### Removed

-

## [v0.20.0]([ref]) - 2021.04.28

### Added

- [[ref]]([ref]) Mixin: Remove dependency on the rule dashboard when generating the compact dashboard
- [[ref]]([ref]) Query: Adds query range histogram.
- [[ref]]([ref]) Query: Added federated exemplars API support.
- [[ref]]([ref]) Query/Sidecar: Added targets API support. You can now configure you Querier to fetch Prometheus targets from leaf Prometheus-es!
- [[ref]]([ref]) Expose exemplars for `http_request_duration_seconds` histogram if tracing is enabled.
- [[ref]]([ref]) Store: Returning custom grpc code when reaching series/chunk limits.
- [[ref]]([ref]) Allow to disable automatically setting CORS headers using `--web.disable-cors` flag in each component that exposes an API.
- [[ref]]([ref]) Tools: Added a flag to support rewrite Prometheus TSDB blocks.
- [[ref]]([ref]) Query Frontend: Support `max_item_size` in Query frontend Memcached cache.
- [[ref]]([ref]) receive: Improved efficiency of multitsdb appends, upgraded Prometheus deps.

### Fixed

- [[ref]]([ref]) Mixin: Use sidecar's metric timestamp for healthcheck.
- [[ref]]([ref]) \*: Fix panic in http logging middleware.
- [[ref]]([ref]) Ruler: Fix deduplication of equal alerts with different labels.
- [[ref]]([ref]) Store: Fix race condition in chunk pool.
- [[ref]]([ref]) Query Frontend: fix downsampling iterator returning duplicate samples.
- [[ref]]([ref]) Logging: fix the HTTP logger.

### Changed

- [[ref]]([ref]) Store: Adds the name of the instantiated memcached client to log info.
- [[ref]]([ref]) Upgrade Go version to 1.16
- [[ref]]([ref]) Receiver: Adjust `http_request_duration_seconds` buckets for low latency requests.
- [[ref]]([ref]) Mixin: *breaking :warning:* Introduce flexible multi-cluster/namespace mode for alerts and dashboards. Removes jobPrefix config option. Removes `namespace` by default.
- [[ref]]([ref]) Store: Reduce memory usage for range queries.
- [[ref]]([ref]) UI: Enable Targets page in Querier UI.
- [[ref]]([ref]) Flags: Sort flags alphabetically.
- [[ref]]([ref]) UI: Make the ReactUI the default one.
- [[ref]]([ref]) Receive: Improved Performance for err path.
- [[ref]]([ref]) \*: Upgrade Prometheus & Alertmanager.

## [v0.19.0]([ref]) - 2021.03.31

- [[ref]]([ref]) Compact/Web: Make old bucket viewer UI work with vanilla Prometheus blocks.
- [[ref]]([ref]) \*: It's now possible to configure HTTP transport options for S3 client.
- [[ref]]([ref]) Compact/Store: Added `--block-meta-fetch-concurrency` allowing to configure number of go routines for block metadata synchronization.
- [[ref]]([ref]) Query Frontend: Added `--query-range.request-downsampled` flag enabling additional queries for downsampled data in case of empty or incomplete response to range request.
- [[ref]]([ref]) Cache: Added inmemory cache for caching bucket.
- [[ref]]([ref]) Receiver: Added `--tsdb.allow-overlapping-blocks` flag to allow overlapping tsdb blocks and enable vertical compaction.
- [[ref]]([ref]) Query: Added `--query.default-step` flag to set default step. Useful when your tenant scrape interval is stable and far from default UI's 1s.
- [[ref]]([ref]) Query/Sidecar: Added metric metadata API support. You can now configure you Querier to fetch Prometheus metrics metadata from leaf Prometheus-es!
- [[ref]]([ref]) Compact/Sidecar/Receive/Rule: Added `--hash-func`. If some function has been specified, writers calculate hashes using that function of each file in a block before uploading them. If those hashes exist in the `meta.json` file then Compact does not download the files if they already exist on disk and with the same hash. This also means that the data directory passed to Thanos Compact is only *cleared once at boot* or *if everything succeeds*. So, if you, for example, use persistent volumes on k8s and your Thanos Compact crashes or fails to make an iteration properly then the last downloaded files are not wiped from the disk. The directories that were created the last time are only wiped again after a successful iteration or if the previously picked up blocks have disappeared.

### Fixed

- [[ref]]([ref]) Store: Fix race condition leading to failing queries or possibly incorrect query results.
- [[ref]]([ref]) Compact: Deletion-mark.json is deleted as the last one, which could in theory lead to potential store gateway load or query error for such in-deletion block.
- [[ref]]([ref]) Store: Fix panic caused by a race condition happening on concurrent index-header reader usage and unload, when `--store.enable-index-header-lazy-reader` is enabled.
- [[ref]]([ref]) Store: Fix panic caused by a race condition happening on concurrent index-header lazy load and unload, when `--store.enable-index-header-lazy-reader` is enabled.
- [[ref]]([ref]) Compact: Fixed compaction planner size check, making sure we don't create too large blocks.
- [[ref]]([ref]) Store: Decreased memory utilisation while fetching block's chunks.
- [[ref]]([ref]) Receive: Improve handling of empty time series from clients
- [[ref]]([ref]) s3: A truncated "get object" response is reported as error.
- [[ref]]([ref]) Receive: Correct the inference of client gRPC configuration.
- [[ref]]([ref]) Receive: Fixed memory regression introduced in v0.17.0.
- [[ref]]([ref]) Query: Fixed deduplication of equal alerts with different labels.

### Changed

- [[ref]]([ref]) Ruler, Receive, Querier: Updated Prometheus dependency. TSDB characteristics might have changed.

## [v0.18.0]([ref]) - 2021.01.27

### Added

- [[ref]]([ref]) Mixin: Add block deletion panels for compactor dashboards.
- [[ref]]([ref]) Store: Optimized inject label stage of index lookup.
- [[ref]]([ref]) StoreAPI: Support label matchers in labels API.
- [[ref]]([ref]) Store: Optimized common cases for time selecting smaller amount of series by avoiding looking up symbols.
- [[ref]]([ref]) StoreAPI: Added `hints` field to `LabelNamesRequest` and `LabelValuesRequest`. Hints are an opaque data structure that can be used to carry additional information from the store and its content is implementation-specific.
- [[ref]]([ref]) Tools: Added `thanos tools bucket rewrite` command allowing to delete series from given block.
- [[ref]]([ref]) Store: Added a CLI flag to limit the number of series that are touched.
- [[ref]]([ref]) Query Frontend: Make POST request to downstream URL for labels and series API endpoints.
- [[ref]]([ref]) Tools: Bucket replicator now can specify block IDs to copy.
- [[ref]]([ref]) Tools: Bucket prints extra statistics for block index with debug log-level.
- [[ref]]([ref]) Receive: Added `--receive.hashrings` alternative to `receive.hashrings-file` flag (lower priority). The flag expects the literal hashring configuration in JSON format.

### Fixed

- [[ref]]([ref]) Mixin: Reintroduce `thanos_objstore_bucket_operation_failures_total` alert.
- [[ref]]([ref]) Query Frontend: Fix query_range behavior when start/end times are the same
- [[ref]]([ref]) Query Frontend: Allow separate label cache
- [[ref]]([ref]) Rule: Prevent crashing due to `no such host error` when using `dnssrv+` or `dnssrvnoa+`.
- [[ref]]([ref]) Compact, Shipper, Store: Fixed panic when no external labels are set in block metadata.

### Changed

- [[ref]]([ref]) S3: Respect SignatureV2 flag for all credential providers.
- [[ref]]([ref]) Swift: Switched to a new library [ncw/swift](https://github.com/ncw/swift) providing large objects support. By default, segments will be uploaded to the same container directory `segments/` if the file is bigger than `1GB`. To change the defaults see [the docs](docs/storage.md#openstack-swift).
- [[ref]]([ref]) Shipper: Failed upload of `meta.json` file doesn't cause block cleanup anymore. This has a potential to generate corrupted blocks under specific conditions. Partial block is left in bucket for later cleanup.

## [v0.17.2]([ref]) - 2020.12.07

### Fixed

- [[ref]]([ref]) compact: do not cleanup blocks on boot. Reverts the behavior change introduced in [[ref]]([ref]) as in some very bad cases the boot of Thanos Compact took a very long time since there were a lot of blocks-to-be-cleaned.
- [[ref]]([ref]) Fix index out of bound bug when comparing ZLabelSets.

## [v0.17.1]([ref]) - 2020.11.24

### Fixed

- [[ref]]([ref]) Query Frontend: Fixed regression.
- [[ref]]([ref]) pkg/rules/proxy: fix hotlooping when receiving client errors

### Changed

- [[ref]]([ref]) Enabled debug.SetPanicOnFault(true) which allow us to recover on queries causing SEG FAULTs (e.g unmmaped memory access).

## [v0.17.0]([ref]) - 2020.11.18

### Added

- [[ref]]([ref]) Thanos BlockViewer: Added a button in the blockviewer that allows users to download the metadata of a block.
- [[ref]]([ref]) Thanos Store: Use segment files specified in meta.json file, if present. If not present, Store does the LIST operation as before.
- [[ref]]([ref]) Query Frontend: Support query splitting and retry for label names, label values and series requests.
- [[ref]]([ref]) Query Frontend: Support results caching for label names, label values and series requests.
- [[ref]]([ref]) Ruler UI: Fix a bug preventing the /rules endpoint from loading.
- [[ref]]([ref]) compact: now deletes partially uploaded and blocks with deletion marks concurrently. It does that at the beginning and then every `--compact.cleanup-interval` time period. By default it is 5 minutes.
- [[ref]]([ref]) s3: add list_objects_version config option for compatibility.
- [[ref]]([ref]) Query Frontend: Add a flag to disable step alignment middleware for query range.
- [[ref]]([ref]) Ruler: added the ability to send queries via the HTTP method POST. Helps when alerting/recording rules are extra long because it encodes the actual parameters inside of the body instead of the URI. Thanos Ruler now uses POST by default unless `--query.http-method` is set `GET`.
- [[ref]]([ref]) Querier UI: Add ability to enable or disable metric autocomplete functionality.
- [[ref]]([ref]) Replicator: Add the ability to replicate blocks within a time frame by passing --min-time and --max-time
- [[ref]]([ref]) Query Frontend: Add default config for query frontend memcached config.
- [[ref]]([ref]) Thanos Query: Introduce dynamic lookback interval. This allows queries with large step to make use of downsampled data.
- [[ref]]([ref]) Compactor: Added support for no-compact-mark.json which excludes the block from compaction.
- [[ref]]([ref]) Query Frontend: Add `query-frontend.org-id-header` flag to specify HTTP header(s) to populate slow query log (e.g. X-Grafana-User).
- [[ref]]([ref]) Store: Added experimental support to lazy load index-headers at query time. When enabled via `--store.enable-index-header-lazy-reader` flag, the store-gateway will load into memory an index-header only once it's required at query time. Index-header will be automatically released after `--store.index-header-lazy-reader-idle-timeout` of inactivity.
  - This, generally, reduces baseline memory usage of store when inactive, as well as a total number of mapped files (which is limited to 64k in some systems.
- [[ref]]([ref]) StoreAPI: Added `hints` field to `LabelNamesResponse` and `LabelValuesResponse`. Hints in an opaque data structure that can be used to carry additional information from the store and its content is implementation specific.
  - This, generally, reduces baseline memory usage of store when inactive, as well as a total number of mapped files (which is limited to 64k in some systems.
- [[ref]]([ref]) Tools: Added `thanos tools bucket mark` command that allows to mark given block for deletion or for no-compact

### Fixed

- [[ref]]([ref]) Ruler: Prevent Ruler from crashing when using default DNS to lookup hosts that results in "No such hosts" errors.
- [[ref]]([ref]) Disable Azure blob exception logging
- [[ref]]([ref]) Disable Azure blob syslog exception logging
- [[ref]]([ref]) Set CORS for Query Frontend
- [[ref]]([ref]) Add external labels to Labels APIs.

### Changed

- [[ref]]([ref]) Store: Index cache posting compression is now enabled by default. Removed `experimental.enable-index-cache-postings-compression` flag.
- [[ref]]([ref]) Compactor: Changed metric `thanos_compactor_blocks_marked_for_deletion_total` to `thanos_compactor_blocks_marked_total` with `marker` label. Compactor will now automatically disable compaction for blocks with large index that would output blocks after compaction larger than specified value (by default: 64GB). This automatically handles the Promethus [format limit]([ref]).
- [[ref]]([ref]) Tools: Refactor Bucket replicate execution. Removed all `thanos_replicate_origin_.*` metrics.
  - `thanos_replicate_origin_meta_loads_total` can be replaced by `blocks_meta_synced{state="loaded"}`.
  - `thanos_replicate_origin_partial_meta_reads_total` can be replaced by `blocks_meta_synced{state="failed"}`.
- [[ref]]([ref]) Compact: *breaking :warning:* Rename metrics to match naming convention. This includes metrics starting with `thanos_compactor` to `thanos_compact`, `thanos_querier` to `thanos_query` and `thanos_ruler` to `thanos_rule`.

## [v0.16.0]([ref]) - 2020.10.26

Highlights:

- New Thanos component, [Query Frontend](docs/components/query-frontend.md) has more options and supports shared cache (currently: Memcached).
- Added debug mode in Thanos UI that allows to filter Stores to query from by their IPs from Store page (!). This helps enormously in e.g debugging the slowest store etc. All raw Thanos API allows passing `storeMatch[]` arguments with `__address__` matchers.
- Improved debuggability on all Thanos components by exposing [off-CPU profiles thanks to fgprof endpoint](https://github.com/felixge/fgprof).
- Significantly improved sidecar latency and CPU usage for metrics fetches.

### Fixed

- [[ref]]([ref]) UI: Fix assets not loading when `--web.prefix-header` is used.
- [[ref]]([ref]) Compactor: Fixed support for `web.external-prefix` for Compactor UI.

### Added

- [[ref]]([ref]) Query Frontend: Added support for Memcached cache.
  - **breaking** Renamed flag `log_queries_longer_than` to `log-queries-longer-than`.
- [[ref]]([ref]) UIs: Added UI for passing a `storeMatch[]` parameter to queries.
- [[ref]]([ref]) Logging: Added debug level logging for responses between 300-399
- [[ref]]([ref]) Query: Allowed passing a `storeMatch[]` to Labels APIs; Time range metadata based store filtering is supported on Labels APIs.
- [[ref]]([ref]) Sidecar: Significantly improved sidecar latency (reduced ~2x). Added `thanos_sidecar_prometheus_store_received_frames` histogram metric.
- [[ref]]([ref]) Querier: Added `query.metadata.default-time-range` flag to specify the default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means range covers the time since the beginning.
- [[ref]]([ref]) Query Frontend: Added `cache-compression-type` flag to use compression in the query frontend cache.
- [[ref]]([ref]) \*: All Thanos components have now `/debug/fgprof` endpoint on HTTP port allowing to get [off-CPU profiles as well](https://github.com/felixge/fgprof).
- [[ref]]([ref]) Query Frontend: Added support for `Cache-Control` HTTP response header which controls caching behaviour. So far `no-store` value is supported and it makes the response skip cache.
- [[ref]]([ref]) Tools: Added `tools bucket cleanup` CLI tool that deletes all blocks marked to be deleted.

### Changed

- [[ref]]([ref]) Sidecar: **breaking** Added metric `thanos_sidecar_reloader_config_apply_operations_total` and rename metric `thanos_sidecar_reloader_config_apply_errors_total` to `thanos_sidecar_reloader_config_apply_operations_failed_total`.
- [[ref]]([ref]) Querier: **breaking** Added metric `thanos_query_gate_queries_max`. Remove metric `thanos_query_concurrent_selects_gate_queries_in_flight`.
- [[ref]]([ref]) Store: **breaking** Renamed metric `thanos_bucket_store_queries_concurrent_max` to `thanos_bucket_store_series_gate_queries_max`.
- [[ref]]([ref]) Store: context.Canceled will not increase `thanos_objstore_bucket_operation_failures_total`.
- [[ref]]([ref]) Sidecar: Improved detection of directory changes for Prometheus config.
  - **breaking** Added metric `thanos_sidecar_reloader_config_apply_operations_total` and rename metric `thanos_sidecar_reloader_config_apply_errors_total` to `thanos_sidecar_reloader_config_apply_operations_failed_total`.
- [[ref]]([ref]) \*: Thanos images are now build with Go 1.15.
- [[ref]]([ref]) \*: Updated TSDB to ~2.21

## [v0.15.0](https://code.example.com/thanos-io/thanos/releases/v0.15.0) - 2020.09.07

Highlights:

- Added new Thanos component: [Query Frontend](https://thanos.io/v0.15/components/query-frontend.md/) responsible for response caching, query scheduling and parallelization (based on Cortex Query Frontend).
- Added various new, improved UIs to Thanos based on React: Querier BuildInfo & Flags, Ruler UI, BlockViewer.
- Optimized Sidecar, Store, Receive, Ruler data retrieval with new TSDB ChunkIterator (capping chunks to 120 samples), which fixed various leaks.
- Fixed sample limit on Store Gateway.
- Added S3 Server Side Encryption options.
- Tons of other important fixes!

### Fixed

- [[ref]]([ref]) Swift: Fix issue with missing Content-Type HTTP headers.
- [[ref]]([ref]) Query: Fix handling of `--web.external-prefix` and `--web.route-prefix`.
- [[ref]]([ref]) Query: Fix rendered JSON state value for rules and alerts should be in lowercase.
- [[ref]]([ref]) Receive, Querier: Fixed leaks on receive and querier Store API Series, which were leaking on errors.
- [[ref]]([ref]) Receive: Fixing auto-configuration of `--receive.local-endpoint`.
- [[ref]]([ref]) Compact: Fix increment of `thanos_compact_downsample_total` metric for downsample of 5m resolution blocks.
- [[ref]]([ref]) Store: Fix `--store.grpc.series-sample-limit` implementation. The limit is now applied to the sum of all samples fetched across all queried blocks via a single Series call, instead of applying it individually to each block.
- [[ref]]([ref]) Compact: Fix ReplicaLabelRemover panic when replicaLabels are not specified.
- [[ref]]([ref]) Store: Fix fetching of chunks bigger than 16000 bytes.
- [[ref]]([ref]) Store: Upgrade minio-go/v7 to fix slowness when running on EKS.
- [[ref]]([ref]) Rule: *breaking :warning:* Now sets all of the relevant fields properly; avoids a panic when `/api/v1/rules` is called and the time zone is *not* UTC; `rules` field is an empty array now if no rules have been defined in a rule group. Thanos Rule's `/api/v1/rules` endpoint no longer returns the old, deprecated `partial_response_strategy`. The old, deprecated value has been fixed to `WARN` for quite some time. *Please* use `partialResponseStrategy`.
- [[ref]]([ref]) Query: Better rounding for incoming query timestamps.
- [[ref]]([ref]) Mixin: Fix expression for 'unhealthy sidecar' alert and increase the timeout for 10 minutes.
- [[ref]]([ref]) Query: Consider group name and file for deduplication.
- [[ref]]([ref]) Ruler,Receiver: Fix TSDB to delete blocks in atomic way.
- [[ref]]([ref]) Ruler,Receiver: Fixed framing of StoreAPI response, it was one chunk by one.
- [[ref]]([ref]) Ruler: Update the manager when all rule files are removed.
- [[ref]]([ref]) Querier: Fix overwriting `maxSourceResolution` when auto downsampling is enabled.
- [[ref]]([ref]) Querier: Added `--query.lookback-delta` flag to override the default lookback delta in PromQL. The flag should be lookback delta should be set to at least 2 times of the slowest scrape interval. If unset it will use the PromQL default of 5m.

### Added

- [[ref]]([ref]) Receive,Sidecar,Ruler: Propagate correct (stricter) MinTime for TSDBs that have no block.
- [[ref]]([ref]) Query, Ruler: Added request logging for HTTP server side.
- [[ref]]([ref]) ui React: Add runtime and build info page
- [[ref]]([ref]) API: Add new blocks HTTP API to serve blocks metadata. The status endpoints (`/api/v1/status/flags`, `/api/v1/status/runtimeinfo` and `/api/v1/status/buildinfo`) are now available on all components with a HTTP API.
- [[ref]]([ref]) Receive: Receiver fails when the initial upload fails.
- [[ref]]([ref]) ui: Migrate Thanos Ruler UI to React
- [[ref]]([ref]) Query: Add time range parameters to label APIs. Add `start` and `end` fields to Store API `LabelNamesRequest` and `LabelValuesRequest`.
- [[ref]]([ref]) Sidecar: Add `reloader_config_apply_errors_total` metric. Add new flags `--reloader.watch-interval`, and `--reloader.retry-interval`.
- [[ref]]([ref]) Add Thanos Query Frontend component.
- [[ref]]([ref]) Bucket Viewer: Migrate block viewer to React.
- [[ref]]([ref]) Add bucket index operation durations: `thanos_bucket_store_cached_series_fetch_duration_seconds` and `thanos_bucket_store_cached_postings_fetch_duration_seconds`.
- [[ref]]([ref]) Query: Allow passing a `storeMatch[]` to select matching stores when debugging the querier. See [documentation](docs/components/query.md#store-filtering)

### Changed

- [[ref]]([ref]) Store: Rename metric `thanos_bucket_store_cached_postings_compression_time_seconds` to `thanos_bucket_store_cached_postings_compression_time_seconds_total`.
- [[ref]]([ref]) Receive,Ruler: Enable TSDB directory locking by default. Add a new flag (`--tsdb.no-lockfile`) to override behavior.
- [[ref]]([ref]) Querier UI:Separate dedupe and partial response checkboxes per panel in new UI.
- [[ref]]([ref]) Store: *breaking :warning:* `operation` label value `getrange` changed to `get_range` for `thanos_store_bucket_cache_operation_requests_total` and `thanos_store_bucket_cache_operation_hits_total` to be consistent with bucket operation metrics.
- [[ref]]([ref]) Receive,Ruler: Updated TSDB and switched to ChunkIterators instead of sample one, which avoids unnecessary decoding / encoding.
- [[ref]]([ref]) s3: *breaking :warning:* Add SSE/SSE-KMS/SSE-C configuration. The S3 `encrypt_sse: true` option is now deprecated in favour of `sse_config`. If you used `encrypt_sse`, the migration strategy is to set up the following block:

```yaml
sse_config:
  type: SSE-S3
```

## [v0.14.0]([ref]) - 2020.07.10

### Fixed

- [[ref]]([ref]) Compact: Detect retryable errors that are inside of a wrapped `tsdb.MultiError`.
- [[ref]]([ref]) Store: Allow index cache and caching bucket to be configured at the same time.
- [[ref]]([ref]) Query: Fixed panics when using larger number of replica labels with short series label sets.
- [[ref]]([ref]) Update Prometheus mod to pull in [ref].
- [[ref]]([ref]) Store: Decreased memory allocations while querying block's index.
- [[ref]]([ref]) Query: `/api/v1/stores` now guarantees to return a string in the `lastError` field.

### Changed

- [[ref]]([ref]) [[ref]]([ref]) Upgrade to Prometheus [a contributor]([ref]) which is after v2.18.1.
  - TSDB now does memory-mapping of Head chunks and reduces memory usage.
- [[ref]]([ref]) Store: Removed support to the legacy `index.cache.json`. The hidden flag `--store.disable-index-header` was removed.
- [[ref]]([ref]) Store: Renamed the caching bucket config option `chunk_object_size_ttl` to `chunk_object_attrs_ttl`.
- [[ref]]([ref]) Compact: The deprecated flag `--index.generate-missing-cache-file` and the metric `thanos_compact_generated_index_total` were removed.
- [[ref]]([ref]) *breaking* Tools: Bucket replicate flag `--resolution` is now in Go duration format.
- [[ref]]([ref]) Tools: Bucket replicate now replicates by default all blocks.
- [[ref]]([ref]) Changed `bucket tool bucket verify` `--id-whitelist` flag to `--id`.
- [[ref]]([ref]) Upgrade Prometheus to [a contributor]([ref]) which is after v2.19.0.
  - PromQL now allow us to executed concurrent selects.

### Added

- [[ref]]([ref]) Tools: Bucket replicate now allows passing repeated `--compaction` and `--resolution` flags.
- [[ref]]([ref]) Querier: Add the ability to perform concurrent select request per query.
- [[ref]]([ref]) UI: Add stores page in the React UI.
- [[ref]]([ref]) Compact: Add flag `--block-viewer.global.sync-block-interval` to configure metadata sync interval for the bucket UI.

## [v0.13.0]([ref]) - 2020.06.22

### Fixed

- [[ref]]([ref]) Query: Fixed rare cases of double counter reset accounting when querying `rate` with deduplication enabled.
- [[ref]]([ref]) S3: Fixed AWS STS endpoint url to https for Web Identity providers on AWS EKS.
- [[ref]]([ref]) Query: Gracefully handle additional fields in `SeriesResponse` protobuf message that may be added in the future.
- [[ref]]([ref]) Query: Don't close the connection of strict, static nodes if establishing a connection had succeeded but Info() call failed.
- [[ref]]([ref]) Rule: Fix bugs where rules were out of sync.
- [[ref]]([ref]) Tracing: Disabled Elastic APM Go Agent default tracer on initialization to disable the default metric gatherer.
- [[ref]]([ref]) Query: Fixed logging for dns resolution error in the `Query` component.
- [[ref]]([ref]) Query/Ruler: Fixed issue [ref], when web.route-prefix is set, it is added twice in HTTP router prefix.
- [[ref]]([ref]) Bucket: Fixed issue [ref] bug in `inspect --sort-by` doesn't work correctly in all cases.
- [[ref]]([ref]) Query: `irate` and `resets` use now counter downsampling aggregations.
- [[ref]]([ref]) minio-go: Added support for `af-south-1` and `eu-south-1` regions.
- [[ref]]([ref]) Sidecar, Receive, Rule: Fixed possibility of out of order uploads in error cases. This could potentially cause Compactor to create overlapping blocks.

### Added

- [[ref]]([ref]) Receive: Added multi-tenancy support (based on header)
- [[ref]]([ref]) StoreAPI: Added `hints` field to `SeriesResponse`. Hints in an opaque data structure that can be used to carry additional information from the store and its content is implementation specific.
- [[ref]]([ref]) Sidecar: Added `thanos_sidecar_reloader_reloads_failed_total`, `thanos_sidecar_reloader_reloads_total`, `thanos_sidecar_reloader_watch_errors_total`, `thanos_sidecar_reloader_watch_events_total` and `thanos_sidecar_reloader_watches` metrics.
- [[ref]]([ref]) UI: Added React UI from Prometheus upstream. Currently only accessible from Query component as only `/graph` endpoint is migrated.
- [[ref]]([ref]) Store: Added hidden option `--store.caching-bucket.config=<yaml content>` (or `--store.caching-bucket.config-file=<file.yaml>`) for experimental caching bucket, that can cache chunks into shared memcached. This can speed up querying and reduce number of requests to object storage.
- [[ref]]([ref]) Store: Experimental caching bucket can now cache metadata as well. Config has changed from [ref].
- [[ref]]([ref]) Compact: In case there are no labels left after deduplication via `--deduplication.replica-label`, assign first `replica-label` with value `deduped`.
- [[ref]]([ref]) Receive: Added flag to configure forward request timeout. Receive write will complete request as soon as quorum of writes succeeds.

### Changed

- [[ref]]([ref]) Updated to golang v1.14.2.
- [[ref]]([ref]) Store: Removed obsolete `thanos_store_node_info` metric.
- [[ref]]([ref]) Tools: Moved `thanos bucket` commands to `thanos tools bucket`, also moved `thanos check rules` to `thanos tools rules-check`. `thanos tools rules-check` also takes rules by `--rules` repeated flag not argument anymore.
- [[ref]]([ref]) Store, Querier: remove duplicated chunks on StoreAPI.
- [[ref]]([ref]) Updated Prometheus dependency to [@cd73b3d33e064bbd846fc7a26dc8c313d46af382]([ref]) which falls in between v2.17.0 and v2.18.0.
  - Receive,Rule: TSDB now supports isolation of append and queries.
  - Receive,Rule: TSDB now holds less WAL files after Head Truncation.
- [[ref]]([ref]) Store: Added Regex-set optimization for `label=~"a|b|c"` matchers.
- [[ref]]([ref]) Compact: In case there are no labels left after deduplication via `--deduplication.replica-label`, assign first `replica-label` with value `deduped`.
- [[ref]]([ref]) Store/Querier: Significantly optimize cases where StoreAPIs or blocks returns exact overlapping chunks (e.g Store GW and sidecar or brute force Store Gateway HA).

## [v0.12.2]([ref]) - 2020.04.30

### Fixed

- [[ref]]([ref]) Compact: Fixed issue with old blocks being marked and deleted in a (slow) loop.
- [[ref]]([ref]) Rule: do not wrap reload endpoint with `/`. Makes `/-/reload` accessible again when no prefix has been specified.

## [v0.12.1]([ref]) - 2020.04.20

### Fixed

- [[ref]]([ref]) Query: fix a bug where queries might not time out sometimes due to issues with one or more StoreAPIs.
- [[ref]]([ref]) Store: remove incorrect optimizations for queries with `=~".*"` and `!=~".*"` matchers.
- [[ref]]([ref]) Compact: fix a bug where partial blocks were never deleted, causing spam of warnings.
- [[ref]]([ref]) Store: fix a panic caused by concurrent memory access during block filtering.

## [v0.12.0]([ref]) - 2020.04.15

### Fixed

- [[ref]]([ref]) Ruler: fixes issue [ref], a bug causing incorrect parsing of query address with path prefix.
- [[ref]]([ref]) Ruler: fixed issue [ref], where a bug in alert queue signaling filled up the queue and alerts were dropped.
- [[ref]]([ref]) Bucket Web: sort chunks by thanos.downsample.resolution for better grouping.
- [[ref]]([ref]) Bucket: fix issue where metrics were registered multiple times in bucket replicate.
- [[ref]]([ref]) Bucket Web: fixed issue [ref], where the bucket passes null when storage is empty.
- [[ref]]([ref]) Query: fix a bug where `--store.unhealthy-timeout` was never respected.
- [[ref]]([ref]) Query and Rule: fix handling of `web.route-prefix` to correctly handle `/` and prefixes that do not begin with a `/`.
- [[ref]]([ref]) Receive: ensure receive component serves TLS when TLS configuration is provided.
- [[ref]]([ref]) Query: fixed inconsistent naming of metrics.
- [[ref]]([ref]) Store: fixed bug that was causing all posting offsets to be used instead of only 1/32 as intended; added hidden flag to control this behavior.
- [[ref]]([ref]) Store: fixed bug causing certain not-existing label values queried to fail with "invalid-size" error from binary header.
- [[ref]]([ref]) Store: fixed bug causing partial writes of index-header.
- [[ref]]([ref]) Store: handle expected errors correctly, e.g. do not increment failure counters.

### Added

- [[ref]]([ref]) Query: add new `--store-strict` flag. More information available [here](docs/proposals-done/202001-thanos-query-health-handling.md).
- [[ref]]([ref]) Compact: add `--wait-interval` to specify compaction wait interval between consecutive compact runs when `--wait` is enabled.
- [[ref]]([ref]) Compact: enable vertical compaction for offline deduplication (experimental). Uses `--deduplication.replica-label` flag to specify the replica label on which to deduplicate (hidden). Please note that this uses a NAIVE algorithm for merging (no smart replica deduplication, just chaining samples together). This works well for deduplication of blocks with **precisely the same samples** like those produced by Receiver replication. We plan to add a smarter algorithm in the following weeks.
- [[ref]]([ref]) Compact: the compact component now exposes the bucket web UI when it is run as a long-lived process.
- [[ref]]([ref]) Store: added `max_item_size` configuration option to memcached-based index cache. This should be set to the max item size configured in memcached (`-I` flag) in order to not waste network round-trips to cache items larger than the limit configured in memcached.
- [[ref]]([ref]) Store: add `--experimental.enable-index-cache-postings-compression` flag to enable re-encoding and compressing postings before storing them into the cache. Compressed postings take about 10% of the original size.
- [[ref]]([ref]) Compact and Store: the compact and store components now serve the bucket UI on `:<http-port>/loaded`, which shows exactly the blocks that are currently seen by compactor and the store gateway. The compactor also serves a different bucket UI on `:<http-port>/global`, which shows the status of object storage without any filters.
- [[ref]]([ref]) Store: add support for sharding the store component based on the label hash.
- [[ref]]([ref]) Bucket: added `thanos bucket replicate` command to replicate blocks from one bucket to another.
- [[ref]]([ref]) Docs: create a new document to explain sharding in Thanos.
- [[ref]]([ref]) Store: optimize conversion of labels.

### Changed

- [[ref]]([ref]) *breaking* Store, Compact, Bucket: schedule block deletion by adding deletion-mark.json. This adds a consistent way for multiple readers and writers to access object storage. Since there are no consistency guarantees provided by some Object Storage providers, this PR adds a consistent lock-free way of dealing with Object Storage irrespective of the choice of object storage. In order to achieve this co-ordination, blocks are not deleted directly. Instead, blocks are marked for deletion by uploading the `deletion-mark.json` file for the block that was chosen to be deleted. This file contains Unix time of when the block was marked for deletion. If you want to keep existing behavior, you should add `--delete-delay=0s` as a flag.
- [[ref]]([ref]) *breaking* Downsample command: the `downsample` command has moved and is now a sub-command of the `thanos bucket` sub-command; it cannot be called via `thanos downsample` any more.
- [[ref]]([ref]) Store: optimizations for fetching postings. Queries using `=~".*"` matchers or negation matchers (`!=...` or `!~...`) benefit the most.
- [[ref]]([ref]) Ruler: exit with an error when initialization fails.
- [[ref]]([ref]) Query: report timespan 0 to 0 when discovering no stores.
- [[ref]]([ref]) Store: index-header is no longer experimental. It is enabled by default for store Gateway. You can disable it with new hidden flag: `--store.disable-index-header`. The `--experimental.enable-index-header` flag was removed.
- [[ref]]([ref]) Ruler: allow returning error messages when a reload is triggered via HTTP.
- [[ref]]([ref]) All: Thanos components will now print stack traces when they error out.

## [v0.11.0]([ref]) - 2020.03.02

### Fixed

- [[ref]]([ref]) Minio-go: Fixed Issue [ref] support Web Identity providers for IAM credentials for AWS EKS.
- [[ref]]([ref]) Store Gateway: Fixed case where series entry is larger than 64KB in index.
- [[ref]]([ref]) Ruler: Fixed issue where ruler does not expose shipper metrics.
- [[ref]]([ref]) Ruler: Fixed bug where thanos_alert_sender_errors_total was not registered.
- [[ref]]([ref]) Store Gateway: Improve timeouts.
- [[ref]]([ref]) Properly handle SIGHUP for reloading.
- [[ref]]([ref]) UI: Fix URL of alerts in Ruler
- [[ref]]([ref]) Ruler: Fix tracing in Thanos Ruler

### Added

- [[ref]]([ref]) Query: Support downsampling for /series.
- [[ref]]([ref]) Store Gateway: Implemented [binary index header](docs/proposals-done/201912-thanos-binary-index-header.md). This significantly reduces resource consumption (memory, CPU, net bandwidth) for startup and data loading processes as well as baseline memory. This means that adding more blocks into object storage, without querying them will use almost no resources. This, however, **still means that querying large amounts of data** will result in high spikes of memory and CPU use as before, due to simply fetching large amounts of metrics data. Since we fixed baseline, we are now focusing on query performance optimizations in separate initiatives. To enable experimental `index-header` mode run store with hidden `experimental.enable-index-header` flag.
- [[ref]]([ref]) Store Gateway: Minimum age of all blocks before they are being read. Set it to a safe value (e.g 30m) if your object storage is eventually consistent. GCS and S3 are (roughly) strongly consistent.
- [[ref]]([ref]) Mixin: Add Thanos Ruler alerts.
- [[ref]]([ref]) Query: Add cache-control header to not cache on error.
- [[ref]]([ref]) UI: Persist settings in query.
- [[ref]]([ref]) Sidecar: allow setting http connection pool size via flags.
- [[ref]]([ref]) Receive: Allow local TSDB compaction.
- [[ref]]([ref]) Ruler: Add TLS and authentication support for query endpoints with the `--query.config` and `--query.config-file` CLI flags. See [documentation](docs/components/rule.md#configuration) for further information.
- [[ref]]([ref]) Ruler: Add support for Alertmanager v2 API endpoints.
- [[ref]]([ref]) Query: Add `thanos_proxy_store_empty_stream_responses_total` metric for number of empty responses from stores.
- [[ref]]([ref]) Tracing: Support sampling on Elastic APM with new sample_rate setting.
- [[ref]]([ref]) Querier, Receiver, Sidecar, Store: Add gRPC [health check](https://github.com/grpc/grpc/blob/master/doc/health-checking.md) endpoints.
- [[ref]]([ref]) Tracing: track query sent to prometheus via remote read api.

### Changed

- [[ref]]([ref]) *breaking* Receive: Use gRPC for forwarding requests between peers. Note that existing values for the `--receive.local-endpoint` flag and the endpoints in the hashring configuration file must now specify the receive gRPC port and must be updated to be a simple `host:port` combination, e.g. `127.0.0.1:10901`, rather than a full HTTP URL, e.g. `http://127.0.0.1:10902/api/v1/receive`.
- [[ref]]([ref]) Add a flag `--tsdb.wal-compression` to configure whether to enable tsdb wal compression in ruler and receiver.
- [[ref]]([ref]) Rename metric `thanos_query_duplicated_store_address` to `thanos_query_duplicated_store_addresses_total` and `thanos_rule_duplicated_query_address` to `thanos_rule_duplicated_query_addresses_total`.
- [[ref]]([ref]) Bucket Web: improve the tooltip for the bucket UI; it was reconstructed and now exposes much more information about blocks.

## [v0.10.1]([ref]) - 2020.01.24

### Fixed

- [[ref]]([ref]) Sidecar: Querier /api/v1/series bug fixed when time range was ignored inside sidecar. The bug was noticeable for example when using Grafana template variables.
- [[ref]]([ref]) Bucket Web: Set state of status prober properly.

## [v0.10.0]([ref]) - 2020.01.13

### Fixed

- [[ref]]([ref]) Compactor: Fixed potential data loss when uploading older blocks, or upload taking long time while compactor is running.
- [[ref]]([ref]) Compactor: Improved synchronization of meta JSON files. Compactor now properly handles partial block uploads for all operation like retention apply, downsampling and compaction. Additionally:

  - Removed `thanos_compact_sync_meta_*` metrics. Use `thanos_blocks_meta_*` metrics instead.
  - Added `thanos_consistency_delay_seconds` and `thanos_compactor_aborted_partial_uploads_deletion_attempts_total` metrics.

- [[ref]]([ref]) Store: Improved synchronization of meta JSON files. Store now properly handles corrupted disk cache. Added meta.json sync metrics.
- [[ref]]([ref]) Receive: close DBReadOnly after flushing to fix a memory leak.
- [[ref]]([ref]) Receive: upload to object storage as 'receive' rather than 'sidecar'.
- [[ref]]([ref]) Store: Fixed the duration unit for the metric `thanos_bucket_store_series_gate_duration_seconds`.
- [[ref]]([ref]) Compact: Fixed the compactor successfully exiting when actually an error occurred while compacting a blocks group.
- [[ref]]([ref]) Ruler: `/api/v1/rules` now shows a properly formatted value
- [[ref]]([ref]) `master` container images are now built with Go 1.13
- [[ref]]([ref]) Ruler: now properly ignores duplicated query addresses
- [[ref]]([ref]) Store Gateway: fixed panic caused by memcached servers selector when there's 1 memcached node

### Added

- [[ref]]([ref]) Add support for `AWS_CONTAINER_CREDENTIALS_FULL_URI` by upgrading to minio-go v6.0.44
- [[ref]]([ref]) Update Rule UI to support alerts count displaying and filtering.
- [[ref]]([ref]) Ruler: Add TLS and authentication support for Alertmanager with the `--alertmanagers.config` and `--alertmanagers.config-file` CLI flags. See [documentation](docs/components/rule.md#configuration) for further information.
- [[ref]]([ref]) Ruler: Add a new `--alertmanagers.sd-dns-interval` CLI option to specify the interval between DNS resolutions of Alertmanager hosts.
- [[ref]]([ref]) Store Gateway: memcached support for index cache. See [documentation](docs/components/store.md#index-cache) for further information.
- [[ref]]([ref]) Add a skip-chunks option in Store Series API to improve the response time of `/api/v1/series` endpoint.
- [[ref]]([ref]) Query: `/api/v1/labels` now understands `POST` - useful for sending bigger requests

### Changed

- [[ref]]([ref]) Upgraded Prometheus dependencies to v2.15.2. This includes:

  - Compactor: Significant reduction of memory footprint for compaction and downsampling process.
  - Querier: Accepting spaces between time range and square bracket. e.g `[ 5m]`
  - Querier: Improved PromQL parser performance.

- [[ref]]([ref]) `--shipper.upload-compacted` flag has been promoted to non hidden, non experimental state. More info available [here](docs/quick-tutorial.md#uploading-old-metrics).
- [[ref]]([ref]) Ruler: now sets a `Thanos/$version` `User-Agent` in requests
- [[ref]]([ref]) Service discovery now deduplicates targets between different target groups

## [v0.9.0]([ref]) - 2019.12.03

### Added

- [[ref]]([ref]) Add Lightstep as a tracing provider.
- [[ref]]([ref]) Add a new `--grpc-grace-period` CLI option to components which serve gRPC to set how long to wait until gRPC Server shuts down.
- [[ref]]([ref]) Sidecar: Add a new `--prometheus.ready_timeout` CLI option to the sidecar to set how long to wait until Prometheus starts up.
- [[ref]]([ref]) `AliYun OSS` object storage, see [documents](docs/storage.md#aliyun-oss) for further information.
- [[ref]]([ref]) Add a new `--http-grace-period` CLI option to components which serve HTTP to set how long to wait until HTTP Server shuts down.
- [[ref]]([ref]) Bucket: Rename flag on bucket web component from `--listen` to `--http-address` to match other components.
- [[ref]]([ref]) Compactor: New metric `thanos_compactor_iterations_total` on Thanos Compactor which shows the number of successful iterations.
- [[ref]]([ref]) Bucket: `thanos bucket web` now supports `--web.external-prefix` for proxying on a subpath.
- [[ref]]([ref]) Bucket: Add `--web.prefix-header` flags to allow for bucket UI to be accessible behind a reverse proxy.
- [[ref]]([ref]) Receiver: Added TLS options for both server and client remote write.

### Fixed

- [[ref]]([ref]) Store Gateway: Store now starts metric and status probe HTTP server earlier in its start-up sequence. `/-/healthy` endpoint now starts to respond with success earlier. `/metrics` endpoint starts serving metrics earlier as well. Make sure to point your readiness probes to the `/-/ready` endpoint rather than `/metrics`.
- [[ref]]([ref]) Store Gateway: Fixed store sharding. Now it does not load excluded meta.jsons and load/fetch index-cache.json files.
- [[ref]]([ref]) Sidecar: Fixed un-ordered blocks upload. Sidecar now uploads the oldest blocks first.
- [[ref]]([ref]) Store Gateway: Store now retains the first raw value of a chunk during downsampling to avoid losing some counter resets that occur on an aggregation boundary.
- [[ref]]([ref]) Querier: Fixed labels for StoreUI
- [[ref]]([ref]) Ruler: Fixed the /api/v1/rules endpoint that returned 500 status code with `failed to assert type of rule ...` message.
- [[ref]]([ref]) Querier: Fixed `--web.external-prefix` 404s for static resources.
- [[ref]]([ref]) Ruler: The /api/v1/rules endpoints now returns the original rule filenames.
- [[ref]]([ref]) Ruler: Ruler now supports identical rule filenames in different directories.
- [[ref]]([ref]) Querier: Downsampling option now carries through URL.
- [[ref]]([ref]) Querier: Reduced resource usage while using certain queries like `offset`.
- [[ref]]([ref]) & [[ref]]([ref]) Store Gateway: Per request memory improvements.

### Changed

- [[ref]]([ref]) Compact: `thanos_compact_group_compactions_total` now counts block compactions, so operations that resulted in a compacted block. The old behaviour is now exposed by new metric: `thanos_compact_group_compaction_runs_started_total` and `thanos_compact_group_compaction_runs_completed_total` which counts compaction runs overall.
- [[ref]]([ref]) Updated all dependencies.
- [[ref]]([ref]) `prober_ready` and `prober_healthy` metrics are removed, for sake of `status`. Now `status` exposes same metric with a label, `check`. `check` can have "healty" or "ready" depending on status of the probe.
- [[ref]]([ref]) Ruler: Fixes subqueries support for ruler.
- [[ref]]([ref]) & [[ref]]([ref]) Adjusted most of the metrics histogram buckets.

## [v0.8.1]([ref]) - 2019.10.14

### Fixed

- [[ref]]([ref]) Removes the duplicated external labels detection on Thanos Querier; warning only; Made Store Gateway compatible with older Querier versions.
  - NOTE: `thanos_store_nodes_grpc_connections` metric is now per `external_labels` and `store_type`. It is a recommended metric for Querier storeAPIs. `thanos_store_node_info` is marked as obsolete and will be removed in next release.
  - NOTE2: Store Gateway is now advertising artificial: `"@thanos_compatibility_store_type=store"` label. This is to have the current Store Gateway compatible with Querier pre v0.8.0. This label can be disabled by hidden `debug.advertise-compatibility-label=false` flag on Store Gateway.

## [v0.8.0]([ref]) - 2019.10.10

Lot's of improvements this release! Noteworthy items:

- First Katacoda tutorial! 🐱
- Fixed Deletion order causing Compactor to produce not needed 👻 blocks with missing random files.
- Store GW memory improvements (more to come!).
- Querier allows multiple deduplication labels.
- Both Compactor and Store Gateway can be **sharded** within the same bucket using relabelling!
- Sidecar exposed data from Prometheus can be now limited to given `min-time` (e.g 3h only).
- Numerous Thanos Receive improvements.

Make sure you check out Prometheus 2.13.0 as well. New release drastically improves usage and resource consumption of both Prometheus and sidecar with Thanos: https://prometheus.io/blog/2019/10/10/remote-read-meets-streaming/

### Added

- [[ref]]([ref]) Thanos sidecar allows to limit min time range for data it exposes from Prometheus.
- [[ref]]([ref]) Thanos sharding:
  - Add relabel config (`--selector.relabel-config-file` and `selector.relabel-config`) into Thanos Store and Compact components. Selecting blocks to serve depends on the result of block labels relabeling.
  - For store gateway, advertise labels from "approved" blocks.
- [[ref]]([ref]) Thanos Downsample added `/-/ready` and `/-/healthy` endpoints.
- [[ref]]([ref]) Thanos Rule added `/-/ready` and `/-/healthy` endpoints.
- [[ref]]([ref]) Thanos Receive added `/-/ready` and `/-/healthy` endpoints.
- [[ref]]([ref]) Thanos Store Added `/-/ready` and `/-/healthy` endpoints.
- [[ref]]([ref]) Thanos Query Added `/-/ready` and `/-/healthy` endpoints.
- [[ref]]([ref]) Thanos inspect now supports the timeout flag.
- [[ref]]([ref]) Thanos Receive now supports setting block duration.
- [[ref]]([ref]) Optional `replicaLabels` param for `/query` and `/query_range` querier endpoints. When provided overwrite the `query.replica-label` cli flags.
- [[ref]]([ref]) Thanos now supports Elastic APM as tracing provider.
- [[ref]]([ref]) Thanos Rule added `resendDelay` flag.
- [[ref]]([ref]) Thanos Receive flushes storage on hashring change.
- [[ref]]([ref]) Thanos Receive now traces forwarded requests.

### Changed

- [[ref]]([ref]) `query.replica-label` configuration can be provided more than once for multiple deduplication labels like: `--query.replica-label=prometheus_replica --query.replica-label=service`.
- [[ref]]([ref]) Thanos Store now can use smaller buffer sizes for Bytes pool; reducing memory for some requests.
- [[ref]]([ref]) & [[ref]]([ref]) Upgraded to Go 1.13.1
- [[ref]]([ref]) Thanos Receive change flag `labels` to `label` to be consistent with other commands.

### Fixed

- [[ref]]([ref]) Thanos now deletes block's file in correct order allowing to detect partial blocks without problems.
- [[ref]]([ref]) Thanos Store now removes invalid local cache blocks.
- [[ref]]([ref]) Thanos Sidecar cleanups all cache dirs after each compaction run.
- [[ref]]([ref]) Thanos Rule correctly parses Alertmanager URL if there is more `+` in it.
- [[ref]]([ref]) Iterating over object store is resilient to the edge case for some providers.
- [[ref]]([ref]) Fixed Azure potential failures (EOF) when requesting more data then blob has.
- [[ref]]([ref]) Thanos Store fixed memory leak for chunk pool.
- [[ref]]([ref]) Thanos Rule now now correctly links to query URL from rules and alerts.

## [v0.7.0]([ref]) - 2019.09.02

Accepted into CNCF:

- Thanos moved to new repository https://code.example.com/thanos-io/thanos
- Docker images moved to https://quay.io/thanos/thanos and mirrored at https://hub.docker.com/r/thanosio/thanos
- Slack moved to https://slack.cncf.io `#thanos`/`#thanos-dev`/`#thanos-prs`

### Added

- [[ref]]([ref]) Thanos components now exposes gRPC server metrics as soon as server starts, to provide more reliable data for instrumentation.
- [[ref]]([ref]) Thanos Receive now exposes `thanos_receive_config_hash`, `thanos_receive_config_last_reload_successful` and `thanos_receive_config_last_reload_success_timestamp_seconds` metrics to track latest configuration change
- [[ref]]([ref]) Thanos Sidecar added support for newest Prometheus streaming remote read added [here]([ref]). This massively improves memory required by single request for both Prometheus and sidecar. Single requests now should take constant amount of memory on sidecar, so resource consumption prediction is now straightforward. This will be used if you have Prometheus `2.13` or `2.12-master`.
- [[ref]]([ref]) Added `part_size` configuration option for HTTP multipart requests minimum part size for S3 storage type
- [[ref]]([ref]) Thanos Receive now exposes `thanos_receive_hashring_nodes` and `thanos_receive_hashring_tenants` metrics to monitor status of hash-rings
- [[ref]]([ref]) Thanos Sidecar added `/-/ready` and `/-/healthy` endpoints to Thanos sidecar.
- [[ref]]([ref]) Thanos Compact added `/-/ready` and `/-/healthy` endpoints to Thanos compact.
- [[ref]]([ref]) Thanos Query added hidden flag to allow the use of downsampled resolution data for instant queries.
- [[ref]]([ref]) Thanos Store Gateway can now allow the specifying of supported time ranges it will serve (time sharding). Flags: `min-time` & `max-time`

### Changed

- [[ref]]([ref]) Upgraded important dependencies: Prometheus to 2.12-rc.0. TSDB is now part of Prometheus.
- [[ref]]([ref]) Upgraded important dependencies: Prometheus to 2.11.1 and TSDB to 0.9.1. Some changes affecting Querier:
  - [ENHANCEMENT] Query performance improvement: Efficient iteration and search in HashForLabels and HashWithoutLabels. [ref]
  - [ENHANCEMENT] Optimize queries using regexp for set lookups. tsdb#602
  - [BUGFIX] prometheus_tsdb_compactions_failed_total is now incremented on any compaction failure. tsdb#613
  - [BUGFIX] PromQL: Correctly display {**name**="a"}.
- [[ref]]([ref]) Thanos Query still warns on store API duplicate, but allows a single one from duplicated set. This is gracefully warn about the problematic logic and not disrupt immediately.
- [[ref]]([ref]) Thanos Compact exposes flag to disable downsampling `downsampling.disable`.

### Fixed

- [[ref]]([ref]) Thanos Query `/series` API end-point now properly returns an empty array just like Prometheus if there are no results
- [[ref]]([ref]) Thanos now efficiently reuses HTTP keep-alive connections
- [[ref]]([ref]) Thanos Receive fixed race condition in hashring
- [[ref]]([ref]) Thanos fixed value of GOMAXPROCS inside container.
- [[ref]]([ref]) Fix for CVE-2019-10215

### Deprecated

- [[ref]]([ref]) Thanos Query and Receive now use common instrumentation middleware. As as result, for sake of `http_requests_total` and `http_request_duration_seconds_bucket`; Thanos Query no longer exposes `thanos_query_api_instant_query_duration_seconds`, `thanos_query_api_range_query_duration_second` metrics and Thanos Receive no longer exposes `thanos_http_request_duration_seconds`, `thanos_http_requests_total`, `thanos_http_response_size_bytes`.
- [[ref]]([ref]) Thanos Bench deprecated.

## [v0.6.0]([ref]) - 2019.07.18

### Added

- [[ref]]([ref]) Added `thanos check rules` linter for Thanos rule rules files.

- [[ref]]([ref]) Add support for specifying a maximum amount of retries when using Azure Blob storage (default: no retries).

- [[ref]]([ref]) Thanos Compact now exposes new metrics `thanos_compact_downsample_total` and `thanos_compact_downsample_failures_total` which are useful to catch when errors happen

- [[ref]]([ref]) Thanos Query/Rule now exposes metrics `thanos_querier_store_apis_dns_provider_results` and `thanos_ruler_query_apis_dns_provider_results` which tell how many addresses were configured and how many were actually discovered respectively

- [[ref]]([ref]) Add a web UI to show the state of remote storage.

- [[ref]]([ref]) Thanos Receive gained basic hashring support

- [[ref]]([ref]) Thanos Receive got a new metric `thanos_http_requests_total` which shows how many requests were handled by it

- [[ref]]([ref]) Thanos Receive got an ability to forward time series data between nodes. Now you can pass the hashring configuration via `--receive.hashrings-file`; the refresh interval `--receive.hashrings-file-refresh-interval`; the name of the local node's name `--receive.local-endpoint`; and finally the header's name which is used to determine the tenant `--receive.tenant-header`.

- [[ref]]([ref]) Support for the Jaeger tracer has been added!

*breaking* New common flags were added for configuring tracing: `--tracing.config-file` and `--tracing.config`. You can either pass a file to Thanos with the tracing configuration or pass it in the command line itself. Old `--gcloudtrace.*` flags were removed :warning:

To migrate over the old `--gcloudtrace.*` configuration, your tracing configuration should look like this:

```yaml
---
type: STACKDRIVER
config:
  - service_name: "foo"
    project_id: "123"
    sample_factor: 123
```

The other `type` you can use is `JAEGER` now. The `config` keys and values are Jaeger specific and you can find all of the information [here](https://github.com/jaegertracing/jaeger-client-go#environment-variables).

### Changed

- [[ref]]([ref]) Add support for multiple label-sets in Info gRPC service. This deprecates the single `Labels` slice of the `InfoResponse`, in a future release backward compatible handling for the single set of Labels will be removed. Upgrading to v0.6.0 or higher is advised. *breaking* If you run have duplicate queries in your Querier configuration with hierarchical federation of multiple Queries this PR makes Thanos Querier to detect this case and block all duplicates. Refer to 0.6.1 which at least allows for single replica to work.

- [[ref]]([ref]) Removes `http_request_duration_microseconds` (Summary) and adds `http_request_duration_seconds` (Histogram) from http server instrumentation used in Thanos APIs and UIs.

- [[ref]]([ref]) Sidecar now waits on Prometheus' external labels before starting the uploading process

- [[ref]]([ref]) Thanos Receive now exposes metrics `thanos_http_request_duration_seconds` and `thanos_http_response_size_bytes` properly of each handler

- [[ref]]([ref]) Iteration limit has been lifted from the LRU cache so there should be no more spam of error messages as they were harmless

- [[ref]]([ref]) Thanos Query now fails early on a query which only uses external labels - this improves clarity in certain situations

### Fixed

- [[ref]]([ref]) Some context handling issues were fixed in Thanos Compact; some unnecessary memory allocations were removed in the hot path of Thanos Store.

- [[ref]]([ref]) Compactor now correctly propagates retriable/haltable errors which means that it will not unnecessarily restart if such an error occurs

- [[ref]]([ref]) Receive now correctly handles SIGINT and closes without deadlocking

- [[ref]]([ref]) Fixed inflated values problem with `sum()` on Thanos Query

- [[ref]]([ref]) Fixed a problem with concurrent writes to a `map` in Thanos Query while rendering the UI

- [[ref]]([ref]) Fixed occasional panics in Compact and Store when using Azure Blob cloud storage caused by lack of error checking in client library.

- [[ref]]([ref]) Removed duplicated closing of the gRPC listener - this gets rid of harmless messages like `store gRPC listener: close tcp 0.0.0.0:10901: use of closed network connection` when those programs are being closed

### Deprecated

- [[ref]]([ref]) the old "Command-line flags" has been removed from Thanos Query UI since it was not populated and because we are striving for consistency

## [v0.5.0]([ref]) - 2019.06.05

TL;DR: Store LRU cache is no longer leaking, Upgraded Thanos UI to Prometheus 2.9, Fixed auto-downsampling, Moved to Go 1.12.5 and more.

This version moved tarballs to Golang 1.12.5 from 1.11 as well, so same warning applies if you use `container_memory_usage_bytes` from cadvisor. Use `container_memory_working_set_bytes` instead.

*breaking* As announced couple of times this release also removes gossip with all configuration flags (`--cluster.*`).

### Fixed

- [[ref]]([ref]) fixed major leak on store LRU cache for index items (postings and series).
- [[ref]]([ref]) sidecar is no longer blocking for custom Prometheus versions/builds. It only checks if flags return non 404, then it performs optional checks.
- [[ref]]([ref]) store/bucket: make getFor() work with interleaved resolutions.
- [[ref]]([ref]) querier correctly handles duplicated stores when some store changes external labels in place.

### Added

- [[ref]]([ref]) Allow configuring the response header timeout for the S3 client.

### Changed

- [[ref]]([ref]) *breaking* swift: Added support for cross-domain authentication by introducing `userDomainID`, `userDomainName`, `projectDomainID`, `projectDomainName`. The outdated terms `tenantID`, `tenantName` are deprecated and have been replaced by `projectID`, `projectName`.

- [[ref]]([ref]) Upgrade Thanos ui to Prometheus v2.9.1.

  Changes from the upstream:

  - query:
    - [ENHANCEMENT] Update moment.js and moment-timezone.js [PR [ref]]([ref])
    - [ENHANCEMENT] Support to query elements by a specific time [PR [ref]]([ref])
    - [ENHANCEMENT] Update to Bootstrap 4.1.3 [PR [ref]]([ref])
    - [BUGFIX] Limit number of merics in prometheus UI [PR [ref]]([ref])
    - [BUGFIX] Web interface Quality of Life improvements [PR [ref]]([ref])
  - rule:
    - [ENHANCEMENT] Improve rule views by wrapping lines [PR [ref]]([ref])
    - [ENHANCEMENT] Show rule evaluation errors on rules page [PR [ref]]([ref])

- [[ref]]([ref]) Moved CI and docker multistage to Golang 1.12.5 for latest mem alloc improvements.
- [[ref]]([ref]) Updated go-cos deps. (COS bucket client).
- [[ref]]([ref]) Updated google Golang API deps (GCS bucket client).
- [[ref]]([ref]) Updated minio deps (S3 bucket client). This fixes minio retries.

- [[ref]]([ref]) Use prometheus v2.9.2, common v0.4.0 & tsdb v0.8.0.

  Changes from the upstreams:

  - store gateway:
    - [ENHANCEMENT] Fast path for EmptyPostings cases in Merge, Intersect and Without.
  - store gateway & compactor:
    - [BUGFIX] Fix fd and vm_area leak on error path in chunks.NewDirReader.
    - [BUGFIX] Fix fd and vm_area leak on error path in index.NewFileReader.
  - query:
    - [BUGFIX] Make sure subquery range is taken into account for selection [ref]
    - [ENHANCEMENT] Check for cancellation on every step of a range evaluation. [ref]
    - [BUGFIX] Exponentation operator to drop metric name in result of operation. [ref]
    - [BUGFIX] Fix output sample values for scalar-to-vector comparison operations. [ref]
  - rule:
    - [BUGFIX] Reload rules: copy state on both name and labels. [ref]

## Deprecated

- [[ref]]([ref]) *breaking* Removed Gossip implementation. All `--cluster.*` flags removed and Thanos will error out if any is provided.

## [v0.4.0]([ref]) - 2019.05.3

:warning: **IMPORTANT** :warning: This is the last release that supports gossip. From Thanos v0.5.0, gossip will be completely removed.

This release also disables gossip mode by default for all components. See [this](docs/proposals-done/201809-gossip-removal.md) for more details.

:warning: This release moves Thanos docker images (NOT artifacts by accident) to Golang 1.12. This release includes change in GC's memory release which gives following effect:

> On Linux, the runtime now uses MADV_FREE to release unused memory. This is more efficient but may result in higher reported RSS. The kernel will reclaim the unused data when it is needed. To revert to the Go 1.11 behavior (MADV_DONTNEED), set the environment variable GODEBUG=madvdontneed=1.

If you want to see exact memory allocation of Thanos process:

- Use `go_memstats_heap_alloc_bytes` metric exposed by Golang or `container_memory_working_set_bytes` exposed by cadvisor.
- Add `GODEBUG=madvdontneed=1` before running Thanos binary to revert to memory releasing to pre 1.12 logic.

Using cadvisor `container_memory_usage_bytes` metric could be misleading e.g: [ref]

### Added

- [thanos.io](https://thanos.io) website & automation :tada:
- [[ref]]([ref]) compactor: Compactor & store gateway now handles incomplete uploads gracefully. Added hard limit on how long block upload can take (30m).
- [[ref]]([ref]) Remote write receiver component :heart: :heart: thanks to RedHat (a contributor) contribution.
- [[ref]]([ref]) Query's stores UI page is now sorted by type and old DNS or File SD stores are removed after 5 minutes (configurable via the new `--store.unhealthy-timeout=5m` flag).
- [[ref]]([ref]) Thanos support for Query API: /api/v1/labels. Notice that the API was added in Prometheus v2.6.
- [[ref]]([ref]) Ability to limit the maximum number of concurrent request to Series() calls in Thanos Store and the maximum amount of samples we handle.
- [[ref]]([ref]) Allow specifying region attribute in S3 storage configuration

:warning: **WARNING** :warning: [ref] adds a new default limit to Thanos Store: `--store.grpc.series-max-concurrency`. Most likely you will want to make it the same as `--query.max-concurrent` on Thanos Query.

New options:

New Store flags:

```
* `--store.grpc.series-sample-limit` limits the amount of samples that might be retrieved on a single Series() call. By default it is 0. Consider enabling it by setting it to more than 0 if you are running on limited resources.
* `--store.grpc.series-max-concurrency` limits the number of concurrent Series() calls in Thanos Store. By default it is 20. Considering making it lower or bigger depending on the scale of your deployment.
```

New Store metrics:

```
* `thanos_bucket_store_queries_dropped_total` shows how many queries were dropped due to the samples limit;
* `thanos_bucket_store_queries_concurrent_max` is a constant metric which shows how many Series() calls can concurrently be executed by Thanos Store;
* `thanos_bucket_store_queries_in_flight` shows how many queries are currently "in flight" i.e. they are being executed;
* `thanos_bucket_store_gate_duration_seconds` shows how many seconds it took for queries to pass through the gate in both cases - when that fails and when it does not.
```

New Store tracing span: \* `store_query_gate_ismyturn` shows how long it took for a query to pass (or not) through the gate.

- [[ref]]([ref]) Added option for another DNS resolver (miekg/dns client). Note that this is required to have SRV resolution working on [Golang 1.11+ with KubeDNS below v1.14]([ref])

  New Querier and Ruler flag: `-- store.sd-dns-resolver` which allows to specify resolver to use. Either `golang` or `miekgdns`

- [[ref]]([ref]) Allow to save some startup & sync time in store gateway as it is no longer needed to compute index-cache from block index on its own for larger blocks. The store Gateway still can do it, but it first checks bucket if there is index-cached uploaded already. In the same time, compactor precomputes the index cache file on every compaction.

  New Compactor flag: `--index.generate-missing-cache-file` was added to allow quicker addition of index cache files. If enabled it precomputes missing files on compactor startup. Note that it will take time and it's only one-off step per bucket.

- [[ref]]([ref]) Compact: Added new `--block-sync-concurrency` flag, which allows you to configure number of goroutines to use when syncing block metadata from object storage.
- [[ref]]([ref]) Query: Added `--store.response-timeout` flag. If a Store doesn't send any data in this specified duration then a Store will be ignored and partial data will be returned if it's enabled. 0 disables timeout.
- [[ref]]([ref]) S3 storage backend has graduated to `stable` maturity level.
- [[ref]]([ref]) Azure storage backend has graduated to `stable` maturity level.
- [[ref]]([ref]) S3: added trace functionality. You can add `trace.enable: true` to enable the minio client's verbose logging.
- [[ref]]([ref]) Compact: now has a hidden flag `--debug.accept-malformed-index`. Compaction index verification will ignore out of order label names.
- [[ref]]([ref]) GCS: added possibility to inline ServiceAccount into GCS config.
- [[ref]]([ref]) Compact: added new flag `--compact.concurrency`. Number of goroutines to use when compacting groups.
- [[ref]]([ref]) Query: added `--query.default-evaluation-interval`, which sets default evaluation interval for sub queries.
- [[ref]]([ref]) Ability to override Azure storage endpoint for other regions (China)
- [[ref]]([ref]) Query API `series` now supports POST method.
- [[ref]]([ref]) Query API `query_range` now supports POST method.

### Changed

- [[ref]]([ref]) Deprecated `partial_response_disabled` proto field. Added `partial_response_strategy` instead. Both in gRPC and Query API. No `PartialResponseStrategy` field for `RuleGroups` by default means `abort` strategy (old PartialResponse disabled) as this is recommended option for Rules and alerts.

  Metrics:

  - Added `thanos_rule_evaluation_with_warnings_total` to Ruler.
  - DNS `thanos_ruler_query_apis*` are now `thanos_ruler_query_apis_*` for consistency.
  - DNS `thanos_querier_store_apis*` are now `thanos_querier_store_apis__*` for consistency.
  - Query Gate `thanos_bucket_store_series*` are now `thanos_bucket_store_series_*` for consistency.
  - Most of thanos ruler metris related to rule manager has `strategy` label.

  Ruler tracing spans:

  - `/rule_instant_query HTTP[client]` is now `/rule_instant_query_part_resp_abort HTTP[client]"` if request is for abort strategy.

- [[ref]]([ref]): Upgraded Prometheus (~v2.7.0-rc.0 to v2.8.1) and TSDB (`v0.4.0` to `v0.6.1`) deps.

  Changes that affects Thanos:

  - query:
    - [ENHANCEMENT] In histogram_quantile merge buckets with equivalent le values. [ref].
    - [ENHANCEMENT] Show list of offending labels in the error message in many-to-many scenarios. [ref]
    - [BUGFIX] Fix panic when aggregator param is not a literal. [ref]
  - ruler:
    - [ENHANCEMENT] Reduce time that Alertmanagers are in flux when reloaded. [ref]
    - [BUGFIX] prometheus_rule_group_last_evaluation_timestamp_seconds is now a unix timestamp. [ref]
    - [BUGFIX] prometheus_rule_group_last_duration_seconds now reports seconds instead of nanoseconds. Fixes our [issue [ref]]([ref])
    - [BUGFIX] Fix sorting of rule groups. [ref]
  - store: [ENHANCEMENT] Fast path for EmptyPostings cases in Merge, Intersect and Without.
  - tooling: [FEATURE] New dump command to tsdb tool to dump all samples.
  - compactor:
    - [ENHANCEMENT] When closing the db any running compaction will be cancelled so it doesn't block.
    - [CHANGE] *breaking* Renamed flag `--sync-delay` to `--consistency-delay` [[ref]]([ref])

  For ruler essentially whole TSDB CHANGELOG applies between v0.4.0-v0.6.1: https://github.com/prometheus/tsdb/blob/master/CHANGELOG.md

  Note that this was added on TSDB and Prometheus: [FEATURE] Time-ovelapping blocks are now allowed. [ref] Whoever due to nature of Thanos compaction (distributed systems), for safety reason this is disabled for Thanos compactor for now.

- [[ref]]([ref]) Go has been updated to 1.12.
- [[ref]]([ref]) Gossip flags are now disabled by default and deprecated.
- [[ref]]([ref]) repair: Repair process now sorts the series and labels within block.
- [[ref]]([ref]) Store: index cache for requests. It now calculates the size properly (includes slice header), has anti-deadlock safeguard and reports more metrics.

### Fixed

- [[ref]]([ref]) `thanos_objstore_bucket_last_successful_upload_time` now does not appear when no blocks have been uploaded so far.
- [[ref]]([ref]) Bucket: verify no longer warns about overlapping blocks, that overlap `0s`
- [[ref]]([ref]) Compact: now correctly works with time series with duplicate labels.
- [[ref]]([ref]) Thanos Rule: UI now correctly shows evaluation time.
- [[ref]]([ref]) Query: now properly parses DNS SRV Service Discovery.
- [[ref]]([ref]) Store: added safeguard against merging posting groups segfault
- [[ref]]([ref]) Sidecar: added better handling of intermediate restarts.
- [[ref]]([ref]) Query: Fixed 30 seconds lag of adding new store to query.
- [[ref]]([ref]) Sidecar: Make config reloader file writes atomic.
- [[ref]]([ref]) Query: now advertises Min & Max Time accordingly to the nodes.
- [[ref]]([ref]) Ruler is now able to return long time range queries.
- [[ref]]([ref]) Compact: Skip compaction for blocks with no samples.
- [[ref]]([ref]) Downsampling works back again. Deferred closer errors are now properly captured.

## [v0.3.2]([ref]) - 2019.03.04

### Added

- [[ref]]([ref]) New read API endpoint for api/v1/rules and api/v1/alerts.
- [[ref]]([ref]) Store: fix set index cache LRU

:warning: **WARNING** :warning: [ref] fix fixes actual handling of `index-cache-size`. Handling of limit for this cache was broken so it was unbounded all the time. From this release actual value matters and is extremely low by default. To "revert" the old behaviour (no boundary), use a large enough value.

### Fixed

- [[ref]]([ref]) Store Gateway matcher regression for intersecting with empty posting.
- [[ref]]([ref]) Fixed race condition in sidecare between reloader and shipper.

## [v0.3.1]([ref]) - 2019.02.18

### Fixed

- [[ref]]([ref]) Store Gateway crashing due to `slice bounds out of range`.
- [[ref]]([ref]) Store Gateway matcher regression for `<>` `!=`.

## [v0.3.0]([ref]) - 2019.02.08

### Added

- Support for gzip compressed configuration files before envvar substitution for reloader package.
- `bucket inspect` command for better insights on blocks in object storage.
- Support for [Tencent COS](docs/storage.md#tencent-cos) object storage.
- Partial Response disable option for StoreAPI and QueryAPI.
- Partial Response disable button on Thanos UI
- We have initial docs for goDoc documentation!
- Flags for Querier and Ruler UIs: `--web.route-prefix`, `--web.external-prefix`, `--web.prefix-header`. Details [here](docs/components/query.md#expose-ui-on-a-sub-path)

### Fixed

- [[ref]]([ref]) - Fixed store label values api to add also external label values.
- [[ref]]([ref]) - Fixed sidecar logic for proxying series that has more than 2^16 samples from Prometheus.
- [[ref]]([ref]) - Fixed S3 authentication sequence. You can see new sequence enumerated [here](https://code.example.com/thanos-io/thanos/blob/master/docs/storage.md#aws-s3-configuration)
- [[ref]]([ref]) - Fixed race conditions and edge cases for Thanos Querier fanout logic.
- [[ref]]([ref]) - Fixed index cache when asked buffer size is bigger than cache max size.

### Changed

- [[ref]]([ref]) Massive improvement for compactor. Downsampling memory consumption was reduce to only store labels and single chunks per each series.
- Qurerier UI: Store page now shows the store APIs per component type.
- Prometheus and TSDB deps are now up to date with ~2.7.0 Prometheus version. Lot's of things has changed. See details [here [ref]]([ref]) Known changes that affects us:
  - prometheus/prometheus/discovery/file
    - [ENHANCEMENT] Discovery: Improve performance of previously slow updates of changes of targets. [ref]
    - [BUGFIX] Wait for service discovery to stop before exiting [ref] ??
  - prometheus/prometheus/promql:
    - **[ENHANCEMENT] Subqueries support. [ref]**
    - [BUGFIX] PromQL: Fix a goroutine leak in the lexer/parser. [ref]
    - [BUGFIX] Change max/min over_time to handle NaNs properly. [ref]
    - [BUGFIX] Check label name for `count_values` PromQL function. [ref]
    - [BUGFIX] Ensure that vectors and matrices do not contain identical label-sets. [ref]
    - [ENHANCEMENT] Optimize PromQL aggregations [ref]
    - [BUGFIX] Only add LookbackDelta to vector selectors [ref]
    - [BUGFIX] Reduce floating point errors in stddev and related functions [ref]
  - prometheus/prometheus/rules:
    - New metrics exposed! (prometheus evaluation!)
    - [ENHANCEMENT] Rules: Error out at load time for invalid templates, rather than at evaluation time. [ref]
  - prometheus/tsdb/index: Index reader optimizations.
- Thanos store gateway flag for sync concurrency (`block-sync-concurrency` with `20` default, so no change by default)
- S3 provider:
  - Added `put_user_metadata` option to config.
  - Added `insecure_skip_verify` option to config.

### Deprecated

- Tests against Prometheus below v2.2.1. This does not mean *lack* of support for those. Only that we don't tests the compatibility anymore. See [[ref]]([ref]) for details.

## [v0.2.1]([ref]) - 2018.12.27

### Added

- Relabel drop for Thanos Ruler to enable replica label drop and alert deduplication on AM side.
- Query: Stores UI page available at `/stores`.

![](docs/img/query_ui_stores.png)

### Fixed

- Thanos Rule Alertmanager DNS SD bug.
- DNS SD bug when having SRV results with different ports.
- Move handling of HA alertmanagers to be the same as Prometheus.
- Azure iteration implementation flaw.

## [v0.2.0]([ref]) - 2018.12.10

Next Thanos release adding support to new discovery method, gRPC mTLS and two new object store providers (Swift and Azure).

Note lots of necessary breaking changes in flags that relates to bucket configuration.

### Deprecated

- *breaking*: Removed all bucket specific flags as we moved to config files:
  - --gcs-bucket=\<bucket\>
  - --s3.bucket=\<bucket\>
  - --s3.endpoint=\<api-url\>
  - --s3.access-key=\<key\>
  - --s3.insecure
  - --s3.signature-version2
  - --s3.encrypt-sse
  - --gcs-backup-bucket=\<bucket\>
  - --s3-backup-bucket=\<bucket\>
- *breaking*: Removed support of those environment variables for bucket:
  - S3_BUCKET
  - S3_ENDPOINT
  - S3_ACCESS_KEY
  - S3_INSECURE
  - S3_SIGNATURE_VERSION2
- *breaking*: Removed provider specific bucket metrics e.g `thanos_objstore_gcs_bucket_operations_total` in favor of of generic bucket operation metrics.

### Changed

- *breaking*: Added `thanos_` prefix to memberlist (gossip) metrics. Make sure to update your dashboards and rules.
- S3 provider:
  - Set `"X-Amz-Acl": "bucket-owner-full-control"` metadata for s3 upload operation.

### Added

- Support for heterogeneous secure gRPC on StoreAPI.
- Handling of scalar result in rule node evaluating rules.
- Flag `--objstore.config-file` to reference to the bucket configuration file in yaml format. Detailed information can be found in document [storage](docs/storage.md).
- File service discovery for StoreAPIs:
- In `thanos rule`, static configuration of query nodes via `--query`
- In `thanos rule`, file based discovery of query nodes using `--query.file-sd-config.files`
- In `thanos query`, file based discovery of store nodes using `--store.file-sd-config.files`
- `/-/healthy` endpoint to Querier.
- DNS service discovery to static and file based configurations using the `dns+` and `dnssrv+` prefixes for the respective lookup. Details [here](docs/service-discovery.md)
- `--cluster.disable` flag to disable gossip functionality completely.
- Hidden flag to configure max compaction level.
- Azure Storage.
- OpenStack Swift support.
- Thanos Ruler `thanos_rule_loaded_rules` metric.
- Option for JSON logger format.

### Fixed

- Issue whereby the Proxy Store could end up in a deadlock if there were more than 9 stores being queried and all returned an error.
- Ruler tracing causing panics.
- GatherIndexStats panics on duplicated chunks check.
- Clean up of old compact blocks on compact restart.
- Sidecar too frequent Prometheus reload.
- `thanos_compactor_retries_total` metric not being registered.

## [v0.1.0]([ref]) - 2018.09.14

Initial version to have a stable reference before [gossip protocol removal](docs/proposals-done/201809-gossip-removal.md).

### Added

- Gossip layer for all components.
- StoreAPI gRPC proto.
- TSDB block upload logic for Sidecar.
- StoreAPI logic for Sidecar.
- Config and rule reloader logic for Sidecar.
- On-the fly result merge and deduplication logic for Querier.
- Custom Thanos UI (based mainly on Prometheus UI) for Querier.
- Optimized object storage fetch logic for Store.
- Index cache and chunk pool for Store for better memory usage.
- Stable support for Google Cloud Storage object storage.
- StoreAPI logic for Querier to support Thanos federation (experimental).
- Support for S3 minio-based AWS object storage (experimental).
- Compaction logic of blocks from multiple sources for Compactor.
- Optional Compaction fixed retention.
- Optional downsampling logic for Compactor (experimental).
- Rule (including alerts) evaluation logic for Ruler.
- Rule UI with hot rules reload.
- StoreAPI logic for Ruler.
- Basic metric orchestration for all components.
- Verify commands with potential fixes (experimental).
- Compact / Downsample offline commands.
- Bucket commands.
- Downsampling support for UI.
- Grafana dashboards for Thanos components.
