# 1.8.0 (June 4th, 2022)

- macros: always emit return statement ([[ref]])
- macros: support setting a custom crate name for `#[tokio::main]` and `#[tokio::test]` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.7.0 (December 15th, 2021)

- macros: address remaining `clippy::semicolon_if_nothing_returned` warning ([[ref]])

[[ref]]: [ref]

# 1.6.0 (November 16th, 2021)

- macros: fix mut patterns in `select!` macro ([[ref]])

[[ref]]: [ref]

# 1.5.1 (October 29th, 2021)

- macros: fix type resolution error in `#[tokio::main]` ([[ref]])

[[ref]]: [ref]

# 1.5.0 (October 13th, 2021)

- macros: make tokio-macros attributes more IDE friendly ([[ref]])

[[ref]]: [ref]

# 1.4.1 (September 30th, 2021)

Reverted: run `current_thread` inside `LocalSet` ([[ref]])

# 1.4.0 (September 29th, 2021)

(yanked)

### Changed

- macros: run `current_thread` inside `LocalSet` ([[ref]])
- macros: explicitly relaxed clippy lint for `.expect()` in runtime entry macro ([[ref]])

### Fixed

- macros: fix invalid error messages in functions wrapped with `#[main]` or `#[test]` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.3.0 (July 7, 2021)

- macros: don't trigger `clippy::unwrap_used` ([[ref]])

[[ref]]: [ref]

# 1.2.0 (May 14, 2021)

- macros: forward input arguments in `#[tokio::test]` ([[ref]])
- macros: improve diagnostics on type mismatch ([[ref]])
- macros: various error message improvements ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.1.0 (February 5, 2021)

- add `start_paused` option to macros ([[ref]])

# 1.0.0 (December 23, 2020)

- track `tokio` 1.0 release.

# 0.3.1 (October 25, 2020)

### Fixed

- fix incorrect docs regarding `max_threads` option ([[ref]])

# 0.3.0 (October 15, 2020)

- Track `tokio` 0.3 release.

### Changed
- options are renamed to track `tokio` runtime builder fn names.
- `#[tokio::main]` macro requires `rt-multi-thread` when no `flavor` is specified.

# 0.2.5 (February 27, 2019)

### Fixed
- doc improvements ([[ref]]).

# 0.2.4 (January 27, 2019)

### Fixed
- generics on `#[tokio::main]` function ([[ref]]).

### Added
- support for `tokio::select!` ([[ref]]).

# 0.2.3 (January 7, 2019)

### Fixed
- Revert breaking change.

# 0.2.2 (January 7, 2019)

### Added
- General refactoring and inclusion of additional runtime options ([[ref]] and [[ref]])

# 0.2.1 (December 18, 2019)

### Fixes
- inherit visibility when wrapping async fn ([[ref]]).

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
