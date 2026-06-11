# Release Notes

# 9.20.0 (2026-05-28)

## 🚀 Highlights

### Redis 8.8 Support

This release adds support for **Redis 8.8**. The README's supported-versions list now includes Redis 8.8 alongside 8.0/8.2/8.4, and CI exercises the `8.8-rc1` client-libs-test image across the full suite (Makefile, build workflow, doctests, run-tests action, and docker-compose).

Coverage for the new commands that ship in the 8.x line, rounded out in this release:

- **`AR*` array data type** ([[ref]]([ref])) — new array data structure, exposed via the `ArrayCmdable` interface (see the experimental-features highlight below).
- **`INCREX`** ([[ref]]([ref])) — atomic increment with expiration in a single round-trip.
- **`XNACK`** ([[ref]]([ref])) — explicit negative-acknowledge of pending stream entries.
- **`XAUTOCLAIM` PEL deletes** ([[ref]]([ref])) — `XAUTOCLAIM`/`XAUTOCLAIMJUSTID` now return the list of deleted message IDs from the pending entries list.
- **`TS.RANGE` multiple aggregators** ([[ref]]([ref])) — `TS.RANGE`/`TS.REVRANGE`/`TS.MRANGE`/`TS.MREVRANGE` accept multiple aggregators in a single call.
- **`Z(UNION|INTER|DIFF)` `COUNT` aggregator** ([[ref]]([ref])) — `COUNT` reducer for sorted-set set operations.
- **`JSON.SET FPHA`** ([[ref]]([ref])) — new `FPHA` argument that specifies the floating-point type for homogeneous FP arrays.

CI image bump ([[ref]]([ref])) by a contributor. Command coverage contributions by a contributor, a contributor, a contributor, a contributor, and a contributor.

### Stable RESP3 for RediSearch (`UnstableResp3` deprecated)

`FT.SEARCH`, `FT.AGGREGATE`, `FT.INFO`, `FT.SPELLCHECK`, and `FT.SYNDUMP` now parse RESP3 (map) responses into the same typed result objects as RESP2 — `Val()` and `Result()` work uniformly on both protocols, no flag required. Previously, RESP3 search responses required `UnstableResp3: true` and were returned as opaque maps accessible only via `RawResult()` / `RawVal()`.

As a result, the `UnstableResp3` option is now a **no-op** across every options struct (`Options`, `ClusterOptions`, `UniversalOptions`, `FailoverOptions`, `RingOptions`) and has been marked `// Deprecated:`. The field is retained for backwards compatibility — existing code that sets `UnstableResp3: true` will continue to compile and behave identically — but it will be removed in a future release and new code should not set it. `RawResult()` / `RawVal()` continue to work for callers that prefer the raw RESP payload.

([[ref]]([ref])) by a contributor

### Experimental Array Data Structure Commands

Adds an experimental `ArrayCmdable` interface with the `AR*` command family (`ARSet`, `ARGet`, `ARGetRange`, `ARMSet`, `ARMGet`, `ARDel`, `ARDelRange`, `ARScan`, `ARSeek`, `ARNext`, `ARLastItems`, `ARGrep`, `ARGrepWithValues`, `ARInfo`/`ARInfoFull`, and typed reducers `AROpSum`/`AROpMin`/`AROpMax`/`AROpAnd`/`AROpOr`/`AROpXor`/`AROpMatch`/`AROpUsed`) for working with Redis 8.8's new array data type. **API is experimental and may change in a future release.**

([[ref]]([ref])) by a contributor

## ✨ New Features

- **RESP3 search parser**: First-class RESP3 parsing for `FT.SEARCH`/`FT.AGGREGATE`/`FT.INFO`/`FT.SPELLCHECK`/`FT.SYNDUMP` responses with backwards compatibility for RESP2 ([[ref]]([ref])) by a contributor
- **INCREX**: New `INCREX` command support — atomic increment with expiration ([[ref]]([ref])) by a contributor
- **XNACK**: Client support for the `XNACK` stream command for explicitly negative-acknowledging pending entries ([[ref]]([ref])) by a contributor
- **TS range multiple aggregators**: `TS.RANGE`/`TS.REVRANGE`/`TS.MRANGE`/`TS.MREVRANGE` now accept multiple aggregators in a single call ([[ref]]([ref])) by a contributor
- **`XAutoClaim` deleted IDs**: `XAUTOCLAIM`/`XAUTOCLAIMJUSTID` now return the list of deleted message IDs from the PEL ([[ref]]([ref])) by a contributor
- **`JSON.SET FPHA`**: `JSON.SET` accepts a new `FPHA` argument that specifies the floating-point type for homogeneous floating-point arrays ([[ref]]([ref])) by a contributor
- **Sorted-set union/intersection COUNT**: `ZUNION`/`ZINTER`/`ZDIFF` aggregator now supports `COUNT` ([[ref]]([ref])) by a contributor
- **`FT.HYBRID` vector validation**: Validates hybrid-search vector input types and adds proper typed vector parameters ([[ref]]([ref])) by a contributor
- **Cluster pool wait stats**: `ClusterClient.PoolStats()` now accumulates `WaitCount` and `WaitDurationNs` across all node pools (previously always zero) ([[ref]]([ref])) by a contributor

## 🐛 Bug Fixes

- **TLS-only Cluster PubSub**: `CLUSTER SLOTS` port-0 entries now fall back to the origin endpoint's port, fixing `dial tcp <ip>:0: connection refused` on TLS-only clusters started with `--port 0 --tls-port <port>` (fixes [[ref]]([ref])) ([[ref]]([ref])) by a contributor
- **Sharded PubSub reconnect routing**: `PubSub.conn()` now passes both regular (`c.channels`) and sharded (`c.schannels`) channels into the per-PubSub `newConn` closure. Previously, `ClusterClient.SSubscribe`-only PubSubs reconnected to a random node (because the routing closure saw an empty channel list), the `SSUBSCRIBE` was sent to the wrong shard, and the resulting `MOVED` reply was silently dropped ([[ref]]([ref])) by a contributor
- **ClusterClient `Watch` retry**: User errors returned from a `Watch` callback are no longer subjected to cluster-retry classification; transient cluster errors still retry, but a callback returning e.g. `net.ErrClosed` short-circuits immediately ([[ref]]([ref])) by a contributor
- **Sentinel concurrent-probe leak**: `MasterAddr`'s concurrent sentinel probe now closes the non-winning sentinel clients instead of leaking them ([[ref]]([ref])) by a contributor
- **Sentinel rediscovery loop on master-only setups**: `replicaAddrs` no longer tears down the cached sentinel client when the replica list is empty, eliminating a continuous rediscovery loop on master-only Sentinel deployments that flooded logs and added per-operation latency ([[ref]]([ref])) by a contributor
- **Pool `CloseConn` hooks**: `Pool.CloseConn` now triggers registered hooks, fixing a memory leak when connections are closed explicitly rather than via the normal removal path ([[ref]]([ref])) by a contributor
- **Dial TCP error redirection**: Wrapped `dial tcp` errors are now correctly classified as redirectable so cluster routing can recover from a single unreachable node ([[ref]]([ref])) by a contributor
- **Pool `Close` health checks**: `ConnPool.Close` now only runs health checks against idle connections, avoiding spurious activity on connections still in use ([[ref]]([ref])) by a contributor
- **VLinks return type**: Fixed the return type of `VLINKS`/`VLINKSWITHSCORES` vector-set replies ([[ref]]([ref])) by a contributor

## 🧪 Testing & Infrastructure

- **Flaky tests**: Stabilized several flaky tests in the sentinel and pool suites ([[ref]]([ref])) by a contributor
- **Sentinel failover metric race**: Fixed a data race in the sentinel failover metric test ([[ref]]([ref])) by a contributor
- **`waitForSentinelClusterStable` post-conditions**: The sentinel test harness now waits for replicas to be fully connected (not just present in the count) and is robust to randomized spec ordering after failover specs, eliminating an intermittent `Expected master to equal slave` flake ([[ref]]([ref])) by a contributor
- **`govulncheck` workflow**: New scheduled GitHub Actions workflow runs `govulncheck` on every push, PR, and weekly, surfacing newly disclosed Go vulnerabilities even when no code changes ([[ref]]([ref])) by a contributor
- **CI Redis 8.8-rc1**: CI now exercises the 8.8-rc1 Redis image ([[ref]]([ref])) by a contributor

## 🧰 Maintenance

- **`Cmd.Slot()` lookup refactor**: Caches the per-command `CommandInfo` and short-circuits keyless commands before the switch dispatch, removing redundant `Peek` calls ([[ref]]([ref])) by a contributor
- **stdlib `math/rand`**: Replaced `internal/rand` with `math/rand` from the standard library now that the minimum Go version is 1.24 ([[ref]]([ref])) by a contributor
- **ConnPool queue channel**: Removed the unused queue channel from `ConnPool`, trimming the pool's footprint ([[ref]]([ref])) by a contributor
- **Extra packages LICENSE**: Added a LICENSE file to each `extra/*` package ([[ref]]([ref])) by a contributor
- **README & CI image**: Documentation refresh and bumped the default CI image tag ([[ref]]([ref])) by a contributor

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]

# 9.19.0 (2026-04-27)

## 🚀 Highlights

### FIPS-Compatible Script Helper

`Script` now supports a FIPS-safe execution mode that avoids client-side SHA-1 computation, which is blocked in strict FIPS environments. A new `NewScriptServerSHA` constructor uses `SCRIPT LOAD` to obtain and cache the digest from the server, then runs commands via `EVALSHA`/`EVALSHA_RO`. Falls back to `EVAL`/`EVALRO` if loading fails, and transparently retries once on `NOSCRIPT`. The default behavior is unchanged for existing users.

([[ref]]([ref])) by a contributor

### FT.AGGREGATE Step-Based Pipeline Builder

Added a new step-based `FT.AGGREGATE` pipeline API via `FTAggregateOptions.Steps`, allowing `LOAD`, `APPLY`, `GROUPBY`, and `SORTBY` (with per-step `MAX`) to be repeated and interleaved in arbitrary order — matching Redis's native multi-stage aggregation semantics. The legacy `Load`/`Apply`/`GroupBy`/`SortBy`/`SortByMax` fields are now deprecated.

([[ref]]([ref])) by a contributor

### Raw RESP Protocol Access

Added `DoRaw` and `DoRawWriteTo` methods for executing arbitrary commands and reading the raw RESP response. Useful for proxying, custom protocol inspection, and working with commands not yet wrapped by go-redis.

([[ref]]([ref])) by a contributor

### Configurable Dial Retry Backoff

Added `DialerRetryBackoff` option (plumbed through `Options`, `ClusterOptions`, `RingOptions`, `FailoverOptions`) to let callers customize the delay between failed dial attempts. Helpers `DialRetryBackoffConstant` and `DialRetryBackoffExponential` (with jitter and cap) are provided out of the box. Dial timeout is now also applied **per attempt** rather than across all retries.

([[ref]]([ref]), [[ref]]([ref])) by a contributor

## ✨ New Features

- **FT.AGGREGATE Steps**: Step-based pipeline builder for `FT.AGGREGATE` with support for repeated/interleaved `LOAD`, `APPLY`, `GROUPBY`, and `SORTBY` stages ([[ref]]([ref])) by a contributor
- **VectorSet commands**: Added `VISMEMBER` and `WITHATTRIBS` support ([[ref]]([ref])) by a contributor
- **FIPS-safe Script**: `NewScriptServerSHA` uses `SCRIPT LOAD` to obtain the digest from the server, avoiding client-side SHA-1 ([[ref]]([ref])) by a contributor
- **Raw RESP access**: `DoRaw` and `DoRawWriteTo` for raw RESP protocol access ([[ref]]([ref])) by a contributor
- **Dial retry backoff**: `DialerRetryBackoff` function option with constant and exponential helpers ([[ref]]([ref])) by a contributor
- **Typed NOSCRIPT error**: Redis `NOSCRIPT` replies are now surfaced as a typed error for easier handling ([[ref]]([ref])) by a contributor
- **PubSub ClientSetName**: Added `ClientSetName` method to `PubSub` ([[ref]]([ref])) by a contributor
- **ReplicaOf**: New `ReplicaOf` method replaces the deprecated `SlaveOf` ([[ref]]([ref])) by [a contributor](https://github.com/apps/copilot-swe-agent)
- **HSCAN BinaryUnmarshaler**: `HScan` now supports types implementing `encoding.BinaryUnmarshaler` ([[ref]]([ref])) by a contributor

## 🐛 Bug Fixes

- **Auto hostname type detection**: Improved endpoint type detection for maintenance notifications using DNS-based classification; handles empty hosts and expanded private-IP ranges ([[ref]]([ref])) by a contributor
- **HELLO fallback**: Don't send `CLIENT MAINT_NOTIFICATIONS` handshake when `HELLO` fails and connection falls back to RESP2; fail fast when explicitly enabled with RESP3 ([[ref]]([ref])) by a contributor
- **Dial TCP retry**: `ShouldRetry` now treats `net.OpError` with `Op == "dial"` timeout errors as safe to retry since no command was sent ([[ref]]([ref])) by a contributor
- **wrappedOnClose leak**: Fixed resource leak caused by repeatedly wrapping `baseClient` close logic; replaced with a bounded, concurrency-safe named-hook registry ([[ref]]([ref])) by a contributor
- **Pool Close() on stale connections**: Suppress close errors (e.g., TLS `closeNotify` timeouts) for connections already dropped by the server due to idle timeout ([[ref]]([ref])) by a contributor
- **FIFO waiter ordering**: Fixed race in `ConnStateMachine.notifyWaiters` that could wake multiple waiters under a single mutex hold and violate FIFO ordering ([[ref]]([ref])) by a contributor
- **Lua READONLY detection**: Detect `READONLY` errors embedded in Lua script error messages on read-only replicas so commands are correctly retried ([[ref]]([ref])) by a contributor
- **VectorScoreSliceCmd RESP2**: Fixed `VSimWithScores`, `VSimWithArgsWithScores`, and `VLinksWithScores` which were broken on RESP2 connections returning flat arrays instead of maps ([[ref]]([ref])) by [a contributor](https://github.com/apps/copilot-swe-agent)
- **Closed connection handling**: Two fixes for closed connection handling in the pool ([[ref]]([ref])) by a contributor
- **ZRangeArgs Rev**: Fixed `ZRangeArgs` with `Rev` + `ByScore`/`ByLex` incorrectly swapping `Start`/`Stop`, breaking `ZRANGESTORE` ([[ref]]([ref])) by [a contributor](https://github.com/apps/copilot-swe-agent)
- **OTel metric instrument types**: Fixed metric instrument types in `redisotel-native` ([[ref]]([ref])) by a contributor
- **Options.clone() data race**: Fixed data race when cloning `Options` ([[ref]]([ref])) by a contributor
- **Connection closure metrics**: Fixed connection closure metrics and enabled all metric groups by default in `redisotel-native` ([[ref]]([ref])) by a contributor
- **OTel semconv v1.38.0**: Use metric definition from `otel/semconv/v1.38.0` in `redisotel-native` ([[ref]]([ref])) by a contributor
- **SETNX semantics**: Use `SET ... NX` instead of the deprecated `SETNX` command ([[ref]]([ref])) by a contributor
- **TIME keyless routing**: Mark `TIME` as a keyless command for correct cluster routing ([[ref]]([ref])) by a contributor
- **Dial timeout per retry**: Dial timeout now applies per attempt instead of across all retry attempts combined ([[ref]]([ref])) by a contributor
- **Cluster metrics attributes**: Fixed `pool.name` being appended per node, which corrupted and dropped user-provided custom attributes ([[ref]]([ref])) by a contributor
- **initConn nil dereference**: Fixed nil pointer dereference and potential deadlock in `*baseClient.initConn()`; added explicit nil option guards to client constructors ([[ref]]([ref])) by a contributor

## ⚡ Performance

- **RESP reader**: Optimized RESP reader by eliminating intermediate string allocations ([[ref]]([ref])) by a contributor
- **Inline rendezvous hashing**: Replaced `github.com/dgryski/go-rendezvous` dependency with an in-repo implementation in `internal/hashtag`, reducing the dependency graph while preserving algorithm parity ([[ref]]([ref])) by a contributor

## 🧪 Testing & Infrastructure

- **Release automation**: Added `repository`, `ref`, and `client-libs-test-image-tag` inputs to the `run-tests` composite action; `redis-version` is now optional so unstable builds use `REDIS_VERSION` from the Makefile ([[ref]]([ref])) by a contributor
- **Go 1.24**: Updated minimum Go version to 1.24 and use `-compat=1.24` in release scripts ([[ref]]([ref]), [[ref]]([ref])) by a contributor, a contributor

## 🧰 Maintenance

- **Pool state machine**: Removed redundant `Conn.closed` atomic field in favor of the state machine's `StateClosed` ([[ref]]([ref])) by a contributor
- **OTel SDK**: Updated OpenTelemetry SDK dependencies in `redisotel`/`redisotel-native` ([[ref]]([ref])) by a contributor
- **Go 1.21+ built-ins**: Use `maps.Keys`, `slices.Collect`, `slices.Contains`, `clear()`, and `slices.SortFunc` instead of custom helpers ([[ref]]([ref]), [[ref]]([ref])) by a contributor
- **HGetAll docs**: Added Go doc comment to `HGetAll` describing behavior and complexity ([[ref]]([ref])) by a contributor
- **Docs links**: Fixed irrelevant docs links ([[ref]]([ref])) by a contributor
- **Examples cleanup**: Removed throughput binary from examples ([[ref]]([ref])) by a contributor

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, [a contributor](https://github.com/apps/copilot-swe-agent), a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]

# 9.18.0 (2026-02-16)

## 🚀 Highlights

### Redis 8.6 Support

Added support for Redis 8.6, including new commands and features for streams idempotent production and HOTKEYS.

### Smart Client Handoff (Maintenance Notifications) for Cluster

This release introduces comprehensive support for Redis Cluster maintenance notifications via SMIGRATING/SMIGRATED push notifications. The client now automatically handles slot migrations by:
- **Relaxing timeouts during migration** (SMIGRATING) to prevent false failures
- **Triggering lazy cluster state reloads** upon completion (SMIGRATED)
- Enabling seamless operations during Redis Enterprise maintenance windows

([[ref]]([ref])) by a contributor

### OpenTelemetry Native Metrics Support

Added comprehensive OpenTelemetry metrics support following the [OpenTelemetry Database Client Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/database/database-metrics/). The implementation uses a Bridge Pattern to keep the core library dependency-free while providing optional metrics instrumentation through the new `extra/redisotel-native` package.

**Metric groups include:**
- Command metrics: Operation duration with retry tracking
- Connection basic: Connection count and creation time
- Resiliency: Errors, handoffs, timeout relaxation
- Connection advanced: Wait time and use time
- Pubsub metrics: Published and received messages
- Stream metrics: Processing duration and maintenance notifications

([[ref]]([ref])) by a contributor

## ✨ New Features

- **HOTKEYS Commands**: Added support for Redis HOTKEYS feature for identifying hot keys based on CPU consumption and network utilization ([[ref]]([ref])) by a contributor
- **Streams Idempotent Production**: Added support for Redis 8.6+ Streams Idempotent Production with `ProducerID`, `IdempotentID`, `IdempotentAuto` in `XAddArgs` and new `XCFGSET` command ([[ref]]([ref])) by a contributor
- **NaN Values for TimeSeries**: Added support for NaN (Not a Number) values in Redis time series commands ([[ref]]([ref])) by a contributor
- **DialerRetries Options**: Added `DialerRetries` and `DialerRetryTimeout` to `ClusterOptions`, `RingOptions`, and `FailoverOptions` ([[ref]]([ref])) by a contributor
- **ConnMaxLifetimeJitter**: Added jitter configuration to distribute connection expiration times and prevent thundering herd ([[ref]]([ref])) by a contributor
- **Digest Helper Functions**: Added `DigestString` and `DigestBytes` helper functions for client-side xxh3 hashing compatible with Redis DIGEST command ([[ref]]([ref])) by a contributor
- **SMIGRATED New Format**: Updated SMIGRATED parser to support new format and remember original host:port ([[ref]]([ref])) by a contributor
- **Cluster State Reload Interval**: Added cluster state reload interval option for maintenance notifications ([[ref]]([ref])) by a contributor

## 🐛 Bug Fixes

- **PubSub nil pointer dereference**: Fixed nil pointer dereference in PubSub after `WithTimeout()` - `pubSubPool` is now properly cloned ([[ref]]([ref])) by [a contributor](https://github.com/apps/copilot-swe-agent)
- **MaintNotificationsConfig nil check**: Guard against nil `MaintNotificationsConfig` in `initConn` ([[ref]]([ref])) by a contributor
- **wantConnQueue zombie elements**: Fixed zombie `wantConn` elements accumulation in `wantConnQueue` ([[ref]]([ref])) by a contributor
- **XADD/XTRIM approx flag**: Fixed XADD and XTRIM to use `=` when approx is false ([[ref]]([ref])) by a contributor
- **Sentinel timeout retry**: When connection to a sentinel times out, attempt to connect to other sentinels ([[ref]]([ref])) by a contributor

## ⚡ Performance

- **Fuzz test optimization**: Eliminated repeated string conversions, used functional approach for cleaner operation selection ([[ref]]([ref])) by a contributor
- **Pre-allocate capacity**: Pre-allocate slice capacity to prevent multiple capacity expansions ([[ref]]([ref])) by a contributor

## 🧪 Testing

- **Comprehensive TLS tests**: Added comprehensive TLS tests and example for standalone, cluster, and certificate authentication ([[ref]]([ref])) by a contributor
- **Redis 8.6**: Updated CI to use Redis 8.6-pre ([[ref]]([ref])) by a contributor

## 🧰 Maintenance

- **Deprecation warnings**: Added deprecation warnings for commands based on Redis documentation ([[ref]]([ref])) by a contributor
- **Use errors.Join()**: Replaced custom error join function with standard library `errors.Join()` ([[ref]]([ref])) by a contributor
- **Use Go 1.21 min/max**: Use Go 1.21's built-in min/max functions ([[ref]]([ref])) by a contributor
- **Proper formatting**: Code formatting improvements ([[ref]]([ref])) by a contributor
- **Set commands documentation**: Added comprehensive documentation to all set command methods ([[ref]]([ref])) by a contributor
- **MaxActiveConns docs**: Added default value documentation for `MaxActiveConns` ([[ref]]([ref])) by a contributor
- **README example update**: Updated README example ([[ref]]([ref])) by a contributor
- **Cluster maintnotif example**: Added example application for cluster maintenance notifications ([[ref]]([ref])) by a contributor

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, [a contributor](https://github.com/apps/copilot-swe-agent), a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]

# 9.18.0-beta.2 (2025-12-09)

## 🚀 Highlights

### Go Version Update

This release updates the minimum required Go version to 1.21. This is part of a gradual migration strategy where the minimum supported Go version will be three versions behind the latest release. With each new Go version release, we will bump the minimum version by one, ensuring compatibility while staying current with the Go ecosystem.

### Stability Improvements

This release includes several important stability fixes:
- Fixed a critical panic in the handoff worker manager that could occur when handling nil errors
- Improved test reliability for Smart Client Handoff functionality
- Fixed logging format issues that could cause runtime errors

## ✨ New Features

- OpenTelemetry metrics improvements for nil response handling ([[ref]]([ref])) by a contributor

## 🐛 Bug Fixes

- Fixed panic on nil error in handoffWorkerManager closeConnFromRequest ([[ref]]([ref])) by a contributor
- Fixed bad sprintf syntax in logging ([[ref]]([ref])) by a contributor

## 🧰 Maintenance

- Updated minimum Go version to 1.21 ([[ref]]([ref])) by a contributor
- Use Go 1.20 idiomatic string<->byte conversion ([[ref]]([ref])) by a contributor
- Reduce flakiness of Smart Client Handoff test ([[ref]]([ref])) by a contributor
- Revert PR [ref] (Observability metrics phase1) ([[ref]]([ref])) by a contributor

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]

# 9.18.0-beta.1 (2025-12-01)

## 🚀 Highlights

### Request and Response Policy Based Routing in Cluster Mode

This beta release introduces comprehensive support for Redis COMMAND-based request and response policy routing for cluster clients. This feature enables intelligent command routing and response aggregation based on Redis command metadata.

**Key Features:**
- **Command Policy Loader**: Automatically parses and caches COMMAND metadata with routing/aggregation hints
- **Enhanced Routing Engine**: Supports all request policies including:
  - `default(keyless)` - Commands without keys
  - `default(hashslot)` - Commands with hash slot routing
  - `all_shards` - Commands that need to run on all shards
  - `all_nodes` - Commands that need to run on all nodes
  - `multi_shard` - Commands that span multiple shards
  - `special` - Commands with custom routing logic
- **Response Aggregator**: Intelligently combines multi-shard replies based on response policies:
  - `all_succeeded` - All shards must succeed
  - `one_succeeded` - At least one shard must succeed
  - `agg_sum` - Aggregate numeric responses
  - `special` - Custom aggregation logic (e.g., FT.CURSOR)
- **Raw Command Support**: Policies are enforced on `Client.Do(ctx, args...)`

This feature is particularly useful for Redis Stack commands like RediSearch that need to operate across multiple shards in a cluster.

### Connection Pool Improvements

Fixed a critical defect in the connection pool's turn management mechanism that could lead to connection leaks under certain conditions. The fix ensures proper 1:1 correspondence between turns and connections.

## ✨ New Features

- Request and Response Policy Based Routing in Cluster Mode ([[ref]]([ref])) by a contributor

## 🐛 Bug Fixes

- Fixed connection pool turn management to prevent connection leaks ([[ref]]([ref])) by a contributor

## 🧰 Maintenance

- chore(deps): bump rojopolis/spellcheck-github-actions from 0.54.0 to 0.55.0 ([[ref]]([ref]))

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]

# 9.17.1 (2025-11-25)

## 🐛 Bug Fixes

- add wait to keyless commands list ([[ref]]([ref])) by a contributor
- fix(time): remove cached time optimization ([[ref]]([ref])) by a contributor

## 🧰 Maintenance

- chore(deps): bump golangci/golangci-lint-action from 9.0.0 to 9.1.0 ([[ref]]([ref]))
- chore(deps): bump actions/checkout from 5 to 6 ([[ref]]([ref]))
- chore(script): fix help call in tag.sh ([[ref]]([ref])) by a contributor

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor and a contributor

---

**Full Changelog**: [ref]

# 9.17.0 (2025-11-19)

## 🚀 Highlights

### Redis 8.4 Support
Added support for Redis 8.4, including new commands and features ([[ref]]([ref]))

### Typed Errors
Introduced typed errors for better error handling using `errors.As` instead of string checks. Errors can now be wrapped and set to commands in hooks without breaking library functionality ([[ref]]([ref]))

### New Commands
- **CAS/CAD Commands**: Added support for Compare-And-Set/Compare-And-Delete operations with conditional matching (`IFEQ`, `IFNE`, `IFDEQ`, `IFDNE`) ([[ref]]([ref]), [[ref]]([ref]))
- **MSETEX**: Atomically set multiple key-value pairs with expiration options and conditional modes ([[ref]]([ref]))
- **XReadGroup CLAIM**: Consume both incoming and idle pending entries from streams in a single call ([[ref]]([ref]))
- **ACL Commands**: Added `ACLGenPass`, `ACLUsers`, and `ACLWhoAmI` ([[ref]]([ref]))
- **SLOWLOG Commands**: Added `SLOWLOG LEN` and `SLOWLOG RESET` ([[ref]]([ref]))
- **LATENCY Commands**: Added `LATENCY LATEST` and `LATENCY RESET` ([[ref]]([ref]))

### Search & Vector Improvements
- **Hybrid Search**: Added  **EXPERIMENTAL** support for the new `FT.HYBRID` command ([[ref]]([ref]))
- **Vector Range**: Added `VRANGE` command for vector sets ([[ref]]([ref]))
- **FT.INFO Enhancements**: Added vector-specific attributes in FT.INFO response ([[ref]]([ref]))

### Connection Pool Improvements
- **Improved Connection Success Rate**: Implemented FIFO queue-based fairness and context pattern for connection creation to prevent premature cancellation under high concurrency ([[ref]]([ref]))
- **Connection State Machine**: Resolved race conditions and improved pool performance with proper state tracking ([[ref]]([ref]))
- **Pool Performance**: Significant performance improvements with faster semaphores, lockless hook manager, and reduced allocations (47-67% faster Get/Put operations) ([[ref]]([ref]))

### Metrics & Observability
- **Canceled Metric Attribute**: Added 'canceled' metrics attribute to distinguish context cancellation errors from other errors ([[ref]]([ref]))

## ✨ New Features

- Typed errors with wrapping support ([[ref]]([ref])) by a contributor
- CAS/CAD commands (marked as experimental) ([[ref]]([ref]), [[ref]]([ref])) by a contributor, a contributor
- MSETEX command support ([[ref]]([ref])) by a contributor
- XReadGroup CLAIM argument ([[ref]]([ref])) by a contributor
- ACL commands: GenPass, Users, WhoAmI ([[ref]]([ref])) by a contributor
- SLOWLOG commands: LEN, RESET ([[ref]]([ref])) by a contributor
- LATENCY commands: LATEST, RESET ([[ref]]([ref])) by a contributor
- Hybrid search command (FT.HYBRID) ([[ref]]([ref])) by a contributor
- Vector range command (VRANGE) ([[ref]]([ref])) by a contributor
- Vector-specific attributes in FT.INFO ([[ref]]([ref])) by a contributor
- Improved connection pool success rate with FIFO queue ([[ref]]([ref])) by a contributor
- Canceled metrics attribute for context errors ([[ref]]([ref])) by a contributor

## 🐛 Bug Fixes

- Fixed Failover Client MaintNotificationsConfig ([[ref]]([ref])) by a contributor
- Fixed ACLGenPass function to use the bit parameter ([[ref]]([ref])) by a contributor
- Return error instead of panic from commands ([[ref]]([ref])) by a contributor
- Safety harness in `joinErrors` to prevent panic ([[ref]]([ref])) by a contributor

## ⚡ Performance

- Connection state machine with race condition fixes ([[ref]]([ref])) by a contributor
- Pool performance improvements: 47-67% faster Get/Put, 33% less memory, 50% fewer allocations ([[ref]]([ref])) by a contributor

## 🧪 Testing & Infrastructure

- Updated to Redis 8.4.0 image ([[ref]]([ref])) by a contributor
- Added Redis 8.4-RC1-pre to CI ([[ref]]([ref])) by a contributor
- Refactored tests for idiomatic Go ([[ref]]([ref]), [[ref]]([ref]), [[ref]]([ref])) by a contributor

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]

# 9.16.0 (2025-10-23)

## 🚀 Highlights

### Maintenance Notifications Support

This release introduces comprehensive support for Redis maintenance notifications, enabling applications to handle server maintenance events gracefully. The new `maintnotifications` package provides:

- **RESP3 Push Notifications**: Full support for Redis RESP3 protocol push notifications
- **Connection Handoff**: Automatic connection migration during server maintenance with configurable retry policies and circuit breakers
- **Graceful Degradation**: Configurable timeout relaxation during maintenance windows to prevent false failures
- **Event-Driven Architecture**: Background workers with on-demand scaling for efficient handoff processing
- **Production-Ready**: Comprehensive E2E testing framework and monitoring capabilities

For detailed usage examples and configuration options, see the [maintenance notifications documentation](maintnotifications/README.md).

## ✨ New Features

- **Trace Filtering**: Add support for filtering traces for specific commands, including pipeline operations and dial operations ([[ref]]([ref]), [[ref]]([ref]))
  - New `TraceCmdFilter` option to selectively trace commands
  - Reduces overhead by excluding high-frequency or low-value commands from traces

## 🐛 Bug Fixes

- **Pipeline Error Handling**: Fix issue where pipeline repeatedly sets the same error ([[ref]]([ref]))
- **Connection Pool**: Ensure re-authentication does not interfere with connection handoff operations ([[ref]]([ref]))

## 🔧 Improvements

- **Hash Commands**: Update hash command implementations ([[ref]]([ref]))
- **OpenTelemetry**: Use `metric.WithAttributeSet` to avoid unnecessary attribute copying in redisotel ([[ref]]([ref]))

## 📚 Documentation

- **Cluster Client**: Add explanation for why `MaxRetries` is disabled for `ClusterClient` ([[ref]]([ref]))

## 🧪 Testing & Infrastructure

- **E2E Testing**: Upgrade E2E testing framework with improved reliability and coverage ([[ref]]([ref]))
- **Release Process**: Improved resiliency of the release process ([[ref]]([ref]))

## 📦 Dependencies

- Bump `rojopolis/spellcheck-github-actions` from 0.51.0 to 0.52.0 ([[ref]]([ref]))
- Bump `github/codeql-action` from 3 to 4 ([[ref]]([ref]))

## 👥 Contributors

We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

---

**Full Changelog**: [ref]


# 9.15.0 was accidentally released. Please use version 9.16.0 instead.

# 9.15.0-beta.3 (2025-09-26)

## Highlights
This beta release includes a pre-production version of processing push notifications and hitless upgrades.

# Changes

- chore: Update hash_commands.go ([[ref]]([ref]))

## 🚀 New Features

- feat: RESP3 notifications support & Hitless notifications handling ([[ref]]([ref]))

## 🐛 Bug Fixes

- fix: pipeline repeatedly sets the error ([[ref]]([ref]))

## 🧰 Maintenance

- chore(deps): bump rojopolis/spellcheck-github-actions from 0.51.0 to 0.52.0 ([[ref]]([ref]))
- feat(e2e-testing): maintnotifications e2e and refactor ([[ref]]([ref]))
- feat(tag.sh): Improved resiliency of the release process ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, and a contributor


# 9.15.0-beta.1 (2025-09-10)

## Highlights
This beta release includes a pre-production version of processing push notifications and hitless upgrades.

### Hitless Upgrades
Hitless upgrades is a major new feature that allows for zero-downtime upgrades in Redis clusters.
You can find more information in the [Hitless Upgrades documentation](https://code.example.com/redis/go-redis/tree/master/hitless).

# Changes

## 🚀 New Features
- [[ref]] & [[ref]] feat: RESP3 notifications support & Hitless notifications handling ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor


# 9.14.0 (2025-09-10)

## Highlights
- Added batch process method to the pipeline ([[ref]]([ref]))

# Changes

## 🚀 New Features

- Added batch process method to the pipeline ([[ref]]([ref]))

## 🐛 Bug Fixes

- fix: SetErr on Cmd if the command cannot be queued correctly in multi/exec ([[ref]]([ref]))

## 🧰 Maintenance

- Updates release drafter config to exclude dependabot ([[ref]]([ref]))
- chore(deps): bump actions/setup-go from 5 to 6 ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor and a contributor


# 9.13.0 (2025-09-03)

## Highlights
- Pipeliner expose queued commands ([[ref]]([ref]))
- Ensure that JSON.GET returns Nil response ([[ref]]([ref]))
- Fixes on Read and Write buffer sizes and UniversalOptions

## Changes
- Pipeliner expose queued commands ([[ref]]([ref]))
- fix(test): fix a timing issue in pubsub test ([[ref]]([ref]))
- Allow users to enable read-write splitting in failover mode. ([[ref]]([ref]))
- Set the read/write buffer size of the sentinel client to 4KiB ([[ref]]([ref]))

## 🚀 New Features

- fix(otel): register wait metrics ([[ref]]([ref]))
- Support subscriptions against cluster slave nodes ([[ref]]([ref]))
- Add wait metrics to otel ([[ref]]([ref]))
- Clean failing timeout implementation ([[ref]]([ref]))

## 🐛 Bug Fixes

- Do not assume that all non-IP hosts are loopbacks ([[ref]]([ref]))
- Ensure that JSON.GET returns Nil response ([[ref]]([ref]))

## 🧰 Maintenance

- fix(otel): register wait metrics ([[ref]]([ref]))
- fix(make test): Add default env in makefile ([[ref]]([ref]))
- Update the introduction to running tests in README.md ([[ref]]([ref]))
- test: Add comprehensive edge case tests for IncrByFloat command ([[ref]]([ref]))
- Set the default read/write buffer size of Redis connection to 32KiB ([[ref]]([ref]))
- Bumps test image to 8.2.1-pre ([[ref]]([ref]))
- fix UniversalOptions miss ReadBufferSize and WriteBufferSize options ([[ref]]([ref]))
- chore(deps): bump actions/checkout from 4 to 5 ([[ref]]([ref]))
- Removes dry run for stale issues policy ([[ref]]([ref]))
- Update otel metrics URL ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor


# 9.12.1 (2025-08-11)
## 🚀 Highlights
In the last version (9.12.0) the client introduced bigger write and read buffer sized. The default value we set was 512KiB.
However, users reported that this is too big for most use cases and can lead to high memory usage.
In this version the default value is changed to 256KiB. The `README.md` was updated to reflect the
correct default value and include a note that the default value can be changed.

## 🐛 Bug Fixes

- fix(options): Add buffer sizes to failover. Update README ([[ref]]([ref]))

## 🧰 Maintenance

- fix(options): Add buffer sizes to failover. Update README ([[ref]]([ref]))
- chore: update & fix otel example ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor and a contributor

# 9.12.0 (2025-08-05)

## 🚀 Highlights

- This release includes support for [Redis 8.2](https://redis.io/docs/latest/operate/oss_and_stack/stack-with-enterprise/release-notes/redisce/redisos-8.2-release-notes/).
- Introduces an experimental Query Builders for `FTSearch`, `FTAggregate` and other search commands.
- Adds support for `EPSILON` option in `FT.VSIM`.
- Includes bug fixes and improvements contributed by the community related to ring and [redisotel](https://code.example.com/redis/go-redis/tree/master/extra/redisotel).

## Changes
- Improve stale issue workflow ([[ref]]([ref]))
- chore(ci): Add 8.2 rc2 pre build for CI ([[ref]]([ref]))
- Added new stream commands ([[ref]]([ref]))
- feat: Add "skip_verify" to Sentinel ([[ref]]([ref]))
- fix: `errors.Join` requires Go 1.20 or later ([[ref]]([ref]))
- [ref] document quickstart examples ([[ref]]([ref]))
- feat(bitop): add support for the new bitop operations ([[ref]]([ref]))

## 🚀 New Features

- feat: recover addIdleConn may occur panic ([[ref]]([ref]))
- feat(ring): specify custom health check func via HeartbeatFn option ([[ref]]([ref]))
- Add Query Builder for RediSearch commands ([[ref]]([ref]))
- add configurable buffer sizes for Redis connections ([[ref]]([ref]))
- Add VAMANA vector type to RediSearch ([[ref]]([ref]))
- VSIM add `EPSILON` option ([[ref]]([ref]))
- Add closing support to otel metrics instrumentation ([[ref]]([ref]))

## 🐛 Bug Fixes

- fix(redisotel): fix buggy append in reportPoolStats ([[ref]]([ref]))
- fix(search): return results even if doc is empty ([[ref]]([ref]))
- [[ref]]: Ring.Pipelined return dial timeout error ([[ref]]([ref]))

## 🧰 Maintenance

- Merges stale issues jobs into one job with two steps ([[ref]]([ref]))
- improve code readability ([[ref]]([ref]))
- chore(release): 9.12.0-beta.1 ([[ref]]([ref]))
- [ref] time series doc examples ([[ref]]([ref]))
- Add VAMANA compression algorithm tests ([[ref]]([ref]))
- bumped redis 8.2 version used in the CI/CD ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor

## New Contributors
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])
* a contributor made their first contribution in [[ref]]([ref])

# 9.11.0 (2025-06-24)

## 🚀 Highlights

Fixes TxPipeline to work correctly in cluster scenarios, allowing execution of commands
only in the same slot.

# Changes

## 🚀 New Features

- Set cluster slot for `scan` commands, rather than random ([[ref]]([ref]))
- Add CredentialsProvider field to UniversalOptions ([[ref]]([ref]))
- feat(redisotel): add WithCallerEnabled option ([[ref]]([ref]))

## 🐛 Bug Fixes

- fix(txpipeline): keyless commands should take the slot of the keyed ([[ref]]([ref]))
- fix(loading): cache the loaded flag for slave nodes ([[ref]]([ref]))
- fix(txpipeline): should return error on multi/exec on multiple slots ([[ref]]([ref]))
- fix: check if the shard exists to avoid returning nil ([[ref]]([ref]))

## 🧰 Maintenance

- feat: optimize connection pool waitTurn ([[ref]]([ref]))
- chore(ci): update CI redis builds ([[ref]]([ref]))
- chore: remove a redundant method from `Ring`, `Client` and `ClusterClient` ([[ref]]([ref]))
- test: refactor TestBasicCredentials using table-driven tests ([[ref]]([ref]))
- perf: reduce unnecessary memory allocation operations ([[ref]]([ref]))
- fix: insert entry during iterating over a map ([[ref]]([ref]))
- [ref] probabilistic data type examples ([[ref]]([ref]))
- chore(deps): bump rojopolis/spellcheck-github-actions from 0.49.0 to 0.51.0 ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor, a contributor, [a contributor[bot]](https://github.com/apps/dependabot), a contributor, a contributor, a contributor, a contributor and [dependabot[bot]](https://github.com/apps/dependabot)

# 9.10.0 (2025-06-06)

## 🚀 Highlights

`go-redis` now supports [vector sets](https://redis.io/docs/latest/develop/data-types/vector-sets/). This data type is marked
as "in preview" in Redis and its support in `go-redis` is marked as experimental. You can find examples in the documentation and
in the `doctests` folder.

# Changes

## 🚀 New Features

- feat: support vectorset ([[ref]]([ref]))

## 🧰 Maintenance

- Add the missing NewFloatSliceResult for testing ([[ref]]([ref]))
- [ref] vector set examples ([[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

a contributor, a contributor, a contributor and a contributor



# 9.9.0 (2025-05-27)

## 🚀 Highlights
- **Token-based Authentication**: Added `StreamingCredentialsProvider` for dynamic credential updates (experimental)
  - Can be used with [go-redis-entraid](https://github.com/redis/go-redis-entraid) for Azure AD authentication
- **Connection Statistics**: Added connection waiting statistics for better monitoring
- **Failover Improvements**: Added `ParseFailoverURL` for easier failover configuration
- **Ring Client Enhancements**: Added shard access methods for better Pub/Sub management

## ✨ New Features
- Added `StreamingCredentialsProvider` for token-based authentication ([[ref]]([ref]))
  - Supports dynamic credential updates
  - Includes connection close hooks
  - Note: Currently marked as experimental
- Added `ParseFailoverURL` for parsing failover URLs ([[ref]]([ref]))
- Added connection waiting statistics ([[ref]]([ref]))
- Added new utility functions:
  - `ParseFloat` and `MustParseFloat` in public utils package ([[ref]]([ref]))
  - Unit tests for `Atoi`, `ParseInt`, `ParseUint`, and `ParseFloat` ([[ref]]([ref]))
- Added Ring client shard access methods:
  - `GetShardClients()` to retrieve all active shard clients
  - `GetShardClientForKey(key string)` to get the shard client for a specific key ([[ref]]([ref]))

## 🐛 Bug Fixes
- Fixed routing reads to loading slave nodes ([[ref]]([ref]))
- Added support for nil lag in XINFO GROUPS ([[ref]]([ref]))
- Fixed pool acquisition timeout issues ([[ref]]([ref]))
- Optimized unnecessary copy operations ([[ref]]([ref]))

## 📚 Documentation
- Updated documentation for XINFO GROUPS with nil lag support ([[ref]]([ref]))
- Added package-level comments for new features

## ⚡ Performance and Reliability
- Optimized `ReplaceSpaces` function ([[ref]]([ref]))
- Set default value for `Options.Protocol` in `init()` ([[ref]]([ref]))
- Exported pool errors for public consumption ([[ref]]([ref]))

## 🔧 Dependencies and Infrastructure
- Updated Redis CI to version 8.0.1 ([[ref]]([ref]))
- Updated spellcheck GitHub Actions ([[ref]]([ref]))
- Removed unused parameters ([[ref]]([ref]), [[ref]]([ref]))

## 🧪 Testing
- Added unit tests for pool acquisition timeout ([[ref]]([ref]))
- Added unit tests for utility functions ([[ref]]([ref]))

## 👥 Contributors

We would like to thank all the contributors who made this release possible:

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

## 📝 Changelog

For a complete list of changes, see the [full changelog]([ref]).

# 9.8.0 (2025-04-30)

## 🚀 Highlights
- **Redis 8 Support**: Full compatibility with Redis 8.0, including testing and CI integration
- **Enhanced Hash Operations**: Added support for new hash commands (`HGETDEL`, `HGETEX`, `HSETEX`) and `HSTRLEN` command
- **Search Improvements**: Enabled Search DIALECT 2 by default and added `CountOnly` argument for `FT.Search`

## ✨ New Features
- Added support for new hash commands: `HGETDEL`, `HGETEX`, `HSETEX` ([[ref]]([ref]))
- Added `HSTRLEN` command for hash operations ([[ref]]([ref]))
- Added `Do` method for raw query by single connection from `pool.Conn()` ([[ref]]([ref]))
- Prevent false-positive marshaling by treating zero time.Time as empty in isEmptyValue ([[ref]]([ref]))
- Added FailoverClusterClient support for Universal client ([[ref]]([ref]))
- Added support for cluster mode with `IsClusterMode` config parameter ([[ref]]([ref]))
- Added client name support in `HELLO` RESP handshake ([[ref]]([ref]))
- **Enabled Search DIALECT 2 by default** ([[ref]]([ref]))
- Added read-only option for failover configurations ([[ref]]([ref]))
- Added `CountOnly` argument for `FT.Search` to use `LIMIT 0 0` ([[ref]]([ref]))
- Added `DB` option support in `NewFailoverClusterClient` ([[ref]]([ref]))
- Added `nil` check for the options when creating a client ([[ref]]([ref]))

## 🐛 Bug Fixes
- Fixed `PubSub` concurrency safety issues ([[ref]]([ref]))
- Fixed panic caused when argument is `nil` ([[ref]]([ref]))
- Improved error handling when fetching master node from sentinels ([[ref]]([ref]))
- Fixed connection pool timeout issues and increased retries ([[ref]]([ref]))
- Fixed context cancellation error leading to connection spikes on Primary instances ([[ref]]([ref]))
- Fixed RedisCluster client to consider `MASTERDOWN` a retriable error ([[ref]]([ref]))
- Fixed tracing to show complete commands instead of truncated versions ([[ref]]([ref]))
- Fixed OpenTelemetry instrumentation to prevent multiple span reporting ([[ref]]([ref]))
- Fixed `FT.Search` Limit argument and added `CountOnly` argument for limit 0 0 ([[ref]]([ref]))
- Fixed missing command in interface ([[ref]]([ref]))
- Fixed slot calculation for `COUNTKEYSINSLOT` command ([[ref]]([ref]))
- Updated PubSub implementation with correct context ([[ref]]([ref]))

## 📚 Documentation
- Added hash search examples ([[ref]]([ref]))
- Fixed documentation comments ([[ref]]([ref]))
- Added `CountOnly` search example ([[ref]]([ref]))
- Added examples for list commands: `LLEN`, `LPOP`, `LPUSH`, `LRANGE`, `RPOP`, `RPUSH` ([[ref]]([ref]))
- Added `SADD` and `SMEMBERS` command examples ([[ref]]([ref]))
- Updated `README.md` to use Redis Discord guild ([[ref]]([ref]))
- Updated `HExpire` command documentation ([[ref]]([ref]))
- Featured OpenTelemetry instrumentation more prominently ([[ref]]([ref]))
- Updated `README.md` with additional information ([#310ce55]([ref]))

## ⚡ Performance and Reliability
- Bound connection pool background dials to configured dial timeout ([[ref]]([ref]))
- Ensured context isn't exhausted via concurrent query ([[ref]]([ref]))

## 🔧 Dependencies and Infrastructure
- Updated testing image to Redis 8.0-RC2 ([[ref]]([ref]))
- Enabled CI for Redis CE 8.0 ([[ref]]([ref]))
- Updated various dependencies:
  - Bumped golangci/golangci-lint-action from 6.5.0 to 7.0.0 ([[ref]]([ref]))
  - Bumped rojopolis/spellcheck-github-actions ([[ref]]([ref]))
  - Bumped golang.org/x/net in example/otel ([[ref]]([ref]))
- Migrated golangci-lint configuration to v2 format ([[ref]]([ref]))

## ⚠️ Breaking Changes
- **Enabled Search DIALECT 2 by default** ([[ref]]([ref]))
- Dropped RedisGears (Triggers and Functions) support ([[ref]]([ref]))
- Dropped FT.PROFILE command that was never enabled ([[ref]]([ref]))

## 🔒 Security
- Fixed network error handling on SETINFO (CVE-2025-29923) ([[ref]]([ref]))

## 🧪 Testing
- Added integration tests for Redis 8 behavior changes in Redis Search ([[ref]]([ref]))
- Added vector types INT8 and UINT8 tests ([[ref]]([ref]))
- Added test codes for search_commands.go ([[ref]]([ref]))
- Fixed example test sorting ([[ref]]([ref]))

## 👥 Contributors

We would like to thank all the contributors who made this release possible:

a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor


# Old Changelog
## Unreleased

### Changed

* `go-redis` won't skip span creation if the parent spans is not recording. ([[ref]]([ref]))
  Users can use the OpenTelemetry sampler to control the sampling behavior.
  For instance, you can use the `ParentBased(NeverSample())` sampler from `go.opentelemetry.io/otel/sdk/trace` to keep
  a similar behavior (drop orphan spans) of `go-redis` as before.

## [9.0.5]([ref]) (2023-05-29)


### Features

* Add ACL LOG ([[ref]]([ref])) ([31ba855]([ref]))
* add field protocol to setupClusterQueryParams ([[ref]]([ref])) ([840c25c]([ref]))
* add protocol option ([[ref]]([ref])) ([3917988]([ref]))



## [9.0.4]([ref]) (2023-05-01)


### Bug Fixes

* reader float parser ([[ref]]([ref])) ([46f2450]([ref]))


### Features

* add client info command ([[ref]]([ref])) ([b8c7317]([ref]))
* no longer verify HELLO error messages ([[ref]]([ref])) ([7b4f217]([ref]))
* read the structure to increase the judgment of the omitempty op… ([[ref]]([ref])) ([37c057b]([ref]))



## [9.0.3]([ref]) (2023-04-02)

### New Features

- feat(scan): scan time.Time sets the default decoding ([ref])
- Add support for CLUSTER LINKS command ([ref])
- Add support for acl dryrun command ([ref])
- Add support for COMMAND GETKEYS & COMMAND GETKEYSANDFLAGS ([ref])
- Add support for LCS Command ([ref])
- Add support for BZMPOP ([ref])
- Adding support for ZMPOP command ([ref])
- Add support for LMPOP ([ref])
- feat: remove pool unused fields ([ref])
- Expiretime and PExpireTime ([ref])
- Implement `FUNCTION` group of commands ([ref])
- feat(zadd): add ZAddLT and ZAddGT ([ref])
- Add: Support for COMMAND LIST command ([ref])
- Add support for BLMPOP ([ref])
- feat: check pipeline.Do to prevent confusion with Exec ([ref])
- Function stats, function kill, fcall and fcall_ro ([ref])
- feat: Add support for CLUSTER SHARDS command ([ref])
- feat(cmd): support for adding byte,bit parameters to the bitpos command ([ref])

### Fixed

- fix: eval api cmd.SetFirstKeyPos ([ref])
- fix: limit the number of connections created ([ref])
- fixed [ref]  v9 continue support dragonfly,  it's Hello command return "NOAUTH Authentication required" error ([ref])
- Fix for internal/hscan/structmap.go:89:23: undefined: reflect.Pointer ([ref])
- fix: group lag can be null ([ref])

### Maintenance

- Updating to the latest version of redis ([ref])
- Allowing for running tests on a port other than the fixed 6380 ([ref])
- redis 7.0.8 in tests ([ref])
- docs: Update redisotel example for v9 ([ref])
- chore: update go mod, Upgrade golang.org/x/net version to 0.7.0 ([ref])
- chore: add Chinese translation ([ref])
- chore(deps): bump github.com/bsm/gomega from 1.20.0 to 1.26.0 ([ref])
- chore(deps): bump github.com/bsm/ginkgo/v2 from 2.5.0 to 2.7.0 ([ref])
- chore(deps): bump actions/setup-go from 3 to 4 ([ref])
- docs: add instructions for the HSet api ([ref])
- docs: add reading lag field comment ([ref])
- test: update go mod before testing(go mod tidy) ([ref])
- docs: fix comment typo ([ref])
- test: remove testify ([ref])
- refactor: change ListElementCmd to KeyValuesCmd. ([ref])
- fix(appendArg): appendArg case special type ([ref])

## [9.0.2]([ref]) (2023-02-01)

### Features

* upgrade OpenTelemetry, use the new metrics API. ([[ref]]([ref])) ([e29e42c]([ref]))

## v9 2023-01-30

### Breaking

- Changed Pipelines to not be thread-safe any more.

### Added

- Added support for [RESP3](https://github.com/antirez/RESP3/blob/master/spec.md) protocol. It was
  contributed by a contributor who has done the majority of work in this release.
- Added `ContextTimeoutEnabled` option that controls whether the client respects context timeouts
  and deadlines. See
  [Redis Timeouts](https://redis.uptrace.dev/guide/go-redis-debugging.html#timeouts) for details.
- Added `ParseClusterURL` to parse URLs into `ClusterOptions`, for example,
  `redis://user:password@localhost:6789?dial_timeout=3&read_timeout=6s&addr=localhost:6790&addr=localhost:6791`.
- Added metrics instrumentation using `redisotel.IstrumentMetrics`. See
  [documentation](https://redis.uptrace.dev/guide/go-redis-monitoring.html)
- Added `redis.HasErrorPrefix` to help working with errors.

### Changed

- Removed asynchronous cancellation based on the context timeout. It was racy in v8 and is
  completely gone in v9.
- Reworked hook interface and added `DialHook`.
- Replaced `redisotel.NewTracingHook` with `redisotel.InstrumentTracing`. See
  [example](example/otel) and
  [documentation](https://redis.uptrace.dev/guide/go-redis-monitoring.html).
- Replaced `*redis.Z` with `redis.Z` since it is small enough to be passed as value without making
  an allocation.
- Renamed the option `MaxConnAge` to `ConnMaxLifetime`.
- Renamed the option `IdleTimeout` to `ConnMaxIdleTime`.
- Removed connection reaper in favor of `MaxIdleConns`.
- Removed `WithContext` since `context.Context` can be passed directly as an arg.
- Removed `Pipeline.Close` since there is no real need to explicitly manage pipeline resources and
  it can be safely reused via `sync.Pool` etc. `Pipeline.Discard` is still available if you want to
  reset commands for some reason.

### Fixed

- Improved and fixed pipeline retries.
- As usually, added support for more commands and fixed some bugs.
