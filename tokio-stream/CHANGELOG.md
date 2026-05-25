# 0.1.18 (January 4th, 2026)

### Added

- stream: add `ChunksTimeout::into_remainder` ([[ref]])
- stream: add examples to wrapper types ([[ref]])
- sync: implement `Stream::size_hint` for `ReceiverStream` and `UnboundedReceiverStream` ([[ref]])

### Fixed

- stream: work around the rustc bug in `StreamExt::collect` ([[ref]])

### Documented

- stream: improve the docs of `TcpListenerStream` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.17 (December 6th, 2024)

- deps: fix dev-dependency on tokio-test ([[ref]], [[ref]])
- stream: fix link on `Peekable` ([[ref]])
- sync: fix `Stream` link in broadcast docs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.16 (September 5th, 2024)

This release bumps the MSRV of tokio-stream to 1.70.

- stream: add `next_many` and `poll_next_many` to `StreamMap` ([[ref]])
- stream: make stream adapters public ([[ref]])
- readme: add readme for tokio-stream ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.15 (March 14th, 2024)

This release bumps the MSRV of tokio-stream to 1.63.

- docs: fix typo in argument name ([[ref]])
- docs: fix typo in peekable docs ([[ref]])
- docs: link to latest version of tokio-util docs ([[ref]])
- docs: typographic improvements ([[ref]])
- stream: add `StreamExt::peekable` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.14 (April 26th, 2023)

This bugfix release bumps the minimum version of Tokio to 1.15, which is
necessary for `timeout_repeating` to compile. ([[ref]])

[[ref]]: [ref]

# 0.1.13 (April 25th, 2023)

This release bumps the MSRV of tokio-stream to 1.56.

- stream: add "full" feature flag ([[ref]])
- stream: add `StreamExt::timeout_repeating` ([[ref]])
- stream: add `StreamNotifyClose` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.12 (January 20, 2023)

- time: remove `Unpin` bound on `Throttle` methods ([[ref]])
- time: document that `throttle` operates on ms granularity ([[ref]])
- sync: add `WatchStream::from_changes` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.11 (October 11, 2022)

- time: allow `StreamExt::chunks_timeout` outside of a runtime ([[ref]])

[[ref]]: [ref]

# 0.1.10 (Sept 18, 2022)

- time: add `StreamExt::chunks_timeout` ([[ref]])
- stream: add track_caller to public APIs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.9 (June 4, 2022)

- deps: upgrade `tokio-util` dependency to `0.7.x` ([[ref]])
- stream: add `StreamExt::map_while` ([[ref]])
- stream: add `StreamExt::then` ([[ref]])
- stream: add cancel-safety docs to `StreamExt::next` and `try_next` ([[ref]])
- stream: expose `Elapsed` error ([[ref]])
- stream: expose `Timeout` ([[ref]])
- stream: implement `Extend` for `StreamMap` ([[ref]])
- sync: add `Clone` to `RecvError` types ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.8 (October 29, 2021)

- stream: add `From<Receiver<T>>` impl for receiver streams ([[ref]])
- stream: impl `FromIterator` for `StreamMap` ([[ref]])
- signal: make windows docs for signal module show up on unix builds ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.7 (July 7, 2021)

### Fixed

- sync: fix watch wrapper ([[ref]])
- time: fix `Timeout::size_hint` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.6 (May 14, 2021)

### Added

- stream: implement `Error` and `Display` for `BroadcastStreamRecvError` ([[ref]])

### Fixed

- stream: avoid yielding in `AllFuture` and `AnyFuture` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.5 (March 20, 2021)

### Fixed

- stream: documentation note for throttle `Unpin` ([[ref]])

[[ref]]: [ref]

# 0.1.4 (March 9, 2021)

Added

- signal: add `Signal` wrapper ([[ref]])

Fixed

- stream: remove duplicate `doc_cfg` declaration ([[ref]])
- sync: yield initial value in `WatchStream` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.3 (February 5, 2021)

Added

 - sync: add wrapper for broadcast and watch ([[ref]], [[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.2 (January 12, 2021)

Fixed

 - docs: fix some wrappers missing in documentation ([[ref]])

[[ref]]: [ref]

# 0.1.1 (January 4, 2021)

Added

 - add `Stream` wrappers ([[ref]])

Fixed

 - move `async-stream` to `dev-dependencies` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.0 (December 23, 2020)

 - Initial release
