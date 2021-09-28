# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

Types of changes:
- `Added` for new features.
- `Changed` for changes in existing functionality.
- `Deprecated` for soon-to-be removed features.
- `Removed` for now removed features.
- `Fixed` for any bug fixes.
- `Security` in case of vulnerabilities.

## [Unreleased]

### Added

- [[ref]]([ref]) Add go-kit logging middleware - [adrien-f](https://code.example.com/contributor)

## [v1.1.0] - 2019-09-12
### Added
- [[ref]]([ref]) Support for go modules.
- [[ref]]([ref]) logging/zap add support for gRPC LoggerV2  - [kush-patel-hs](https://code.example.com/contributor)
- [[ref]]([ref]) Rate Limit support - [ceshihao](https://code.example.com/contributor)
- [[ref]]([ref]) Retry on server stream call - [lonnblad](https://code.example.com/contributor)
- [[ref]]([ref]) Exponential backoff functions - [polyfloyd](https://code.example.com/contributor)
- [[ref]]([ref]) Jaeger support for ctxtags extraction - [vporoshok](https://code.example.com/contributor)
- [[ref]]([ref]) ctxTags identifies if the call was sampled

### Deprecated
- [[ref]]([ref]) `golang.org/x/net/context` - [houz42](https://code.example.com/contributor)
- [[ref]]([ref]) Documentation Generation in favour of <godoc.org>.

### Fixed
- [172]([ref]) Passing ctx into retry and recover - [johanbrandhorst](https://code.example.com/contributor)
- Numerious documentation fixes.

## v1.0.0 - 2018-05-08
### Added
- grpc_auth 
- grpc_ctxtags
- grpc_zap
- grpc_logrus
- grpc_opentracing
- grpc_retry
- grpc_validator
- grpc_recovery

[Unreleased]: [ref] 
[v1.1.0]: [ref] 
