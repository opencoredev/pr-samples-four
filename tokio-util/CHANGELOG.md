# 0.7.18 (January 4th, 2026)

### Added

- io: add `tokio_util::io::simplex` ([[ref]])

### Changed

- task: remove unnecessary trait bounds on the `Debug` implementation for `JoinQueue` and `AbortOnDropHandle` ([[ref]])

### Fixed

- deps: bump `tokio` to `1.44.0` ([[ref]])

### Documented

- io: document the default capacity of the `ReaderStream` ([[ref]])
- sync: fix a typo in the docs of `PollSender::is_closed` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.17 (November 2nd, 2025)

The MSRV is increased to 1.71.

### Added

- codec: add `{FramedRead,FramedWrite}::into_parts()` ([[ref]])
- time: add `#[track_caller]` to `FutureExt::timeout` ([[ref]])
- task: add `tokio_util::task::JoinQueue` ([[ref]])

### Changed

- codec: remove unnecessary trait bounds on all Framed constructors ([[ref]])

### Documented

- time: clarify the cancellation safety of the `DelayQueue` ([[ref]])
- docs: fix some docs links ([[ref]])
- task: simplify the example of `TaskTracker` ([[ref]])
- task: clarify the behavior of several `spawn_local` methods ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.16 (August 3rd, 2025)

### Added

- codec: add `FramedWrite::with_capacity` ([[ref]])
- future: add adapters of `CancellationToken` for `FutureExt` ([[ref]])
- sync: add `DropGuardRef` for `CancellationToken` ([[ref]])
- task: add `AbortOnDropHandle::detach` ([[ref]])
- task: stabilise `JoinMap` ([[ref]])

### Changed

- codec: also apply capacity to read buffer in `Framed::with_capacity` ([[ref]])
- sync: make `CancellationToken::run_until_cancelled` biased towards the token ([[ref]])
- task: remove raw-entry feature from hashbrown dep ([[ref]])

### Documented

- compat: add more documentation to `tokio_util::compat` ([[ref]])
- sync: improve docs of `tokio_util::sync::CancellationToken` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.15 (April 23rd, 2025)

### Fixed

- task: properly handle removed entries in `JoinMap` ([[ref]])

### Updated

- deps: update hashbrown to 0.15 ([[ref]])

### Documented

- task: explicitly state that `TaskTracker` does not abort tasks on Drop ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.14 (March 12th, 2025)

### Added

- io: add `get_ref` and `get_mut` for `SyncIoBridge` ([[ref]])
- io: add `read_exact_arc` ([[ref]])
- sync: add `CancellationToken::run_until_cancelled_owned` ([[ref]])

### Changed

- codec: optimize buffer reserve for `AnyDelimiterCodec::encode` ([[ref]])
- either: enable `Either` to use underlying `AsyncWrite` implementation ([[ref]])

### Fixed

- codec: fix typo in API docs ([[ref]])
- util: fix example in `StreamReader` docs ([[ref]])

### Documented

- io: add docs for `SyncIoBridge` with examples and alternatives ([[ref]])

### Internal

- io: clean up buffer casts ([[ref]])
- task: run `spawn_pinned` tests with miri ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.13 (December 4th, 2024)

### Fixed

- codec: fix incorrect handling of invalid utf-8 in `LinesCodec::decode_eof` ([[ref]])

[[ref]]: [ref]

# 0.7.12 (September 5th, 2024)

This release bumps the MSRV to 1.70. ([[ref]])

### Added
- sync: Add `run_until_cancelled` to `tokio_util::sync::CancellationToken` ([[ref]])
- task: add `AbortOnDropHandle` type ([[ref]])

### Changed
- deps: no default features for hashbrown ([[ref]])
- time: wake `DelayQueue` when removing last item ([[ref]])
- deps: enable the full feature when compiled for the playground ([[ref]])

### Documented
- task: fix typo in `TaskTracker` docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.11 (May 4th, 2024)

This release updates the MSRV to 1.63. ([[ref]])

### Added

- either: implement `Sink` for `Either` ([[ref]])
- time: add `DelayQueue::deadline` ([[ref]])
- time: add `FutureExt::timeout` ([[ref]])

### Changed

- codec: assert compatibility between `LengthDelimitedCodec` options ([[ref]])
- codec: make tracing feature optional for codecs ([[ref]])
- io: add `T: ?Sized` to `tokio_util::io::poll_read_buf` ([[ref]])
- sync: remove `'static` bound on `impl Sink for PollSender` ([[ref]])

### Documented

- codec: add examples for `FramedRead` and `FramedWrite` ([[ref]])
- codec: document cancel safety of `SinkExt::send` and `StreamExt::next` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.10 (October 24th, 2023)

### Added

- task: add `TaskTracker` ([[ref]])
- task: add `JoinMap::keys` ([[ref]])
- io: implement `Seek` for `SyncIoBridge` ([[ref]])

### Changed

- deps: update hashbrown to 0.14 ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.9 (September 20th, 2023)

### Added

- io: add passthrough `AsyncRead`/`AsyncWrite` to `InspectWriter`/`InspectReader` ([[ref]])
- task: add spawn blocking methods to `JoinMap` ([[ref]])
- io: pass through traits for `StreamReader` and `SinkWriter` ([[ref]])
- io: add `SyncIoBridge::into_inner` ([[ref]])

### Fixed

- sync: handle possibly dangling reference safely ([[ref]])
- util: fix broken intra-doc link ([[ref]])
- compat: fix clippy warnings ([[ref]])

### Documented

- codec: Specify the line ending of `LinesCodec` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.8 (April 25th, 2023)

This release bumps the MSRV of tokio-util to 1.56.

### Added

- time: add `DelayQueue::peek` ([[ref]])

### Changed

This release contains one performance improvement:

- sync: try to lock the parent first in `CancellationToken` ([[ref]])

### Fixed

- time: fix panic in `DelayQueue` ([[ref]])

### Documented

- sync: improve `CancellationToken` doc on child tokens ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.7 (February 12th, 2023)

This release reverts the removal of the `Encoder` bound on the `FramedParts`
constructor from [[ref]] since it turned out to be a breaking change. ([[ref]])

[[ref]]: [ref]

# 0.7.6 (February 10, 2023)

This release fixes a compilation failure in 0.7.5 when it is used together with
Tokio version 1.21 and unstable features are enabled. ([[ref]])

[[ref]]: [ref]

# 0.7.5 (February 9, 2023)

This release fixes an accidental breaking change where `UnwindSafe` was
accidentally removed from `CancellationToken`.

### Added
- codec: add `Framed::backpressure_boundary` ([[ref]])
- io: add `InspectReader` and `InspectWriter` ([[ref]])
- io: add `tokio_util::io::{CopyToBytes, SinkWriter}` ([[ref]], [[ref]])
- io: impl `std::io::BufRead` on `SyncIoBridge` ([[ref]])
- sync: add `PollSemaphore::poll_acquire_many` ([[ref]])
- sync: add owned future for `CancellationToken` ([[ref]])
- time: add `DelayQueue::try_remove` ([[ref]])

### Fixed
- codec: fix `LengthDelimitedCodec` buffer over-reservation ([[ref]])
- sync: impl `UnwindSafe` on `CancellationToken` ([[ref]])
- util: remove `Encoder` bound on `FramedParts` constructor ([[ref]])

### Documented
- io: add lines example for `StreamReader` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.4 (September 8, 2022)

### Added

- io: add `SyncIoBridge::shutdown()` ([[ref]])
- task: improve `LocalPoolHandle` ([[ref]])

### Fixed

- util: add `track_caller` to public APIs ([[ref]])

### Unstable

- task: fix compilation errors in `JoinMap` with Tokio v1.21.0 ([[ref]])
- task: remove the unstable, deprecated `JoinMap::join_one` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.3 (June 4, 2022)

### Changed

- tracing: don't require default tracing features ([[ref]])
- util: simplify implementation of `ReusableBoxFuture` ([[ref]])

### Added (unstable)

- task: add `JoinMap` ([[ref]], [[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.2 (May 14, 2022)

This release contains a rewrite of `CancellationToken` that fixes a memory leak. ([[ref]])

[[ref]]: [ref]

# 0.7.1 (February 21, 2022)

### Added

- codec: add `length_field_type` to `LengthDelimitedCodec` builder ([[ref]])
- io: add `StreamReader::into_inner_with_chunk()` ([[ref]])

### Changed

- switch from log to tracing ([[ref]])

### Fixed

- sync: fix waker update condition in `CancellationToken` ([[ref]])
- bumped tokio dependency to 1.6 to satisfy minimum requirements ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.7.0 (February 9, 2022)

### Added

- task: add `spawn_pinned` ([[ref]])
- time: add `shrink_to_fit` and `compact` methods to `DelayQueue` ([[ref]])
- codec: improve `Builder::max_frame_length` docs ([[ref]])
- codec: add mutable reference getters for codecs to pinned `Framed` ([[ref]])
- net: add generic trait to combine `UnixListener` and `TcpListener` ([[ref]])
- codec: implement `Framed::map_codec` ([[ref]])
- codec: implement `Encoder<BytesMut>` for `BytesCodec` ([[ref]])

### Changed

- sync: add lifetime parameter to `ReusableBoxFuture` ([[ref]])
- sync: refactored `PollSender<T>` to fix a subtly broken `Sink<T>` implementation ([[ref]])
- time: remove error case from the infallible `DelayQueue::poll_elapsed` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.6.10 (May 14, 2021)

This is a backport for the memory leak in `CancellationToken` that was originally fixed in 0.7.2. ([[ref]])

[[ref]]: [ref]

# 0.6.9 (October 29, 2021)

### Added

- codec: implement `Clone` for `LengthDelimitedCodec` ([[ref]])
- io: add `SyncIoBridge`  ([[ref]])

### Fixed

- time: update deadline on removal in `DelayQueue` ([[ref]])
- codec: Update stream impl for Framed to return None after Err ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.6.8 (September 3, 2021)

### Added

- sync: add drop guard for `CancellationToken` ([[ref]])
- compact: added `AsyncSeek` compat ([[ref]])
- time: expose `Key` used in `DelayQueue`'s `Expired` ([[ref]])
- io: add `with_capacity` to `ReaderStream` ([[ref]])

### Fixed

- codec: remove unnecessary `doc(cfg(...))` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.6.7 (May 14, 2021)

### Added

- udp: make `UdpFramed` take `Borrow<UdpSocket>` ([[ref]])
- compat: implement `AsRawFd`/`AsRawHandle` for `Compat<T>` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.6.6 (April 12, 2021)

### Added

- util: makes `Framed` and `FramedStream` resumable after eof ([[ref]])
- util: add `PollSemaphore::{add_permits, available_permits}` ([[ref]])

### Fixed

- chore: avoid allocation if `PollSemaphore` is unused ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.6.5 (March 20, 2021)

### Fixed

- util: annotate time module as requiring `time` feature ([[ref]])

[[ref]]: [ref]

# 0.6.4 (March 9, 2021)

### Added

- codec: `AnyDelimiter` codec ([[ref]])
- sync: add pollable `mpsc::Sender` ([[ref]])

### Fixed

- codec: `LinesCodec` should only return `MaxLineLengthExceeded` once per line ([[ref]])
- sync: fuse PollSemaphore ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.6.3 (January 31, 2021)

### Added

- sync: add `ReusableBoxFuture` utility ([[ref]])

### Changed

- sync: use `ReusableBoxFuture` for `PollSemaphore` ([[ref]])
- deps: remove `async-stream` dependency ([[ref]])
- deps: remove `tokio-stream` dependency ([[ref]])

# 0.6.2 (January 21, 2021)

### Added

- sync: add pollable `Semaphore` ([[ref]])

### Fixed

- time: fix panics on updating `DelayQueue` entries ([[ref]])

# 0.6.1 (January 12, 2021)

### Added

- codec: `get_ref()`, `get_mut()`, `get_pin_mut()` and `into_inner()` for
  `Framed`, `FramedRead`, `FramedWrite` and `StreamReader` ([[ref]]).
- codec: `write_buffer()` and `write_buffer_mut()` for `Framed` and
  `FramedWrite` ([[ref]]).

# 0.6.0 (December 23, 2020)

### Changed
- depend on `tokio` 1.0.

### Added
- rt: add constructors to `TokioContext` ([ref]).

# 0.5.1 (December 3, 2020)

### Added
- io: `poll_read_buf` util fn ([ref]).
- io: `poll_write_buf` util fn with vectored write support ([ref]).

# 0.5.0 (October 30, 2020)

### Changed
- io: update `bytes` to 0.6 ([ref]).

# 0.4.0 (October 15, 2020)

### Added
- sync: `CancellationToken` for coordinating task cancellation ([ref]).
- rt: `TokioContext` sets the Tokio runtime for the duration of a future ([ref])
- io: `StreamReader`/`ReaderStream` map between `AsyncRead` values and `Stream`
  of bytes ([ref]).
- time: `DelayQueue` to manage many delays ([ref]).

# 0.3.1 (March 18, 2020)

### Fixed

- Adjust minimum-supported Tokio version to v0.2.5 to account for an internal
  dependency on features in that version of Tokio. ([[ref]])

# 0.3.0 (March 4, 2020)

### Changed

- **Breaking Change**: Change `Encoder` trait to take a generic `Item` parameter, which allows
  codec writers to pass references into `Framed` and `FramedWrite` types. ([[ref]])

### Added

- Add futures-io/tokio::io compatibility layer. ([[ref]])
- Add `Framed::with_capacity`. ([[ref]])

### Fixed

- Use advance over split_to when data is not needed. ([[ref]])

# 0.2.0 (November 26, 2019)

- Initial release

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
