# 2.7.0 (April 3rd, 2026)

- macros: stabilize `LocalRuntime` ([[ref]])
- macros: add runtime name ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 2.6.1 (Mar 2nd, 2026)

- macros: improve error message for return type mismatch in #[tokio::main] ([[ref]])
- macros: use call_site hygiene to avoid unused qualification ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 2.6.0 (Oct 14th, 2025)

The MSRV is raised to 1.71.

- msrv: increase MSRV to 1.71 ([[ref]])
- macros: add `local` runtime flavor ([[ref]], [[ref]])
- macros: suppress `clippy::unwrap_in_result` in `#[tokio::main]` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 2.5.0 (Jan 8th, 2025)

- macros: suppress `clippy::needless_return` in `#[tokio::main]` ([[ref]])

[[ref]]: [ref]

# 2.4.0 (July 22nd, 2024)

- msrv: increase MSRV to 1.70 ([[ref]])
- macros: allow `unhandled_panic` behavior for `#[tokio::main]` and `#[tokio::test]` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 2.3.0 (May 30th, 2024)

- macros: make `#[tokio::test]` append `#[test]` at the end of the attribute list ([[ref]])

[[ref]]: [ref]

# 2.2.0 (November 19th, 2023)

### Changed

- use `::core` qualified imports instead of `::std` inside `tokio::test` macro ([[ref]])

[[ref]]: [ref]

# 2.1.0 (April 25th, 2023)

- macros: fix typo in `#[tokio::test]` docs ([[ref]])
- macros: make entrypoints more efficient ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 2.0.0 (March 24th, 2023)

This major release updates the dependency on the syn crate to 2.0.0, and
increases the MSRV to 1.56.

As part of this release, we are adopting a policy of depending on a specific minor
release of tokio-macros. This prevents Tokio from being able to pull in many different
versions of tokio-macros.

- macros: update `syn` ([[ref]])
- macros: accept path as crate rename ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 1.8.2 (November 30th, 2022)

- fix a regression introduced in 1.8.1 ([[ref]])

[[ref]]: [ref]

# 1.8.1 (November 29th, 2022)

(yanked)

- macros: Pin Futures in `#[tokio::test]` to stack ([[ref]])
- macros: Reduce usage of last statement spans in proc-macros ([[ref]])
- macros: Improve the documentation for `#[tokio::test]` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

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
