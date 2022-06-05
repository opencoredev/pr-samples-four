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

- runtime: drop canceled future on next poll ([ref])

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
- time: allow users to specify Interval behaviour when delayed ([[ref]])

### Added (unstable)

- rt: add `tokio::task::Builder` ([[ref]])

### Fixed

- net: handle HUP event with `UnixStream` ([[ref]])

### Documented

- doc: document cancellation safety ([[ref]])
- time: add wait alias to sleep ([[ref]])
- time: document auto-advancing behaviour of runtime ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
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
- io: note the EOF behaviour of `read_until` ([[ref]])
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
  - `tcp`, `udp`, `uds`, `dns` are combied to `net`.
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
- `sync::RwLock` provides an asynchonous read-write lock ([[ref]]).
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
- `LocalSet` drop inifinite loop ([[ref]]).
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
