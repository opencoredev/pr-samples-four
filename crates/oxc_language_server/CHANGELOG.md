# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [1.26.0] - 2025-11-05

### 🚀 Features

- 798216b language_server: Respect disable directives for type-aware rules ([ref]) (Sysix)

### 🐛 Bug Fixes

- e0edaef language-server: Disable tsgolint test on big endian ([ref]) (camc314)
- 86cfae1 language-server: Log error if tsgolint fails to run ([ref]) (camc314)
- 80a187c linter: Add offset for parsing error in partial loading files ([ref]) (Liang Mi)

### 🚜 Refactor

- 778b0b6 language_server: Remove `ServerLinterDiagnostics` ([ref]) (Sysix)
- 10732e8 language_server: `Backend` checks the correct `LintOptions::Run` ([ref]) (Sysix)
- e70a37f language_server: Use `LintRunner` ([ref]) (Sysix)

### 🧪 Testing

- 48e646b oxlint/lsp: Update snapshot for invalid syntax test ([ref]) (Sysix)


## [1.25.0] - 2025-10-30

### 💥 BREAKING CHANGES

- 659fd37 linter: [**BREAKING**] `tsgolint`: request fixes when necessary ([ref]) (camchenry)

### 🚜 Refactor

- b1e1531 language_server: Extract library interface from main.rs ([ref]) (Boshen)
- 5de99c2 formatter: Export unified way to get_parse_options ([ref]) (leaysgur)
- b55df7f language_server: Move sub option for `flags` to the root + deprecate flags ([ref]) (Sysix)


## [1.24.0] - 2025-10-22

### 🚀 Features

- e3d65c3 language_server: Search both .json and .jsonc config file ([ref]) (Sysix)
- 2609c74 language_server: Watch for `fmt.configPath` file content change ([ref]) (Sysix)
- fec2ed9 oxfmt: Use Prettier style config key and value ([ref]) (leaysgur)
- 1b58521 oxfmt,language_server: Enable JSX for all JS source type ([ref]) (leaysgur)

### 🐛 Bug Fixes

- 644dfd4 language_server: Make unused directives fixable again ([ref]) (Sysix)
- e560cc1 language_server: Fix panic when "disable rule for this line" position is after error span ([ref]) (Sysix)

### 🚜 Refactor

- 699c91c language_server: Improve file watching for different tools ([ref]) (Sysix)
- 3bfb8e1 linter: Make `Message.span` public ([ref]) (Sysix)
- 9a589ca language_server: Use Message span for Diagnostic's Range ([ref]) (Sysix)
- b301795 linter: Remove unused allocator param in `Runtime` for LSP & tests ([ref]) (Sysix)

### ⚡ Performance

- df48416 language_server: Return `Diagnostic` when relinting all files ([ref]) (Sysix)
- 22ee19f language_server: Avoid creating HashMap in `Backend::did_change_configuration` ([ref]) (Sysix)
- ed922ec language_server: Avoid creating HashMap in `Backend::did_change_watched_files` ([ref]) (Sysix)


## [1.23.0] - 2025-10-13

### 🚀 Features

- 4fbdef2 language_server: Support `fmt.configPath` configuration ([ref]) (Sysix)
- 4d3ce2e language_server: Autodetect root `.oxfmtrc.json` ([ref]) (Sysix)

### 🐛 Bug Fixes

- fb4a20d language_server: Add whitespace for `// oxlint-disable-next-line` fix ([ref]) (Sysix)

### 🚜 Refactor

- 6440cde linter: Remove lifetime of `Message` ([ref]) (Sysix)
- f599bef language_server: Move `Message` to `DiagnosticReport` transformation to one place ([ref]) (Sysix)
- a9cea7c language_server: Use `FxHashSet` for `ServerLinter::extended_paths` ([ref]) (Sysix)
- f977700 language_server: Pass `LintOptions` to `Worker::refresh_server_linter` ([ref]) (Sysix)

### ⚡ Performance

- b44a30e language_server: Transform `Message` to `DiagnosticReport` with one call ([ref]) (Sysix)

### 🧪 Testing

- 33b6cde language_server: Add basic tests for `WorkspaceWorker::did_change_configuration` ([ref]) (Sysix)
- bfe1ecd language_server: Add tests for `WorkspaceWorker::init_watchers` ([ref]) (Sysix)



## [1.21.0] - 2025-10-08

### 🐛 Bug Fixes

- 493082c language_server: Use the first Span of the message as the primary Diagnostic range ([ref]) (Sysix)
- 6e8d2f6 language_server: Ignore JS plugins ([ref]) (overlookmotel)

### 🚜 Refactor

- 3374b8e linter/language_server: Move all lsp relevant code to `oxc_language_server` crate ([ref]) (Sysix)
- d24b74e linter/language_server: `oxc_linter::TsgoLinter::run_source` returns `Message` ([ref]) (Sysix)
- e5b7fb2 linter/language_server: `oxc_linter::Runtime::run_source` returns `Message` ([ref]) (Sysix)


## [1.20.0] - 2025-10-06

### 🚀 Features

- d16df93 linter: Support disable directives for type aware rules ([ref]) (camc314)

### 🐛 Bug Fixes

- adff069 language_server: Don't apply "ignore this rule" fixes for fixAll code action + command ([ref]) (Sysix)

### 🚜 Refactor

- 891fc47 language_server: Share code for command `oxc.fixAll` and code action `source.fixAll.oxc` ([ref]) (Sysix)
- 7fe930c language_server: Remove unused fixture files ([ref]) (Sysix)
- 2b2c345 language-server: Move `generate_inverted_diagnostics` to `error_with_position` ([ref]) (camc314)

### ⚡ Performance

- fa3712d language_server: Create less `ExternalPluginStore`s ([ref]) (overlookmotel)


## [1.19.0] - 2025-09-29

### 🚀 Features

- 1472147 linter: Move `no-unused-expressions` to correctness ([ref]) (camchenry)

### 🐛 Bug Fixes

- e37c435 language_server: Correct position for "ignore this rule for this file" in vue/astro/svelte files ([ref]) (Sysix)
- d36d227 language_server: Don't lint file on code action when it is already ignored ([ref]) (Sysix)
- 353bfe7 language_server: Check if tsconfig path is a file before starting the `LintService` ([ref]) (Sysix)

### 🚜 Refactor

- 7a0eb57 language_server: Refactor ignore code action logic as a linter fix ([ref]) (Sysix)

### 📚 Documentation

- b83b1bd language_server: Docs for `Backend` struct ([ref]) (Sysix)
- 3106ba0 language_server: Docs for `WorkspaceWorker` ([ref]) (Sysix)

### 🧪 Testing

- be58d6d language_server: Fix test for ServerFormatter in windows ([ref]) (Sysix)
- d7041c1 language_server: Add linebreaks for formatter snapshot ([ref]) (Sysix)



## [1.17.0] - 2025-09-23

### 🚀 Features

- a21ff54 language_server: Introduce `ServerFormatter` ([ref]) (Sysix)

### 🐛 Bug Fixes

- b8790c2 language_server: Output correct position for parser & semantic errors ([ref]) (Sysix)

### 🚜 Refactor

- 0c93f33 language_server: Use minimal text edit for `ServerFormatter` ([ref]) (Sysix)
- 823cb57 langauge_server: Move `Backend` into own file ([ref]) (Sysix)
- dc700f5 language_server: Introduce `LSPFileSystem` ([ref]) (Sysix)
- 873e231 language_server: Move `needs_linter_restart` to `ServerLinter` ([ref]) (Sysix)

### 🧪 Testing

- b807b6f language_server: Skip formatter test on windows ([ref]) (Sysix)
- 2600858 language_server: Add Tester for ServerFormatter ([ref]) (Sysix)
- 37aadf0 language_server: Add `test_and_snapshot_multiple_file` ([ref]) (Sysix)


## [1.16.0] - 2025-09-16

### 🚜 Refactor

- 137896a language_server: Split options for linting and formatting ([ref]) (Sysix)


## [1.15.0] - 2025-09-11

### 🐛 Bug Fixes

- fb9d0f4 language_server: Don't resend diagnostic on save, when `typeAware` is disabled and run is onType ([ref]) (YongSeok Jang (장용석))
- b677376 language_server: Include the diagnostic of the other linter ([ref]) (Sysix)
- 5990f17 linter: Change `typescript/no-confusing-void-expression` to pedantic ([ref]) (Boshen)

### 🚜 Refactor

- 671e0fd language_server: Only store one instance of a diagnostic ([ref]) (Sysix)


## [1.14.0] - 2025-08-30

### 🐛 Bug Fixes

- 902b39b language_server: Split run logic for `oxlint` and `tsgolint` ([ref]) (Sysix)
- 2a910c5 language_server: Disable tsgolint test on big endian ([ref]) (camc314)

### 🚜 Refactor

- 6431033 linter: Move ignore logic to `LintIgnoreMatcher` ([ref]) (Sysix)

### 🧪 Testing

- 33e0e8b language_server: Dont run tsgolint related test on big-edian ([ref]) (Sysix)


## [1.13.0] - 2025-08-26

### 🐛 Bug Fixes

- 648e939 linter: Parse `ignorePatterns` with gitignore syntax ([ref]) (Sysix)


## [1.12.0] - 2025-08-17

### 🚀 Features

- aecacae linter: Support `ignorePatterns` for nested configs ([ref]) (Sysix)

### 🐛 Bug Fixes

- b0558a4 linter: Prevent unsound use of `Allocator` across threads ([ref]) (overlookmotel)

### 🚜 Refactor

- b638371 language_server: Do not check twice for supported extension ([ref]) (Sysix)
- 6c5b8be linter: Create `AllocatorPool` in `Runtime::new` ([ref]) (overlookmotel)




## [1.11.0] - 2025-08-07

### 🚜 Refactor

- 9b9249d oxc_language_server: Remove unnecessary globset ([ref]) (shulaoda)


## [1.10.0] - 2025-08-06

### 🚀 Features

- 5475075 vscode/language_server: Add `tsConfigPath` option ([ref]) (Sysix)

### 🚜 Refactor

- c0e224a linter: Store `ExternalRuleId` in `OxlintOverrides` not raw names ([ref]) (camc314)

### 🎨 Styling

- c15da81 codegen, formatter, linter, minifier, transformer: Re-order imports ([ref]) (Copilot)




## [1.7.0] - 2025-07-16

### 🚀 Features

- d387729 linter: JS custom rules config ([ref]) (camc314)

### 🐛 Bug Fixes

- 1920c6b language_server: Respect the root `.oxlintrc.json` file for `ignorePatterns` ([ref]) (Sysix)
- 853d2bc linter, language_server: Correctly identify usage of `import` plugin ([ref]) (overlookmotel)

### 🚜 Refactor

- 6e54645 language_server: Store `LintService` instead of `Linter` ([ref]) (Sysix)
- 113cf8c linter: Move `LintServiceOptions.paths` to `LintService.with_paths` ([ref]) (Sysix)


## [1.6.0] - 2025-07-07

### 🚀 Features

- f81d336 linter: Introduce `ExternalLinter` struct ([ref]) (camc314)

### 🐛 Bug Fixes

- 5851d2c oxlint: Always follow symlinks; remove cli flag `--symlinks` ([ref]) (Boshen)

### 🚜 Refactor

- 8d1be94 language_server: Fix todo by avoiding allocation ([ref]) (Ulrich Stark)
- 72418ca linter: `RuntimeFileSystem::write_file` take `&str` ([ref]) (overlookmotel)




## [1.3.0] - 2025-06-23

### 🚀 Features

- 1a54184 linter: Add fix for unused disable directive ([ref]) (Sysix)
- 816ff03 linter: Read source text into the arena ([ref]) (camc314)

### 🚜 Refactor

- b39d1fa linter: Output smaller spans for unused disable directives with multiple rules ([ref]) (Sysix)


## [1.2.0] - 2025-06-19

### 🚀 Features

- 38dc614 oxc_linter: Reuse allocators ([ref]) (camc314)
- 094b81c language_server: Add `unusedDisableDirectives` option ([ref]) (Sysix)

### 🚜 Refactor

- abdbaa9 language_server: Use rule name directly from OxcCode instead of parsing out of the stringified version of OxcCode ([ref]) (Nicholas Rayburn)



## [1.0.0] - 2025-06-10

## [0.18.1] - 2025-06-09

### ⚡ Performance

- 7bf25cb language_server: Transform `MessageWithPosition` to `Diagnostic` with less allocations ([ref]) (Sysix)

## [0.18.0] - 2025-06-06

### Refactor

- db0b099 language_server: Convert only once uri to path when creating `ServerLinter` ([ref]) (Sysix)
- ccceb52 language_server: Simplify `workspace/didChangeConfiguration` call ([ref]) (Sysix)

## [0.17.0] - 2025-05-30

### Features

- 2083d33 linter/language_server: Add second editor suggestion for `react/forward-ref-uses-ref` ([ref]) (Sysix)

### Bug Fixes

- 7af5bb1 oxc_language_server: Include save option for text document sync capability ([ref]) (Nicholas Rayburn)

### Performance

- 0ed6c1a language_server: Use `Arc<RwLock>` instead of `Mutex` for workspace workers ([ref]) (Sysix)

### Refactor

- 042a3f3 linter: Use `PossibleFixes` instead of `Option<Fix>` ([ref]) (Sysix)

## [0.16.12] - 2025-05-25

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Features

- 0c1f382 language_server: Watch for files inside `.oxlintrc.json` extends ([ref]) (Sysix)
- 1675b2c language_server: Tell clients to watch for .oxlintrc.json files ([ref]) (Sysix)

### Bug Fixes

- 0df5147 language_server: Correctly disable nested config search ([ref]) (Sysix)

### Refactor

- 0d192e8 language_server: Introduce `ServerLinter.extended_paths` property ([ref]) (Sysix)
- ff8f519 language_server: Restructure `initialized` function ([ref]) (Sysix)
- 6b68de0 language_server: Add intern capability for `didChangeWatchedFiles.dynamicRegistration` ([ref]) (Sysix)
- 35761ae language_server/editor: Refresh file watchers without restarting the server (didChangeConfiguration) ([ref]) (Sysix)
- d5fdf17 language_server/editor: Refresh file watchers without restarting the server (didChangeWorkspaceFolders) ([ref]) (Sysix)
- 9f3a14a linter: Cleanup diagnostic and docs for `eslint/no-console` ([ref]) (Ulrich Stark)

## [0.16.11] - 2025-05-16

### Features

- 078bf0b language_server: Better fallback handling when passing invalid `Options` values ([ref]) (Sysix)
- be7f7e1 language_server/editor: Support multi workspace folders ([ref]) (Sysix)

### Bug Fixes

- 89cc21b language_server: Normalize oxlintrc config path ([ref]) (Sysix)
- 39063ce linter: Reword diagnostic message for no-control-regex ([ref]) (camc314)

### Refactor

- 3cc1466 language_server: New configuration structure for `initialize` and `workspace/didChangeConfiguration` ([ref]) (Sysix)
- bd2ef7d language_server: Use `Arc` for `diagnostic_report_map` ([ref]) (Sysix)
- bb999a3 language_server: Avoid cloning linter by taking reference in LintService ([ref]) (Ulrich Stark)

## [0.16.10] - 2025-05-09

### Features

- e1bc037 language_server: Request for workspace configuration when client did not send them in `initialize` ([ref]) (Sysix)
- 3bd339b language_server: Provide commands / code actions for unopened files ([ref]) (Sysix)

### Bug Fixes

- f3cc3a2 language_server: Request client for configuration when no configuration is passed in `workspace/didChangeConfiguration` ([ref]) (Sysix)
- 24fcb1e language_server: Return server version `initialize` response ([ref]) (Sysix)

### Performance

- 00ffbc9 language_server: Do not request for configuration when all workers are ready ([ref]) (Sysix)
- 96cca22 language_server: Use `simdutf8` when reading files from file system ([ref]) (Sysix)

### Refactor

- 553ab5b language_server: Remove `OnceCell` from `WorkspaceWorker.root_uri` ([ref]) (Sysix)
- f43fd18 language_server: Move the initialization of `ServerLinter` into a separate call ([ref]) (Sysix)
- 39e0463 language_server: Move `nested_configs` to `ServerLinter` ([ref]) (Sysix)
- 9ec13f6 language_server: Move `gitignore_glob` to `ServerLinter` ([ref]) (Sysix)
- 3d47159 language_server: Use `IsolatedLintHandlerFileSystem` ([ref]) (Sysix)
- 3d794f6 language_server: Move functions related to `ServerLinter` to `ServerLinter` ([ref]) (Sysix)
- 79819cc linter: Move around some config store logic ([ref]) (camc314)

## [0.16.9] - 2025-05-02

### Bug Fixes

- 46665bd langage_server: Fix initialize nested configs ([ref]) (Sysix)
- 98bcd5f lsp: Incorrect quick fix offset in vue files ([ref]) (camc314)

### Testing

- 9ebf3d4 language_server: Refactor tester to use WorkspaceWorker ([ref]) (Sysix)
- 5a709ad language_server: Add test for `init_nested_configs` ([ref]) (Sysix)
- 2615758 language_server: Fix slow test ([ref]) (Alexander S.)
- fd18aaa language_server: Skip slow test ([ref]) (overlookmotel)
- f6f1c5c lsp: Include fixed content in lsp snapshots ([ref]) (camc314)

## [0.16.8] - 2025-04-27

### Bug Fixes

- f3eac51 language_server: Fix max integer values for range position ([ref]) (Alexander S.)
- d309e07 language_server: Fix panics when paths contains specials characters like `[` or `]` ([ref]) (Alexander S.)
- 91ce77a language_server: Temporary ignore tests that panic on Windows ([ref]) (Yuji Sugiura)

### Refactor

- f6c6969 language_server: Make linter independent of `Backend` ([ref]) (Sysix)
- db05a15 language_server: Do not request for worspace configuration when the client does not support it ([ref]) (Sysix)
- 9f9e0e5 language_server: Move code actions into own file ([ref]) (Sysix)

### Testing

- 9f43a58 language_server: Fix broken tests in windows ([ref]) (Sysix)

## [0.16.7] - 2025-04-21

### Features

- bb8a078 language_server: Use linter runtime ([ref]) (Sysix)

### Bug Fixes

- df488d4 language_server: Workspace edits as one batch when `source.fixAll.oxc` is the context ([ref]) (Sysix)

### Performance

- 21f3175 langage_server: Prebuild `IsolatedLintHandler` ([ref]) (Sysix)

### Refactor

- 2935103 language_server: Report info as warning instead of error when falling back to default config ([ref]) (Sysix)

## [0.16.6] - 2025-04-14

### Features

- 0370363 language_server: Switch `tower-lsp` to `tower-lsp-server` ([ref]) (Boshen)

### Bug Fixes

- 664342b language_server: Diable nested configuration when config path is provided ([ref]) (Sysix)

### Performance

- e0057c3 language_server: Only restart internal linter once when multiple config changes detected ([ref]) (Sysix)

### Refactor

- a95ba40 language_server: Make server more error resistance by falling back to default config ([ref]) (Sysix)

### Testing

- 4a6bb21 language_server: Add test for `import` plugin integration ([ref]) (Sysix)

## [0.16.5] - 2025-04-07

### Features

- 2f6810a editor: Add named fixes for code actions ([ref]) (camchenry)
- 32b9d1e language_server: Add `fix_kind` flag ([ref]) (Sysix)
- dab1bd8 language_server: Search for nested configurations by initialization ([ref]) (Sysix)

### Bug Fixes

- d691701 various: Unwrap `Result` of `write!` macro ([ref]) (overlookmotel)

### Performance

- b34e876 linter: Avoid cloning filters by refactoring functions to take references ([ref]) (Ulrich Stark)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.16.4] - 2025-04-01

- da6336c language_server: [**BREAKING**] Remove `enable` configuration, the client should shutdown the server instead ([ref]) (Sysix)

### Bug Fixes

- 07f2a25 editor: Enable regex parsing in language server ([ref]) (camchenry)
- fcf7702 language_server: Start from a default oxlint configuration + SafeFix for nested configuration ([ref]) (Sysix)

### Refactor

- c0e5251 language_server: Set `null` as a default value for `configPath` ([ref]) (Sysix)
- d8e49a1 linter: Compute lintable extensions at compile time ([ref]) (camchenry)

## [0.16.3] - 2025-03-25

### Bug Fixes

- 2d7b0cf editor: Re-add tester and prevent empty inverted diagnostics  ([ref]) (camchenry)

### Refactor

- ad06194 linter: Add fixer for `typescript-eslint/no-non-null-asserted-optional-chain` ([ref]) (camchenry)

### Testing

- 71dce1f editor: Add end-to-end tests for linter output ([ref]) (Cam McHenry)
- c2f1be0 editor: Add tests for `offset_to_position` ([ref]) (camchenry)

## [0.16.1] - 2025-03-20

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features

- 0973356 editor: Support nested configs ([ref]) (Nicholas Rayburn)
- ea7e3f0 oxc_language_server: Support nested configs ([ref]) (Nicholas Rayburn)

### Documentation

- 8bc70b3 language_server: Tell about Initialization options + didChangeWatchedFiles for nested configuration ([ref]) (Alexander S.)

## [0.15.14] - 2025-03-11

### Features

- fc74849 linter: Inherit `rules` via the extended config files ([ref]) (camchenry)

## [0.15.12] - 2025-02-23

### Bug Fixes

- 94bd2d8 language_server: Fix `clippy::significant_drop_in_scrutinee` warning ([ref]) (Boshen)

### Refactor

- 6ec81ef language_server: Use `papaya` instead of `dashmap` ([ref]) (Boshen)

