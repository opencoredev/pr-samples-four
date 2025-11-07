# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).


## [0.95.0] - 2025-10-15

### 🚀 Features

- bce31b5 napi/playground: Call `with_private_member_mappings()` for private class member mangling ([ref]) (copilot-swe-agent)


## [0.94.0] - 2025-10-06

### 🚀 Features

- 3656908 rust: Oxc-index-vec v4.0 ([ref]) (Boshen)

### 🐛 Bug Fixes

- c257b41 mangler: Avoid reusing same mangled names in the outer class ([ref]) (sapphi-red)
- fc519c8 mangler: Mangle private class members in subsequent classes correctly ([ref]) (sapphi-red)
- 5d3114c mangler: Allow using typescript keywords as variable names ([ref]) (sapphi-red)


## [0.93.0] - 2025-09-28

### 🐛 Bug Fixes

- d02d750 mangler: Mangle non top-level `exports` variable ([ref]) (sapphi-red)


## [0.92.0] - 2025-09-24

### 🚀 Features

- 0fe4d95 mangler: Mangle private class members ([ref]) (sapphi-red)


## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)







## [0.86.0] - 2025-08-31

### 🚀 Features

- afa0877 allocator: Introduce `BitSet` type ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- e3f953d mangler: Keep names for parenthesized functions and classes ([ref]) (sapphi-red)

### ⚡ Performance

- 0d66399 mangler: Store slot indexes as `u32`s ([ref]) (overlookmotel)
- caf40c5 mangler: Do not sort `Vec` if empty ([ref]) (overlookmotel)
- e473b83 mangler: Replace `FixedBitSet` with `BitSet` based on Rolldown's implementation ([ref]) (sapphi-red)










## [0.80.0] - 2025-08-03

### 🚜 Refactor

- 77d397a mangler: Move `NodeId` lookup into `is_name_set_reference_node` ([ref]) (overlookmotel)

### 📚 Documentation

- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)

### ⚡ Performance

- 4adc1ed mangler: Remove unnecessary `AstNode` lookups ([ref]) (overlookmotel)



## [0.79.0] - 2025-07-30

### 🚜 Refactor

- a696227 linter: Remove AstKind for SimpleAssignmentTarget ([ref]) (Tyler Earls)





## [0.77.1] - 2025-07-16

### 🚜 Refactor

- ee761de ast: Remove `AstKind` for `AssignmentTarget` ([ref]) (Tyler Earls)


## [0.77.0] - 2025-07-12

### ⚡ Performance

- c7889c3 semantic,linter: Simplify implementation and uses of ancestors iterators ([ref]) (Ulrich Stark)


## [0.76.0] - 2025-07-08

### 🚜 Refactor

- 54cf5cb semantic: Remove Option from parent_* methods ([ref]) (Ulrich Stark)


## [0.75.1] - 2025-07-03

### 🚜 Refactor

- f7a2ae4 ast: Add `AstKind` for `AssignmentTargetPropertyIdentifier`, `AssignmentTargetPropertyProperty` ([ref]) (camc314)






## [0.73.0] - 2025-06-13

### 🚜 Refactor

- bfa05f2 mangler: Use bump allocator for internal storage ([ref]) (camchenry)
- fa4966d mangler: Use external allocator ([ref]) (camchenry)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.71.0] - 2025-05-20

- 65a6419 mangler: [**BREAKING**] `Mangler::build_with_semantic` take mut ref to `Semantic` ([ref]) (overlookmotel)

### Performance


## [0.61.2] - 2025-03-23

### Features

- ea3de06 mangler: Support `keep_names` option ([ref]) (sapphi-red)
- 9992559 mangler: Collect symbols that is used to set `name` property ([ref]) (sapphi-red)

## [0.61.0] - 2025-03-20

### Performance

- b272893 mangler, minifier: Initialize a Vec with a specific value using `Vec::from_iter_in` combined with `repeat_with` ([ref]) (Dunqing)

## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


## [0.58.0] - 2025-03-13

### Documentation

- a6c9b09 napi/minifier: Improve documentation ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- 3c6f140 semantic: [**BREAKING**] Make `Scoping` methods consistent ([ref]) (Boshen)

- ef6e0cc semantic: [**BREAKING**] Combine `SymbolTable` and `ScopeTree` into `Scoping` ([ref]) (Boshen)

- 7331656 semantic: [**BREAKING**] Rename `SymbolTable` and `ScopeTree` methods ([ref]) (Boshen)

- 23738bf semantic: [**BREAKING**] Introduce `Scoping` ([ref]) (Boshen)

### Refactor


## [0.55.0] - 2025-03-05

### Features

- 29041fb data_structures: Move `InlineString` into `oxc_data_structures` crate ([ref]) (overlookmotel)

### Performance

- bc14ee5 mangler: Use shorter `InlineString` ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

### Refactor

- c31b53f mangler: Reduce scope of `unsafe` blocks ([ref]) (overlookmotel)
- f10a6da mangler: Move base54 into seperate mod ([ref]) (Cameron)

## [0.52.0] - 2025-02-21

### Features

- dde05e3 mangler: Opt-out of direct eval ([ref]) (Boshen)

### Refactor

- 3f0b5b3 mangler: Use `iter::repeat_n` ([ref]) (overlookmotel)

## [0.49.0] - 2025-02-10

### Bug Fixes

- f11dff0 mangler, prettier, ast_tools: Remove methods which are unstable in our MSRV ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Features

- 86b6219 mangler: Use characters in the order of their likely frequency ([ref]) (sapphi-red)

### Performance

- 2e4ff91 manger: Revert "perf(manger): remove useless tmp_bindings ([ref])" ([ref]) (Dunqing)

### Refactor

- 6aa2dde codegen: Accept SymbolTable instead of Mangler ([ref]) (Daniel Bulant)

## [0.48.1] - 2025-01-26

### Features

- 6589c3b mangler: Reuse variable names ([ref]) (翠 / green)

### Bug Fixes

- 33de70a mangler: Handle cases where a var is declared in a block scope ([ref]) (翠 / green)

### Performance

- dc0b0f2 manger: Remove useless `tmp_bindings` ([ref]) (Dunqing)
- e472ced mangler: Optimize handling of collecting lived scope ids ([ref]) (Dunqing)

### Refactor

- 52a37d0 mangler: Simplify initialization of `slots` ([ref]) (Dunqing)

## [0.48.0] - 2025-01-24

### Refactor

- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)

## [0.47.0] - 2025-01-18

### Performance

- d17021c mangler: Optimize `base54` function ([ref]) (overlookmotel)
- 6b52d7a mangler: Use a single allocation space for temporary vecs ([ref]) (Boshen)

## [0.46.0] - 2025-01-14

### Performance

- 7a8200c mangler: Allocate base54 name without heap allocation ([ref]) (Boshen)
- 31dac22 mangler: Allocate data in arena ([ref]) (Boshen)
- 372eb09 minifier: Preallocate mangler's semantic data ([ref]) (Boshen)

## [0.45.0] - 2025-01-11

### Bug Fixes

- 5c63414 mangler: Keep exported symbols for `top_level: true` ([ref]) (翠 / green)

## [0.43.0] - 2024-12-21

### Performance

- 414e828 semantic: Allocate symbol data in Allocator ([ref]) (Boshen)

### Refactor

- 02f968d semantic: Change `Bindings` to a plain `FxHashMap` ([ref]) (Boshen)

## [0.42.0] - 2024-12-18

### Features

- db9e93b mangler: Mangle top level variables ([ref]) (翠 / green)

## [0.33.0] - 2024-10-24

### Refactor

- e59b5d9 minifier: Dereference `SymbolId` as soon as possible ([ref]) (overlookmotel)

## [0.30.0] - 2024-09-23

### Bug Fixes

- 362c427 mangler,codegen: Do not mangle top level symbols ([ref]) (Boshen)

### Performance

- c477424 mangler: Use `sort_unstable_by_key` instead of `sort_by` ([ref]) (Boshen)

## [0.28.0] - 2024-09-11

- b060525 semantic: [**BREAKING**] Remove `source_type` argument from `SemanticBuilder::new` ([ref]) (Boshen)

### Refactor


## [0.25.0] - 2024-08-23

- 5f4c9ab semantic: [**BREAKING**] Rename `SymbolTable::get_flag` to `get_flags` ([ref]) (overlookmotel)

### Refactor

- ca70cc7 linter, mangler, parser, semantic, transformer, traverse, wasm: Rename various `flag` vars to `flags` ([ref]) (overlookmotel)
- b4407c4 oxc,mangler: `oxc` crate add mangler; mangler use options API (Boshen)

## [0.22.1] - 2024-07-27

### Performance

- 963a2d1 mangler: Reduce unnecessary allocation ([ref]) (Dunqing)

### Refactor

- 7cd53f3 semantic: Var hoisting ([ref]) (Dunqing)
- c99b3eb syntax: Give `ScopeId` a niche ([ref]) (overlookmotel)

## [0.22.0] - 2024-07-23

### Bug Fixes

- 3d88f20 codegen: Print shorthand for all `{ x }` variants ([ref]) (Boshen)

## [0.21.0] - 2024-07-18

### Features

- 5d17675 mangler: Add debug mode ([ref]) (Boshen)
- e3e663b mangler: Initialize crate and integrate into minifier ([ref]) (Boshen)

### Bug Fixes

- 3df9e69 mangler: No shorthand `BindingProperty`; handle var hoisting and export variables ([ref]) (Boshen)

