# Changelog

## main / unreleased

* [BUGFIX] TSDB: Register `prometheus_tsdb_sample_ooo_delta` metric properly. [ref]

## 3.8.1 / 2025-12-16

* [BUGFIX] remote: Fix Remote Write receiver, so it does not send wrong response headers for v1 flow and cause Prometheus senders to emit false partial error log and metrics. [ref]

## 3.8.0 / 2025-11-28

* [CHANGE] Remote-write: Update receiving to [2.0-rc.4 spec](https://github.com/prometheus/docs/blob/60c24e450010df38cfcb4f65df874f6f9b26dbcb/docs/specs/prw/remote_write_spec_2_0.md). "created timestamp" (CT) is now called "start timestamp" (ST). [ref]
* [CHANGE] TSDB: Native Histogram Custom Bounds with a NaN threshold are now rejected. [ref]
* [FEATURE] OAuth2: support jwt-bearer grant-type (RFC7523 3.1). [ref]
* [FEATURE] Dockerfile: Add OpenContainers spec labels to Dockerfile. [ref]
* [FEATURE] SD: Add unified AWS service discovery for ec2, lightsail and ecs services. [ref]
* [FEATURE] Native histograms are now a stable, but optional feature, use the `scrape_native_histogram` config setting. [ref] [ref]
* [FEATURE] UI: Support anchored and smoothed keyword in promql editor. [ref]
* [FEATURE] UI: Show detailed relabeling steps for each discovered target. [ref]
* [FEATURE] Alerting: Add urlQueryEscape to template functions. [ref]
* [FEATURE] Promtool: Add  Remote-Write 2.0 support to `promtool push metrics` via the `--protobuf_message` flag. [ref]
* [ENHANCEMENT] Clarify the docs about handling negative native histograms.  [ref]
* [ENHANCEMENT] Mixin: Add static UID to the remote-write dashboard. [ref]
* [ENHANCEMENT] PromQL: Reconcile mismatched NHCB bounds in `Add` and `Sub`. [ref]
* [ENHANCEMENT] Alerting: Add "unknown" state for alerting rules that haven't been evaluated yet. [ref]
* [ENHANCEMENT] Scrape: Allow simultaneous use of classic histogram → NHCB conversion and zero-timestamp ingestion. [ref]
* [ENHANCEMENT] UI: Add smoothed/anchored in explain. [ref]
* [ENHANCEMENT] OTLP: De-duplicate any `target_info` samples with the same timestamp for the same series. [ref]
* [ENHANCEMENT] Document `use_fips_sts_endpoint` in `sigv4` config sections. [ref]
* [ENHANCEMENT] Document Prometheus Agent. [ref]
* [PERF] PromQL: Speed up parsing of variadic functions. [ref]
* [PERF] UI: Speed up alerts/rules/... pages by not rendering collapsed content. [ref]
* [PERF] UI: Performance improvement when getting label name and values in promql editor. [ref]
* [PERF] UI: Speed up /alerts for many firing alerts via virtual scrolling.  [ref]
* [BUGFIX] PromQL: Fix slice indexing bug in info function on churning series. [ref]
* [BUGFIX] API: Reduce lock contention on `/api/v1/targets`. [ref]
* [BUGFIX] PromQL: Consistent handling of gauge vs. counter histograms in aggregations. [ref]
* [BUGFIX] TSDB: Allow NHCB with -Inf as the first custom value. [ref]
* [BUGFIX] UI: Fix duplicate loading of data from the API speed up rendering of some pages. [ref]
* [BUGFIX] Old UI: Fix createExpressionLink to correctly build /graph URLs so links from Alerts/Rules work again. [ref]
* [BUGFIX] PromQL: Avoid panic when parsing malformed `info` call. [ref]
* [BUGFIX] PromQL: Include histograms when enforcing sample_limit. [ref]
* [BUGFIX] Config: Fix panic if TLS CA file is absent. [ref]
* [BUGFIX] PromQL: Fix `histogram_fraction` for classic histograms and NHCB if lower bound is in the first bucket. [ref]

## 3.7.3 / 2025-10-29

* [BUGFIX] UI: Revert changed (and breaking) redirect behavior for `-web.external-url` if `-web.route-prefix` is configured, which was introduced in [ref]. [ref]
* [BUGFIX] Fix federation of some native histograms. [ref] [ref]
* [BUGFIX] promtool: `check config` would fail when `--lint=none` flag was set. [ref] [ref]
* [BUGFIX] Remote-write: fix a deadlock in the queue resharding logic that can lead to suboptimal queue behavior. [ref]

## 3.7.2 / 2025-10-22

* [BUGFIX] AWS SD: Fix AWS SDK v2 credentials handling for EC2 and Lightsail discovery. [ref]
* [BUGFIX] AWS SD: Load AWS region from IMDS when not set. [ref]
* [BUGFIX] Relabeling: Fix `labelmap` action validation with the legacy metric name validation scheme. [ref]
* [BUGFIX] PromQL: Fix parsing failure when `anchored` and `smoothed` are used as metric names and label names. [ref]
* [BUGFIX] PromQL: Fix formatting of range vector selectors with `smoothed`/`anchored` modifier. [ref]

## 3.7.1 / 2025-10-16

* [BUGFIX] OTLP: Prefix `key_` to label name when translating an OTel attribute name starting with a single underscore, and keep multiple consecutive underscores in label name when translating an OTel attribute name. This reverts the breaking changes introduced in 3.7.0. [ref]

## 3.7.0 / 2025-10-15

* [CHANGE] Remote-write: the following metrics are deprecated:
   - `prometheus_remote_storage_samples_in_total`, use `prometheus_wal_watcher_records_read_total{type="samples"}` and `prometheus_remote_storage_samples_dropped_total` instead,
   - `prometheus_remote_storage_histograms_in_total`, use `prometheus_wal_watcher_records_read_total{type=~".*histogram_samples"}` and `prometheus_remote_storage_histograms_dropped_total` instead,
   - `prometheus_remote_storage_exemplars_in_total`, use `prometheus_wal_watcher_records_read_total{type="exemplars"}` and `prometheus_remote_storage_exemplars_dropped_total` instead,
   - `prometheus_remote_storage_highest_timestamp_in_seconds`, use the more accurate `prometheus_remote_storage_queue_highest_timestamp_seconds` instead in dashboards and alerts to properly account for relabeling and for more accuracy. [ref]
* [FEATURE] PromQL: Add support for experimental anchored and smoothed rate behind feature flag `promql-extended-range-selectors`. [ref]
* [FEATURE] Federation: Add support for native histograms with custom buckets (NHCB). [ref]
* [FEATURE] PromQL: Add `first_over_time(...)` and `ts_of_first_over_time(...)` behind feature flag `experimental-promql-functions`. [ref] [ref]
* [FEATURE] Remote-write: Add support for Azure Workload Identity as an authentication method for the receiver. [ref]
* [FEATURE] Remote-write: Add type and unit labels to outgoing time series in remote-write 2.0 when the `type-and-unit-labels` feature flag is enabled. [ref]
* [FEATURE] OTLP: Write start time of metrics as created time zero samples into TSDB when `created-timestamp-zero-ingestion` feature flag is enabled. [ref]
* [ENHANCEMENT] PromQL: Add warn-level annotations for counter reset conflicts in certain histogram operations. [ref] [ref]
* [ENHANCEMENT] UI: Add scrape interval and scrape timeout to targets page. [ref]
* [ENHANCEMENT] TSDB: Reduce the resolution of native histograms read from chunks or remote read if the schema is exponential. [ref]
* [ENHANCEMENT] Remote write: Add logging for unexpected metadata in sample batches, when metadata entries are found in samples-only batches. [ref] [ref]
* [ENHANCEMENT] Rules: Support concurrent evaluation for rules querying `ALERTS` and `ALERTS_FOR_STATE`. [ref]
* [ENHANCEMENT] TSDB: Add logs to improve visibility into internal operations. [ref]
* [PERF] OTLP: Write directly to TSDB instead of passing through a Remote-Write adapter when receiving OTLP metrics. [ref]
* [PERF] OTLP: Reduce number of logs emitted from OTLP endpoint. No need to log duplicate sample errors. [ref]
* [PERF] PromQL: Move more work to preprocessing step. [ref]
* [PERF] PromQL: Reduce allocations when walking the syntax tree. [ref]
* [PERF] TSDB: Optimize appender creation, slightly speeding up startup. [ref]
* [PERF] TSDB: Improve speed of querying a series with multiple matchers. [ref]
* [BUGFIX] Alerting: Mutating alerts relabeling (using `replace` actions, etc.) within a `alertmanager_config.alert_relabel_configs` block is now scoped correctly and no longer yields altered alerts to subsequent blocks. [ref]
* [BUGFIX] Config: Infer valid escaping scheme when scrape config validation scheme is set. [ref]
* [BUGFIX] TSDB: Correctly handle appending mixed-typed samples to the same series. [ref] [ref] [ref] [ref] [ref]
* [BUGFIX] Remote-write: Prevent sending unsupported native histograms with custom buckets (NHCB) over Remote-write 1.0, log warning. [ref]
* [BUGFIX] TSDB: Fix metadata entries handling on `metadata-wal-records` experimental feature for native histograms with custom buckets (NHCB) in protobuf scraping. [ref]
* [BUGFIX] TSDB: Ignore Native Histograms with invalid schemas during WAL/WBL replay. [ref]
* [BUGFIX] PromQL: Avoid empty metric names in annotations for `histogram_quantile()`. [ref]
* [BUGFIX] PromQL: Correct inaccurate character positions in errors for some aggregate expressions. [ref] [ref]
* [BUGFIX] PromQL: Fix `info()` function on churning series. [ref]
* [BUGFIX] PromQL: Set native histogram to gauge type when subtracting or multiplying/dividing with negative factors. [ref]
* [BUGFIX] TSDB: Reject unsupported native histogram schemas when attempting to append to TSDB. For scrape and remote-write implement reducing the resolution to fit the maximum if the schema is within the -9 to 52. [ref]
* [BUGFIX] Remote-write: Fix HTTP handler to return after writing error response for invalid compression. [ref]
* [BUGFIX] Remote-write: Return HTTP error `400` instead of `5xx` for wrongly formatted Native Histograms. [ref]
* [BUGFIX] Scrape: Prevent staleness markers from generating unnecessary series. [ref]
* [BUGFIX] TSDB: Avoid misleading `Failed to calculate size of \"wal\" dir` error logs during WAL clean-up. [ref]
* [BUGFIX] TSDB: Prevent erroneously dropping series records during WAL checkpoints. [ref]
* [BUGFIX] UI: Fix redirect to path of `-web.external-url` if `-web.route-prefix` is configured. [ref]
* [BUGFIX] Remote-write: Do not panic on invalid symbol table in remote-write 2.0. [ref]

## 3.6.0 / 2025-09-17

* [FEATURE] PromQL: Add `step()`, and `min()` and `max()` on durations, behind feature flag `promql-duration-expr`. [ref]
* [FEATURE] API: Add a `/v1/status/tsdb/blocks` endpoint exposing metadata about loaded blocks. [ref]
* [FEATURE] Templates: Add `toDuration()` and `now()` functions. [ref]
* [ENHANCEMENT] Discovery: Add support for attaching namespace metadata to targets. [ref]
* [ENHANCEMENT] OTLP: Support new `UnderscoreEscapingWithoutSuffixes` strategy via `otlp.translation_strategy`. [ref]
* [ENHANCEMENT] OTLP: Support including scope metadata as metric labels via `otlp.promote_scope_metadata`. [ref]
* [ENHANCEMENT] OTLP: Add `__type__` and `__unit__` labels when feature flag `type-and-unit-labels` is enabled. [ref]
* [ENHANCEMENT] Tracing: Send the traceparent HTTP header during scrapes. [ref]
* [ENHANCEMENT] UI: Add option to disable info and warning query messages under `Query page settings`. [ref]
* [ENHANCEMENT] UI: Improve metadata handling for `_count/_sum/_bucket` suffixes. [ref]
* [ENHANCEMENT] TSDB: Track stale series in the Head block via the `prometheus_tsdb_head_stale_series` metric. [ref]
* [PERF] PromQL: Improve performance due to internal optimizations. [ref]
* [BUGFIX] Config: Fix "unknown global name escaping method" error messages produced during config validation. [ref]
* [BUGFIX] Discovery: Fix race condition during shutdown. [ref]
* [BUGFIX] OTLP: Generate `target_info` samples between the earliest and latest samples per resource. [ref]
* [BUGFIX] PromQL: Fail when `NaN` is passed as parameter to `topk()`, `bottomk()`, `limitk()` and `limit_ratio()`. [ref]
* [BUGFIX] PromQL: Fix extrapolation for native counter histograms. [ref]
* [BUGFIX] PromQL: Reduce numerical errors by disabling some optimizations. [ref]
* [BUGFIX] PromQL: Fix inconsistencies when using native histograms in subqueries. [ref]
* [BUGFIX] PromQL: Fix inconsistent annotations for `rate()` and `increase()` on histograms when feature flag `type-and-unit-labels` is enabled. [ref]
* [BUGFIX] Scraping: Fix memory corruption in `slicelabels` builds. [ref]
* [BUGFIX] TSDB: Fix panic on append when feature flag `created-timestamp-zero-ingestion` is enabled. [ref]
* [BUGFIX] TSDB: Fix panic on append for native histograms with empty buckets. [ref]

## 3.5.0 / 2025-07-14

* [FEATURE] PromQL: Add experimental type and unit metadata labels, behind feature flag `type-and-unit-labels`. [ref] [ref] [ref] [ref]
* [FEATURE] PromQL: Add `ts_of_(min|max|last)_over_time`, behind feature flag `experimental-promql-functions`. [ref] [ref]
* [FEATURE] Scraping: Add global option `always_scrape_classic_histograms` to scrape a classic histogram even if it is also exposed as native. [ref]
* [FEATURE] OTLP: New config options `promote_all_resource_attributes` and `ignore_resource_attributes`. [ref]
* [FEATURE] Discovery: New service discovery for STACKIT Cloud. [ref]
* [ENHANCEMENT] Hetzner SD: Add `label_selector` to filter servers. [ref]
* [ENHANCEMENT] PromQL: support non-constant parameter in aggregations like `quantile` and `topk`. [ref]
* [ENHANCEMENT] UI: Better total target count display when using `keep_dropped_targets` option. [ref]
* [ENHANCEMENT] UI: Add simple filtering on the `/rules` page. [ref]
* [ENHANCEMENT] UI: Display query stats in hover tooltip over table query tab. [ref]
* [ENHANCEMENT] UI: Clear search field on `/targets` page. [ref]
* [ENHANCEMENT] Rules: Check that rules parse without error earlier at startup. [ref]
* [ENHANCEMENT] Promtool: Optional fuzzy float64 comparison in rules unittests. [ref]
* [PERF] PromQL: Reuse `histogramStatsIterator` where possible. [ref]
* [PERF] PromQL: Reuse storage for custom bucket values for native histograms. [ref]
* [PERF] UI: Optimize memoization and search debouncing on `/targets` page. [ref]
* [PERF] UI: Fix full-page re-rendering when opening status nav menu. [ref]
* [PERF] Kubernetes SD: use service cache.Indexer to achieve better performance. [ref]
* [PERF] TSDB: Optionally use Direct IO for chunks writing. [ref]
* [PERF] TSDB: When fetching label values, stop work earlier if the limit is reached. [ref]
* [PERF] Labels: Simpler/faster stringlabels encoding. [ref]
* [PERF] Scraping: Reload scrape pools concurrently. [ref] [ref]
* [BUGFIX] Top-level: Update GOGC before loading TSDB. [ref]
* [BUGFIX] Config: Respect GOGC environment variable if no "runtime" block exists. [ref]
* [BUGFIX] PromQL: Fix native histogram `last_over_time`. [ref]
* [BUGFIX] PromQL: Fix reported parser position range in errors for aggregations wrapped in ParenExpr [ref] [ref]
* [BUGFIX] PromQL: Don't emit a value from `histogram_fraction` or `histogram_quantile` if classic and native histograms are present at the same timestamp. [ref]
* [BUGFIX] PromQL: Incorrect rounding of `[1001ms]` to `[1s]` and similar. [ref]
* [BUGFIX] PromQL: Fix inconsistent / sometimes negative `histogram_count` and `histogram_sum`. [ref]
* [BUGFIX] PromQL: Improve handling of NaNs in native histograms. [ref]
* [BUGFIX] PromQL: Fix unary operator precedence in duration expressions. [ref]
* [BUGFIX] PromQL: Improve consistency of `avg` aggregation and `avg_over_time`. [ref] [ref]
* [BUGFIX] UI: Add query warnings and info to graph view. [ref] [ref]
* [BUGFIX] API: Add HTTP `Vary: Origin` header to responses to avoid cache poisoning. [ref]
* [BUGFIX] Discovery: Avoid deadlocks by taking locks in consistent order. [ref]
* [BUGFIX] Remote-write: For Azure AD auth, allow empty `client_id` to suppport system assigned managed identity. [ref]
* [BUGFIX] Scraping: Fix rare memory corruption bug. [ref]
* [BUGFIX] Scraping: continue handling custom-bucket histograms after an exponential histogram is encountered. [ref]
* [BUGFIX] OTLP: Default config not respected when `otlp:` block is unset. [ref]

## 3.4.2 / 2025-06-26

* [BUGFIX] OTLP receiver: Fix default configuration not being respected if the `otlp:` block is unset in the config file. [ref]

## 3.4.1 / 2025-05-31

* [BUGFIX] Parser: Add reproducer for a dangling-reference issue in parsers. [ref]

## 3.4.0 / 2025-05-17

* [CHANGE] Config: Make setting out-of-order native histograms feature (`--enable-feature=ooo-native-histograms`) a no-op. Out-of-order native histograms are now always enabled when `out_of_order_time_window` is greater than zero and `--enable-feature=native-histograms` is set. [ref]
* [FEATURE] OTLP translate: Add feature flag for optionally translating OTel explicit bucket histograms into native histograms with custom buckets. [ref]
* [FEATURE] OTLP translate: Add option to receive OTLP metrics without translating names or attributes. [ref]
* [FEATURE] PromQL: allow arithmetic operations in durations in PromQL parser. [ref]
* [FEATURE] OTLP receiver: Add primitive support for ingesting OTLP delta metrics as-is. [ref]
* [ENHANCEMENT] PromQL: histogram_fraction for bucket histograms. [ref]
* [ENHANCEMENT] TSDB: add `prometheus_tsdb_wal_replay_unknown_refs_total` and `prometheus_tsdb_wbl_replay_unknown_refs_total` metrics to track unknown series references during WAL/WBL replay. [ref]
* [ENHANCEMENT] Scraping: Add config option for escaping scheme request. [ref]
* [ENHANCEMENT] Config: Add global config option for convert_classic_histograms_to_nhcb. [ref]
* [ENHANCEMENT] Alerting: make batch size configurable (`--alertmanager.notification-batch-size`). [ref]
* [PERF] Kubernetes SD: make endpointSlice discovery more efficient. [ref]
* [BUGFIX] Config: Fix auto-reload on changes to rule and scrape config files. [ref]
* [BUGFIX] Scraping: Skip native histogram series if ingestion is disabled. [ref]
* [BUGFIX] TSDB: Handle metadata/tombstones/exemplars for duplicate series during WAL replay. [ref]
* [BUGFIX] TSDB: Avoid processing exemplars outside the valid time range during WAL replay. [ref]
* [BUGFIX] Promtool: Add feature flags for PromQL features. [ref]
* [BUGFIX] Rules: correct logging of alert name & template data. [ref]
* [BUGFIX] PromQL: Use arithmetic mean for `histogram_stddev()` and `histogram_stdvar()` . [ref]

## 3.3.0 / 2025-04-15

* [FEATURE] PromQL: Implement `idelta()` and `irate()` for native histograms. [ref]
* [ENHANCEMENT] Scaleway SD: Add `__meta_scaleway_instance_public_ipv4_addresses` and `__meta_scaleway_instance_public_ipv6_addresses` labels. [ref]
* [ENHANCEMENT] TSDB: Reduce locking while reloading blocks. [ref]
* [ENHANCEMENT] PromQL: Allow UTF-8 labels in `label_replace()`. [ref]
* [ENHANCEMENT] Promtool: `tsdb create-blocks-from openmetrics` can now read from a Pipe. [ref]
* [ENHANCEMENT] Rules: Add support for anchors and aliases in rule files. [ref]
* [ENHANCEMENT] Dockerfile: Make `/prometheus` writable. [ref]
* [ENHANCEMENT] API: Include scrape pool name for dropped targets in `/api/v1/targets`. [ref]
* [ENHANCEMENT] UI: Improve time formatting and copying of selectors. [ref] [ref]
* [ENHANCEMENT] UI: Bring back vertical grid lines and graph legend series toggling instructions. [ref] [ref]
* [ENHANCEMENT] Mixin: The `cluster` label can be customized using `clusterLabel`. [ref]
* [PERF] TSDB: Optimize some operations on head chunks by taking shortcuts. [ref]
* [PERF] TSDB & Agent: Reduce memory footprint during WL replay. [ref]
* [PERF] Remote-Write: Reduce memory footprint during WAL replay. [ref]
* [PERF] API: Reduce memory footprint during header parsing. [ref]
* [PERF] Rules: Improve dependency evaluation, enabling better concurrency. [ref]
* [PERF] Scraping: Improve scraping performance for native histograms. [ref]
* [PERF] Scraping: Improve parsing of created timestamps. [ref]
* [BUGFIX] Scraping: Bump cache iteration after error to avoid false duplicate detections. [ref]
* [BUGFIX] Scraping: Skip native histograms series when ingestion is disabled. [ref]
* [BUGFIX] PromQL: Fix counter reset detection for native histograms. [ref] [ref]
* [BUGFIX] PromQL: Fix inconsistent behavior with an empty range. [ref]
* [BUGFIX] PromQL: Fix inconsistent annotation in `quantile_over_time()`. [ref]
* [BUGFIX] PromQL: Prevent `label_join()` from producing duplicates. [ref]
* [BUGFIX] PromQL: Ignore native histograms in `scalar()`, `sort()` and `sort_desc()`. [ref]
* [BUGFIX] PromQL: Fix annotations for binary operations between incompatible native histograms. [ref]
* [BUGFIX] Alerting: Consider alert relabeling when deciding whether alerts are dropped. [ref]
* [BUGFIX] Config: Set `GoGC` to the default value in case of an empty configuration. [ref]
* [BUGFIX] TSDB: Fix unknown series errors and potential data loss during WAL replay when inactive series are removed from the head and reappear before the next WAL checkpoint. [ref]
* [BUGFIX] Scaleway SD: The public IP will no longer be set to `__meta_meta_scaleway_instance_public_ipv4` if it is an IPv6 address. [ref]
* [BUGFIX] UI: Display the correct value of Alerting rules' `keep_firing_for`. [ref]

## 3.2.1 / 2025-02-25

* [BUGFIX] Don't send `Accept` header `escape=allow-utf-8` when `metric_name_validation_scheme: legacy` is configured. [ref]

## 3.2.0 / 2025-02-17

* [CHANGE] relabel: Replace actions can now use UTF-8 characters in `targetLabel` field. Note that `$<chars>` or `${<chars>}` will be expanded. This also apply to `replacement` field for `LabelMap` action. [ref]
* [CHANGE] rulefmt: Rule names can use UTF-8 characters, except `{` and `}` characters (due to common mistake checks). [ref]
* [FEATURE] remote/otlp: Add feature flag `otlp-deltatocumulative` to support conversion from delta to cumulative. [ref]
* [ENHANCEMENT] openstack SD: Discover Octavia loadbalancers. [ref]
* [ENHANCEMENT] scrape: Add metadata for automatic metrics to WAL for `metadata-wal-records` feature. [ref]
* [ENHANCEMENT] promtool: Support linting of scrape interval, through lint option `too-long-scrape-interval`. [ref]
* [ENHANCEMENT] promtool: Add --ignore-unknown-fields option. [ref]
* [ENHANCEMENT] ui: Make "hide empty rules" and "hide empty rules" persistent [ref]
* [ENHANCEMENT] web/api: Add a limit parameter to `/query` and `/query_range`. [ref]
* [ENHANCEMENT] api: Add fields Node and ServerTime to `/status`. [ref]
* [PERF] Scraping: defer computing labels for dropped targets until they are needed by the UI. [ref]
* [BUGFIX] remotewrite2: Fix invalid metadata bug for metrics without metadata. [ref]
* [BUGFIX] remotewrite2: Fix the unit field propagation. [ref]
* [BUGFIX] scrape: Fix WAL metadata for histograms and summaries. [ref]
* [BUGFIX] ui: Merge duplicate "Alerts page settings" sections. [ref]
* [BUGFIX] PromQL: Fix `<aggr_over_time>` functions with histograms. [ref]

## 3.1.0 / 2025-01-02

 * [SECURITY] upgrade golang.org/x/crypto to address reported CVE-2024-45337. [ref]
 * [CHANGE] Notifier: Increment prometheus_notifications_errors_total by the number of affected alerts rather than per batch. [ref]
 * [CHANGE] API: list rules field "groupNextToken:omitempty" renamed to "groupNextToken". [ref]
 * [ENHANCEMENT] OTLP translate: keep identifying attributes in target_info. [ref]
 * [ENHANCEMENT] Paginate rule groups, add infinite scroll to rules within groups. [ref]
 * [ENHANCEMENT] TSDB: Improve calculation of space used by labels. [ref]
 * [ENHANCEMENT] Rules: new metric rule_group_last_rule_duration_sum_seconds. [ref]
 * [ENHANCEMENT] Observability: Export 'go_sync_mutex_wait_total_seconds_total' metric. [ref]
 * [ENHANCEMENT] Remote-Write: optionally use a DNS resolver that picks a random IP. [ref]
 * [PERF] Optimize `l=~".+"` matcher. [ref], [ref]
 * [PERF] TSDB: Cache all symbols for compaction. [ref]
 * [PERF] TSDB: MemPostings: keep a map of label values slices. [ref]
 * [PERF] Remote-Write: Remove interning hook. [ref]
 * [PERF] Scrape: optimize string manipulation for experimental native histograms with custom buckets. [ref]
 * [PERF] TSDB: reduce memory allocations. [ref], [ref]
 * [PERF] Storage: Implement limit in mergeGenericQuerier. [ref]
 * [PERF] TSDB: Optimize inverse matching. [ref]
 * [PERF] Regex: use stack memory for lowercase copy of string. [ref]
 * [PERF] TSDB: When deleting from postings index, pause to unlock and let readers read. [ref]
 * [BUGFIX] Main: Avoid possible segfault at exit. ([ref])
 * [BUGFIX] Rules: Do not run rules concurrently if uncertain about dependencies. [ref]
 * [BUGFIX] PromQL: Adds test for `absent`, `absent_over_time` and `deriv` func with histograms. [ref]
 * [BUGFIX] PromQL: Fix various bugs related to quoting UTF-8 characters. [ref]
 * [BUGFIX] Scrape: fix nil panic after scrape loop reload. [ref]
 * [BUGFIX] Remote-write: fix panic on repeated log message. [ref]
 * [BUGFIX] Scrape: reload would ignore always_scrape_classic_histograms and convert_classic_histograms_to_nhcb configs. [ref]
 * [BUGFIX] TSDB: fix data corruption in experimental native histograms. [ref]
 * [BUGFIX] PromQL: Ignore histograms in all time related functions. [ref]
 * [BUGFIX] OTLP receiver: Convert metric metadata. [ref]
 * [BUGFIX] PromQL: Fix `resets` function for histograms. [ref]
 * [BUGFIX] PromQL: Fix behaviour of `changes()` for mix of histograms and floats. [ref]
 * [BUGFIX] PromQL: Fix behaviour of some aggregations with histograms. [ref]
 * [BUGFIX] allow quoted exemplar keys in openmetrics text format. [ref]
 * [BUGFIX] TSDB: fixes for rare conditions when loading write-behind-log (WBL). [ref]
 * [BUGFIX] `round()` function did not remove `__name__` label. [ref]
 * [BUGFIX] Promtool: analyze block shows metric name with 0 cardinality. [ref]
 * [BUGFIX] PromQL: Fix `count_values` for histograms. [ref]
 * [BUGFIX] PromQL: fix issues with comparison binary operations with `bool` modifier and native histograms. [ref]
 * [BUGFIX] PromQL: fix incorrect "native histogram ignored in aggregation" annotations. [ref]
 * [BUGFIX] PromQL: Corrects the behaviour of some operator and aggregators with Native Histograms. [ref]
 * [BUGFIX] TSDB: Always return unknown hint for first sample in non-gauge histogram chunk. [ref]
 * [BUGFIX] PromQL: Clamp functions: Ignore any points with native histograms. [ref]
 * [BUGFIX] TSDB: Fix race on stale values in headAppender. [ref]
 * [BUGFIX] UI: Fix selector / series formatting for empty metric names. [ref]
 * [BUGFIX] OTLP receiver: Allow colons in non-standard units. [ref]

## 3.0.1 / 2024-11-28

The first bug fix release for Prometheus 3.

* [BUGFIX] Promql: Make subqueries left open. [ref]
* [BUGFIX] Fix memory leak when query log is enabled. [ref]
* [BUGFIX] Support utf8 names on /v1/label/:name/values endpoint. [ref]

## 3.0.0 / 2024-11-14

This release includes new features such as a brand new UI and UTF-8 support enabled by default. As this marks the first new major version in seven years, several breaking changes are introduced. The breaking changes are mainly around the removal of deprecated feature flags and CLI arguments, and the full list can be found below. For users that want to upgrade we recommend to read through our [migration guide](https://prometheus.io/docs/prometheus/3.0/migration/).

* [CHANGE] Set the `GOMAXPROCS` variable automatically to match the Linux CPU quota. Use `--no-auto-gomaxprocs` to disable it. The `auto-gomaxprocs` feature flag was removed. [ref]
* [CHANGE] Set the `GOMEMLIMIT` variable automatically to match the Linux container memory limit. Use `--no-auto-gomemlimit` to disable it. The `auto-gomemlimit` feature flag was removed. [ref]
* [CHANGE] Scraping: Remove implicit fallback to the Prometheus text format in case of invalid/missing Content-Type and fail the scrape instead. Add ability to specify a `fallback_scrape_protocol` in the scrape config. [ref]
* [CHANGE] Remote-write: default enable_http2 to false. [ref]
* [CHANGE] Scraping: normalize "le" and "quantile" label values upon ingestion. [ref]
* [CHANGE] Scraping: config `scrape_classic_histograms` was renamed to `always_scrape_classic_histograms`. [ref]
* [CHANGE] Config: remove expand-external-labels flag, expand external labels env vars by default. [ref]
* [CHANGE] Disallow configuring AM with the v1 api. [ref]
* [CHANGE] regexp `.` now matches all characters (performance improvement). [ref]
* [CHANGE] `holt_winters` is now called `double_exponential_smoothing` and moves behind the [experimental-promql-functions feature flag](https://prometheus.io/docs/prometheus/latest/feature_flags/#experimental-promql-functions). [ref]
* [CHANGE] API: The OTLP receiver endpoint can now be enabled using `--web.enable-otlp-receiver` instead of `--enable-feature=otlp-write-receiver`. [ref]
* [CHANGE] Prometheus will not add or remove port numbers from the target address. `no-default-scrape-port` feature flag removed. [ref]
* [CHANGE] Logging: the format of log lines has changed a little, along with the adoption of Go's Structured Logging package. [ref]
* [CHANGE] Don't create extra `_created` timeseries if feature-flag `created-timestamp-zero-ingestion` is enabled. [ref]
* [CHANGE] Float literals and time durations being the same is now a stable fetaure. [ref]
* [CHANGE] UI: The old web UI has been replaced by a completely new one that is less cluttered and adds a few new features (PromLens-style tree view, better metrics explorer, "Explain" tab). However, it is still missing some features of the old UI (notably, exemplar display and heatmaps). To switch back to the old UI, you can use the feature flag `--enable-feature=old-ui` for the time being. [ref]
* [CHANGE] PromQL: Range selectors and the lookback delta are now left-open, i.e. a sample coinciding with the lower time limit is excluded rather than included. [ref]
* [CHANGE] Kubernetes SD: Remove support for `discovery.k8s.io/v1beta1` API version of EndpointSlice. This version is no longer served as of Kubernetes v1.25. [ref]
* [CHANGE] Kubernetes SD: Remove support for `networking.k8s.io/v1beta1` API version of Ingress. This version is no longer served as of Kubernetes v1.22. [ref]
* [CHANGE] UTF-8: Enable UTF-8 support by default. Prometheus now allows all UTF-8 characters in metric and label names. The corresponding `utf8-name` feature flag has been removed. [ref], [ref]
* [CHANGE] Console: Remove example files for the console feature. Users can continue using the console feature by supplying their own JavaScript and templates. [ref]
* [CHANGE] SD: Enable the new service discovery manager by default. This SD manager does not restart unchanged discoveries upon reloading. This makes reloads faster and reduces pressure on service discoveries' sources. The corresponding `new-service-discovery-manager` feature flag has been removed. [ref]
* [CHANGE] Agent mode has been promoted to stable. The feature flag `agent` has been removed. To run Prometheus in Agent mode, use the new `--agent` cmdline arg instead. [ref]
* [CHANGE] Remove deprecated `remote-write-receiver`,`promql-at-modifier`, and `promql-negative-offset` feature flags. [ref], [ref]
* [CHANGE] Remove deprecated `storage.tsdb.allow-overlapping-blocks`, `alertmanager.timeout`, and `storage.tsdb.retention` flags. [ref], [ref]
* [FEATURE] OTLP receiver: Ability to skip UTF-8 normalization using `otlp.translation_strategy = NoUTF8EscapingWithSuffixes` configuration option. [ref]
* [FEATURE] Support config reload automatically - feature flag `auto-reload-config`. [ref], [ref]
* [ENHANCEMENT] Scraping, rules: handle targets reappearing, or rules moving group, when out-of-order is enabled. [ref]
* [ENHANCEMENT] Tools: add debug printouts to promtool rules unit testing [ref]
* [ENHANCEMENT] Scraping: support Created-Timestamp feature on native histograms. [ref]
* [ENHANCEMENT] UI: Many fixes and improvements. [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref], [ref]
* [ENHANCEMENT] UI: Web UI now displays notifications, e.g. when starting up and shutting down. [ref]
* [ENHANCEMENT] PromQL: Introduce exponential interpolation for native histograms. [ref]
* [ENHANCEMENT] TSDB: Add support for ingestion of out-of-order native histogram samples. [ref], [ref]
* [ENHANCEMENT] Alerts: remove metrics for removed Alertmanagers. [ref]
* [ENHANCEMENT] Kubernetes SD: Support sidecar containers in endpoint discovery. [ref]
* [ENHANCEMENT] Consul SD: Support catalog filters. [ref]
* [ENHANCEMENT] Move AM discovery page from "Monitoring status" to "Server status". [ref]
* [PERF] TSDB: Parallelize deletion of postings after head compaction. [ref]
* [PERF] TSDB: Chunk encoding: shorten some write sequences. [ref]
* [PERF] TSDB: Grow postings by doubling. [ref]
* [PERF] Relabeling: Optimize adding a constant label pair. [ref]
* [BUGFIX] Scraping: Don't log errors on empty scrapes. [ref]
* [BUGFIX] UI: fix selector / series formatting for empty metric names. [ref]
* [BUGFIX] PromQL: Fix stddev+stdvar aggregations to always ignore native histograms. [ref]
* [BUGFIX] PromQL: Fix stddev+stdvar aggregations to treat Infinity consistently. [ref]
* [BUGFIX] OTLP receiver: Preserve colons when generating metric names in suffix adding mode (this mode is always enabled, unless one uses Prometheus as a library). [ref]
* [BUGFIX] Scraping: Unit was missing when using protobuf format. [ref]
* [BUGFIX] PromQL: Only return "possible non-counter" annotation when `rate` returns points. [ref]
* [BUGFIX] TSDB: Chunks could have one unnecessary zero byte at the end. [ref]
* [BUGFIX] "superfluous response.WriteHeader call" messages in log. [ref]
* [BUGFIX] PromQL: Unary negation of native histograms. [ref]
* [BUGFIX] PromQL: Handle stale marker in native histogram series (e.g. if series goes away and comes back). [ref]
* [BUGFIX] Autoreload: Reload invalid yaml files. [ref]
* [BUGFIX] Scrape: Do not override target parameter labels with config params. [ref]

## 2.53.5 / 2025-06-30

* [ENHANCEMENT] TSDB: Add backward compatibility with the upcoming TSDB block index v3 [ref]
* [BUGFIX] Top-level: Update GOGC before loading TSDB [ref]

## 2.53.4 / 2025-03-18

* [BUGFIX] Runtime: fix GOGC is being set to 0 when installed with empty prometheus.yml file resulting high cpu usage. [ref]
* [BUGFIX] Scrape: fix dropping valid metrics after previous scrape failed. [ref]

## 2.53.3 / 2024-11-04

* [BUGFIX] Scraping: allow multiple samples on same series, with explicit timestamps. [ref], [ref]

## 2.53.2 / 2024-08-09

Fix a bug where Prometheus would crash with a segmentation fault if a remote-read
request accessed a block on disk at about the same time as TSDB created a new block.

* [BUGFIX] Remote-Read: Resolve occasional segmentation fault on query. [ref],[ref]

## 2.55.1 / 2024-11-04

* [BUGFIX] `round()` function did not remove `__name__` label. [ref]

## 2.55.0 / 2024-10-22

* [FEATURE] PromQL: Add experimental `info` function. [ref]
* [FEATURE] Support UTF-8 characters in label names - feature flag `utf8-names`. [ref], [ref], [ref], [ref]
* [FEATURE] Scraping: Add the ability to set custom `http_headers` in config. [ref]
* [FEATURE] Scraping: Support feature flag `created-timestamp-zero-ingestion` in OpenMetrics. [ref], [ref]
* [FEATURE] Scraping: `scrape_failure_log_file` option to log failures to a file. [ref]
* [FEATURE] OTLP receiver: Optional promotion of resource attributes to series labels. [ref]
* [FEATURE] Remote-Write: Support Google Cloud Monitoring authorization. [ref]
* [FEATURE] Promtool: `tsdb create-blocks` new option to add labels. [ref]
* [FEATURE] Promtool: `promtool test` adds `--junit` flag to format results. [ref]
* [FEATURE] TSDB: Add `delayed-compaction` feature flag, for people running many Prometheus to randomize timing. [ref]
* [ENHANCEMENT] OTLP receiver: Warn on exponential histograms with zero count and non-zero sum. [ref]
* [ENHANCEMENT] OTLP receiver: Interrupt translation on context cancellation/timeout. [ref]
* [ENHANCEMENT] Remote Read client: Enable streaming remote read if the server supports it. [ref]
* [ENHANCEMENT] Remote-Write: Don't reshard if we haven't successfully sent a sample since last update. [ref]
* [ENHANCEMENT] PromQL: Delay deletion of `__name__` label to the end of the query evaluation. This is **experimental** and enabled under the feature-flag `promql-delayed-name-removal`. [ref]
* [ENHANCEMENT] PromQL: Experimental `sort_by_label` and `sort_by_label_desc` sort by all labels when label is equal. [ref], [ref]
* [ENHANCEMENT] PromQL: Clarify error message logged when Go runtime panic occurs during query evaluation. [ref]
* [ENHANCEMENT] PromQL: Use Kahan summation for better accuracy in `avg` and `avg_over_time`. [ref]
* [ENHANCEMENT] Tracing: Improve PromQL tracing, including showing the operation performed for aggregates, operators, and calls. [ref]
* [ENHANCEMENT] API: Support multiple listening addresses. [ref]
* [ENHANCEMENT] TSDB: Backward compatibility with upcoming index v3. [ref]
* [PERF] TSDB: Query in-order and out-of-order series together. [ref], [ref], [ref], [ref], [ref], [ref], [ref]
* [PERF] TSDB: Streamline reading of overlapping out-of-order head chunks. [ref]
* [BUGFIX] PromQL: make sort_by_label stable. [ref]
* [BUGFIX] SD: Fix dropping targets (with feature flag `new-service-discovery-manager`). [ref]
* [BUGFIX] SD: Stop storing stale targets (with feature flag `new-service-discovery-manager`). [ref]
* [BUGFIX] Scraping: exemplars could be dropped in protobuf scraping. [ref]
* [BUGFIX] Remote-Write: fix metadata sending for experimental Remote-Write V2. [ref]
* [BUGFIX] Remote-Write: Return 4xx not 5xx when timeseries has duplicate label. [ref]
* [BUGFIX] Experimental Native Histograms: many fixes for incorrect results, panics, warnings. [ref], [ref], [ref], [ref], [ref], [ref], [ref]
* [BUGFIX] TSDB: Only count unknown record types in `record_decode_failures_total` metric. [ref]

## 2.54.1 / 2024-08-27

* [BUGFIX] Scraping: allow multiple samples on same series, with explicit timestamps (mixing samples of the same series with and without timestamps is still rejected). [ref]
* [BUGFIX] Docker SD: fix crash in `match_first_network` mode when container is reconnected to a new network. [ref]
* [BUGFIX] PromQL: fix experimental native histograms getting corrupted due to vector selector bug in range queries. [ref]
* [BUGFIX] PromQL: fix experimental native histogram counter reset detection on stale samples. [ref]
* [BUGFIX] PromQL: fix native histograms getting corrupted due to vector selector bug in range queries. [ref]

## 2.54.0 / 2024-08-09

Release 2.54 brings a release candidate of a major new version of [Remote Write: 2.0](https://prometheus.io/docs/specs/remote_write_spec_2_0/).
This is experimental at this time and may still change.
Remote-write v2 is enabled by default, but can be disabled via feature-flag `web.remote-write-receiver.accepted-protobuf-messages`.

* [CHANGE] Remote-Write: `highest_timestamp_in_seconds` and `queue_highest_sent_timestamp_seconds` metrics now initialized to 0. [ref]
* [CHANGE] API: Split warnings from info annotations in API response. [ref]
* [FEATURE] Remote-Write: Version 2.0 experimental, plus metadata in WAL via feature flag `metadata-wal-records` (defaults on). [ref],[ref],[ref]
* [FEATURE] PromQL: add limitk() and limit_ratio() aggregation operators. [ref]
* [ENHANCEMENT] PromQL: Accept underscores in literal numbers, e.g. 1_000_000 for 1 million. [ref]
* [ENHANCEMENT] PromQL: float literal numbers and durations are now interchangeable (experimental). Example: `time() - my_timestamp > 10m`. [ref]
* [ENHANCEMENT] PromQL: use Kahan summation for sum(). [ref],[ref]
* [ENHANCEMENT] PromQL (experimental native histograms): Optimize `histogram_count` and `histogram_sum` functions. [ref]
* [ENHANCEMENT] TSDB: Better support for out-of-order experimental native histogram samples. [ref]
* [ENHANCEMENT] TSDB: Optimise seek within index. [ref]
* [ENHANCEMENT] TSDB: Optimise deletion of stale series. [ref]
* [ENHANCEMENT] TSDB: Reduce locking to optimise adding and removing series. [ref],[ref]
* [ENHANCEMENT] TSDB: Small optimisation: streamline special handling for out-of-order data. [ref],[ref]
* [ENHANCEMENT] Regexps: Optimize patterns with multiple prefixes. [ref],[ref]
* [ENHANCEMENT] Regexps: Optimize patterns containing multiple literal strings. [ref]
* [ENHANCEMENT] AWS SD: expose Primary IPv6 addresses as __meta_ec2_primary_ipv6_addresses. [ref]
* [ENHANCEMENT] Docker SD: add MatchFirstNetwork for containers with multiple networks. [ref]
* [ENHANCEMENT] OpenStack SD: Use `flavor.original_name` if available. [ref]
* [ENHANCEMENT] UI (experimental native histograms): more accurate representation. [ref],[ref]
* [ENHANCEMENT] Agent: `out_of_order_time_window` config option now applies to agent. [ref]
* [ENHANCEMENT] Notifier: Send any outstanding Alertmanager notifications when shutting down. [ref]
* [ENHANCEMENT] Rules: Add label-matcher support to Rules API. [ref]
* [ENHANCEMENT] HTTP API: Add url to message logged on error while sending response. [ref]
* [BUGFIX] TSDB: Exclude OOO chunks mapped after compaction starts (introduced by [ref]). [ref]
* [BUGFIX] CLI: escape `|` characters when generating docs. [ref]
* [BUGFIX] PromQL (experimental native histograms): Fix some binary operators between native histogram values. [ref]
* [BUGFIX] TSDB: LabelNames API could fail during compaction. [ref]
* [BUGFIX] TSDB: Fix rare issue where pending OOO read can be left dangling if creating querier fails. [ref]
* [BUGFIX] TSDB: fix check for context cancellation in LabelNamesFor. [ref]
* [BUGFIX] Rules: Fix rare panic on reload. [ref]
* [BUGFIX] Config: In YAML marshalling, do not output a regexp field if it was never set. [ref]
* [BUGFIX] Remote-Write: reject samples with future timestamps. [ref]
* [BUGFIX] Remote-Write: Fix data corruption in remote write if max_sample_age is applied. [ref]
* [BUGFIX] Notifier: Fix Alertmanager discovery not updating under heavy load. [ref]
* [BUGFIX] Regexes: some Unicode characters were not matched by case-insensitive comparison. [ref],[ref]
* [BUGFIX] Remote-Read: Resolve occasional segmentation fault on query. [ref]

## 2.53.1 / 2024-07-10

Fix a bug which would drop samples in remote-write if the sending flow stalled
for longer than it takes to write one "WAL segment". How long this takes depends on the size
of your Prometheus; as a rough guide with 10 million series it is about 2-3 minutes.

* [BUGFIX] Remote-write: stop dropping samples in catch-up [ref]

## 2.53.0 / 2024-06-16

This release changes the default for GOGC, the Go runtime control for the trade-off between excess memory use and CPU usage. We have found that Prometheus operates with minimal additional CPU usage, but greatly reduced memory by adjusting the upstream Go default from 100 to 75.

* [CHANGE] Rules: Execute 1 query instead of N (where N is the number of alerts within alert rule) when restoring alerts. [ref] [ref]
* [CHANGE] Runtime: Change GOGC threshold from 100 to 75 [ref] [ref]
* [FEATURE] Rules: Add new option `query_offset` for each rule group via rule group configuration file and `rule_query_offset` as part of the global configuration to have more resilience for remote write delays. [ref] [ref] [ref]
* [ENHANCEMENT] Rules: Add `rule_group_last_restore_duration_seconds` metric to measure the time it takes to restore a rule group. [ref]
* [ENHANCEMENT] OTLP: Improve remote write format translation performance by using label set hashes for metric identifiers instead of string based ones. [ref] [ref]
* [ENHANCEMENT] TSDB: Optimize querying with regexp matchers. [ref]
* [BUGFIX] OTLP: Don't generate target_info unless there are metrics and at least one identifying label is defined. [ref]
* [BUGFIX] Scrape: Do no try to ingest native histograms when the native histograms feature is turned off. This happened when protobuf scrape was enabled by for example the created time feature. [ref]
* [BUGFIX] Scaleway SD: Use the instance's public IP if no private IP is available as the `__address__` meta label. [ref]
* [BUGFIX] Query logger: Do not leak file descriptors on error. [ref]
* [BUGFIX] TSDB: Let queries with heavy regex matches be cancelled and not use up the CPU. [ref] [ref] [ref] [ref]
* [BUGFIX] API: Do not warn if result count is equal to the limit, only when exceeding the limit for the series, label-names and label-values APIs. [ref]
* [BUGFIX] TSDB: Fix head stats and hooks when replaying a corrupted snapshot. [ref]

## 2.52.1 / 2024-05-29

* [BUGFIX] Linode SD: Fix partial fetch when discovery would return more than 500 elements. [ref]

## 2.52.0 / 2024-05-07

* [CHANGE] TSDB: Fix the predicate checking for blocks which are beyond the retention period to include the ones right at the retention boundary. [ref]
* [CHANGE] Scrape: Multiple samples (even with different timestamps) are treated as duplicates during one scrape.
* [FEATURE] Kubernetes SD: Add a new metric `prometheus_sd_kubernetes_failures_total` to track failed requests to Kubernetes API. [ref]
* [FEATURE] Kubernetes SD: Add node and zone metadata labels when using the endpointslice role. [ref]
* [FEATURE] Azure SD/Remote Write: Allow usage of Azure authorization SDK. [ref]
* [FEATURE] Alerting: Support native histogram templating. [ref]
* [FEATURE] Linode SD: Support IPv6 range discovery and region filtering. [ref]
* [ENHANCEMENT] PromQL: Performance improvements for queries with regex matchers. [ref]
* [ENHANCEMENT] PromQL: Performance improvements when using aggregation operators. [ref]
* [ENHANCEMENT] PromQL: Validate label_join destination label. [ref]
* [ENHANCEMENT] Scrape: Increment `prometheus_target_scrapes_sample_duplicate_timestamp_total` metric on duplicated series during one scrape. [ref]
* [ENHANCEMENT] TSDB: Many improvements in performance. [ref] [ref] [ref]
* [ENHANCEMENT] TSDB: Pause regular block compactions if the head needs to be compacted (prioritize head as it increases memory consumption). [ref]
* [ENHANCEMENT] Observability: Improved logging during signal handling termination. [ref]
* [ENHANCEMENT] Observability: All log lines for drop series use "num_dropped" key consistently. [ref]
* [ENHANCEMENT] Observability: Log chunk snapshot and mmapped chunk replay duration during WAL replay. [ref]
* [ENHANCEMENT] Observability: Log if the block is being created from WBL during compaction. [ref]
* [BUGFIX] PromQL: Fix inaccurate sample number statistic when querying histograms. [ref]
* [BUGFIX] PromQL: Fix `histogram_stddev` and `histogram_stdvar` for cases where the histogram has negative buckets. [ref]
* [BUGFIX] PromQL: Fix possible duplicated label name and values in a metric result for specific queries. [ref]
* [BUGFIX] Scrape: Fix setting native histogram schema factor during scrape. [ref]
* [BUGFIX] TSDB: Fix counting of histogram samples when creating WAL checkpoint stats. [ref]
* [BUGFIX] TSDB: Fix cases of compacting empty heads. [ref]
* [BUGFIX] TSDB: Count float histograms in WAL checkpoint. [ref]
* [BUGFIX] Remote Read: Fix memory leak due to broken requests. [ref]
* [BUGFIX] API: Stop building response for `/api/v1/series/` when the API request was cancelled. [ref]
* [BUGFIX] promtool: Fix panic on `promtool tsdb analyze --extended` when no native histograms are present. [ref]

## 2.51.2 / 2024-04-09

Bugfix release.

[BUGFIX] Notifier: could hang when using relabeling on alerts [ref]

## 2.51.1 / 2024-03-27

Bugfix release.

* [BUGFIX] PromQL: Re-instate validation of label_join destination label [ref]
* [BUGFIX] Scraping (experimental native histograms): Fix handling of the min bucket factor on sync of targets [ref]
* [BUGFIX] PromQL: Some queries could return the same series twice (library use only) [ref]

## 2.51.0 / 2024-03-18

This version is built with Go 1.22.1.

There is a new optional build tag "dedupelabels", which should reduce memory consumption ([ref]).
It is off by default; there will be an optional alternative image to try it out.

* [CHANGE] Scraping: Do experimental timestamp alignment even if tolerance is bigger than 1% of scrape interval [ref], [ref]
* [FEATURE] Alerting: Relabel rules for AlertManagerConfig; allows routing alerts to different alertmanagers [ref], [ref]
* [FEATURE] API: add limit param to series, label-names and label-values APIs [ref]
* [FEATURE] UI (experimental native histograms): Add native histogram chart to Table view [ref]
* [FEATURE] Promtool: Add a "tsdb dump-openmetrics" to dump in OpenMetrics format. [ref]
* [FEATURE] PromQL (experimental native histograms): Add histogram_avg function [ref]
* [ENHANCEMENT] Rules: Evaluate independent rules concurrently [ref], [ref]
* [ENHANCEMENT] Scraping (experimental native histograms): Support exemplars [ref]
* [ENHANCEMENT] Remote Write: Disable resharding during active retry backoffs [ref]
* [ENHANCEMENT] Observability: Add native histograms to latency/duration metrics [ref]
* [ENHANCEMENT] Observability: Add 'type' label to prometheus_tsdb_head_out_of_order_samples_appended_total [ref]
* [ENHANCEMENT] API: Faster generation of targets into JSON [ref], [ref]
* [ENHANCEMENT] Scraping, API: Use faster compression library [ref]
* [ENHANCEMENT] OpenTelemetry: Performance improvements in OTLP parsing [ref]
* [ENHANCEMENT] PromQL: Optimisations to reduce CPU and memory [ref], [ref]
* [BUGFIX] PromQL: Constrain extrapolation in rate() to half of sample interval [ref]
* [BUGFIX] Remote Write: Stop slowing down when a new WAL segment is created [ref], [ref]
* [BUGFIX] PromQL: Fix wrongly scoped range vectors with @ modifier [ref]
* [BUGFIX] Kubernetes SD: Pod status changes were not discovered by Endpoints service discovery [ref]
* [BUGFIX] Azure SD: Fix 'error: parameter virtualMachineScaleSetName cannot be empty' ([ref])
* [BUGFIX] Remote Write: Fix signing for AWS sigv4 transport [ref]
* [BUGFIX] Observability: Exemplars emitted by Prometheus use "trace_id" not "traceID" [ref]

## 2.50.1 / 2024-02-26

* [BUGFIX] API: Fix metadata API using wrong field names. [ref]

## 2.50.0 / 2024-02-22

* [CHANGE] Remote Write: Error `storage.ErrTooOldSample` is now generating HTTP error 400 instead of HTTP error 500. [ref]
* [FEATURE] Remote Write: Drop old inmemory samples. Activated using the config entry `sample_age_limit`. [ref]
* [FEATURE] **Experimental**: Add support for ingesting zeros as created timestamps. (enabled under the feature-flag `created-timestamp-zero-ingestion`). [ref] [ref]
* [FEATURE] Promtool: Add `analyze` histograms command. [ref]
* [FEATURE] TSDB/compaction: Add a way to enable overlapping compaction. [ref] [ref] [ref]
* [FEATURE] Add automatic memory limit handling. Activated using the feature flag. `auto-gomemlimit` [ref]
* [ENHANCEMENT] Promtool: allow specifying multiple matchers in `promtool tsdb dump`. [ref]
* [ENHANCEMENT] PromQL: Restore more efficient version of `NewPossibleNonCounterInfo` annotation. [ref]
* [ENHANCEMENT] Kuma SD: Extend configuration to allow users to specify client ID. [ref]
* [ENHANCEMENT] PromQL: Use natural sort in `sort_by_label` and `sort_by_label_desc`. This is **experimental**. [ref]
* [ENHANCEMENT] Native Histograms: support `native_histogram_min_bucket_factor` in scrape_config. [ref]
* [ENHANCEMENT] Native Histograms: Issue warning if histogramRate is applied to the wrong kind of histogram. [ref]
* [ENHANCEMENT] TSDB: Make transaction isolation data structures smaller. [ref]
* [ENHANCEMENT] TSDB/postings: Optimize merge using Loser Tree. [ref]
* [ENHANCEMENT] TSDB: Simplify internal series delete function. [ref]
* [ENHANCEMENT] Agent: Performance improvement by making the global hash lookup table smaller. [ref]
* [ENHANCEMENT] PromQL: faster execution of metric functions, e.g. abs(), rate() [ref]
* [ENHANCEMENT] TSDB: Optimize label values with matchers by taking shortcuts. [ref]
* [ENHANCEMENT] Kubernetes SD: Check preconditions earlier and avoid unnecessary checks or iterations in kube_sd. [ref]
* [ENHANCEMENT] Promtool: Improve visibility for `promtool test rules` with JSON colored formatting. [ref]
* [ENHANCEMENT] Consoles: Exclude iowait and steal from CPU Utilisation. [ref]
* [ENHANCEMENT] Various improvements and optimizations on Native Histograms. [ref], [ref], [ref] [ref], [ref]
* [BUGFIX] Scraping: Fix quality value in HTTP Accept header. [ref]
* [BUGFIX] UI: Fix usage of the function `time()` that was crashing. [ref]
* [BUGFIX] Azure SD: Fix SD crashing when it finds a VM scale set. [ref]

## 2.49.1 / 2024-01-15

* [BUGFIX] TSDB: Fixed a wrong `q=` value in scrape accept header [ref]

## 2.49.0 / 2024-01-15

* [FEATURE] Promtool: Add `--run` flag promtool test rules command. [ref]
* [FEATURE] SD: Add support for `NS` records to DNS SD. [ref]
* [FEATURE] UI: Add heatmap visualization setting in the Graph tab, useful histograms. [ref] [ref]
* [FEATURE] Scraping: Add `scrape_config.enable_compression` (default true) to disable gzip compression when scraping the target. [ref]
* [FEATURE] PromQL: Add a `promql-experimental-functions` feature flag containing some new experimental PromQL functions. [ref] NOTE: More experimental functions might be added behind the same feature flag in the future. Added functions:
  * Experimental `mad_over_time` (median absolute deviation around the median) function. [ref]
  * Experimental `sort_by_label` and `sort_by_label_desc` functions allowing sorting returned series by labels. [ref]
* [FEATURE] SD: Add `__meta_linode_gpus` label to Linode SD. [ref]
* [FEATURE] API: Add `exclude_alerts` query parameter to `/api/v1/rules` to only return recording rules. [ref]
* [FEATURE] TSDB: --storage.tsdb.retention.time flag value is now exposed as a `prometheus_tsdb_retention_limit_seconds` metric. [ref]
* [FEATURE] Scraping: Add ability to specify priority of scrape protocols to accept during scrape (e.g. to scrape Prometheus proto format for certain jobs). This can be changed by setting `global.scrape_protocols` and `scrape_config.scrape_protocols`. [ref]
* [ENHANCEMENT] Scraping: Automated handling of scraping histograms that violate `scrape_config.native_histogram_bucket_limit` setting. [ref]
* [ENHANCEMENT] Scraping: Optimized memory allocations when scraping. [ref]
* [ENHANCEMENT] SD: Added cache for Azure SD to avoid rate-limits. [ref]
* [ENHANCEMENT] TSDB: Various improvements to OOO exemplar scraping. E.g. allowing ingestion of exemplars with the same timestamp, but with different labels. [ref]
* [ENHANCEMENT] API: Optimize `/api/v1/labels` and `/api/v1/label/<label_name>/values` when 1 set of matchers are used. [ref]
* [ENHANCEMENT] TSDB: Various optimizations for TSDB block index, head mmap chunks and WAL, reducing latency and memory allocations (improving API calls, compaction queries etc). [ref] [ref] [ref] [ref]
* [ENHANCEMENT] PromQL: Optimize memory allocations and latency when querying float histograms. [ref]
* [ENHANCEMENT] Rules: Instrument TraceID in log lines for rule evaluations. [ref]
* [ENHANCEMENT] PromQL: Optimize memory allocations in query_range calls. [ref]
* [ENHANCEMENT] Promtool: unittest interval now defaults to evaluation_intervals when not set. [ref]
* [BUGFIX] SD: Fixed Azure SD public IP reporting [ref]
* [BUGFIX] API: Fix inaccuracies in posting cardinality statistics. [ref]
* [BUGFIX] PromQL: Fix inaccuracies of `histogram_quantile` with classic histograms. [ref]
* [BUGFIX] TSDB: Fix rare fails or inaccurate queries with OOO samples. [ref]
* [BUGFIX] TSDB: Fix rare panics on append commit when exemplars are used. [ref]
* [BUGFIX] TSDB: Fix exemplar WAL storage, so remote write can send/receive samples before exemplars. [ref]
* [BUGFIX] Mixins: Fix `url` filter on remote write dashboards. [ref]
* [BUGFIX] PromQL/TSDB: Various fixes to float histogram operations. [ref] [ref] [ref] [ref] [ref] [ref] [ref] [ref] [ref]
* [BUGFIX] Promtool: Fix int32 overflow issues for 32-bit architectures. [ref]
* [BUGFIX] SD: Fix Azure VM Scale Set NIC issue. [ref]

## 2.48.1 / 2023-12-07

* [BUGFIX] TSDB: Make the wlog watcher read segments synchronously when not tailing. [ref]
* [BUGFIX] Agent: Participate in notify calls (fixes slow down in remote write handling introduced in 2.45). [ref]

## 2.48.0 / 2023-11-16

* [CHANGE] Remote-write: respect Retry-After header on 5xx errors. [ref]
* [FEATURE] Alerting: Add AWS SigV4 authentication support for Alertmanager endpoints. [ref]
* [FEATURE] Promtool: Add support for histograms in the TSDB dump command. [ref]
* [FEATURE] PromQL: Add warnings (and annotations) to PromQL query results. [ref] [ref] [ref] [ref]
* [FEATURE] Remote-write: Add Azure AD OAuth authentication support for remote write requests. [ref]
* [ENHANCEMENT] Remote-write: Add a header to count retried remote write requests. [ref]
* [ENHANCEMENT] TSDB: Improve query performance by re-using iterator when moving between series. [ref]
* [ENHANCEMENT] UI: Move /targets page discovered labels to expandable section [ref]
* [ENHANCEMENT] TSDB: Optimize WBL loading by not sending empty buffers over channel. [ref]
* [ENHANCEMENT] TSDB: Reply WBL mmap markers concurrently. [ref]
* [ENHANCEMENT] Promtool: Add support for specifying series matchers in the TSDB analyze command. [ref]
* [ENHANCEMENT] PromQL: Prevent Prometheus from overallocating memory on subquery with large amount of steps. [ref]
* [ENHANCEMENT] PromQL: Add warning when monotonicity is forced in the input to histogram_quantile. [ref]
* [ENHANCEMENT] Scraping: Optimize sample appending by reducing garbage. [ref]
* [ENHANCEMENT] Storage: Reduce memory allocations in queries that merge series sets. [ref]
* [ENHANCEMENT] UI: Show group interval in rules display. [ref]
* [ENHANCEMENT] Scraping: Save memory when scraping by delaying creation of buffer. [ref]
* [ENHANCEMENT] Agent: Allow ingestion of out-of-order samples. [ref]
* [ENHANCEMENT] Promtool: Improve support for native histograms in TSDB analyze command. [ref]
* [ENHANCEMENT] Scraping: Add configuration option for tracking staleness of scraped timestamps. [ref]
* [BUGFIX] SD: Ensure that discovery managers are properly canceled. [ref]
* [BUGFIX] TSDB: Fix PostingsForMatchers race with creating new series. [ref]
* [BUGFIX] TSDB: Fix handling of explicit counter reset header in histograms. [ref]
* [BUGFIX] SD: Validate HTTP client configuration in HTTP, EC2, Azure, Uyuni, PuppetDB, and Lightsail SDs. [ref] [ref] [ref] [ref] [ref] [ref]
* [BUGFIX] TSDB: Fix counter reset edgecases causing native histogram panics. [ref]
* [BUGFIX] TSDB: Fix duplicate sample detection at chunk size limit. [ref]
* [BUGFIX] Promtool: Fix errors not being reported in check rules command. [ref]
* [BUGFIX] TSDB: Avoid panics reported in logs when head initialization takes a long time. [ref]
* [BUGFIX] TSDB: Ensure that WBL is repaired when possible. [ref]
* [BUGFIX] Storage: Fix crash caused by incorrect mixed samples handling. [ref]
* [BUGFIX] TSDB: Fix compactor failures by adding min time to histogram chunks. [ref]

## 2.47.1 / 2023-10-04

* [BUGFIX] Fix duplicate sample detection at chunk size limit [ref]

## 2.47.0 / 2023-09-06

This release adds an experimental OpenTelemetry (OTLP) Ingestion feature,
and also new setting `keep_dropped_targets` to limit the amount of dropped
targets held in memory. This defaults to 0 meaning 'no limit', so we encourage
users with large Prometheus to try setting a limit such as 100.

* [FEATURE] Web: Add OpenTelemetry (OTLP) Ingestion endpoint. [ref] [ref]
* [FEATURE] Scraping: Optionally limit detail on dropped targets, to save memory. [ref]
* [ENHANCEMENT] TSDB: Write head chunks to disk in the background to reduce blocking. [ref]
* [ENHANCEMENT] PromQL: Speed up aggregate and function queries. [ref]
* [ENHANCEMENT] PromQL: More efficient evaluation of query with `timestamp()`. [ref]
* [ENHANCEMENT] API: Faster streaming of Labels to JSON. [ref]
* [ENHANCEMENT] Agent: Memory pooling optimisation. [ref]
* [ENHANCEMENT] TSDB: Prevent storage space leaks due to terminated snapshots on shutdown. [ref]
* [ENHANCEMENT] Histograms: Refactoring and optimisations. [ref] [ref] [ref] [ref] [ref]
* [ENHANCEMENT] Histograms: Add `histogram_stdvar` and `histogram_stddev` functions. [ref]
* [ENHANCEMENT] Remote-write: add http.resend_count tracing attribute. [ref]
* [ENHANCEMENT] TSDB: Support native histograms in snapshot on shutdown. [ref]
* [BUGFIX] TSDB/Agent: ensure that new series get written to WAL on rollback. [ref]
* [BUGFIX] Scraping: fix infinite loop on exemplar in protobuf format. [ref]

## 2.46.0 / 2023-07-25

* [FEATURE] Promtool: Add PromQL format and label matcher set/delete commands to promtool. [ref]
* [FEATURE] Promtool: Add push metrics command. [ref]
* [ENHANCEMENT] Promtool: Read from stdin if no filenames are provided in check rules. [ref]
* [ENHANCEMENT] Hetzner SD: Support larger ID's that will be used by Hetzner in September. [ref]
* [ENHANCEMENT] Kubernetes SD: Add more labels for endpointslice and endpoints role. [ref]
* [ENHANCEMENT] Kubernetes SD: Do not add pods to target group if the PodIP status is not set. [ref]
* [ENHANCEMENT] OpenStack SD: Include instance image ID in labels. [ref]
* [ENHANCEMENT] Remote Write receiver: Validate the metric names and labels. [ref]
* [ENHANCEMENT] Web: Initialize `prometheus_http_requests_total` metrics with `code` label set to `200`. [ref]
* [ENHANCEMENT] TSDB: Add Zstandard compression option for wlog. [ref]
* [ENHANCEMENT] TSDB: Support native histograms in snapshot on shutdown. [ref]
* [ENHANCEMENT] Labels: Avoid compiling regexes that are literal. [ref]
* [BUGFIX] Histograms: Fix parsing of float histograms without zero bucket. [ref]
* [BUGFIX] Histograms: Fix scraping native and classic histograms missing some histograms. [ref]
* [BUGFIX] Histograms: Enable ingestion of multiple exemplars per sample. 12557
* [BUGFIX] File SD: Fix path handling in File-SD watcher to allow directory monitoring on Windows. [ref]
* [BUGFIX] Linode SD: Cast `InstanceSpec` values to `int64` to avoid overflows on 386 architecture. [ref]
* [BUGFIX] PromQL Engine: Include query parsing in active-query tracking. [ref]
* [BUGFIX] TSDB: Handle TOC parsing failures. [ref]

## 2.45.0 / 2023-06-23

This release is a LTS (Long-Term Support) release of Prometheus and will
receive security, documentation and bugfix patches for at least 12 months.
Please read more about our LTS release cycle at
<https://prometheus.io/docs/introduction/release-cycle/>.

* [FEATURE] API: New limit parameter to limit the number of items returned by `/api/v1/status/tsdb` endpoint. [ref]
* [FEATURE] Config: Add limits to global config. [ref]
* [FEATURE] Consul SD: Added support for `path_prefix`. [ref]
* [FEATURE] Native histograms: Add option to scrape both classic and native histograms. [ref]
* [FEATURE] Native histograms: Added support for two more arithmetic operators `avg_over_time` and `sum_over_time`. [ref]
* [FEATURE] Promtool: When providing the block id, only one block will be loaded and analyzed. [ref]
* [FEATURE] Remote-write: New Azure ad configuration to support remote writing directly to Azure Monitor workspace. [ref]
* [FEATURE] TSDB: Samples per chunk are now configurable with flag `storage.tsdb.samples-per-chunk`. By default set to its former value 120. [ref]
* [ENHANCEMENT] Native histograms: bucket size can now be limited to avoid scrape fails. [ref]
* [ENHANCEMENT] TSDB: Dropped series are now deleted from the WAL sooner. [ref]
* [BUGFIX] Native histograms: ChunkSeries iterator now checks if a new sample can be appended to the open chunk. [ref]
* [BUGFIX] Native histograms: Fix Histogram Appender `Appendable()` segfault. [ref]
* [BUGFIX] Native histograms: Fix setting reset header to gauge histograms in seriesToChunkEncoder. [ref]
* [BUGFIX] TSDB: Tombstone intervals are not modified after Get() call. [ref]
* [BUGFIX] TSDB: Use path/filepath to set the WAL directory. [ref]

## 2.44.0 / 2023-05-13

This version is built with Go tag `stringlabels`, to use the smaller data
structure for Labels that was optional in the previous release. For more
details about this code change see [ref].

* [CHANGE] Remote-write: Raise default samples per send to 2,000. [ref]
* [FEATURE] Remote-read: Handle native histograms. [ref], [ref]
* [FEATURE] Promtool: Health and readiness check of prometheus server in CLI. [ref]
* [FEATURE] PromQL: Add `query_samples_total` metric, the total number of samples loaded by all queries. [ref]
* [ENHANCEMENT] Storage: Optimise buffer used to iterate through samples. [ref]
* [ENHANCEMENT] Scrape: Reduce memory allocations on target labels. [ref]
* [ENHANCEMENT] PromQL: Use faster heap method for `topk()` / `bottomk()`. [ref]
* [ENHANCEMENT] Rules API: Allow filtering by rule name. [ref]
* [ENHANCEMENT] Native Histograms: Various fixes and improvements. [ref], [ref], [ref]
* [ENHANCEMENT] UI: Search of scraping pools is now case-insensitive. [ref]
* [ENHANCEMENT] TSDB: Add an affirmative log message for successful WAL repair. [ref]
* [BUGFIX] TSDB: Block compaction failed when shutting down. [ref]
* [BUGFIX] TSDB: Out-of-order chunks could be ignored if the write-behind log was deleted. [ref]

## 2.43.1 / 2023-05-03

* [BUGFIX] Labels: `Set()` after `Del()` would be ignored, which broke some relabeling rules. [ref]

## 2.43.0 / 2023-03-21

We are working on some performance improvements in Prometheus, which are only
built into Prometheus when compiling it using the Go tag `stringlabels`
(therefore they are not shipped in the default binaries). It uses a data
structure for labels that uses a single string to hold all the label/values,
resulting in a smaller heap size and some speedups in most cases. We would like
to encourage users who are interested in these improvements to help us measure
the gains on their production architecture. We are providing release artefacts
`2.43.0+stringlabels` and Docker images tagged `v2.43.0-stringlabels` with those
improvements for testing. [ref]

* [FEATURE] Promtool: Add HTTP client configuration to query commands. [ref]
* [FEATURE] Scrape: Add `scrape_config_files` to include scrape configs from different files. [ref]
* [FEATURE] HTTP client: Add `no_proxy` to exclude URLs from proxied requests. [ref]
* [FEATURE] HTTP client: Add `proxy_from_environment` to read proxies from env variables. [ref]
* [ENHANCEMENT] API: Add support for setting lookback delta per query via the API. [ref]
* [ENHANCEMENT] API: Change HTTP status code from 503/422 to 499 if a request is canceled. [ref]
* [ENHANCEMENT] Scrape: Allow exemplars for all metric types. [ref]
* [ENHANCEMENT] TSDB: Add metrics for head chunks and WAL folders size. [ref]
* [ENHANCEMENT] TSDB: Automatically remove incorrect snapshot with index that is ahead of WAL. [ref]
* [ENHANCEMENT] TSDB: Improve Prometheus parser error outputs to be more comprehensible. [ref]
* [ENHANCEMENT] UI: Scope `group by` labels to metric in autocompletion. [ref]
* [BUGFIX] Scrape: Fix `prometheus_target_scrape_pool_target_limit` metric not set before reloading. [ref]
* [BUGFIX] TSDB: Correctly update `prometheus_tsdb_head_chunks_removed_total` and `prometheus_tsdb_head_chunks` metrics when reading WAL. [ref]
* [BUGFIX] TSDB: Use the correct unit (seconds) when recording out-of-order append deltas in the `prometheus_tsdb_sample_ooo_delta` metric. [ref]

## 2.42.0 / 2023-01-31

This release comes with a bunch of feature coverage for native histograms and breaking changes.

If you are trying native histograms already, we recommend you remove the `wal` directory when upgrading.
Because the old WAL record for native histograms is not backward compatible in v2.42.0, this will lead to some data loss for the latest data.

Additionally, if you scrape "float histograms" or use recording rules on native histograms in v2.42.0 (which writes float histograms),
it is a one-way street since older versions do not support float histograms.

* [CHANGE] **breaking** TSDB: Changed WAL record format for the experimental native histograms. [ref]
* [FEATURE] Add 'keep_firing_for' field to alerting rules. [ref]
* [FEATURE] Promtool: Add support of selecting timeseries for TSDB dump. [ref]
* [ENHANCEMENT] Agent: Native histogram support. [ref]
* [ENHANCEMENT] Rules: Support native histograms in recording rules. [ref]
* [ENHANCEMENT] SD: Add container ID as a meta label for pod targets for Kubernetes. [ref]
* [ENHANCEMENT] SD: Add VM size label to azure service discovery. [ref]
* [ENHANCEMENT] Support native histograms in federation. [ref]
* [ENHANCEMENT] TSDB: Add gauge histogram support. [ref] [ref] [ref]
* [ENHANCEMENT] TSDB/Scrape: Support FloatHistogram that represents buckets as float64 values. [ref] [ref] [ref]
* [ENHANCEMENT] UI: Show individual scrape pools on /targets page. [ref]

## 2.41.0 / 2022-12-20

* [FEATURE] Relabeling: Add `keepequal` and `dropequal` relabel actions. [ref]
* [FEATURE] Add support for HTTP proxy headers. [ref]
* [ENHANCEMENT] Reload private certificates when changed on disk. [ref]
* [ENHANCEMENT] Add `max_version` to specify maximum TLS version in `tls_config`. [ref]
* [ENHANCEMENT] Add `goos` and `goarch` labels to `prometheus_build_info`. [ref]
* [ENHANCEMENT] SD: Add proxy support for EC2 and LightSail SDs [ref]
* [ENHANCEMENT] SD: Add new metric `prometheus_sd_file_watcher_errors_total`. [ref]
* [ENHANCEMENT] Remote Read: Use a pool to speed up marshalling. [ref]
* [ENHANCEMENT] TSDB: Improve handling of tombstoned chunks in iterators. [ref]
* [ENHANCEMENT] TSDB: Optimize postings offset table reading. [ref]
* [BUGFIX] Scrape: Validate the metric name, label names, and label values after relabeling. [ref]
* [BUGFIX] Remote Write receiver and rule manager: Fix error handling. [ref]

## 2.40.7 / 2022-12-14

* [BUGFIX] Use Windows native DNS resolver. [ref]
* [BUGFIX] TSDB: Fix queries involving negative buckets of native histograms. [ref]

## 2.40.6 / 2022-12-09

* [SECURITY] Security upgrade from go and upstream dependencies that include
  security fixes to the net/http and os packages. [ref]

## 2.40.5 / 2022-12-01

* [BUGFIX] TSDB: Fix queries involving native histograms due to improper reset of iterators. [ref]

## 2.40.4 / 2022-11-29

* [SECURITY] Fix basic authentication bypass vulnerability (CVE-2022-46146). GHSA-4v48-4q5m-8vx4

## 2.40.3 / 2022-11-23

* [BUGFIX] TSDB: Fix compaction after a deletion is called. [ref]

## 2.40.2 / 2022-11-16

* [BUGFIX] UI: Fix black-on-black metric name color in dark mode. [ref]

## 2.40.1 / 2022-11-09

* [BUGFIX] TSDB: Fix alignment for atomic int64 for 32 bit architecture. [ref]
* [BUGFIX] Scrape: Fix accept headers. [ref]

## 2.40.0 / 2022-11-08

This release introduces an experimental, native way of representing and storing histograms.

It can be enabled in Prometheus via `--enable-feature=native-histograms` to accept native histograms.
Enabling native histograms will also switch the preferred exposition format to protobuf.

To instrument your application with native histograms, use the `main` branch of `client_golang` (this will change for the final release when v1.14.0 of client_golang will be out), and set the `NativeHistogramBucketFactor` in your `HistogramOpts` (`1.1` is a good starting point).
Your existing histograms won't switch to native histograms until `NativeHistogramBucketFactor` is set.

* [FEATURE] Add **experimental** support for native histograms. Enable with the flag `--enable-feature=native-histograms`. [ref]
* [FEATURE] SD: Add service discovery for OVHcloud. [ref]
* [ENHANCEMENT] Kubernetes SD: Use protobuf encoding. [ref]
* [ENHANCEMENT] TSDB: Use golang.org/x/exp/slices for improved sorting speed. [ref] [ref] [ref]
* [ENHANCEMENT] Consul SD: Add enterprise admin partitions. Adds `__meta_consul_partition` label. Adds `partition` config in `consul_sd_config`. [ref]
* [BUGFIX] API: Fix API error codes for `/api/v1/labels` and `/api/v1/series`. [ref]

## 2.39.2 / 2022-11-09

* [BUGFIX] TSDB: Fix alignment for atomic int64 for 32 bit architecture. [ref]

## 2.39.1 / 2022-10-07

* [BUGFIX] Rules: Fix notifier relabel changing the labels on active alerts. [ref]

## 2.39.0 / 2022-10-05

* [FEATURE] **experimental** TSDB: Add support for ingesting out-of-order samples. This is configured via `out_of_order_time_window` field in the config file; check config file docs for more info. [ref]
* [ENHANCEMENT] API: `/-/healthy` and `/-/ready` API calls now also respond to a `HEAD` request on top of existing `GET` support. [ref]
* [ENHANCEMENT] PuppetDB SD: Add `__meta_puppetdb_query` label. [ref]
* [ENHANCEMENT] AWS EC2 SD: Add `__meta_ec2_region` label. [ref]
* [ENHANCEMENT] AWS Lightsail SD: Add `__meta_lightsail_region` label. [ref]
* [ENHANCEMENT] Scrape: Optimise relabeling by re-using memory. [ref]
* [ENHANCEMENT] TSDB: Improve WAL replay timings. [ref] [ref] [ref]
* [ENHANCEMENT] TSDB: Optimise memory by not storing unnecessary data in the memory. [ref] [ref] [ref]
* [ENHANCEMENT] TSDB: Allow overlapping blocks by default. `--storage.tsdb.allow-overlapping-blocks` now has no effect. [ref]
* [ENHANCEMENT] UI: Click to copy label-value pair from query result to clipboard. [ref]
* [BUGFIX] TSDB: Turn off isolation for Head compaction to fix a memory leak. [ref]
* [BUGFIX] TSDB: Fix 'invalid magic number 0' error on Prometheus startup. [ref]
* [BUGFIX] PromQL: Properly close file descriptor when logging unfinished queries. [ref]
* [BUGFIX] Agent: Fix validation of flag options and prevent WAL from growing more than desired. [ref]

## 2.38.0 / 2022-08-16

* [FEATURE]: Web: Add a `/api/v1/format_query` HTTP API endpoint that allows pretty-formatting PromQL expressions. [ref] [ref] [ref]
* [FEATURE]: UI: Add support for formatting PromQL expressions in the UI. [ref]
* [FEATURE]: DNS SD: Support MX records for discovering targets. [ref]
* [FEATURE]: Templates: Add `toTime()` template function that allows converting sample timestamps to Go `time.Time` values. [ref]
* [ENHANCEMENT]: Kubernetes SD: Add `__meta_kubernetes_service_port_number` meta label indicating the service port number. [ref] [ref]
* [ENHANCEMENT]: Kubernetes SD: Add `__meta_kubernetes_pod_container_image` meta label indicating the container image. [ref] [ref]
* [ENHANCEMENT]: PromQL: When a query panics, also log the query itself alongside the panic message. [ref]
* [ENHANCEMENT]: UI: Tweak colors in the dark theme to improve the contrast ratio. [ref]
* [ENHANCEMENT]: Web: Speed up calls to `/api/v1/rules` by avoiding locks and using atomic types instead. [ref]
* [ENHANCEMENT]: Scrape: Add a `no-default-scrape-port` feature flag, which omits or removes any default HTTP (`:80`) or HTTPS (`:443`) ports in the target's scrape address. [ref]
* [BUGFIX]: TSDB: In the WAL watcher metrics, expose the `type="exemplar"` label instead of `type="unknown"` for exemplar records. [ref]
* [BUGFIX]: TSDB: Fix race condition around allocating series IDs during chunk snapshot loading. [ref]

## 2.37.0 / 2022-07-14

This release is a LTS (Long-Term Support) release of Prometheus and will
receive security, documentation and bugfix patches for at least 6 months.
Please read more about our LTS release cycle at
<https://prometheus.io/docs/introduction/release-cycle/>.

Following data loss by users due to lack of unified buffer cache in OpenBSD, we
will no longer release Prometheus upstream for OpenBSD until a proper solution is
found. [ref]

* [FEATURE] Nomad SD: New service discovery for Nomad built-in service discovery. [ref]
* [ENHANCEMENT] Kubernetes SD: Allow attaching node labels for endpoint role. [ref]
* [ENHANCEMENT] PromQL: Optimise creation of signature with/without labels. [ref]
* [ENHANCEMENT] TSDB: Memory optimizations. [ref] [ref]
* [ENHANCEMENT] TSDB: Reduce sleep time when reading WAL. [ref] [ref]
* [ENHANCEMENT] OAuth2: Add appropriate timeouts and User-Agent header. [ref]
* [BUGFIX] Alerting: Fix Alertmanager targets not being updated when alerts were queued. [ref]
* [BUGFIX] Hetzner SD: Make authentication files relative to Prometheus config file. [ref]
* [BUGFIX] Promtool: Fix `promtool check config` not erroring properly on failures. [ref]
* [BUGFIX] Scrape: Keep relabeled scrape interval and timeout on reloads. [ref]
* [BUGFIX] TSDB: Don't increment `prometheus_tsdb_compactions_failed_total` when context is canceled. [ref]
* [BUGFIX] TSDB: Fix panic if series is not found when deleting series. [ref]
* [BUGFIX] TSDB: Increase `prometheus_tsdb_mmap_chunk_corruptions_total` on out of sequence errors. [ref]
* [BUGFIX] Uyuni SD: Make authentication files relative to Prometheus configuration file and fix default configuration values. [ref]

## 2.36.2 / 2022-06-20

* [BUGFIX] Fix serving of static assets like fonts and favicon. [ref]

## 2.36.1 / 2022-06-09

* [BUGFIX] promtool: Add --lint-fatal option. [ref]

## 2.36.0 / 2022-05-30

* [FEATURE] Add lowercase and uppercase relabel action. [ref]
* [FEATURE] SD: Add IONOS Cloud integration. [ref]
* [FEATURE] SD: Add Vultr integration. [ref]
* [FEATURE] SD: Add Linode SD failure count metric. [ref]
* [FEATURE] Add prometheus_ready metric. [ref]
* [ENHANCEMENT] Add stripDomain to template function. [ref]
* [ENHANCEMENT] UI: Enable active search through dropped targets. [ref]
* [ENHANCEMENT] promtool: support matchers when querying label values. [ref]
* [ENHANCEMENT] Add agent mode identifier. [ref]
* [BUGFIX] Changing TotalQueryableSamples from int to int64. [ref]
* [BUGFIX] tsdb/agent: Ignore duplicate exemplars. [ref]
* [BUGFIX] TSDB: Fix chunk overflow appending samples at a variable rate. [ref]
* [BUGFIX] Stop rule manager before TSDB is stopped. [ref]

## 2.35.0 / 2022-04-21

This Prometheus release is built with go1.18, which contains two noticeable changes related to TLS:

1. [TLS 1.0 and 1.1 disabled by default client-side](https://go.dev/doc/go1.18#tls10).
Prometheus users can override this with the `min_version` parameter of [tls_config](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#tls_config).
2. [Certificates signed with the SHA-1 hash function are rejected](https://go.dev/doc/go1.18#sha1). This doesn't apply to self-signed root certificates.

* [CHANGE] TSDB: Delete `*.tmp` WAL files when Prometheus starts. [ref]
* [CHANGE] promtool: Add new flag `--lint` (enabled by default) for the commands `check rules` and `check config`, resulting in a new exit code (`3`) for linter errors. [ref]
* [FEATURE] Support for automatically setting the variable `GOMAXPROCS` to the container CPU limit. Enable with the flag `--enable-feature=auto-gomaxprocs`. [ref]
* [FEATURE] PromQL: Extend statistics with total and peak number of samples in a query. Additionally, per-step statistics are available with  --enable-feature=promql-per-step-stats and using `stats=all` in the query API.
Enable with the flag `--enable-feature=per-step-stats`. [ref]
* [ENHANCEMENT] Prometheus is built with Go 1.18. [ref]
* [ENHANCEMENT] TSDB: more efficient sorting of postings read from WAL at startup. [ref]
* [ENHANCEMENT] Azure SD: Add metric to track Azure SD failures. [ref]
* [ENHANCEMENT] Azure SD: Add an optional `resource_group` configuration. [ref]
* [ENHANCEMENT] Kubernetes SD: Support `discovery.k8s.io/v1` `EndpointSlice` (previously only `discovery.k8s.io/v1beta1` `EndpointSlice` was supported). [ref]
* [ENHANCEMENT] Kubernetes SD: Allow attaching node metadata to discovered pods. [ref]
* [ENHANCEMENT] OAuth2: Support for using a proxy URL to fetch OAuth2 tokens. [ref]
* [ENHANCEMENT] Configuration: Add the ability to disable HTTP2. [ref]
* [ENHANCEMENT] Config: Support overriding minimum TLS version. [ref]
* [BUGFIX] Kubernetes SD: Explicitly include gcp auth from k8s.io. [ref]
* [BUGFIX] Fix OpenMetrics parser to sort uppercase labels correctly. [ref]
* [BUGFIX] UI: Fix scrape interval and duration tooltip not showing on target page. [ref]
* [BUGFIX] Tracing/GRPC: Set TLS credentials only when insecure is false. [ref]
* [BUGFIX] Agent: Fix ID collision when loading a WAL with multiple segments. [ref]
* [BUGFIX] Remote-write: Fix a deadlock between Batch and flushing the queue. [ref]

## 2.34.0 / 2022-03-15

* [CHANGE] UI: Classic UI removed. [ref]
* [CHANGE] Tracing: Migrate from Jaeger to OpenTelemetry based tracing. [ref], [ref], [ref]
* [ENHANCEMENT] TSDB: Disable the chunk write queue by default and allow configuration with the experimental flag `--storage.tsdb.head-chunks-write-queue-size`. [ref]
* [ENHANCEMENT] HTTP SD: Add a failure counter. [ref]
* [ENHANCEMENT] Azure SD: Set Prometheus User-Agent on requests. [ref]
* [ENHANCEMENT] Uyuni SD: Reduce the number of logins to Uyuni. [ref]
* [ENHANCEMENT] Scrape: Log when an invalid media type is encountered during a scrape. [ref]
* [ENHANCEMENT] Scrape: Accept application/openmetrics-text;version=1.0.0 in addition to version=0.0.1. [ref]
* [ENHANCEMENT] Remote-read: Add an option to not use external labels as selectors for remote read. [ref]
* [ENHANCEMENT] UI: Optimize the alerts page and add a search bar. [ref]
* [ENHANCEMENT] UI: Improve graph colors that were hard to see. [ref]
* [ENHANCEMENT] Config: Allow escaping of `$` with `$$` when using environment variables with external labels. [ref]
* [BUGFIX] PromQL: Properly return an error from histogram_quantile when metrics have the same labelset. [ref]
* [BUGFIX] UI: Fix bug that sets the range input to the resolution. [ref]
* [BUGFIX] TSDB: Fix a query panic when `memory-snapshot-on-shutdown` is enabled. [ref]
* [BUGFIX] Parser: Specify type in metadata parser errors. [ref]
* [BUGFIX] Scrape: Fix label limit changes not applying. [ref]

## 2.33.5 / 2022-03-08

The binaries published with this release are built with Go1.17.8 to avoid [CVE-2022-24921](https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2022-24921).

* [BUGFIX] Remote-write: Fix deadlock between adding to queue and getting batch. [ref]

## 2.33.4 / 2022-02-22

* [BUGFIX] TSDB: Fix panic when m-mapping head chunks onto the disk. [ref]

## 2.33.3 / 2022-02-11

* [BUGFIX] Azure SD: Fix a regression when public IP Address isn't set. [ref]

## 2.33.2 / 2022-02-11

* [BUGFIX] Azure SD: Fix panic when public IP Address isn't set. [ref]
* [BUGFIX] Remote-write: Fix deadlock when stopping a shard. [ref]

## 2.33.1 / 2022-02-02

* [BUGFIX] SD: Fix _no such file or directory_ in K8s SD when not running inside K8s. [ref]

## 2.33.0 / 2022-01-29

* [CHANGE] PromQL: Promote negative offset and `@` modifier to stable features. [ref]
* [CHANGE] Web: Promote remote-write-receiver to stable. [ref]
* [FEATURE] Config: Add `stripPort` template function. [ref]
* [FEATURE] Promtool: Add cardinality analysis to `check metrics`, enabled by flag `--extended`. [ref]
* [FEATURE] SD: Enable target discovery in own K8s namespace. [ref]
* [FEATURE] SD: Add provider ID label in K8s SD. [ref]
* [FEATURE] Web: Add limit field to the rules API. [ref]
* [ENHANCEMENT] Remote-write: Avoid allocations by buffering concrete structs instead of interfaces. [ref]
* [ENHANCEMENT] Remote-write: Log time series details for out-of-order samples in remote write receiver. [ref]
* [ENHANCEMENT] Remote-write: Shard up more when backlogged. [ref]
* [ENHANCEMENT] TSDB: Use simpler map key to improve exemplar ingest performance. [ref]
* [ENHANCEMENT] TSDB: Avoid allocations when popping from the intersected postings heap. [ref]
* [ENHANCEMENT] TSDB: Make chunk writing non-blocking, avoiding latency spikes in remote-write. [ref]
* [ENHANCEMENT] TSDB: Improve label matching performance. [ref]
* [ENHANCEMENT] UI: Optimize the service discovery page and add a search bar. [ref]
* [ENHANCEMENT] UI: Optimize the target page and add a search bar. [ref]
* [BUGFIX] Promtool: Make exit codes more consistent. [ref]
* [BUGFIX] Promtool: Fix flakiness of rule testing. [ref]
* [BUGFIX] Remote-write: Update `prometheus_remote_storage_queue_highest_sent_timestamp_seconds` metric when write irrecoverably fails. [ref]
* [BUGFIX] Storage: Avoid panic in `BufferedSeriesIterator`. [ref]
* [BUGFIX] TSDB: CompactBlockMetas should produce correct mint/maxt for overlapping blocks. [ref]
* [BUGFIX] TSDB: Fix logging of exemplar storage size. [ref]
* [BUGFIX] UI: Fix overlapping click targets for the alert state checkboxes. [ref]
* [BUGFIX] UI: Fix _Unhealthy_ filter on target page to actually display only _Unhealthy_ targets. [ref]
* [BUGFIX] UI: Fix autocompletion when expression is empty. [ref]
* [BUGFIX] TSDB: Fix deadlock from simultaneous GC and write. [ref]

## 2.32.1 / 2021-12-17

* [BUGFIX] Scrape: Fix reporting metrics when sample limit is reached during the report. [ref]
* [BUGFIX] Scrape: Ensure that scrape interval and scrape timeout are always set. [ref]
* [BUGFIX] TSDB: Expose and fix bug in iterators' `Seek()` method. [ref]

## 2.32.0 / 2021-12-09

This release introduces the Prometheus Agent, a new mode of operation for
Prometheus optimized for remote-write only scenarios. In this mode, Prometheus
does not generate blocks on the local filesystem and is not queryable locally.
Enable with `--enable-feature=agent`.

Learn more about the Prometheus Agent in our [blog post](https://prometheus.io/blog/2021/11/16/agent/).

* [CHANGE] Remote-write: Change default max retry time from 100ms to 5 seconds. [ref]
* [FEATURE] Agent: New mode of operation optimized for remote-write only scenarios, without local storage. Enable with `--enable-feature=agent`. [ref] [ref] [ref] [ref] [ref] [ref]
* [FEATURE] Promtool: Add `promtool check service-discovery` command. [ref]
* [FEATURE] UI: Add search in metrics dropdown. [ref]
* [FEATURE] Templates: Add parseDuration to template functions. [ref]
* [ENHANCEMENT] Promtool: Improve test output. [ref]
* [ENHANCEMENT] PromQL: Use kahan summation for better numerical stability. [ref]
* [ENHANCEMENT] Remote-write: Reuse memory for marshalling. [ref]
* [ENHANCEMENT] Scrape: Add `scrape_body_size_bytes` scrape metric behind the `--enable-feature=extra-scrape-metrics` flag. [ref]
* [ENHANCEMENT] TSDB: Add windows arm64 support. [ref]
* [ENHANCEMENT] TSDB: Optimize query by skipping unneeded sorting in TSDB. [ref]
* [ENHANCEMENT] Templates: Support int and uint as datatypes for template formatting. [ref]
* [ENHANCEMENT] UI: Prefer `rate` over `rad`, `delta` over `deg`, and `count` over `cos` in autocomplete. [ref]
* [ENHANCEMENT] Linode SD: Tune API request page sizes. [ref]
* [BUGFIX] TSDB: Add more size checks when writing individual sections in the index. [ref]
* [BUGFIX] PromQL: Make `deriv()` return zero values for constant series. [ref]
* [BUGFIX] TSDB: Fix panic when checkpoint directory is empty. [ref]
* [BUGFIX] TSDB: Fix panic, out of order chunks, and race warning during WAL replay. [ref]
* [BUGFIX] UI: Correctly render links for targets with IPv6 addresses that contain a Zone ID. [ref]
* [BUGFIX] Promtool: Fix checking of `authorization.credentials_file` and `bearer_token_file` fields. [ref]
* [BUGFIX] Uyuni SD: Fix null pointer exception during initialization. [ref] [ref]
* [BUGFIX] TSDB: Fix queries after a failed snapshot replay. [ref]

## 2.31.2 / 2021-12-09

* [BUGFIX] TSDB: Fix queries after a failed snapshot replay. [ref]

## 2.31.1 / 2021-11-05

* [BUGFIX] SD: Fix a panic when the experimental discovery manager receives
  targets during a reload. [ref]

## 2.31.0 / 2021-11-02

* [CHANGE] UI: Remove standard PromQL editor in favour of the codemirror-based editor. [ref]
* [FEATURE] PromQL: Add trigonometric functions and `atan2` binary operator. [ref] [ref] [ref]
* [FEATURE] Remote: Add support for exemplar in the remote write receiver endpoint. [ref] [ref]
* [FEATURE] SD: Add PuppetDB service discovery. [ref]
* [FEATURE] SD: Add Uyuni service discovery. [ref]
* [FEATURE] Web: Add support for security-related HTTP headers. [ref]
* [ENHANCEMENT] Azure SD: Add `proxy_url`, `follow_redirects`, `tls_config`. [ref]
* [ENHANCEMENT] Backfill: Add `--max-block-duration` in `promtool create-blocks-from rules`. [ref]
* [ENHANCEMENT] Config: Print human-readable sizes with unit instead of raw numbers. [ref]
* [ENHANCEMENT] HTTP: Re-enable HTTP/2. [ref]
* [ENHANCEMENT] Kubernetes SD: Warn user if number of endpoints exceeds limit. [ref]
* [ENHANCEMENT] OAuth2: Add TLS configuration to token requests. [ref]
* [ENHANCEMENT] PromQL: Several optimizations. [ref] [ref] [ref] [ref]
* [ENHANCEMENT] PromQL: Make aggregations deterministic in instant queries. [ref]
* [ENHANCEMENT] Rules: Add the ability to limit number of alerts or series. [ref] [ref]
* [ENHANCEMENT] SD: Experimental discovery manager to avoid restarts upon reload. Disabled by default, enable with flag `--enable-feature=new-service-discovery-manager`. [ref] [ref]
* [ENHANCEMENT] UI: Debounce timerange setting changes. [ref]
* [BUGFIX] Backfill: Apply rule labels after query labels. [ref]
* [BUGFIX] Scrape: Resolve conflicts between multiple exported label prefixes. [ref] [ref]
* [BUGFIX] Scrape: Restart scrape loops when `__scrape_interval__` is changed. [ref]
* [BUGFIX] TSDB: Fix memory leak in samples deletion. [ref]
* [BUGFIX] UI: Use consistent margin-bottom for all alert kinds. [ref]

## 2.30.4 / 2021-12-09

* [BUGFIX] TSDB: Fix queries after a failed snapshot replay. [ref]

## 2.30.3 / 2021-10-05

* [BUGFIX] TSDB: Fix panic on failed snapshot replay. [ref]
* [BUGFIX] TSDB: Don't fail snapshot replay with exemplar storage disabled when the snapshot contains exemplars. [ref]

## 2.30.2 / 2021-10-01

* [BUGFIX] TSDB: Don't error on overlapping m-mapped chunks during WAL replay. [ref]

## 2.30.1 / 2021-09-28

* [ENHANCEMENT] Remote Write: Redact remote write URL when used for metric label. [ref]
* [ENHANCEMENT] UI: Redact remote write URL and proxy URL passwords in the `/config` page. [ref]
* [BUGFIX] promtool rules backfill: Prevent creation of data before the start time. [ref]
* [BUGFIX] promtool rules backfill: Do not query after the end time. [ref]
* [BUGFIX] Azure SD: Fix panic when no computername is set. [ref]

## 2.30.0 / 2021-09-14

* [FEATURE] **experimental** TSDB: Snapshot in-memory chunks on shutdown for faster restarts. Behind `--enable-feature=memory-snapshot-on-shutdown` flag. [ref]
* [FEATURE] **experimental** Scrape: Configure scrape interval and scrape timeout via relabeling using `__scrape_interval__` and `__scrape_timeout__` labels respectively. [ref]
* [FEATURE] Scrape: Add `scrape_timeout_seconds` and `scrape_sample_limit` metric. Behind `--enable-feature=extra-scrape-metrics` flag to avoid additional cardinality by default. [ref] [ref]
* [ENHANCEMENT] Scrape: Add `--scrape.timestamp-tolerance` flag to adjust scrape timestamp tolerance when enabled via `--scrape.adjust-timestamps`. [ref]
* [ENHANCEMENT] Remote Write: Improve throughput when sending exemplars. [ref]
* [ENHANCEMENT] TSDB: Optimise WAL loading by removing extra map and caching min-time [ref]
* [ENHANCEMENT] promtool: Speed up checking for duplicate rules. [ref]/#9306
* [ENHANCEMENT] Scrape: Reduce allocations when parsing the metrics. [ref]
* [ENHANCEMENT] docker_sd: Support host network mode [ref]
* [BUGFIX] Exemplars: Fix panic when resizing exemplar storage from 0 to a non-zero size. [ref]
* [BUGFIX] TSDB: Correctly decrement `prometheus_tsdb_head_active_appenders` when the append has no samples. [ref]
* [BUGFIX] promtool rules backfill: Return 1 if backfill was unsuccessful. [ref]
* [BUGFIX] promtool rules backfill: Avoid creation of overlapping blocks. [ref]
* [BUGFIX] config: Fix a panic when reloading configuration with a `null` relabel action. [ref]

## 2.29.2 / 2021-08-27

* [BUGFIX] Fix Kubernetes SD failing to discover Ingress in Kubernetes v1.22. [ref]
* [BUGFIX] Fix data race in loading write-ahead-log (WAL). [ref]

## 2.29.1 / 2021-08-11

* [BUGFIX] tsdb: align atomically accessed int64 to prevent panic in 32-bit
  archs. [ref]

## 2.29.0 / 2021-08-11

Note for macOS users: Due to [changes in the upcoming Go 1.17](https://tip.golang.org/doc/go1.17#darwin),
this is the last Prometheus release that supports macOS 10.12 Sierra.

* [CHANGE] Promote `--storage.tsdb.allow-overlapping-blocks` flag to stable. [ref]
* [CHANGE] Promote `--storage.tsdb.retention.size` flag to stable. [ref]
* [FEATURE] Add Kuma service discovery. [ref]
* [FEATURE] Add `present_over_time` PromQL function. [ref]
* [FEATURE] Allow configuring exemplar storage via file and make it reloadable. [ref]
* [FEATURE] UI: Allow selecting time range with mouse drag. [ref]
* [FEATURE] promtool: Add feature flags flag `--enable-feature`. [ref]
* [FEATURE] promtool: Add file_sd file validation. [ref]
* [ENHANCEMENT] Reduce blocking of outgoing remote write requests from series garbage collection. [ref]
* [ENHANCEMENT] Improve write-ahead-log decoding performance. [ref]
* [ENHANCEMENT] Improve append performance in TSDB by reducing mutexes usage. [ref]
* [ENHANCEMENT] Allow configuring `max_samples_per_send` for remote write metadata. [ref]
* [ENHANCEMENT] Add `__meta_gce_interface_ipv4_<name>` meta label to GCE discovery. [ref]
* [ENHANCEMENT] Add `__meta_ec2_availability_zone_id` meta label to EC2 discovery. [ref]
* [ENHANCEMENT] Add `__meta_azure_machine_computer_name` meta label to Azure discovery. [ref]
* [ENHANCEMENT] Add `__meta_hetzner_hcloud_labelpresent_<labelname>` meta label to Hetzner discovery. [ref]
* [ENHANCEMENT] promtool: Add compaction efficiency to `promtool tsdb analyze` reports. [ref]
* [ENHANCEMENT] promtool: Allow configuring max block duration for backfilling via `--max-block-duration` flag. [ref]
* [ENHANCEMENT] UI: Add sorting and filtering to flags page. [ref]
* [ENHANCEMENT] UI: Improve alerts page rendering performance. [ref]
* [BUGFIX] Log when total symbol size exceeds 2^32 bytes, causing compaction to fail, and skip compaction. [ref]
* [BUGFIX] Fix incorrect `target_limit` reloading of zero value. [ref]
* [BUGFIX] Fix head GC and pending readers race condition. [ref]
* [BUGFIX] Fix timestamp handling in OpenMetrics parser. [ref]
* [BUGFIX] Fix potential duplicate metrics in `/federate` endpoint when specifying multiple matchers. [ref]
* [BUGFIX] Fix server configuration and validation for authentication via client cert. [ref]
* [BUGFIX] Allow `start` and `end` again as label names in PromQL queries. They were disallowed since the introduction of @ timestamp feature. [ref]

## 2.28.1 / 2021-07-01

* [BUGFIX]: HTTP SD: Allow `charset` specification in `Content-Type` header. [ref]
* [BUGFIX]: HTTP SD: Fix handling of disappeared target groups. [ref]
* [BUGFIX]: Fix incorrect log-level handling after moving to go-kit/log. [ref]

## 2.28.0 / 2021-06-21

* [CHANGE] UI: Make the new experimental PromQL editor the default. [ref]
* [FEATURE] Linode SD: Add Linode service discovery. [ref]
* [FEATURE] HTTP SD: Add generic HTTP-based service discovery. [ref]
* [FEATURE] Kubernetes SD: Allow configuring API Server access via a kubeconfig file. [ref]
* [FEATURE] UI: Add exemplar display support to the graphing interface. [ref] [ref] [ref]
* [FEATURE] Consul SD: Add namespace support for Consul Enterprise. [ref]
* [ENHANCEMENT] Promtool: Allow silencing output when importing / backfilling data. [ref]
* [ENHANCEMENT] Consul SD: Support reading tokens from file. [ref]
* [ENHANCEMENT] Rules: Add a new `.ExternalURL` alert field templating variable, containing the external URL of the Prometheus server. [ref]
* [ENHANCEMENT] Scrape: Add experimental `body_size_limit` scrape configuration setting to limit the allowed response body size for target scrapes. [ref] [ref]
* [ENHANCEMENT] Kubernetes SD: Add ingress class name label for ingress discovery. [ref]
* [ENHANCEMENT] UI: Show a startup screen with progress bar when the TSDB is not ready yet. [ref] [ref] [ref] [ref]
* [ENHANCEMENT] SD: Add a target creation failure counter `prometheus_target_sync_failed_total` and improve target creation failure handling. [ref]
* [ENHANCEMENT] TSDB: Improve validation of exemplar label set length. [ref]
* [ENHANCEMENT] TSDB: Add a `prometheus_tsdb_clean_start` metric that indicates whether a TSDB lockfile from a previous run still existed upon startup. [ref]
* [BUGFIX] UI: In the experimental PromQL editor, fix autocompletion and parsing for special float values and improve series metadata fetching. [ref]
* [BUGFIX] TSDB: When merging chunks, split resulting chunks if they would contain more than the maximum of 120 samples. [ref]
* [BUGFIX] SD: Fix the computation of the `prometheus_sd_discovered_targets` metric when using multiple service discoveries. [ref]

## 2.27.1 / 2021-05-18

This release contains a bug fix for a security issue in the API endpoint. An
attacker can craft a special URL that redirects a user to any endpoint via an
HTTP 302 response. See the [security advisory][GHSA-vx57-7f4q-fpc7] for more details.

[GHSA-vx57-7f4q-fpc7]:[ref]

This vulnerability has been reported by Aaron Devaney from MDSec.

* [BUGFIX] SECURITY: Fix arbitrary redirects under the /new endpoint (CVE-2021-29622)

## 2.27.0 / 2021-05-12

* [CHANGE] Remote write: Metric `prometheus_remote_storage_samples_bytes_total` renamed to `prometheus_remote_storage_bytes_total`. [ref]
* [FEATURE] Promtool: Retroactive rule evaluation functionality. [ref]
* [FEATURE] Configuration: Environment variable expansion for external labels. Behind `--enable-feature=expand-external-labels` flag. [ref]
* [FEATURE] TSDB: Add a flag(`--storage.tsdb.max-block-chunk-segment-size`) to control the max chunks file size of the blocks for small Prometheus instances. [ref]
* [FEATURE] UI: Add a dark theme. [ref]
* [FEATURE] AWS Lightsail Discovery: Add AWS Lightsail Discovery. [ref]
* [FEATURE] Docker Discovery: Add Docker Service Discovery. [ref]
* [FEATURE] OAuth: Allow OAuth 2.0 to be used anywhere an HTTP client is used. [ref]
* [FEATURE] Remote Write: Send exemplars via remote write. Experimental and disabled by default. [ref]
* [ENHANCEMENT] Digital Ocean Discovery: Add `__meta_digitalocean_vpc` label. [ref]
* [ENHANCEMENT] Scaleway Discovery: Read Scaleway secret from a file. [ref]
* [ENHANCEMENT] Scrape: Add configurable limits for label size and count. [ref]
* [ENHANCEMENT] UI: Add 16w and 26w time range steps. [ref]
* [ENHANCEMENT] Templating: Enable parsing strings in `humanize` functions. [ref]
* [BUGFIX] UI: Provide errors instead of blank page on TSDB Status Page. [ref] [ref]
* [BUGFIX] TSDB: Do not panic when writing very large records to the WAL. [ref]
* [BUGFIX] TSDB: Avoid panic when mmapped memory is referenced after the file is closed. [ref]
* [BUGFIX] Scaleway Discovery: Fix nil pointer dereference. [ref]
* [BUGFIX] Consul Discovery: Restart no longer required after config update with no targets. [ref]

## 2.26.0 / 2021-03-31

Prometheus is now built and supporting Go 1.16 ([ref]). This reverts the memory release pattern added in Go 1.12. This makes common RSS usage metrics showing more accurate number for actual memory used by Prometheus. You can read more details [here](https://www.bwplotka.dev/2019/golang-memory-monitoring/).

Note that from this release Prometheus is using Alertmanager v2 by default.

* [CHANGE] Alerting: Using Alertmanager v2 API by default. [ref]
* [CHANGE] Prometheus/Promtool: As agreed on dev summit, binaries are now printing help and usage to stdout instead of stderr. [ref]
* [FEATURE] Remote: Add support for AWS SigV4 auth method for remote_write. [ref]
* [FEATURE] Scaleway Discovery: Add Scaleway Service Discovery. [ref]
* [FEATURE] PromQL: Allow negative offsets. Behind `--enable-feature=promql-negative-offset` flag. [ref]
* [FEATURE] **experimental** Exemplars: Add in-memory storage for exemplars. Behind `--enable-feature=exemplar-storage` flag. [ref]
* [FEATURE] UI: Add advanced auto-completion, syntax highlighting and linting to graph page query input. [ref]
* [ENHANCEMENT] Digital Ocean Discovery: Add `__meta_digitalocean_image` label. [ref]
* [ENHANCEMENT] PromQL: Add `last_over_time`, `sgn`, `clamp` functions. [ref]
* [ENHANCEMENT] Scrape: Add support for specifying type of Authorization header credentials with Bearer by default. [ref]
* [ENHANCEMENT] Scrape: Add `follow_redirects` option to scrape configuration. [ref]
* [ENHANCEMENT] Remote: Allow retries on HTTP 429 response code for remote_write. Disabled by default. See [configuration docs](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#remote_write) for details. [ref] [ref]
* [ENHANCEMENT] Remote: Allow configuring custom headers for remote_read. See [configuration docs](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#remote_read) for details. [ref]
* [ENHANCEMENT] UI: Hitting Enter now triggers new query. [ref]
* [ENHANCEMENT] UI: Better handling of long rule and names on the `/rules` and `/targets` pages. [ref] [ref]
* [ENHANCEMENT] UI: Add collapse/expand all button on the `/targets` page. [ref]
* [BUGFIX] TSDB: Eager deletion of removable blocks on every compaction, saving disk peak space usage. [ref]
* [BUGFIX] PromQL: Fix parser support for special characters like`炬`. [ref]
* [BUGFIX] Rules: Update rule health for append/commit fails. [ref]

## 2.25.2 / 2021-03-16

* [BUGFIX] Fix the ingestion of scrapes when the wall clock changes, e.g. on suspend. [ref]

## 2.25.1 / 2021-03-14

* [BUGFIX] Fix a crash in `promtool` when a subquery with default resolution is used. [ref]
* [BUGFIX] Fix a bug that could return duplicate datapoints in queries. [ref]
* [BUGFIX] Fix crashes with arm64 when compiled with go1.16. [ref]

## 2.25.0 / 2021-02-17

This release includes a new `--enable-feature=` flag that enables
experimental features. Such features might be changed or removed in the future.

In the next minor release (2.26), Prometheus will use the Alertmanager API v2.
It will be done by defaulting `alertmanager_config.api_version` to `v2`.
Alertmanager API v2 was released in Alertmanager v0.16.0 (released in January
2019).

* [FEATURE] **experimental** API: Accept remote_write requests. Behind the --enable-feature=remote-write-receiver flag. [ref]
* [FEATURE] **experimental** PromQL: Add `@ <timestamp>` modifier. Behind the --enable-feature=promql-at-modifier flag. [ref] [ref] [ref]
* [ENHANCEMENT] Add optional name property to testgroup for better test failure output. [ref]
* [ENHANCEMENT] Add warnings into React Panel on the Graph page. [ref]
* [ENHANCEMENT] TSDB: Increase the number of buckets for the compaction duration metric. [ref]
* [ENHANCEMENT] Remote: Allow passing along custom remote_write HTTP headers. [ref]
* [ENHANCEMENT] Mixins: Scope grafana configuration. [ref]
* [ENHANCEMENT] Kubernetes SD: Add endpoint labels metadata. [ref]
* [ENHANCEMENT] UI: Expose total number of label pairs in head in TSDB stats page. [ref]
* [ENHANCEMENT] TSDB: Reload blocks every minute, to detect new blocks and enforce retention more often. [ref]
* [BUGFIX] API: Fix global URL when external address has no port. [ref]
* [BUGFIX] Backfill: Fix error message handling. [ref]
* [BUGFIX] Backfill: Fix "add sample: out of bounds" error when series span an entire block. [ref]
* [BUGFIX] Deprecate unused flag --alertmanager.timeout. [ref]
* [BUGFIX] Mixins: Support remote-write metrics renamed in v2.23 in alerts. [ref]
* [BUGFIX] Remote: Fix garbage collection of dropped series in remote write. [ref]
* [BUGFIX] Remote: Log recoverable remote write errors as warnings. [ref]
* [BUGFIX] TSDB: Remove pre-2.21 temporary blocks on start. [ref].
* [BUGFIX] UI: Fix duplicated keys on /targets page. [ref]
* [BUGFIX] UI: Fix label name leak into class name. [ref]

## 2.24.1 / 2021-01-20

* [ENHANCEMENT] Cache basic authentication results to significantly improve performance of HTTP endpoints (via an update of prometheus/exporter-toolkit).
* [BUGFIX] Prevent user enumeration by timing requests sent to authenticated HTTP endpoints (via an update of prometheus/exporter-toolkit).

## 2.24.0 / 2021-01-06

* [FEATURE] Add TLS and basic authentication to HTTP endpoints. [ref]
* [FEATURE] promtool: Add `check web-config` subcommand to check web config files. [ref]
* [FEATURE] promtool: Add `tsdb create-blocks-from openmetrics` subcommand to backfill metrics data from an OpenMetrics file. [ref]
* [ENHANCEMENT] HTTP API: Fast-fail queries with only empty matchers. [ref]
* [ENHANCEMENT] HTTP API: Support matchers for labels API. [ref]
* [ENHANCEMENT] promtool: Improve checking of URLs passed on the command line. [ref]
* [ENHANCEMENT] SD: Expose IPv6 as a label in EC2 SD. [ref]
* [ENHANCEMENT] SD: Reuse EC2 client, reducing frequency of requesting credentials. [ref]
* [ENHANCEMENT] TSDB: Add logging when compaction takes more than the block time range. [ref]
* [ENHANCEMENT] TSDB: Avoid unnecessary GC runs after compaction. [ref]
* [BUGFIX] HTTP API: Avoid double-closing of channel when quitting multiple times via HTTP. [ref]
* [BUGFIX] SD: Ignore CNAME records in DNS SD to avoid spurious `Invalid SRV record` warnings. [ref]
* [BUGFIX] SD: Avoid config error triggered by valid label selectors in Kubernetes SD. [ref]

## 2.23.0 / 2020-11-26

* [CHANGE] UI: Make the React UI default. [ref]
* [CHANGE] Remote write: The following metrics were removed/renamed in remote write. [ref]
  * `prometheus_remote_storage_succeeded_samples_total` was removed and `prometheus_remote_storage_samples_total` was introduced for all the samples attempted to send.
  * `prometheus_remote_storage_sent_bytes_total` was removed and replaced with `prometheus_remote_storage_samples_bytes_total` and `prometheus_remote_storage_metadata_bytes_total`.
  * `prometheus_remote_storage_failed_samples_total` -> `prometheus_remote_storage_samples_failed_total` .
  * `prometheus_remote_storage_retried_samples_total` -> `prometheus_remote_storage_samples_retried_total`.
  * `prometheus_remote_storage_dropped_samples_total` -> `prometheus_remote_storage_samples_dropped_total`.
  * `prometheus_remote_storage_pending_samples` -> `prometheus_remote_storage_samples_pending`.
* [CHANGE] Remote: Do not collect non-initialized timestamp metrics. [ref]
* [FEATURE] [EXPERIMENTAL] Remote write: Allow metric metadata to be propagated via remote write. The following new metrics were introduced: `prometheus_remote_storage_metadata_total`, `prometheus_remote_storage_metadata_failed_total`, `prometheus_remote_storage_metadata_retried_total`, `prometheus_remote_storage_metadata_bytes_total`. [ref]
* [ENHANCEMENT] Remote write: Added a metric `prometheus_remote_storage_max_samples_per_send` for remote write. [ref]
* [ENHANCEMENT] TSDB: Make the snapshot directory name always the same length. [ref]
* [ENHANCEMENT] TSDB: Create a checkpoint only once at the end of all head compactions. [ref]
* [ENHANCEMENT] TSDB: Avoid Series API from hitting the chunks. [ref]
* [ENHANCEMENT] TSDB: Cache label name and last value when adding series during compactions making compactions faster. [ref]
* [ENHANCEMENT] PromQL: Improved performance of Hash method making queries a bit faster. [ref]
* [ENHANCEMENT] promtool: `tsdb list` now prints block sizes. [ref]
* [ENHANCEMENT] promtool: Calculate mint and maxt per test avoiding unnecessary calculations. [ref]
* [ENHANCEMENT] SD: Add filtering of services to Docker Swarm SD. [ref]
* [BUGFIX] React UI: Fix button display when there are no panels. [ref]
* [BUGFIX] PromQL: Fix timestamp() method for vector selector inside parenthesis. [ref]
* [BUGFIX] PromQL: Don't include rendered expression on PromQL parse errors. [ref]
* [BUGFIX] web: Fix panic with double close() of channel on calling `/-/quit/`. [ref]
* [BUGFIX] TSDB: Fixed WAL corruption on partial writes within a page causing `invalid checksum` error on WAL replay. [ref]
* [BUGFIX] Update config metrics `prometheus_config_last_reload_successful` and `prometheus_config_last_reload_success_timestamp_seconds` right after initial validation before starting TSDB.
* [BUGFIX] promtool: Correctly detect duplicate label names in exposition.

## 2.22.2 / 2020-11-16

* [BUGFIX] Fix race condition in syncing/stopping/reloading scrapers. [ref]

## 2.22.1 / 2020-11-03

* [BUGFIX] Fix potential "mmap: invalid argument" errors in loading the head chunks, after an unclean shutdown, by performing read repairs. [ref]
* [BUGFIX] Fix serving metrics and API when reloading scrape config. [ref]
* [BUGFIX] Fix head chunk size calculation for size based retention. [ref]

## 2.22.0 / 2020-10-07

As announced in the 2.21.0 release notes, the experimental gRPC API v2 has been
removed.

* [CHANGE] web: Remove APIv2. [ref]
* [ENHANCEMENT] React UI: Implement missing TSDB head stats section. [ref]
* [ENHANCEMENT] UI: Add Collapse all button to targets page. [ref]
* [ENHANCEMENT] UI: Clarify alert state toggle via checkbox icon. [ref]
* [ENHANCEMENT] Add `rule_group_last_evaluation_samples` and `prometheus_tsdb_data_replay_duration_seconds` metrics. [ref] [ref]
* [ENHANCEMENT] Gracefully handle unknown WAL record types. [ref]
* [ENHANCEMENT] Issue a warning for 64 bit systems running 32 bit binaries. [ref]
* [BUGFIX] Adjust scrape timestamps to align them to the intended schedule, effectively reducing block size. Workaround for a regression in go1.14+. [ref]
* [BUGFIX] promtool: Ensure alert rules are marked as restored in unit tests. [ref]
* [BUGFIX] Eureka: Fix service discovery when compiled in 32-bit. [ref]
* [BUGFIX] Don't do literal regex matching optimisation when case insensitive. [ref]
* [BUGFIX] Fix classic UI sometimes running queries for instant query when in range query mode. [ref]

## 2.21.0 / 2020-09-11

This release is built with Go 1.15, which deprecates [X.509 CommonName](https://golang.org/doc/go1.15#commonname)
in TLS certificates validation.

In the unlikely case that you use the gRPC API v2 (which is limited to TSDB
admin commands), please note that we will remove this experimental API in the
next minor release 2.22.

* [CHANGE] Disable HTTP/2 because of concerns with the Go HTTP/2 client. [ref] [ref]
* [CHANGE] PromQL: `query_log_file` path is now relative to the config file. [ref]
* [CHANGE] Promtool: Replace the tsdb command line tool by a promtool tsdb subcommand. [ref]
* [CHANGE] Rules: Label `rule_group_iterations` metric with group name. [ref]
* [FEATURE] Eureka SD: New service discovery. [ref]
* [FEATURE] Hetzner SD: New service discovery. [ref]
* [FEATURE] Kubernetes SD: Support Kubernetes EndpointSlices. [ref]
* [FEATURE] Scrape: Add per scrape-config targets limit. [ref]
* [ENHANCEMENT] Support composite durations in PromQL, config and UI, e.g. 1h30m. [ref] [ref]
* [ENHANCEMENT] DNS SD: Add SRV record target and port meta labels. [ref]
* [ENHANCEMENT] Docker Swarm SD: Support tasks and service without published ports. [ref]
* [ENHANCEMENT] PromQL: Reduce the amount of data queried by remote read when a subquery has an offset. [ref]
* [ENHANCEMENT] Promtool: Add `--time` option to query instant command. [ref]
* [ENHANCEMENT] UI: Respect the `--web.page-title` parameter in the React UI. [ref]
* [ENHANCEMENT] UI: Add duration, labels, annotations to alerts page in the React UI. [ref]
* [ENHANCEMENT] UI: Add duration on the React UI rules page, hide annotation and labels if empty. [ref]
* [BUGFIX] API: Deduplicate series in /api/v1/series. [ref]
* [BUGFIX] PromQL: Drop metric name in bool comparison between two instant vectors. [ref]
* [BUGFIX] PromQL: Exit with an error when time parameters can't be parsed. [ref]
* [BUGFIX] Remote read: Re-add accidentally removed tracing for remote-read requests. [ref]
* [BUGFIX] Rules: Detect extra fields in rule files. [ref]
* [BUGFIX] Rules: Disallow overwriting the metric name in the `labels` section of recording rules. [ref]
* [BUGFIX] Rules: Keep evaluation timestamp across reloads. [ref]
* [BUGFIX] Scrape: Do not stop scrapes in progress during reload. [ref]
* [BUGFIX] TSDB: Fix `chunks.HeadReadWriter: maxt of the files are not set` error. [ref]
* [BUGFIX] TSDB: Delete blocks atomically to prevent corruption when there is a panic/crash during deletion. [ref]
* [BUGFIX] Triton SD: Fix a panic when triton_sd_config is nil. [ref]
* [BUGFIX] UI: Fix react UI bug with series going on and off. [ref]
* [BUGFIX] UI: Fix styling bug for target labels with special names in React UI. [ref]
* [BUGFIX] Web: Stop CMUX and GRPC servers even with stale connections, preventing the server to stop on SIGTERM. [ref]

## 2.20.1 / 2020-08-05

* [BUGFIX] SD: Reduce the Consul watch timeout to 2m and adjust the request timeout accordingly. [ref]

## 2.20.0 / 2020-07-22

This release changes WAL compression from opt-in to default. WAL compression will prevent a downgrade to v2.10 or earlier without deleting the WAL. Disable WAL compression explicitly by setting the command line flag `--no-storage.tsdb.wal-compression` if you require downgrading to v2.10 or earlier.

* [CHANGE] promtool: Changed rule numbering from 0-based to 1-based when reporting rule errors. [ref]
* [CHANGE] Remote read: Added `prometheus_remote_storage_read_queries_total` counter and `prometheus_remote_storage_read_request_duration_seconds` histogram, removed `prometheus_remote_storage_remote_read_queries_total` counter.
* [CHANGE] Remote write: Added buckets for longer durations to `prometheus_remote_storage_sent_batch_duration_seconds` histogram.
* [CHANGE] TSDB: WAL compression is enabled by default. [ref]
* [FEATURE] PromQL: Added `group()` aggregator. [ref]
* [FEATURE] SD: Added Docker Swarm SD. [ref]
* [FEATURE] SD: Added DigitalOcean SD. [ref]
* [FEATURE] SD: Added Openstack config option to query alternative endpoints. [ref]
* [ENHANCEMENT] Configuration: Exit early on invalid config file and signal it with exit code 2. [ref]
* [ENHANCEMENT] PromQL: `without` is now a valid metric identifier. [ref]
* [ENHANCEMENT] PromQL: Optimized regex label matching for literals within the pattern or as prefix/suffix. [ref] [ref]
* [ENHANCEMENT] promtool: Added time range parameters for labels API in promtool. [ref]
* [ENHANCEMENT] Remote write: Include samples waiting in channel in pending samples metric. Log number of dropped samples on hard shutdown. [ref]
* [ENHANCEMENT] Scrape: Ingest synthetic scrape report metrics atomically with the corresponding scraped metrics. [ref]
* [ENHANCEMENT] SD: Reduce timeouts for Openstack SD. [ref]
* [ENHANCEMENT] SD: Use 10m timeout for Consul watches. [ref]
* [ENHANCEMENT] SD: Added AMI meta label for EC2 SD. [ref]
* [ENHANCEMENT] TSDB: Increment WAL corruption metric also on WAL corruption during checkpointing. [ref]
* [ENHANCEMENT] TSDB: Improved query performance for high-cardinality labels. [ref]
* [ENHANCEMENT] UI: Display dates as well as timestamps in status page. [ref]
* [ENHANCEMENT] UI: Improved scrolling when following hash-fragment links. [ref]
* [ENHANCEMENT] UI: React UI renders numbers in alerts in a more human-readable way. [ref]
* [BUGFIX] API: Fixed error status code in the query API. [ref]
* [BUGFIX] PromQL: Fixed `avg` and `avg_over_time` for NaN, Inf, and float64 overflows. [ref]
* [BUGFIX] PromQL: Fixed off-by-one error in `histogram_quantile`. [ref]
* [BUGFIX] promtool: Support extended durations in rules unit tests. [ref]
* [BUGFIX] Scrape: Fix undercounting for `scrape_samples_post_metric_relabeling` in case of errors. [ref]
* [BUGFIX] TSDB: Don't panic on WAL corruptions. [ref]
* [BUGFIX] TSDB: Avoid leaving behind empty files in `chunks_head`, causing startup failures. [ref]
* [BUGFIX] TSDB: Fixed race between compact (gc, populate) and head append causing unknown symbol error. [ref]
* [BUGFIX] TSDB: Fixed unknown symbol error during head compaction. [ref]
* [BUGFIX] TSDB: Fixed panic during TSDB metric registration. [ref]
* [BUGFIX] TSDB: Fixed `--limit` command line flag in `tsdb` tool. [ref]

## 2.19.3 / 2020-07-24

* [BUGFIX] TSDB: Don't panic on WAL corruptions. [ref]
* [BUGFIX] TSDB: Avoid leaving behind empty files in chunks_head, causing startup failures. [ref]

## 2.19.2 / 2020-06-26

* [BUGFIX] Remote Write: Fix panic when reloading config with modified queue parameters. [ref]

## 2.19.1 / 2020-06-18

* [BUGFIX] TSDB: Fix m-map file truncation leading to unsequential files. [ref]

## 2.19.0 / 2020-06-09

* [FEATURE] TSDB: Memory-map full chunks of Head (in-memory) block from disk. This reduces memory footprint and makes restarts faster. [ref]
* [ENHANCEMENT] Discovery: Added discovery support for Triton global zones. [ref]
* [ENHANCEMENT] Increased alert resend delay to be more tolerant towards failures. [ref]
* [ENHANCEMENT] Remote Read: Added `prometheus_remote_storage_remote_read_queries_total` counter to count total number of remote read queries. [ref]
* [ENHANCEMEMT] Added time range parameters for label names and label values API. [ref]
* [ENHANCEMENT] TSDB: Reduced contention in isolation for high load. [ref]
* [BUGFIX] PromQL: Eliminated collision while checking for duplicate labels. [ref]
* [BUGFIX] React UI: Don't null out data when clicking on the current tab. [ref]
* [BUGFIX] PromQL: Correctly track number of samples for a query. [ref]
* [BUGFIX] PromQL: Return NaN when histogram buckets have 0 observations. [ref]

## 2.18.2 / 2020-06-09

* [BUGFIX] TSDB: Fix incorrect query results when using Prometheus with remote reads configured [ref]

## 2.18.1 / 2020-05-07

* [BUGFIX] TSDB: Fixed snapshot API. [ref]

## 2.18.0 / 2020-05-05

* [CHANGE] Federation: Only use local TSDB for federation (ignore remote read). [ref]
* [CHANGE] Rules: `rule_evaluations_total` and `rule_evaluation_failures_total` have a `rule_group` label now. [ref]
* [FEATURE] Tracing: Added experimental Jaeger support [ref]
* [ENHANCEMENT] TSDB: Significantly reduce WAL size kept around after a block cut. [ref]
* [ENHANCEMENT] Discovery: Add `architecture` meta label for EC2. [ref]
* [BUGFIX] UI: Fixed wrong MinTime reported by /status. [ref]
* [BUGFIX] React UI: Fixed multiselect legend on OSX. [ref]
* [BUGFIX] Remote Write: Fixed blocked resharding edge case. [ref]
* [BUGFIX] Remote Write: Fixed remote write not updating on relabel configs change. [ref]

## 2.17.2 / 2020-04-20

* [BUGFIX] Federation: Register federation metrics [ref]
* [BUGFIX] PromQL: Fix panic in parser error handling [ref]
* [BUGFIX] Rules: Fix reloads hanging when deleting a rule group that is being evaluated [ref]
* [BUGFIX] TSDB: Fix a memory leak when prometheus starts with an empty TSDB WAL [ref]
* [BUGFIX] TSDB: Make isolation more robust to panics in web handlers [ref] [ref]

## 2.17.1 / 2020-03-26

* [BUGFIX] TSDB: Fix query performance regression that increased memory and CPU usage [ref]

## 2.17.0 / 2020-03-24

This release implements isolation in TSDB. API queries and recording rules are
guaranteed to only see full scrapes and full recording rules. This comes with a
certain overhead in resource usage. Depending on the situation, there might be
some increase in memory usage, CPU usage, or query latency.

* [FEATURE] TSDB: Support isolation [ref]
* [ENHANCEMENT] PromQL: Allow more keywords as metric names [ref]
* [ENHANCEMENT] React UI: Add normalization of localhost URLs in targets page [ref]
* [ENHANCEMENT] Remote read: Read from remote storage concurrently [ref]
* [ENHANCEMENT] Rules: Mark deleted rule series as stale after a reload [ref]
* [ENHANCEMENT] Scrape: Log scrape append failures as debug rather than warn [ref]
* [ENHANCEMENT] TSDB: Improve query performance for queries that partially hit the head [ref]
* [ENHANCEMENT] Consul SD: Expose service health as meta label [ref]
* [ENHANCEMENT] EC2 SD: Expose EC2 instance lifecycle as meta label [ref]
* [ENHANCEMENT] Kubernetes SD: Expose service type as meta label for K8s service role [ref]
* [ENHANCEMENT] Kubernetes SD: Expose label_selector and field_selector [ref]
* [ENHANCEMENT] Openstack SD: Expose hypervisor id as meta label [ref]
* [BUGFIX] PromQL: Do not escape HTML-like chars in query log [ref] [ref]
* [BUGFIX] React UI: Fix data table matrix values [ref]
* [BUGFIX] React UI: Fix new targets page not loading when using non-ASCII characters [ref]
* [BUGFIX] Remote read: Fix duplication of metrics read from remote storage with external labels [ref] [ref]
* [BUGFIX] Remote write: Register WAL watcher and live reader metrics for all remotes, not just the first one [ref]
* [BUGFIX] Scrape: Prevent removal of metric names upon relabeling [ref]
* [BUGFIX] Scrape: Fix 'superfluous response.WriteHeader call' errors when scrape fails under some circonstances [ref]
* [BUGFIX] Scrape: Fix crash when reloads are separated by two scrape intervals [ref]

## 2.16.0 / 2020-02-13

* [FEATURE] React UI: Support local timezone on /graph [ref]
* [FEATURE] PromQL: add absent_over_time query function [ref]
* [FEATURE] Adding optional logging of queries to their own file [ref]
* [ENHANCEMENT] React UI: Add support for rules page and "Xs ago" duration displays [ref]
* [ENHANCEMENT] React UI: alerts page, replace filtering togglers tabs with checkboxes [ref]
* [ENHANCEMENT] TSDB: Export metric for WAL write errors [ref]
* [ENHANCEMENT] TSDB: Improve query performance for queries that only touch the most recent 2h of data. [ref]
* [ENHANCEMENT] PromQL: Refactoring in parser errors to improve error messages [ref]
* [ENHANCEMENT] PromQL: Support trailing commas in grouping opts [ref]
* [ENHANCEMENT] Scrape: Reduce memory usage on reloads by reusing scrape cache [ref]
* [ENHANCEMENT] Scrape: Add metrics to track bytes and entries in the metadata cache [ref]
* [ENHANCEMENT] promtool: Add support for line-column numbers for invalid rules output [ref]
* [ENHANCEMENT] Avoid restarting rule groups when it is unnecessary [ref]
* [BUGFIX] React UI: Send cookies on fetch() on older browsers [ref]
* [BUGFIX] React UI: adopt grafana flot fix for stacked graphs [ref]
* [BUFGIX] React UI: broken graph page browser history so that back button works as expected [ref]
* [BUGFIX] TSDB: ensure compactionsSkipped metric is registered, and log proper error if one is returned from head.Init [ref]
* [BUGFIX] TSDB: return an error on ingesting series with duplicate labels [ref]
* [BUGFIX] PromQL: Fix unary operator precedence [ref]
* [BUGFIX] PromQL: Respect query.timeout even when we reach query.max-concurrency [ref]
* [BUGFIX] PromQL: Fix string and parentheses handling in engine, which affected React UI [ref]
* [BUGFIX] PromQL: Remove output labels returned by absent() if they are produced by multiple identical label matchers [ref]
* [BUGFIX] Scrape: Validate that OpenMetrics input ends with `# EOF` [ref]
* [BUGFIX] Remote read: return the correct error if configs can't be marshal'd to JSON [ref]
* [BUGFIX] Remote write: Make remote client `Store` use passed context, which can affect shutdown timing [ref]
* [BUGFIX] Remote write: Improve sharding calculation in cases where we would always be consistently behind by tracking pendingSamples [ref]
* [BUGFIX] Ensure prometheus_rule_group metrics are deleted when a rule group is removed [ref]

## 2.15.2 / 2020-01-06

* [BUGFIX] TSDB: Fixed support for TSDB blocks built with Prometheus before 2.1.0. [ref]
* [BUGFIX] TSDB: Fixed block compaction issues on Windows. [ref]

## 2.15.1 / 2019-12-25

* [BUGFIX] TSDB: Fixed race on concurrent queries against same data. [ref]

## 2.15.0 / 2019-12-23

* [CHANGE] Discovery: Removed `prometheus_sd_kubernetes_cache_*` metrics. Additionally `prometheus_sd_kubernetes_workqueue_latency_seconds` and `prometheus_sd_kubernetes_workqueue_work_duration_seconds` metrics now show correct values in seconds. [ref]
* [CHANGE] Remote write: Changed `query` label on `prometheus_remote_storage_*` metrics to `remote_name` and `url`. [ref]
* [FEATURE] API: Added new endpoint for exposing per metric metadata `/metadata`. [ref] [ref]
* [ENHANCEMENT] TSDB: Significantly reduced memory footprint of loaded TSDB blocks. [ref] [ref]
* [ENHANCEMENT] TSDB: Significantly optimized what we buffer during compaction which should result in lower memory footprint during compaction. [ref] [ref] [ref] [ref]
* [ENHANCEMENT] TSDB: Improve replay latency. [ref]
* [ENHANCEMENT] TSDB: WAL size is now used for size based retention calculation. [ref]
* [ENHANCEMENT] Remote read: Added query grouping and range hints to the remote read request [ref]
* [ENHANCEMENT] Remote write: Added `prometheus_remote_storage_sent_bytes_total` counter per queue. [ref]
* [ENHANCEMENT] promql: Improved PromQL parser performance. [ref]
* [ENHANCEMENT] React UI: Implemented missing pages like `/targets` [ref], TSDB status page [ref] [ref] and many other fixes and performance improvements.
* [ENHANCEMENT] promql: Prometheus now accepts spaces between time range and square bracket. e.g `[ 5m]` [ref]
* [BUGFIX] Config: Fixed alertmanager configuration to not miss targets when configurations are similar. [ref]
* [BUGFIX] Remote write: Value of `prometheus_remote_storage_shards_desired` gauge shows raw value of desired shards and it's updated correctly. [ref]
* [BUGFIX] Rules: Prometheus now fails the evaluation of rules and alerts where metric results collide with labels specified in `labels` field. [ref]
* [BUGFIX] API: Targets Metadata API `/targets/metadata` now accepts empty `match_targets` parameter as in the spec. [ref]

## 2.14.0 / 2019-11-11

* [SECURITY/BUGFIX] UI: Ensure warnings from the API are escaped. [ref]
* [FEATURE] API: `/api/v1/status/runtimeinfo` and `/api/v1/status/buildinfo` endpoints added for use by the React UI. [ref]
* [FEATURE] React UI: implement the new experimental React based UI. [ref] and many more
  * Can be found by under `/new`.
  * Not all pages are implemented yet.
* [FEATURE] Status: Cardinality statistics added to the Runtime & Build Information page. [ref]
* [ENHANCEMENT/BUGFIX] Remote write: fix delays in remote write after a compaction. [ref]
* [ENHANCEMENT] UI: Alerts can be filtered by state. [ref]
* [BUGFIX] API: lifecycle endpoints return 403 when not enabled. [ref]
* [BUGFIX] Build: Fix Solaris build. [ref]
* [BUGFIX] Promtool: Remove false duplicate rule warnings when checking rule files with alerts. [ref]
* [BUGFIX] Remote write: restore use of deduplicating logger in remote write. [ref]
* [BUGFIX] Remote write: do not reshard when unable to send samples. [ref]
* [BUGFIX] Service discovery: errors are no longer logged on context cancellation. [ref], [ref]
* [BUGFIX] UI: handle null response from API properly. [ref]

## 2.13.1 / 2019-10-16

* [BUGFIX] Fix panic in ARM builds of Prometheus. [ref]
* [BUGFIX] promql: fix potential panic in the query logger. [ref]
* [BUGFIX] Multiple errors of http: superfluous response.WriteHeader call in the logs. [ref]

## 2.13.0 / 2019-10-04

* [SECURITY/BUGFIX] UI: Fix a Stored DOM XSS vulnerability with query history [CVE-2019-10215](http://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2019-10215). [ref]
* [CHANGE] Metrics: renamed prometheus_sd_configs_failed_total to prometheus_sd_failed_configs and changed to Gauge [ref]
* [ENHANCEMENT] Include the tsdb tool in builds. [ref]
* [ENHANCEMENT] Service discovery: add new node address types for kubernetes. [ref]
* [ENHANCEMENT] UI: show warnings if query have returned some warnings. [ref]
* [ENHANCEMENT] Remote write: reduce memory usage of the series cache. [ref]
* [ENHANCEMENT] Remote read: use remote read streaming to reduce memory usage. [ref]
* [ENHANCEMENT] Metrics: added metrics for remote write max/min/desired shards to queue manager. [ref]
* [ENHANCEMENT] Promtool: show the warnings during label query. [ref]
* [ENHANCEMENT] Promtool: improve error messages when parsing bad rules. [ref]
* [ENHANCEMENT] Promtool: more promlint rules. [ref]
* [BUGFIX] Promtool: fix recording inconsistency due to duplicate labels. [ref]
* [BUGFIX] UI: fixes service-discovery view when accessed from unhealthy targets. [ref]
* [BUGFIX] Metrics format: OpenMetrics parser crashes on short input. [ref]
* [BUGFIX] UI: avoid truncated Y-axis values. [ref]

## 2.12.0 / 2019-08-17

* [FEATURE] Track currently active PromQL queries in a log file. [ref]
* [FEATURE] Enable and provide binaries for `mips64` / `mips64le` architectures. [ref]
* [ENHANCEMENT] Improve responsiveness of targets web UI and API endpoint. [ref]
* [ENHANCEMENT] Improve remote write desired shards calculation. [ref]
* [ENHANCEMENT] Flush TSDB pages more precisely. tsdb#660
* [ENHANCEMENT] Add `prometheus_tsdb_retention_limit_bytes` metric. tsdb#667
* [ENHANCEMENT] Add logging during TSDB WAL replay on startup. tsdb#662
* [ENHANCEMENT] Improve TSDB memory usage. tsdb#653, tsdb#643, tsdb#654, tsdb#642, tsdb#627
* [BUGFIX] Check for duplicate label names in remote read. [ref]
* [BUGFIX] Mark deleted rules' series as stale on next evaluation. [ref]
* [BUGFIX] Fix JavaScript error when showing warning about out-of-sync server time. [ref]
* [BUGFIX] Fix `promtool test rules` panic when providing empty `exp_labels`. [ref]
* [BUGFIX] Only check last directory when discovering checkpoint number. [ref]
* [BUGFIX] Fix error propagation in WAL watcher helper functions. [ref]
* [BUGFIX] Correctly handle empty labels from alert templates. [ref]

## 2.11.2 / 2019-08-14

* [BUGFIX/SECURITY] Fix a Stored DOM XSS vulnerability with query history. [ref]

## 2.11.1 / 2019-07-10

* [BUGFIX] Fix potential panic when prometheus is watching multiple zookeeper paths. [ref]

## 2.11.0 / 2019-07-09

* [CHANGE] Remove `max_retries` from queue_config (it has been unused since rewriting remote-write to utilize the write-ahead-log). [ref]
* [CHANGE] The meta file `BlockStats` no longer holds size information. This is now dynamically calculated and kept in memory. It also includes the meta file size which was not included before. tsdb#637
* [CHANGE] Renamed metric from `prometheus_tsdb_wal_reader_corruption_errors` to `prometheus_tsdb_wal_reader_corruption_errors_total`. tsdb#622
* [FEATURE] Add option to use Alertmanager API v2. [ref]
* [FEATURE] Added `humanizePercentage` function for templates. [ref]
* [FEATURE] Include InitContainers in Kubernetes Service Discovery. [ref]
* [FEATURE] Provide option to compress WAL records using Snappy. [[ref]]([ref])
* [ENHANCEMENT] Create new clean segment when starting the WAL. tsdb#608
* [ENHANCEMENT] Reduce allocations in PromQL aggregations. [ref]
* [ENHANCEMENT] Add storage warnings to LabelValues and LabelNames API results. [ref]
* [ENHANCEMENT] Add `prometheus_http_requests_total` metric. [ref]
* [ENHANCEMENT] Enable openbsd/arm build. [ref]
* [ENHANCEMENT] Remote-write allocation improvements. [ref]
* [ENHANCEMENT] Query performance improvement: Efficient iteration and search in HashForLabels and HashWithoutLabels. [ref]
* [ENHANCEMENT] Allow injection of arbitrary headers in promtool. [ref]
* [ENHANCEMENT] Allow passing `external_labels` in alert unit tests groups. [ref]
* [ENHANCEMENT] Allows globs for rules when unit testing. [ref]
* [ENHANCEMENT] Improved postings intersection matching. tsdb#616
* [ENHANCEMENT] Reduced disk usage for WAL for small setups. tsdb#605
* [ENHANCEMENT] Optimize queries using regexp for set lookups. tsdb#602
* [BUGFIX] resolve race condition in maxGauge. [ref]
* [BUGFIX] Fix ZooKeeper connection leak. [ref]
* [BUGFIX] Improved atomicity of .tmp block replacement during compaction for usual case. tsdb#636
* [BUGFIX] Fix "unknown series references" after clean shutdown. tsdb#623
* [BUGFIX] Re-calculate block size when calling `block.Delete`. tsdb#637
* [BUGFIX] Fix unsafe snapshots with head block. tsdb#641
* [BUGFIX] `prometheus_tsdb_compactions_failed_total` is now incremented on any compaction failure. tsdb#613

## 2.10.0 / 2019-05-25

* [CHANGE/BUGFIX] API: Encode alert values as string to correctly represent Inf/NaN. [ref]
* [FEATURE] Template expansion: Make external labels available as `$externalLabels` in alert and console template expansion. [ref]
* [FEATURE] TSDB: Add `prometheus_tsdb_wal_segment_current` metric for the WAL segment index that TSDB is currently writing to. tsdb#601
* [FEATURE] Scrape: Add `scrape_series_added` per-scrape metric. [ref]
* [ENHANCEMENT] Discovery/kubernetes: Add labels `__meta_kubernetes_endpoint_node_name` and `__meta_kubernetes_endpoint_hostname`. [ref]
* [ENHANCEMENT] Discovery/azure: Add label `__meta_azure_machine_public_ip`. [ref]
* [ENHANCEMENT] TSDB: Simplify mergedPostings.Seek, resulting in better performance if there are many posting lists. tsdb#595
* [ENHANCEMENT] Log filesystem type on startup. [ref]
* [ENHANCEMENT] Cmd/promtool: Use POST requests for Query and QueryRange. client_golang#557
* [ENHANCEMENT] Web: Sort alerts by group name. [ref]
* [ENHANCEMENT] Console templates: Add convenience variables `$rawParams`, `$params`, `$path`. [ref]
* [BUGFIX] TSDB: Don't panic when running out of disk space and recover nicely from the condition. tsdb#582
* [BUGFIX] TSDB: Correctly handle empty labels. tsdb#594
* [BUGFIX] TSDB: Don't crash on an unknown tombstone reference. tsdb#604
* [BUGFIX] Storage/remote: Remove queue-manager specific metrics if queue no longer exists. [ref] [ref] [ref]
* [BUGFIX] PromQL: Correctly display `{__name__="a"}`. [ref]
* [BUGFIX] Discovery/kubernetes: Use `service` rather than `ingress` as the name for the service workqueue. [ref]
* [BUGFIX] Discovery/azure: Don't panic on a VM with a public IP. [ref]
* [BUGFIX] Discovery/triton: Always read HTTP body to completion. [ref]
* [BUGFIX] Web: Fixed Content-Type for js and css instead of using `/etc/mime.types`. [ref]

## 2.9.2 / 2019-04-24

* [BUGFIX] Make sure subquery range is taken into account for selection [ref]
* [BUGFIX] Exhaust every request body before closing it [ref]
* [BUGFIX] Cmd/promtool: return errors from rule evaluations [ref]
* [BUGFIX] Remote Storage: string interner should not panic in release [ref]
* [BUGFIX] Fix memory allocation regression in mergedPostings.Seek tsdb#586

## 2.9.1 / 2019-04-16

* [BUGFIX] Discovery/kubernetes: fix missing label sanitization [ref]
* [BUGFIX] Remote_write: Prevent reshard concurrent with calling stop [ref]

## 2.9.0 / 2019-04-15

This releases uses Go 1.12, which includes a change in how memory is released
to Linux. This will cause RSS to be reported as higher, however this is harmless
and the memory is available to the kernel when it needs it.

* [CHANGE/ENHANCEMENT] Update Consul to support catalog.ServiceMultipleTags. [ref]
* [FEATURE] Add honor_timestamps scrape option. [ref]
* [ENHANCEMENT] Discovery/kubernetes: add present labels for labels/annotations. [ref]
* [ENHANCEMENT] OpenStack SD: Add ProjectID and UserID meta labels. [ref]
* [ENHANCEMENT] Add GODEBUG and retention to the runtime page. [ref] [ref]
* [ENHANCEMENT] Add support for POSTing to /series endpoint. [ref]
* [ENHANCEMENT] Support PUT methods for Lifecycle and Admin APIs. [ref]
* [ENHANCEMENT] Scrape: Add global jitter for HA server. [ref]
* [ENHANCEMENT] Check for cancellation on every step of a range evaluation. [ref]
* [ENHANCEMENT] String interning for labels & values in the remote_write path. [ref]
* [ENHANCEMENT] Don't lose the scrape cache on a failed scrape. [ref]
* [ENHANCEMENT] Reload cert files from disk automatically. common#173
* [ENHANCEMENT] Use fixed length millisecond timestamp format for logs. common#172
* [ENHANCEMENT] Performance improvements for postings. tsdb#509 tsdb#572
* [BUGFIX] Remote Write: fix checkpoint reading. [ref]
* [BUGFIX] Check if label value is valid when unmarshaling external labels from YAML. [ref]
* [BUGFIX] Promparse: sort all labels when parsing. [ref]
* [BUGFIX] Reload rules: copy state on both name and labels. [ref]
* [BUGFIX] Exponentiation operator to drop metric name in result of operation. [ref]
* [BUGFIX] Config: resolve more file paths. [ref]
* [BUGFIX] Promtool: resolve relative paths in alert test files. [ref]
* [BUGFIX] Set TLSHandshakeTimeout in HTTP transport. common#179
* [BUGFIX] Use fsync to be more resilient to machine crashes. tsdb#573 tsdb#578
* [BUGFIX] Keep series that are still in WAL in checkpoints. tsdb#577
* [BUGFIX] Fix output sample values for scalar-to-vector comparison operations. [ref]

## 2.8.1 / 2019-03-28

* [BUGFIX] Display the job labels in `/targets` which was removed accidentally. [ref]

## 2.8.0 / 2019-03-12

This release uses Write-Ahead Logging (WAL) for the remote_write API. This currently causes a slight increase in memory usage, which will be addressed in future releases.

* [CHANGE] Default time retention is used only when no size based retention is specified. These are flags where time retention is specified by the flag `--storage.tsdb.retention` and size retention by `--storage.tsdb.retention.size`. [ref]
* [CHANGE] `prometheus_tsdb_storage_blocks_bytes_total` is now `prometheus_tsdb_storage_blocks_bytes`. [ref]
* [FEATURE] [EXPERIMENTAL] Time overlapping blocks are now allowed; vertical compaction and vertical query merge. It is an optional feature which is controlled by the `--storage.tsdb.allow-overlapping-blocks` flag, disabled by default. [ref]
* [ENHANCEMENT] Use the WAL for remote_write API. [ref]
* [ENHANCEMENT] Query performance improvements. [ref]
* [ENHANCEMENT] UI enhancements with upgrade to Bootstrap 4. [ref]
* [ENHANCEMENT] Reduce time that Alertmanagers are in flux when reloaded. [ref]
* [ENHANCEMENT] Limit number of metrics displayed on UI to 10000. [ref]
* [ENHANCEMENT] (1) Remember All/Unhealthy choice on target-overview when reloading page. (2) Resize text-input area on Graph page on mouseclick. [ref]
* [ENHANCEMENT] In `histogram_quantile` merge buckets with equivalent le values. [ref].
* [ENHANCEMENT] Show list of offending labels in the error message in many-to-many scenarios. [ref]
* [ENHANCEMENT] Show `Storage Retention` criteria in effect on `/status` page. [ref]
* [BUGFIX] Fix sorting of rule groups. [ref]
* [BUGFIX] Fix support for password_file and bearer_token_file in Kubernetes SD. [ref]
* [BUGFIX] Scrape: catch errors when creating HTTP clients [ref]. Adds new metrics:
  * `prometheus_target_scrape_pools_total`
  * `prometheus_target_scrape_pools_failed_total`
  * `prometheus_target_scrape_pool_reloads_total`
  * `prometheus_target_scrape_pool_reloads_failed_total`
* [BUGFIX] Fix panic when aggregator param is not a literal. [ref]

## 2.7.2 / 2019-03-02

* [BUGFIX] `prometheus_rule_group_last_evaluation_timestamp_seconds` is now a unix timestamp. [ref]

## 2.7.1 / 2019-01-31

This release has a fix for a Stored DOM XSS vulnerability that can be triggered when using the query history functionality. Thanks to Dor Tumarkin from Checkmarx for reporting it.

* [BUGFIX/SECURITY] Fix a Stored DOM XSS vulnerability with query history. [ref]
* [BUGFIX] `prometheus_rule_group_last_duration_seconds` now reports seconds instead of nanoseconds. [ref]
* [BUGFIX] Make sure the targets are consistently sorted in the targets page. [ref]

## 2.7.0 / 2019-01-28

We're rolling back the Dockerfile changes introduced in 2.6.0. If you made changes to your docker deployment in 2.6.0, you will need to roll them back. This release also adds experimental support for disk size based retention. To accommodate that we are deprecating the flag `storage.tsdb.retention` in favour of `storage.tsdb.retention.time`. We print a warning if the flag is in use, but it will function without breaking until Prometheus 3.0.

* [CHANGE] Rollback Dockerfile to version at 2.5.0. Rollback of the breaking change introduced in 2.6.0. [ref]
* [FEATURE] Add subqueries to PromQL. [ref]
* [FEATURE] [EXPERIMENTAL] Add support for disk size based retention. Note that we don't consider the WAL size which could be significant and the time based retention policy also applies. [ref] [ref]
* [FEATURE] Add CORS origin flag. [ref]
* [ENHANCEMENT] Consul SD: Add tagged address to the discovery metadata. [ref]
* [ENHANCEMENT] Kubernetes SD: Add service external IP and external name to the discovery metadata. [ref]
* [ENHANCEMENT] Azure SD: Add support for Managed Identity authentication. [ref]
* [ENHANCEMENT] Azure SD: Add tenant and subscription IDs to the discovery metadata. [ref]
* [ENHANCEMENT] OpenStack SD: Add support for application credentials based authentication. [ref]
* [ENHANCEMENT] Add metric for number of rule groups loaded. [ref]
* [BUGFIX] Avoid duplicate tests for alert unit tests. [ref]
* [BUGFIX] Don't depend on given order when comparing samples in alert unit testing. [ref]
* [BUGFIX] Make sure the retention period doesn't overflow. [ref]
* [BUGFIX] Make sure the blocks don't get very large. [ref]
* [BUGFIX] Don't generate blocks with no samples. [ref]
* [BUGFIX] Reintroduce metric for WAL corruptions. [ref]

## 2.6.1 / 2019-01-15

* [BUGFIX] Azure SD: Fix discovery getting stuck sometimes. [ref]
* [BUGFIX] Marathon SD: Use `Tasks.Ports` when `RequirePorts` is `false`. [ref]
* [BUGFIX] Promtool: Fix "out-of-order sample" errors when testing rules. [ref]

## 2.6.0 / 2018-12-17

* [CHANGE] Remove default flags from the container's entrypoint, run Prometheus from `/etc/prometheus` and symlink the storage directory to `/etc/prometheus/data`. [ref]
* [CHANGE] Promtool: Remove the `update` command. [ref]
* [FEATURE] Add JSON log format via the `--log.format` flag. [ref]
* [FEATURE] API: Add /api/v1/labels endpoint to get all label names. [ref]
* [FEATURE] Web: Allow setting the page's title via the `--web.ui-title` flag. [ref]
* [ENHANCEMENT] Add `prometheus_tsdb_lowest_timestamp_seconds`, `prometheus_tsdb_head_min_time_seconds` and `prometheus_tsdb_head_max_time_seconds` metrics. [ref]
* [ENHANCEMENT] Add `rule_group_last_evaluation_timestamp_seconds` metric. [ref]
* [ENHANCEMENT] Add `prometheus_template_text_expansion_failures_total` and `prometheus_template_text_expansions_total` metrics. [ref]
* [ENHANCEMENT] Set consistent User-Agent header in outgoing requests. [ref]
* [ENHANCEMENT] Azure SD: Error out at load time when authentication parameters are missing. [ref]
* [ENHANCEMENT] EC2 SD: Add the machine's private DNS name to the discovery metadata. [ref]
* [ENHANCEMENT] EC2 SD: Add the operating system's platform to the discovery metadata. [ref]
* [ENHANCEMENT] Kubernetes SD: Add the pod's phase to the discovery metadata. [ref]
* [ENHANCEMENT] Kubernetes SD: Log Kubernetes messages. [ref]
* [ENHANCEMENT] Promtool: Collect CPU and trace profiles. [ref]
* [ENHANCEMENT] Promtool: Support writing output as JSON. [ref]
* [ENHANCEMENT] Remote Read: Return available data if remote read fails partially. [ref]
* [ENHANCEMENT] Remote Write: Improve queue performance. [ref]
* [ENHANCEMENT] Remote Write: Add min_shards parameter to set the minimum number of shards. [ref]
* [ENHANCEMENT] TSDB: Improve WAL reading. [ref]
* [ENHANCEMENT] TSDB: Memory improvements. [ref]
* [ENHANCEMENT] Web: Log stack traces on panic. [ref]
* [ENHANCEMENT] Web UI: Add copy to clipboard button for configuration. [ref]
* [ENHANCEMENT] Web UI: Support console queries at specific times. [ref]
* [ENHANCEMENT] Web UI: group targets by job then instance. [ref] [ref]
* [BUGFIX] Deduplicate handler labels for HTTP metrics. [ref]
* [BUGFIX] Fix leaked queriers causing shutdowns to hang. [ref]
* [BUGFIX] Fix configuration loading panics on nil pointer slice elements. [ref]
* [BUGFIX] API: Correctly skip mismatching targets on /api/v1/targets/metadata. [ref]
* [BUGFIX] API: Better rounding for incoming query timestamps. [ref]
* [BUGFIX] Azure SD: Fix panic. [ref]
* [BUGFIX] Console templates: Fix hover when the metric has a null value. [ref]
* [BUGFIX] Discovery: Remove all targets when the scrape configuration gets empty. [ref]
* [BUGFIX] Marathon SD: Fix leaked connections. [ref]
* [BUGFIX] Marathon SD: Use 'hostPort' member of portMapping to construct target endpoints. [ref]
* [BUGFIX] PromQL: Fix a goroutine leak in the lexer/parser. [ref]
* [BUGFIX] Scrape: Pass through content-type for non-compressed output. [ref]
* [BUGFIX] Scrape: Fix deadlock in the scrape's manager. [ref]
* [BUGFIX] Scrape: Scrape targets at fixed intervals even after Prometheus restarts. [ref]
* [BUGFIX] TSDB: Support restored snapshots including the head properly. [ref]
* [BUGFIX] TSDB: Repair WAL when the last record in a segment is torn. [ref]
* [BUGFIX] TSDB: Fix unclosed file readers on Windows systems. [ref]
* [BUGFIX] Web: Avoid proxy to connect to the local gRPC server. [ref]

## 2.5.0 / 2018-11-06

* [CHANGE] Group targets by scrape config instead of job name. [ref] [ref]
* [CHANGE] Marathon SD: Various changes to adapt to Marathon 1.5+. [ref]
* [CHANGE] Discovery: Split `prometheus_sd_discovered_targets` metric by scrape and notify (Alertmanager SD) as well as by section in the respective configuration. [ref]
* [FEATURE] Add OpenMetrics support for scraping (EXPERIMENTAL). [ref]
* [FEATURE] Add unit testing for rules. [ref]
* [FEATURE] Make maximum number of samples per query configurable via `--query.max-samples` flag. [ref]
* [FEATURE] Make maximum number of concurrent remote reads configurable via `--storage.remote.read-concurrent-limit` flag. [ref]
* [ENHANCEMENT] Support s390x platform for Linux. [ref]
* [ENHANCEMENT] API: Add `prometheus_api_remote_read_queries` metric tracking currently executed or waiting remote read API requests. [ref]
* [ENHANCEMENT] Remote Read: Add `prometheus_remote_storage_remote_read_queries` metric tracking currently in-flight remote read queries. [ref]
* [ENHANCEMENT] Remote Read: Reduced memory usage. [ref]
* [ENHANCEMENT] Discovery: Add `prometheus_sd_discovered_targets`, `prometheus_sd_received_updates_total`, `prometheus_sd_updates_delayed_total`, and `prometheus_sd_updates_total` metrics for discovery subsystem. [ref]
* [ENHANCEMENT] Discovery: Improve performance of previously slow updates of changes of targets. [ref]
* [ENHANCEMENT] Kubernetes SD: Add extended metrics. [ref]
* [ENHANCEMENT] OpenStack SD: Support discovering instances from all projects. [ref]
* [ENHANCEMENT] OpenStack SD: Discover all interfaces. [ref]
* [ENHANCEMENT] OpenStack SD: Support `tls_config` for the used HTTP client. [ref]
* [ENHANCEMENT] Triton SD: Add ability to filter triton_sd targets by pre-defined groups. [ref]
* [ENHANCEMENT] Web UI: Avoid browser spell-checking in expression field. [ref]
* [ENHANCEMENT] Web UI: Add scrape duration and last evaluation time in targets and rules pages. [ref]
* [ENHANCEMENT] Web UI: Improve rule view by wrapping lines. [ref]
* [ENHANCEMENT] Rules: Error out at load time for invalid templates, rather than at evaluation time. [ref]
* [ENHANCEMENT] TSDB: Add metrics for WAL operations. [ref]
* [BUGFIX] Change max/min over_time to handle NaNs properly. [ref]
* [BUGFIX] Check label name for `count_values` PromQL function. [ref]
* [BUGFIX] Ensure that vectors and matrices do not contain identical label-sets. [ref]

## 2.4.3 / 2018-10-04

* [BUGFIX] Fix panic when using custom EC2 API for SD [ref]
* [BUGFIX] Fix panic when Zookeeper SD cannot connect to servers [ref]
* [BUGFIX] Make the skip_head an optional parameter for snapshot API [ref]

## 2.4.2 / 2018-09-21

The last release didn't have bugfix included due to a vendoring error.

* [BUGFIX] Handle WAL corruptions properly [ref]
* [BUGFIX] Handle WAL migrations correctly on Windows [ref]

## 2.4.1 / 2018-09-19

* [ENHANCEMENT] New TSDB metrics [ref] [ref]
* [BUGFIX] Render UI correctly for Windows [ref]

## 2.4.0 / 2018-09-11

This release includes multiple bugfixes and features. Further, the WAL implementation has been re-written so the storage is not forward compatible. Prometheus 2.3 storage will work on 2.4 but not vice-versa.

* [CHANGE] Reduce remote write default retries [ref]
* [CHANGE] Remove /heap endpoint [ref]
* [FEATURE] Persist alert 'for' state across restarts [ref]
* [FEATURE] Add API providing per target metric metadata [ref]
* [FEATURE] Add API providing recording and alerting rules [ref] [ref]
* [ENHANCEMENT] Brand new WAL implementation for TSDB. Forwards incompatible with previous WAL.
* [ENHANCEMENT] Show rule evaluation errors in UI [ref]
* [ENHANCEMENT] Throttle resends of alerts to Alertmanager [ref]
* [ENHANCEMENT] Send EndsAt along with the alert to Alertmanager [ref]
* [ENHANCEMENT] Limit the samples returned by remote read endpoint [ref]
* [ENHANCEMENT] Limit the data read in through remote read [ref]
* [ENHANCEMENT] Coalesce identical SD configurations [ref]
* [ENHANCEMENT] `promtool`: Add new commands for debugging and querying [ref] [ref] [ref] [ref]
* [ENHANCEMENT] Update console examples for node_exporter v0.16.0 [ref]
* [ENHANCEMENT] Optimize PromQL aggregations [ref]
* [ENHANCEMENT] Remote read: Add Offset to hints [ref]
* [ENHANCEMENT] `consul_sd`: Add support for ServiceMeta field [ref]
* [ENHANCEMENT] `ec2_sd`: Maintain order of subnet_id label [ref]
* [ENHANCEMENT] `ec2_sd`: Add support for custom endpoint to support EC2 compliant APIs [ref]
* [ENHANCEMENT] `ec2_sd`: Add instance_owner label [ref]
* [ENHANCEMENT] `azure_sd`: Add support for VMSS discovery and multiple environments [ref] [ref]
* [ENHANCEMENT] `gce_sd`: Add instance_id label [ref]
* [ENHANCEMENT] Forbid rule-abiding robots from indexing [ref]
* [ENHANCEMENT] Log virtual memory limits on startup [ref]
* [BUGFIX] Wait for service discovery to stop before exiting [ref]
* [BUGFIX] Render SD configs properly [ref]
* [BUGFIX] Only add LookbackDelta to vector selectors [ref]
* [BUGFIX] `ec2_sd`: Handle panic-ing nil pointer [ref]
* [BUGFIX] `consul_sd`: Stop leaking connections [ref]
* [BUGFIX] Use templated labels also to identify alerts [ref]
* [BUGFIX] Reduce floating point errors in stddev and related functions [ref]
* [BUGFIX] Log errors while encoding responses [ref]

## 2.3.2 / 2018-07-12

* [BUGFIX] Fix various tsdb bugs [ref]
* [BUGFIX] Reorder startup and shutdown to prevent panics. [ref]
* [BUGFIX] Exit with non-zero code on error [ref]
* [BUGFIX] discovery/kubernetes/ingress: fix scheme discovery [ref]
* [BUGFIX] Fix race in zookeeper sd [ref]
* [BUGFIX] Better timeout handling in promql [ref] [ref]
* [BUGFIX] Propagate errors when selecting series from the tsdb [ref]

## 2.3.1 / 2018-06-19

* [BUGFIX] Avoid infinite loop on duplicate NaN values. [ref]
* [BUGFIX] Fix nil pointer deference when using various API endpoints [ref]
* [BUGFIX] config: set target group source index during unmarshaling [ref]
* [BUGFIX] discovery/file: fix logging [ref]
* [BUGFIX] kubernetes_sd: fix namespace filtering [ref]
* [BUGFIX] web: restore old path prefix behavior [ref]
* [BUGFIX] web: remove security headers added in 2.3.0 [ref]

## 2.3.0 / 2018-06-05

* [CHANGE] `marathon_sd`: use `auth_token` and `auth_token_file` for token-based authentication instead of `bearer_token` and `bearer_token_file` respectively.
* [CHANGE] Metric names for HTTP server metrics changed
* [FEATURE] Add query commands to promtool
* [FEATURE] Add security headers to HTTP server responses
* [FEATURE] Pass query hints via remote read API
* [FEATURE] Basic auth passwords can now be configured via file across all configuration
* [ENHANCEMENT] Optimize PromQL and API serialization for memory usage and allocations
* [ENHANCEMENT] Limit number of dropped targets in web UI
* [ENHANCEMENT] Consul and EC2 service discovery allow using server-side filtering for performance improvement
* [ENHANCEMENT] Add advanced filtering configuration to EC2 service discovery
* [ENHANCEMENT] `marathon_sd`: adds support for basic and bearer authentication, plus all other common HTTP client options (TLS config, proxy URL, etc.)
* [ENHANCEMENT] Provide machine type metadata and labels in GCE service discovery
* [ENHANCEMENT] Add pod controller kind and name to Kubernetes service discovery data
* [ENHANCEMENT] Move TSDB to flock-based log file that works with Docker containers
* [BUGFIX] Properly propagate storage errors in PromQL
* [BUGFIX] Fix path prefix for web pages
* [BUGFIX] Fix goroutine leak in Consul service discovery
* [BUGFIX] Fix races in scrape manager
* [BUGFIX] Fix OOM for very large k in PromQL topk() queries
* [BUGFIX] Make remote write more resilient to unavailable receivers
* [BUGFIX] Make remote write shutdown cleanly
* [BUGFIX] Don't leak files on errors in TSDB's tombstone cleanup
* [BUGFIX] Unary minus expressions now removes the metric name from results
* [BUGFIX] Fix bug that lead to wrong amount of samples considered for time range expressions

## 2.2.1 / 2018-03-13

* [BUGFIX] Fix data loss in TSDB on compaction
* [BUGFIX] Correctly stop timer in remote-write path
* [BUGFIX] Fix deadlock triggered by loading targets page
* [BUGFIX] Fix incorrect buffering of samples on range selection queries
* [BUGFIX] Handle large index files on windows properly

## 2.2.0 / 2018-03-08

* [CHANGE] Rename file SD mtime metric.
* [CHANGE] Send target update on empty pod IP in Kubernetes SD.
* [FEATURE] Add API endpoint for flags.
* [FEATURE] Add API endpoint for dropped targets.
* [FEATURE] Display annotations on alerts page.
* [FEATURE] Add option to skip head data when taking snapshots.
* [ENHANCEMENT] Federation performance improvement.
* [ENHANCEMENT] Read bearer token file on every scrape.
* [ENHANCEMENT] Improve typeahead on `/graph` page.
* [ENHANCEMENT] Change rule file formatting.
* [ENHANCEMENT] Set consul server default to `localhost:8500`.
* [ENHANCEMENT] Add dropped Alertmanagers to API info endpoint.
* [ENHANCEMENT] Add OS type meta label to Azure SD.
* [ENHANCEMENT] Validate required fields in SD configuration.
* [BUGFIX] Prevent stack overflow on deep recursion in TSDB.
* [BUGFIX] Correctly read offsets in index files that are greater than 4GB.
* [BUGFIX] Fix scraping behavior for empty labels.
* [BUGFIX] Drop metric name for bool modifier.
* [BUGFIX] Fix races in discovery.
* [BUGFIX] Fix Kubernetes endpoints SD for empty subsets.
* [BUGFIX] Throttle updates from SD providers, which caused increased CPU usage and allocations.
* [BUGFIX] Fix TSDB block reload issue.
* [BUGFIX] Fix PromQL printing of empty `without()`.
* [BUGFIX] Don't reset FiredAt for inactive alerts.
* [BUGFIX] Fix erroneous file version changes and repair existing data.

## 2.1.0 / 2018-01-19

* [FEATURE] New Service Discovery UI showing labels before and after relabelling.
* [FEATURE] New Admin APIs added to v1 to delete, snapshot and remove tombstones.
* [ENHANCEMENT] The graph UI autocomplete now includes your previous queries.
* [ENHANCEMENT] Federation is now much faster for large numbers of series.
* [ENHANCEMENT] Added new metrics to measure rule timings.
* [ENHANCEMENT] Rule evaluation times added to the rules UI.
* [ENHANCEMENT] Added metrics to measure modified time of file SD files.
* [ENHANCEMENT] Kubernetes SD now includes POD UID in discovery metadata.
* [ENHANCEMENT] The Query APIs now return optional stats on query execution times.
* [ENHANCEMENT] The index now no longer has the 4GiB size limit and is also smaller.
* [BUGFIX] Remote read `read_recent` option is now false by default.
* [BUGFIX] Pass the right configuration to each Alertmanager (AM) when using multiple AM configs.
* [BUGFIX] Fix not-matchers not selecting series with labels unset.
* [BUGFIX] tsdb: Fix occasional panic in head block.
* [BUGFIX] tsdb: Close files before deletion to fix retention issues on Windows and NFS.
* [BUGFIX] tsdb: Cleanup and do not retry failing compactions.
* [BUGFIX] tsdb: Close WAL while shutting down.

## 2.0.0 / 2017-11-08

This release includes a completely rewritten storage, huge performance
improvements, but also many backwards incompatible changes. For more
information, read the announcement blog post and migration guide.

<https://prometheus.io/blog/2017/11/08/announcing-prometheus-2-0/>
<https://prometheus.io/docs/prometheus/2.0/migration/>

* [CHANGE] Completely rewritten storage layer, with WAL. This is not backwards compatible with 1.x storage, and many flags have changed/disappeared.
* [CHANGE] New staleness behavior. Series now marked stale after target scrapes no longer return them, and soon after targets disappear from service discovery.
* [CHANGE] Rules files use YAML syntax now. Conversion tool added to promtool.
* [CHANGE] Removed `count_scalar`, `drop_common_labels` functions and `keep_common` modifier from PromQL.
* [CHANGE] Rewritten exposition format parser with much higher performance. The Protobuf exposition format is no longer supported.
* [CHANGE] Example console templates updated for new storage and metrics names. Examples other than node exporter and Prometheus removed.
* [CHANGE] Admin and lifecycle APIs now disabled by default, can be re-enabled via flags
* [CHANGE] Flags switched to using Kingpin, all flags are now --flagname rather than -flagname.
* [FEATURE/CHANGE] Remote read can be configured to not read data which is available locally. This is enabled by default.
* [FEATURE] Rules can be grouped now. Rules within a rule group are executed sequentially.
* [FEATURE] Added experimental GRPC apis
* [FEATURE] Add timestamp() function to PromQL.
* [ENHANCEMENT] Remove remote read from the query path if no remote storage is configured.
* [ENHANCEMENT] Bump Consul HTTP client timeout to not match the Consul SD watch timeout.
* [ENHANCEMENT] Go-conntrack added to provide HTTP connection metrics.
* [BUGFIX] Fix connection leak in Consul SD.

## 1.8.2 / 2017-11-04

* [BUGFIX] EC2 service discovery: Do not crash if tags are empty.

## 1.8.1 / 2017-10-19

* [BUGFIX] Correctly handle external labels on remote read endpoint

## 1.8.0 / 2017-10-06

* [CHANGE] Rule links link to the _Console_ tab rather than the _Graph_ tab to
  not trigger expensive range queries by default.
* [FEATURE] Ability to act as a remote read endpoint for other Prometheus
  servers.
* [FEATURE] K8s SD: Support discovery of ingresses.
* [FEATURE] Consul SD: Support for node metadata.
* [FEATURE] Openstack SD: Support discovery of hypervisors.
* [FEATURE] Expose current Prometheus config via `/status/config`.
* [FEATURE] Allow to collapse jobs on `/targets` page.
* [FEATURE] Add `/-/healthy` and `/-/ready` endpoints.
* [FEATURE] Add color scheme support to console templates.
* [ENHANCEMENT] Remote storage connections use HTTP keep-alive.
* [ENHANCEMENT] Improved logging about remote storage.
* [ENHANCEMENT] Relaxed URL validation.
* [ENHANCEMENT] Openstack SD: Handle instances without IP.
* [ENHANCEMENT] Make remote storage queue manager configurable.
* [ENHANCEMENT] Validate metrics returned from remote read.
* [ENHANCEMENT] EC2 SD: Set a default region.
* [ENHANCEMENT] Changed help link to `https://prometheus.io/docs`.
* [BUGFIX] Fix floating-point precision issue in `deriv` function.
* [BUGFIX] Fix pprof endpoints when -web.route-prefix or -web.external-url is
  used.
* [BUGFIX] Fix handling of `null` target groups in file-based SD.
* [BUGFIX] Set the sample timestamp in date-related PromQL functions.
* [BUGFIX] Apply path prefix to redirect from deprecated graph URL.
* [BUGFIX] Fixed tests on MS Windows.
* [BUGFIX] Check for invalid UTF-8 in label values after relabeling.

## 1.7.2 / 2017-09-26

* [BUGFIX] Correctly remove all targets from DNS service discovery if the
  corresponding DNS query succeeds and returns an empty result.
* [BUGFIX] Correctly parse resolution input in expression browser.
* [BUGFIX] Consistently use UTC in the date picker of the expression browser.
* [BUGFIX] Correctly handle multiple ports in Marathon service discovery.
* [BUGFIX] Fix HTML escaping so that HTML templates compile with Go1.9.
* [BUGFIX] Prevent number of remote write shards from going negative.
* [BUGFIX] In the graphs created by the expression browser, render very large
  and small numbers in a readable way.
* [BUGFIX] Fix a rarely occurring iterator issue in varbit encoded chunks.

## 1.7.1 / 2017-06-12

* [BUGFIX] Fix double prefix redirect.

## 1.7.0 / 2017-06-06

* [CHANGE] Compress remote storage requests and responses with unframed/raw snappy.
* [CHANGE] Properly elide secrets in config.
* [FEATURE] Add OpenStack service discovery.
* [FEATURE] Add ability to limit Kubernetes service discovery to certain namespaces.
* [FEATURE] Add metric for discovered number of Alertmanagers.
* [ENHANCEMENT] Print system information (uname) on start up.
* [ENHANCEMENT] Show gaps in graphs on expression browser.
* [ENHANCEMENT] Promtool linter checks counter naming and more reserved labels.
* [BUGFIX] Fix broken Mesos discovery.
* [BUGFIX] Fix redirect when external URL is set.
* [BUGFIX] Fix mutation of active alert elements by notifier.
* [BUGFIX] Fix HTTP error handling for remote write.
* [BUGFIX] Fix builds for Solaris/Illumos.
* [BUGFIX] Fix overflow checking in global config.
* [BUGFIX] Fix log level reporting issue.
* [BUGFIX] Fix ZooKeeper serverset discovery can become out-of-sync.

## 1.6.3 / 2017-05-18

* [BUGFIX] Fix disappearing Alertmanager targets in Alertmanager discovery.
* [BUGFIX] Fix panic with remote_write on ARMv7.
* [BUGFIX] Fix stacked graphs to adapt min/max values.

## 1.6.2 / 2017-05-11

* [BUGFIX] Fix potential memory leak in Kubernetes service discovery

## 1.6.1 / 2017-04-19

* [BUGFIX] Don't panic if storage has no FPs even after initial wait

## 1.6.0 / 2017-04-14

* [CHANGE] Replaced the remote write implementations for various backends by a
  generic write interface with example adapter implementation for various
  backends. Note that both the previous and the current remote write
  implementations are **experimental**.
* [FEATURE] New flag `-storage.local.target-heap-size` to tell Prometheus about
  the desired heap size. This deprecates the flags
  `-storage.local.memory-chunks` and `-storage.local.max-chunks-to-persist`,
  which are kept for backward compatibility.
* [FEATURE] Add `check-metrics` to `promtool` to lint metric names.
* [FEATURE] Add Joyent Triton discovery.
* [FEATURE] `X-Prometheus-Scrape-Timeout-Seconds` header in HTTP scrape
  requests.
* [FEATURE] Remote read interface, including example for InfluxDB. **Experimental.**
* [FEATURE] Enable Consul SD to connect via TLS.
* [FEATURE] Marathon SD supports multiple ports.
* [FEATURE] Marathon SD supports bearer token for authentication.
* [FEATURE] Custom timeout for queries.
* [FEATURE] Expose `buildQueryUrl` in `graph.js`.
* [FEATURE] Add `rickshawGraph` property to the graph object in console
  templates.
* [FEATURE] New metrics exported by Prometheus itself:
  * Summary `prometheus_engine_query_duration_seconds`
  * Counter `prometheus_evaluator_iterations_missed_total`
  * Counter `prometheus_evaluator_iterations_total`
  * Gauge `prometheus_local_storage_open_head_chunks`
  * Gauge `prometheus_local_storage_target_heap_size`
* [ENHANCEMENT] Reduce shut-down time by interrupting an ongoing checkpoint
  before starting the final checkpoint.
* [ENHANCEMENT] Auto-tweak times between checkpoints to limit time spent in
  checkpointing to 50%.
* [ENHANCEMENT] Improved crash recovery deals better with certain index
  corruptions.
* [ENHANCEMENT] Graphing deals better with constant time series.
* [ENHANCEMENT] Retry remote writes on recoverable errors.
* [ENHANCEMENT] Evict unused chunk descriptors during crash recovery to limit
  memory usage.
* [ENHANCEMENT] Smoother disk usage during series maintenance.
* [ENHANCEMENT] Targets on targets page sorted by instance within a job.
* [ENHANCEMENT] Sort labels in federation.
* [ENHANCEMENT] Set `GOGC=40` by default, which results in much better memory
  utilization at the price of slightly higher CPU usage. If `GOGC` is set by
  the user, it is still honored as usual.
* [ENHANCEMENT] Close head chunks after being idle for the duration of the
  configured staleness delta. This helps to persist and evict head chunk of
  stale series more quickly.
* [ENHANCEMENT] Stricter checking of relabel config.
* [ENHANCEMENT] Cache busters for static web content.
* [ENHANCEMENT] Send Prometheus-specific user-agent header during scrapes.
* [ENHANCEMENT] Improved performance of series retention cut-off.
* [ENHANCEMENT] Mitigate impact of non-atomic sample ingestion on
  `histogram_quantile` by enforcing buckets to be monotonic.
* [ENHANCEMENT] Released binaries built with Go 1.8.1.
* [BUGFIX] Send `instance=""` with federation if `instance` not set.
* [BUGFIX] Update to new `client_golang` to get rid of unwanted quantile
  metrics in summaries.
* [BUGFIX] Introduce several additional guards against data corruption.
* [BUGFIX] Mark storage dirty and increment
  `prometheus_local_storage_persist_errors_total` on all relevant errors.
* [BUGFIX] Propagate storage errors as 500 in the HTTP API.
* [BUGFIX] Fix int64 overflow in timestamps in the HTTP API.
* [BUGFIX] Fix deadlock in Zookeeper SD.
* [BUGFIX] Fix fuzzy search problems in the web-UI auto-completion.

## 1.5.3 / 2017-05-11

* [BUGFIX] Fix potential memory leak in Kubernetes service discovery

## 1.5.2 / 2017-02-10

* [BUGFIX] Fix series corruption in a special case of series maintenance where
  the minimum series-file-shrink-ratio kicks in.
* [BUGFIX] Fix two panic conditions both related to processing a series
  scheduled to be quarantined.
* [ENHANCEMENT] Binaries built with Go1.7.5.

## 1.5.1 / 2017-02-07

* [BUGFIX] Don't lose fully persisted memory series during checkpointing.
* [BUGFIX] Fix intermittently failing relabeling.
* [BUGFIX] Make `-storage.local.series-file-shrink-ratio` work.
* [BUGFIX] Remove race condition from TestLoop.

## 1.5.0 / 2017-01-23

* [CHANGE] Use lexicographic order to sort alerts by name.
* [FEATURE] Add Joyent Triton discovery.
* [FEATURE] Add scrape targets and alertmanager targets API.
* [FEATURE] Add various persistence related metrics.
* [FEATURE] Add various query engine related metrics.
* [FEATURE] Add ability to limit scrape samples, and related metrics.
* [FEATURE] Add labeldrop and labelkeep relabelling actions.
* [FEATURE] Display current working directory on status-page.
* [ENHANCEMENT] Strictly use ServiceAccount for in cluster configuration on Kubernetes.
* [ENHANCEMENT] Various performance and memory-management improvements.
* [BUGFIX] Fix basic auth for alertmanagers configured via flag.
* [BUGFIX] Don't panic on decoding corrupt data.
* [BUGFIX] Ignore dotfiles in data directory.
* [BUGFIX] Abort on intermediate federation errors.

## 1.4.1 / 2016-11-28

* [BUGFIX] Fix Consul service discovery

## 1.4.0 / 2016-11-25

* [FEATURE] Allow configuring Alertmanagers via service discovery
* [FEATURE] Display used Alertmanagers on runtime page in the UI
* [FEATURE] Support profiles in AWS EC2 service discovery configuration
* [ENHANCEMENT] Remove duplicated logging of Kubernetes client errors
* [ENHANCEMENT] Add metrics about Kubernetes service discovery
* [BUGFIX] Update alert annotations on re-evaluation
* [BUGFIX] Fix export of group modifier in PromQL queries
* [BUGFIX] Remove potential deadlocks in several service discovery implementations
* [BUGFIX] Use proper float64 modulo in PromQL `%` binary operations
* [BUGFIX] Fix crash bug in Kubernetes service discovery

## 1.3.1 / 2016-11-04

This bug-fix release pulls in the fixes from the 1.2.3 release.

* [BUGFIX] Correctly handle empty Regex entry in relabel config.
* [BUGFIX] MOD (`%`) operator doesn't panic with small floating point numbers.
* [BUGFIX] Updated miekg/dns vendoring to pick up upstream bug fixes.
* [ENHANCEMENT] Improved DNS error reporting.

## 1.2.3 / 2016-11-04

Note that this release is chronologically after 1.3.0.

* [BUGFIX] Correctly handle end time before start time in range queries.
* [BUGFIX] Error on negative `-storage.staleness-delta`
* [BUGFIX] Correctly handle empty Regex entry in relabel config.
* [BUGFIX] MOD (`%`) operator doesn't panic with small floating point numbers.
* [BUGFIX] Updated miekg/dns vendoring to pick up upstream bug fixes.
* [ENHANCEMENT] Improved DNS error reporting.

## 1.3.0 / 2016-11-01

This is a breaking change to the Kubernetes service discovery.

* [CHANGE] Rework Kubernetes SD.
* [FEATURE] Add support for interpolating `target_label`.
* [FEATURE] Add GCE metadata as Prometheus meta labels.
* [ENHANCEMENT] Add EC2 SD metrics.
* [ENHANCEMENT] Add Azure SD metrics.
* [ENHANCEMENT] Add fuzzy search to `/graph` textarea.
* [ENHANCEMENT] Always show instance labels on target page.
* [BUGFIX] Validate query end time is not before start time.
* [BUGFIX] Error on negative `-storage.staleness-delta`

## 1.2.2 / 2016-10-30

* [BUGFIX] Correctly handle on() in alerts.
* [BUGFIX] UI: Deal properly with aborted requests.
* [BUGFIX] UI: Decode URL query parameters properly.
* [BUGFIX] Storage: Deal better with data corruption (non-monotonic timestamps).
* [BUGFIX] Remote storage: Re-add accidentally removed timeout flag.
* [BUGFIX] Updated a number of vendored packages to pick up upstream bug fixes.

## 1.2.1 / 2016-10-10

* [BUGFIX] Count chunk evictions properly so that the server doesn't
  assume it runs out of memory and subsequently throttles ingestion.
* [BUGFIX] Use Go1.7.1 for prebuilt binaries to fix issues on MacOS Sierra.

## 1.2.0 / 2016-10-07

* [FEATURE] Cleaner encoding of query parameters in `/graph` URLs.
* [FEATURE] PromQL: Add `minute()` function.
* [FEATURE] Add GCE service discovery.
* [FEATURE] Allow any valid UTF-8 string as job name.
* [FEATURE] Allow disabling local storage.
* [FEATURE] EC2 service discovery: Expose `ec2_instance_state`.
* [ENHANCEMENT] Various performance improvements in local storage.
* [BUGFIX] Zookeeper service discovery: Remove deleted nodes.
* [BUGFIX] Zookeeper service discovery: Resync state after Zookeeper failure.
* [BUGFIX] Remove JSON from HTTP Accept header.
* [BUGFIX] Fix flag validation of Alertmanager URL.
* [BUGFIX] Fix race condition on shutdown.
* [BUGFIX] Do not fail Consul discovery on Prometheus startup when Consul
  is down.
* [BUGFIX] Handle NaN in `changes()` correctly.
* [CHANGE] **Experimental** remote write path: Remove use of gRPC.
* [CHANGE] **Experimental** remote write path: Configuration via config file
  rather than command line flags.
* [FEATURE] **Experimental** remote write path: Add HTTP basic auth and TLS.
* [FEATURE] **Experimental** remote write path: Support for relabelling.

## 1.1.3 / 2016-09-16

* [ENHANCEMENT] Use golang-builder base image for tests in CircleCI.
* [ENHANCEMENT] Added unit tests for federation.
* [BUGFIX] Correctly de-dup metric families in federation output.

## 1.1.2 / 2016-09-08

* [BUGFIX] Allow label names that coincide with keywords.

## 1.1.1 / 2016-09-07

* [BUGFIX] Fix IPv6 escaping in service discovery integrations
* [BUGFIX] Fix default scrape port assignment for IPv6

## 1.1.0 / 2016-09-03

* [FEATURE] Add `quantile` and `quantile_over_time`.
* [FEATURE] Add `stddev_over_time` and `stdvar_over_time`.
* [FEATURE] Add various time and date functions.
* [FEATURE] Added `toUpper` and `toLower` formatting to templates.
* [FEATURE] Allow relabeling of alerts.
* [FEATURE] Allow URLs in targets defined via a JSON file.
* [FEATURE] Add idelta function.
* [FEATURE] 'Remove graph' button on the /graph page.
* [FEATURE] Kubernetes SD: Add node name and host IP to pod discovery.
* [FEATURE] New remote storage write path. EXPERIMENTAL!
* [ENHANCEMENT] Improve time-series index lookups.
* [ENHANCEMENT] Forbid invalid relabel configurations.
* [ENHANCEMENT] Improved various tests.
* [ENHANCEMENT] Add crash recovery metric 'started_dirty'.
* [ENHANCEMENT] Fix (and simplify) populating series iterators.
* [ENHANCEMENT] Add job link on target page.
* [ENHANCEMENT] Message on empty Alerts page.
* [ENHANCEMENT] Various internal code refactorings and clean-ups.
* [ENHANCEMENT] Various improvements in the build system.
* [BUGFIX] Catch errors when unmarshaling delta/doubleDelta encoded chunks.
* [BUGFIX] Fix data race in lexer and lexer test.
* [BUGFIX] Trim stray whitespace from bearer token file.
* [BUGFIX] Avoid divide-by-zero panic on query_range?step=0.
* [BUGFIX] Detect invalid rule files at startup.
* [BUGFIX] Fix counter reset treatment in PromQL.
* [BUGFIX] Fix rule HTML escaping issues.
* [BUGFIX] Remove internal labels from alerts sent to AM.

## 1.0.2 / 2016-08-24

* [BUGFIX] Clean up old targets after config reload.

## 1.0.1 / 2016-07-21

* [BUGFIX] Exit with error on non-flag command-line arguments.
* [BUGFIX] Update example console templates to new HTTP API.
* [BUGFIX] Re-add logging flags.

## 1.0.0 / 2016-07-18

* [CHANGE] Remove deprecated query language keywords
* [CHANGE] Change Kubernetes SD to require specifying Kubernetes role
* [CHANGE] Use service address in Consul SD if available
* [CHANGE] Standardize all Prometheus internal metrics to second units
* [CHANGE] Remove unversioned legacy HTTP API
* [CHANGE] Remove legacy ingestion of JSON metric format
* [CHANGE] Remove deprecated `target_groups` configuration
* [FEATURE] Add binary power operation to PromQL
* [FEATURE] Add `count_values` aggregator
* [FEATURE] Add `-web.route-prefix` flag
* [FEATURE] Allow `on()`, `by()`, `without()` in PromQL with empty label sets
* [ENHANCEMENT] Make `topk/bottomk` query functions aggregators
* [BUGFIX] Fix annotations in alert rule printing
* [BUGFIX] Expand alert templating at evaluation time
* [BUGFIX] Fix edge case handling in crash recovery
* [BUGFIX] Hide testing package flags from help output

## 0.20.0 / 2016-06-15

This release contains multiple breaking changes to the configuration schema.

* [FEATURE] Allow configuring multiple Alertmanagers
* [FEATURE] Add server name to TLS configuration
* [FEATURE] Add labels for all node addresses and discover node port if available in Kubernetes SD
* [ENHANCEMENT] More meaningful configuration errors
* [ENHANCEMENT] Round scraping timestamps to milliseconds in web UI
* [ENHANCEMENT] Make number of storage fingerprint locks configurable
* [BUGFIX] Fix date parsing in console template graphs
* [BUGFIX] Fix static console files in Docker images
* [BUGFIX] Fix console JS XHR requests for IE11
* [BUGFIX] Add missing path prefix in new status page
* [CHANGE] Rename `target_groups` to `static_configs` in config files
* [CHANGE] Rename `names` to `files` in file SD configuration
* [CHANGE] Remove kubelet port config option in Kubernetes SD configuration

## 0.19.3 / 2016-06-14

* [BUGFIX] Handle Marathon apps with zero ports
* [BUGFIX] Fix startup panic in retrieval layer

## 0.19.2 / 2016-05-29

* [BUGFIX] Correctly handle `GROUP_LEFT` and `GROUP_RIGHT` without labels in
  string representation of expressions and in rules.
* [BUGFIX] Use `-web.external-url` for new status endpoints.

## 0.19.1 / 2016-05-25

* [BUGFIX] Handle service discovery panic affecting Kubernetes SD
* [BUGFIX] Fix web UI display issue in some browsers

## 0.19.0 / 2016-05-24

This version contains a breaking change to the query language. Please read
the documentation on the grouping behavior of vector matching:

<https://prometheus.io/docs/querying/operators/#vector-matching>

* [FEATURE] Add experimental Microsoft Azure service discovery
* [FEATURE] Add `ignoring` modifier for binary operations
* [FEATURE] Add pod discovery to Kubernetes service discovery
* [CHANGE] Vector matching takes grouping labels from one-side
* [ENHANCEMENT] Support time range on /api/v1/series endpoint
* [ENHANCEMENT] Partition status page into individual pages
* [BUGFIX] Fix issue of hanging target scrapes

## 0.18.0 / 2016-04-18

* [BUGFIX] Fix operator precedence in PromQL
* [BUGFIX] Never drop still open head chunk
* [BUGFIX] Fix missing 'keep_common' when printing AST node
* [CHANGE/BUGFIX] Target identity considers path and parameters additionally to host and port
* [CHANGE] Rename metric `prometheus_local_storage_invalid_preload_requests_total` to `prometheus_local_storage_non_existent_series_matches_total`
* [CHANGE] Support for old alerting rule syntax dropped
* [FEATURE] Deduplicate targets within the same scrape job
* [FEATURE] Add varbit chunk encoding (higher compression, more CPU usage – disabled by default)
* [FEATURE] Add `holt_winters` query function
* [FEATURE] Add relative complement `unless` operator to PromQL
* [ENHANCEMENT] Quarantine series file if data corruption is encountered (instead of crashing)
* [ENHANCEMENT] Validate Alertmanager URL
* [ENHANCEMENT] Use UTC for build timestamp
* [ENHANCEMENT] Improve index query performance (especially for active time series)
* [ENHANCEMENT] Instrument configuration reload duration
* [ENHANCEMENT] Instrument retrieval layer
* [ENHANCEMENT] Add Go version to `prometheus_build_info` metric

## 0.17.0 / 2016-03-02

This version no longer works with Alertmanager 0.0.4 and earlier!
The alerting rule syntax has changed as well but the old syntax is supported
up until version 0.18.

All regular expressions in PromQL are anchored now, matching the behavior of
regular expressions in config files.

* [CHANGE] Integrate with Alertmanager 0.1.0 and higher
* [CHANGE] Degraded storage mode renamed to rushed mode
* [CHANGE] New alerting rule syntax
* [CHANGE] Add label validation on ingestion
* [CHANGE] Regular expression matchers in PromQL are anchored
* [FEATURE] Add `without` aggregation modifier
* [FEATURE] Send alert resolved notifications to Alertmanager
* [FEATURE] Allow millisecond precision in configuration file
* [FEATURE] Support AirBnB's Smartstack Nerve for service discovery
* [ENHANCEMENT] Storage switches less often between regular and rushed mode.
* [ENHANCEMENT] Storage switches into rushed mode if there are too many memory chunks.
* [ENHANCEMENT] Added more storage instrumentation
* [ENHANCEMENT] Improved instrumentation of notification handler
* [BUGFIX] Do not count head chunks as chunks waiting for persistence
* [BUGFIX] Handle OPTIONS HTTP requests to the API correctly
* [BUGFIX] Parsing of ranges in PromQL fixed
* [BUGFIX] Correctly validate URL flag parameters
* [BUGFIX] Log argument parse errors
* [BUGFIX] Properly handle creation of target with bad TLS config
* [BUGFIX] Fix of checkpoint timing issue

## 0.16.2 / 2016-01-18

* [FEATURE] Multiple authentication options for EC2 discovery added
* [FEATURE] Several meta labels for EC2 discovery added
* [FEATURE] Allow full URLs in static target groups (used e.g. by the `blackbox_exporter`)
* [FEATURE] Add Graphite remote-storage integration
* [FEATURE] Create separate Kubernetes targets for services and their endpoints
* [FEATURE] Add `clamp_{min,max}` functions to PromQL
* [FEATURE] Omitted time parameter in API query defaults to now
* [ENHANCEMENT] Less frequent time series file truncation
* [ENHANCEMENT] Instrument number of  manually deleted time series
* [ENHANCEMENT] Ignore lost+found directory during storage version detection
* [CHANGE] Kubernetes `masters` renamed to `api_servers`
* [CHANGE] "Healthy" and "unhealthy" targets are now called "up" and "down" in the web UI
* [CHANGE] Remove undocumented 2nd argument of the `delta` function.
  (This is a BREAKING CHANGE for users of the undocumented 2nd argument.)
* [BUGFIX] Return proper HTTP status codes on API errors
* [BUGFIX] Fix Kubernetes authentication configuration
* [BUGFIX] Fix stripped OFFSET from in rule evaluation and display
* [BUGFIX] Do not crash on failing Consul SD initialization
* [BUGFIX] Revert changes to metric auto-completion
* [BUGFIX] Add config overflow validation for TLS configuration
* [BUGFIX] Skip already watched Zookeeper nodes in serverset SD
* [BUGFIX] Don't federate stale samples
* [BUGFIX] Move NaN to end of result for `topk/bottomk/sort/sort_desc/min/max`
* [BUGFIX] Limit extrapolation of `delta/rate/increase`
* [BUGFIX] Fix unhandled error in rule evaluation

Some changes to the Kubernetes service discovery were integration since
it was released as a beta feature.

## 0.16.1 / 2015-10-16

* [FEATURE] Add `irate()` function.
* [ENHANCEMENT] Improved auto-completion in expression browser.
* [CHANGE] Kubernetes SD moves node label to instance label.
* [BUGFIX] Escape regexes in console templates.

## 0.16.0 / 2015-10-09

BREAKING CHANGES:

* Release tarballs now contain the built binaries in a nested directory.
* The `hash_mod` relabeling action now uses MD5 hashes instead of FNV hashes to
  achieve a better distribution.
* The DNS-SD meta label `__meta_dns_srv_name` was renamed to `__meta_dns_name`
  to reflect support for DNS record types other than `SRV`.
* The default full refresh interval for the file-based service discovery has been
  increased from 30 seconds to 5 minutes.
* In relabeling, parts of a source label that weren't matched by
  the specified regular expression are no longer included in the replacement
  output.
* Queries no longer interpolate between two data points. Instead, the resulting
  value will always be the latest value before the evaluation query timestamp.
* Regular expressions supplied via the configuration are now anchored to match
  full strings instead of substrings.
* Global labels are not appended upon storing time series anymore. Instead,
  they are only appended when communicating with external systems
  (Alertmanager, remote storages, federation). They have thus also been renamed
  from `global.labels` to `global.external_labels`.
* The names and units of metrics related to remote storage sample appends have
  been changed.
* The experimental support for writing to InfluxDB has been updated to work
  with InfluxDB 0.9.x. 0.8.x versions of InfluxDB are not supported anymore.
* Escape sequences in double- and single-quoted string literals in rules or query
  expressions are now interpreted like escape sequences in Go string literals
  (<https://golang.org/ref/spec#String_literals>).

Future breaking changes / deprecated features:

* The `delta()` function had an undocumented optional second boolean argument
  to make it behave like `increase()`. This second argument will be removed in
  the future. Migrate any occurrences of `delta(x, 1)` to use `increase(x)`
  instead.
* Support for filter operators between two scalar values (like `2 > 1`) will be
  removed in the future. These will require a `bool` modifier on the operator,
  e.g.  `2 > bool 1`.

All changes:

* [CHANGE] Renamed `global.labels` to `global.external_labels`.
* [CHANGE] Vendoring is now done via govendor instead of godep.
* [CHANGE] Change web UI root page to show the graphing interface instead of
  the server status page.
* [CHANGE] Append global labels only when communicating with external systems
  instead of storing them locally.
* [CHANGE] Change all regexes in the configuration to do full-string matches
  instead of substring matches.
* [CHANGE] Remove interpolation of vector values in queries.
* [CHANGE] For alert `SUMMARY`/`DESCRIPTION` template fields, cast the alert
  value to `float64` to work with common templating functions.
* [CHANGE] In relabeling, don't include unmatched source label parts in the
  replacement.
* [CHANGE] Change default full refresh interval for the file-based service
  discovery from 30 seconds to 5 minutes.
* [CHANGE] Rename the DNS-SD meta label `__meta_dns_srv_name` to
  `__meta_dns_name` to reflect support for other record types than `SRV`.
* [CHANGE] Release tarballs now contain the binaries in a nested directory.
* [CHANGE] Update InfluxDB write support to work with InfluxDB 0.9.x.
* [FEATURE] Support full "Go-style" escape sequences in strings and add raw
  string literals.
* [FEATURE] Add EC2 service discovery support.
* [FEATURE] Allow configuring TLS options in scrape configurations.
* [FEATURE] Add instrumentation around configuration reloads.
* [FEATURE] Add `bool` modifier to comparison operators to enable boolean
  (`0`/`1`) output instead of filtering.
* [FEATURE] In Zookeeper serverset discovery, provide `__meta_serverset_shard`
  label with the serverset shard number.
* [FEATURE] Provide `__meta_consul_service_id` meta label in Consul service
  discovery.
* [FEATURE] Allow scalar expressions in recording rules to enable use cases
  such as building constant metrics.
* [FEATURE] Add `label_replace()` and `vector()` query language functions.
* [FEATURE] In Consul service discovery, fill in the `__meta_consul_dc`
  datacenter label from the Consul agent when it's not set in the Consul SD
  config.
* [FEATURE] Scrape all services upon empty services list in Consul service
  discovery.
* [FEATURE] Add `labelmap` relabeling action to map a set of input labels to a
  set of output labels using regular expressions.
* [FEATURE] Introduce `__tmp` as a relabeling label prefix that is guaranteed
  to not be used by Prometheus internally.
* [FEATURE] Kubernetes-based service discovery.
* [FEATURE] Marathon-based service discovery.
* [FEATURE] Support multiple series names in console graphs JavaScript library.
* [FEATURE] Allow reloading configuration via web handler at `/-/reload`.
* [FEATURE] Updates to promtool to reflect new Prometheus configuration
  features.
* [FEATURE] Add `proxy_url` parameter to scrape configurations to enable use of
  proxy servers.
* [FEATURE] Add console templates for Prometheus itself.
* [FEATURE] Allow relabeling the protocol scheme of targets.
* [FEATURE] Add `predict_linear()` query language function.
* [FEATURE] Support for authentication using bearer tokens, client certs, and
  CA certs.
* [FEATURE] Implement unary expressions for vector types (`-foo`, `+foo`).
* [FEATURE] Add console templates for the SNMP exporter.
* [FEATURE] Make it possible to relabel target scrape query parameters.
* [FEATURE] Add support for `A` and `AAAA` records in DNS service discovery.
* [ENHANCEMENT] Fix several flaky tests.
* [ENHANCEMENT] Switch to common routing package.
* [ENHANCEMENT] Use more resilient metric decoder.
* [ENHANCEMENT] Update vendored dependencies.
* [ENHANCEMENT] Add compression to more HTTP handlers.
* [ENHANCEMENT] Make -web.external-url flag help string more verbose.
* [ENHANCEMENT] Improve metrics around remote storage queues.
* [ENHANCEMENT] Use Go 1.5.1 instead of Go 1.4.2 in builds.
* [ENHANCEMENT] Update the architecture diagram in the `README.md`.
* [ENHANCEMENT] Time out sample appends in retrieval layer if the storage is
  backlogging.
* [ENHANCEMENT] Make `hash_mod` relabeling action use MD5 instead of FNV to
  enable better hash distribution.
* [ENHANCEMENT] Better tracking of targets between same service discovery
  mechanisms in one scrape configuration.
* [ENHANCEMENT] Handle parser and query evaluation runtime panics more
  gracefully.
* [ENHANCEMENT] Add IDs to H2 tags on status page to allow anchored linking.
* [BUGFIX] Fix watching multiple paths with Zookeeper serverset discovery.
* [BUGFIX] Fix high CPU usage on configuration reload.
* [BUGFIX] Fix disappearing `__params` on configuration reload.
* [BUGFIX] Make `labelmap` action available through configuration.
* [BUGFIX] Fix direct access of protobuf fields.
* [BUGFIX] Fix panic on Consul request error.
* [BUGFIX] Redirect of graph endpoint for prefixed setups.
* [BUGFIX] Fix series file deletion behavior when purging archived series.
* [BUGFIX] Fix error checking and logging around checkpointing.
* [BUGFIX] Fix map initialization in target manager.
* [BUGFIX] Fix draining of file watcher events in file-based service discovery.
* [BUGFIX] Add `POST` handler for `/debug` endpoints to fix CPU profiling.
* [BUGFIX] Fix several flaky tests.
* [BUGFIX] Fix busylooping in case a scrape configuration has no target
  providers defined.
* [BUGFIX] Fix exit behavior of static target provider.
* [BUGFIX] Fix configuration reloading loop upon shutdown.
* [BUGFIX] Add missing check for nil expression in expression parser.
* [BUGFIX] Fix error handling bug in test code.
* [BUGFIX] Fix Consul port meta label.
* [BUGFIX] Fix lexer bug that treated non-Latin Unicode digits as digits.
* [CLEANUP] Remove obsolete federation example from console templates.
* [CLEANUP] Remove duplicated Bootstrap JS inclusion on graph page.
* [CLEANUP] Switch to common log package.
* [CLEANUP] Update build environment scripts and Makefiles to work better with
  native Go build mechanisms and new Go 1.5 experimental vendoring support.
* [CLEANUP] Remove logged notice about 0.14.x configuration file format change.
* [CLEANUP] Move scrape-time metric label modification into SampleAppenders.
* [CLEANUP] Switch from `github.com/client_golang/model` to
  `github.com/common/model` and related type cleanups.
* [CLEANUP] Switch from `github.com/client_golang/extraction` to
  `github.com/common/expfmt` and related type cleanups.
* [CLEANUP] Exit Prometheus when the web server encounters a startup error.
* [CLEANUP] Remove non-functional alert-silencing links on alerting page.
* [CLEANUP] General cleanups to comments and code, derived from `golint`,
  `go vet`, or otherwise.
* [CLEANUP] When entering crash recovery, tell users how to cleanly shut down
  Prometheus.
* [CLEANUP] Remove internal support for multi-statement queries in query engine.
* [CLEANUP] Update AUTHORS.md.
* [CLEANUP] Don't warn/increment metric upon encountering equal timestamps for
  the same series upon append.
* [CLEANUP] Resolve relative paths during configuration loading.

## 0.15.1 / 2015-07-27

* [BUGFIX] Fix vector matching behavior when there is a mix of equality and
  non-equality matchers in a vector selector and one matcher matches no series.
* [ENHANCEMENT] Allow overriding `GOARCH` and `GOOS` in Makefile.INCLUDE.
* [ENHANCEMENT] Update vendored dependencies.

## 0.15.0 / 2015-07-21

BREAKING CHANGES:

* Relative paths for rule files are now evaluated relative to the config file.
* External reachability flags (`-web.*`) consolidated.
* The default storage directory has been changed from `/tmp/metrics`
  to `data` in the local directory.
* The `rule_checker` tool has been replaced by `promtool` with
  different flags and more functionality.
* Empty labels are now removed upon ingestion into the
  storage. Matching empty labels is now equivalent to matching unset
  labels (`mymetric{label=""}` now matches series that don't have
  `label` set at all).
* The special `__meta_consul_tags` label in Consul service discovery
  now starts and ends with tag separators to enable easier regex
  matching.
* The default scrape interval has been changed back from 1 minute to
  10 seconds.

All changes:

* [CHANGE] Change default storage directory to `data` in the current
  working directory.
* [CHANGE] Consolidate external reachability flags (`-web.*`)into one.
* [CHANGE] Deprecate `keeping_extra` modifier keyword, rename it to
  `keep_common`.
* [CHANGE] Improve label matching performance and treat unset labels
  like empty labels in label matchers.
* [CHANGE] Remove `rule_checker` tool and add generic `promtool` CLI
  tool which allows checking rules and configuration files.
* [CHANGE] Resolve rule files relative to config file.
* [CHANGE] Restore default ScrapeInterval of 1 minute instead of 10 seconds.
* [CHANGE] Surround `__meta_consul_tags` value with tag separators.
* [CHANGE] Update node disk console for new filesystem labels.
* [FEATURE] Add Consul's `ServiceAddress`, `Address`, and `ServicePort` as
  meta labels to enable setting a custom scrape address if needed.
* [FEATURE] Add `hashmod` relabel action to allow for horizontal
  sharding of Prometheus servers.
* [FEATURE] Add `honor_labels` scrape configuration option to not
  overwrite any labels exposed by the target.
* [FEATURE] Add basic federation support on `/federate`.
* [FEATURE] Add optional `RUNBOOK` field to alert statements.
* [FEATURE] Add pre-relabel target labels to status page.
* [FEATURE] Add version information endpoint under `/version`.
* [FEATURE] Added initial stable API version 1 under `/api/v1`,
  including ability to delete series and query more metadata.
* [FEATURE] Allow configuring query parameters when scraping metrics endpoints.
* [FEATURE] Allow deleting time series via the new v1 API.
* [FEATURE] Allow individual ingested metrics to be relabeled.
* [FEATURE] Allow loading rule files from an entire directory.
* [FEATURE] Allow scalar expressions in range queries, improve error messages.
* [FEATURE] Support Zookeeper Serversets as a service discovery mechanism.
* [ENHANCEMENT] Add circleci yaml for Dockerfile test build.
* [ENHANCEMENT] Always show selected graph range, regardless of available data.
* [ENHANCEMENT] Change expression input field to multi-line textarea.
* [ENHANCEMENT] Enforce strict monotonicity of time stamps within a series.
* [ENHANCEMENT] Export build information as metric.
* [ENHANCEMENT] Improve UI of `/alerts` page.
* [ENHANCEMENT] Improve display of target labels on status page.
* [ENHANCEMENT] Improve initialization and routing functionality of web service.
* [ENHANCEMENT] Improve target URL handling and display.
* [ENHANCEMENT] New dockerfile using alpine-glibc base image and make.
* [ENHANCEMENT] Other minor fixes.
* [ENHANCEMENT] Preserve alert state across reloads.
* [ENHANCEMENT] Prettify flag help output even more.
* [ENHANCEMENT] README.md updates.
* [ENHANCEMENT] Raise error on unknown config parameters.
* [ENHANCEMENT] Refine v1 HTTP API output.
* [ENHANCEMENT] Show original configuration file contents on status
  page instead of serialized YAML.
* [ENHANCEMENT] Start HUP signal handler earlier to not exit upon HUP
  during startup.
* [ENHANCEMENT] Updated vendored dependencies.
* [BUGFIX] Do not panic in `StringToDuration()` on wrong duration unit.
* [BUGFIX] Exit on invalid rule files on startup.
* [BUGFIX] Fix a regression in the `.Path` console template variable.
* [BUGFIX] Fix chunk descriptor loading.
* [BUGFIX] Fix consoles "Prometheus" link to point to /
* [BUGFIX] Fix empty configuration file cases
* [BUGFIX] Fix float to int conversions in chunk encoding, which were
  broken for some architectures.
* [BUGFIX] Fix overflow detection for serverset config.
* [BUGFIX] Fix race conditions in retrieval layer.
* [BUGFIX] Fix shutdown deadlock in Consul SD code.
* [BUGFIX] Fix the race condition targets in the Makefile.
* [BUGFIX] Fix value display error in web console.
* [BUGFIX] Hide authentication credentials in config `String()` output.
* [BUGFIX] Increment dirty counter metric in storage only if
  `setDirty(true)` is called.
* [BUGFIX] Periodically refresh services in Consul to recover from
  missing events.
* [BUGFIX] Prevent overwrite of default global config when loading a
  configuration.
* [BUGFIX] Properly lex `\r` as whitespace in expression language.
* [BUGFIX] Validate label names in JSON target groups.
* [BUGFIX] Validate presence of regex field in relabeling configurations.
* [CLEANUP] Clean up initialization of remote storage queues.
* [CLEANUP] Fix `go vet` and `golint` violations.
* [CLEANUP] General cleanup of rules and query language code.
* [CLEANUP] Improve and simplify Dockerfile build steps.
* [CLEANUP] Improve and simplify build infrastructure, use go-bindata
  for web assets. Allow building without git.
* [CLEANUP] Move all utility packages into common `util` subdirectory.
* [CLEANUP] Refactor main, flag handling, and web package.
* [CLEANUP] Remove unused methods from `Rule` interface.
* [CLEANUP] Simplify default config handling.
* [CLEANUP] Switch human-readable times on web UI to UTC.
* [CLEANUP] Use `templates.TemplateExpander` for all page templates.
* [CLEANUP] Use new v1 HTTP API for querying and graphing.

## 0.14.0 / 2015-06-01

* [CHANGE] Configuration format changed and switched to YAML.
  (See the provided [migration tool](https://github.com/prometheus/migrate/releases).)
* [ENHANCEMENT] Redesign of state-preserving target discovery.
* [ENHANCEMENT] Allow specifying scrape URL scheme and basic HTTP auth for non-static targets.
* [FEATURE] Allow attaching meaningful labels to targets via relabeling.
* [FEATURE] Configuration/rule reloading at runtime.
* [FEATURE] Target discovery via file watches.
* [FEATURE] Target discovery via Consul.
* [ENHANCEMENT] Simplified binary operation evaluation.
* [ENHANCEMENT] More stable component initialization.
* [ENHANCEMENT] Added internal expression testing language.
* [BUGFIX] Fix graph links with path prefix.
* [ENHANCEMENT] Allow building from source without git.
* [ENHANCEMENT] Improve storage iterator performance.
* [ENHANCEMENT] Change logging output format and flags.
* [BUGFIX] Fix memory alignment bug for 32bit systems.
* [ENHANCEMENT] Improve web redirection behavior.
* [ENHANCEMENT] Allow overriding default hostname for Prometheus URLs.
* [BUGFIX] Fix double slash in URL sent to alertmanager.
* [FEATURE] Add resets() query function to count counter resets.
* [FEATURE] Add changes() query function to count the number of times a gauge changed.
* [FEATURE] Add increase() query function to calculate a counter's increase.
* [ENHANCEMENT] Limit retrievable samples to the storage's retention window.

## 0.13.4 / 2015-05-23

* [BUGFIX] Fix a race while checkpointing fingerprint mappings.

## 0.13.3 / 2015-05-11

* [BUGFIX] Handle fingerprint collisions properly.
* [CHANGE] Comments in rules file must start with `#`. (The undocumented `//`
  and `/*...*/` comment styles are no longer supported.)
* [ENHANCEMENT] Switch to custom expression language parser and evaluation
  engine, which generates better error messages, fixes some parsing edge-cases,
  and enables other future enhancements (like the ones below).
* [ENHANCEMENT] Limit maximum number of concurrent queries.
* [ENHANCEMENT] Terminate running queries during shutdown.

## 0.13.2 / 2015-05-05

* [MAINTENANCE] Updated vendored dependencies to their newest versions.
* [MAINTENANCE] Include rule_checker and console templates in release tarball.
* [BUGFIX] Sort NaN as the lowest value.
* [ENHANCEMENT] Add square root, stddev and stdvar functions.
* [BUGFIX] Use scrape_timeout for scrape timeout, not scrape_interval.
* [ENHANCEMENT] Improve chunk and chunkDesc loading, increase performance when
  reading from disk.
* [BUGFIX] Show correct error on wrong DNS response.

## 0.13.1 / 2015-04-09

* [BUGFIX] Treat memory series with zero chunks correctly in series maintenance.
* [ENHANCEMENT] Improve readability of usage text even more.

## 0.13.0 / 2015-04-08

* [ENHANCEMENT] Double-delta encoding for chunks, saving typically 40% of
  space, both in RAM and on disk.
* [ENHANCEMENT] Redesign of chunk persistence queuing, increasing performance
  on spinning disks significantly.
* [ENHANCEMENT] Redesign of sample ingestion, increasing ingestion performance.
* [FEATURE] Added ln, log2, log10 and exp functions to the query language.
* [FEATURE] Experimental write support to InfluxDB.
* [FEATURE] Allow custom timestamps in instant query API.
* [FEATURE] Configurable path prefix for URLs to support proxies.
* [ENHANCEMENT] Increase of rule_checker CLI usability.
* [CHANGE] Show special float values as gaps.
* [ENHANCEMENT] Made usage output more readable.
* [ENHANCEMENT] Increased resilience of the storage against data corruption.
* [ENHANCEMENT] Various improvements around chunk encoding.
* [ENHANCEMENT] Nicer formatting of target health table on /status.
* [CHANGE] Rename UNREACHABLE to UNHEALTHY, ALIVE to HEALTHY.
* [BUGFIX] Strip trailing slash in alertmanager URL.
* [BUGFIX] Avoid +InfYs and similar, just display +Inf.
* [BUGFIX] Fixed HTML-escaping at various places.
* [BUGFIX] Fixed special value handling in division and modulo of the query
  language.
* [BUGFIX] Fix embed-static.sh.
* [CLEANUP] Added initial HTTP API tests.
* [CLEANUP] Misc. other code cleanups.
* [MAINTENANCE] Updated vendored dependencies to their newest versions.

## 0.12.0 / 2015-03-04

* [CHANGE] Use client_golang v0.3.1. THIS CHANGES FINGERPRINTING AND INVALIDATES
  ALL PERSISTED FINGERPRINTS. You have to wipe your storage to use this or
  later versions. There is a version guard in place that will prevent you to
  run Prometheus with the stored data of an older Prometheus.
* [BUGFIX] The change above fixes a weakness in the fingerprinting algorithm.
* [ENHANCEMENT] The change above makes fingerprinting faster and less allocation
  intensive.
* [FEATURE] OR operator and vector matching options. See docs for details.
* [ENHANCEMENT] Scientific notation and special float values (Inf, NaN) now
  supported by the expression language.
* [CHANGE] Dockerfile makes Prometheus use the Docker volume to store data
  (rather than /tmp/metrics).
* [CHANGE] Makefile uses Go 1.4.2.

## 0.11.1 / 2015-02-27

* [BUGFIX] Make series maintenance complete again. (Ever since 0.9.0rc4,
  or commit 0851945, series would not be archived, chunk descriptors would
  not be evicted, and stale head chunks would never be closed. This happened
  due to accidental deletion of a line calling a (well tested :) function.
* [BUGFIX] Do not double count head chunks read from checkpoint on startup.
  Also fix a related but less severe bug in counting chunk descriptors.
* [BUGFIX] Check last time in head chunk for head chunk timeout, not first.
* [CHANGE] Update vendoring due to vendoring changes in client_golang.
* [CLEANUP] Code cleanups.
* [ENHANCEMENT] Limit the number of 'dirty' series counted during checkpointing.

## 0.11.0 / 2015-02-23

* [FEATURE] Introduce new metric type Histogram with server-side aggregation.
* [FEATURE] Add offset operator.
* [FEATURE] Add floor, ceil and round functions.
* [CHANGE] Change instance identifiers to be host:port.
* [CHANGE] Dependency management and vendoring changed/improved.
* [CHANGE] Flag name changes to create consistency between various Prometheus
  binaries.
* [CHANGE] Show unlimited number of metrics in autocomplete.
* [CHANGE] Add query timeout.
* [CHANGE] Remove labels on persist error counter.
* [ENHANCEMENT] Various performance improvements for sample ingestion.
* [ENHANCEMENT] Various Makefile improvements.
* [ENHANCEMENT] Various console template improvements, including
  proof-of-concept for federation via console templates.
* [ENHANCEMENT] Fix graph JS glitches and simplify graphing code.
* [ENHANCEMENT] Dramatically decrease resources for file embedding.
* [ENHANCEMENT] Crash recovery saves lost series data in 'orphaned' directory.
* [BUGFIX] Fix aggregation grouping key calculation.
* [BUGFIX] Fix Go download path for various architectures.
* [BUGFIX] Fixed the link of the Travis build status image.
* [BUGFIX] Fix Rickshaw/D3 version mismatch.
* [CLEANUP] Various code cleanups.

## 0.10.0 / 2015-01-26

* [CHANGE] More efficient JSON result format in query API. This requires
  up-to-date versions of PromDash and prometheus_cli, too.
* [ENHANCEMENT] Excluded non-minified Bootstrap assets and the Bootstrap maps
  from embedding into the binary. Those files are only used for debugging,
  and then you can use -web.use-local-assets. By including fewer files, the
  RAM usage during compilation is much more manageable.
* [ENHANCEMENT] Help link points to <https://prometheus.github.io> now.
* [FEATURE] Consoles for haproxy and cloudwatch.
* [BUGFIX] Several fixes to graphs in consoles.
* [CLEANUP] Removed a file size check that did not check anything.

## 0.9.0 / 2015-01-23

* [CHANGE] Reworked command line flags, now more consistent and taking into
  account needs of the new storage backend (see below).
* [CHANGE] Metric names are dropped after certain transformations.
* [CHANGE] Changed partitioning of summary metrics exported by Prometheus.
* [CHANGE] Got rid of Gerrit as a review tool.
* [CHANGE] 'Tabular' view now the default (rather than 'Graph') to avoid
  running very expensive queries accidentally.
* [CHANGE] On-disk format for stored samples changed. For upgrading, you have
  to nuke your old files completely. See "Complete rewrite of the storage
* [CHANGE] Removed 2nd argument from `delta`.
* [FEATURE] Added a `deriv` function.
* [FEATURE] Console templates.
* [FEATURE] Added `absent` function.
* [FEATURE] Allow omitting the metric name in queries.
* [BUGFIX] Removed all known race conditions.
* [BUGFIX] Metric mutations now handled correctly in all cases.
* [ENHANCEMENT] Proper double-start protection.
* [ENHANCEMENT] Complete rewrite of the storage layer. Benefits include:
  * Better query performance.
  * More samples in less RAM.
  * Better memory management.
  * Scales up to millions of time series and thousands of samples ingested
    per second.
  * Purging of obsolete samples much cleaner now, up to completely
    "forgetting" obsolete time series.
  * Proper instrumentation to diagnose the storage layer with... well...
    Prometheus.
  * Pure Go implementation, no need for cgo and shared C libraries anymore.
  * Better concurrency.
* [ENHANCEMENT] Copy-on-write semantics in the AST layer.
* [ENHANCEMENT] Switched from Go 1.3 to Go 1.4.
* [ENHANCEMENT] Vendored external dependencies with godeps.
* [ENHANCEMENT] Numerous Web UI improvements, moved to Bootstrap3 and
  Rickshaw 1.5.1.
* [ENHANCEMENT] Improved Docker integration.
* [ENHANCEMENT] Simplified the Makefile contraption.
* [CLEANUP] Put meta-data files into proper shape (LICENSE, README.md etc.)
* [CLEANUP] Removed all legitimate 'go vet' and 'golint' warnings.
* [CLEANUP] Removed dead code.

## 0.8.0 / 2014-09-04

* [ENHANCEMENT] Stagger scrapes to spread out load.
* [BUGFIX] Correctly quote HTTP Accept header.

## 0.7.0 / 2014-08-06

* [FEATURE] Added new functions: abs(), topk(), bottomk(), drop_common_labels().
* [FEATURE] Let console templates get graph links from expressions.
* [FEATURE] Allow console templates to dynamically include other templates.
* [FEATURE] Template consoles now have access to their URL.
* [BUGFIX] Fixed time() function to return evaluation time, not wallclock time.
* [BUGFIX] Fixed HTTP connection leak when targets returned a non-200 status.
* [BUGFIX] Fixed link to console templates in UI.
* [PERFORMANCE] Removed extra memory copies while scraping targets.
* [ENHANCEMENT] Switched from Go 1.2.1 to Go 1.3.
* [ENHANCEMENT] Made metrics exported by Prometheus itself more consistent.
* [ENHANCEMENT] Removed incremental backoffs for unhealthy targets.
* [ENHANCEMENT] Dockerfile also builds Prometheus support tools now.

## 0.6.0 / 2014-06-30

* [FEATURE] Added console and alert templates support, along with various template functions.
* [PERFORMANCE] Much faster and more memory-efficient flushing to disk.
* [ENHANCEMENT] Query results are now only logged when debugging.
* [ENHANCEMENT] Upgraded to new Prometheus client library for exposing metrics.
* [BUGFIX] Samples are now kept in memory until fully flushed to disk.
* [BUGFIX] Non-200 target scrapes are now treated as an error.
* [BUGFIX] Added installation step for missing dependency to Dockerfile.
* [BUGFIX] Removed broken and unused "User Dashboard" link.

## 0.5.0 / 2014-05-28

* [BUGFIX] Fixed next retrieval time display on status page.
* [BUGFIX] Updated some variable references in tools subdir.
* [FEATURE] Added support for scraping metrics via the new text format.
* [PERFORMANCE] Improved label matcher performance.
* [PERFORMANCE] Removed JSON indentation in query API, leading to smaller response sizes.
* [ENHANCEMENT] Added internal check to verify temporal order of streams.
* [ENHANCEMENT] Some internal refactorings.

## 0.4.0 / 2014-04-17

* [FEATURE] Vectors and scalars may now be reversed in binary operations (`<scalar> <binop> <vector>`).
* [FEATURE] It's possible to shutdown Prometheus via a `/-/quit` web endpoint now.
* [BUGFIX] Fix for a deadlock race condition in the memory storage.
* [BUGFIX] Mac OS X build fixed.
* [BUGFIX] Built from Go 1.2.1, which has internal fixes to race conditions in garbage collection handling.
* [ENHANCEMENT] Internal storage interface refactoring that allows building e.g. the `rule_checker` tool without LevelDB dynamic library dependencies.
* [ENHANCEMENT] Cleanups around shutdown handling.
* [PERFORMANCE] Preparations for better memory reuse during marshaling / unmarshaling.
