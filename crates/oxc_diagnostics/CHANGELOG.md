# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).




## [0.93.0] - 2025-09-28

### ⚡ Performance

- c2f7459 language_server: Avoid cloning on message conversion ([ref]) (Sysix)



## [0.91.0] - 2025-09-22

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- 2a7d5d3 linter: Report correct diagnostic count on minified files ([ref]) (camc314)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)


## [0.90.0] - 2025-09-18

### 🐛 Bug Fixes

- fa866b3 linter: Sort optimized/unoptimized diagnostics before comparison ([ref]) (camc314)














## [0.80.0] - 2025-08-03

### 🚜 Refactor

- 7695393 linter: Simplify offset adjustment by using `Message.move_offset` ([ref]) (Sysix)

### 📚 Documentation

- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)



## [0.79.0] - 2025-07-30

### 🚜 Refactor

- 5c33fc7 diagnostics: Implement `Eq` and `Ord` for `InfoPosition` ([ref]) (overlookmotel)

### ⚡ Performance

- ce5d074 diagnostics: `Info::new` trim string in place ([ref]) (overlookmotel)


## [0.78.0] - 2025-07-24

### 🚜 Refactor

- 7a0da04 diagnostics: Remove Option wrapper from MPSC channel and sender field ([ref]) (camc314)







## [0.75.1] - 2025-07-03

### 🐛 Bug Fixes

- 47626e8 linter: Uri generation in windows for jetbrains terminals ([ref]) (Sysix)
- 1e88dba oxc_linter: Make linter file paths clickable within JetBrains terminals ([ref]) (Nicholas Rayburn)

### 🧪 Testing

- 626d028 linter: Fix windows uri tests ([ref]) (Sysix)






## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- bd9dd88 linter: [**BREAKING**] Add more info to json reporter ([ref]) (camc314)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.63.0] - 2025-04-08

### Bug Fixes

- f2eff56 linter: Fix `rule_id` for some diagnostics formats ([ref]) (Alexander S.)

### Performance

- fa0e455 cfg, diagnostics, lexer, syntax, tasks: Remove `write!` macro where unnecessary ([ref]) (overlookmotel)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.61.0] - 2025-03-20

### Features

- 2cedfe4 napi: Add codeframe to napi error ([ref]) (Boshen)

## [0.56.0] - 2025-03-06

### Bug Fixes

- 4ca62ab linter: Output right file line and column for `.vue`, `.astro` and `.svelte` files ([ref]) (Sysix)

## [0.48.2] - 2025-02-02

### Testing

- ad35e82 linter: Use snapshot testing instead of LintResult ([ref]) (Sysix)

## [0.48.1] - 2025-01-26

### Refactor

- 10e5920 linter: Move finishing default diagnostic message to `GraphicalReporter` ([ref]) (Sysix)

## [0.48.0] - 2025-01-24

### Features

- 4ae568e linter: Add DiagnosticResult to the Reporters for receiving a sub part result ([ref]) (Alexander S.)

### Bug Fixes

- 40316af linter: Fix github `endColumn` output ([ref]) (Alexander S.)

## [0.47.0] - 2025-01-18

### Refactor

- b4c87e2 linter: Move DiagnosticsReporters to oxlint ([ref]) (Alexander S.)

## [0.42.0] - 2024-12-18

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.40.0] - 2024-12-10

### Features

- 85eec3c napi/transform,napi/parser: Return structured error object ([ref]) (Boshen)

## [0.37.0] - 2024-11-21

### Features

- 2268a0e linter: Support `overrides` config field ([ref]) (DonIsaac)

## [0.36.0] - 2024-11-09

### Features

- 22898c8 transformer: Warn BigInt when targeting < ES2020 ([ref]) (Boshen)

## [0.35.0] - 2024-11-04

### Features

- 6d97af4 rust: Use `oxc-miette` ([ref]) (Boshen)

## [0.30.2] - 2024-09-27

### Bug Fixes

- a88504c diagnostics: Check for terminal when displaying links ([ref]) (Boshen)

## [0.30.1] - 2024-09-24

### Performance

- 2b17003 linter, prettier, diagnostics: Use `FxHashMap` instead of `std::collections::HashMap` ([ref]) (camchenry)

## [0.30.0] - 2024-09-23

### Documentation

- 83ca7f5 diagnostics: Fully document `oxc_diagnostics` ([ref]) (DonIsaac)

### Refactor

- 6dd6f7c ast: Change `Comment` struct ([ref]) (Boshen)

## [0.27.0] - 2024-09-06

### Features

- 91b39c4 oxc_diagnostic: Impl DerefMut for OxcDiagnostic ([ref]) (IWANABETHATGUY)

### Bug Fixes

- fce549e diagnostics: Ignore `Interrupted` and `BrokenPipe` errors while printing ([ref]) (Boshen)

## [0.26.0] - 2024-09-03

### Features

- 9c22ce9 linter: Add hyperlinks to diagnostic messages ([ref]) (DonIsaac)

### Bug Fixes

- ff7fa98 diagnostics: Improve "file is too long to fit on the screen" ([ref]) (Boshen)

### Refactor

- cd63336 diagnostic: Change how diagnostic codes are rendered ([ref]) (DonIsaac)

## [0.22.0] - 2024-07-23

### Features
- 6068e6b Add error codes to OxcDiagnostic ([ref]) (DonIsaac)

### Refactor

- 7a75e0f linter: Use diagnostic codes in lint rules ([ref]) (DonIsaac)
- a2eabe1 parser: Use error codes for ts diagnostics ([ref]) (DonIsaac)

## [0.20.0] - 2024-07-11

### Performance

- ddfa343 diagnostic: Use `Cow<'static, str>` over `String` ([ref]) (DonIsaac)

## [0.16.1] - 2024-06-29

### Refactor

- 2705df9 linter: Improve diagnostic labeling ([ref]) (DonIsaac)

## [0.16.0] - 2024-06-26

### Performance

- 92c21b2 diagnostics: Optimize string-buffer reallocations ([ref]) (Luca Bruno)

## [0.14.0] - 2024-06-12

### Bug Fixes

- e6ad3fb diagnostics: Do not print ansi color codes in non-TTYs ([ref]) (Boshen)

## [0.13.1] - 2024-05-22

### Features

- 17f4b19 cli: Add `--silent` to disable all diagnostics printing ([ref]) (Boshen)

### Refactor

- c9d84af diagnostics: S/warning/warn (Boshen)

## [0.13.0] - 2024-05-14

### Features

- ed3fa39 linter: Add `--format github` for github check annotation ([ref]) (Boshen)

### Bug Fixes

- b86ef7d diagnostics: Need to escape strings for --format github (Boshen)

### Refactor

- dbde5b3 diagnostics: Remove export of `miette` (Boshen)
- 551632a diagnostics: Remove thiserror (Boshen)
- 312f74b diagnostics: S/OxcDiagnostic::new/OxcDiagnostic::error (Boshen)
- 82bd97d diagnostics: Use a trait to implement the reporters ([ref]) (Boshen)
- f6f7adc linter,diagnostic: One diagnostic struct to eliminate monomorphization of generic types ([ref]) (Boshen)
- 2064ae9 parser,diagnostic: One diagnostic struct to eliminate monomorphization of generic types ([ref]) (Boshen)- 893af23 Clean up more diagnostics usages (Boshen)

## [0.12.5] - 2024-04-22

### Features

- ee1c0e5 cli: Implement `--format checkstyle` ([ref]) (Boshen)
- 4425b96 cli: Implement `--format unix` ([ref]) (Boshen)

## [0.12.3] - 2024-04-11

### Bug Fixes

- 6eba02f cli: If format is json do not print summary information ([ref]) ([ref]) (Kalven Schraut)

## [0.10.0] - 2024-03-14

### Features
- 265b2fb Miette v7 ([ref]) (Boshen)

## [0.8.0] - 2024-02-26

### Features

- 195d76e cli,diagnostics: Add json reporter ([ref]) (Boshen)
- d0d0d9d diagnostics: Implement json reporter ([ref]) (Boshen)

## [0.6.0] - 2024-02-03

### Refactor
- 87b9978 Move all miette usages to `oxc_diagnostics` (Boshen)

## [0.5.0] - 2024-01-12

### Bug Fixes

- ea22d3c diagnostics: Always print without considering the `--max-warnings` option ([ref]) (Boshen)

## [0.4.0] - 2023-12-08

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.2.0] - 2023-09-14

### Bug Fixes

- de7735d cli: Fix race condition when resolving paths (Boshen)
- ba8ef7b deps: Use one version of `textwrap` (Boshen)

### Refactor

- 2751240 cli,diagnostics: Implement DiagnosticService ([ref]) (Boshen)
- a9a6bb8 cli,linter: Move path processing logic from cli to linter ([ref]) (Boshen)

