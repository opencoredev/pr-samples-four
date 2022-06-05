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
