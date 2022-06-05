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
