# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🚀 Features

- bec7a7d semantic: Add scope to `TSConstructorType` ([ref]) (camc314)

### 🐛 Bug Fixes

- 597340e ast-tools: Use oxfmt to format generated code ([ref]) (camc314)
- 84b2605 linter/plugins: Remove `parent` property from comments ([ref]) (overlookmotel)

### 🚜 Refactor

- 14de671 linter/plugins: Simplify `comments` getter ([ref]) (overlookmotel)
- 85a2743 linter/plugins, napi/parser: Remove extraneous code from raw transfer deserializers ([ref]) (overlookmotel)
- 2b14abc napi/parser: Shorten raw transfer deserializer for `Comment` ([ref]) (overlookmotel)


## [0.95.0] - 2025-10-15

### 🚀 Features

- 0ec0847 ci: Run napi tests on windows ([ref]) (camc314)
- b3c5132 parser: Use typescript for raw transfer tests ([ref]) (camc314)

### 🚜 Refactor

- 4f301de napi/parser, linter/plugins: Improve formatting of generated code ([ref]) (overlookmotel)
- 68c0252 napi/parser, linter/plugins: Shorten generated raw transfer deserializer code ([ref]) (overlookmotel)
- f6d890a napi/parser: Re-run `ast_tools` codegen ([ref]) (overlookmotel)
- 52f35c6 napi/parser, linter/plugins: Rename `types.js` to `type_ids.js` ([ref]) (overlookmotel)

### 🧪 Testing

- f293e3e napi/parser: Disable raw transfer tests on `antd.js` fixture ([ref]) (overlookmotel)
- 994c099 napi/parser: Skip slow test ([ref]) (overlookmotel)
- 0b076b4 napi/parser: Fix and clarify exclude tests logic ([ref]) (overlookmotel)
- 56274a5 napi/parser: Increase timeout on slow test ([ref]) (overlookmotel)


## [0.94.0] - 2025-10-06

### 🚀 Features

- a2914fe linter/plugins: Add `loc` field getter to all AST nodes ([ref]) (overlookmotel)
- c8de6fe linter/plugins: Add `parent` field to AST nodes ([ref]) (overlookmotel)
- 7e4d04f napi/parser: Add option to add `parent` prop to AST nodes with raw transfer ([ref]) (overlookmotel)
- 6374065 napi/parser: Raw transfer support `range` field ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- a11bc9f napi/parser, linter/plugins: Add `range` field to `TemplateElement` ([ref]) (overlookmotel)
- c65e782 napi/parser: Fix JSDoc comments ([ref]) (overlookmotel)

### 🚜 Refactor

- 1489376 napi/parser, linter/plugins: Minify walker code ([ref]) (overlookmotel)
- c8eeeb5 linter/plugins: Remove build-time dependency on `napi/parser` ([ref]) (overlookmotel)
- 073167a napi/parser: Simplify raw transfer deserializer codegen ([ref]) (overlookmotel)
- 34e1c0b napi/parser: Use minifier to generate JS/TS raw transfer deserializers from single source ([ref]) (overlookmotel)
- a98757a napi/parser: Minify syntax in raw transfer deserializers ([ref]) (overlookmotel)

### ⚡ Performance

- e75d42d napi/parser, linter/plugins: Remove runtime `preserveParens` option from raw transfer deserializers ([ref]) (overlookmotel)


## [0.94.0] - 2025-10-06

### 🚀 Features

- a2914fe linter/plugins: Add `loc` field getter to all AST nodes ([ref]) (overlookmotel)
- c8de6fe linter/plugins: Add `parent` field to AST nodes ([ref]) (overlookmotel)
- 7e4d04f napi/parser: Add option to add `parent` prop to AST nodes with raw transfer ([ref]) (overlookmotel)
- 6374065 napi/parser: Raw transfer support `range` field ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- a11bc9f napi/parser, linter/plugins: Add `range` field to `TemplateElement` ([ref]) (overlookmotel)
- c65e782 napi/parser: Fix JSDoc comments ([ref]) (overlookmotel)

### 🚜 Refactor

- 1489376 napi/parser, linter/plugins: Minify walker code ([ref]) (overlookmotel)
- c8eeeb5 linter/plugins: Remove build-time dependency on `napi/parser` ([ref]) (overlookmotel)
- 073167a napi/parser: Simplify raw transfer deserializer codegen ([ref]) (overlookmotel)
- 34e1c0b napi/parser: Use minifier to generate JS/TS raw transfer deserializers from single source ([ref]) (overlookmotel)
- a98757a napi/parser: Minify syntax in raw transfer deserializers ([ref]) (overlookmotel)

### ⚡ Performance

- e75d42d napi/parser, linter/plugins: Remove runtime `preserveParens` option from raw transfer deserializers ([ref]) (overlookmotel)


## [0.93.0] - 2025-09-28

### 🚜 Refactor

- c0c0c17 napi/parser: Remove unnecessary `#[estree(field_order)]` attr ([ref]) (overlookmotel)

### 🧪 Testing

- 8c09592 napi/parser: Align fixture version with other tasks ([ref]) (overlookmotel)


## [0.93.0] - 2025-09-28

### 🚜 Refactor

- c0c0c17 napi/parser: Remove unnecessary `#[estree(field_order)]` attr ([ref]) (overlookmotel)

### 🧪 Testing

- 8c09592 napi/parser: Align fixture version with other tasks ([ref]) (overlookmotel)


## [0.92.0] - 2025-09-24

### 💥 BREAKING CHANGES

- b1da5d5 napi/parser: [**BREAKING**] Change `oxc-parser` to ESM ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 1f4be38 napi/parser: Generate `.d.mts` extension for types ([ref]) (Daniel Roe)

### 🚜 Refactor

- cc0019f napi: Move scripts into `scripts` directory ([ref]) (overlookmotel)
- bb040bc parser, linter: Replace `.mjs` files with `.js` ([ref]) (overlookmotel)
- e0be08b napi/parser: Freeze `visitorKeys` export ([ref]) (overlookmotel)

### 📚 Documentation

- 909a086 parser: Simplify example ([ref]) (overlookmotel)

### 🧪 Testing

- 55cd2f3 parser: Remove unused import ([ref]) (overlookmotel)


## [0.92.0] - 2025-09-24

### 💥 BREAKING CHANGES

- b1da5d5 napi/parser: [**BREAKING**] Change `oxc-parser` to ESM ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 1f4be38 napi/parser: Generate `.d.mts` extension for types ([ref]) (Daniel Roe)

### 🚜 Refactor

- cc0019f napi: Move scripts into `scripts` directory ([ref]) (overlookmotel)
- bb040bc parser, linter: Replace `.mjs` files with `.js` ([ref]) (overlookmotel)
- e0be08b napi/parser: Freeze `visitorKeys` export ([ref]) (overlookmotel)

### 📚 Documentation

- 909a086 parser: Simplify example ([ref]) (overlookmotel)

### 🧪 Testing

- 55cd2f3 parser: Remove unused import ([ref]) (overlookmotel)


## [0.91.0] - 2025-09-22

### 🐛 Bug Fixes

- 0185984 napi/parser: Raw transfer `preserveParens` option apply to `TSParenthesizedType` ([ref]) (overlookmotel)
- bd2fa90 napi/parser: Move `browser.js` file ([ref]) (overlookmotel)
- 5ff91bc napi/parser: Fix example ([ref]) (overlookmotel)
- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)

### 🚜 Refactor

- 48062d0 napi/parser: Itemize files in `package.json` ([ref]) (overlookmotel)
- 329b7e7 napi/parser: Move scripts to `scripts` directory ([ref]) (overlookmotel)
- ac3e9e9 napi/parser: Move JS code into `src-js` directory ([ref]) (overlookmotel)
- 2cef8ec napi/parser: Remove outdated comment ([ref]) (overlookmotel)

### 📚 Documentation

- 7a50ad9 napi/parser, napi/transform: Correct README examples ([ref]) (overlookmotel)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-22

### 🐛 Bug Fixes

- 0185984 napi/parser: Raw transfer `preserveParens` option apply to `TSParenthesizedType` ([ref]) (overlookmotel)
- bd2fa90 napi/parser: Move `browser.js` file ([ref]) (overlookmotel)
- 5ff91bc napi/parser: Fix example ([ref]) (overlookmotel)
- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)

### 🚜 Refactor

- 48062d0 napi/parser: Itemize files in `package.json` ([ref]) (overlookmotel)
- 329b7e7 napi/parser: Move scripts to `scripts` directory ([ref]) (overlookmotel)
- ac3e9e9 napi/parser: Move JS code into `src-js` directory ([ref]) (overlookmotel)
- 2cef8ec napi/parser: Remove outdated comment ([ref]) (overlookmotel)

### 📚 Documentation

- 7a50ad9 napi/parser, napi/transform: Correct README examples ([ref]) (overlookmotel)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🐛 Bug Fixes

- bd2fa90 napi/parser: Move `browser.js` file ([ref]) (overlookmotel)
- 5ff91bc napi/parser: Fix example ([ref]) (overlookmotel)
- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)

### 🚜 Refactor

- 329b7e7 napi/parser: Move scripts to `scripts` directory ([ref]) (overlookmotel)
- ac3e9e9 napi/parser: Move JS code into `src-js` directory ([ref]) (overlookmotel)
- 2cef8ec napi/parser: Remove outdated comment ([ref]) (overlookmotel)

### 📚 Documentation

- 7a50ad9 napi/parser, napi/transform: Correct README examples ([ref]) (overlookmotel)


## [0.91.0] - 2025-09-21

### 🐛 Bug Fixes

- bd2fa90 napi/parser: Move `browser.js` file ([ref]) (overlookmotel)
- 5ff91bc napi/parser: Fix example ([ref]) (overlookmotel)
- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)

### 🚜 Refactor

- 329b7e7 napi/parser: Move scripts to `scripts` directory ([ref]) (overlookmotel)
- ac3e9e9 napi/parser: Move JS code into `src-js` directory ([ref]) (overlookmotel)
- 2cef8ec napi/parser: Remove outdated comment ([ref]) (overlookmotel)

### 📚 Documentation

- 7a50ad9 napi/parser, napi/transform: Correct README examples ([ref]) (overlookmotel)


## [0.90.0] - 2025-09-18

### 🚀 Features

- b52389a node: Bump `engines` field to require Node.js 20.19.0+ for ESM support ([ref]) (Copilot)
- 24a21b3 napi/parser: `preserveParens` option for raw transfer ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 9796ec1 napi: Fix binding files (Boshen)

### 🚜 Refactor

- 42b1000 napi/parser: Export functions directly ([ref]) (overlookmotel)


## [0.90.0] - 2025-09-18

### 🚀 Features

- b52389a node: Bump `engines` field to require Node.js 20.19.0+ for ESM support ([ref]) (Copilot)
- 24a21b3 napi/parser: `preserveParens` option for raw transfer ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 9796ec1 napi: Fix binding files (Boshen)

### 🚜 Refactor

- 42b1000 napi/parser: Export functions directly ([ref]) (overlookmotel)


## [0.89.0] - 2025-09-15

### 🐛 Bug Fixes

- 341791e parser: Invalid `main` entrypoint in `package.json` ([ref]) (Ari Perkkiö)


## [0.89.0] - 2025-09-15

### 🐛 Bug Fixes

- 341791e parser: Invalid `main` entrypoint in `package.json` ([ref]) (Ari Perkkiö)


## [0.88.0] - 2025-09-15

### 💥 BREAKING CHANGES

- 4577b71 napi/parser: [**BREAKING**] Change `oxc-parser` to ESM ([ref]) (Boshen)

### 🐛 Bug Fixes

- ab51394 raw_transfer: Disable layout assertions on some 32-bit platforms ([ref]) (overlookmotel)

### 🚜 Refactor

- babbaca all: Remove `pub` from modules with no exports ([ref]) (overlookmotel)


## [0.88.0] - 2025-09-15

### 💥 BREAKING CHANGES

- 4577b71 napi/parser: [**BREAKING**] Change `oxc-parser` to ESM ([ref]) (Boshen)

### 🐛 Bug Fixes

- ab51394 raw_transfer: Disable layout assertions on some 32-bit platforms ([ref]) (overlookmotel)

### 🚜 Refactor

- babbaca all: Remove `pub` from modules with no exports ([ref]) (overlookmotel)












## [0.82.3] - 2025-08-20

### 🚜 Refactor

- 5baa4f1 napi/parser: Fix lint errors ([ref]) (overlookmotel)


## [0.82.3] - 2025-08-20

### 🚜 Refactor

- 5baa4f1 napi/parser: Fix lint errors ([ref]) (overlookmotel)


## [0.82.2] - 2025-08-17

### 🚜 Refactor

- f6ac2e6 allocator, napi/parser: Use `usize::is_multiple_of` ([ref]) (overlookmotel)

### ⚡ Performance

- ecc9c60 napi/parser: Raw transfer: reduce maths complexity ([ref]) (overlookmotel)


## [0.82.2] - 2025-08-17

### 🚜 Refactor

- f6ac2e6 allocator, napi/parser: Use `usize::is_multiple_of` ([ref]) (overlookmotel)

### ⚡ Performance

- ecc9c60 napi/parser: Raw transfer: reduce maths complexity ([ref]) (overlookmotel)




## [0.82.0] - 2025-08-12

### 🚜 Refactor

- bf9ae3b ast/estree: Remove custom serializer for `TSImportTypeQualifier` ([ref]) (overlookmotel)


## [0.82.0] - 2025-08-12

### 🚜 Refactor

- bf9ae3b ast/estree: Remove custom serializer for `TSImportTypeQualifier` ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 2cc1001 ast: [**BREAKING**] Remove `ExportDefaultDeclaration` `exported` field ([ref]) (overlookmotel)
- 50b91ac ast: [**BREAKING**] Remove `IdentifierReference` from `qualifier` field of `TSImportType` ([ref]) (camc314)

### 🐛 Bug Fixes

- 47e2c59 estree: Fix serialization of `TSImportTypeQualifier` ([ref]) (camc314)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 2cc1001 ast: [**BREAKING**] Remove `ExportDefaultDeclaration` `exported` field ([ref]) (overlookmotel)
- 50b91ac ast: [**BREAKING**] Remove `IdentifierReference` from `qualifier` field of `TSImportType` ([ref]) (camc314)

### 🐛 Bug Fixes

- 47e2c59 estree: Fix serialization of `TSImportTypeQualifier` ([ref]) (camc314)


## [0.80.0] - 2025-08-03

### 💥 BREAKING CHANGES

- cd93174 ast: [**BREAKING**] Introduce `WithClauseKeyword` ([ref]) (overlookmotel)
- 7332ae4 ast: [**BREAKING**] Box `rest` fields of `ArrayAssignmentTarget` and `ObjectAssignmentTarget` ([ref]) (Copilot)

### 🧪 Testing

- 0ec214b napi: Compile tests in debug mode ([ref]) (overlookmotel)
- 2f255a0 napi/parser: Ensure `target` dir exists ([ref]) (overlookmotel)
- 02504b9 napi/parser: Disable raw transfer tests by default ([ref]) (overlookmotel)


## [0.80.0] - 2025-08-03

### 💥 BREAKING CHANGES

- cd93174 ast: [**BREAKING**] Introduce `WithClauseKeyword` ([ref]) (overlookmotel)
- 7332ae4 ast: [**BREAKING**] Box `rest` fields of `ArrayAssignmentTarget` and `ObjectAssignmentTarget` ([ref]) (Copilot)

### 🧪 Testing

- 0ec214b napi: Compile tests in debug mode ([ref]) (overlookmotel)
- 2f255a0 napi/parser: Ensure `target` dir exists ([ref]) (overlookmotel)
- 02504b9 napi/parser: Disable raw transfer tests by default ([ref]) (overlookmotel)




## [0.79.0] - 2025-07-30

### 🚜 Refactor

- 8717807 napi/oxlint: Make `types.js` importable ([ref]) (overlookmotel)
- f0b1f0d napi/oxlint, napi/parser: Remove source length from `RawTransferMetadata` ([ref]) (overlookmotel)

### ⚡ Performance

- 69f8b63 napi/parser, napi/oxlint: Lazy visit: faster check for exit visitor ([ref]) (overlookmotel)


## [0.79.0] - 2025-07-30

### 🚜 Refactor

- 8717807 napi/oxlint: Make `types.js` importable ([ref]) (overlookmotel)
- f0b1f0d napi/oxlint, napi/parser: Remove source length from `RawTransferMetadata` ([ref]) (overlookmotel)

### ⚡ Performance

- 69f8b63 napi/parser, napi/oxlint: Lazy visit: faster check for exit visitor ([ref]) (overlookmotel)




## [0.77.3] - 2025-07-20

### 🚀 Features

- bc0fbe5 allocator: `AllocatorPool` store IDs in `Allocator`s ([ref]) (overlookmotel)

### 🚜 Refactor

- c5dff1e linter, napi/parser: Add `source_len` field to `RawTransferMetadata` ([ref]) (overlookmotel)
- 5e3b415 linter: Duplicate `RawTransferMetadata` in `oxc_linter` crate ([ref]) (overlookmotel)
- 319fc3b allocator/fixed-size: Store `alloc_ptr` in the memory block backing the allocator ([ref]) (overlookmotel)
- 8fe1aec ast_tools, allocator, napi/parser: Rename vars ([ref]) (overlookmotel)


## [0.77.3] - 2025-07-20

### 🚀 Features

- bc0fbe5 allocator: `AllocatorPool` store IDs in `Allocator`s ([ref]) (overlookmotel)

### 🚜 Refactor

- c5dff1e linter, napi/parser: Add `source_len` field to `RawTransferMetadata` ([ref]) (overlookmotel)
- 5e3b415 linter: Duplicate `RawTransferMetadata` in `oxc_linter` crate ([ref]) (overlookmotel)
- 319fc3b allocator/fixed-size: Store `alloc_ptr` in the memory block backing the allocator ([ref]) (overlookmotel)
- 8fe1aec ast_tools, allocator, napi/parser: Rename vars ([ref]) (overlookmotel)


## [0.77.2] - 2025-07-17

### 🚜 Refactor

- 4517624 napi/parser: Use `sourceByteLen` for UTF8 source length ([ref]) (overlookmotel)


## [0.77.2] - 2025-07-17

### 🚜 Refactor

- 4517624 napi/parser: Use `sourceByteLen` for UTF8 source length ([ref]) (overlookmotel)


## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)

### 🚜 Refactor

- a2da682 napi/parser: Clarify pointer maths ([ref]) (overlookmotel)
- 2f9bd11 allocator: Fixed size allocator leave space for metadata after arena ([ref]) (overlookmotel)
- 5fba91c napi/parser: Raw transfer: introduce metadata struct ([ref]) (overlookmotel)
- 39ef911 napi/parser, allocator: Raw transfer: store buffer size and align as consts ([ref]) (overlookmotel)
- d009bdb napi/parser: Raw transfer: store offsets as consts ([ref]) (overlookmotel)
- 43f61ed napi/parser: Correct comment about raw transfer buffer size ([ref]) (overlookmotel)
- 28ed99b napi/parser: Do not compile raw transfer code on WASM ([ref]) (overlookmotel)

### ⚡ Performance

- cc1e9fc napi/parser: Raw transfer: reduce size of buffer by 16 bytes ([ref]) (overlookmotel)
- 28be5de napi/parser: Raw transfer: move check for supported platform ([ref]) (overlookmotel)


## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)

### 🚜 Refactor

- a2da682 napi/parser: Clarify pointer maths ([ref]) (overlookmotel)
- 2f9bd11 allocator: Fixed size allocator leave space for metadata after arena ([ref]) (overlookmotel)
- 5fba91c napi/parser: Raw transfer: introduce metadata struct ([ref]) (overlookmotel)
- 39ef911 napi/parser, allocator: Raw transfer: store buffer size and align as consts ([ref]) (overlookmotel)
- d009bdb napi/parser: Raw transfer: store offsets as consts ([ref]) (overlookmotel)
- 43f61ed napi/parser: Correct comment about raw transfer buffer size ([ref]) (overlookmotel)
- 28ed99b napi/parser: Do not compile raw transfer code on WASM ([ref]) (overlookmotel)

### ⚡ Performance

- cc1e9fc napi/parser: Raw transfer: reduce size of buffer by 16 bytes ([ref]) (overlookmotel)
- 28be5de napi/parser: Raw transfer: move check for supported platform ([ref]) (overlookmotel)


## [0.77.0] - 2025-07-12

### 🚀 Features

- 407429a napi/parser,napi/transform: Accept `lang=dts` ([ref]) (Boshen)

### 🚜 Refactor

- baa3726 tests/napi: Add `build-test` script for tests ([ref]) (camc314)

### ⚡ Performance

- 4c35f4a napi/parser: Optimize raw transfer deserializer for `TSClassImplements` ([ref]) (overlookmotel)


## [0.77.0] - 2025-07-12

### 🚀 Features

- 407429a napi/parser,napi/transform: Accept `lang=dts` ([ref]) (Boshen)

### 🚜 Refactor

- baa3726 tests/napi: Add `build-test` script for tests ([ref]) (camc314)

### ⚡ Performance

- 4c35f4a napi/parser: Optimize raw transfer deserializer for `TSClassImplements` ([ref]) (overlookmotel)


## [0.76.0] - 2025-07-08

### 🐛 Bug Fixes

- a490e00 napi/parser: Lazy visit: correct error messages ([ref]) (overlookmotel)

### 🚜 Refactor

- c5e8d90 napi/parser: Lazy deser: `constructors.js` export static object ([ref]) (overlookmotel)
- fe35285 napi/parser: Lazy deser: remove `construct` function ([ref]) (overlookmotel)
- 9ae0815 napi/parser: Move files ([ref]) (overlookmotel)


## [0.76.0] - 2025-07-08

### 🐛 Bug Fixes

- a490e00 napi/parser: Lazy visit: correct error messages ([ref]) (overlookmotel)

### 🚜 Refactor

- c5e8d90 napi/parser: Lazy deser: `constructors.js` export static object ([ref]) (overlookmotel)
- fe35285 napi/parser: Lazy deser: remove `construct` function ([ref]) (overlookmotel)
- 9ae0815 napi/parser: Move files ([ref]) (overlookmotel)


## [0.75.1] - 2025-07-03

### 🐛 Bug Fixes

- a3641d2 napi/parser: Remove non-existent methods from TS type defs ([ref]) (overlookmotel)

### 🚜 Refactor

- 016634f ast/estree: Introduce `serialize_span` method ([ref]) (overlookmotel)
- 754f01d ast/estree: Move `start` and `end` fields to last ([ref]) (overlookmotel)
- 4597311 ast/estree: Remove temp vars for `ranges` from serializer ([ref]) (overlookmotel)

### 📚 Documentation

- 4a408c3 napi/parser: Document options ([ref]) (overlookmotel)


## [0.75.1] - 2025-07-03

### 🐛 Bug Fixes

- a3641d2 napi/parser: Remove non-existent methods from TS type defs ([ref]) (overlookmotel)

### 🚜 Refactor

- 016634f ast/estree: Introduce `serialize_span` method ([ref]) (overlookmotel)
- 754f01d ast/estree: Move `start` and `end` fields to last ([ref]) (overlookmotel)
- 4597311 ast/estree: Remove temp vars for `ranges` from serializer ([ref]) (overlookmotel)

### 📚 Documentation

- 4a408c3 napi/parser: Document options ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)

### 🐛 Bug Fixes

- cf0e18a napi/parser: `NodeArray` allow setting large integer properties ([ref]) (overlookmotel)

### 🚜 Refactor

- 0bf7815 napi/parser: Lazy visitor: pre-calculate count of node types ([ref]) (overlookmotel)

### ⚡ Performance

- 84fa006 napi/parser: Lazy deser: faster construction of `NodeArray` iterators ([ref]) (overlookmotel)
- fb02e6c napi/parser: Lazy deser: speed up creating `NodeArray`s ([ref]) (overlookmotel)
- 58dfff8 napi/parser: Raw deser: remove `WeakMap` from `NodeArray` ([ref]) (overlookmotel)
- 6c5ee78 napi/parser: Lazy visit: cheaper for loop ([ref]) (overlookmotel)

### 🧪 Testing

- 54f9464 napi/parser: Add benchmarks for lazy visit alone ([ref]) (overlookmotel)
- 97b671f napi/parser: Load internal modules with `require` in benchmarks ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)

### 🐛 Bug Fixes

- cf0e18a napi/parser: `NodeArray` allow setting large integer properties ([ref]) (overlookmotel)

### 🚜 Refactor

- 0bf7815 napi/parser: Lazy visitor: pre-calculate count of node types ([ref]) (overlookmotel)

### ⚡ Performance

- 84fa006 napi/parser: Lazy deser: faster construction of `NodeArray` iterators ([ref]) (overlookmotel)
- fb02e6c napi/parser: Lazy deser: speed up creating `NodeArray`s ([ref]) (overlookmotel)
- 58dfff8 napi/parser: Raw deser: remove `WeakMap` from `NodeArray` ([ref]) (overlookmotel)
- 6c5ee78 napi/parser: Lazy visit: cheaper for loop ([ref]) (overlookmotel)

### 🧪 Testing

- 54f9464 napi/parser: Add benchmarks for lazy visit alone ([ref]) (overlookmotel)
- 97b671f napi/parser: Load internal modules with `require` in benchmarks ([ref]) (overlookmotel)


## [0.74.0] - 2025-06-23

### 🚀 Features

- 93069a5 napi/parser: Add experimental lazy visitor ([ref]) (overlookmotel)

### 🚜 Refactor

- 0260308 ast_tools: Prepare lazy deserializer codegen for visitor ([ref]) (overlookmotel)
- b544be8 napi/parser: Remove options amendment from `prepareRaw` ([ref]) (overlookmotel)
- 9c960cd napi/parser: Re-order code ([ref]) (overlookmotel)
- bfed7f2 napi/parser: Rename file ([ref]) (overlookmotel)
- 08e666f ast/estree: Add `#[estree]` attrs to `RegExpFlagsAlias` ([ref]) (overlookmotel)

### 📚 Documentation

- 4dc8a4e napi/parser: Add JSDoc comments to all functions ([ref]) (overlookmotel)

### ⚡ Performance

- 6bbe048 napi/parser: Do not lazily create `TextEncoder` ([ref]) (overlookmotel)
- aef1770 napi/parser: Destructure `bindings` on import ([ref]) (overlookmotel)
- 3a0a673 napi/parser: Lazy-load raw transfer and lazy deser code ([ref]) (overlookmotel)


## [0.74.0] - 2025-06-23

### 🚀 Features

- 93069a5 napi/parser: Add experimental lazy visitor ([ref]) (overlookmotel)

### 🚜 Refactor

- 0260308 ast_tools: Prepare lazy deserializer codegen for visitor ([ref]) (overlookmotel)
- b544be8 napi/parser: Remove options amendment from `prepareRaw` ([ref]) (overlookmotel)
- 9c960cd napi/parser: Re-order code ([ref]) (overlookmotel)
- bfed7f2 napi/parser: Rename file ([ref]) (overlookmotel)
- 08e666f ast/estree: Add `#[estree]` attrs to `RegExpFlagsAlias` ([ref]) (overlookmotel)

### 📚 Documentation

- 4dc8a4e napi/parser: Add JSDoc comments to all functions ([ref]) (overlookmotel)

### ⚡ Performance

- 6bbe048 napi/parser: Do not lazily create `TextEncoder` ([ref]) (overlookmotel)
- aef1770 napi/parser: Destructure `bindings` on import ([ref]) (overlookmotel)
- 3a0a673 napi/parser: Lazy-load raw transfer and lazy deser code ([ref]) (overlookmotel)


## [0.73.2] - 2025-06-18

### 🐛 Bug Fixes

- a47a6de napi/parser: Lazy deser: do not expose `getElement` method from `NodeArray` ([ref]) (overlookmotel)

### ⚡ Performance

- 21c8852 napi/parser: Faster deserialization of `Vec`s in raw transfer ([ref]) (overlookmotel)


## [0.73.2] - 2025-06-18

### 🐛 Bug Fixes

- a47a6de napi/parser: Lazy deser: do not expose `getElement` method from `NodeArray` ([ref]) (overlookmotel)

### ⚡ Performance

- 21c8852 napi/parser: Faster deserialization of `Vec`s in raw transfer ([ref]) (overlookmotel)


## [0.73.1] - 2025-06-17

### 🚀 Features

- 81ef443 napi: Add `aarch64-linux-android` target ([ref]) (LongYinan)
- dfdebc2 napi/parser: Lazy deserializer `NodeArray` `slice` method ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 6feab7e ast/estree: Remove custom serializer for `MethodDefinition` `key` field ([ref]) (overlookmotel)
- fcb3084 napi/parser: Lazy deser: remove outdated comments ([ref]) (overlookmotel)
- 2749931 napi/parser: Lazy deserializer block class constructors correctly ([ref]) (overlookmotel)
- e523d86 napi/parser: Lazy deserializer locally cache all `Vec`s and strings ([ref]) (overlookmotel)

### 🚜 Refactor

- d057652 regular-expression: Shorten Span construction ([ref]) (Ulrich Stark)
- f1f3c30 napi/parser: Lazy deserializer: prefix local cache property keys with `$` ([ref]) (overlookmotel)

### ⚡ Performance

- d136acd napi/parser: Lazy deser: remove `getInternal` function in `NodeArray` ([ref]) (overlookmotel)
- a6a82f9 napi/parser: Lazy deser: avoid changing shape of `NodeArray` prototype ([ref]) (overlookmotel)
- 60f754e napi/parser: Lazily deserialize `Vec`s ([ref]) (overlookmotel)

### 🧪 Testing

- 20efcd4 napi/parser: Remove unnecessary `RUN_SIMPLE_LAZY_TESTS` env var ([ref]) (overlookmotel)
- 6848b24 napi/parser: Lazy deser: tests for introspection of `NodeArray`s ([ref]) (overlookmotel)


## [0.73.1] - 2025-06-17

### 🚀 Features

- 81ef443 napi: Add `aarch64-linux-android` target ([ref]) (LongYinan)
- dfdebc2 napi/parser: Lazy deserializer `NodeArray` `slice` method ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 6feab7e ast/estree: Remove custom serializer for `MethodDefinition` `key` field ([ref]) (overlookmotel)
- fcb3084 napi/parser: Lazy deser: remove outdated comments ([ref]) (overlookmotel)
- 2749931 napi/parser: Lazy deserializer block class constructors correctly ([ref]) (overlookmotel)
- e523d86 napi/parser: Lazy deserializer locally cache all `Vec`s and strings ([ref]) (overlookmotel)

### 🚜 Refactor

- d057652 regular-expression: Shorten Span construction ([ref]) (Ulrich Stark)
- f1f3c30 napi/parser: Lazy deserializer: prefix local cache property keys with `$` ([ref]) (overlookmotel)

### ⚡ Performance

- d136acd napi/parser: Lazy deser: remove `getInternal` function in `NodeArray` ([ref]) (overlookmotel)
- a6a82f9 napi/parser: Lazy deser: avoid changing shape of `NodeArray` prototype ([ref]) (overlookmotel)
- 60f754e napi/parser: Lazily deserialize `Vec`s ([ref]) (overlookmotel)

### 🧪 Testing

- 20efcd4 napi/parser: Remove unnecessary `RUN_SIMPLE_LAZY_TESTS` env var ([ref]) (overlookmotel)
- 6848b24 napi/parser: Lazy deser: tests for introspection of `NodeArray`s ([ref]) (overlookmotel)


## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- 5860195 napi/parser: Improved `console.log` output for lazy deserialized AST ([ref]) (overlookmotel)
- 5a55a58 napi/parser: Add lazy deserialization ([ref]) (overlookmotel)
- 120b00f napi/parser: Support old versions of NodeJS ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 931fc73 napi/parser: Cache nodes in lazy deserialization ([ref]) (overlookmotel)

### 🚜 Refactor

- ff7111c napi/parser: Use "construct" instead of "deserialize" in lazy deserializer ([ref]) (overlookmotel)
- 95ee174 napi/parser: Move raw transfer code into separate directory ([ref]) (overlookmotel)
- 8e74e05 ast/estree: Remove dead code from generated raw transfer deserializer ([ref]) (overlookmotel)

### ⚡ Performance

- 5271951 napi/parser: Remove function calls from lazy deserialization ([ref]) (overlookmotel)
- 7c66637 napi/parser: Re-use `TypedArray` objects in raw transfer ([ref]) (overlookmotel)

### 🧪 Testing

- 8cab72f napi/parser: Env var to run lazy deserialization tests ([ref]) (overlookmotel)
- 8ad3061 napi/parser: Run raw transfer tests on multiple threads ([ref]) (overlookmotel)
- c0027e0 ast/estree: Benchmark raw transfer deserialization in isolation ([ref]) (overlookmotel)


## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- 5860195 napi/parser: Improved `console.log` output for lazy deserialized AST ([ref]) (overlookmotel)
- 5a55a58 napi/parser: Add lazy deserialization ([ref]) (overlookmotel)
- 120b00f napi/parser: Support old versions of NodeJS ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 931fc73 napi/parser: Cache nodes in lazy deserialization ([ref]) (overlookmotel)

### 🚜 Refactor

- ff7111c napi/parser: Use "construct" instead of "deserialize" in lazy deserializer ([ref]) (overlookmotel)
- 95ee174 napi/parser: Move raw transfer code into separate directory ([ref]) (overlookmotel)
- 8e74e05 ast/estree: Remove dead code from generated raw transfer deserializer ([ref]) (overlookmotel)

### ⚡ Performance

- 5271951 napi/parser: Remove function calls from lazy deserialization ([ref]) (overlookmotel)
- 7c66637 napi/parser: Re-use `TypedArray` objects in raw transfer ([ref]) (overlookmotel)

### 🧪 Testing

- 8cab72f napi/parser: Env var to run lazy deserialization tests ([ref]) (overlookmotel)
- 8ad3061 napi/parser: Run raw transfer tests on multiple threads ([ref]) (overlookmotel)
- c0027e0 ast/estree: Benchmark raw transfer deserialization in isolation ([ref]) (overlookmotel)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Bug Fixes

- 8451bee ast/estree: Remove repeat fields from `BindingPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- 5c32b7c ast/estree: Make error objects via raw transfer match standard transfer ([ref]) (overlookmotel)
- 953e61b ast/estree: Fix field order of `PropertyKey` constructor in raw transfer TS-ESTree AST ([ref]) (overlookmotel)
- ec4fc83 estree: Use consistent field order in serialization ([ref]) (Yuji Sugiura)
- ab0dd29 napi: Napi build cache problem ([ref]) (LongYinan)

### Testing

- 97aa9cc ast/estree: Remove test skip list for TS raw transfer tests ([ref]) (overlookmotel)
- 75e241c ast/estree: Test raw transfer on TS-ESTree ([ref]) (overlookmotel)

## [0.72.3] - 2025-06-06

### Bug Fixes

- 8451bee ast/estree: Remove repeat fields from `BindingPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- 5c32b7c ast/estree: Make error objects via raw transfer match standard transfer ([ref]) (overlookmotel)
- 953e61b ast/estree: Fix field order of `PropertyKey` constructor in raw transfer TS-ESTree AST ([ref]) (overlookmotel)
- ec4fc83 estree: Use consistent field order in serialization ([ref]) (Yuji Sugiura)
- ab0dd29 napi: Napi build cache problem ([ref]) (LongYinan)

### Testing

- 97aa9cc ast/estree: Remove test skip list for TS raw transfer tests ([ref]) (overlookmotel)
- 75e241c ast/estree: Test raw transfer on TS-ESTree ([ref]) (overlookmotel)

## [0.72.2] - 2025-05-31

### Features

- 1df6732 ast/estree: Add decorators to ESTree AST ([ref]) (overlookmotel)

### Refactor

- 12690a1 ast/estree: Re-order fields in visitation order ([ref]) (overlookmotel)
- 75ee3a5 ast/estree: Do not put TS struct fields last ([ref]) (overlookmotel)
- 1d1ebd6 ast_tools/estree: Order `type` and `span` fields first by default ([ref]) (overlookmotel)

## [0.72.2] - 2025-05-31

### Features

- 1df6732 ast/estree: Add decorators to ESTree AST ([ref]) (overlookmotel)

### Refactor

- 12690a1 ast/estree: Re-order fields in visitation order ([ref]) (overlookmotel)
- 75ee3a5 ast/estree: Do not put TS struct fields last ([ref]) (overlookmotel)
- 1d1ebd6 ast_tools/estree: Order `type` and `span` fields first by default ([ref]) (overlookmotel)

## [0.72.1] - 2025-05-28

### Features

- b8aa4e3 napi/parser: `parseAsync` support raw transfer ([ref]) (overlookmotel)

## [0.72.1] - 2025-05-28

### Features

- b8aa4e3 napi/parser: `parseAsync` support raw transfer ([ref]) (overlookmotel)

## [0.72.0] - 2025-05-24

### Features

- 23182b8 ast/estree: Add `phase` field to `ImportExpression` in TS-ESTree AST ([ref]) (overlookmotel)

## [0.72.0] - 2025-05-24

### Features

- 23182b8 ast/estree: Add `phase` field to `ImportExpression` in TS-ESTree AST ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

### Features

- c60382d allocator/vec2: Change `len` and `cap` fields from `usize` to `u32` ([ref]) (Dunqing)
- d47b305 ast/estree: Add `phase` field to `ImportExpression` in ESTree AST ([ref]) (overlookmotel)
- 1bc8d29 ast/estree: Add `phase` field to `ImportDeclaration` in ESTree AST ([ref]) (overlookmotel)
- 9e90e00 ast_tools: Introduce `#[js_only]` attr for struct fields and converters ([ref]) (overlookmotel)
- d67c9e5 napi: Bump napi to beta ([ref]) (Boshen)

### Bug Fixes

- 3795eb6 ci: Use jsdelivr for all benchmark files ([ref]) (Boshen)
- 963167d napi: Fix cfg feature on global_allocator (Boshen)

### Performance

- 5dcd0f1 allocator/vec2: Reorder `RawVec` fields ([ref]) (Dunqing)
- 2b0a69f ast: Re-order struct fields to reduce padding ([ref]) (overlookmotel)
- b9e51e2 ast: Reduce size of `Comment` to 16 bytes ([ref]) (camchenry)

### Documentation

- e92bf1f napi: Update docs for `oxc-parser` ([ref]) (overlookmotel)

### Refactor

- 9775585 regular_expression: Refactor `regexp-modifiers` support ([ref]) (Yuji Sugiura)

## [0.71.0] - 2025-05-20

### Features

- c60382d allocator/vec2: Change `len` and `cap` fields from `usize` to `u32` ([ref]) (Dunqing)
- d47b305 ast/estree: Add `phase` field to `ImportExpression` in ESTree AST ([ref]) (overlookmotel)
- 1bc8d29 ast/estree: Add `phase` field to `ImportDeclaration` in ESTree AST ([ref]) (overlookmotel)
- 9e90e00 ast_tools: Introduce `#[js_only]` attr for struct fields and converters ([ref]) (overlookmotel)
- d67c9e5 napi: Bump napi to beta ([ref]) (Boshen)

### Bug Fixes

- 3795eb6 ci: Use jsdelivr for all benchmark files ([ref]) (Boshen)
- 963167d napi: Fix cfg feature on global_allocator (Boshen)

### Performance

- 5dcd0f1 allocator/vec2: Reorder `RawVec` fields ([ref]) (Dunqing)
- 2b0a69f ast: Re-order struct fields to reduce padding ([ref]) (overlookmotel)
- b9e51e2 ast: Reduce size of `Comment` to 16 bytes ([ref]) (camchenry)

### Documentation

- e92bf1f napi: Update docs for `oxc-parser` ([ref]) (overlookmotel)

### Refactor

- 9775585 regular_expression: Refactor `regexp-modifiers` support ([ref]) (Yuji Sugiura)

## [0.70.0] - 2025-05-15

### Features

- 647b6f3 napi: Add arm musl ([ref]) (Bernd Storath)

### Bug Fixes

- 6f3f9d7 ast/estree: Fix `raw_deser` for `TSMappedTypeOptional` serializer ([ref]) (overlookmotel)
- 53329f8 ast/estree: Fix field order for `FormalParameter` ([ref]) (overlookmotel)
- 8b8f78f ast/estree: Fix field order and type def for `RestElement` in `FormalParameters` ([ref]) (overlookmotel)
- 2b76ab5 ast/estree: Fix `TSModuleDeclaration` raw deserializer ([ref]) (overlookmotel)
- d036cf5 estree: Ensure the same key order for `AssignmentPattern` ([ref]) (Yuji Sugiura)
- 635aa96 napi: Computed final source type from `lang` then `sourceType` ([ref]) (Boshen)
- 584d8b9 napi: Enable mimalloc `no_opt_arch` feature on linux aarch64 ([ref]) (Boshen)

### Performance

- a4b5716 ast/estree: Streamline raw deserializer for `WithClause` ([ref]) (overlookmotel)

## [0.70.0] - 2025-05-15

### Features

- 647b6f3 napi: Add arm musl ([ref]) (Bernd Storath)

### Bug Fixes

- 6f3f9d7 ast/estree: Fix `raw_deser` for `TSMappedTypeOptional` serializer ([ref]) (overlookmotel)
- 53329f8 ast/estree: Fix field order for `FormalParameter` ([ref]) (overlookmotel)
- 8b8f78f ast/estree: Fix field order and type def for `RestElement` in `FormalParameters` ([ref]) (overlookmotel)
- 2b76ab5 ast/estree: Fix `TSModuleDeclaration` raw deserializer ([ref]) (overlookmotel)
- d036cf5 estree: Ensure the same key order for `AssignmentPattern` ([ref]) (Yuji Sugiura)
- 635aa96 napi: Computed final source type from `lang` then `sourceType` ([ref]) (Boshen)
- 584d8b9 napi: Enable mimalloc `no_opt_arch` feature on linux aarch64 ([ref]) (Boshen)

### Performance

- a4b5716 ast/estree: Streamline raw deserializer for `WithClause` ([ref]) (overlookmotel)

## [0.69.0] - 2025-05-09

- 2b5d826 ast: [**BREAKING**] Fix field order for `TSTypeAssertion` ([ref]) (overlookmotel)

- 1f35910 ast: [**BREAKING**] Fix field order for `TSNamedTupleMember` ([ref]) (overlookmotel)

- 8a3bba8 ast: [**BREAKING**] Fix field order for `PropertyDefinition` ([ref]) (overlookmotel)

- 5746d36 ast: [**BREAKING**] Fix field order for `NewExpression` ([ref]) (overlookmotel)

- 0139793 ast: [**BREAKING**] Re-order fields of `TaggedTemplateExpression` ([ref]) (overlookmotel)

- 6646b6b ast: [**BREAKING**] Fix field order for `JSXOpeningElement` ([ref]) (overlookmotel)

- cc2ed21 ast: [**BREAKING**] Fix field order for `JSXElement` and `JSXFragment` ([ref]) (overlookmotel)

- ad4fbf4 ast: [**BREAKING**] Simplify `RegExpPattern` ([ref]) (overlookmotel)

### Features

- d066516 ast_tools: Support `#[estree(prepend_to)]` ([ref]) (overlookmotel)
- 22ba60b napi: Add `s390x-unknown-linux-gnu` build ([ref]) (Boshen)
- 308fe73 napi: Add `x86_64-unknown-freebsd` and `riscv64gc-unknown-linux-gnu` builds ([ref]) (Boshen)
- 3cf867c napi/parser: Expose module record data for `export default interface` ([ref]) (Boshen)

### Bug Fixes

- 2c09243 ast: Fix field order for `AccessorProperty` ([ref]) (overlookmotel)
- e7228fa ast/estree: Fix `optional` field of `TSMappedType` in TS-ESTree AST ([ref]) (overlookmotel)
- 6f0638a ast/estree: Remove `TSImportTypeOptions` custom serializer ([ref]) (overlookmotel)
- e6657ae ast/estree: Reorder fields for TS `Identifier` types in TS-ESTree AST ([ref]) (overlookmotel)
- 87fc903 napi/parser: Expose visitor keys files in NPM package ([ref]) (overlookmotel)

### Performance

- 49a6f97 napi/parser: Faster fixup of `BigInt`s and `RegExp`s ([ref]) (overlookmotel)
- 0905767 napi/parser: Simplify recursion and avoid function calls in fixup visitor ([ref]) (overlookmotel)
- f85bda4 parser: Use visitor instead of JSON.parse reviver ([ref]) (Arnaud Barré)

### Refactor

- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)
- daba0a7 estree: Remove regular expression types from ESTree AST ([ref]) (overlookmotel)

### Styling

- 62c3a4a ast_tools: Add full stop to end of generated comments ([ref]) (overlookmotel)

## [0.69.0] - 2025-05-09

- 2b5d826 ast: [**BREAKING**] Fix field order for `TSTypeAssertion` ([ref]) (overlookmotel)

- 1f35910 ast: [**BREAKING**] Fix field order for `TSNamedTupleMember` ([ref]) (overlookmotel)

- 8a3bba8 ast: [**BREAKING**] Fix field order for `PropertyDefinition` ([ref]) (overlookmotel)

- 5746d36 ast: [**BREAKING**] Fix field order for `NewExpression` ([ref]) (overlookmotel)

- 0139793 ast: [**BREAKING**] Re-order fields of `TaggedTemplateExpression` ([ref]) (overlookmotel)

- 6646b6b ast: [**BREAKING**] Fix field order for `JSXOpeningElement` ([ref]) (overlookmotel)

- cc2ed21 ast: [**BREAKING**] Fix field order for `JSXElement` and `JSXFragment` ([ref]) (overlookmotel)

- ad4fbf4 ast: [**BREAKING**] Simplify `RegExpPattern` ([ref]) (overlookmotel)

### Features

- d066516 ast_tools: Support `#[estree(prepend_to)]` ([ref]) (overlookmotel)
- 22ba60b napi: Add `s390x-unknown-linux-gnu` build ([ref]) (Boshen)
- 308fe73 napi: Add `x86_64-unknown-freebsd` and `riscv64gc-unknown-linux-gnu` builds ([ref]) (Boshen)
- 3cf867c napi/parser: Expose module record data for `export default interface` ([ref]) (Boshen)

### Bug Fixes

- 2c09243 ast: Fix field order for `AccessorProperty` ([ref]) (overlookmotel)
- e7228fa ast/estree: Fix `optional` field of `TSMappedType` in TS-ESTree AST ([ref]) (overlookmotel)
- 6f0638a ast/estree: Remove `TSImportTypeOptions` custom serializer ([ref]) (overlookmotel)
- e6657ae ast/estree: Reorder fields for TS `Identifier` types in TS-ESTree AST ([ref]) (overlookmotel)
- 87fc903 napi/parser: Expose visitor keys files in NPM package ([ref]) (overlookmotel)

### Performance

- 49a6f97 napi/parser: Faster fixup of `BigInt`s and `RegExp`s ([ref]) (overlookmotel)
- 0905767 napi/parser: Simplify recursion and avoid function calls in fixup visitor ([ref]) (overlookmotel)
- f85bda4 parser: Use visitor instead of JSON.parse reviver ([ref]) (Arnaud Barré)

### Refactor

- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)
- daba0a7 estree: Remove regular expression types from ESTree AST ([ref]) (overlookmotel)

### Styling

- 62c3a4a ast_tools: Add full stop to end of generated comments ([ref]) (overlookmotel)

## [0.68.1] - 2025-05-04

### Bug Fixes

- c33eb9c ast/estree: Fix raw deser for `TSTypeReference` ([ref]) (overlookmotel)

## [0.68.1] - 2025-05-04

### Bug Fixes

- c33eb9c ast/estree: Fix raw deser for `TSTypeReference` ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

- 28ceb90 ast: [**BREAKING**] Remove `TSMappedTypeModifierOperator::None` variant ([ref]) (overlookmotel)

### Bug Fixes

- 61d825b ast/estree: Rename `assert` to `with` in `TSImportType` `options` in TS-ESTree AST ([ref]) (overlookmotel)
- c8005ad ast/estree: Add line comment for hashbang in ESTree AST ([ref]) (overlookmotel)

### Performance

- d882eaa napi/parser: Lazy load raw transfer deserializers ([ref]) (overlookmotel)

### Refactor

- 050ecd9 ast/estree: Remove custom serializer for `TSMappedTypeModifierOperator` ([ref]) (overlookmotel)
- a2ba7c3 napi/parser: Add comments about hashbang comments ([ref]) (overlookmotel)
- 3b6d52d napi/parser: Move generated deserializer files ([ref]) (overlookmotel)

### Testing

- 14c4bbb ast/estree: Fix raw transfer tests ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

- 28ceb90 ast: [**BREAKING**] Remove `TSMappedTypeModifierOperator::None` variant ([ref]) (overlookmotel)

### Bug Fixes

- 61d825b ast/estree: Rename `assert` to `with` in `TSImportType` `options` in TS-ESTree AST ([ref]) (overlookmotel)
- c8005ad ast/estree: Add line comment for hashbang in ESTree AST ([ref]) (overlookmotel)

### Performance

- d882eaa napi/parser: Lazy load raw transfer deserializers ([ref]) (overlookmotel)

### Refactor

- 050ecd9 ast/estree: Remove custom serializer for `TSMappedTypeModifierOperator` ([ref]) (overlookmotel)
- a2ba7c3 napi/parser: Add comments about hashbang comments ([ref]) (overlookmotel)
- 3b6d52d napi/parser: Move generated deserializer files ([ref]) (overlookmotel)

### Testing

- 14c4bbb ast/estree: Fix raw transfer tests ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

### Bug Fixes

- 24ab2f3 ast/estree: Convert `TSClassImplements::expression` to `MemberExpression` in TS-ESTree AST ([ref]) (overlookmotel)
- 0825834 ast/estree: Correct `this` in `TSTypeName` in TS-ESTree AST ([ref]) (overlookmotel)
- d1f5abb ast/estree: Fix TS-ESTree AST for `TSModuleDeclaration` ([ref]) (overlookmotel)
- 66e384c ast/estree: Add missing fields to `ObjectPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- a9785e3 parser,linter: Consider typescript declarations for named exports ([ref]) (Ulrich Stark)

### Refactor

- 936f885 napi/parser: Refactor `wrap` files ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

### Bug Fixes

- 24ab2f3 ast/estree: Convert `TSClassImplements::expression` to `MemberExpression` in TS-ESTree AST ([ref]) (overlookmotel)
- 0825834 ast/estree: Correct `this` in `TSTypeName` in TS-ESTree AST ([ref]) (overlookmotel)
- d1f5abb ast/estree: Fix TS-ESTree AST for `TSModuleDeclaration` ([ref]) (overlookmotel)
- 66e384c ast/estree: Add missing fields to `ObjectPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- a9785e3 parser,linter: Consider typescript declarations for named exports ([ref]) (Ulrich Stark)

### Refactor

- 936f885 napi/parser: Refactor `wrap` files ([ref]) (overlookmotel)

## [0.66.0] - 2025-04-23

### Bug Fixes

- 43ad4e9 ast: Box `this_param` in `TSCallSignatureDeclaration` ([ref]) (Yuji Sugiura)
- 8eb3c0a ast/estree: Fix raw deser for `FormalParameter` ([ref]) (overlookmotel)
- f19b287 estree: Add `TSParameterProperty` ([ref]) (Yuji Sugiura)

## [0.66.0] - 2025-04-23

### Bug Fixes

- 43ad4e9 ast: Box `this_param` in `TSCallSignatureDeclaration` ([ref]) (Yuji Sugiura)
- 8eb3c0a ast/estree: Fix raw deser for `FormalParameter` ([ref]) (overlookmotel)
- f19b287 estree: Add `TSParameterProperty` ([ref]) (Yuji Sugiura)

## [0.65.0] - 2025-04-21

- 99d82db ast: [**BREAKING**] Move `type_parameters` field to before `extends` in `TSInterfaceDeclaration` ([ref]) (overlookmotel)

- 7212803 ast: [**BREAKING**] Change `TSInterfaceDeclaration::extends` from `Option<Vec>` to `Vec` ([ref]) (overlookmotel)

### Bug Fixes

- 1952e30 ast/estree: Serialize class constructor key as `Identifier` in TS-ESTree AST ([ref]) (overlookmotel)
- fbf0ae2 estree: Add missing fixed fields to `AssignmentPattern` ([ref]) (Yuji Sugiura)
- a42d85f estree: `FormalParameters` serializer for TS types ([ref]) (Yuji Sugiura)
- 4f1343b parser: Fix missing type export in module information ([ref]) (Ulrich Stark)

### Documentation

- 109cb21 napi/parser: Remove raw transfer from example ([ref]) (overlookmotel)

### Refactor


## [0.65.0] - 2025-04-21

- 99d82db ast: [**BREAKING**] Move `type_parameters` field to before `extends` in `TSInterfaceDeclaration` ([ref]) (overlookmotel)

- 7212803 ast: [**BREAKING**] Change `TSInterfaceDeclaration::extends` from `Option<Vec>` to `Vec` ([ref]) (overlookmotel)

### Bug Fixes

- 1952e30 ast/estree: Serialize class constructor key as `Identifier` in TS-ESTree AST ([ref]) (overlookmotel)
- fbf0ae2 estree: Add missing fixed fields to `AssignmentPattern` ([ref]) (Yuji Sugiura)
- a42d85f estree: `FormalParameters` serializer for TS types ([ref]) (Yuji Sugiura)
- 4f1343b parser: Fix missing type export in module information ([ref]) (Ulrich Stark)

### Documentation

- 109cb21 napi/parser: Remove raw transfer from example ([ref]) (overlookmotel)

### Refactor


## [0.64.0] - 2025-04-17

- c538efa ast: [**BREAKING**] `ImportExpression` only allows one option argument ([ref]) (Boshen)

- 7284135 ast: [**BREAKING**] Remove `trailing_commas` from `ArrayExpression` and `ObjectExpression` ([ref]) (Boshen)

- 771d50f ast: [**BREAKING**] Change `Class::implements` to `Vec<TSClassImplements>` ([ref]) (Boshen)

- 521de23 ast: [**BREAKING**] Add `computed` property to `TSEnumMember` and `TSEnumMemberName::TemplateString` ([ref]) (Yuji Sugiura)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 4c246fb ast: Add `override` field in `AccessorProperty` ([ref]) (Yuji Sugiura)

### Bug Fixes

- f3ddefb ast/estree: Add missing fields to `AssignmentTargetRest` in TS-ESTree AST ([ref]) (overlookmotel)
- 77b6f7e ast/estree: Fix start span of `Program` in TS-ESTree AST where first statement is `@dec export class C {}` ([ref]) (overlookmotel)
- 4817c7e ast/estree: Add fields to `AssignmentTargetPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- b3094b3 ast/estree: Add `optional` field to `AssignmentTargetProperty` in TS-ESTree AST ([ref]) (overlookmotel)
- a7fd30f ast/estree: Add fields to `BindingRestElement` in TS-ESTree AST ([ref]) (overlookmotel)
- cc07efd ast/estree: Fix `JSXOpeningFragment` ([ref]) (therewillbecode)
- 48ed6a1 ast/estree: Fix span for `TemplateElement` in TS AST ([ref]) (overlookmotel)
- 2520b25 estree: Align `TSMappedType` fields ([ref]) (Yuji Sugiura)
- 3ed3669 estree: Rename `JSDocXxxType` to `TSJSDocXxxType` ([ref]) (Yuji Sugiura)
- b54fb3e estree: Rename `TSInstantiationExpression`.`type_parameters` to `type_arguments` ([ref]) (Yuji Sugiura)

### Refactor

- 6e6c777 ast: Add `TSEnumMemberName` variant to replace `computed` field ([ref]) (Yuji Sugiura)

## [0.64.0] - 2025-04-17

- c538efa ast: [**BREAKING**] `ImportExpression` only allows one option argument ([ref]) (Boshen)

- 7284135 ast: [**BREAKING**] Remove `trailing_commas` from `ArrayExpression` and `ObjectExpression` ([ref]) (Boshen)

- 771d50f ast: [**BREAKING**] Change `Class::implements` to `Vec<TSClassImplements>` ([ref]) (Boshen)

- 521de23 ast: [**BREAKING**] Add `computed` property to `TSEnumMember` and `TSEnumMemberName::TemplateString` ([ref]) (Yuji Sugiura)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 4c246fb ast: Add `override` field in `AccessorProperty` ([ref]) (Yuji Sugiura)

### Bug Fixes

- f3ddefb ast/estree: Add missing fields to `AssignmentTargetRest` in TS-ESTree AST ([ref]) (overlookmotel)
- 77b6f7e ast/estree: Fix start span of `Program` in TS-ESTree AST where first statement is `@dec export class C {}` ([ref]) (overlookmotel)
- 4817c7e ast/estree: Add fields to `AssignmentTargetPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- b3094b3 ast/estree: Add `optional` field to `AssignmentTargetProperty` in TS-ESTree AST ([ref]) (overlookmotel)
- a7fd30f ast/estree: Add fields to `BindingRestElement` in TS-ESTree AST ([ref]) (overlookmotel)
- cc07efd ast/estree: Fix `JSXOpeningFragment` ([ref]) (therewillbecode)
- 48ed6a1 ast/estree: Fix span for `TemplateElement` in TS AST ([ref]) (overlookmotel)
- 2520b25 estree: Align `TSMappedType` fields ([ref]) (Yuji Sugiura)
- 3ed3669 estree: Rename `JSDocXxxType` to `TSJSDocXxxType` ([ref]) (Yuji Sugiura)
- b54fb3e estree: Rename `TSInstantiationExpression`.`type_parameters` to `type_arguments` ([ref]) (Yuji Sugiura)

### Refactor

- 6e6c777 ast: Add `TSEnumMemberName` variant to replace `computed` field ([ref]) (Yuji Sugiura)

## [0.63.0] - 2025-04-08

- a26fd34 ast: [**BREAKING**] Remove `JSXOpeningElement::self_closing` field ([ref]) (overlookmotel)

### Bug Fixes

- e42c040 ast/estree: Add TS fields to `LabelIdentifier` ([ref]) (overlookmotel)
- 06fc07c ast/estree: Fix `TSImportType` ([ref]) (therewillbecode)
- 760188e ast/estree: Fix `BindingProperty` ([ref]) (therewillbecode)
- f547d76 ast/estree: Add `TSEnumBody` to `TSEnumDeclaration.body` ([ref]) (Yuji Sugiura)
- 34d5c00 ast/estree: Fix `ExportDefaultDeclaration` node ([ref]) (therewillbecode)
- 498b479 ast/estree: Fix `AccessorProperty` node ([ref]) (therewillbecode)
- bf90072 ast/estree: Fix `ObjectProperty` node ([ref]) (therewillbecode)
- 27768a5 parser: Store lone surrogates in `TemplateElementValue` as escape sequence ([ref]) (overlookmotel)
- 38d2bea parser: Fix parsing lone surrogates in `StringLiteral`s ([ref]) (overlookmotel)
- 52f2a40 span/estree: Skip `ModuleKind::Unambiguous` varient for `estree` ([ref]) (Dunqing)

### Refactor

- b662df4 ast/estree: Alter `Program` start span with converter ([ref]) (overlookmotel)

### Testing

- bdded7e ast/estree: Add tests for JSX via raw transfer ([ref]) (overlookmotel)

## [0.63.0] - 2025-04-08

- a26fd34 ast: [**BREAKING**] Remove `JSXOpeningElement::self_closing` field ([ref]) (overlookmotel)

### Bug Fixes

- e42c040 ast/estree: Add TS fields to `LabelIdentifier` ([ref]) (overlookmotel)
- 06fc07c ast/estree: Fix `TSImportType` ([ref]) (therewillbecode)
- 760188e ast/estree: Fix `BindingProperty` ([ref]) (therewillbecode)
- f547d76 ast/estree: Add `TSEnumBody` to `TSEnumDeclaration.body` ([ref]) (Yuji Sugiura)
- 34d5c00 ast/estree: Fix `ExportDefaultDeclaration` node ([ref]) (therewillbecode)
- 498b479 ast/estree: Fix `AccessorProperty` node ([ref]) (therewillbecode)
- bf90072 ast/estree: Fix `ObjectProperty` node ([ref]) (therewillbecode)
- 27768a5 parser: Store lone surrogates in `TemplateElementValue` as escape sequence ([ref]) (overlookmotel)
- 38d2bea parser: Fix parsing lone surrogates in `StringLiteral`s ([ref]) (overlookmotel)
- 52f2a40 span/estree: Skip `ModuleKind::Unambiguous` varient for `estree` ([ref]) (Dunqing)

### Refactor

- b662df4 ast/estree: Alter `Program` start span with converter ([ref]) (overlookmotel)

### Testing

- bdded7e ast/estree: Add tests for JSX via raw transfer ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

### Features

- 1ab8871 napi/parser: Auto download wasm binding on webcontainer ([ref]) (Hiroshi Ogawa)

### Bug Fixes

- 95e69f6 ast/estree: Fix `StringLiteral`s containing lone surrogates ([ref]) (overlookmotel)
- 8408606 ast/estree: Fix `TSMethodSignature` ([ref]) (therewillbecode)
- 1a0bd7c ast/estree: Fix `TSPropertySignature` ([ref]) (therewillbecode)
- 707a776 ast/estree: Fix TS type defs for `TSIndexSignature` and `TSIndexSignatureName` ([ref]) (overlookmotel)
- c98d3f4 ast/estree: Add custom serializer for extends field of TSInterfaceDeclaration ([ref]) (therewillbecode)
- f0e1510 parser: Store lone surrogates as escape sequence ([ref]) (overlookmotel)

### Testing

- ab1a796 napi: Disable NAPI parser tests for TS files ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

### Features

- 1ab8871 napi/parser: Auto download wasm binding on webcontainer ([ref]) (Hiroshi Ogawa)

### Bug Fixes

- 95e69f6 ast/estree: Fix `StringLiteral`s containing lone surrogates ([ref]) (overlookmotel)
- 8408606 ast/estree: Fix `TSMethodSignature` ([ref]) (therewillbecode)
- 1a0bd7c ast/estree: Fix `TSPropertySignature` ([ref]) (therewillbecode)
- 707a776 ast/estree: Fix TS type defs for `TSIndexSignature` and `TSIndexSignatureName` ([ref]) (overlookmotel)
- c98d3f4 ast/estree: Add custom serializer for extends field of TSInterfaceDeclaration ([ref]) (therewillbecode)
- f0e1510 parser: Store lone surrogates as escape sequence ([ref]) (overlookmotel)

### Testing

- ab1a796 napi: Disable NAPI parser tests for TS files ([ref]) (overlookmotel)

## [0.61.2] - 2025-03-23

### Bug Fixes

- 89cb368 ast/estree: Add decorators field to `AssignmentPattern` ([ref]) (therewillbecode)
- 4980b73 ast/estree: Add missing estree fields to `TSIndexSignature` and `TSIndexSignatureName` ([ref]) (therewillbecode)
- b9f80b9 ast/estree: Fix `TSFunctionType` and `TSCallSignatureDeclaration`  ([ref]) (therewillbecode)
- 0cdeedd ast/estree: Fix `ArrayPattern` ([ref]) (therewillbecode)
- 6fcd342 ast/estree: Fix `FormalParameter` ([ref]) (therewillbecode)
- 9d1035e ast/estree: Fix TS type def for `TSThisParameter` ([ref]) (overlookmotel)
- 8228b74 ast/estree: Fix `Function.this_param` ([ref]) (hi-ogawa)
- d69cc34 ast/estree: Fix `BindingIdentifier` ([ref]) (hi-ogawa)
- 5631ebd ast/extree: Fix `TSModuleDeclaration.global` ([ref]) (overlookmotel)

### Refactor

- db642eb ast/estree: Shorten raw deser code ([ref]) (overlookmotel)

## [0.61.2] - 2025-03-23

### Bug Fixes

- 89cb368 ast/estree: Add decorators field to `AssignmentPattern` ([ref]) (therewillbecode)
- 4980b73 ast/estree: Add missing estree fields to `TSIndexSignature` and `TSIndexSignatureName` ([ref]) (therewillbecode)
- b9f80b9 ast/estree: Fix `TSFunctionType` and `TSCallSignatureDeclaration`  ([ref]) (therewillbecode)
- 0cdeedd ast/estree: Fix `ArrayPattern` ([ref]) (therewillbecode)
- 6fcd342 ast/estree: Fix `FormalParameter` ([ref]) (therewillbecode)
- 9d1035e ast/estree: Fix TS type def for `TSThisParameter` ([ref]) (overlookmotel)
- 8228b74 ast/estree: Fix `Function.this_param` ([ref]) (hi-ogawa)
- d69cc34 ast/estree: Fix `BindingIdentifier` ([ref]) (hi-ogawa)
- 5631ebd ast/extree: Fix `TSModuleDeclaration.global` ([ref]) (overlookmotel)

### Refactor

- db642eb ast/estree: Shorten raw deser code ([ref]) (overlookmotel)

## [0.61.1] - 2025-03-21

### Features

- 8e3b20d napi/parser: Add portable wasm browser build ([ref]) (Hiroshi Ogawa)

## [0.61.1] - 2025-03-21

### Features

- 8e3b20d napi/parser: Add portable wasm browser build ([ref]) (Hiroshi Ogawa)

## [0.61.0] - 2025-03-20

- c631291 parser: [**BREAKING**] Parse `TSImportAttributes` as `ObjectExpression` ([ref]) (Boshen)

### Features

- 6565fc4 napi: Feature gate allocator ([ref]) (Boshen)
- 2cedfe4 napi: Add codeframe to napi error ([ref]) (Boshen)
- a9a47a6 parser: Add regex cargo feature to oxc_parser ([ref]) (Toshit)
- 59c8f71 parser,codegen: Handle lone surrogate in string literal ([ref]) (Boshen)

### Bug Fixes

- 28a2ed3 estree/ast: Fix `IdentifierName` and `IdentifierReference` ([ref]) (hi-ogawa)

### Performance

- 5f97f28 ast/estree: Speed up raw deser for `JSXElement` ([ref]) (overlookmotel)

### Documentation

- 590a258 napi/parser: Add stackblitz link for wasm build (Boshen)

### Refactor

- 961b95d napi: Move common code to `oxc_napi` ([ref]) (Boshen)
- 233c1fc napi/playground: Add JSON.parse wrapper ([ref]) (Hiroshi Ogawa)

### Testing

- 040e993 napi: Refactor NAPI parser benchmarks ([ref]) (overlookmotel)
- e637e2e napi/parser: Tweak vitest config ([ref]) (Hiroshi Ogawa)

## [0.61.0] - 2025-03-20

- c631291 parser: [**BREAKING**] Parse `TSImportAttributes` as `ObjectExpression` ([ref]) (Boshen)

### Features

- 6565fc4 napi: Feature gate allocator ([ref]) (Boshen)
- 2cedfe4 napi: Add codeframe to napi error ([ref]) (Boshen)
- a9a47a6 parser: Add regex cargo feature to oxc_parser ([ref]) (Toshit)
- 59c8f71 parser,codegen: Handle lone surrogate in string literal ([ref]) (Boshen)

### Bug Fixes

- 28a2ed3 estree/ast: Fix `IdentifierName` and `IdentifierReference` ([ref]) (hi-ogawa)

### Performance

- 5f97f28 ast/estree: Speed up raw deser for `JSXElement` ([ref]) (overlookmotel)

### Documentation

- 590a258 napi/parser: Add stackblitz link for wasm build (Boshen)

### Refactor

- 961b95d napi: Move common code to `oxc_napi` ([ref]) (Boshen)
- 233c1fc napi/playground: Add JSON.parse wrapper ([ref]) (Hiroshi Ogawa)

### Testing

- 040e993 napi: Refactor NAPI parser benchmarks ([ref]) (overlookmotel)
- e637e2e napi/parser: Tweak vitest config ([ref]) (Hiroshi Ogawa)

## [0.60.0] - 2025-03-18

### Features

- aa3dff8 napi: Add mimalloc to parser and transformr ([ref]) (Boshen)

### Performance

- 2d63704 ast: Re-order `VariableDeclarationKind` variants ([ref]) (overlookmotel)

### Refactor

- 7106e5d napi: Disable unused browser fs ([ref]) (hi-ogawa)

## [0.60.0] - 2025-03-18

### Features

- aa3dff8 napi: Add mimalloc to parser and transformr ([ref]) (Boshen)

### Performance

- 2d63704 ast: Re-order `VariableDeclarationKind` variants ([ref]) (overlookmotel)

### Refactor

- 7106e5d napi: Disable unused browser fs ([ref]) (hi-ogawa)

## [0.59.0] - 2025-03-18

- 3d17860 ast: [**BREAKING**] Reorder fields of `TemplateElement` ([ref]) (overlookmotel)

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Features

- db946e6 ast/estree: Order TS fields last by default ([ref]) (overlookmotel)
- 06518ae napi/parser: `JSON.parse` the returned AST in wasm ([ref]) (Boshen)

### Bug Fixes

- 3f858c4 ast/estree: Add `directive` field to `ExpressionStatement` in TS AST ([ref]) (overlookmotel)
- cd18358 ast/extree: Fix `Class.implements` ([ref]) (hi-ogawa)

### Refactor


### Testing

- 48bac92 napi/parser: Test wasi browser ([ref]) (Hiroshi Ogawa)

## [0.59.0] - 2025-03-18

- 3d17860 ast: [**BREAKING**] Reorder fields of `TemplateElement` ([ref]) (overlookmotel)

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Features

- db946e6 ast/estree: Order TS fields last by default ([ref]) (overlookmotel)
- 06518ae napi/parser: `JSON.parse` the returned AST in wasm ([ref]) (Boshen)

### Bug Fixes

- 3f858c4 ast/estree: Add `directive` field to `ExpressionStatement` in TS AST ([ref]) (overlookmotel)
- cd18358 ast/extree: Fix `Class.implements` ([ref]) (hi-ogawa)

### Refactor


### Testing

- 48bac92 napi/parser: Test wasi browser ([ref]) (Hiroshi Ogawa)

## [0.58.1] - 2025-03-13

### Bug Fixes

- cd3f2fb ast/estree: Fix `JSXOpeningFragment` ([ref]) (Hiroshi Ogawa)
- fecec56 ast/estree: Fix `JSXOpeningElement` field order ([ref]) (hi-ogawa)

## [0.58.1] - 2025-03-13

### Bug Fixes

- cd3f2fb ast/estree: Fix `JSXOpeningFragment` ([ref]) (Hiroshi Ogawa)
- fecec56 ast/estree: Fix `JSXOpeningElement` field order ([ref]) (hi-ogawa)

## [0.58.0] - 2025-03-13

- 842edd8 ast: [**BREAKING**] Add `raw` property to `JSXText` node ([ref]) (Yuji Sugiura)

### Features

- 446d11e ast/estree: Export `Node` union type ([ref]) (hi-ogawa)

### Bug Fixes

- 475b48f ast: Change `ImportExpression::attributes` to `options` ([ref]) (Boshen)

### Documentation

- a6c9b09 napi/minifier: Improve documentation ([ref]) (Boshen)

## [0.58.0] - 2025-03-13

- 842edd8 ast: [**BREAKING**] Add `raw` property to `JSXText` node ([ref]) (Yuji Sugiura)

### Features

- 446d11e ast/estree: Export `Node` union type ([ref]) (hi-ogawa)

### Bug Fixes

- 475b48f ast: Change `ImportExpression::attributes` to `options` ([ref]) (Boshen)

### Documentation

- a6c9b09 napi/minifier: Improve documentation ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- 510446a parser: [**BREAKING**] Align JSXNamespacedName with ESTree ([ref]) (Arnaud Barré)

### Features

- 638007b parser: Apply `preserveParens` to `TSParenthesizedType` ([ref]) (Boshen)

### Bug Fixes

- eae1a41 ast: Align `TSImportType` field names with ts-eslint ([ref]) (Boshen)
- 6ac3635 napi/parser: Disable raw transfer on unsupported platforms ([ref]) (overlookmotel)

### Refactor

- c6edafe napi: Remove `npm/oxc-*/` npm packages ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- 510446a parser: [**BREAKING**] Align JSXNamespacedName with ESTree ([ref]) (Arnaud Barré)

### Features

- 638007b parser: Apply `preserveParens` to `TSParenthesizedType` ([ref]) (Boshen)

### Bug Fixes

- eae1a41 ast: Align `TSImportType` field names with ts-eslint ([ref]) (Boshen)
- 6ac3635 napi/parser: Disable raw transfer on unsupported platforms ([ref]) (overlookmotel)

### Refactor

- c6edafe napi: Remove `npm/oxc-*/` npm packages ([ref]) (Boshen)

## [0.56.4] - 2025-03-07

### Bug Fixes

- c08b7fc napi: Commit wasi files (Boshen)

## [0.56.3] - 2025-03-07

### Features

- 6b95d25 parser: Disallow `TSInstantiationExpression` in `SimpleAssignmentTarget` ([ref]) (Boshen)

## [0.56.0] - 2025-03-06

### Bug Fixes

- 91c9932 napi: Do not support raw transfer on WASM32 ([ref]) (overlookmotel)

## [0.55.0] - 2025-03-05

- 4056560 ast/estree: [**BREAKING**] Option to return JS-only AST ([ref]) (overlookmotel)

### Features

- af02a87 ast/estree: `Property` have consistent field order ([ref]) (overlookmotel)
- 3e4f909 ast/estree: ESTree AST `ExportNamedDeclaration` always have `attributes` field ([ref]) (overlookmotel)
- d55dbe2 ast/estree: Raw transfer (experimental) ([ref]) (overlookmotel)

### Bug Fixes

- a0f6f37 ast/estree: Raw transfer support `showSemanticErrors` option ([ref]) (overlookmotel)

### Refactor

- c1a8cea ast/estree: Simplify serializing `RegExpLiteral`s ([ref]) (overlookmotel)

### Testing

- 4378a66 ast/estree: Speed up raw transfer tests ([ref]) (overlookmotel)

## [0.54.0] - 2025-03-04

- 355a4db napi/parser: [**BREAKING**] Remove `parse_without_return` API ([ref]) (Boshen)

- a5cde10 visit_ast: [**BREAKING**] Add `oxc_visit_ast` crate ([ref]) (Boshen)

### Features

- 68c77c8 napi/parser: Return semantic errors ([ref]) (Boshen)

### Testing

- d129055 napi: Add tests for worker threads ([ref]) (Boshen)
- 48d51e3 napi: Add tests for `hashbang` field ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

- 4a5a7cf napi/parser: [**BREAKING**] Remove magic string; enable utf16 span converter by default ([ref]) (Boshen)

### Features


### Performance

- 61939ca ast/estree: Faster UTF-8 to UTF-16 span conversion ([ref]) (overlookmotel)

### Refactor

- b09249c ast/estree: Rename serializers and serialization methods ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

### Features


### Bug Fixes

- b9c8a10 wasm: Transfer AST to JS as JSON string in `oxc-wasm` ([ref]) (overlookmotel)
- 5acc6ec wasm: Transfer AST to JS as JSON string ([ref]) (overlookmotel)

## [0.51.0] - 2025-02-15

### Bug Fixes

- 0937a55 napi/parser: Utf16 span for errors ([ref]) (hi-ogawa)
- 15f23f1 napi/parser: Utf16 span for module record ([ref]) (hi-ogawa)
- 9edfb1d napi/parser: Fix unicode comment panic ([ref]) (hi-ogawa)

### Performance

- af59945 napi/parser: Do not convert comment spans twice ([ref]) (overlookmotel)

### Testing

- eaff3d9 napi/parser: Split tests for `convertSpanUtf16` ([ref]) (hi-ogawa)

## [0.50.0] - 2025-02-12

### Features

- 81c81a7 napi/parser: Add `convert_span_utf16` option ([ref]) (hi-ogawa)

### Bug Fixes

- 41dba62 ast/estree: Set `value` for `BigIntLiteral`s and `RegExpLiteral`s on JS side ([ref]) (overlookmotel)

### Testing

- ef553b9 napi: Add NAPI parser benchmark ([ref]) (overlookmotel)

## [0.49.0] - 2025-02-10

### Bug Fixes

- a520986 ast: Estree compat `Program.sourceType` ([ref]) (Hiroshi Ogawa)
- e30cf6a ast: Estree compat `MemberExpression` ([ref]) (Hiroshi Ogawa)
- 0c55dd6 ast: Serialize `Function.params` like estree ([ref]) (Hiroshi Ogawa)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

### Testing

- 4803059 ast: Remove old ast snapshot tests ([ref]) (hi-ogawa)

## [0.47.1] - 2025-01-19

### Features

- ee8ee55 napi/parser: Add `.hasChanged()` to `MagicString` ([ref]) (Boshen)
- 1bef911 napi/parser: Add source map API ([ref]) (Boshen)

## [0.47.0] - 2025-01-18

### Features

- c479a58 napi/parser: Expose dynamic import expressions ([ref]) (Boshen)

