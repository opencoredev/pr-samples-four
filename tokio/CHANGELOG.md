# 1.52.3 (May 8th, 2026)

### Fixed

* sync: fix underflow in mpsc channel `len()` ([[ref]])
* sync: notify receivers in mpsc `OwnedPermit::release()` method ([[ref]])
* sync: require that an `RwLock` has `max_readers != 0` ([[ref]])
* sync: return `Empty` from `try_recv()` when mpsc is closed with outstanding permits ([[ref]])

# 1.52.2 (May 4th, 2026)

This release reverts the LIFO slot stealing change introduced in 1.51.0
([[ref]]), due to [its performance impact][[ref]]. ([[ref]])

# 1.52.1 (April 16th, 2026)

## Fixed

- runtime: revert [[ref]] to fix [a regression][[ref]] that causes `spawn_blocking` to hang ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.52.0 (April 14th, 2026)

## Added

- io: `AioSource::register_borrowed` for I/O safety support ([[ref]])
- net: add `try_io` function to `unix::pipe` sender and receiver types ([[ref]])

## Added (unstable)

- runtime: `Builder::enable_eager_driver_handoff` setting enable eager hand off of the I/O and time drivers before polling tasks ([[ref]])
- taskdump: add `trace_with()` for customized task dumps ([[ref]])
- taskdump: allow `impl FnMut()` in `trace_with` instead of just `fn()` ([[ref]])
- fs: support `io_uring` in `AsyncRead` for `File` ([[ref]])

## Changed

- runtime: improve `spawn_blocking` scalability with sharded queue ([[ref]])
- runtime: use `compare_exchange_weak()` in worker queue ([[ref]])

## Fixed

- runtime: overflow second half of tasks when local queue is filled instead of first half ([[ref]])

## Documented

- docs: fix typo in `oneshot::Sender::send` docs ([[ref]])
- docs: hide #[tokio::main] attribute in the docs of `sync::watch` ([[ref]])
- net: add docs on `ConnectionRefused` errors with UDP sockets ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.51.3 (May 8th, 2026)

### Fixed

* sync: fix underflow in mpsc channel `len()` ([[ref]])
* sync: notify receivers in mpsc `OwnedPermit::release()` method ([[ref]])
* sync: require that an `RwLock` has `max_readers != 0` ([[ref]])
* sync: return `Empty` from `try_recv()` when mpsc is closed with outstanding permits ([[ref]])

# 1.51.2 (May 4th, 2026)

This release reverts the LIFO slot stealing change introduced in 1.51.0
([[ref]]), due to [its performance impact][[ref]]. ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.51.1 (April 8th, 2026)

### Fixed

- sync: fix semaphore reopens after forget ([[ref]])
- net: surface errors from `SO_ERROR` on `recv` for UDP sockets on Linux ([[ref]])

### Fixed (unstable)

- metrics: fix `worker_local_schedule_count` test ([[ref]])
- rt: do not leak fd when cancelling io\_uring open operation ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.51.0 (April 3rd, 2026)

### Added

- net: implement `get_peer_cred` on Hurd ([[ref]])
- runtime: add `tokio::runtime::worker_index()` ([[ref]])
- runtime: add runtime name ([[ref]])
- runtime: stabilize `LocalRuntime` ([[ref]])
- wasm: add wasm32-wasip2 networking support ([[ref]])

### Changed

- runtime: steal tasks from the LIFO slot ([[ref]])

### Fixed

- docs: do not show "Available on non-loom only." doc label ([[ref]])
- macros: improve overall macro hygiene ([[ref]])
- sync: fix `notify_waiters` priority in `Notify` ([[ref]])
- sync: fix panic in `Chan::recv_many` when called with non-empty vector on closed channel ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.50.0 (Mar 3rd, 2026)

### Added

- net: add `TcpStream::set_zero_linger` ([[ref]])
- rt: add `is_rt_shutdown_err` ([[ref]])

### Changed

- io: add optimizer hint that `memchr` returns in-bounds pointer ([[ref]])
- io: implement vectored writes for `write_buf` ([[ref]])
- runtime: panic when `event_interval` is set to 0 ([[ref]])
- runtime: shorten default thread name to fit in Linux limit ([[ref]])
- signal: remember the result of `SetConsoleCtrlHandler` ([[ref]])
- signal: specialize windows `Registry` ([[ref]])

### Fixed

- io: always cleanup `AsyncFd` registration list on deregister ([[ref]])
- macros: remove (most) local `use` declarations in `tokio::select!` ([[ref]])
- net: fix `GET_BUF_SIZE` constant for `target_os = "android"` ([[ref]])
- runtime: avoid redundant unpark in current_thread scheduler ([[ref]])
- runtime: don't park in `current_thread` if `before_park` defers waker ([[ref]])
- io: fix write readiness on ESP32 on short writes ([[ref]])
- runtime: wake deferred tasks before entering `block_in_place` ([[ref]])
- sync: drop rx waker when oneshot receiver is dropped ([[ref]])
- runtime: fix double increment of `num_idle_threads` on shutdown ([[ref]], [[ref]], [[ref]])

### Unstable

- fs: check for io-uring opcode support ([[ref]])
- runtime: avoid lock acquisition after uring init ([[ref]])

### Documented

- docs: update outdated unstable features section ([[ref]])
- io: clarify the behavior of `AsyncWriteExt::shutdown()` ([[ref]])
- io: explain how to flush stdout/stderr ([[ref]])
- io: fix incorrect and confusing `AsyncWrite` documentation ([[ref]])
- rt: clarify the documentation of `Runtime::spawn` ([[ref]])
- rt: fix missing quotation in docs ([[ref]])
- runtime: correct the default thread name in docs ([[ref]])
- runtime: fix `event_interval` doc ([[ref]])
- sync: clarify RwLock fairness documentation ([[ref]])
- sync: clarify that `recv` returns `None` once closed and no more messages ([[ref]])
- task: clarify when to use `spawn_blocking` vs dedicated threads ([[ref]])
- task: doc that task drops before `JoinHandle` completion ([[ref]])
- signal: guarantee that listeners never return `None` ([[ref]])
- task: fix task module feature flags in docs ([[ref]])
- task: fix two typos ([[ref]])
- task: improve the docs of `Builder::spawn_local` ([[ref]])
- time: add docs about auto-advance and when to use sleep ([[ref]])
- util: fix typo in docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.49.0 (January 3rd, 2026)

### Added

* net: add support for `TCLASS` option on IPv6 ([[ref]])
* runtime: stabilize `runtime::id::Id` ([[ref]])
* task: implement `Extend` for `JoinSet` ([[ref]])
* task: stabilize the `LocalSet::id()` ([[ref]])

### Changed

* net: deprecate `{TcpStream,TcpSocket}::set_linger` ([[ref]])

### Fixed

* macros: fix the hygiene issue of `join!` and `try_join!` ([[ref]])
* runtime: revert "replace manual vtable definitions with Wake" ([[ref]])
* sync: return `TryRecvError::Disconnected` from `Receiver::try_recv` after `Receiver::close` ([[ref]])
* task: remove unnecessary trait bounds on the `Debug` implementation ([[ref]])

### Unstable

* fs: handle `EINTR` in `fs::write` for io-uring ([[ref]])
* fs: support io-uring with `tokio::fs::read` ([[ref]])
* runtime: disable io-uring on `EPERM` ([[ref]])
* time: add alternative timer for better multicore scalability ([[ref]])

### Documented

* docs: fix a typos in `bounded.rs` and `park.rs` ([[ref]])
* io: add `SyncIoBridge` cross-references to `copy` and `copy_buf` ([[ref]])
* io: doc that `AsyncWrite` does not inherit from `std::io::Write` ([[ref]])
* metrics: clarify that `num_alive_tasks` is not strongly consistent ([[ref]])
* net: clarify the cancellation safety of the `TcpStream::peek` ([[ref]])
* net: clarify the drop behavior of `unix::OwnedWriteHalf` ([[ref]])
* net: clarify the platform-dependent backlog in `TcpSocket` docs ([[ref]])
* runtime: mention `LocalRuntime` in `new_current_thread` docs ([[ref]])
* sync: add missing period to `mpsc::Sender::try_send` docs ([[ref]])
* sync: clarify the cancellation safety of `oneshot::Receiver` ([[ref]])
* sync: improve the docs for the `errors` of mpsc ([[ref]])
* task: add example for `spawn_local` usage on local runtime ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.48.0 (October 14th, 2025)

The MSRV is increased to 1.71.

### Added

- fs: add `File::max_buf_size` ([[ref]])
- io: export `Chain` of `AsyncReadExt::chain` ([[ref]])
- net: add `SocketAddr::as_abstract_name` ([[ref]])
- net: add `TcpStream::quickack` and `TcpStream::set_quickack` ([[ref]])
- net: implement `AsRef<Self>` for `TcpStream` and `UnixStream` ([[ref]])
- task: add `LocalKey::try_get` ([[ref]])
- task: implement `Ord` for `task::Id` ([[ref]])

### Changed

- deps: bump windows-sys to version 0.61 ([[ref]])
- fs: preserve `max_buf_size` when cloning a `File` ([[ref]])
- macros: suppress `clippy::unwrap_in_result` in `#[tokio::main]` ([[ref]])
- net: remove `PollEvented` noise from Debug formats ([[ref]])
- process: upgrade `Command::spawn_with` to use `FnOnce` ([[ref]])
- sync: remove inner mutex in `SetOnce` ([[ref]])
- sync: use `UnsafeCell::get_mut` in `Mutex::get_mut` and `RwLock::get_mut` ([[ref]])
- time: reduce the generated code size of `Timeout<T>::poll` ([[ref]])

### Fixed

- macros: fix hygiene issue in `join!` and `try_join!` ([[ref]])
- net: fix copy/paste errors in udp peek methods ([[ref]])
- process: fix error when runtime is shut down on nightly-2025-10-12 ([[ref]])
- runtime: use release ordering in `wake_by_ref()` even if already woken ([[ref]])
- sync: close the `broadcast::Sender` in `broadcast::Sender::new()` ([[ref]])
- sync: fix implementation of unused `RwLock::try_*` methods ([[ref]])

### Unstable

- tokio: use cargo features instead of `--cfg` flags for `taskdump` and `io_uring` ([[ref]], [[ref]])
- fs: support `io_uring` in `fs::write` ([[ref]])
- fs: support `io_uring` with `File::open()` ([[ref]])
- fs: support `io_uring` with `OpenOptions` ([[ref]])
- macros: add `local` runtime flavor ([[ref]], [[ref]])

### Documented

- io: clarify the zero capacity case of `AsyncRead::poll_read` ([[ref]])
- io: fix typos in the docs of `AsyncFd` readiness guards ([[ref]])
- net: clarify socket gets closed on drop ([[ref]])
- net: clarify the behavior of `UCred::pid()` on Cygwin ([[ref]])
- net: clarify the supported platform of `set_reuseport()` and `reuseport()` ([[ref]])
- net: qualify that `SO_REUSEADDR` is only set on Unix ([[ref]])
- runtime: add guide for choosing between runtime types ([[ref]])
- runtime: clarify the behavior of `Handle::block_on` ([[ref]])
- runtime: clarify the edge case of `Builder::global_queue_interval()` ([[ref]])
- sync: clarify bounded channel panic behavior ([[ref]])
- sync: clarify the behavior of `tokio::sync::watch::Receiver` ([[ref]])
- sync: document cancel safety on `SetOnce::wait` ([[ref]])
- sync: fix the docs of `parking_lot` feature flag ([[ref]])
- sync: improve the docs of `UnboundedSender::send` ([[ref]])
- sync: improve the docs of `sync::watch` ([[ref]])
- sync: reword allocation failure paragraph in broadcast docs ([[ref]])
- task: clarify the behavior of several `spawn_local` methods ([[ref]])
- task: clarify the task ID reuse guarantees ([[ref]])
- task: improve the example of `poll_proceed` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.47.5 (May 7th, 2026)

### Fixed

* sync: fix underflow in mpsc channel `len()` ([[ref]])
* sync: notify receivers in mpsc `OwnedPermit::release()` method ([[ref]])
* sync: require that an `RwLock` has `max_readers != 0` ([[ref]])
* sync: return `Empty` from `try_recv()` when mpsc is closed with outstanding permits ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.47.4 (April 2nd, 2026)

### Fixed

* sync: fix panic in `Chan::recv_many` when called with non-empty vector on closed channel ([[ref]])

[[ref]]: [ref]

# 1.47.3 (January 3rd, 2026)

### Fixed

* sync: return `TryRecvError::Disconnected` from `Receiver::try_recv` after `Receiver::close` ([[ref]])

# 1.47.2 (October 14th, 2025)

### Fixed

- runtime: use release ordering in `wake_by_ref()` even if already woken ([[ref]])
- sync: close the `broadcast::Sender` in `broadcast::Sender::new()` ([[ref]])
- macros: fix hygiene issue in `join!` and `try_join!` ([[ref]])
- process: fix error when runtime is shut down on nightly-2025-10-12 ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.47.1 (August 1st, 2025)

### Fixed

- process: fix panic from spurious pidfd wakeup ([[ref]])
- sync: fix broken link of Python `asyncio.Event` in `SetOnce` docs ([[ref]])

[[ref]]: [ref]

# 1.47.0 (July 25th, 2025)

This release adds `poll_proceed` and `cooperative` to the `coop` module for
cooperative scheduling, adds `SetOnce` to the `sync` module which provides
similar functionality to [`std::sync::OnceLock`], and adds a new method
`sync::Notify::notified_owned()` which returns an `OwnedNotified` without
a lifetime parameter.

## Added

- coop: add `cooperative` and `poll_proceed` ([[ref]])
- sync: add `SetOnce` ([[ref]])
- sync: add `sync::Notify::notified_owned()` ([[ref]])

## Changed

- deps: upgrade windows-sys 0.52 → 0.59 ([[ref]])
- deps: update to socket2 v0.6 ([[ref]])
- sync: improve `AtomicWaker::wake` performance ([[ref]])

## Documented

- metrics: fix listed feature requirements for some metrics ([[ref]])
- runtime: improve safety comments of `Readiness<'_>` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.46.1 (July 4th, 2025)

This release fixes incorrect spawn locations in runtime task hooks for tasks
spawned using `tokio::spawn` rather than `Runtime::spawn`. This issue only
affected the spawn location in `TaskMeta::spawned_at`, and did not affect task
locations in Tracing events.

## Unstable

- runtime: add `TaskMeta::spawned_at` tracking where a task was spawned
  ([[ref]])

[[ref]]: [ref]

# 1.46.0 (July 2nd, 2025)

## Fixed

- net: fixed `TcpStream::shutdown` incorrectly returning an error on macOS ([[ref]])

## Added

- sync: `mpsc::OwnedPermit::{same_channel, same_channel_as_sender}` methods ([[ref]])
- macros: `biased` option for `join!` and `try_join!`, similar to `select!` ([[ref]])
- net: support for cygwin ([[ref]])
- net: support `pipe::OpenOptions::read_write` on Android ([[ref]])
- net: add `Clone` implementation for `net::unix::SocketAddr` ([[ref]])

## Changed

- runtime: eliminate unnecessary lfence while operating on `queue::Local<T>` ([[ref]])
- task: disallow blocking in `LocalSet::{poll,drop}` ([[ref]])

## Unstable

- runtime: add `TaskMeta::spawn_location` tracking where a task was spawned ([[ref]])
- runtime: removed borrow from `LocalOptions` parameter to `runtime::Builder::build_local` ([[ref]])

## Documented

- io: clarify behavior of seeking when `start_seek` is not used ([[ref]])
- io: document cancellation safety of `AsyncWriteExt::flush` ([[ref]])
- net: fix docs for `recv_buffer_size` method ([[ref]])
- net: fix broken link of `RawFd` in `TcpSocket` docs ([[ref]])
- net: update `AsRawFd` doc link to current Rust stdlib location ([[ref]])
- readme: fix double period in reactor description ([[ref]])
- runtime: add doc note that `on_*_task_poll` is unstable ([[ref]])
- sync: update broadcast docs on allocation failure ([[ref]])
- time: add a missing panic scenario of `time::advance` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.45.1 (May 24th, 2025)

This fixes a regression on the wasm32-unknown-unknown target, where code that
previously did not panic due to calls to `Instant::now()` started failing. This
is due to the stabilization of the first time-based metric.

### Fixed

- Disable time-based metrics on wasm32-unknown-unknown ([[ref]])

[[ref]]: [ref]

# 1.45.0 (May 5th, 2025)

### Added

- metrics: stabilize `worker_total_busy_duration`, `worker_park_count`, and
  `worker_unpark_count` ([[ref]], [[ref]])
- process: add `Command::spawn_with` ([[ref]])

### Changed

- io: do not require `Unpin` for some trait impls ([[ref]])
- rt: mark `runtime::Handle` as unwind safe ([[ref]])
- time: revert internal sharding implementation ([[ref]])

### Unstable

- rt: remove alt multi-threaded runtime ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]


# 1.44.2 (April 5th, 2025)

This release fixes a soundness issue in the broadcast channel. The channel
accepts values that are `Send` but `!Sync`. Previously, the channel called
`clone()` on these values without synchronizing. This release fixes the channel
by synchronizing calls to `.clone()` (Thanks Austin Bonander for finding and
reporting the issue).

### Fixed

- sync: synchronize `clone()` call in broadcast channel ([[ref]])

[[ref]]: [ref]

# 1.44.1 (March 13th, 2025)

### Fixed

- rt: skip defer queue in `block_in_place` context ([[ref]])

[[ref]]: [ref]

# 1.44.0 (March 7th, 2025)

This release changes the `from_std` method on sockets to panic if a blocking
socket is provided. We determined this change is not a breaking change as Tokio is not
intended to operate using blocking sockets. Doing so results in runtime hangs and
should be considered a bug. Accidentally passing a blocking socket to Tokio is one
of the most common user mistakes. If this change causes an issue for you, please
comment on [[ref]].

### Added

 - coop: add `task::coop` module ([[ref]])
 - process: add `Command::get_kill_on_drop()` ([[ref]])
 - sync: add `broadcast::Sender::closed` ([[ref]], [[ref]])
 - sync: add `broadcast::WeakSender` ([[ref]])
 - sync: add `oneshot::Receiver::is_empty()` ([[ref]])
 - sync: add `oneshot::Receiver::is_terminated()` ([[ref]])

### Fixed

 - fs: empty reads on `File` should not start a background read ([[ref]])
 - process: calling `start_kill` on exited child should not fail ([[ref]])
 - signal: fix `CTRL_CLOSE`, `CTRL_LOGOFF`, `CTRL_SHUTDOWN` on windows ([[ref]])
 - sync: properly handle panic during mpsc drop ([[ref]])

### Changes

 - runtime: clean up magic number in registration set ([[ref]])
 - coop: make coop yield using waker defer strategy ([[ref]])
 - macros: make `select!` budget-aware ([[ref]])
 - net: panic when passing a blocking socket to `from_std` ([[ref]])
 - io: clean up buffer casts ([[ref]])

### Changes to unstable APIs

 - rt: add before and after task poll callbacks ([[ref]])
 - tracing: make the task tracing API unstable public ([[ref]])

### Documented

 - docs: fix nesting of sections in top-level docs ([[ref]])
 - fs: rename symlink and hardlink parameter names ([[ref]])
 - io: swap reader/writer in simplex doc test ([[ref]])
 - macros: docs about `select!` alternatives ([[ref]])
 - net: rename the argument for `send_to` ([[ref]])
 - process: add example for reading `Child` stdout ([[ref]])
 - process: clarify `Child::kill` behavior ([[ref]])
 - process: fix grammar of the `ChildStdin` struct doc comment ([[ref]])
 - runtime: consistently use `worker_threads` instead of `core_threads` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.43.4 (January 3rd, 2026)

### Fixed

* sync: return `TryRecvError::Disconnected` from `Receiver::try_recv` after `Receiver::close` ([[ref]])

[[ref]]: [ref]

# 1.43.3 (October 14th, 2025)

### Fixed

- runtime: use release ordering in `wake_by_ref()` even if already woken ([[ref]])
- sync: close the `broadcast::Sender` in `broadcast::Sender::new()` ([[ref]])
- process: fix error when runtime is shut down on nightly-2025-10-12 ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.43.2 (August 1st, 2025)

### Fixed

- process: fix panic from spurious pidfd wakeup ([[ref]])

[[ref]]: [ref]

# 1.43.1 (April 5th, 2025)

This release fixes a soundness issue in the broadcast channel. The channel
accepts values that are `Send` but `!Sync`. Previously, the channel called
`clone()` on these values without synchronizing. This release fixes the channel
by synchronizing calls to `.clone()` (Thanks Austin Bonander for finding and
reporting the issue).

### Fixed

- sync: synchronize `clone()` call in broadcast channel ([[ref]])

[[ref]]: [ref]

# 1.43.0 (Jan 8th, 2025)

### Added

- net: add `UdpSocket::peek` methods ([[ref]])
- net: add support for Haiku OS ([[ref]])
- process: add `Command::into_std()` ([[ref]])
- signal: add `SignalKind::info` on illumos ([[ref]])
- signal: add support for realtime signals on illumos ([[ref]])

### Fixed

- io: don't call `set_len` before initializing vector in `Blocking` ([[ref]])
- macros: suppress `clippy::needless_return` in `#[tokio::main]` ([[ref]])
- runtime: fix thread parking on WebAssembly ([[ref]])

### Changes

- chore: use unsync loads for `unsync_load` ([[ref]])
- io: use `Buf::put_bytes` in `Repeat` read impl ([[ref]])
- task: drop the join waker of a task eagerly ([[ref]])

### Changes to unstable APIs

- metrics: improve flexibility of H2Histogram Configuration ([[ref]])
- taskdump: add accessor methods for backtrace ([[ref]])

### Documented

- io: clarify `ReadBuf::uninit` allows initialized buffers as well ([[ref]])
- net: fix ambiguity in `TcpStream::try_write_vectored` docs ([[ref]])
- runtime: fix `LocalRuntime` doc links ([[ref]])
- sync: extend documentation for `watch::Receiver::wait_for` ([[ref]])
- sync: fix typos in `OnceCell` docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.42.1 (April 8th, 2025)

This release fixes a soundness issue in the broadcast channel. The channel
accepts values that are `Send` but `!Sync`. Previously, the channel called
`clone()` on these values without synchronizing. This release fixes the channel
by synchronizing calls to `.clone()` (Thanks Austin Bonander for finding and
reporting the issue).

### Fixed

- sync: synchronize `clone()` call in broadcast channel ([[ref]])

[[ref]]: [ref]

# 1.42.0 (Dec 3rd, 2024)

### Added

- io: add `AsyncFd::{try_io, try_io_mut}` ([[ref]])

### Fixed

- io: avoid `ptr->ref->ptr` roundtrip in RegistrationSet ([[ref]])
- runtime: do not defer `yield_now` inside `block_in_place` ([[ref]])

### Changes

- io: simplify io readiness logic ([[ref]])

### Documented

- net: fix docs for `tokio::net::unix::{pid_t, gid_t, uid_t}` ([[ref]])
- time: fix a typo in `Instant` docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.41.1 (Nov 7th, 2024)

### Fixed

- metrics: fix bug with wrong number of buckets for the histogram ([[ref]])
- net: display `net` requirement for `net::UdpSocket` in docs ([[ref]])
- net: fix typo in `TcpStream` internal comment ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.41.0 (Oct 22nd, 2024)

### Added

- metrics: stabilize `global_queue_depth` ([[ref]], [[ref]])
- net: add conversions for unix `SocketAddr` ([[ref]])
- sync: add `watch::Sender::sender_count` ([[ref]])
- sync: add `mpsc::Receiver::blocking_recv_many` ([[ref]])
- task: stabilize `Id` apis ([[ref]], [[ref]])

### Added (unstable)

- metrics: add H2 Histogram option to improve histogram granularity ([[ref]])
- metrics: rename some histogram apis ([[ref]])
- runtime: add `LocalRuntime` ([[ref]])

### Changed

- runtime: box futures larger than 16k on release mode ([[ref]])
- sync: add `#[must_use]` to `Notified` ([[ref]])
- sync: make `watch` cooperative ([[ref]])
- sync: make `broadcast::Receiver` cooperative ([[ref]])
- task: add task size to tracing instrumentation ([[ref]])
- wasm: enable `cfg_fs` for `wasi` target ([[ref]])

### Fixed

- net: fix regression of abstract socket path in unix socket ([[ref]])

### Documented

- io: recommend `OwnedFd` with `AsyncFd` ([[ref]])
- io: document cancel safety of `AsyncFd` methods ([[ref]])
- macros: render more comprehensible documentation for `join` and `try_join` ([[ref]], [[ref]])
- net: fix swapped examples for `TcpSocket::set_nodelay` and `TcpSocket::nodelay` ([[ref]])
- sync: document runtime compatibility ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.40.0 (August 30th, 2024)

### Added

- io: add `util::SimplexStream` ([[ref]])
- process: stabilize `Command::process_group` ([[ref]])
- sync: add `{TrySendError,SendTimeoutError}::into_inner` ([[ref]])
- task: add `JoinSet::join_all` ([[ref]])

### Added (unstable)

- runtime: add `Builder::{on_task_spawn, on_task_terminate}` ([[ref]])

### Changed

- io: use vectored io for `write_all_buf` when possible ([[ref]])
- runtime: prevent niche-optimization to avoid triggering miri ([[ref]])
- sync: mark mpsc types as `UnwindSafe` ([[ref]])
- sync,time: make `Sleep` and `BatchSemaphore` instrumentation explicit roots ([[ref]])
- task: use `NonZeroU64` for `task::Id` ([[ref]])
- task: include panic message when printing `JoinError` ([[ref]])
- task: add `#[must_use]` to `JoinHandle::abort_handle` ([[ref]])
- time: eliminate timer wheel allocations ([[ref]])

### Documented

- docs: clarify that `[build]` section doesn't go in Cargo.toml ([[ref]])
- io: clarify zero remaining capacity case ([[ref]])
- macros: improve documentation for `select!` ([[ref]])
- sync: document mpsc channel allocation behavior ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.39.3 (August 17th, 2024)

This release fixes a regression where the unix socket api stopped accepting
the abstract socket namespace. ([[ref]])

[[ref]]: [ref]

# 1.39.2 (July 27th, 2024)

This release fixes a regression where the `select!` macro stopped accepting
expressions that make use of temporary lifetime extension. ([[ref]])

[[ref]]: [ref]

# 1.39.1 (July 23rd, 2024)

This release reverts "time: avoid traversing entries in the time wheel twice"
because it contains a bug. ([[ref]])

[[ref]]: [ref]

# 1.39.0 (July 23rd, 2024)

Yanked. Please use 1.39.1 instead.

- This release bumps the MSRV to 1.70. ([[ref]])
- This release upgrades to mio v1. ([[ref]])
- This release upgrades to windows-sys v0.52 ([[ref]])

### Added

- io: implement `AsyncSeek` for `Empty` ([[ref]])
- metrics: stabilize `num_alive_tasks` ([[ref]], [[ref]])
- process: add `Command::as_std_mut` ([[ref]])
- sync: add `watch::Sender::same_channel` ([[ref]])
- sync: add `{Receiver,UnboundedReceiver}::{sender_strong_count,sender_weak_count}` ([[ref]])
- sync: implement `Default` for `watch::Sender` ([[ref]])
- task: implement `Clone` for `AbortHandle` ([[ref]])
- task: stabilize `consume_budget` ([[ref]])

### Changed

- io: improve panic message of `ReadBuf::put_slice()` ([[ref]])
- io: read during write in `copy_bidirectional` and `copy` ([[ref]])
- runtime: replace `num_cpus` with `available_parallelism` ([[ref]])
- task: avoid stack overflow when passing large future to `block_on` ([[ref]])
- time: avoid traversing entries in the time wheel twice ([[ref]])
- time: support `IntoFuture` with `timeout` ([[ref]])
- macros: support `IntoFuture` with `join!` and `select!` ([[ref]])

### Fixed

- docs: fix docsrs builds with the fs feature enabled ([[ref]])
- io: only use short-read optimization on known-to-be-compatible platforms ([[ref]])
- time: fix overflow panic when using large durations with `Interval` ([[ref]])

### Added (unstable)

- macros: allow `unhandled_panic` behavior for `#[tokio::main]` and `#[tokio::test]` ([[ref]])
- metrics: add `spawned_tasks_count` ([[ref]])
- metrics: add `worker_park_unpark_count` ([[ref]])
- metrics: add worker thread id ([[ref]])

### Documented

- io: update `tokio::io::stdout` documentation ([[ref]])
- macros: typo fix in `join.rs` and `try_join.rs` ([[ref]])
- runtime: fix typo in `unhandled_panic` ([[ref]])
- task: document behavior of `JoinSet::try_join_next` when all tasks are running ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.38.2 (April 2nd, 2025)

This release fixes a soundness issue in the broadcast channel. The channel
accepts values that are `Send` but `!Sync`. Previously, the channel called
`clone()` on these values without synchronizing. This release fixes the channel
by synchronizing calls to `.clone()` (Thanks Austin Bonander for finding and
reporting the issue).

### Fixed

- sync: synchronize `clone()` call in broadcast channel ([[ref]])

[[ref]]: [ref]

# 1.38.1 (July 16th, 2024)

This release fixes the bug identified as ([[ref]]), which caused timers not
to fire when they should.

### Fixed

- time: update `wake_up` while holding all the locks of sharded time wheels ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.38.0 (May 30th, 2024)

This release marks the beginning of stabilization for runtime metrics. It
stabilizes `RuntimeMetrics::worker_count`. Future releases will continue to
stabilize more metrics.

### Added

- fs: add `File::create_new` ([[ref]])
- io: add `copy_bidirectional_with_sizes` ([[ref]])
- io: implement `AsyncBufRead` for `Join` ([[ref]])
- net: add Apple visionOS support ([[ref]])
- net: implement `Clone` for `NamedPipeInfo` ([[ref]])
- net: support QNX OS ([[ref]])
- sync: add `Notify::notify_last` ([[ref]])
- sync: add `mpsc::Receiver::{capacity,max_capacity}` ([[ref]])
- sync: add `split` method to the semaphore permit ([[ref]], [[ref]])
- task: add `tokio::task::join_set::Builder::spawn_blocking` ([[ref]])
- wasm: support rt-multi-thread with wasm32-wasi-preview1-threads ([[ref]])

### Changed

- macros: make `#[tokio::test]` append `#[test]` at the end of the attribute list ([[ref]])
- metrics: fix `blocking_threads` count ([[ref]])
- metrics: stabilize `RuntimeMetrics::worker_count` ([[ref]])
- runtime: move task out of the `lifo_slot` in `block_in_place` ([[ref]])
- runtime: panic if `global_queue_interval` is zero ([[ref]])
- sync: always drop message in destructor for oneshot receiver ([[ref]])
- sync: instrument `Semaphore` for task dumps ([[ref]])
- sync: use FIFO ordering when waking batches of wakers ([[ref]])
- task: make `LocalKey::get` work with Clone types ([[ref]])
- tests: update nix and mio-aio dev-dependencies ([[ref]])
- time: clean up implementation ([[ref]])
- time: lazily init timers on first poll ([[ref]])
- time: remove the `true_when` field in `TimerShared` ([[ref]])
- time: use sharding for timer implementation ([[ref]])

### Fixed

- taskdump: allow building taskdump docs on non-unix machines ([[ref]])
- time: check for overflow in `Interval::poll_tick` ([[ref]])
- sync: fix incorrect `is_empty` on mpsc block boundaries ([[ref]])

### Documented

- fs: rewrite file system docs ([[ref]])
- io: fix `stdin` documentation ([[ref]])
- io: fix obsolete reference in `ReadHalf::unsplit()` documentation ([[ref]])
- macros: render more comprehensible documentation for `select!` ([[ref]])
- net: add missing types to module docs ([[ref]])
- net: fix misleading `NamedPipeServer` example ([[ref]])
- sync: add examples for `SemaphorePermit`, `OwnedSemaphorePermit` ([[ref]])
- sync: document that `Barrier::wait` is not cancel safe ([[ref]])
- sync: explain relation between `watch::Sender::{subscribe,closed}` ([[ref]])
- task: clarify that you can't abort `spawn_blocking` tasks ([[ref]])
- task: fix a typo in doc of `LocalSet::run_until` ([[ref]])
- time: fix test-util requirement for pause and resume in docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.37.0 (March 28th, 2024)

### Added

- fs: add `set_max_buf_size` to `tokio::fs::File` ([[ref]])
- io: add `try_new` and `try_with_interest` to `AsyncFd` ([[ref]])
- sync: add `forget_permits` method to semaphore ([[ref]])
- sync: add `is_closed`, `is_empty`, and `len` to mpsc receivers ([[ref]])
- sync: add a `rwlock()` method to owned `RwLock` guards ([[ref]])
- sync: expose strong and weak counts of mpsc sender handles ([[ref]])
- sync: implement `Clone` for `watch::Sender` ([[ref]])
- task: add `TaskLocalFuture::take_value` ([[ref]])
- task: implement `FromIterator` for `JoinSet` ([[ref]])

### Changed

- io: make `io::split` use a mutex instead of a spinlock ([[ref]])

### Fixed

- docs: fix docsrs build without net feature ([[ref]])
- macros: allow select with only else branch ([[ref]])
- runtime: fix leaking registration entries when os registration fails ([[ref]])

### Documented

- io: document cancel safety of `AsyncBufReadExt::fill_buf` ([[ref]])
- io: document cancel safety of `AsyncReadExt`'s primitive read functions ([[ref]])
- runtime: add doc link from `Runtime` to `#[tokio::main]` ([[ref]])
- runtime: make the `enter` example deterministic ([[ref]])
- sync: add Semaphore example for limiting the number of outgoing requests ([[ref]])
- sync: fix missing period in broadcast docs ([[ref]])
- sync: mark `mpsc::Sender::downgrade` with `#[must_use]` ([[ref]])
- sync: reorder `const_new` before `new_with` ([[ref]])
- sync: update watch channel docs ([[ref]])
- task: fix documentation links ([[ref]])

### Changed (unstable)

- runtime: include task `Id` in taskdumps ([[ref]])
- runtime: panic if `unhandled_panic` is enabled when not supported ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.36.0 (February 2nd, 2024)

### Added

- io: add `tokio::io::Join` ([[ref]])
- io: implement `AsyncWrite` for `Empty` ([[ref]])
- net: add support for anonymous unix pipes ([[ref]])
- net: add `UnixSocket` ([[ref]])
- net: expose keepalive option on `TcpSocket` ([[ref]])
- sync: add `{Receiver,UnboundedReceiver}::poll_recv_many` ([[ref]])
- sync: add `Sender::{try_,}reserve_many` ([[ref]])
- sync: add `watch::Receiver::mark_unchanged` ([[ref]])
- task: add `JoinSet::try_join_next` ([[ref]])

### Changed

- io: make `copy` cooperative ([[ref]])
- io: make `repeat` and `sink` cooperative ([[ref]])
- io: simplify check for empty slice ([[ref]])
- process: use pidfd on Linux when available ([[ref]])
- sync: use AtomicBool in broadcast channel future ([[ref]])

### Documented

- io: clarify `clear_ready` docs ([[ref]])
- net: document that `*Fd` traits on `TcpSocket` are unix-only ([[ref]])
- sync: document FIFO behavior of `tokio::sync::Mutex` ([[ref]])
- chore: typographic improvements ([[ref]])
- runtime: remove obsolete comment ([[ref]])
- task: fix typo ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.35.1 (December 19, 2023)

This is a forward part of a change that was backported to 1.25.3.

### Fixed

- io: add budgeting to `tokio::runtime::io::registration::async_io` ([[ref]])

[[ref]]: [ref]

# 1.35.0 (December 8th, 2023)

### Added

- net: add Apple watchOS support ([[ref]])

### Changed

- io: drop the `Sized` requirements from `AsyncReadExt.read_buf` ([[ref]])
- runtime: make `Runtime` unwind safe ([[ref]])
- runtime: reduce the lock contention in task spawn ([[ref]])
- tokio: update nix dependency to 0.27.1 ([[ref]])

### Fixed

- chore: make `--cfg docsrs` work without net feature ([[ref]])
- chore: use relaxed load for `unsync_load` on miri ([[ref]])
- runtime: handle missing context on wake ([[ref]])
- taskdump: fix taskdump cargo config example ([[ref]])
- taskdump: skip notified tasks during taskdumps ([[ref]])
- tracing: avoid creating resource spans with current parent, use a None parent instead ([[ref]])
- tracing: make task span explicit root ([[ref]])

### Documented

- io: flush in `AsyncWriteExt` examples ([[ref]])
- runtime: document fairness guarantees and current behavior ([[ref]])
- task: document cancel safety of `LocalSet::run_until` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.34.0 (November 19th, 2023)

### Fixed

- io: allow `clear_readiness` after io driver shutdown ([[ref]])
- io: fix integer overflow in `take` ([[ref]])
- io: fix I/O resource hang ([[ref]])
- sync: fix `broadcast::channel` link ([[ref]])

### Changed

- macros: use `::core` qualified imports instead of `::std` inside `tokio::test` macro ([[ref]])

### Added

- fs: update cfg attr in `fs::read_dir` to include `aix` ([[ref]])
- sync: add `mpsc::Receiver::recv_many` ([[ref]])
- tokio: added vita target support ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.33.0 (October 9, 2023)

### Fixed

- io: mark `Interest::add` with `#[must_use]` ([[ref]])
- runtime: fix cache line size for RISC-V ([[ref]])
- sync: prevent lock poisoning in `watch::Receiver::wait_for` ([[ref]])
- task: fix `spawn_local` source location ([[ref]])

### Changed

- sync: use Acquire/Release orderings instead of SeqCst in `watch` ([[ref]])

### Added

- fs: add vectored writes to `tokio::fs::File` ([[ref]])
- io: add `Interest::remove` method ([[ref]])
- io: add vectored writes to `DuplexStream` ([[ref]])
- net: add Apple tvOS support ([[ref]])
- sync: add `?Sized` bound to `{MutexGuard,OwnedMutexGuard}::map` ([[ref]])
- sync: add `watch::Receiver::mark_unseen` ([[ref]], [[ref]], [[ref]])
- sync: add `watch::Sender::new` ([[ref]])
- sync: add const fn `OnceCell::from_value` ([[ref]])

### Removed

- remove unused `stats` feature ([[ref]])

### Documented

- add missing backticks in code examples ([[ref]], [[ref]])
- fix typos ([[ref]], [[ref]])
- process: document that `Child::wait` is cancel safe ([[ref]])
- sync: add examples for `Semaphore` ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]])
- sync: document that `broadcast` capacity is a lower bound ([[ref]])
- sync: document that `const_new` is not instrumented ([[ref]])
- sync: improve cancel-safety documentation for `mpsc::Sender::send` ([[ref]])
- sync: improve docs for `watch` channel ([[ref]])
- taskdump: render taskdump documentation on docs.rs ([[ref]])

### Unstable

- taskdump: fix potential deadlock ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.32.1 (December 19, 2023)

This is a forward part of a change that was backported to 1.25.3.

### Fixed

- io: add budgeting to `tokio::runtime::io::registration::async_io` ([[ref]])

[[ref]]: [ref]

# 1.32.0 (August 16, 2023)

### Fixed

- sync: fix potential quadratic behavior in `broadcast::Receiver` ([[ref]])

### Added

- process: stabilize `Command::raw_arg` ([[ref]])
- io: enable awaiting error readiness ([[ref]])

### Unstable

- rt(alt): improve scalability of alt runtime as the number of cores grows ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.31.0 (August 10, 2023)

### Fixed

* io: delegate `WriteHalf::poll_write_vectored` ([[ref]])

### Unstable

* rt(alt): fix memory leak in unstable next-gen scheduler prototype ([[ref]])
* rt: expose mean task poll time metric ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.30.0 (August 9, 2023)

This release bumps the MSRV of Tokio to 1.63. ([[ref]])

### Changed

- tokio: reduce LLVM code generation ([[ref]])
- io: support `--cfg mio_unsupported_force_poll_poll` flag ([[ref]])
- sync: make `const_new` methods always available ([[ref]])
- sync: avoid false sharing in mpsc channel ([[ref]])
- rt: pop at least one task from inject queue ([[ref]])

### Added

- sync: add `broadcast::Sender::new` ([[ref]])
- net: implement `UCred` for espidf ([[ref]])
- fs: add `File::options()` ([[ref]])
- time: implement extra reset variants for `Interval` ([[ref]])
- process: add `{ChildStd*}::into_owned_{fd, handle}` ([[ref]])

### Removed

- tokio: removed unused `tokio_*` cfgs ([[ref]])
- remove build script to speed up compilation ([[ref]])

### Documented

- sync: mention lagging in docs for `broadcast::send` ([[ref]])
- runtime: expand on sharing runtime docs ([[ref]])
- io: use vec in example for `AsyncReadExt::read_exact` ([[ref]])
- time: mark `Sleep` as `!Unpin` in docs ([[ref]])
- process: fix `raw_arg` not showing up in docs ([[ref]])

### Unstable

- rt: add runtime ID ([[ref]])
- rt: initial implementation of new threaded runtime ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.29.1 (June 29, 2023)

### Fixed

- rt: fix nesting two `block_in_place` with a `block_on` between ([[ref]])

[[ref]]: [ref]

# 1.29.0 (June 27, 2023)

Technically a breaking change, the `Send` implementation is removed from
`runtime::EnterGuard`. This change fixes a bug and should not impact most users.

### Breaking

- rt: `EnterGuard` should not be `Send` ([[ref]])

### Fixed

- fs: reduce blocking ops in `fs::read_dir` ([[ref]])
- rt: fix possible starvation ([[ref]], [[ref]])
- rt: fix stacked borrows issue in `JoinSet` ([[ref]])
- rt: panic if `EnterGuard` dropped incorrect order ([[ref]])
- time: do not overflow to signal value ([[ref]])
- fs: wait for in-flight ops before cloning `File` ([[ref]])

### Changed

- rt: reduce time to poll tasks scheduled from outside the runtime ([[ref]], [[ref]])

### Added

- net: add uds doc alias for unix sockets ([[ref]])
- rt: add metric for number of tasks ([[ref]])
- sync: implement more traits for channel errors ([[ref]])
- net: add nodelay methods on TcpSocket ([[ref]])
- sync: add `broadcast::Receiver::blocking_recv` ([[ref]])
- process: add `raw_arg` method to `Command` ([[ref]])
- io: support PRIORITY epoll events ([[ref]])
- task: add `JoinSet::poll_join_next` ([[ref]])
- net: add support for Redox OS ([[ref]])


### Unstable

- rt: add the ability to dump task backtraces ([[ref]], [[ref]], [[ref]], [[ref]])
- rt: instrument task poll times with a histogram ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.28.2 (May 28, 2023)

Forward ports 1.18.6 changes.

### Fixed

- deps: disable default features for mio ([[ref]])

[[ref]]: [ref]

# 1.28.1 (May 10th, 2023)

This release fixes a mistake in the build script that makes `AsFd`
implementations unavailable on Rust 1.63. ([[ref]])

[[ref]]: [ref]

# 1.28.0 (April 25th, 2023)

### Added

- io: add `AsyncFd::async_io` ([[ref]])
- io: impl BufMut for ReadBuf ([[ref]])
- net: add `recv_buf` for `UdpSocket` and `UnixDatagram` ([[ref]])
- sync: add `OwnedSemaphorePermit::semaphore` ([[ref]])
- sync: add `same_channel` to broadcast channel ([[ref]])
- sync: add `watch::Receiver::wait_for` ([[ref]])
- task: add `JoinSet::spawn_blocking` and `JoinSet::spawn_blocking_on` ([[ref]])

### Changed

- deps: update windows-sys to 0.48 ([[ref]])
- io: make `read_to_end` not grow unnecessarily ([[ref]])
- macros: make entrypoints more efficient ([[ref]])
- sync: improve Debug impl for `RwLock` ([[ref]])
- sync: reduce contention in `Notify` ([[ref]])

### Fixed

- net: support `get_peer_cred` on AIX ([[ref]])
- sync: avoid deadlocks in `broadcast` with custom wakers ([[ref]])

### Documented

- sync: fix typo in `Semaphore::MAX_PERMITS` ([[ref]])
- sync: fix typo in `tokio::sync::watch::Sender` docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.27.0 (March 27th, 2023)

This release bumps the MSRV of Tokio to 1.56. ([[ref]])

### Added

- io: add `async_io` helper method to sockets ([[ref]])
- io: add implementations of `AsFd`/`AsHandle`/`AsSocket` ([[ref]], [[ref]])
- net: add `UdpSocket::peek_sender()` ([[ref]])
- sync: add `RwLockWriteGuard::{downgrade_map, try_downgrade_map}` ([[ref]])
- task: add `JoinHandle::abort_handle` ([[ref]])

### Changed

- io: use `memchr` from `libc` ([[ref]])
- macros: accept path as crate rename in `#[tokio::main]` ([[ref]])
- macros: update to syn 2.0.0 ([[ref]])
- time: don't register for a wakeup when `Interval` returns `Ready` ([[ref]])

### Fixed

- fs: fuse std iterator in `ReadDir` ([[ref]])
- tracing: fix `spawn_blocking` location fields ([[ref]])
- time: clean up redundant check in `Wheel::poll()` ([[ref]])

### Documented

- macros: define cancellation safety ([[ref]])
- io: add details to docs of `tokio::io::copy[_buf]` ([[ref]])
- io: refer to `ReaderStream` and `StreamReader` in module docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.26.0 (March 1st, 2023)

### Fixed

- macros: fix empty `join!` and `try_join!` ([[ref]])
- sync: don't leak tracing spans in mutex guards ([[ref]])
- sync: drop wakers after unlocking the mutex in Notify ([[ref]])
- sync: drop wakers outside lock in semaphore ([[ref]])

### Added

- fs: add `fs::try_exists` ([[ref]])
- net: add types for named unix pipes ([[ref]])
- sync: add `MappedOwnedMutexGuard` ([[ref]])

### Changed

- chore: update windows-sys to 0.45 ([[ref]])
- net: use Message Read Mode for named pipes ([[ref]])
- sync: mark lock guards with `#[clippy::has_significant_drop]` ([[ref]])
- sync: reduce contention in watch channel ([[ref]])
- time: remove cache padding in timer entries ([[ref]])
- time: Improve `Instant::now()` perf with test-util ([[ref]])

### Internal Changes

- io: use `poll_fn` in `copy_bidirectional` ([[ref]])
- net: refactor named pipe builders to not use bitfields ([[ref]])
- rt: remove Arc from Clock ([[ref]])
- sync: make `notify_waiters` calls atomic ([[ref]])
- time: don't store deadline twice in sleep entries ([[ref]])

### Unstable

- metrics: add a new metric for budget exhaustion yields ([[ref]])

### Documented

- io: improve AsyncFd example ([[ref]])
- runtime: document the nature of the main future ([[ref]])
- runtime: remove extra period in docs ([[ref]])
- signal: updated Documentation for Signals ([[ref]])
- sync: add doc aliases for `blocking_*` methods ([[ref]])
- sync: fix docs for Send/Sync bounds in broadcast ([[ref]])
- sync: document drop behavior for channels ([[ref]])
- task: clarify what happens to spawned work during runtime shutdown ([[ref]])
- task: clarify `process::Command` docs ([[ref]])
- task: fix wording with 'unsend' ([[ref]])
- time: document immediate completion guarantee for timeouts ([[ref]])
- tokio: document supported platforms ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.25.3 (December 17th, 2023)

### Fixed
- io: add budgeting to `tokio::runtime::io::registration::async_io` ([[ref]])

[[ref]]: [ref]

# 1.25.2 (September 22, 2023)

Forward ports 1.20.6 changes.

### Changed

- io: use `memchr` from `libc` ([[ref]])

[[ref]]: [ref]

# 1.25.1 (May 28, 2023)

Forward ports 1.18.6 changes.

### Fixed

- deps: disable default features for mio ([[ref]])

[[ref]]: [ref]

# 1.25.0 (January 28, 2023)

### Fixed

- rt: fix runtime metrics reporting ([[ref]])

### Added

- sync: add `broadcast::Sender::len` ([[ref]])

### Changed

- fs: increase maximum read buffer size to 2MiB ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.24.2 (January 17, 2023)

Forward ports 1.18.5 changes.

### Fixed

- io: fix unsoundness in `ReadHalf::unsplit` ([[ref]])

[[ref]]: [ref]

# 1.24.1 (January 6, 2022)

This release fixes a compilation failure on targets without `AtomicU64` when using rustc older than 1.63. ([[ref]])

[[ref]]: [ref]

# 1.24.0 (January 5, 2022)

### Fixed
 - rt: improve native `AtomicU64` support detection ([[ref]])

### Added
 - rt: add configuration option for max number of I/O events polled from the OS
   per tick ([[ref]])
 - rt: add an environment variable for configuring the default number of worker
   threads per runtime instance ([[ref]])

### Changed
 - sync: reduce MPSC channel stack usage ([[ref]])
 - io: reduce lock contention in I/O operations  ([[ref]])
 - fs: speed up `read_dir()` by chunking operations ([[ref]])
 - rt: use internal `ThreadId` implementation ([[ref]])
 - test: don't auto-advance time when a `spawn_blocking` task is running ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.23.1 (January 4, 2022)

This release forward ports changes from 1.18.4.

### Fixed

- net: fix Windows named pipe server builder to maintain option when toggling
  pipe mode ([[ref]]).

[[ref]]: [ref]

# 1.23.0 (December 5, 2022)

### Fixed

 - net: fix Windows named pipe connect ([[ref]])
 - io: support vectored writes for `ChildStdin` ([[ref]])
 - io: fix `async fn ready()` false positive for OS-specific events ([[ref]])

 ### Changed
 - runtime: `yield_now` defers task until after driver poll ([[ref]])
 - runtime: reduce amount of codegen needed per spawned task ([[ref]])
 - windows: replace `winapi` dependency with `windows-sys` ([[ref]])

 [[ref]]: [ref]
 [[ref]]: [ref]
 [[ref]]: [ref]
 [[ref]]: [ref]
 [[ref]]: [ref]
 [[ref]]: [ref]

# 1.22.0 (November 17, 2022)

### Added
 - runtime: add `Handle::runtime_flavor` ([[ref]])
 - sync: add `Mutex::blocking_lock_owned` ([[ref]])
 - sync: add `Semaphore::MAX_PERMITS` ([[ref]])
 - sync: add `merge()` to semaphore permits ([[ref]])
 - sync: add `mpsc::WeakUnboundedSender` ([[ref]])

### Added (unstable)

 - process: add `Command::process_group` ([[ref]])
 - runtime: export metrics about the blocking thread pool ([[ref]])
 - task: add `task::id()` and `task::try_id()` ([[ref]])

### Fixed
 - macros: don't take ownership of futures in macros ([[ref]])
 - runtime: fix Stacked Borrows violation in `LocalOwnedTasks` ([[ref]])
 - runtime: mitigate ABA with 32-bit queue indices when possible ([[ref]])
 - task: wake local tasks to the local queue when woken by the same thread ([[ref]])
 - time: panic in release mode when `mark_pending` called illegally ([[ref]])
 - runtime: fix typo in expect message ([[ref]])
 - runtime: fix `unsync_load` on atomic types ([[ref]])
 - task: elaborate safety comments in task deallocation ([[ref]])
 - runtime: fix `LocalSet` drop in thread local ([[ref]])
 - net: remove libc type leakage in a public API ([[ref]])
 - runtime: update the alignment of `CachePadded` ([[ref]])

### Changed
 - io: make `tokio::io::copy` continue filling the buffer when writer stalls ([[ref]])
 - runtime: remove `coop::budget` from `LocalSet::run_until` ([[ref]])
 - sync: make `Notify` panic safe ([[ref]])

### Documented
 - io: fix doc for `write_i8` to use signed integers ([[ref]])
 - net: fix doc typos for TCP and UDP `set_tos` methods ([[ref]])
 - net: fix function name in `UdpSocket::recv` documentation ([[ref]])
 - sync: typo in `TryLockError` for `RwLock::try_write` ([[ref]])
 - task: document that spawned tasks execute immediately ([[ref]])
 - time: document return type of `timeout` ([[ref]])
 - time: document that `timeout` checks only before poll ([[ref]])
 - sync: specify return type of `oneshot::Receiver` in docs ([[ref]])

### Internal changes
 - runtime: use const `Mutex::new` for globals ([[ref]])
 - runtime: remove `Option` around `mio::Events` in io driver ([[ref]])
 - runtime: remove a conditional compilation clause ([[ref]])
 - runtime: remove a reference to internal time handle ([[ref]])
 - runtime: misc time driver cleanup ([[ref]])
 - runtime: move signal driver to runtime module ([[ref]])
 - runtime: signal driver now uses I/O driver directly ([[ref]])
 - runtime: start decoupling I/O driver and I/O handle ([[ref]])
 - runtime: switch `io::handle` refs with scheduler:Handle ([[ref]])
 - runtime: remove Arc from I/O driver ([[ref]])
 - runtime: use signal driver handle via `scheduler::Handle` ([[ref]])
 - runtime: move internal clock fns out of context ([[ref]])
 - runtime: remove `runtime::context` module ([[ref]])
 - runtime: keep driver cfgs in `driver.rs` ([[ref]])
 - runtime: add `runtime::context` to unify thread-locals ([[ref]])
 - runtime: rename some confusing internal variables/fns ([[ref]])
 - runtime: move `coop` mod into `runtime` ([[ref]])
 - runtime: move budget state to context thread-local ([[ref]])
 - runtime: move park logic into runtime module ([[ref]])
 - runtime: move `Runtime` into its own file ([[ref]])
 - runtime: unify entering a runtime with `Handle::enter` ([[ref]])
 - runtime: remove handle reference from each scheduler ([[ref]])
 - runtime: move `enter` into `context` ([[ref]])
 - runtime: combine context and entered thread-locals ([[ref]])
 - runtime: fix accidental unsetting of current handle ([[ref]])
 - runtime: move `CoreStage` methods to `Core` ([[ref]])
 - sync: name mpsc semaphore types ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.21.2 (September 27, 2022)

This release removes the dependency on the `once_cell` crate to restore the MSRV
of 1.21.x, which is the latest minor version at the time of release. ([[ref]])

[[ref]]: [ref]

# 1.21.1 (September 13, 2022)

### Fixed

- net: fix dependency resolution for socket2 ([[ref]])
- task: ignore failure to set TLS in `LocalSet` Drop ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.21.0 (September 2, 2022)

This release is the first release of Tokio to intentionally support WASM. The
`sync,macros,io-util,rt,time` features are stabilized on WASM. Additionally the
wasm32-wasi target is given unstable support for the `net` feature.

### Added

- net: add `device` and `bind_device` methods to TCP/UDP sockets ([[ref]])
- net: add `tos` and `set_tos` methods to TCP and UDP sockets ([[ref]])
- net: add security flags to named pipe `ServerOptions` ([[ref]])
- signal: add more windows signal handlers ([[ref]])
- sync: add `mpsc::Sender::max_capacity` method ([[ref]])
- sync: implement Weak version of `mpsc::Sender` ([[ref]])
- task: add `LocalSet::enter` ([[ref]])
- task: stabilize `JoinSet` and `AbortHandle` ([[ref]])
- tokio: add `track_caller` to public APIs ([[ref]], [[ref]], [[ref]])
- wasm: initial support for `wasm32-wasi` target ([[ref]])

### Fixed

- miri: improve miri compatibility by avoiding temporary references in `linked_list::Link` impls ([[ref]])
- signal: don't register write interest on signal pipe ([[ref]])
- sync: add `#[must_use]` to lock guards ([[ref]])
- sync: fix hang when calling `recv` on closed and reopened broadcast channel ([[ref]])
- task: propagate attributes on task-locals ([[ref]])

### Changed

- fs: change panic to error in `File::start_seek` ([[ref]])
- io: reduce syscalls in `poll_read` ([[ref]])
- process: use blocking threadpool for child stdio I/O ([[ref]])
- signal: make `SignalKind` methods const ([[ref]])

### Internal changes

- rt: extract `basic_scheduler::Config` ([[ref]])
- rt: move I/O driver into `runtime` module ([[ref]])
- rt: rename internal scheduler types ([[ref]])

### Documented

- chore: fix typos and grammar ([[ref]], [[ref]], [[ref]])
- io: fix typo in `AsyncSeekExt::rewind` docs ([[ref]])
- net: add documentation to `try_read()` for zero-length buffers ([[ref]])
- runtime: remove incorrect panic section for `Builder::worker_threads` ([[ref]])
- sync: doc of `watch::Sender::send` improved ([[ref]])
- task: add cancel safety docs to `JoinHandle` ([[ref]])
- task: expand on cancellation of `spawn_blocking` ([[ref]])
- time: clarify that the first tick of `Interval::tick` happens immediately ([[ref]])

### Unstable

- rt: add unstable option to disable the LIFO slot ([[ref]])
- task: fix incorrect signature in `Builder::spawn_on` ([[ref]])
- task: make `task::Builder::spawn*` methods fallible ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.20.6 (September 22, 2023)

This is a backport of a change from 1.27.0.

### Changed

- io: use `memchr` from `libc` ([[ref]])

[[ref]]: [ref]

# 1.20.5 (May 28, 2023)

Forward ports 1.18.6 changes.

### Fixed

- deps: disable default features for mio ([[ref]])

[[ref]]: [ref]

# 1.20.4 (January 17, 2023)

Forward ports 1.18.5 changes.

### Fixed

- io: fix unsoundness in `ReadHalf::unsplit` ([[ref]])

[[ref]]: [ref]

# 1.20.3 (January 3, 2022)

This release forward ports changes from 1.18.4.

### Fixed

- net: fix Windows named pipe server builder to maintain option when toggling
  pipe mode ([[ref]]).

[[ref]]: [ref]

# 1.20.2 (September 27, 2022)

This release removes the dependency on the `once_cell` crate to restore the MSRV
of the 1.20.x LTS release. ([[ref]])

[[ref]]: [ref]

# 1.20.1 (July 25, 2022)

### Fixed

- chore: fix version detection in build script ([[ref]])

[[ref]]: [ref]

# 1.20.0 (July 12, 2022)

### Added
- tokio: add `track_caller` to public APIs ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]])
- sync: Add `has_changed` method to `watch::Ref` ([[ref]])

### Changed

- time: remove `src/time/driver/wheel/stack.rs` ([[ref]])
- rt: clean up arguments passed to basic scheduler ([[ref]])
- net: be more specific about winapi features ([[ref]])
- tokio: use const initialized thread locals where possible ([[ref]])
- task: various small improvements to LocalKey ([[ref]])

### Documented

- fs: warn about performance pitfall ([[ref]])
- chore: fix spelling ([[ref]])
- sync: document spurious failures in oneshot ([[ref]])
- sync: add warning for watch in non-Send futures ([[ref]])
- chore: fix typo ([[ref]])

### Unstable

- joinset: rename `join_one` to `join_next` ([[ref]])
- rt: unhandled panic config for current thread rt ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.19.2 (June 6, 2022)

This release fixes another bug in `Notified::enable`. ([[ref]])

[[ref]]: [ref]

# 1.19.1 (June 5, 2022)

This release fixes a bug in `Notified::enable`. ([[ref]])

[[ref]]: [ref]

# 1.19.0 (June 3, 2022)

### Added

- runtime: add `is_finished` method for `JoinHandle` and `AbortHandle` ([[ref]])
- runtime: make global queue and event polling intervals configurable ([[ref]])
- sync: add `Notified::enable` ([[ref]])
- sync: add `watch::Sender::send_if_modified` ([[ref]])
- sync: add resubscribe method to broadcast::Receiver ([[ref]])
- net: add `take_error` to `TcpSocket` and `TcpStream` ([[ref]])

### Changed

- io: refactor out usage of Weak in the io handle ([[ref]])

### Fixed

- macros: avoid starvation in `join!` and `try_join!` ([[ref]])

### Documented

- runtime: clarify semantics of tasks outliving `block_on` ([[ref]])
- time: fix example for `MissedTickBehavior::Burst` ([[ref]])

### Unstable

- metrics: correctly update atomics in `IoDriverMetrics` ([[ref]])
- metrics: fix compilation with unstable, process, and rt, but without net ([[ref]])
- task: add `#[track_caller]` to `JoinSet`/`JoinMap` ([[ref]])
- task: add `Builder::{spawn_on, spawn_local_on, spawn_blocking_on}` ([[ref]])
- task: add `consume_budget` for cooperative scheduling ([[ref]])
- task: add `join_set::Builder` for configuring `JoinSet` tasks ([[ref]])
- task: update return value of `JoinSet::join_one` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.18.6 (May 28, 2023)

### Fixed

- deps: disable default features for mio ([[ref]])

[[ref]]: [ref]

# 1.18.5 (January 17, 2023)

### Fixed

- io: fix unsoundness in `ReadHalf::unsplit` ([[ref]])

[[ref]]: [ref]

# 1.18.4 (January 3, 2022)

### Fixed

- net: fix Windows named pipe server builder to maintain option when toggling
  pipe mode ([[ref]]).

[[ref]]: [ref]

# 1.18.3 (September 27, 2022)

This release removes the dependency on the `once_cell` crate to restore the MSRV
of the 1.18.x LTS release. ([[ref]])

[[ref]]: [ref]

# 1.18.2 (May 5, 2022)

Add missing features for the `winapi` dependency. ([[ref]])

[[ref]]: [ref]

# 1.18.1 (May 2, 2022)

The 1.18.0 release broke the build for targets without 64-bit atomics when
building with `tokio_unstable`. This release fixes that. ([[ref]])

[[ref]]: [ref]

# 1.18.0 (April 27, 2022)

This release adds a number of new APIs in `tokio::net`, `tokio::signal`, and
`tokio::sync`. In addition, it adds new unstable APIs to `tokio::task` (`Id`s
for uniquely identifying a task, and `AbortHandle` for remotely cancelling a
task), as well as a number of bugfixes.

### Fixed

- blocking: add missing `#[track_caller]` for `spawn_blocking` ([[ref]])
- macros: fix `select` macro to process 64 branches ([[ref]])
- net: fix `try_io` methods not calling Mio's `try_io` internally ([[ref]])
- runtime: recover when OS fails to spawn a new thread ([[ref]])

### Added

- net: add `UdpSocket::peer_addr` ([[ref]])
- net: add `try_read_buf` method for named pipes ([[ref]])
- signal: add `SignalKind` `Hash`/`Eq` impls and `c_int` conversion ([[ref]])
- signal: add support for signals up to `SIGRTMAX` ([[ref]])
- sync: add `watch::Sender::send_modify` method ([[ref]])
- sync: add `broadcast::Receiver::len` method ([[ref]])
- sync: add `watch::Receiver::same_channel` method ([[ref]])
- sync: implement `Clone` for `RecvError` types ([[ref]])

### Changed

- update `mio` to 0.8.1 ([[ref]])
- macros: rename `tokio::select!`'s internal `util` module ([[ref]])
- runtime: use `Vec::with_capacity` when building runtime ([[ref]])

### Documented

- improve docs for `tokio_unstable` ([[ref]])
- runtime: include more documentation for thread_pool/worker ([[ref]])
- runtime: update `Handle::current`'s docs to mention `EnterGuard` ([[ref]])
- time: clarify platform specific timer resolution ([[ref]])
- signal: document that `Signal::recv` is cancel-safe ([[ref]])
- sync: `UnboundedReceiver` close docs ([[ref]])

### Unstable

The following changes only apply when building with `--cfg tokio_unstable`:

- task: add `task::Id` type ([[ref]])
- task: add `AbortHandle` type for cancelling tasks in a `JoinSet` ([[ref]],
  [[ref]])
- task: fix missing `doc(cfg(...))` attributes for `JoinSet` ([[ref]])
- task: fix broken link in `AbortHandle` RustDoc ([[ref]])
- metrics: add initial IO driver metrics ([[ref]])


[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.17.0 (February 16, 2022)

This release updates the minimum supported Rust version (MSRV) to 1.49, the
`mio` dependency to v0.8, and the (optional) `parking_lot` dependency to v0.12.
Additionally, it contains several bug fixes, as well as internal refactoring and
performance improvements.

### Fixed

- time: prevent panicking in `sleep` with large durations ([[ref]])
- time: eliminate potential panics in `Instant` arithmetic on platforms where
  `Instant::now` is not monotonic ([[ref]])
- io: fix `DuplexStream` not participating in cooperative yielding ([[ref]])
- rt: fix potential double panic when dropping a `JoinHandle` ([[ref]])

### Changed

- update minimum supported Rust version to 1.49 ([[ref]])
- update `parking_lot` dependency to v0.12.0 ([[ref]])
- update `mio` dependency to v0.8 ([[ref]])
- rt: remove an unnecessary lock in the blocking pool ([[ref]])
- rt: remove an unnecessary enum in the basic scheduler ([[ref]])
- time: use bit manipulation instead of modulo to improve performance ([[ref]])
- net: use `std::future::Ready` instead of our own `Ready` future ([[ref]])
- replace deprecated `atomic::spin_loop_hint` with `hint::spin_loop` ([[ref]])
- fix miri failures in intrusive linked lists ([[ref]])

### Documented

- io: add an example for `tokio::process::ChildStdin` ([[ref]])

### Unstable

The following changes only apply when building with `--cfg tokio_unstable`:

- task: fix missing location information in `tracing` spans generated by
  `spawn_local` ([[ref]])
- task: add `JoinSet` for managing sets of tasks ([[ref]])
- metrics: fix compilation error on MIPS ([[ref]])
- metrics: fix compilation error on arm32v7 ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.16.1 (January 28, 2022)

This release fixes a bug in [[ref]] with the change [[ref]].

[[ref]]: [ref]
[[ref]]: [ref]

# 1.16.0 (January 27, 2022)

Fixes a soundness bug in `io::Take` ([[ref]]). The unsoundness is exposed when
leaking memory in the given `AsyncRead` implementation and then overwriting the
supplied buffer:

```rust
impl AsyncRead for Buggy {
    fn poll_read(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        buf: &mut ReadBuf<'_>
    ) -> Poll<Result<()>> {
      let new_buf = vec![0; 5].leak();
      *buf = ReadBuf::new(new_buf);
      buf.put_slice(b"hello");
      Poll::Ready(Ok(()))
    }
}
```

Also, this release includes improvements to the multi-threaded scheduler that
can increase throughput by up to 20% in some cases ([[ref]]).

### Fixed

- io: **soundness** don't expose uninitialized memory when using `io::Take` in edge case ([[ref]])
- fs: ensure `File::write` results in a `write` syscall when the runtime shuts down ([[ref]])
- process: drop pipe after child exits in `wait_with_output` ([[ref]])
- rt: improve error message when spawning a thread fails ([[ref]])
- rt: reduce false-positive thread wakups in the multi-threaded scheduler ([[ref]])
- sync: don't inherit `Send` from `parking_lot::*Guard` ([[ref]])

### Added

- net: `TcpSocket::linger()` and `set_linger()` ([[ref]])
- net: impl `UnwindSafe` for socket types ([[ref]])
- rt: impl `UnwindSafe` for `JoinHandle` ([[ref]])
- sync: `watch::Receiver::has_changed()` ([[ref]])
- sync: `oneshot::Receiver::blocking_recv()` ([[ref]])
- sync: `RwLock` blocking operations ([[ref]])

### Unstable

The following changes only apply when building with `--cfg tokio_unstable`

- rt: **breaking change** overhaul runtime metrics API ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.15.0 (December 15, 2021)

### Fixed

- io: add cooperative yielding support to `io::empty()` ([[ref]])
- time: make timeout robust against budget-depleting tasks ([[ref]])

### Changed

- update minimum supported Rust version to 1.46.

### Added

- time: add `Interval::reset()` ([[ref]])
- io: add explicit lifetimes to `AsyncFdReadyGuard` ([[ref]])
- process: add `Command::as_std()` ([[ref]])

### Added (unstable)

- tracing: instrument `tokio::sync` types ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.14.0 (November 15, 2021)

### Fixed

- macros: fix compiler errors when using `mut` patterns in `select!` ([[ref]])
- sync: fix a data race between `oneshot::Sender::send` and awaiting a
  `oneshot::Receiver` when the oneshot has been closed ([[ref]])
- sync: make `AtomicWaker` panic safe ([[ref]])
- runtime: fix basic scheduler dropping tasks outside a runtime context
  ([[ref]])

### Added

- stats: add `RuntimeStats::busy_duration_total` ([[ref]], [[ref]])

### Changed

- io: updated `copy` buffer size to match `std::io::copy` ([[ref]])

### Documented

-  io: rename buffer to file in doc-test ([[ref]])
-  sync: fix Notify example ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.13.1 (November 15, 2021)

### Fixed

- sync: fix a data race between `oneshot::Sender::send` and awaiting a
  `oneshot::Receiver` when the oneshot has been closed ([[ref]])

[[ref]]: [ref]

# 1.13.0 (October 29, 2021)

### Fixed

- sync: fix `Notify` to clone the waker before locking its waiter list ([[ref]])
- tokio: add riscv32 to non atomic64 architectures ([[ref]])

### Added

- net: add `poll_{recv,send}_ready` methods to `udp` and `uds_datagram` ([[ref]])
- net: add `try_*`, `readable`, `writable`, `ready`, and `peer_addr` methods to split halves ([[ref]])
- sync: add `blocking_lock` to `Mutex` ([[ref]])
- sync: add `watch::Sender::send_replace` ([[ref]], [[ref]])
- sync: expand `Debug` for `Mutex<T>` impl to unsized `T` ([[ref]])
- tracing: instrument time::Sleep ([[ref]])
- tracing: use structured location fields for spawned tasks ([[ref]])

### Changed

- io: add assert in `copy_bidirectional` that `poll_write` is sensible ([[ref]])
- macros: use qualified syntax when polling in `select!` ([[ref]])
- runtime: handle `block_on` wakeups better ([[ref]])
- task: allocate callback on heap immediately in debug mode ([[ref]])
- tokio: assert platform-minimum requirements at build time ([[ref]])

### Documented

- docs: conversion of doc comments to indicative mood ([[ref]])
- docs: add returning on the first error example for `try_join!` ([[ref]])
- docs: fixing broken links in `tokio/src/lib.rs` ([[ref]])
- signal: add example with background listener ([[ref]])
- sync: add more oneshot examples ([[ref]])
- time: document `Interval::tick` cancel safety ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.12.0 (September 21, 2021)

### Fixed

- mpsc: ensure `try_reserve` error is consistent with `try_send` ([[ref]])
- mpsc: use `spin_loop_hint` instead of `yield_now` ([[ref]])
- sync: make `SendError` field public ([[ref]])

### Added

- io: add POSIX AIO on FreeBSD ([[ref]])
- io: add convenience method `AsyncSeekExt::rewind` ([[ref]])
- runtime: add tracing span for `block_on` futures ([[ref]])
- runtime: callback when a worker parks and unparks ([[ref]])
- sync: implement `try_recv` for mpsc channels ([[ref]])

### Documented

- docs: clarify CPU-bound tasks on Tokio ([[ref]])
- mpsc: document spurious failures on `poll_recv` ([[ref]])
- mpsc: document that `PollSender` impls `Sink` ([[ref]])
- task: document non-guarantees of `yield_now` ([[ref]])
- time: document paused time details better ([[ref]], [[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.11.0 (August 31, 2021)

### Fixed

 - time: don't panic when Instant is not monotonic ([[ref]])
 - io: fix panic in `fill_buf` by not calling `poll_fill_buf` twice ([[ref]])

### Added

 - watch: add `watch::Sender::subscribe` ([[ref]])
 - process: add `from_std` to `ChildStd*` ([[ref]])
 - stats: initial work on runtime stats ([[ref]])

### Changed

 - tracing: change span naming to new console convention ([[ref]])
 - io: speed-up waking by using uninitialized array ([[ref]], [[ref]], [[ref]])

### Documented

 - time: make Sleep examples easier to find ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.10.1 (August 24, 2021)

### Fixed

 - runtime: fix leak in UnownedTask ([[ref]])

[[ref]]: [ref]

# 1.10.0 (August 12, 2021)

### Added

 - io: add `(read|write)_f(32|64)[_le]` methods ([[ref]])
 - io: add `fill_buf` and `consume` to `AsyncBufReadExt` ([[ref]])
 - process: add `Child::raw_handle()` on windows ([[ref]])

### Fixed

 - doc: fix non-doc builds with `--cfg docsrs` ([[ref]])
 - io: flush eagerly in `io::copy` ([[ref]])
 - runtime: a debug assert was sometimes triggered during shutdown ([[ref]])
 - sync: use `spin_loop_hint` instead of `yield_now` in mpsc ([[ref]])
 - tokio: the test-util feature depends on rt, sync, and time ([[ref]])

### Changes

 - runtime: reorganize parts of the runtime ([[ref]], [[ref]])
 - signal: make windows docs for signal module show up on unix builds ([[ref]])
 - task: quickly send task to heap on debug mode ([[ref]])

### Documented

 - io: document cancellation safety of `AsyncBufReadExt` ([[ref]])
 - sync: document when `watch::send` fails ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.9.0 (July 22, 2021)

### Added

 - net: allow customized I/O operations for `TcpStream` ([[ref]])
 - sync: add getter for the mutex from a guard ([[ref]])
 - task: expose nameable future for `TaskLocal::scope` ([[ref]])

### Fixed

 - Fix leak if output of future panics on drop ([[ref]])
 - Fix leak in `LocalSet` ([[ref]])

### Changes

 - runtime: reorganize parts of the runtime ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]])
 - sync: clean up `OnceCell` ([[ref]])
 - task: remove mutex in `JoinError` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.8.3 (July 26, 2021)

This release backports two fixes from 1.9.0

### Fixed

 - Fix leak if output of future panics on drop ([[ref]])
 - Fix leak in `LocalSet` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.8.2 (July 19, 2021)

Fixes a missed edge case from 1.8.1.

### Fixed

- runtime: drop canceled future on next poll ([[ref]])

[[ref]]: [ref]

# 1.8.1 (July 6, 2021)

Forward ports 1.5.1 fixes.

### Fixed

- runtime: remotely abort tasks on `JoinHandle::abort` ([[ref]])

[[ref]]: [ref]

# 1.8.0 (July 2, 2021)

### Added

- io: add `get_{ref,mut}` methods to `AsyncFdReadyGuard` and `AsyncFdReadyMutGuard` ([[ref]])
- io: efficient implementation of vectored writes for `BufWriter` ([[ref]])
- net: add ready/try methods to `NamedPipe{Client,Server}` ([[ref]], [[ref]])
- sync: add `watch::Receiver::borrow_and_update` ([[ref]])
- sync: implement `From<T>` for `OnceCell<T>` ([[ref]])
- time: allow users to specify Interval behavior when delayed ([[ref]])

### Added (unstable)

- rt: add `tokio::task::Builder` ([[ref]])

### Fixed

- net: handle HUP event with `UnixStream` ([[ref]])

### Documented

- doc: document cancellation safety ([[ref]])
- time: add wait alias to sleep ([[ref]])
- time: document auto-advancing behavior of runtime ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.7.2 (July 6, 2021)

Forward ports 1.5.1 fixes.

### Fixed

- runtime: remotely abort tasks on `JoinHandle::abort` ([[ref]])

[[ref]]: [ref]

# 1.7.1 (June 18, 2021)

### Fixed

- runtime: fix early task shutdown during runtime shutdown ([[ref]])

[[ref]]: [ref]

# 1.7.0 (June 15, 2021)

### Added

- net: add named pipes on windows ([[ref]])
- net: add `TcpSocket` from `std::net::TcpStream` conversion ([[ref]])
- sync: add `receiver_count` to `watch::Sender` ([[ref]])
- sync: export `sync::notify::Notified` future publicly ([[ref]])
- tracing: instrument task wakers ([[ref]])

### Fixed

- macros: suppress `clippy::default_numeric_fallback` lint in generated code ([[ref]])
- runtime: immediately drop new tasks when runtime is shut down ([[ref]])
- sync: deprecate unused `mpsc::RecvError` type ([[ref]])

### Documented

- io: clarify EOF condition for `AsyncReadExt::read_buf` ([[ref]])
- io: clarify limits on return values of `AsyncWrite::poll_write` ([[ref]])
- sync: add examples to Semaphore ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.6.3 (July 6, 2021)

Forward ports 1.5.1 fixes.

### Fixed

- runtime: remotely abort tasks on `JoinHandle::abort` ([[ref]])

[[ref]]: [ref]

# 1.6.2 (June 14, 2021)

### Fixes

- test: sub-ms `time:advance` regression introduced in 1.6 ([[ref]])

[[ref]]: [ref]

# 1.6.1 (May 28, 2021)

This release reverts [[ref]] because it doesn't work on some kernels due to
a kernel bug. ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.6.0 (May 14, 2021)

### Added

- fs: try doing a non-blocking read before punting to the threadpool ([[ref]])
- io: add `write_all_buf` to `AsyncWriteExt` ([[ref]])
- io: implement `AsyncSeek` for `BufReader`, `BufWriter`, and `BufStream` ([[ref]])
- net: support non-blocking vectored I/O ([[ref]])
- sync: add `mpsc::Sender::{reserve_owned, try_reserve_owned}` ([[ref]])
- sync: add a `MutexGuard::map` method that returns a `MappedMutexGuard` ([[ref]])
- time: add getter for Interval's period ([[ref]])

### Fixed

- io: wake pending writers on `DuplexStream` close ([[ref]])
- process: avoid redundant effort to reap orphan processes ([[ref]])
- signal: use `std::os::raw::c_int` instead of `libc::c_int` on public API ([[ref]])
- sync: preserve permit state in `notify_waiters` ([[ref]])
- task: update `JoinHandle` panic message ([[ref]])
- time: prevent `time::advance` from going too far ([[ref]])

### Documented

- net: hide `net::unix::datagram` module from docs ([[ref]])
- process: updated example ([[ref]])
- sync: `Barrier` doc should use task, not thread ([[ref]])
- task: update documentation on `block_in_place` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.5.1 (July 6, 2021)

### Fixed

- runtime: remotely abort tasks on `JoinHandle::abort` ([[ref]])

[[ref]]: [ref]

# 1.5.0 (April 12, 2021)

### Added

- io: add `AsyncSeekExt::stream_position` ([[ref]])
- io: add `AsyncWriteExt::write_vectored` ([[ref]])
- io: add a `copy_bidirectional` utility ([[ref]])
- net: implement `IntoRawFd` for `TcpSocket` ([[ref]])
- sync: add `OnceCell` ([[ref]])
- sync: add `OwnedRwLockReadGuard` and `OwnedRwLockWriteGuard` ([[ref]])
- sync: add `Semaphore::is_closed` ([[ref]])
- sync: add `mpsc::Sender::capacity` ([[ref]])
- sync: allow configuring `RwLock` max reads ([[ref]])
- task: add `sync_scope` for `LocalKey` ([[ref]])

### Fixed

- chore: try to avoid `noalias` attributes on intrusive linked list ([[ref]])
- rt: fix panic in `JoinHandle::abort()` when called from other threads ([[ref]])
- sync: don't panic in `oneshot::try_recv` ([[ref]])
- sync: fix notifications getting dropped on receiver drop ([[ref]])
- sync: fix `Semaphore` permit overflow calculation ([[ref]])

### Documented

- io: clarify requirements of `AsyncFd` ([[ref]])
- runtime: fix unclear docs for `{Handle,Runtime}::block_on` ([[ref]])
- sync: document that `Semaphore` is fair ([[ref]])
- sync: improve doc on blocking mutex ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.4.0 (March 20, 2021)

### Added

- macros: introduce biased argument for `select!` ([[ref]])
- runtime: add `Handle::block_on` ([[ref]])

### Fixed

- runtime: avoid unnecessary polling of `block_on` future ([[ref]])
- runtime: fix memory leak/growth when creating many runtimes ([[ref]])
- runtime: mark `EnterGuard` with `must_use` ([[ref]])

### Documented

- chore: mention fix for building docs in contributing guide ([[ref]])
- doc: add link to `PollSender` ([[ref]])
- doc: alias sleep to delay ([[ref]])
- sync: improve `Mutex` FIFO explanation ([[ref]])
- timer: fix double newline in module docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.3.0 (March 9, 2021)

### Added

- coop: expose an `unconstrained()` opt-out ([[ref]])
- net: add `into_std` for net types without it ([[ref]])
- sync: add `same_channel` method to `mpsc::Sender` ([[ref]])
- sync: add `{try_,}acquire_many_owned` to `Semaphore` ([[ref]])
- sync: add back `RwLockWriteGuard::map` and `RwLockWriteGuard::try_map` ([[ref]])

### Fixed

- sync: allow `oneshot::Receiver::close` after successful `try_recv` ([[ref]])
- time: do not panic on `timeout(Duration::MAX)` ([[ref]])

### Documented

- doc: doc aliases for pre-1.0 function names ([[ref]])
- io: fix typos ([[ref]])
- io: note the EOF behavior of `read_until` ([[ref]])
- io: update `AsyncRead::poll_read` doc ([[ref]])
- net: update `UdpSocket` splitting doc ([[ref]])
- runtime: add link to `LocalSet` on `new_current_thread` ([[ref]])
- runtime: update documentation of thread limits ([[ref]])
- sync: do not recommend `join_all` for `Barrier` ([[ref]])
- sync: documentation for `oneshot` ([[ref]])
- sync: rename `notify` to `notify_one` ([[ref]])
- time: fix typo in `Sleep` doc ([[ref]])
- time: sync `interval.rs` and `time/mod.rs` docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.2.0 (February 5, 2021)

### Added

- signal: make `Signal::poll_recv` method public ([[ref]])

### Fixed

- time: make `test-util` paused time fully deterministic ([[ref]])

### Documented

- sync: link to new broadcast and watch wrappers ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.1.1 (January 29, 2021)

Forward ports 1.0.3 fix.

### Fixed
- io: memory leak during shutdown ([[ref]]).

# 1.1.0 (January 22, 2021)

### Added

- net: add `try_read_buf` and `try_recv_buf` ([[ref]])
- mpsc: Add `Sender::try_reserve` function ([[ref]])
- sync: add `RwLock` `try_read` and `try_write` methods ([[ref]])
- io: add `ReadBuf::inner_mut` ([[ref]])

### Changed

- macros: improve `select!` error message ([[ref]])
- io: keep track of initialized bytes in `read_to_end` ([[ref]])
- runtime: consolidate errors for context missing ([[ref]])

### Fixed

- task: wake `LocalSet` on `spawn_local` ([[ref]])
- sync: fix panic in broadcast::Receiver drop ([[ref]])

### Documented
- stream: link to new `Stream` wrappers in `tokio-stream` ([[ref]])
- docs: mention that `test-util` feature is not enabled with full ([[ref]])
- process: add documentation to process::Child fields ([[ref]])
- io: clarify `AsyncFd` docs about changes of the inner fd ([[ref]])
- net: update datagram docs on splitting ([[ref]])
- time: document that `Sleep` is not `Unpin` ([[ref]])
- sync: add link to `PollSemaphore` ([[ref]])
- task: add `LocalSet` example ([[ref]])
- sync: improve bounded `mpsc` documentation ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.0.3 (January 28, 2021)

### Fixed
- io: memory leak during shutdown ([[ref]]).

[[ref]]: [ref]

# 1.0.2 (January 14, 2021)

### Fixed
- io: soundness in `read_to_end` ([[ref]]).

[[ref]]: [ref]

# 1.0.1 (December 25, 2020)

This release fixes a soundness hole caused by the combination of `RwLockWriteGuard::map`
and `RwLockWriteGuard::downgrade` by removing the `map` function. This is a breaking
change, but breaking changes are allowed under our semver policy when they are required
to fix a soundness hole. (See [this RFC][semver] for more.)

Note that we have chosen not to do a deprecation cycle or similar because Tokio 1.0.0 was
released two days ago, and therefore the impact should be minimal.

Due to the soundness hole, we have also yanked Tokio version 1.0.0.

### Removed

- sync: remove `RwLockWriteGuard::map` and `RwLockWriteGuard::try_map` ([[ref]])

### Fixed

- docs: remove stream feature from docs ([[ref]])

[semver]: https://github.com/rust-lang/rfcs/blob/master/text/1122-language-semver.md#soundness-changes
[[ref]]: [ref]
[[ref]]: [ref]

# 1.0.0 (December 23, 2020)

Commit to the API and long-term support.

### Fixed

- sync: spurious wakeup in `watch` ([[ref]]).

### Changed

- io: rename `AsyncFd::with_io()` to `try_io()` ([[ref]])
- fs: avoid OS specific `*Ext` traits in favor of conditionally defining the fn ([[ref]]).
- fs: `Sleep` is `!Unpin` ([[ref]]).
- net: pass `SocketAddr` by value ([[ref]]).
- net: `TcpStream::poll_peek` takes `ReadBuf` ([[ref]]).
- rt: rename `runtime::Builder::max_threads()` to `max_blocking_threads()` ([[ref]]).
- time: require `current_thread` runtime when calling `time::pause()` ([[ref]]).

### Removed

- remove `tokio::prelude` ([[ref]]).
- io: remove `AsyncFd::with_poll()` ([[ref]]).
- net: remove `{Tcp,Unix}Stream::shutdown()` in favor of `AsyncWrite::shutdown()` ([[ref]]).
- stream: move all stream utilities to `tokio-stream` until `Stream` is added to
  `std` ([[ref]]).
- sync: mpsc `try_recv()` due to unexpected behavior ([[ref]]).
- tracing: make unstable as `tracing-core` is not 1.0 yet ([[ref]]).

### Added

- fs: `poll_*` fns to `DirEntry` ([[ref]]).
- io: `poll_*` fns to `io::Lines`, `io::Split` ([[ref]]).
- io: `_mut` method variants to `AsyncFd` ([[ref]]).
- net: `poll_*` fns to `UnixDatagram` ([[ref]]).
- net: `UnixStream` readiness and non-blocking ops ([[ref]]).
- sync: `UnboundedReceiver::blocking_recv()` ([[ref]]).
- sync: `watch::Sender::borrow()` ([[ref]]).
- sync: `Semaphore::close()` ([[ref]]).
- sync: `poll_recv` fns to `mpsc::Receiver`, `mpsc::UnboundedReceiver` ([[ref]]).
- time: `poll_tick` fn to `time::Interval` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.6 (December 14, 2020)

### Fixed

- rt: fix deadlock in shutdown ([[ref]])
- rt: fix panic in task abort when off rt ([[ref]])
- sync: make `add_permits` panic with usize::MAX >> 3 permits ([[ref]])
- time: Fix race condition in timer drop ([[ref]])
- watch: fix spurious wakeup ([[ref]])

### Added

- example: add back udp-codec example ([[ref]])
- net: add `TcpStream::into_std` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.5 (November 30, 2020)

### Fixed

- rt: fix `shutdown_timeout(0)` ([[ref]]).
- time: fixed race condition with small sleeps ([[ref]]).

### Added

- io: `AsyncFd::with_interest()` ([[ref]]).
- signal: `CtrlC` stream on windows ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.4 (November 18, 2020)

### Fixed

- stream: `StreamMap` `Default` impl bound ([[ref]]).
- io: `AsyncFd::into_inner()` should deregister the FD ([[ref]]).

### Changed

- meta: `parking_lot` feature enabled with `full` ([[ref]]).

### Added

- io: `AsyncWrite` vectored writes ([[ref]]).
- net: TCP/UDP readiness and non-blocking ops ([[ref]], [[ref]], [[ref]]).
- net: TCP socket option (linger, send/recv buf size) ([[ref]], [[ref]]).
- net: PID field in `UCred` with solaris/illumos ([[ref]]).
- rt: `runtime::Handle` allows spawning onto a runtime ([[ref]]).
- sync: `Notify::notify_waiters()` ([[ref]]).
- sync: `acquire_many()`, `try_acquire_many()` to `Semaphore` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.3 (November 2, 2020)

Fixes a soundness hole by adding a missing `Send` bound to
`Runtime::spawn_blocking()`.

### Fixed

- rt: include missing `Send`, fixing soundness hole ([[ref]]).
- tracing: avoid huge trace span names ([[ref]]).

### Added

- net: `TcpSocket::reuseport()`, `TcpSocket::set_reuseport()` ([[ref]]).
- net: `TcpSocket::reuseaddr()` ([[ref]]).
- net: `TcpSocket::local_addr()` ([[ref]]).
- net: add pid to `UCred` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.2 (October 27, 2020)

Adds `AsyncFd` as a replacement for v0.2's `PollEvented`.

### Fixed

- io: fix a potential deadlock when shutting down the I/O driver ([[ref]]).
- sync: `RwLockWriteGuard::downgrade()` bug ([[ref]]).

### Added

- io: `AsyncFd` for receiving readiness events on raw FDs ([[ref]]).
- net: `poll_*` function on `UdpSocket` ([[ref]]).
- net: `UdpSocket::take_error()` ([[ref]]).
- sync: `oneshot::Sender::poll_closed()` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.1 (October 21, 2020)

This release fixes an use-after-free in the IO driver. Additionally, the `read_buf`
and `write_buf` methods have been added back to the IO traits, as the bytes crate
is now on track to reach version 1.0 together with Tokio.

### Fixed

- net: fix use-after-free ([[ref]]).
- fs: ensure buffered data is written on shutdown ([[ref]]).

### Added

- io: `copy_buf()` ([[ref]]).
- io: `AsyncReadExt::read_buf()`, `AsyncReadExt::write_buf()` for working with
  `Buf`/`BufMut` ([[ref]]).
- rt: `Runtime::spawn_blocking()` ([[ref]]).
- sync: `watch::Sender::is_closed()` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.0 (October 15, 2020)

This represents a 1.0 beta release. APIs are polished and future-proofed. APIs
not included for 1.0 stabilization have been removed.

Biggest changes are:

- I/O driver internal rewrite. The windows implementation includes significant
  changes.
- Runtime API is polished, especially with how it interacts with feature flag
  combinations.
- Feature flags are simplified
  - `rt-core` and `rt-util` are combined to `rt`
  - `rt-threaded` is renamed to `rt-multi-thread` to match builder API
  - `tcp`, `udp`, `uds`, `dns` are combined to `net`.
  - `parking_lot` is included with `full`

### Changes

- meta: Minimum supported Rust version is now 1.45.
- io: `AsyncRead` trait now takes `ReadBuf` in order to safely handle reading
  into uninitialized memory ([[ref]]).
- io: Internal I/O driver storage is now able to compact ([[ref]]).
- rt: `Runtime::block_on` now takes `&self` ([[ref]]).
- sync: `watch` reworked to decouple receiving a change notification from
  receiving the value ([[ref]], [[ref]]).
- sync: `Notify::notify` is renamed to `notify_one` ([[ref]]).
- process: `Child::kill` is now an `async fn` that cleans zombies ([[ref]]).
- sync: use `const fn` constructors as possible ([[ref]], [[ref]])
- signal: reduce cross-thread notification ([[ref]]).
- net: tcp,udp,uds types support operations with `&self` ([[ref]], [[ref]], [[ref]]).
- sync: blocking `mpsc` channel supports `send` with `&self` ([[ref]]).
- time: rename `delay_for` and `delay_until` to `sleep` and `sleep_until` ([[ref]]).
- io: upgrade to `mio` 0.7 ([[ref]]).
- io: `AsyncSeek` trait is tweaked ([[ref]]).
- fs: `File` operations take `&self` ([[ref]]).
- rt: runtime API, and `#[tokio::main]` macro polish ([[ref]])
- rt: `Runtime::enter` uses an RAII guard instead of a closure ([[ref]]).
- net: the `from_std` function on all sockets no longer sets socket into non-blocking mode ([[ref]])

### Added

- sync: `map` function to lock guards ([[ref]]).
- sync: `blocking_recv` and `blocking_send` fns to `mpsc` for use outside of Tokio ([[ref]]).
- rt: `Builder::thread_name_fn` for configuring thread names ([[ref]]).
- fs: impl `FromRawFd` and `FromRawHandle` for `File` ([[ref]]).
- process: `Child::wait` and `Child::try_wait` ([[ref]]).
- rt: support configuring thread keep-alive duration ([[ref]]).
- rt: `task::JoinHandle::abort` forcibly cancels a spawned task ([[ref]]).
- sync: `RwLock` write guard to read guard downgrading ([[ref]]).
- net: add `poll_*` functions that take `&self` to all net types ([[ref]])
- sync: `get_mut()` for `Mutex`, `RwLock` ([[ref]]).
- sync: `mpsc::Sender::closed()` waits for `Receiver` half to close ([[ref]]).
- sync: `mpsc::Sender::is_closed()` returns true if `Receiver` half is closed ([[ref]]).
- stream: `iter` and `iter_mut` to `StreamMap` ([[ref]]).
- net: implement `AsRawSocket` on windows ([[ref]]).
- net: `TcpSocket` creates a socket without binding or listening ([[ref]]).

### Removed

- io: vectored ops are removed from `AsyncRead`, `AsyncWrite` traits ([[ref]]).
- io: `mio` is removed from the public API. `PollEvented` and` Registration` are
  removed ([[ref]]).
- io: remove `bytes` from public API. `Buf` and `BufMut` implementation are
  removed ([[ref]]).
- time: `DelayQueue` is moved to `tokio-util` ([[ref]]).

### Fixed

- io: `stdout` and `stderr` buffering on windows ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.22 (July 21, 2020)

### Fixes

- docs: misc improvements ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]],
  [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]],
  [[ref]], [[ref]], [[ref]])
- rt: allow calls to `block_on` inside calls to `block_in_place` that are
  themselves inside `block_on` ([[ref]])
- net: fix non-portable behavior when dropping `TcpStream` `OwnedWriteHalf` ([[ref]])
- io: improve stack usage by allocating large buffers on directly on the heap
  ([[ref]])
- io: fix unsound pin projection in `AsyncReadExt::read_buf` and
  `AsyncWriteExt::write_buf` ([[ref]])
- io: fix unnecessary zeroing for `AsyncRead` implementors ([[ref]])
- io: Fix `BufReader` not correctly forwarding `poll_write_buf` ([[ref]])
- io: fix panic in `AsyncReadExt::read_line` ([[ref]])

### Changes

- coop: returning `Poll::Pending` no longer decrements the task budget ([[ref]])

### Added

- io: little-endian variants of `AsyncReadExt` and `AsyncWriteExt` methods
  ([[ref]])
- task: add [`tracing`] instrumentation to spawned tasks ([[ref]])
- sync: allow unsized types in `Mutex` and `RwLock` (via `default` constructors)
  ([[ref]])
- net: add `ToSocketAddrs` implementation for `&[SocketAddr]` ([[ref]])
- fs: add `OpenOptionsExt` for `OpenOptions` ([[ref]])
- fs: add `DirBuilder` ([[ref]])

[`tracing`]: https://crates.io/crates/tracing
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.21 (May 13, 2020)

### Fixes

- macros: disambiguate built-in `#[test]` attribute in macro expansion ([[ref]])
- rt: `LocalSet` and task budgeting ([[ref]]).
- rt: task budgeting with `block_in_place` ([[ref]]).
- sync: release `broadcast` channel memory without sending a value ([[ref]]).
- time: notify when resetting a `Delay` to a time in the past ([[ref]])

### Added

- io: `get_mut`, `get_ref`, and `into_inner` to `Lines` ([[ref]]).
- io: `mio::Ready` argument to `PollEvented` ([[ref]]).
- os: illumos support ([[ref]]).
- rt: `Handle::spawn_blocking` ([[ref]]).
- sync: `OwnedMutexGuard` for `Arc<Mutex<T>>` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.20 (April 28, 2020)

### Fixes

- sync: `broadcast` closing the channel no longer requires capacity ([[ref]]).
- rt: regression when configuring runtime with `max_threads` less than number of CPUs ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.19 (April 24, 2020)

### Fixes

- docs: misc improvements ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]]).
- rt: support `block_in_place` in more contexts ([[ref]], [[ref]]).
- stream: no panic in `merge()` and `chain()` when using `size_hint()` ([[ref]]).
- task: include visibility modifier when defining a task-local ([[ref]]).

### Added

- rt: `runtime::Handle::block_on` ([[ref]]).
- sync: owned `Semaphore` permit ([[ref]]).
- tcp: owned split ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.18 (April 12, 2020)

### Fixes

- task: `LocalSet` was incorrectly marked as `Send` ([[ref]])
- io: correctly report `WriteZero` failure in `write_int` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.17 (April 9, 2020)

### Fixes

- rt: bug in work-stealing queue ([[ref]])

### Changes

- rt: threadpool uses logical CPU count instead of physical by default ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.16 (April 3, 2020)

### Fixes

- sync: fix a regression where `Mutex`, `Semaphore`, and `RwLock` futures no
  longer implement `Sync` ([[ref]])
- fs: fix `fs::copy` not copying file permissions ([[ref]])

### Added

- time: added `deadline` method to `delay_queue::Expired` ([[ref]])
- io: added `StreamReader` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.15 (April 2, 2020)

### Fixes

- rt: fix queue regression ([[ref]]).

### Added

- sync: Add disarm to `mpsc::Sender` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.14 (April 1, 2020)

### Fixes

- rt: concurrency bug in scheduler ([[ref]]).
- rt: concurrency bug with shell runtime ([[ref]]).
- test-util: correct pause/resume of time ([[ref]]).
- time: `DelayQueue` correct wakeup after `insert` ([[ref]]).

### Added

- io: impl `RawFd`, `AsRawHandle` for std io types ([[ref]]).
- rt: automatic cooperative task yielding ([[ref]], [[ref]], [[ref]]).
- sync: `RwLock::into_inner` ([[ref]]).

### Changed

- sync: semaphore, mutex internals rewritten to avoid allocations ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.13 (February 28, 2020)

### Fixes

- macros: unresolved import in `pin!` ([[ref]]).

[[ref]]: [ref]

# 0.2.12 (February 27, 2020)

### Fixes

- net: `UnixStream::poll_shutdown` should call `shutdown(Write)` ([[ref]]).
- process: Wake up read and write on `EPOLLERR` ([[ref]]).
- rt: potential deadlock when using `block_in_place` and shutting down the
  runtime ([[ref]]).
- rt: only detect number of CPUs if `core_threads` not specified ([[ref]]).
- sync: reduce `watch::Receiver` struct size ([[ref]]).
- time: succeed when setting delay of `$MAX-1` ([[ref]]).
- time: avoid having to poll `DelayQueue` after inserting new delay ([[ref]]).

### Added

- macros: `pin!` variant that assigns to identifier and pins ([[ref]]).
- net: impl `Stream` for `Listener` types ([[ref]]).
- rt: `Runtime::shutdown_timeout` waits for runtime to shutdown for specified
  duration ([[ref]]).
- stream: `StreamMap` merges streams and can insert / remove streams at
  runtime ([[ref]]).
- stream: `StreamExt::skip()` skips a fixed number of items ([[ref]]).
- stream: `StreamExt::skip_while()` skips items based on a predicate ([[ref]]).
- sync: `Notify` provides basic `async` / `await` task notification ([[ref]]).
- sync: `Mutex::into_inner` retrieves guarded data ([[ref]]).
- sync: `mpsc::Sender::send_timeout` sends, waiting for up to specified duration
  for channel capacity ([[ref]]).
- time: impl `Ord` and `Hash` for `Instant` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.11 (January 27, 2020)

### Fixes

- docs: misc fixes and tweaks ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]]).
- macros: handle generics in `#[tokio::main]` method ([[ref]]).
- sync: `broadcast` potential lost notifications ([[ref]]).
- rt: improve "no runtime" panic messages ([[ref]]).

### Added

- optional support for using `parking_lot` internally ([[ref]]).
- fs: `fs::copy`, an async version of `std::fs::copy` ([[ref]]).
- macros: `select!` waits for the first branch to complete ([[ref]]).
- macros: `join!` waits for all branches to complete ([[ref]]).
- macros: `try_join!` waits for all branches to complete or the first error ([[ref]]).
- macros: `pin!` pins a value to the stack ([[ref]]).
- net: `ReadHalf::poll()` and `ReadHalf::poll_peak` ([[ref]])
- stream: `StreamExt::timeout()` sets a per-item max duration ([[ref]]).
- stream: `StreamExt::fold()` applies a function, producing a single value. ([[ref]]).
- sync: impl `Eq`, `PartialEq` for `oneshot::RecvError` ([[ref]]).
- task: methods for inspecting the `JoinError` cause ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.10 (January 21, 2020)

### Fixes

- `#[tokio::main]` when `rt-core` feature flag is not enabled ([[ref]]).
- remove `AsyncBufRead` from `BufStream` impl block ([[ref]]).
- potential undefined behavior when implementing `AsyncRead` incorrectly ([[ref]]).

### Added

- `BufStream::with_capacity` ([[ref]]).
- impl `From` and `Default` for `RwLock` ([[ref]]).
- `io::ReadHalf::is_pair_of` checks if provided `WriteHalf` is for the same
  underlying object ([[ref]], [[ref]]).
- `runtime::Handle::try_current()` returns a handle to the current runtime ([[ref]]).
- `stream::empty()` returns an immediately ready empty stream ([[ref]]).
- `stream::once(val)` returns a stream that yields a single value: `val` ([[ref]]).
- `stream::pending()` returns a stream that never becomes ready ([[ref]]).
- `StreamExt::chain()` sequences a second stream after the first completes ([[ref]]).
- `StreamExt::collect()` transform a stream into a collection ([[ref]]).
- `StreamExt::fuse` ends the stream after the first `None` ([[ref]]).
- `StreamExt::merge` combines two streams, yielding values as they become ready ([[ref]]).
- Task-local storage ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.9 (January 9, 2020)

### Fixes

- `AsyncSeek` impl for `File` ([[ref]]).
- rt: shutdown deadlock in `threaded_scheduler` ([[ref]], [[ref]]).
- rt: memory ordering when dropping `JoinHandle` ([[ref]]).
- docs: misc API documentation fixes and improvements.

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.8 (January 7, 2020)

### Fixes

- depend on new version of `tokio-macros`.

# 0.2.7 (January 7, 2020)

### Fixes

- potential deadlock when dropping `basic_scheduler` Runtime.
- calling `spawn_blocking` from within a `spawn_blocking` ([[ref]]).
- storing a `Runtime` instance in a thread-local ([[ref]]).
- miscellaneous documentation fixes.
- rt: fix `Waker::will_wake` to return true when tasks match ([[ref]]).
- test-util: `time::advance` runs pending tasks before changing the time ([[ref]]).

### Added

- `net::lookup_host` maps a `T: ToSocketAddrs` to a stream of `SocketAddrs` ([[ref]]).
- `process::Child` fields are made public to match `std` ([[ref]]).
- impl `Stream` for `sync::broadcast::Receiver` ([[ref]]).
- `sync::RwLock` provides an asynchronous read-write lock ([[ref]]).
- `runtime::Handle::current` returns the handle for the current runtime ([[ref]]).
- `StreamExt::filter` filters stream values according to a predicate ([[ref]]).
- `StreamExt::filter_map` simultaneously filter and map stream values ([[ref]]).
- `StreamExt::try_next` convenience for streams of `Result<T, E>` ([[ref]]).
- `StreamExt::take` limits a stream to a specified number of values ([[ref]]).
- `StreamExt::take_while` limits a stream based on a predicate ([[ref]]).
- `StreamExt::all` tests if every element of the stream matches a predicate ([[ref]]).
- `StreamExt::any` tests if any element of the stream matches a predicate ([[ref]]).
- `task::LocalSet.await` runs spawned tasks until the set is idle ([[ref]]).
- `time::DelayQueue::len` returns the number entries in the queue ([[ref]]).
- expose runtime options from the `#[tokio::main]` and `#[tokio::test]` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.6 (December 19, 2019)

### Fixes

- `fs::File::seek` API regression ([[ref]]).

[[ref]]: [ref]

# 0.2.5 (December 18, 2019)

### Added

- `io::AsyncSeek` trait ([[ref]]).
- `Mutex::try_lock` ([[ref]])
- `mpsc::Receiver::try_recv` and `mpsc::UnboundedReceiver::try_recv` ([[ref]]).
- `writev` support for `TcpStream` ([[ref]]).
- `time::throttle` for throttling streams ([[ref]]).
- implement `Stream` for `time::DelayQueue` ([[ref]]).
- `sync::broadcast` provides a fan-out channel ([[ref]]).
- `sync::Semaphore` provides an async semaphore ([[ref]]).
- `stream::StreamExt` provides stream utilities ([[ref]]).

### Fixes

- deadlock risk while shutting down the runtime ([[ref]]).
- panic while shutting down the runtime ([[ref]]).
- `sync::MutexGuard` debug output ([[ref]]).
- misc doc improvements ([[ref]], [[ref]], [[ref]], [[ref]]).

### Changes

- runtime threads are configured with `runtime::Builder::core_threads` and
  `runtime::Builder::max_threads`. `runtime::Builder::num_threads` is
  deprecated ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.4 (December 6, 2019)

### Fixes

- `sync::Mutex` deadlock when `lock()` future is dropped early ([[ref]]).

[[ref]]: [ref]

# 0.2.3 (December 6, 2019)

### Added

- read / write integers using `AsyncReadExt` and `AsyncWriteExt` ([[ref]]).
- `read_buf` / `write_buf` for reading / writing `Buf` / `BufMut` ([[ref]]).
- `TcpStream::poll_peek` - pollable API for performing TCP peek ([[ref]]).
- `sync::oneshot::error::TryRecvError` provides variants to detect the error
  kind ([[ref]]).
- `LocalSet::block_on` accepts `!'static` task ([[ref]]).
- `task::JoinError` is now `Sync` ([[ref]]).
- impl conversions between `tokio::time::Instant` and
  `std::time::Instant` ([[ref]]).

### Fixes

- calling `spawn_blocking` after runtime shutdown ([[ref]]).
- `LocalSet` drop infinite loop ([[ref]]).
- `LocalSet` hang under load ([[ref]]).
- improved documentation ([[ref]], [[ref]], [[ref]], [[ref]], [[ref]], [[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.2 (November 29, 2019)

### Fixes

- scheduling with `basic_scheduler` ([[ref]]).
- update `spawn` panic message to specify that a task scheduler is required ([[ref]]).
- API docs example for `runtime::Builder` to include a task scheduler ([[ref]]).
- general documentation ([[ref]]).
- building on illumos/solaris ([[ref]]).
- panic when dropping `LocalSet` ([[ref]]).
- API docs mention the required Cargo features for `Builder::{basic, threaded}_scheduler` ([[ref]]).

### Added

- impl `Stream` for `signal::unix::Signal` ([[ref]]).
- API docs for platform specific behavior of `signal::ctrl_c` and `signal::unix::Signal` ([[ref]]).
- API docs for `signal::unix::Signal::{recv, poll_recv}` and `signal::windows::CtrlBreak::{recv, poll_recv}` ([[ref]]).
- `File::into_std` and `File::try_into_std` methods ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.1 (November 26, 2019)

### Fixes

- API docs for `TcpListener::incoming`, `UnixListener::incoming` ([[ref]]).

### Added

- `tokio::task::LocalSet` provides a strategy for spawning `!Send` tasks ([[ref]]).
- export `tokio::time::Elapsed` ([[ref]]).
- impl `AsRawFd`, `AsRawHandle` for `tokio::fs::File` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.0 (November 26, 2019)

A major breaking change. Most implementation and APIs have changed one way or
another. This changelog entry contains a highlight

### Changed

- APIs are updated to use `async / await`.
- most `tokio-*` crates are collapsed into this crate.
- Scheduler is rewritten.
- `tokio::spawn` returns a `JoinHandle`.
- A single I/O / timer is used per runtime.
- I/O driver uses a concurrent slab for allocating state.
- components are made available via feature flag.
- Use `bytes` 0.5
- `tokio::codec` is moved to `tokio-util`.

### Removed

- Standalone `timer` and `net` drivers are removed, use `Runtime` instead
- `current_thread` runtime is removed, use `tokio::runtime::Runtime` with
  `basic_scheduler` instead.

# 0.1.21 (May 30, 2019)

### Changed

- Bump `tokio-trace-core` version to 0.2 ([[ref]]).

[[ref]]: [ref]

# 0.1.20 (May 14, 2019)

### Added

- `tokio::runtime::Builder::panic_handler` allows configuring handling
  panics on the runtime ([[ref]]).

[[ref]]: [ref]

# 0.1.19 (April 22, 2019)

### Added

- Re-export `tokio::sync::Mutex` primitive ([[ref]]).

[[ref]]: [ref]

# 0.1.18 (March 22, 2019)

### Added

- `TypedExecutor` re-export and implementations ([[ref]]).

[[ref]]: [ref]

# 0.1.17 (March 13, 2019)

### Added

- Propagate trace subscriber in the runtime ([[ref]]).

[[ref]]: [ref]

# 0.1.16 (March 1, 2019)

### Fixed

- async-await: track latest nightly changes ([[ref]]).

### Added

- `sync::Watch`, a single value broadcast channel ([[ref]]).
- Async equivalent of read / write file helpers being added to `std` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.15 (January 24, 2019)

### Added

- Re-export tokio-sync APIs ([[ref]]).
- Stream enumerate combinator ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.14 (January 6, 2019)

- Use feature flags to break up the crate, allowing users to pick & choose
  components ([[ref]]).
- Export `UnixDatagram` and `UnixDatagramFramed` ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.13 (November 21, 2018)

- Fix `Runtime::reactor()` when no tasks are spawned ([[ref]]).
- `runtime::Builder` no longer uses deprecated methods ([[ref]]).
- Provide `after_start` and `before_stop` configuration settings for
  `Runtime` ([[ref]]).
- Implement throttle stream combinator ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.12 (October 23, 2018)

- runtime: expose `keep_alive` on runtime builder ([[ref]]).
- runtime: create a reactor per worker thread ([[ref]]).
- codec: fix panic in `LengthDelimitedCodec` ([[ref]]).
- io: re-export `tokio_io::io::read` function ([[ref]]).
- runtime: check for executor re-entry in more places ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.11 (September 28, 2018)

- Fix `tokio-async-await` dependency ([[ref]]).

[[ref]]: [ref]

# 0.1.10 (September 27, 2018)

- Fix minimal versions

# 0.1.9 (September 27, 2018)

- Experimental async/await improvements ([[ref]]).
- Re-export `TaskExecutor` from `tokio-current-thread` ([[ref]]).
- Improve `Runtime` builder API ([[ref]]).
- `tokio::run` panics when called from the context of an executor
  ([[ref]]).
- Introduce `StreamExt` with a `timeout` helper ([[ref]]).
- Move `length_delimited` into `tokio` ([[ref]]).
- Re-organize `tokio::net` module ([[ref]]).
- Re-export `tokio-current-thread::spawn` in current_thread runtime
  ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.8 (August 23, 2018)

- Extract tokio::executor::current_thread to a sub crate ([[ref]])
- Add `Runtime::block_on` ([[ref]])
- Add `runtime::current_thread::block_on_all` ([[ref]])
- Misc documentation improvements ([[ref]])
- Implement `std::error::Error` for error types ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.7 (June 6, 2018)

- Add `Runtime::block_on` for concurrent runtime ([[ref]]).
- Provide handle to `current_thread::Runtime` that allows spawning tasks from
  other threads ([[ref]]).
- Provide `clock::now()`, a configurable source of time ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.6 (May 2, 2018)

- Add asynchronous filesystem APIs ([[ref]]).
- Add "current thread" runtime variant ([[ref]]).
- `CurrentThread`: Expose inner `Park` instance.
- Improve fairness of `CurrentThread` executor ([[ref]]).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.5 (March 30, 2018)

- Provide timer API ([[ref]])

[[ref]]: [ref]

# 0.1.4 (March 22, 2018)

- Fix build on FreeBSD ([[ref]])
- Shutdown the Runtime when the handle is dropped ([[ref]])
- Set Runtime thread name prefix for worker threads ([[ref]])
- Add builder for Runtime ([[ref]])
- Extract TCP and UDP types into separate crates ([[ref]])
- Optionally support futures 0.2.

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.3 (March 09, 2018)

- Fix `CurrentThread::turn` to block on idle ([[ref]]).

[[ref]]: [ref]

# 0.1.2 (March 09, 2018)

- Introduce Tokio Runtime ([[ref]])
- Provide `CurrentThread` for more flexible usage of current thread executor ([[ref]]).
- Add Lio for platforms that support it ([[ref]]).
- I/O resources now lazily bind to the reactor ([[ref]]).
- Extract Reactor to dedicated crate ([[ref]])
- Add facade to sub crates and add prelude ([[ref]]).
- Switch TCP/UDP fns to poll\_ -> Poll<...> style ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.1 (February 09, 2018)

- Doc fixes

# 0.1.0 (February 07, 2018)

- Initial crate released based on [RFC]([ref]).
