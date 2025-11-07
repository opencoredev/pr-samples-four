# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).






## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)





## [0.88.0] - 2025-09-15

### 🐛 Bug Fixes

- ab51394 raw_transfer: Disable layout assertions on some 32-bit platforms ([ref]) (overlookmotel)

### 🚜 Refactor

- babbaca all: Remove `pub` from modules with no exports ([ref]) (overlookmotel)












## [0.80.0] - 2025-08-03

### 🚀 Features

- 43eb80d span: Add `move_right` and `move_left` ([ref]) (Sysix)

### 📚 Documentation

- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)






## [0.77.2] - 2025-07-17

### 🐛 Bug Fixes

- dac4db9 linter/exhaustive-deps: Better diagnostics for missing dependencies ([ref]) (Don Isaac)





## [0.75.1] - 2025-07-03

### 🐛 Bug Fixes

- d7076b3 ast/estree: Add optional `range` field to `Span` in TS type defs ([ref]) (overlookmotel)

### 🚜 Refactor

- 016634f ast/estree: Introduce `serialize_span` method ([ref]) (overlookmotel)







# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Features

- 590b809 span: Add `Atom::from_cow_in` method ([ref]) (overlookmotel)

## [0.72.0] - 2025-05-24

- c16ea02 allocator: [**BREAKING**] Remove `String` ([ref]) (overlookmotel)

### Features

- 4feeeee span: Add `Atom::from_strs_array_in` method ([ref]) (overlookmotel)

### Refactor

- f406202 ast, span: Use `StringBuilder` instead of `String` ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Documentation

- 8570211 span: Fix incorrect comments for functions ([ref]) (Ulrich Stark)

### Refactor


## [0.70.0] - 2025-05-15

- 4e5c73b span: [**BREAKING**] `SourceType::from_path(".js")` return js instead of jsx ([ref]) (Boshen)

### Bug Fixes


### Performance

- c50b1a5 span: Faster conversion of path/extension to `SourceType` ([ref]) (overlookmotel)

### Refactor

- 567368e span: Remove `source_type` module ([ref]) (overlookmotel)

### Styling

- ff4d160 span: List exports individually ([ref]) (overlookmotel)

## [0.69.0] - 2025-05-09

### Features

- d066516 ast_tools: Support `#[estree(prepend_to)]` ([ref]) (overlookmotel)

### Refactor

- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)

### Styling

- 62c3a4a ast_tools: Add full stop to end of generated comments ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

### Features

- 0105253 span: Introduce `format_atom!` macro ([ref]) (overlookmotel)

### Bug Fixes

- 48c542d linter: Skip linting vue <script> where `lang` is not js / ts ([ref]) (Boshen)

## [0.63.0] - 2025-04-08

### Bug Fixes

- 52f2a40 span/estree: Skip `ModuleKind::Unambiguous` varient for `estree` ([ref]) (Dunqing)

## [0.62.0] - 2025-04-01

### Features

- 8cd7430 allocator: `TakeIn` trait ([ref]) (overlookmotel)

### Refactor

- d8e49a1 linter: Compute lintable extensions at compile time ([ref]) (camchenry)

## [0.56.4] - 2025-03-07

### Refactor

- 62bffed rust: Allow a few annoying clippy rules ([ref]) (Boshen)

## [0.54.0] - 2025-03-04

### Features

- a9f0d2b ast_tools: Generate field offset assertions for more types ([ref]) (overlookmotel)

### Performance

- b0a0a82 ast/estree: Reduce overhead serializing static strings ([ref]) (overlookmotel)

### Refactor

- dcff40c ast_tools: Generate layout assertions in multiple crates ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

### Refactor

- 55ed1df ast/estree: Shorten `ESTree` impls for enums ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

### Features

- 124b3cb ast_tools: Add `#[builder(skip)]` attribute for structs and enums ([ref]) (overlookmotel)

### Documentation

- 3414824 oxc: Enable `clippy::too_long_first_doc_paragraph` ([ref]) (Boshen)

### Refactor

- 007c857 span: Manually derive `Deserialize` for `CompactStr` ([ref]) (overlookmotel)
- be27164 span: Implement `Serialize` manually for `Atom` ([ref]) (overlookmotel)

## [0.49.0] - 2025-02-10

- b7ff7e1 span: [**BREAKING**] Export `ContentEq` trait from root of `oxc_span` crate ([ref]) (overlookmotel)

### Bug Fixes

- 7e6a537 ast: Include `directives` in `body` ([ref]) (hi-ogawa)
- 81bed37 span: `f64::content_eq` return `false` for `0` and `-0` ([ref]) (overlookmotel)

### Refactor

- c58f785 ast: Simplify serializing `SourceType` ([ref]) (overlookmotel)
- cbb4e9c ast: Generated `Serialize` impls flatten struct fields ([ref]) (overlookmotel)
- caa651c ast: `#[content_eq(skip)]` attr ([ref]) (overlookmotel)
- 7ddd219 ast: Rename `#[estree(always_flatten)]` attr to `#[estree(flatten)]` ([ref]) (overlookmotel)
- abfe5bf ast: Shorten generated code for numbers ([ref]) (overlookmotel)
- f69de07 ast: Remove unneeded lint attrs from generated code ([ref]) (overlookmotel)
- e930cae span: Combine `Span` type and impls in 1 file ([ref]) (overlookmotel)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Refactor

- 0568210 ast: Remove excess line breaks from generated code ([ref]) (overlookmotel)

## [0.48.0] - 2025-01-24

- 54d0fac span: [**BREAKING**] Remove `PartialEq` impl for `&Atom` ([ref]) (overlookmotel)

### Refactor

- b8d9a51 span: Deal only in owned `Atom`s ([ref]) (overlookmotel)
- 20f52b1 span: Remove unnecessary lifetimes on `Atom` impls ([ref]) (overlookmotel)
- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)

## [0.47.0] - 2025-01-18

- 7066d1c ast, span, syntax, regular_expression: [**BREAKING**] Remove `ContentHash` ([ref]) (overlookmotel)

### Features


### Performance

- 63eb298 span: Compare `Span`s as single `u64`s ([ref]) (overlookmotel)
- a43560c span: Hash `Span` as a single `u64` ([ref]) (overlookmotel)
- 3fff7d2 span: Align `Span` same as `usize` ([ref]) (overlookmotel)

### Refactor

- ac05134 allocator: `String` type ([ref]) (overlookmotel)
- b5ed58e span: All methods take owned `Span` ([ref]) (overlookmotel)

## [0.46.0] - 2025-01-14

### Features

- 9d550aa span: Add `Atom::r#static` ([ref]) (_Kerman)

### Refactor

- de5b288 span: Rename `Atom::new_const` method ([ref]) (overlookmotel)

## [0.45.0] - 2025-01-11

### Styling

- e81f34f span: Reformat code ([ref]) (overlookmotel)

## [0.44.0] - 2024-12-25

### Features

- 11c4bd8 span: Implement source type `{file basename}.d.{extension}.ts` ([ref]) (Boshen)

## [0.42.0] - 2024-12-18

### Features

- c30a982 span: Add `impl From<ArenaString> for Atom` ([ref]) (overlookmotel)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.41.0] - 2024-12-13

### Features

- 8991f33 ast: Add `visit_span` to `Visit` and `VisitMut` ([ref]) (overlookmotel)

## [0.39.0] - 2024-12-04

### Bug Fixes

- b553d6f span: Fix clippy warning ([ref]) (overlookmotel)

### Refactor

- 823353a linter: Clean up APIs for `ModuleRecord` ([ref]) (Boshen)

## [0.36.0] - 2024-11-09

### Features

- dc0215c ast_tools: Add #[estree(append_to)], remove some custom serialization code ([ref]) (ottomated)

## [0.35.0] - 2024-11-04

### Features

- 9725e3c ast_tools: Add #[estree(always_flatten)] to Span ([ref]) (ottomated)
- 169fa22 ast_tools: Default enums to rename_all = "camelCase" ([ref]) (ottomated)

## [0.34.0] - 2024-10-26

### Features

- 1145341 ast_tools: Output typescript to a separate package ([ref]) (ottomated)

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

### Documentation

- 85d5220 span: Enhance `Span` documentation ([ref]) (DonIsaac)

### Refactor

- 85e69a1 ast_tools: Add line breaks to generated code for `ESTree` derive ([ref]) (overlookmotel)
- ad8e293 ast_tools: Shorten generated code for `impl Serialize` ([ref]) (overlookmotel)
- 9ba2b0e ast_tools: Move `#[allow]` attrs to top of generated files ([ref]) (overlookmotel)

### Testing

- d4a2529 span: Add `Span::is_empty` unit tests ([ref]) (Don Isaac)

## [0.32.0] - 2024-10-19

### Features

- e310e52 parser: Generate `Serialize` impls in ast_tools ([ref]) (ottomated)

### Documentation

- de22b81 data-structures: Enable lint warnings on missing docs, and add missing doc comments ([ref]) (DonIsaac)
- 9e9fa9e span: Enable lint warnings on missing docs ([ref]) (overlookmotel)
- 6a194f9 span: Document validity of `ModuleKind::Unambiguous` ([ref]) (Boshen)

### Refactor

- 3faee66 span: Remove unused `ContentHash::content_hash_slice` ([ref]) (DonIsaac)

## [0.30.4] - 2024-09-28

### Bug Fixes

- fd6798f parser: Remove unintended `pub Kind` ([ref]) (Boshen)

## [0.30.0] - 2024-09-23

### Features

- a5f2e9a span: Impl `From<Atom<'a>>` for `Atom` ([ref]) (DonIsaac)
- a07f03a transformer: Sync `Program::source_type` after transform ([ref]) (Boshen)

## [0.28.0] - 2024-09-11

- 4a8aec1 span: [**BREAKING**] Change `SourceType::js` to `SourceType::cjs` and `SourceType::mjs` ([ref]) (Boshen)

- 603817b oxc: [**BREAKING**] Add `SourceType::Unambiguous`; parse `.js` as unambiguous ([ref]) (Boshen)

### Features

- b3cbd56 span: `format_compact_str!` macro ([ref]) (overlookmotel)

### Bug Fixes

- 28b934c coverage: Apply `always_strict` to test262 and typescript per the specifcation ([ref]) (Boshen)
- f49e6eb span: Treat `.js` as `module` file (reverts the previous breaking change) ([ref]) (Boshen)

### Refactor

- 3d190a5 span: Move `CompactStr` into separate file ([ref]) (overlookmotel)
- 5532628 span: Put types and impl in the same mod file (Boshen)

## [0.27.0] - 2024-09-06

### Features

- 90facd3 ast: Add `ContentHash` trait; remove noop `Hash` implementation from `Span` ([ref]) (rzvxa)
- 23285f4 ast: Add `ContentEq` trait. ([ref]) (rzvxa)

### Documentation

- 3f204a9 span: Update docs about `ContentEq` `Vec` comparison speed ([ref]) (overlookmotel)

### Refactor

- 9f6e0ed ast: Simplify `ContentEq` trait definition. ([ref]) (rzvxa)
- 94a6ac6 span: Use `Hasher` from `std` ([ref]) (overlookmotel)

## [0.26.0] - 2024-09-03

### Features

- f81e8a1 linter: Add `oxc/no-async-endpoint-handlers` ([ref]) (DonIsaac)
- 1b20ceb span: Add `CompactStr::to_compact_string` method ([ref]) (Boshen)
- 5a137f0 span/source-type: Add SourceType factory methods ([ref]) (DonIsaac)
- f5e05db span/source-type: Impl `Display` and `Error` for `UnknownExtension` ([ref]) (DonIsaac)

### Bug Fixes

- a6bb3b1 span/source-type: Consider `.cjs` and `.cts` files as `ModuleKind::Script` ([ref]) (DonIsaac)

### Refactor

- 94f60e7 span/source-type: Make `SourceType` factories `const` ([ref]) (DonIsaac)

## [0.25.0] - 2024-08-23

### Refactor

- 7706523 span: Clarify `Atom` conversion methods lifetimes ([ref]) (overlookmotel)

## [0.24.3] - 2024-08-18

### Refactor

- 90d0b2b allocator, ast, span, ast_tools: Use `allocator` as var name for `Allocator` ([ref]) (overlookmotel)

## [0.24.2] - 2024-08-12

### Refactor

- 096ac7b linter: Clean up jsx-a11y/anchor-is-valid ([ref]) (DonIsaac)

## [0.24.1] - 2024-08-10

### Features

- b3c3125 linter: Overhaul unicorn/no-useless-spread ([ref]) (DonIsaac)

## [0.24.0] - 2024-08-08

### Features

- 54047e0 ast: `GetSpanMut` trait ([ref]) (overlookmotel)
- 07607d3 ast_codegen, span: Process `Span` through ast_codegen ([ref]) (overlookmotel)
- 125c5fd ast_codegen, span: Process `SourceType` through ast_codegen. ([ref]) (rzvxa)
- 2e63618 span: Implement `CloneIn` for the AST-related items. ([ref]) (rzvxa)

### Performance

- 6ff200d linter: Change react rules and utils to use `Cow` and `CompactStr` instead of `String`  ([ref]) (DonIsaac)

### Refactor

- e1429e5 span: Reduce #[cfg_attr] boilerplate in type defs ([ref]) (overlookmotel)

## [0.23.1] - 2024-08-06

### Features

- 54047e0 ast: `GetSpanMut` trait ([ref]) (overlookmotel)

### Performance

- 6ff200d linter: Change react rules and utils to use `Cow` and `CompactStr` instead of `String`  ([ref]) (DonIsaac)

## [0.22.1] - 2024-07-27

### Features

- e2735ca span: Add `contains_inclusive` method ([ref]) (DonIsaac)

## [0.22.0] - 2024-07-23

### Bug Fixes
- ea33f94 Impl PartialEq<str> for CompactStr ([ref]) (DonIsaac)

### Performance
- a207923 Replace some CompactStr usages with Cows ([ref]) (DonIsaac)

## [0.18.0] - 2024-07-09

### Features

- 44c7fe3 span: Add various implementations of `FromIn` for `Atom`. ([ref]) (rzvxa)

## [0.16.1] - 2024-06-29

### Refactor

- 2705df9 linter: Improve diagnostic labeling ([ref]) (DonIsaac)

## [0.14.0] - 2024-06-12

### Features

- 129f91e span: Port over more methods from TextRange ([ref]) (Don Isaac)

### Bug Fixes

- d65202d span: Correct doc comments ([ref]) (overlookmotel)
- 9e8f4d6 transformer: Do not add `__source` for generated nodes ([ref]) (overlookmotel)

### Refactor

- f98f777 linter: Add rule fixer ([ref]) (Don Isaac)

## [0.13.4] - 2024-06-07

### Performance

- 9f467b8 transformer: Avoid fragment update where possible ([ref]) (overlookmotel)

### Documentation

- 1d3c0d7 span: Add doc comments to `oxc_span::Span` ([ref]) (Don Isaac)

## [0.13.2] - 2024-06-03

### Features

- 679495c atom: Get &str from Atom<'a> with lifetime of 'a ([ref]) (Don Isaac)

## [0.13.0] - 2024-05-14

### Features

- a52e321 transformer/jsx-source: Get the correct lineNumber and columnNumber from the span. ([ref]) (Dunqing)

### Refactor

- c84c116 ast: Add `is_strict` methods ([ref]) (overlookmotel)
- 2064ae9 parser,diagnostic: One diagnostic struct to eliminate monomorphization of generic types ([ref]) (Boshen)

## [0.12.5] - 2024-04-22

### Refactor

- 27102df napi: Remove unnecessary custom `Serialize` impl for `Atom` ([ref]) (overlookmotel)

## [0.10.0] - 2024-03-14

### Features

- 8b3de77 span: `impl<'a> PartialEq<str> for Atom<'a>` ([ref]) (Boshen)
- 4f9dd98 span: Remove `From<String>` and `From<Cow>` API because they create memory leak ([ref]) (Boshen)- 697b6b7 Merge features `serde` and `wasm` to `serialize` ([ref]) (Boshen)- 265b2fb Miette v7 ([ref]) (Boshen)

### Refactor

- cba1e2f ast: Import `Tsify` to shorten code ([ref]) (overlookmotel)
- 6b5723c ast: Shorten manual TS defs ([ref]) (overlookmotel)
- 75ae563 span: Change shape of `Language` ([ref]) (overlookmotel)
- b2de57a span: Simplify `Atom` ([ref]) (overlookmotel)
- cb4e054 span: Remove `Atom::Compact` variant ([ref]) (Boshen)
- 798a6df span: Disallow struct expression constructor for `Span` ([ref]) (Boshen)- 89e8d15 Derive `SerAttrs` on all AST types ([ref]) (overlookmotel)- 3c1e0db Reduce `cfg_attr` boilerplate with `SerAttrs` derive ([ref]) (overlookmotel)- d76ee6b "wasm" feature enable "serde" feature ([ref]) (overlookmotel)- 8001b2f Make `CompactStr` immutable ([ref]) (overlookmotel)- 0646bf3 Rename `CompactString` to `CompactStr` ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

### Refactor

- 27052eb span: Remove `AtomImpl` ([ref]) (Boshen)
- 903f17c span: Move base54 method to mangler ([ref]) (Boshen)- c56b6cb Replace InlinableString with CompactString for `Atom` ([ref]) (Boshen)

## [0.7.0] - 2024-02-09

### Features

- 6002560 span: Fix memory leak by implementing inlineable string for oxc_allocator ([ref]) (Boshen)

## [0.6.0] - 2024-02-03

### Features

- cd5026c ast: TypeScript definition for wasm target ([ref]) (Nicholas Roberts)

## [0.4.0] - 2023-12-08

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- d8f07ca linter: Support react/no-render-return-value ([ref]) (Dunqing)

### Refactor

- d9ba532 transformer: Add an empty SPAN utility for creating AST nodes ([ref]) (Boshen)

### Testing

- b4b39b8 semantic: Add scoping test cases ([ref]) (Don Isaac)

## [0.2.0] - 2023-09-14

### Features

- 027a67d minifier: Constant addition expression folding ([ref]) (Don Isaac)

### Refactor
- fdf288c Improve code coverage in various places ([ref]) (Boshen)

