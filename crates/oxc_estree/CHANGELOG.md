# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).






## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)





## [0.88.0] - 2025-09-15

### 🚜 Refactor

- 08cbd39 transformer, estree: Clarify code using `is_exhausted` stack methods ([ref]) (overlookmotel)



## [0.86.0] - 2025-08-31

### 💥 BREAKING CHANGES

- edeebc6 data_structures: [**BREAKING**] Rename `SliceIterExt` to `SliceIter` ([ref]) (overlookmotel)

### 🚀 Features

- 5b139aa data_structures: Add `ptr` and `end_ptr` methods to `SliceIterExt` ([ref]) (overlookmotel)





## [0.82.3] - 2025-08-20

### 🚜 Refactor

- 3f92fa8 estree: Add `#[repr(transparent)]` to config structs ([ref]) (overlookmotel)

### 🧪 Testing

- 792ae31 estree, allocator: Use `default` to create `ESTreeSerializer`s ([ref]) (overlookmotel)




## [0.82.0] - 2025-08-12

### 💥 BREAKING CHANGES

- 128b527 data_structures: [**BREAKING**] Remove `PointerExt` trait ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 🚜 Refactor

- d93e373 estree: Remove serializer for f32 ([ref]) (Boshen)

### ⚡ Performance

- 2c4369a syntax,codegen: Replace `ryu_js` with `dragonbox_ecma` for floating point formatting ([ref]) (Copilot)


## [0.80.0] - 2025-08-03

### 📚 Documentation

- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)







## [0.77.1] - 2025-07-16

### 🚜 Refactor

- 42abcd2 estree: Use `SliceIterExt` in string serializer ([ref]) (overlookmotel)




## [0.75.1] - 2025-07-03

### 🚜 Refactor

- 016634f ast/estree: Introduce `serialize_span` method ([ref]) (overlookmotel)
- 5584e76 ast/estree: Add `#[inline(always)]` to `ranges` methods ([ref]) (overlookmotel)

### 📚 Documentation

- c71529f ast/estree: Document `ranges` methods ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)




## [0.73.1] - 2025-06-17

### ⚡ Performance

- c4faee2 ast/estree: Faster serializing strings to JSON ([ref]) (overlookmotel)

### 🧪 Testing

- c53a7bd ast/estree: More tests for escaping strings in JSON ([ref]) (overlookmotel)



# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.71.0] - 2025-05-20

### Features

- 9e90e00 ast_tools: Introduce `#[js_only]` attr for struct fields and converters ([ref]) (overlookmotel)
- c79a7d0 data_structures: Introduce `PointerExt` trait ([ref]) (overlookmotel)

### Performance

- 8f8d823 ast/estree: Optimize serializing strings to JSON ([ref]) (overlookmotel)

## [0.69.0] - 2025-05-09

### Features

- d066516 ast_tools: Support `#[estree(prepend_to)]` ([ref]) (overlookmotel)

### Performance

- 49a6f97 napi/parser: Faster fixup of `BigInt`s and `RegExp`s ([ref]) (overlookmotel)

### Refactor

- 5645684 ast/estree: Print header and footer on JSON AST with fixes on separate lines ([ref]) (overlookmotel)
- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)

## [0.63.0] - 2025-04-08

### Performance

- b5f8e38 ast/estree: Faster checking if bytes are ASCII ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

### Bug Fixes

- f0e1510 parser: Store lone surrogates as escape sequence ([ref]) (overlookmotel)

## [0.61.2] - 2025-03-23

### Bug Fixes

- 8228b74 ast/estree: Fix `Function.this_param` ([ref]) (hi-ogawa)

### Refactor

- dc3e725 ast/estree: Expose `INCLUDE_TS_FIELDS` constant on `Serializer` ([ref]) (overlookmotel)

## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


## [0.54.0] - 2025-03-04

### Performance

- b0a0a82 ast/estree: Reduce overhead serializing static strings ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

### Features

- 5c775ea ast/estree: Enable serialization without TS fields ([ref]) (overlookmotel)

### Performance

- 1bfc459 ast/estree: Pre-allocate `CodeBuffer` for JSON output ([ref]) (overlookmotel)
- 018c523 ast/estree: `ESTree` serializer use `CodeBuffer` ([ref]) (overlookmotel)

### Refactor

- b09249c ast/estree: Rename serializers and serialization methods ([ref]) (overlookmotel)
- 2faabe1 estree: Make `itoa` dependency optional ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

### Features


## [0.49.0] - 2025-02-10

### Bug Fixes

- 7e6a537 ast: Include `directives` in `body` ([ref]) (hi-ogawa)

## [0.36.0] - 2024-11-09

- 092de67 types: [**BREAKING**] Append `rest` field into `elements` for objects and arrays to align with estree ([ref]) (ottomated)

### Features

- dc0215c ast_tools: Add #[estree(append_to)], remove some custom serialization code ([ref]) (ottomated)

### Bug Fixes


## [0.32.0] - 2024-10-19

### Features

- e310e52 parser: Generate `Serialize` impls in ast_tools ([ref]) (ottomated)

