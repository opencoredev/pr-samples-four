# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [1.26.0] - 2025-11-05

### 🚀 Features

- 230e34c linter/plugins: Allow js plugins to access settings ([ref]) (Arsh)
- 7a00691 linter/no-deprecated: Add rule ([ref]) (camc314)
- ab065a9 tsgolint: Improve diagnostic messages with file reference ([ref]) (camc314)
- 979ec04 linter: Pretty print tsgolint internal diagnostics ([ref]) (camc314)

### 🐛 Bug Fixes

- 40231a6 linter/plugins, napi/parser: Add `parent` field to `FormalParameterRest` and `TSParameterProperty` in TS type defs ([ref]) (overlookmotel)
- 861508a linter/plugins: Make `parent` fields in TS type defs non-optional ([ref]) (overlookmotel)
- 7f079ab ast/estree: Fix raw transfer deserializer for `AssignmentTargetPropertyIdentifier` ([ref]) (overlookmotel)
- 56c6627 linter/plugins: Resolve JS plugins only with conditions Node.js supports ([ref]) (sapphi-red)
- f376e61 linter: Bundle `@typescript-eslint/scope-manager` ([ref]) (Arsh)
- 80a187c linter: Add offset for parsing error in partial loading files ([ref]) (Liang Mi)

### 🚜 Refactor

- 636e7ed linter/plugins: Shorten `ScopeManager` code ([ref]) (overlookmotel)
- a7cf856 ast/estree: Shorten raw transfer deserializer for `AssignmentTargetPropertyIdentifier` ([ref]) (overlookmotel)

### 📚 Documentation

- a7d9f1d linter/plugins: Reformat and clarify `ScopeManager` JSDoc comments ([ref]) (overlookmotel)
- 69e61d4 linter/plugins: Update comment ([ref]) (overlookmotel)

### ⚡ Performance

- 8b31daa linter/plugins: Small optimizations to `ScopeManager` ([ref]) (overlookmotel)
- 4c0ba92 linter/plugins: Use singleton object for `ScopeManager` ([ref]) (overlookmotel)
- c82fab0 ast/estree: Remove pointless assignments from raw transfer deserializers ([ref]) (overlookmotel)
- ee9f2f4 linter/plugins: Faster check for `cwd` ([ref]) (overlookmotel)

### 🧪 Testing

- 48e646b oxlint/lsp: Update snapshot for invalid syntax test ([ref]) (Sysix)
- dbc260b linter: Disable tsgolint exit code specific test on windows ([ref]) (camc314)


## [1.25.0] - 2025-10-30

### 💥 BREAKING CHANGES

- 659fd37 linter: [**BREAKING**] `tsgolint`: request fixes when necessary ([ref]) (camchenry)

### 🚀 Features

- ed24d60 linter: Expose tsgolint program diagnostics ([ref]) (camc314)
- f7bef73 linter/plugins: Scope manager API ([ref]) (Arsh)
- 3e15cdd linter/strict-boolean-expression: Add rule ([ref]) (camc314)
- bd74603 linter: Add support for vitest/valid-title rule ([ref]) (Tyler Earls)

### 🐛 Bug Fixes

- 597340e ast-tools: Use oxfmt to format generated code ([ref]) (camc314)
- 2de9f39 linter/plugins: Fall back to package name if meta.name is missing ([ref]) (Peter Wagenet)

### 🧪 Testing

- bf898e5 linter: Increase stability of tsgolint test cases ([ref]) (camc314)


## [1.24.0] - 2025-10-22

### 🚀 Features

- 54ec8e3 linter: Add `cwd` property to JS plugin `Context` ([ref]) (magic-akari)
- 9700a56 linter/plugins: Comment-related APIs ([ref]) (Arsh)
- bec7a7d semantic: Add scope to `TSConstructorType` ([ref]) (camc314)
- b1a9a03 linter/plugins: Implement `SourceCode#getAllComments` ([ref]) (Arsh)

### 🐛 Bug Fixes

- 28e76ec oxlint: Resolving JS plugin failing when `extends` is used ([ref]) (camc314)
- 78ee7b8 linter/plugins: Handle utf16 characters within comment spans ([ref]) (Arsh)
- 47d8db1 linter/plugins: Prevent `comments` being accessed after file is linted ([ref]) (overlookmotel)
- 5238891 linter/plugins: Add `comments` field to TS type def for `Program` ([ref]) (overlookmotel)
- 84b2605 linter/plugins: Remove `parent` property from comments ([ref]) (overlookmotel)
- 0961c3a oxlint,oxfmt: Skip traversing `.git` directories ([ref]) (Boshen)

### 🚜 Refactor

- 4520695 linter/plugins: Reorganise `SourceCode` methods ([ref]) (overlookmotel)
- 6942d75 linter/plugins: Shorten import of comment-related `SourceCode` methods ([ref]) (overlookmotel)
- b9a3f46 linter/plugins: Move scope-related `SourceCode` methods into separate file ([ref]) (overlookmotel)
- cd068aa linter/plugins: Move token-related `SourceCode` methods into separate file ([ref]) (overlookmotel)
- ec816ba linter/plugins: Move comments-related code into separate file ([ref]) (overlookmotel)
- e9c3b18 linter/plugins: Update outdated comment ([ref]) (overlookmotel)
- 14de671 linter/plugins: Simplify `comments` getter ([ref]) (overlookmotel)
- b402024 linter/plugins: Rename function ([ref]) (overlookmotel)
- 85a2743 linter/plugins, napi/parser: Remove extraneous code from raw transfer deserializers ([ref]) (overlookmotel)
- 2b14abc napi/parser: Shorten raw transfer deserializer for `Comment` ([ref]) (overlookmotel)

### 📚 Documentation

- 207b62b linter/plugins: Correct JSDoc comments for `SourceCode` tokens methods ([ref]) (overlookmotel)
- cd266b4 linter/plugins: Improve docs for comments APIs ([ref]) (overlookmotel)

### ⚡ Performance

- 10182e8 linter/plugins: Use binary search ([ref]) (Arsh)
- e6f351d linter/plugins: Speed up `SourceCode#getAncestors` ([ref]) (overlookmotel)
- 58ba6d6 linter/plugins: Lazy deserialize comments array ([ref]) (Arsh)

### 🎨 Styling

- 3029dfb linter/plugins: Reorder code ([ref]) (overlookmotel)

### 🧪 Testing

- 5933097 oxlint: Add test for nested configs importing the same plugin 2x ([ref]) (camc314)
- 6570f36 linter/custom-plugins: Snapshot test start, end, range, and loc for comments ([ref]) (Arsh)


## [1.23.0] - 2025-10-13

### 🐛 Bug Fixes

- 6fce7f4 oxlint/changelog: Remove duplicate changelog entries ([ref]) (camc314)
- 74e52f3 linter/plugins: Resolve JS plugins with ESM condition names ([ref]) (magic-akari)

### 🚜 Refactor

- 4f301de napi/parser, linter/plugins: Improve formatting of generated code ([ref]) (overlookmotel)
- 68c0252 napi/parser, linter/plugins: Shorten generated raw transfer deserializer code ([ref]) (overlookmotel)
- 20e884e linter: Store `LintService` in `LintRunner` ([ref]) (Sysix)

### ⚡ Performance

- 31766fd linter/plugins: Provide `loc` via prototype ([ref]) (overlookmotel)

### 🧪 Testing

- 8d8881d linter/plugins: Expand tests for module resolution of plugins ([ref]) (overlookmotel)


## [1.22.0] - 2025-10-08

### 🐛 Bug Fixes

- 0dcdbd1 oxlint: Bundle esquery ([ref]) (camc314)


## [1.21.0] - 2025-10-08

### 🚀 Features

- 576be20 linter/plugins: Support selectors DSL ([ref]) (overlookmotel)
- b2de44f linter/plugins: Support interpolation in normal diagnostic `message` ([ref]) (overlookmotel)
- 382c5be linter/plugins: Support placeholders in messageIds ([ref]) (camc314)
- 529e88e linter/plugins: Support `messageId`s ([ref]) (camc314)
- 0ec0847 ci: Run napi tests on windows ([ref]) (camc314)

### 🐛 Bug Fixes

- 88ec1bd linter/plugins: Fix error messages ([ref]) (overlookmotel)
- 18616c2 oxlint: Ignore fixtures dir for vitest ([ref]) (camc314)
- ec02fe8 oxlint: Normalize path separators in snapshot tests ([ref]) (camc314)
- 96663fb linter/plugins: Do not call `before` hook if empty visitor ([ref]) (overlookmotel)
- 52f04bd linter: Use `pathToFileURL` for importing plugins to ensure correct URL format ([ref]) (camc314)
- 1ea0d46 oxlint: Resolve tsdown deprecation warning ([ref]) (camc314)

### 🚜 Refactor

- 3b26bf3 linter/plugins: Split adding visit function to compiler visitor into multiple functions ([ref]) (overlookmotel)
- af3a75e linter/plugins: Track ancestors while walking AST ([ref]) (overlookmotel)
- f279f0b linter/plugins: Do not lazy-load visitor keys ([ref]) (overlookmotel)
- 5e99ed3 linter/plugins: Allow nullish values as `message` or `messageId` ([ref]) (overlookmotel)
- dc30938 linter/plugins: Remove default value from `Context` constructor ([ref]) (overlookmotel)
- 28cfae0 oxlint: Use `vitest`s built in file snapshot comparison ([ref]) (camc314)
- 06b0e9f linter/plugins: Convert generated files to TS ([ref]) (overlookmotel)
- 52f35c6 napi/parser, linter/plugins: Rename `types.js` to `type_ids.js` ([ref]) (overlookmotel)

### ⚡ Performance

- 26435a1 linter/plugins: Small perf optimizations ([ref]) (overlookmotel)
- d8a8be1 linter/plugins: Avoid private methods ([ref]) (overlookmotel)

### 🧪 Testing

- d8da4a4 linter/plugins: Clarify tests for message placeholders ([ref]) (overlookmotel)


## [1.20.0] - 2025-10-06

### 🚀 Features

- d16df93 linter: Support disable directives for type aware rules ([ref]) (camc314)
- a2914fe linter/plugins: Add `loc` field getter to all AST nodes ([ref]) (overlookmotel)
- 07193c2 linter/plugins: Implement `SourceCode#getAncestors` ([ref]) (overlookmotel)
- c8de6fe linter/plugins: Add `parent` field to AST nodes ([ref]) (overlookmotel)
- 5505a86 linter/plugins: Include `range` field in AST ([ref]) (overlookmotel)
- 1347de4 linter/plugins: Accept diagnostics with `loc` ([ref]) (overlookmotel)
- aefc8b3 linter/plugins: Implement `SourceCode#getIndexFromLoc` and `getLocFromIndex` ([ref]) (overlookmotel)
- 93807db linter/plugins: Implement `SourceCode#lines` property ([ref]) (overlookmotel)
- 2f8c985 linter/plugins: Implement `SourceCode#visitorKeys` property ([ref]) (overlookmotel)
- b69028f linter/plugins: Implement `SourceCode#ast` property ([ref]) (overlookmotel)
- bdf9010 linter/plugins: Add `SourceCode` API ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 9a902c0 linter/plugins: Make `range` field non-optional on AST types ([ref]) (overlookmotel)
- 46cceb8 linter/rules-of-hooks: Correctly place primary span to fix disable directive ([ref]) (camc314)

### 🚜 Refactor

- 1489376 napi/parser, linter/plugins: Minify walker code ([ref]) (overlookmotel)
- c8eeeb5 linter/plugins: Remove build-time dependency on `napi/parser` ([ref]) (overlookmotel)
- fb1a067 linter/plugins: Bundle walker and AST types map ([ref]) (overlookmotel)
- 93d8164 linter/plugins: Export AST types direct from `oxlint` package ([ref]) (overlookmotel)
- 230d996 linter/plugins: `SourceCode#getText` use `range` ([ref]) (overlookmotel)
- 6e52bbd linter/plugins: Move location-related code into separate file ([ref]) (overlookmotel)
- 13f1003 linter/plugins: Share `ast` between files ([ref]) (overlookmotel)
- 79eadf8 linter: Introduce `LintRunner` ([ref]) (camc314)
- 65873ba linter/plugins: Add stubs for all `SourceCode` methods ([ref]) (overlookmotel)
- 989ce2f linter/plugins: Convert `Node` type to interface ([ref]) (overlookmotel)

### ⚡ Performance

- e75d42d napi/parser, linter/plugins: Remove runtime `preserveParens` option from raw transfer deserializers ([ref]) (overlookmotel)
- 2e57351 linter/plugins: Initialize `lineStartOffsets` as `[0]` ([ref]) (overlookmotel)
- c27a393 linter/plugins: Deserialize AST on demand ([ref]) (overlookmotel)
- 95a8cc4 linter/plugins: Use singleton for `SourceCode` ([ref]) (overlookmotel)


### 🧪 Testing

- 0061ce7 linter: Add more tests for disable directives in partial loadable files ([ref]) (camc314)
- 1387aaa linter/plugins: Test `createOnce` returning no visitor functions ([ref]) (overlookmotel)


## [1.19.0] - 2025-09-29

### 🚀 Features

- acd1266 linter/plugins: `oxlint` export types ([ref]) (overlookmotel)
- 00954de linter/plugins: Remove `--js-plugins` CLI option ([ref]) (overlookmotel)
- b4d716f linter/plugins: Move custom JS plugin config to `jsPlugins` ([ref]) (overlookmotel)
- 9c3afea linter/plugins: Support fixes ([ref]) (overlookmotel)
- 1472147 linter: Move `no-unused-expressions` to correctness ([ref]) (camchenry)
- c796966 linter/plugins: Add `meta` property to rules ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 39a171e linter: Get cli args on JS side, to avoid runtime inconsistencies ([ref]) (camc314)
- e045391 linter/plugins: Error on JS plugin with reserved name ([ref]) (overlookmotel)
- 37f6b09 linter/plugins: Make `null` a valid value for `meta.fixable` ([ref]) (overlookmotel)
- e9a14d1 linter/plugins: Allow `fix` function to return `undefined` ([ref]) (overlookmotel)
- ee9ecbe linter/plugins: Fix TS type for fixer methods ([ref]) (overlookmotel)
- 03d1684 linter/plugins: Output warning on first JS plugin load ([ref]) (overlookmotel)
- 9716f7c linter/plugins: Fix TS types ([ref]) (overlookmotel)
- 4a4fce8 linter: Fix cli argument parsing ([ref]) (camc314)
- 9f3e2bc linter/plugins: Output errors thrown in JS plugins ([ref]) (overlookmotel)
- d8e9cc5 linter/plugins: Validate type of `before` and `after` hooks ([ref]) (overlookmotel)

### 🚜 Refactor

- 61ec0a7 linter/plugins: Simplify creation of `context` in `defineRule` ESLint shim ([ref]) (overlookmotel)
- 3b1fe6f linter/plugins: Flatten directory structure of `dist` ([ref]) (overlookmotel)
- d52cba6 linter: Bump TSDown to latest ([ref]) (overlookmotel)
- 983dd1b linter/plugins: Add `Fixer` type ([ref]) (overlookmotel)
- 2f8b076 linter/plugins: Remove dead code ([ref]) (overlookmotel)
- e69cd86 linter/plugins: `loadPluginImpl` return an object ([ref]) (overlookmotel)

### 📚 Documentation

- b19f5bc linter/plugins: Improve JSDoc comments for `definePlugin` and `defineRule` ([ref]) (overlookmotel)

### ⚡ Performance

- 2575065 linter/plugins: Store if rule is fixable as boolean ([ref]) (overlookmotel)

### 🧪 Testing

- a9b603e linter/plugins: Convert all plugins in tests to TS ([ref]) (overlookmotel)
- 6ff3a23 linter/plugins: Add tests for `.ts`, `.mts`, `.cts` plugin files ([ref]) (overlookmotel)
- 8988d64 linter/plugins: Add line breaks to plugins files ([ref]) (overlookmotel)
- 52db331 linter/plugins: Type-check test fixtures ([ref]) (overlookmotel)
- aca083a linter/plugins: Include stderr output in snapshots ([ref]) (overlookmotel)
- a3c8f46 linter/plugins: Do not run `pnpm` in tests ([ref]) (overlookmotel)
- 0029b7f linter/plugins: Normalize line breaks in snapshots ([ref]) (overlookmotel)
- 7f2c101 linter/plugins: Specify path to `node` in tests ([ref]) (overlookmotel)
- fc14abc linter/plugins: Format test fixtures ([ref]) (overlookmotel)
- a6f965f linter/plugins: Simplify configs in test fixtures ([ref]) (overlookmotel)
- b1685f7 linter/plugins: Refactor tests ([ref]) (overlookmotel)
- 788e495 linter/plugins: Improve ESLint compat tests ([ref]) (overlookmotel)
- 5750077 linter/plugins: Fix file paths in snapshots ([ref]) (overlookmotel)
- 5c862f9 linter/plugins: Standardize test fixture structure ([ref]) (overlookmotel)


## [1.18.0] - 2025-09-24

### 🐛 Bug Fixes

- 314c27d linter/plugins: `definePlugin` apply `defineRule` to rules ([ref]) (overlookmotel)
- 7bd01ed linter/plugins: `defineRule` call `createOnce` lazily ([ref]) (overlookmotel)
- fb3e7e3 linter/plugins: `defineRule` accept visitor with no `before` / `after` hooks ([ref]) (overlookmotel)

### 🚜 Refactor

- 3a706a7 linter: Rename `LintRunner` to `CliRunner` ([ref]) (camc314)

### ⚡ Performance

- ce538c7 linter/plugins: Load methods of globals into local vars ([ref]) (overlookmotel)

### 🧪 Testing

- 2fd4b1e linter/plugins: Rename test ([ref]) (overlookmotel)
- f2b3934 linter/plugins: Test returning `false` from `before` hook skips visitation in ESLint ([ref]) (overlookmotel)
- b109419 linter/plugins: Align ESLint plugin with Oxlint ([ref]) (overlookmotel)


## [1.17.0] - 2025-09-23

### 🚀 Features

- f47f978 linter/plugins: Add `definePlugin` API ([ref]) (overlookmotel)
- 3e117c6 linter/plugins: Add `defineRule` API ([ref]) (overlookmotel)
- 2dc8adb linter/plugins: Add `createOnce` API ([ref]) (overlookmotel)
- bef8753 linter/plugins: ESTree-compatible AST for JS plugins ([ref]) (overlookmotel)
- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)
- b52389a node: Bump `engines` field to require Node.js 20.19.0+ for ESM support ([ref]) (Copilot)
- c75ae8c linter/plugins: Add options to `Context` ([ref]) (overlookmotel)
- 53d04dd linter: Convert `oxlint` to NAPI app ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 1f4be38 napi/parser: Generate `.d.mts` extension for types ([ref]) (Daniel Roe)
- a018756 linter/plugins: Pin `tsdown` dependency to 0.15.1 ([ref]) (overlookmotel)
- a34918a linter/plugins: Avoid lint warnings compiling WASM or big-endian ([ref]) (overlookmotel)
- dd3843f linter: Set package version in `package.json` ([ref]) (overlookmotel)
- fac7624 linter/plugins: Improve error for no JS plugins ([ref]) (overlookmotel)

### 🚜 Refactor

- bb040bc parser, linter: Replace `.mjs` files with `.js` ([ref]) (overlookmotel)
- 0d48511 linter/plugins: Improve handling `Context` method calls in `createOnce` ([ref]) (overlookmotel)
- 6bc7664 oxlint: Run oxlint before tsgolint ([ref]) (camc314)
- ac3e9e9 napi/parser: Move JS code into `src-js` directory ([ref]) (overlookmotel)
- 7e0d736 linter/plugins: Rename `--experimental-js-plugins` to `--js-plugins` ([ref]) (overlookmotel)
- 6245c8c linter/plugins: Make `Context` properties getters ([ref]) (overlookmotel)
- a2342a6 linter/plugins: Import named in tests ([ref]) (overlookmotel)

### 📚 Documentation

- 601c876 linter: Add comment explaining why Mimalloc is feature-gated ([ref]) (overlookmotel)

### ⚡ Performance

- 4d04c6e linter/plugins: Flatten `LintFileResult` fields ([ref]) (overlookmotel)
- a79af0a linter: Replace `for (... of ...)` loops ([ref]) (overlookmotel)

### 🎨 Styling

- 8083740 linter: Import `Serialize` at top level ([ref]) (overlookmotel)

### 🧪 Testing

- f51240e linter/plugins: Tests for different import styles ([ref]) (overlookmotel)
- 407c95e linter/plugins: Check `this` is undefined in visit functions ([ref]) (overlookmotel)
- f023a22 linter/plugins: Include stack trace in plugin loading errors ([ref]) (overlookmotel)

### 💼 Other

- 0630d68 linter: Build `oxlint` locally with Mimalloc in release mode ([ref]) (overlookmotel)


## [1.16.0] - 2025-09-16

### 🐛 Bug Fixes

- 3af1e5d linter/no-unsafe-declaration-merging: Always mark first span as primary ([ref]) (camc314)
- 12baf5e linter/exhaustive-deps: Respect primary span when identifying disable directive location ([ref]) (camc314)
- 09428f6 linter/plugins: Remove outdated comment ([ref]) (overlookmotel)
- a294721 linter/plugins: Exit early if JS plugins enabled on unsupported platforms ([ref]) (overlookmotel)
- 68a2280 linter/plugins: More graceful exit for `--experimental-js-plugins` CLI option ([ref]) (overlookmotel)

### 🚜 Refactor

- 7346099 linter: Move `oxlint` application code into separate module ([ref]) (overlookmotel)
- 6dd4107 linter: Remove `#[cfg(test)]` attributes from `tester` module ([ref]) (overlookmotel)
- c40c6ef linter/plugins: Directory for JS plugins-related code ([ref]) (overlookmotel)
- 1fd993f napi/oxlint: Rename `napi/oxlint2` to `napi/oxlint` ([ref]) (overlookmotel)

### 🎨 Styling

- 99a7638 linter: Add comments + re-organise imports ([ref]) (overlookmotel)

### 🧪 Testing

- fb2d087 linter: Set CWD for tests ([ref]) (overlookmotel)


## [1.15.0] - 2025-09-11

### 💥 BREAKING CHANGES

- edc70ea allocator/pool: [**BREAKING**] Remove `disable_fixed_size` Cargo feature ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 0d867b1 linter: Skip running tsgolint when no files need type aware linting ([ref]) (Copilot)

### 🚜 Refactor

- 7775c21 linter/plugins: Remove `oxlint2` Cargo feature ([ref]) (overlookmotel)
- 6cd6be2 linter: Add `--experimental-js-plugins` CLI arg ([ref]) (overlookmotel)
- 2f02ac6 linter/plugins: Remove `disable_oxlint2` Cargo feature ([ref]) (overlookmotel)
- ff9e4fb linter/plugins: Use fixed-size allocators when `ExternalLinter` exists ([ref]) (overlookmotel)
- 91759c6 linter/plugins: Only use `RawTransferFileSystem` if JS plugins registered ([ref]) (overlookmotel)
- 118020c linter/plugins: Discard `ExternalLinter` if no JS plugins registered ([ref]) (overlookmotel)
- 8d30bce linter/tsgolint: Report an error if the tsgolint exe could not be found ([ref]) (camc314)
- d245376 oxlint: Remove unused `runner` module ([ref]) (camc314)

### 🧪 Testing

- 58e6c94 oxlint: Add test for ignorePatterns whitelist ([ref]) (Sysix)


## [1.14.0] - 2025-08-30

### 🚜 Refactor

- 6431033 linter: Move ignore logic to `LintIgnoreMatcher` ([ref]) (Sysix)

### 📚 Documentation

- 51d3840 linter: Update oxlint CLI help message on `.oxlintrc.json` config file ([ref]) (0xCLARITY)

### 🧪 Testing

- 6eeeb67 oxlint: Add test for ignore patterns referenced by symlink file ([ref]) (Sysix)


## [1.13.0] - 2025-08-26

### 💥 BREAKING CHANGES

- 63abd7c oxlint: [**BREAKING**] Do not ignore hidden dot directories by default ([ref]) (Sysix)

### 🐛 Bug Fixes

- 648e939 linter: Parse `ignorePatterns` with gitignore syntax ([ref]) (Sysix)

### 🚜 Refactor

- c138fad linter: Avoid fs reads in `TsGoLintState` when `--silent` is used ([ref]) (Sysix)


## [1.12.0] - 2025-08-17

### 🚀 Features

- da3c7fb oxlint: Oxlint v0.0.3 ([ref]) (Boshen)
- aecacae linter: Support `ignorePatterns` for nested configs ([ref]) (Sysix)
- 61112a3 linter: Add 36 new TypeScript ESLint rules with comprehensive test fixtures ([ref]) (Copilot)

### 🐛 Bug Fixes

- 66a350e oxlint: Should type linting files after ignore ([ref]) (Boshen)
- 43b1c5a linter: Do not count type-aware rules, when not enabled ([ref]) (Sysix)
- a0ccada tsgolint: Handle non-zero exit status from tsgolint process ([ref]) (camc314)

### 🚜 Refactor

- 8459a12 linter: Pass paths to `TsGoLintState.lint` method ([ref]) (Sysix)
- f0a517f linter: Pass cwd instead of `LintServiceOptions` into `TsGoLintState` ([ref]) (Sysix)
- 34ae2f0 linter: Move `tsgolint.rs` to `oxc_linter` crate ([ref]) (Sysix)
- 9f924f6 linter: Always explicitly initialize Rayon thread pool ([ref]) (overlookmotel)
- 6c5b8be linter: Create `AllocatorPool` in `Runtime::new` ([ref]) (overlookmotel)
- cc2a85b linter: Remove `CliRunResult` from `TsGoLintState` ([ref]) (Sysix)
- 23e5642 linter: Move `TsGoLintInput` creation into own function ([ref]) (Sysix)

### ⚡ Performance

- 3bfb235 linter: Implement streaming diagnostics for tsgolint instead of waiting for output to finish ([ref]) (copilot-swe-agent)

### 🎨 Styling

- 4f2cc96 linter: Add line break ([ref]) (overlookmotel)


## [1.11.2] - 2025-08-12

### 🐛 Bug Fixes

- c461a86 oxlint: Fix type-aware linting crash when Vue files are present ([ref]) (Copilot)
- 2936545 linter/tsgolint: Report an error if tsgolint executable failed to spawn ([ref]) (camc314)
- a13b3ee oxlint: Run `tsgolint.CMD` under windows ([ref]) (Sysix)

### 🚜 Refactor

- 69303de oxlint: Pass `DiagnosticService` as a parameter for `TsGoLintState.lint()` ([ref]) (Sysix)

### 🧪 Testing

- fb8cbbf oxlint: Enable tsgolint test with config parameter for windows ([ref]) (Alexander S.)
- d59f3bb oxlint: Match `x.ys` when replacing var ([ref]) (camc314)
- d7cca12 linter: Add test for extended configs and overrides for tsgolint ([ref]) (camchenry)


## [1.11.1] - 2025-08-09

### 🐛 Bug Fixes

- 7fc907f linter: Resolve configured rules for every file linted by `tsgolint` ([ref]) (camchenry)

### 🚜 Refactor

- c072e01 all: Add missing lifetimes in function return types ([ref]) (overlookmotel)

### 🧪 Testing

- 9d946aa oxlint: Skip `--type--aware` test for `big-endian` ([ref]) (Sysix)
- 695fbdd oxlint: Fix `--type-aware` test on `big-endian` and skip for `windows` ([ref]) (Sysix)
- 38118ab oxlint: Fix `--type-aware` snapshot + add non tsgolint rule ([ref]) (Sysix)


## [1.11.0] - 2025-08-07

### 🚀 Features

- ac46347 oxlint: Add `tsgolint` integration ([ref]) (camchenry)


## [1.10.0] - 2025-08-06

### 🚀 Features

- 9b35600 linter/jsx-a11y: Add support for mapped attributes in label association checks ([ref]) (camc314)

### 🐛 Bug Fixes

- 45206dd linter: Apply fix span offset after fixing the section source text ([ref]) (Sysix)

### 🚜 Refactor

- 030e397 linter: Simplify parsing CLI args ([ref]) (overlookmotel)
- c0e224a linter: Store `ExternalRuleId` in `OxlintOverrides` not raw names ([ref]) (camc314)

### ⚡ Performance

- 693673b linter: Reduce iterations when collecting directories for nested configs ([ref]) (overlookmotel)

### 🎨 Styling

- c15da81 codegen, formatter, linter, minifier, transformer: Re-order imports ([ref]) (Copilot)

### 🧪 Testing

- d8ccff7 oxlint: Add `Tester::test_fix` mehod ([ref]) (Sysix)


## [1.9.0] - 2025-07-29

### 🚜 Refactor

- 543fd53 napi/oxlint: Rename `run` to `lintFile` ([ref]) (overlookmotel)
- 491c401 linter: Remove `#[must_use]` from `LintService::with_*` methods ([ref]) (overlookmotel)
- d44b0ac linter: Remove `Runner` trait ([ref]) (overlookmotel)
- bea652f linter: Add `vue` and `regex` to `BuiltinLintPlugins` ([ref]) (Sysix)
- 5c33fc7 diagnostics: Implement `Eq` and `Ord` for `InfoPosition` ([ref]) (overlookmotel)
- 7a0da04 diagnostics: Remove Option wrapper from MPSC channel and sender field ([ref]) (camc314)

### 🧪 Testing

- d31adcf linter: Improve sorting diagnostics ([ref]) (overlookmotel)


## [1.8.0] - 2025-07-22

### 🐛 Bug Fixes

- 46e33d5 linter: Improve error handling in config file lookup ([ref]) (camc314)


## [1.7.0] - 2025-07-16

### 🚀 Features

- 5e428a4 linter/eslint-plugin-next: No-html-link-for-pages rule addition ([ref]) (Gabriel Díaz Aguilera)
- c551b8f linter: Report diagnostics from custom plugins ([ref]) (camc314)
- d387729 linter: JS custom rules config ([ref]) (camc314)
- 152e59d napi/oxlint: Read source text into start of allocator ([ref]) (overlookmotel)
- d4ebd14 linter: Add `oxlint2`/`disable_oxlint2` feature flags ([ref]) (camc314)
- a4dae73 linter: Introduce `LintPlugins` to store builtin + custom plugins ([ref]) (camc314)

### 🐛 Bug Fixes

- 9720774 linter: Report implicit config parse errors ([ref]) (Simon Buchan)
- 853d2bc linter, language_server: Correctly identify usage of `import` plugin ([ref]) (overlookmotel)

### 🚜 Refactor

- 6e54645 language_server: Store `LintService` instead of `Linter` ([ref]) (Sysix)
- 113cf8c linter: Move `LintServiceOptions.paths` to `LintService.with_paths` ([ref]) (Sysix)
- acfac68 oxlint: Adjust ignore patterns by counting bytes instead of chars ([ref]) (Sysix)
- 1d2eaca oxlint2: Introduce `force_test_reporter` feature for consistent graphical outputs ([ref]) (camc314)
- f7c675d linter: Rename `LintPlugins` to `BuiltinLintPlugins` ([ref]) (camc314)

### 🧪 Testing

- d1194e8 oxlint: Ignore test on windows ([ref]) (camc314)


## [1.6.0] - 2025-07-07

### 🚀 Features

- f81d336 linter: Introduce `ExternalLinter` struct ([ref]) (camc314)

### 🐛 Bug Fixes

- 5851d2c oxlint: Always follow symlinks; remove cli flag `--symlinks` ([ref]) (Boshen)

### 🚜 Refactor

- 2f7cbda linter: Move napi bindings out of oxc_linter ([ref]) (camc314)
- 9254252 linter: Move code ([ref]) (overlookmotel)


## [1.5.0] - 2025-07-02

### 🐛 Bug Fixes

- 4b2c658 oxlint: Make `--version` exit code be `0` ([ref]) (camc314)


## [1.4.0] - 2025-06-30

### 🚀 Features

- 9b19b40 napi: Add basic oxlint napi bindings ([ref]) (camc314)
- f102cb1 linter: Add `import/prefer-default-export` rule ([ref]) (yefan)

### 🐛 Bug Fixes

- d991fed linter: Fix `jsx-a11y/label-has-associated-control` default values ([ref]) (Sysix)

### 🚜 Refactor

- 2cf9fa3 linter: Derive debug for `extensions` ([ref]) (camc314)


## [1.3.0] - 2025-06-23

### 🚜 Refactor

- b39d1fa linter: Output smaller spans for unused disable directives with multiple rules ([ref]) (Sysix)


## [1.2.0] - 2025-06-19

### 🚀 Features

- 38dc614 oxc_linter: Reuse allocators ([ref]) (camc314)


## [1.1.0] - 2025-06-12

### 🚀 Features

- 1181018 linter: Add eslint/no-extra-bind rule ([ref]) (yefan)


## [1.0.0] - 2025-06-10

## [0.18.0] - 2025-06-06

- bd9dd88 linter: [**BREAKING**] Add more info to json reporter ([ref]) (camc314)

### Features


### Bug Fixes

- 0946dac linter: Correctly inherit categories when plugins are enabled ([ref]) (Cameron)

## [0.17.0] - 2025-05-30

- ead5309 linter: [**BREAKING**] Remove react from default plugin set ([ref]) (camc314)

### Bug Fixes

- f6424dd linter: Reflect react plugin is disabled by default in cli ([ref]) (camc314)

### Documentation

- cd354d4 oxlint: Remove incorrect doc comment ([ref]) (camc314)

### Testing

- c4f64aa linter: Explicitly disable correctness for clarity ([ref]) (camc314)

## [0.16.12] - 2025-05-25

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Features

- 12b0917 linter: Auto-generate docs for rule configs ([ref]) (DonIsaac)

### Bug Fixes

- e8470d9 linter: Delay merging of oxlintrc configs ([ref]) (camc314)

### Refactor

- 9f3a14a linter: Cleanup diagnostic and docs for `eslint/no-console` ([ref]) (Ulrich Stark)

## [0.16.11] - 2025-05-16

- 4e5c73b span: [**BREAKING**] `SourceType::from_path(".js")` return js instead of jsx ([ref]) (Boshen)

### Features

- 466c24a linter: Add gitlab reporter output format ([ref]) (Connor Pearson)

### Bug Fixes

- c52a9ba linter: Fix plugins inside overrides not being applied ([ref]) (camc314)
- b12bd48 linter: Fix rule config not being correctly applied ([ref]) (camc314)
- 0961296 linter: Add `gitlab` to linter `--help` docs ([ref]) (camc314)
- 584d8b9 napi: Enable mimalloc `no_opt_arch` feature on linux aarch64 ([ref]) (Boshen)

### Refactor

- bb999a3 language_server: Avoid cloning linter by taking reference in LintService ([ref]) (Ulrich Stark)

## [0.16.10] - 2025-05-09

### Features

- 4c62348 linter: Regex/no-useless-backreference ([ref]) (camc314)

### Refactor

- 79819cc linter: Move around some config store logic ([ref]) (camc314)
- e132aba linter: Extract nested config searching to a fn ([ref]) (camc314)
- efb4fb8 oxlint: Avoid result unwrap ([ref]) (camc314)

## [0.16.9] - 2025-05-02

### Features

- 63f02a8 linter: Add react/forward_ref_uses_ref ([ref]) (x6eull)
- eac205f linter: Add unicorn/consistent-assert rule ([ref]) (Shota Kitahara)

### Bug Fixes

- e7c2b32 linter: Move `consistent-assert` to `pedantic` ([ref]) (camc314)

## [0.16.8] - 2025-04-27

### Bug Fixes

- 723b4c6 linter: Cross_module of LintService not being enabled despite enabled import plugin ([ref]) (Ulrich Stark)
- 9a02066 oxlint: Current dir as arg ([ref]) (Ben Jones)

## [0.16.7] - 2025-04-21

### Bug Fixes

- 4e1f536 linter: Config path resolution when path contains '..' syntax ([ref]) (Florian Bopp)

### Refactor

- 5ab4d40 linter: Simplify error handling ([ref]) (camchenry)

## [0.16.6] - 2025-04-14

### Bug Fixes

- 9aaba69 linter: Nested configuration directory resolution ([ref]) (Sub)

### Testing

- aa6ccd2 oxlint: Add test for nested and extended configuration with import plugin ([ref]) (Sysix)

## [0.16.5] - 2025-04-07

### Features

- 2f6810a editor: Add named fixes for code actions ([ref]) (camchenry)

### Bug Fixes

- f2eff56 linter: Fix `rule_id` for some diagnostics formats ([ref]) (Alexander S.)
- d691701 various: Unwrap `Result` of `write!` macro ([ref]) (overlookmotel)

### Performance

- b34e876 linter: Avoid cloning filters by refactoring functions to take references ([ref]) (Ulrich Stark)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.16.4] - 2025-04-01

### Features

- 370266c semantic: Check redeclaration of variable declaration and function declaration in the block scope ([ref]) (Dunqing)

### Bug Fixes

- 2c80858 linter: Enable multi-file analysis for nested configs ([ref]) (camchenry)

### Refactor

- d8e49a1 linter: Compute lintable extensions at compile time ([ref]) (camchenry)

## [0.16.3] - 2025-03-25

### Refactor

- 6432707 rust: Use `lazy-regex` ([ref]) (Boshen)

## [0.16.2] - 2025-03-21

### Bug Fixes

- f649fb3 linter: Reclassify `unicorn/no-document-cookie` as restriction ([ref]) (camchenry)

### Documentation

- 46a12c6 linter: Tell about junit `--format` options ([ref]) (Sysix)

## [0.16.1] - 2025-03-20

### Features

- 8e3d9be linter: Support `--report-unused-disable-directive` ([ref]) (1zumii)

### Bug Fixes

- e6f7c74 linter: Import and fix tests for typescript::no_unnecessary_parameter_property_assignment ([ref]) (Ulrich Stark)

### Performance

- 84fa538 minify: Use mimalloc-safe to replace mimalloc ([ref]) (LongYinan)

### Refactor

- b34cf94 oxlint: Remove `jemallocator` ([ref]) (Boshen)

## [0.16.0] - 2025-03-16

- 225e266 linter: [**BREAKING**] Enable `--experimental-nested-config` by default and add `--disable-nested-config` option ([ref]) (camchenry)

### Features


### Bug Fixes

- 22f18ac linter: Improve `jsx-a11y/anchor-ambiguous-text` diagnostic message ([ref]) (1zumii)

## [0.15.15] - 2025-03-12

### Features

- 474a57b linter: A new multi-file analysis runtime ([ref]) (branchseer)

### Bug Fixes

- ab594f1 linter: Turn oxc/no-redundant-constructor-init into typescript/no-unnecessary-parameter-property-assignment ([ref]) (Uli)

## [0.15.14] - 2025-03-11

### Features

- 41f32ea linter: Allow adding more overrides via `extends` configs ([ref]) (camchenry)
- fb7cf10 linter: Allowing `plugins` to be extended with `extends` ([ref]) (camchenry)
- fc74849 linter: Inherit `rules` via the extended config files ([ref]) (camchenry)

### Bug Fixes

- 4ca62ab linter: Output right file line and column for `.vue`, `.astro` and `.svelte` files ([ref]) (Sysix)
- 3105159 linter: Do not output number of rules with nested configs ([ref]) (camchenry)
- 5ecda01 linter: Support nested extending ([ref]) (camchenry)

### Refactor

- 62bffed rust: Allow a few annoying clippy rules ([ref]) (Boshen)

### Testing

- 934a387 linter: Remove test dependency on oxlint ([ref]) (camchenry)

## [0.15.13] - 2025-03-04

### Features

- 4ad328b linter: Add oxc/no-redundant-constructor-init ([ref]) (Ben Jones)

## [0.15.12] - 2025-02-23

### Features

- 9bc3017 linter: Add support for nested config files ([ref]) (camchenry)
- cc8dd48 linter: Add unicorn/no-invalid-fetch-options rule ([ref]) (Mikhail Baev)
- af13b1b linter: Promote `eslint/no-eval` to `correctness` ([ref]) (dalaoshu)
- 542bbd7 linter: Support `import-x` plugin name ([ref]) (Sysix)
- cded0ad oxlint: Add `--experimental-nested-config` option ([ref]) (camchenry)

### Bug Fixes

- 4ed9d76 linter: Do not use nested configs with `--config` option ([ref]) (camchenry)

### Refactor

- 63bb214 oxc: Apply `clippy::redundant_clone` ([ref]) (Boshen)
- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)

### Testing

- e49c92d linter: Ensure CLI filters take precedence over nested configs ([ref]) (camchenry)

## [0.15.11] - 2025-02-16

### Features

- 5d508a4 linter: Support `env` and `globals` in `overrides` configuration ([ref]) (Sysix)

### Bug Fixes

- 47c1649 linter: Output line/column for `--format=stylish` instead of offset + length ([ref]) (Sysix)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.15.10] - 2025-02-06

### Features

- 7e8568b linter: Junit reporter ([ref]) (Tapan Prakash)

### Bug Fixes

- baf3e4e linter: Correctly replace rule severity with duplicate rule name configurations ([ref]) (dalaoshu)

## [0.15.9] - 2025-02-01

### Bug Fixes

- 8ce21d1 linter: Can't disable `no-nested-ternary` rule anymore ([ref]) (dalaoshu)
- e929f26 linter: Output `LintCommandInfo` for `CliRunResult::LintNoFilesFound` ([ref]) (Sysix)
- 9cc9d5f linter: `ignorePatterns` does not work when files are provided as command arguments ([ref]) (dalaoshu)

### Refactor

- 194a5ff linter: Remove `LintResult` ([ref]) (Sysix)
- 4a2f2a9 linter: Move default `all_rules` output to trait ([ref]) (Sysix)
- 741fb40 linter: Move stdout outside LintRunner ([ref]) (Sysix)
- 10e5920 linter: Move finishing default diagnostic message to `GraphicalReporter` ([ref]) (Sysix)
- 9731c56 oxlint: Move output from `CliRunResult::InvalidOption` to outside and use more Enums for different invalid options ([ref]) (Sysix)
- fe45bee oxlint: Create different `CliRunResult` instead of passing `ExitCode` to it ([ref]) (Sysix)
- 2378fef oxlint: Move ConfigFileInit output outside CliRunResult, exit code 1 when it fails ([ref]) (Sysix)
- f4cecb5 oxlint: Remove unused `CliRunResult::PathNotFound` ([ref]) (Sysix)

### Testing

- ad35e82 linter: Use snapshot testing instead of LintResult ([ref]) (Sysix)
- bf895eb linter: Add diagnostic format test snapshots ([ref]) (Alexander S.)
- 34d3d72 linter: Add snapshot tester for cli ([ref]) (Sysix)
- 0bf2bcf oxlint: Test two real rules with same name but from different plugins ([ref]) (dalaoshu)
- 2b83b71 oxlint: Improve disabling "no-nested-ternary" tests ([ref]) (Alexander S.)
- 45648e7 oxlint: Fix InvalidOptionTsConfig tests for windows ([ref]) (Alexander S.)
- 48bfed9 oxlint: Ignore windows path mismatch (Boshen)
- 6f4a023 oxlint: Remove "--print-config" test ([ref]) (Sysix)
- 55c2025 oxlint: Add `CliRunResult` to snapshot ([ref]) (Sysix)

## [0.15.8] - 2025-01-24

### Features

- 4ae568e linter: Add DiagnosticResult to the Reporters for receiving a sub part result ([ref]) (Alexander S.)
- 8a0eb2a oxlint: Add stylish formatter ([ref]) (Andrew Powell)

### Bug Fixes

- 40316af linter: Fix github `endColumn` output ([ref]) (Alexander S.)
- dc912fa linter: Added missing $schema property to default config ([ref]) (Tapan Prakash)

## [0.15.7] - 2025-01-19

### Features

- 4ac2e99 oxlint: Implement `--init` cli option ([ref]) (Tapan Prakash)

### Refactor

- b4c87e2 linter: Move DiagnosticsReporters to oxlint ([ref]) (Alexander S.)

## [0.15.6] - 2025-01-13

### Refactor

- 43ed3e1 linter: Add output formatter ([ref]) (Alexander S.)
- 4e05e66 linter: Remove glob for windows ([ref]) (Alexander S.)
- 3c534ae linter: Refactor `LintBuilder` to prep for nested configs ([ref]) (camc314)

## [0.15.5] - 2025-01-02

### Bug Fixes

- 2b14a6f linter: Fix `ignorePattern` config for windows  ([ref]) (Alexander S.)

### Testing

- cb709c9 linter: Fix some oxlint tests on windows ([ref]) (Cameron)

## [0.15.4] - 2024-12-30

### Bug Fixes

- f3050d4 linter: Exclude svelte files from `no_unused_vars` rule ([ref]) (Yuichiro Yamashita)

### Refactor

- 6da0b21 oxlint: Remove unused `git.rs` ([ref]) (Boshen)
- 58e7777 oxlint: Remove extra if check in `Walkdir` ([ref]) (Boshen)

## [0.15.3] - 2024-12-17

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.15.0] - 2024-12-10

- 39b9c5d linter: [**BREAKING**] Remove unmaintained security plugin ([ref]) (Boshen)

### Features


## [0.14.1] - 2024-12-06

### Features

- 275d625 linter: Output rules to json array ([ref]) (camc314)

### Bug Fixes

- 9761e94 apps/oxlint: Incorrect matching in `.oxlintignore` ([ref]) (dalaoshu)
- 29db060 linter: Detect typescript eslint alias rules ([ref]) (Alexander S.)
- 810671a linter: Detect vitest jest alias rules ([ref]) (Alexander S.)

## [0.14.0] - 2024-12-01

### Features

- 32f860d linter: Add support for ignorePatterns property within config file ([ref]) (Nicholas Rayburn)

## [0.13.1] - 2024-11-23

### Features

- 9558087 oxlint: Auto detect config file in CLI ([ref]) (Alexander S.)

### Bug Fixes

- 8507464 linter: Hanging when source has syntax/is flow ([ref]) (Cameron)
- e88cf1b linter: Make `overrides` globs relative to config path ([ref]) (camchenry)

## [0.13.0] - 2024-11-21

- 878189c parser,linter: [**BREAKING**] Add `ParserReturn::is_flow_language`; linter ignore flow error ([ref]) (Boshen)

### Features


## [0.12.0] - 2024-11-20

### Features

- 2268a0e linter: Support `overrides` config field ([ref]) (DonIsaac)
- d3a0119 oxlint: Add `cwd` property to `LintRunner` ([ref]) (Alexander S.)

### Bug Fixes

- df5c535 linter: Revert unmatched rule error ([ref]) (Cameron A McHenry)

## [0.11.0] - 2024-11-03

- 1f2a6c6 linter: [**BREAKING**] Report unmatched rules with error exit code ([ref]) (camchenry)

### Features

- 2184588 linter: Do not bail for unmatched rules yet ([ref]) (Boshen)

### Bug Fixes

- 38d1f78 linter: Remove confusing help text for now ([ref]) (Cam McHenry)

### Refactor

- a8dc75d linter: Remove unused CLI result types ([ref]) (camchenry)

## [0.10.3] - 2024-10-26

### Features

- 0acca58 linter: Support `--print-config all` to print config file for project ([ref]) (mysteryven)

## [0.10.2] - 2024-10-22

### Refactor

- 6ffdcc0 oxlint: Lint/mod.rs -> lint.rs ([ref]) (Boshen)

### Testing

- b03cec6 oxlint: Add `--fix` test case ([ref]) (Boshen)

## [0.10.1] - 2024-10-21

### Refactor

- d6609e9 linter: Use `run_on_jest_node` for existing lint rules ([ref]) (camchenry)

## [0.10.0] - 2024-10-18

- 80266d8 linter: [**BREAKING**] Support plugins in oxlint config files ([ref]) (DonIsaac)

### Features


## [0.9.10] - 2024-10-07

### Bug Fixes

- 9e9808b linter: Fix regression when parsing ts in vue files ([ref]) (Boshen)

### Refactor

- ea908f7 linter: Consolidate file loading logic ([ref]) (DonIsaac)

## [0.9.7] - 2024-09-23

### Features

- d24985e linter: Add `oxc-security/api-keys` ([ref]) (DonIsaac)

## [0.9.6] - 2024-09-18

### Refactor

- 026ee6a linter: Decouple module resolution from import plugin ([ref]) (dalaoshu)

## [0.9.4] - 2024-09-12

### Refactor

- 9e9435f linter: Add `LintFilter` ([ref]) (DonIsaac)
- 5ae9b48 linter: Start internal/external split of `OxlintOptions` ([ref]) (DonIsaac)
- bac03e3 linter: Make fields of `LintServiceOptions` private ([ref]) (DonIsaac)
- 20d0068 oxlint: Move cli-related exports to `cli` module ([ref]) (DonIsaac)

## [0.9.3] - 2024-09-07

### Features

- 4473779 linter/node: Implement no-exports-assign ([ref]) (dalaoshu)

### Styling
- d8b29e7 Add trailing line breaks to JSON files ([ref]) (overlookmotel)

## [0.9.0] - 2024-08-26

- b894d3b linter: [**BREAKING**] Make `no-unused-vars` correctness ([ref]) (DonIsaac)

### Features


## [0.7.2] - 2024-08-15

### Documentation

- 955a4b4 oxlint: Improve cli doc regarding fix and `-D all` (Boshen)

## [0.7.0] - 2024-08-05

### Features

- b952942 linter: Add eslint/no-unused-vars (⭐ attempt 3.2) ([ref]) (DonIsaac)
- 7afa1f0 linter: Support suggestions and dangerous fixes ([ref]) (DonIsaac)

### Bug Fixes

- fe1356d linter: Change no-unused-vars to nursery ([ref]) (DonIsaac)
- 72337b1 linter: Change typescript-eslint/no-namespace to restriction ([ref]) (Don Isaac)
- 732f4e2 linter: Fix `oxlint` allocator cfg ([ref]) (overlookmotel)

## [0.6.1] - 2024-07-17

### Features

- 1f8968a linter: Add eslint-plugin-promise rules: avoid-new, no-new-statics, params-names ([ref]) (Jelle van der Waa)

## [0.5.1] - 2024-06-29

### Bug Fixes

- 750cb43 oxlint: Gate custom allocators by feature flag ([ref]) (Luca Bruno)

## [0.5.0] - 2024-06-27

### Features

- 328445b linter: Support `vitest/no-disabled-tests` ([ref]) (mysteryven)

### Bug Fixes

- 5902331 oxlint: Properly report error ([ref]) (Luca Bruno)

## [0.4.2] - 2024-05-28

### Refactor

- 21505e8 cli: Move crates/oxc_cli to apps/oxlint ([ref]) (Boshen)

