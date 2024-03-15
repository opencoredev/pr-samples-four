# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

# Unreleased

## Changed:

- `body` module is disabled except for `catch-panic`, `decompression-*`, `fs`, or `limit` features (BREAKING) ([[ref]])

[[ref]]: [ref]

# 0.5.2

## Added:

- **compression:** Will now send a `vary: accept-encoding` header on compressed responses ([[ref]])
- **compression:** Support `x-gzip` as equivalent to `gzip` in `accept-encoding` request header ([[ref]])

## Fixed

- **compression:** Skip compression for range requests ([[ref]])
- **compression:** Skip compression for SSE responses by default ([[ref]])
- **cors:** *Actually* keep Vary headers set by the inner service when setting response headers ([[ref]])
  - Version 0.5.1 intended to ship this, but the implementation was buggy and didn't actually do anything

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.5.1 (January 14, 2024)

## Added

- **fs:** Support files precompressed with `zstd` in `ServeFile`
- **trace:** Add default generic parameters for `ResponseBody` and `ResponseFuture` ([[ref]])
- **trace:** Add type aliases `HttpMakeClassifier` and `GrpcMakeClassifier` ([[ref]])

## Fixed

- **cors:** Keep Vary headers set by the inner service when setting response headers ([[ref]])
- **fs:** `ServeDir` now no longer redirects from `/directory` to `/directory/`
  if `append_index_html_on_directories` is disabled ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.5.0 (November 21, 2023)

## Changed

- Bump Minimum Supported Rust Version to 1.66 ([[ref]])
- Update to http-body 1.0 ([[ref]])
- Update to http 1.0 ([[ref]])
- Preserve service error type in RequestDecompression ([[ref]])

## Fixed

- Accepts range headers with ranges where the end of range goes past the end of the document by bumping
http-range-header to `0.4`

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.4.2 (July 19, 2023)

## Added

- **cors:** Add support for private network preflights ([[ref]])
- **compression:** Implement `Default` for `DecompressionBody` ([[ref]])

## Changed

- **compression:** Update to async-compression 0.4 ([[ref]])

## Fixed

- **compression:** Override default brotli compression level 11 -> 4 ([[ref]])
- **trace:** Simplify dynamic tracing level application ([[ref]])
- **normalize_path:** Fix path normalization for preceding slashes ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.4.1 (June 20, 2023)

## Added

- **request_id:** Derive `Default` for `MakeRequestUuid` ([[ref]])
- **fs:** Derive `Default` for `ServeFileSystemResponseBody` ([[ref]])
- **compression:** Expose compression quality on the CompressionLayer ([[ref]])

## Fixed

- **compression:** Improve parsing of `Accept-Encoding` request header ([[ref]])
- **normalize_path:** Fix path normalization of index route ([[ref]])
- **decompression:** Enable `multiple_members` for `GzipDecoder` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.4.0 (February 24, 2023)

## Added

- **decompression:** Add `RequestDecompression` middleware ([[ref]])
- **compression:** Implement `Default` for `CompressionBody` ([[ref]])
- **compression, decompression:** Support zstd (de)compression ([[ref]])

## Changed

- **serve_dir:** `ServeDir` and `ServeFile`'s error types are now `Infallible` and any IO errors
  will be converted into responses. Use `try_call` to generate error responses manually (BREAKING) ([[ref]])
- **serve_dir:** `ServeDir::fallback` and `ServeDir::not_found_service` now requires
  the fallback service to use `Infallible` as its error type (BREAKING) ([[ref]])
- **compression, decompression:** Tweak prefered compression encodings ([[ref]])

## Removed

- Removed `RequireAuthorization` in favor of `ValidateRequest` (BREAKING) ([[ref]])

## Fixed

- **serve_dir:** Don't include identity in Content-Encoding header ([[ref]])
- **compression:** Do compress SVGs ([[ref]])
- **serve_dir:** In `ServeDir`, convert `io::ErrorKind::NotADirectory` to `404 Not Found` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.5 (December 02, 2022)

## Added

- Add `NormalizePath` middleware ([[ref]])
- Add `ValidateRequest` middleware ([[ref]])
- Add `RequestBodyTimeout` middleware ([[ref]])

## Changed

- Bump Minimum Supported Rust Version to 1.60 ([[ref]])

## Fixed

- **trace:** Correctly identify gRPC requests in default `on_response` callback ([[ref]])
- **cors:** Panic if a wildcard (`*`) is passed to `AllowOrigin::list`. Use
  `AllowOrigin::any()` instead ([[ref]])
- **serve_dir:** Call the fallback on non-uft8 request paths ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.4 (June 06, 2022)

## Added

- Add `Timeout` middleware ([[ref]])
- Add `RequestBodyLimit` middleware ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.3.3 (May 08, 2022)

## Added

- **serve_dir:** Add `ServeDir::call_fallback_on_method_not_allowed` to allow calling the fallback
  for requests that aren't `GET` or `HEAD` ([[ref]])
- **request_id:** Add `MakeRequestUuid` for generating request ids using UUIDs ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

## Fixed

- **serve_dir:** Include `Allow` header for `405 Method Not Allowed` responses ([[ref]])

[[ref]]: [ref]

# 0.3.2 (April 29, 2022)

## Fixed

- **serve_dir**: Fix empty request parts being passed to `ServeDir`'s fallback instead of the actual ones ([[ref]])

[[ref]]: [ref]

# 0.3.1 (April 28, 2022)

## Fixed

- **cors**: Only send a single origin in `Access-Control-Allow-Origin` header when a list of
  allowed origins is configured (the previous behavior of sending a comma-separated list like for
  allowed methods and allowed headers is not allowed by any standard)

# 0.3.0 (April 25, 2022)

## Added

- **fs**: Add `ServeDir::{fallback, not_found_service}` for calling another service if
  the file cannot be found ([[ref]])
- **fs**: Add `SetStatus` to override status codes ([[ref]])
- `ServeDir` and `ServeFile` now respond with `405 Method Not Allowed` to requests where the
  method isn't `GET` or `HEAD` ([[ref]])
- **cors**: Added `CorsLayer::very_permissive` which is like
  `CorsLayer::permissive` except it (truly) allows credentials. This is made
  possible by mirroring the request's origin as well as method and headers
  back as CORS-whitelisted ones ([[ref]])
- **cors**: Allow customizing the value(s) for the `Vary` header ([[ref]])

## Changed

- **cors**: Removed `allow-credentials: true` from `CorsLayer::permissive`.
  It never actually took effect in compliant browsers because it is mutually
  exclusive with the `*` wildcard (`Any`) on origins, methods and headers ([[ref]])
- **cors**: Rewrote the CORS middleware. Almost all existing usage patterns
  will continue to work. (BREAKING) ([[ref]])
- **cors**: The CORS middleware will now panic if you try to use `Any` in
  combination with `.allow_credentials(true)`. This configuration worked
  before, but resulted in browsers ignoring the `allow-credentials` header,
  which defeats the purpose of setting it and can be very annoying to debug
  ([[ref]])

## Fixed

- **fs**: Fix content-length calculation on range requests ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.4 (March 5, 2022)

## Added

- Added `CatchPanic` middleware which catches panics and converts them
  into `500 Internal Server` responses ([[ref]])

## Fixed

- Make parsing of `Accept-Encoding` more robust ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.3 (February 18, 2022)

## Changed

- Update to tokio-util 0.7 ([[ref]])

## Fixed

- The CORS layer / service methods `allow_headers`, `allow_methods`, `allow_origin`
  and `expose_headers` now do nothing if given an empty `Vec`, instead of sending
  the respective header with an empty value ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.2 (February 8, 2022)

## Fixed

- Add `Vary` headers for CORS preflight responses ([[ref]])

[[ref]]: [ref]

# 0.2.1 (January 21, 2022)

## Added

- Support `Last-Modified` (and friends) headers in `ServeDir` and `ServeFile` ([[ref]])
- Add `AsyncRequireAuthorization::layer` ([[ref]])

## Fixed

- Fix build error for certain feature sets ([[ref]])
- `Cors`: Set `Vary` header ([[ref]])
- `ServeDir` and `ServeFile`: Fix potential directory traversal attack due to
  improper path validation on Windows ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.2.0 (December 1, 2021)

## Added

- **builder**: Add `ServiceBuilderExt` which adds methods to `tower::ServiceBuilder` for
  adding middleware from tower-http ([[ref]])
- **request_id**: Add `SetRequestId` and `PropagateRequestId` middleware ([[ref]])
- **trace**: Add `DefaultMakeSpan::level` to make log level of tracing spans easily configurable ([[ref]])
- **trace**: Add `LatencyUnit::Seconds` for formatting latencies as seconds ([[ref]])
- **trace**: Support customizing which status codes are considered failures by `GrpcErrorsAsFailures` ([[ref]])
- **compression**: Support specifying predicates to choose when responses should
  be compressed. This can be used to disable compression of small responses,
  responses with a certain `content-type`, or something user defined ([[ref]])
- **fs**: Ability to serve precompressed files ([[ref]])
- **fs**: Support `Range` requests ([[ref]])
- **fs**: Properly support HEAD requests which return no body and have the `Content-Length` header set ([[ref]])

## Changed

- `AddAuthorization`, `InFlightRequests`, `SetRequestHeader`,
  `SetResponseHeader`, `AddExtension`, `MapRequestBody` and `MapResponseBody`
   now requires underlying service to use `http::Request<ReqBody>` and
   `http::Response<ResBody>` as request and responses ([[ref]]) (BREAKING)
- **set_header**: Remove unnecessary generic parameter from `SetRequestHeaderLayer`
  and `SetResponseHeaderLayer`. This removes the need (and possibility) to specify a
  body type for these layers ([[ref]]) (BREAKING)
- **compression, decompression**: Change the response body error type to
  `Box<dyn std::error::Error + Send + Sync>`. This makes them usable if
  the body they're wrapping uses `Box<dyn std::error::Error + Send + Sync>` as
  its error type which they previously weren't ([[ref]]) (BREAKING)
- **fs**: Change response body type of `ServeDir` and `ServeFile` to
  `ServeFileSystemResponseBody` and `ServeFileSystemResponseFuture` ([[ref]]) (BREAKING)
- **auth**: Change `AuthorizeRequest` and `AsyncAuthorizeRequest` traits to be simpler ([[ref]]) (BREAKING)

## Removed

- **compression, decompression**: Remove `BodyOrIoError`. Its been replaced with `Box<dyn
  std::error::Error + Send + Sync>` ([[ref]]) (BREAKING)
- **compression, decompression**: Remove the `compression` and `decompression` feature. They were unnecessary
  and `compression-full`/`decompression-full` can be used to get full
  compression/decompression support. For more granular control, `[compression|decompression]-gzip`,
  `[compression|decompression]-br` and `[compression|decompression]-deflate` may
  be used instead ([[ref]]) (BREAKING)

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.2 (November 13, 2021)

- New middleware: Add `Cors` for setting [CORS] headers ([[ref]])
- New middleware: Add `AsyncRequireAuthorization` ([[ref]])
- `Compression`: Don't recompress HTTP responses ([[ref]])
- `Compression` and `Decompression`: Pass configuration from layer into middleware ([[ref]])
- `ServeDir` and `ServeFile`: Improve performance ([[ref]])
- `Compression`: Remove needless `ResBody::Error: Into<BoxError>` bounds ([[ref]])
- `ServeDir`: Percent decode path segments ([[ref]])
- `ServeDir`: Use correct redirection status ([[ref]])
- `ServeDir`: Return `404 Not Found` on requests to directories if
  `append_index_html_on_directories` is set to `false` ([[ref]])

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 0.1.1 (July 2, 2021)

- Add example of using `SharedClassifier`.
- Add `StatusInRangeAsFailures` which is a response classifier that considers
  responses with status code in a certain range as failures. Useful for HTTP
  clients where both server errors (5xx) and client errors (4xx) are considered
  failures.
- Implement `Debug` for `NeverClassifyEos`.
- Update iri-string to 0.4.
- Add `ClassifyResponse::map_failure_class` and `ClassifyEos::map_failure_class`
  for transforming the failure classification using a function.
- Clarify exactly when each `Trace` callback is called.
- Add `AddAuthorizationLayer` for setting the `Authorization` header on
  requests.

# 0.1.0 (May 27, 2021)

- Initial release.

[CORS]: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
