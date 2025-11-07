# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).


## [0.10.0] - 2025-11-04

### 🚀 Features

- b77f254 oxfmt,formatter: Support `embeddedLanguageFormatting` option ([ref]) (leaysgur)
- 898d6fe oxfmt: Add embedded language formatting with Prettier integration ([ref]) (Boshen)

### 🐛 Bug Fixes

- daacf85 oxfmt: Release build fails ([ref]) (Dunqing)
- f5d0348 oxfmt: Sync `dependencies` with `npm/oxfmt` and `apps/oxfmt` ([ref]) (leaysgur)

### 🚜 Refactor

- 27b4f36 diagnostic: Remove `path` from sender ([ref]) (camc314)


## [0.9.0] - 2025-10-30

### 🚜 Refactor

- 5de99c2 formatter: Export unified way to get_parse_options ([ref]) (leaysgur)

### 💼 Other

- aceff66 oxfmt: V0.9.0 ([ref]) (Boshen)



## [0.8.0] - 2025-10-22

### 🚀 Features

- 006708d oxfmt: Support `ignorePatterns` in oxfmtrc ([ref]) (leaysgur)


## [0.7.0] - 2025-10-21

### 🚀 Features

- 6dfcd80 oxfmt: Search both .json and .jsonc config file ([ref]) (leaysgur)

### 🐛 Bug Fixes

- 7a420a1 oxfmt: Handle `.d.ts` file correctly ([ref]) (leaysgur)

### 🚜 Refactor

- 6fa7420 oxfmt: Use custom ignore builder ([ref]) (leaysgur)


## [0.6.0] - 2025-10-20

### 🚀 Features

- 7f91a26 oxfmt: Handle ignoring files ([ref]) (leaysgur)
- 199a2c6 oxfmt: Support `--with-node-modules` option ([ref]) (leaysgur)
- 26c5f5a oxfmt: Ignore VCS directories by default ([ref]) (leaysgur)
- fec2ed9 oxfmt: Use Prettier style config key and value ([ref]) (leaysgur)
- 1b58521 oxfmt,language_server: Enable JSX for all JS source type ([ref]) (leaysgur)

### 🐛 Bug Fixes

- ef02760 oxfmt: Handle relative path starts with dot ([ref]) (leaysgur)
- ee37f5d oxfmt: Handle default cwd correctly ([ref]) (leaysgur)
- 0961c3a oxlint,oxfmt: Skip traversing `.git` directories ([ref]) (Boshen)

### 🚜 Refactor

- b7926f3 oxfmt: Update CLI --help details ([ref]) (leaysgur)
- 173168b oxfmt: Refactor walk.rs and format.rs relationship ([ref]) (leaysgur)
- aea9d79 oxfmt: Pass `PathBuf` from walk.rs to service.rs ([ref]) (leaysgur)

### 🧪 Testing

- 7c42ea0 oxfmt: Remove args from snapshot file name ([ref]) (leaysgur)


## [0.5.0] - 2025-10-14

### 🚀 Features

- 51ddfa8 oxfmt: Support `.oxfmtrc.json(c)` config file ([ref]) (leaysgur)

### 🐛 Bug Fixes

- 0f19be0 oxfmt: Normalize path delimiter on Windows ([ref]) (leaysgur)



## [0.3.0] - 2025-09-19

### 🐛 Bug Fixes

- 55775ce oxfmt: Fix up the half-finished lines ([ref]) (leaysgur)

### ⚡ Performance

- 59db021 oxfmt: Walk and format at the same time ([ref]) (leaysgur)


## [0.2.0] - 2025-09-16

### 💥 BREAKING CHANGES

- d90bebc oxfmt: [**BREAKING**] Change default behavior more `cargo fmt` like ([ref]) (leaysgur)

### 🧪 Testing

- afa2297 oxfmt: Fix failing tests on Windows ([ref]) (leaysgur)
- 5fbffcf oxfmt: Enable changing `cwd` during tests ([ref]) (leaysgur)


## [0.1.0] - 2025-09-12

### 🚀 Features

- 1d72f8b oxfmt: Support --no-error-on-unmatched-pattern ([ref]) (leaysgur)

### 🐛 Bug Fixes

- d6628bf oxfmt: Print sorted output ([ref]) (leaysgur)
- 056f6de oxfmt: Set preserve_parens: false to prevent panic ([ref]) (leaysgur)

### 🚜 Refactor

- 6b74078 formatter: Move `is_supported_source_type` to `oxc_formatter` crate ([ref]) (Sysix)

### 🧪 Testing

- 83d735b oxfmt: Use normalized path separator ([ref]) (leaysgur)
- 289ef9b oxfmt: Add tests setup ([ref]) (leaysgur)



