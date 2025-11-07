# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).



## [0.94.0] - 2025-10-06

### 🚀 Features

- f37b211 allocator: Add `HashSet` ([ref]) (sapphi-red)
- 7a1c339 allocator: Add `HashMap::from_iter_in` ([ref]) (sapphi-red)

### 📚 Documentation

- 0c14e50 allocator/hashmap: Add comments to `HashMap::from_iter_in` ([ref]) (overlookmotel)


## [0.93.0] - 2025-09-28

### 🚜 Refactor

- 7e42b0a syntax: Use allocator HashMap in ModuleRecord fields ([ref]) (Boshen)



## [0.91.0] - 2025-09-22

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- 91c88e2 allocator: Fix lint warning building WASM ([ref]) (overlookmotel)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- 91c88e2 allocator: Fix lint warning building WASM ([ref]) (overlookmotel)




## [0.88.0] - 2025-09-15

### 💥 BREAKING CHANGES

- edc70ea allocator/pool: [**BREAKING**] Remove `disable_fixed_size` Cargo feature ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- ab51394 raw_transfer: Disable layout assertions on some 32-bit platforms ([ref]) (overlookmotel)

### 🚜 Refactor

- b9bef25 allocator/pool: `AllocatorPool::new` always create standard pool ([ref]) (overlookmotel)
- a306c6f allocator/pool: Single `AllocatorPool` implementation ([ref]) (overlookmotel)
- 99dd1a7 allocator/pool: Share `AllocatorGuard` between pool impls ([ref]) (overlookmotel)
- 0dde7f0 allocator/pool: Move resetting into `AllocatorPool::add` ([ref]) (overlookmotel)
- a0d7389 allocator/pool: Move `AllocatorPool` into own directory ([ref]) (overlookmotel)
- babbaca all: Remove `pub` from modules with no exports ([ref]) (overlookmotel)


## [0.87.0] - 2025-09-08

### 🚀 Features

- bb1faf9 allocator: Implement `CloneIn` for `HashMap` ([ref]) (overlookmotel)
- a54a4de allocator: Implement `CloneIn` for `Box<[T]>` ([ref]) (overlookmotel)
- c1fdcf6 allocator: Add `Vec::into_boxed_slice` method ([ref]) (overlookmotel)

### ⚡ Performance

- 6fce49d allocator: Remove bounds checks in `CloneIn` for `Vec` ([ref]) (overlookmotel)


## [0.86.0] - 2025-08-31

### 🚀 Features

- e3b6dc0 allocator: Add `Box::from_non_null` method ([ref]) (overlookmotel)
- afa0877 allocator: Introduce `BitSet` type ([ref]) (overlookmotel)

### 🚜 Refactor

- e6cdaa6 allocator: Add `#[repr(transparent)]` to `Vec` and `Box` ([ref]) (overlookmotel)

### ⚡ Performance

- b92fa4f allocator/bitset: Store bits in `Box<[usize]>` ([ref]) (overlookmotel)
- f5a742f allocator/bitset: Initialize `BitSet` with `memset` ([ref]) (overlookmotel)
- cdfa48d allocator/bitset: Store bits as `usize`s ([ref]) (overlookmotel)



## [0.84.0] - 2025-08-30

### 💥 BREAKING CHANGES

- df8e639 allocator: [**BREAKING**] Put `AllocatorPool` behind `pool` feature ([ref]) (overlookmotel)



## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- f490d27 allocator: Remove unsound `Send` impl and tighten `Sync` requirement for `HashMap` ([ref]) (overlookmotel)
- 0815a89 allocator: Remove unsound `Send` impl and tighten `Sync` requirements for `Vec` ([ref]) (overlookmotel)
- af3b98e allocator: Remove `Vec::bump` method ([ref]) (overlookmotel)
- 9ac418d allocator: Remove `Clone` impl from `Vec` ([ref]) (overlookmotel)
- d2e8cb6 allocator: Remove unsound `impl Sync for Allocator` ([ref]) (overlookmotel)
- 8264664 allocator: Fix soundness hole in `Allocator::alloc_bytes_start` ([ref]) (overlookmotel)

### 🚜 Refactor

- 93eaf5f allocator: Replace `AtomicUsize` with `Cell<usize>` in `AllocationStats` ([ref]) (overlookmotel)

### 🧪 Testing

- 792ae31 estree, allocator: Use `default` to create `ESTreeSerializer`s ([ref]) (overlookmotel)


## [0.82.2] - 2025-08-17

### 🚀 Features

- 7cf6186 allocator: Add `data_end_ptr` and `set_cursor_ptr` methods to `Allocator` ([ref]) (overlookmotel)

### 🚜 Refactor

- f6ac2e6 allocator, napi/parser: Use `usize::is_multiple_of` ([ref]) (overlookmotel)
- 51f6c84 allocator: Rename vars and comments in `AllocatorPool` ([ref]) (overlookmotel)
- 152f1f9 allocator: Remove `Default` impl for `AllocatorPool` ([ref]) (overlookmotel)
- 18ad3c0 allocator: Harden safety of `FixedSizeAllocator::new` ([ref]) (overlookmotel)

### 📚 Documentation

- 3048302 allocator: Document all cargo features ([ref]) (overlookmotel)



## [0.82.0] - 2025-08-12

### 💥 BREAKING CHANGES

- 128b527 data_structures: [**BREAKING**] Remove `PointerExt` trait ([ref]) (overlookmotel)

### 🚜 Refactor

- 4f31b73 allocator: Move allocation tracking code into own module ([ref]) (overlookmotel)
- ff1d93b allocator: Do not make `Allocator::bump` field public ([ref]) (overlookmotel)
- c072e01 all: Add missing lifetimes in function return types ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 🧪 Testing

- d79f4ec parser: Track number of allocations ([ref]) (camchenry)


## [0.80.0] - 2025-08-03

### 📚 Documentation

- 45e2fe8 rust: Fix typos and grammar mistakes in Rust documentation comments ([ref]) (Copilot)
- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)




## [0.78.0] - 2025-07-24

### 🚜 Refactor

- 124d376 allocator: Remove unnecessary `Send` impl for `FixedSizeAllocator` ([ref]) (overlookmotel)
- c375981 napi/oxlint: Simplify atomic operations ([ref]) (overlookmotel)
- c1b2f48 napi/oxlint: Prevent lint warning in release mode ([ref]) (overlookmotel)


## [0.77.3] - 2025-07-20

### 🚀 Features

- 6d2b549 napi/oxlint: Pass AST in buffer to JS ([ref]) (overlookmotel)
- b0db2d7 allocator: `FixedSizeAllocator` store flag recording if owned by both Rust and JS ([ref]) (overlookmotel)
- bc0fbe5 allocator: `AllocatorPool` store IDs in `Allocator`s ([ref]) (overlookmotel)
- de006a1 allocator: Add `Allocator::end_ptr` method ([ref]) (overlookmotel)

### 🚜 Refactor

- 319fc3b allocator/fixed-size: Store `alloc_ptr` in the memory block backing the allocator ([ref]) (overlookmotel)
- 8fe1aec ast_tools, allocator, napi/parser: Rename vars ([ref]) (overlookmotel)
- dfe54b4 allocator: Move all fixed size allocator code into 1 file ([ref]) (overlookmotel)



## [0.77.1] - 2025-07-16

### 🐛 Bug Fixes

- 13c5783 allocator: Fix `FixedSizeAllocator` pointer maths ([ref]) (overlookmotel)

### 🚜 Refactor

- 04e6a2f allocator: Improve documentation on pointer alignment ([ref]) (overlookmotel)
- 2f9bd11 allocator: Fixed size allocator leave space for metadata after arena ([ref]) (overlookmotel)
- 39ef911 napi/parser, allocator: Raw transfer: store buffer size and align as consts ([ref]) (overlookmotel)
- f130a0c allocator: Disable fixed size allocators on unsupported platforms ([ref]) (overlookmotel)

### ⚡ Performance

- cc1e9fc napi/parser: Raw transfer: reduce size of buffer by 16 bytes ([ref]) (overlookmotel)


## [0.77.0] - 2025-07-12

### 💥 BREAKING CHANGES

- facd3cd allocator: [**BREAKING**] Remove `vec!` macro ([ref]) (overlookmotel)

### 🚀 Features

- 152e59d napi/oxlint: Read source text into start of allocator ([ref]) (overlookmotel)
- 8d710a2 allocator: Add `Allocator::alloc_bytes_start` method ([ref]) (overlookmotel)
- 704350a allocator: Fixed size allocators ([ref]) (overlookmotel)

### 🚜 Refactor

- 6ff6643 allocator: Add error type to `RawVec` ([ref]) (overlookmotel)
- a9482f2 allocator: Remove dead code from `Vec` ([ref]) (overlookmotel)
- 068669f allocator: Add `AllocatorWrapper` abstraction to `AllocatorPool` ([ref]) (overlookmotel)

### 📚 Documentation

- b3a076b allocator: Extend doc comments for `Vec` and `RawVec` ([ref]) (overlookmotel)


## [0.76.0] - 2025-07-08

### 💥 BREAKING CHANGES

- 1108a5c allocator: [**BREAKING**] Remove `DerefMut` impl from `AllocatorGuard` ([ref]) (overlookmotel)

### 📚 Documentation

- 9cf5552 allocator: Improve doc comments for `AllocatorPool` ([ref]) (overlookmotel)

### ⚡ Performance

- d732e85 allocator: `Allocator::from_raw_parts` get offset of chunk footer field as const ([ref]) (overlookmotel)


## [0.75.1] - 2025-07-03

### 📚 Documentation

- ff1d42f allocator: Update comments about `bumpalo` version ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)


## [0.74.0] - 2025-06-23

### 🚀 Features

- f2ce5ad allocator: Add `Allocator::alloc_slice_copy` method ([ref]) (overlookmotel)
- 4ba5258 allocator: Add `Allocator::alloc_layout` method ([ref]) (overlookmotel)



## [0.73.1] - 2025-06-17

### 🚀 Features

- 38dc614 oxc_linter: Reuse allocators ([ref]) (camc314)

### 🚜 Refactor

- 01e52bc allocator: Re-order code ([ref]) (overlookmotel)

### 📚 Documentation

- 9fefb46 allocator: Improve `Allocator` code examples ([ref]) (overlookmotel)

### ⚡ Performance

- 2641030 allocator: Reduce operations while `Mutex` lock is held in `AllocatorPool` ([ref]) (overlookmotel)
- f539f64 allocator: Remove `Arc` from `AllocatorPool` ([ref]) (overlookmotel)



# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.0] - 2025-05-24

- c16ea02 allocator: [**BREAKING**] Remove `String` ([ref]) (overlookmotel)

### Features

- c901b5b allocator: Introduce `StringBuilder` ([ref]) (overlookmotel)
- 03390ad allocator: `TakeIn` trait with `AllocatorAccessor` ([ref]) (Boshen)
- 4feeeee span: Add `Atom::from_strs_array_in` method ([ref]) (overlookmotel)

### Bug Fixes

- 250e56f allocator/vec: Fix unsoundness in `Vec::extend_from_slices_copy` ([ref]) (overlookmotel)

### Refactor

- ddcf248 allocator: Use type alias for `InnerVec` ([ref]) (overlookmotel)
- cef5452 allocator: `TakeIn::take_in_box` accept any `AllocatorAccessor` ([ref]) (overlookmotel)
- 6827543 allocator: `InnerVec` use `Alloc` trait ([ref]) (overlookmotel)
- a2ab84b allocator: Introduce `Alloc` trait ([ref]) (overlookmotel)
- 8ec0c74 allocator/vec: Access `len` and `cap` fields via getters/setters ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

### Features

- c60382d allocator/vec2: Change `len` and `cap` fields from `usize` to `u32` ([ref]) (Dunqing)

### Performance

- a6057c7 allocator/vec: Remove `SetLenOnDrop` ([ref]) (overlookmotel)
- 7e69c08 allocator/vec: Remove `alloc_guard` from `RawVec::from_raw_parts_in` + clarify safety docs ([ref]) (overlookmotel)
- 5dcd0f1 allocator/vec2: Reorder `RawVec` fields ([ref]) (Dunqing)

### Documentation

- 7c84a56 allocator/vec: Correct safety comments for `RawVec::append_elements` ([ref]) (overlookmotel)

### Refactor

- f081757 allocator/vec: Simplify comparison macros ([ref]) (overlookmotel)
- b4b7d09 allocator/vec: Remove `RawVec::with_capacity_zeroed_in` ([ref]) (overlookmotel)
- 44630a9 allocator/vec: Re-order arguments to `RawVec::from_raw_parts_in` ([ref]) (overlookmotel)
- 31c5169 allocator/vec: Rename vars and lifetimes ([ref]) (overlookmotel)
- aa76a16 allocator/vec: Re-order methods ([ref]) (overlookmotel)
- 2f05c54 allocator/vec: Limit scope of `#[expect(clippy::cast_possible_truncation)]` ([ref]) (overlookmotel)
- fc2f040 allocator/vec: Clarify comment ([ref]) (overlookmotel)
- 7d54577 allocator/vec2: Move `len` field from `Vec` to `RawVec` ([ref]) (Dunqing)

## [0.69.0] - 2025-05-09

### Bug Fixes

- 446d9b3 allocator: `Allocator::from_raw_parts` do not use const assertion for endianness test ([ref]) (overlookmotel)

### Refactor

- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

### Features

- 4b4b09e allocator: Add `String::set_len` method ([ref]) (overlookmotel)
- d5f66fb allocator: Implement `Display` for `Box` ([ref]) (overlookmotel)
- 3cd3d23 allocator/vec2: Align `RawVec::reserve` with standard library implementation ([ref]) (Dunqing)
- 7f2f247 allocator/vec2: Add specialized `grow_one` method ([ref]) (Dunqing)
- 6ce3bbb allocator/vec2: Introduce `extend_desugared` method as `extend` internal implementation ([ref]) (Dunqing)

### Performance

- 4eaef66 allocator/vec2: Align min amortized cap size with `std` ([ref]) (Dunqing)
- 04e0390 allocator/vec2: Replace `self.reserve(1)` calls with `self.grow_one()` for better efficiency ([ref]) (Dunqing)
- 2dc4779 allocator/vec2: Calling `Bump::grow` or `Bump::shrink` at the call site directly instead of calling `realloc` ([ref]) (Dunqing)
- b4953b4 allocator/vec2: Resolve performance regression for `extend` by marking reserve as `#[cold]` and `#[inline(never)]` ([ref]) (Dunqing)

### Documentation

- c48f6ae allocator: Document cargo features ([ref]) (overlookmotel)

## [0.66.0] - 2025-04-23

### Testing

- 227febf allocator: Ignore a slow doc test ([ref]) (Dunqing)

## [0.64.0] - 2025-04-17

### Documentation

- 63d4aa6 allocator: Fix quotes in comment ([ref]) (overlookmotel)

### Refactor

- e4c80b4 allocator/vec2: Import `handle_alloc_error` function from `allocator_api2` instead of writing a custom one ([ref]) (Dunqing)

## [0.63.0] - 2025-04-08

### Features

- c198578 allocator: Add `TakeIn::take_in_box` method ([ref]) (Dunqing)

## [0.62.0] - 2025-04-01

### Features

- 8cd7430 allocator: `TakeIn` trait ([ref]) (overlookmotel)
- 6a8c2fd allocator/vec2: Align the `retain` method with the standard implementation ([ref]) (Dunqing)

### Refactor

- c971328 allocator/vec2: Rename parameters and method name to align with `std` ([ref]) (Dunqing)

## [0.61.1] - 2025-03-21

### Features

- bc0670c tasks,oxc_allocator: Add new method clone_in_with_semantic_ids for `CloneIn` trait ([ref]) (IWANABETHATGUY)

## [0.61.0] - 2025-03-20

### Features

- 38ad787 data_structures: Add `assert_unchecked!` macro ([ref]) (overlookmotel)

## [0.59.0] - 2025-03-18

### Features

- 65643bc allocator: Remove drop operations from Vec2 ([ref]) (Dunqing)
- 5cc614a allocator: Replace allocator_ap2's Vec with Vec2 ([ref]) (Dunqing)
- caa477c allocator/vec: Remove `ManuallyDrop` wrapper ([ref]) (Dunqing)

### Performance

- 17a9320 allocator/vec2: Optimize reserving memory ([ref]) (Dunqing)

### Refactor

- d13817e allocator: Improve safety of `String::from_utf8_unchecked` ([ref]) (overlookmotel)
- a1a8b93 allocator/vec: Add comment about lifetime bound on `CloneIn` for `Vec` ([ref]) (overlookmotel)

## [0.58.0] - 2025-03-13

- f2b0cc1 allocator: [**BREAKING**] Remove `Vec::into_boxed_slice` method ([ref]) (Dunqing)

### Features

- 65d9662 allocator: Add `Vec2::retain_mut` method ([ref]) (Dunqing)
- 3943563 allocator: Connect `Vec2` module and make it compile ([ref]) (Dunqing)
- 3d4400c allocator: Add `Vec2` ([ref]) (Dunqing)

### Performance

- 89b6e4c allocator: Remove overflow checks from `String::from_strs_array_in` ([ref]) (overlookmotel)

### Documentation

- daf7a1e allocator/vec: Fix link in doc comment for `Vec2` ([ref]) (overlookmotel)

### Refactor

- 5c5e010 allocator/vec: Disable lint warnings in `vec2` files ([ref]) (overlookmotel)
- 6c86961 allocator/vec: Comment out feature-gated methods ([ref]) (overlookmotel)

### Testing

- ed6fcf2 allocator: Fix tests ([ref]) (overlookmotel)

## [0.57.0] - 2025-03-11

### Documentation

- 31a2618 allocator: Add safety constraint for `String::from_raw_parts_in` ([ref]) (overlookmotel)

### Refactor

- 44101bd allocator: Refactor and improve safty comments of `String::from_strs_array_in` ([ref]) (overlookmotel)

## [0.56.1] - 2025-03-07

### Features

- 8b51a75 allocator: Add `String::from_strs_array_in` ([ref]) (Dunqing)

## [0.55.0] - 2025-03-05

### Features

- d55dbe2 ast/estree: Raw transfer (experimental) ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

### Refactor

- d94fc15 allocator: Reduce scope of `unsafe` blocks ([ref]) (overlookmotel)
- b09249c ast/estree: Rename serializers and serialization methods ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

### Features


### Documentation

- 3414824 oxc: Enable `clippy::too_long_first_doc_paragraph` ([ref]) (Boshen)

### Refactor

- e32d6e2 allocator, linter: Shorten `serde` impls ([ref]) (overlookmotel)

## [0.49.0] - 2025-02-10

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.0] - 2025-01-24

### Features

- 2a2ad53 allocator: Add `Allocator::capacity` and `used_bytes` methods ([ref]) (overlookmotel)
- 6801c81 allocator: Add `Allocator::new` and `with_capacity` methods ([ref]) (overlookmotel)

### Performance

- 787aaad allocator: Make `String` non-drop ([ref]) (overlookmotel)

### Documentation

- c1d243b allocator: Improve docs for `Allocator` ([ref]) (overlookmotel)
- 01a5e5d allocator: Improve docs for `HashMap` ([ref]) (overlookmotel)
- 87568a1 allocator: Reformat docs ([ref]) (overlookmotel)

### Refactor

- ae8db53 allocator: Move `Allocator` into own module ([ref]) (overlookmotel)
- 0f85bc6 allocator: Reduce repeat code to prevent `Drop` types in arena ([ref]) (overlookmotel)
- de76eb1 allocator: Reorder `Box` methods ([ref]) (overlookmotel)

## [0.47.0] - 2025-01-18

- fae4cd2 allocator: [**BREAKING**] Remove `Vec::into_string` ([ref]) (overlookmotel)

- 95bc0d7 allocator: [**BREAKING**] `Allocator` do not deref to `bumpalo::Bump` ([ref]) (overlookmotel)

### Features

- bf4e5e1 allocator: Add `HashMap` ([ref]) (overlookmotel)

### Bug Fixes

- e87c001 allocator: Statically prevent memory leaks in allocator ([ref]) (overlookmotel)

### Performance

- 76ea52b allocator: Inline `Box` methods ([ref]) (overlookmotel)
- 93df57f allocator: `#[inline(always)]` methods of `Vec` which just delegate to `allocator_api2` ([ref]) (overlookmotel)
- 5a28d68 allocator: `#[inline(always)]` methods of `HashMap` which just delegate to `hashbrown` ([ref]) (overlookmotel)

### Documentation

- fa1a6d5 allocator: Update docs for `Vec` ([ref]) (overlookmotel)

### Refactor

- ac05134 allocator: `String` type ([ref]) (overlookmotel)
- 68fab81 allocator: Rename inner `Vec` type ([ref]) (overlookmotel)

## [0.45.0] - 2025-01-11

### Features

- 6c7acac allocator: Implement `IntoIterator` for `&mut Vec` ([ref]) (overlookmotel)
- 06e1780 minifier: Improve `StatementFusion` ([ref]) (Boshen)

### Bug Fixes

- eb25bc0 allocator: Fix lifetimes on `IntoIterator` for `Vec` ([ref]) (overlookmotel)

## [0.43.0] - 2024-12-21

### Features

- 75b775c allocator: `Vec<u8>::into_string` ([ref]) (overlookmotel)
- 8547e02 ast: Implement `allocator_api2` for `Allocator` ([ref]) (Boshen)

### Performance

- 414e828 semantic: Allocate symbol data in Allocator ([ref]) (Boshen)

## [0.39.0] - 2024-12-04

### Bug Fixes

- 896ff86 minifier: Do not fold if statement block with lexical declaration ([ref]) (Boshen)

## [0.37.0] - 2024-11-21

### Features

- 39afb48 allocator: Introduce `Vec::from_array_in` ([ref]) (overlookmotel)

## [0.34.0] - 2024-10-26

### Features

- 419343b traverse: Implement `GetAddress` for `Ancestor` ([ref]) (overlookmotel)

### Refactor

- adb5039 allocator: Add `impl GetAddress for Address` ([ref]) (overlookmotel)

## [0.33.0] - 2024-10-24

- e1c2d30 allocator: [**BREAKING**] Make `Vec` non-drop ([ref]) (overlookmotel)

### Bug Fixes


### Refactor

- ab8aa2f allocator: Move `GetAddress` trait into `oxc_allocator` ([ref]) (overlookmotel)

## [0.32.0] - 2024-10-19

### Features

- 5ee1ef3 allocator: Add `Vec::into_boxed_slice` ([ref]) (DonIsaac)

### Documentation

- 9f555d7 allocator: Clarify docs for `Box` ([ref]) (overlookmotel)
- 06e75b0 allocator: Enable lint warnings on missing docs, and add missing doc comments ([ref]) (DonIsaac)

## [0.31.0] - 2024-10-08

### Performance

- 5db9b30 allocator: Use lower bound of size hint when creating Vecs from an iterator ([ref]) (DonIsaac)

### Refactor

- f7d1136 allocator: Remove unnecessary `Vec` impl ([ref]) (overlookmotel)

## [0.30.2] - 2024-09-27

### Documentation

- 3099709 allocator: Document `oxc_allocator` crate ([ref]) (DonIsaac)

## [0.27.0] - 2024-09-06

### Features

- e8bdd12 allocator: Add `AsMut` impl for `Box` ([ref]) (overlookmotel)

## [0.25.0] - 2024-08-23

### Refactor

- a4247e9 allocator: Move `Box` and `Vec` into separate files ([ref]) (overlookmotel)

## [0.24.3] - 2024-08-18

### Refactor

- a6967b3 allocator: Correct code comment ([ref]) (overlookmotel)
- 90d0b2b allocator, ast, span, ast_tools: Use `allocator` as var name for `Allocator` ([ref]) (overlookmotel)

## [0.24.2] - 2024-08-12

### Features

- 8e10e25 allocator: Introduce `Address` ([ref]) (overlookmotel)

## [0.24.0] - 2024-08-08

### Features

- 23b0040 allocator: Introduce `CloneIn` trait. ([ref]) (rzvxa)

## [0.23.0] - 2024-08-01

### Performance

- 4c6d19d allocator: Use capacity hint ([ref]) (Luca Bruno)

## [0.22.0] - 2024-07-23

### Refactor

- 504daed allocator: Rename fn params for `Box::new_in` ([ref]) (overlookmotel)

## [0.17.2] - 2024-07-08

### Features

- 115ac3b allocator: Introduce `FromIn` and `IntoIn` traits. ([ref]) (rzvxa)

## [0.15.0] - 2024-06-18

### Features

- 8f5655d linter: Add eslint/no-useless-constructor ([ref]) (Don Isaac)

## [0.13.0] - 2024-05-14

### Refactor

- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)

## [0.12.5] - 2024-04-22

### Refactor

- 6bc18e1 bench: Reuse allocator in parser + lexer benchmarks ([ref]) (overlookmotel)

## [0.12.4] - 2024-04-19

### Features

- 063b281 allocator: Make `Box`'s PhantomData own the passed in `T` ([ref]) (Boshen)

## [0.6.0] - 2024-02-03

### Documentation

- a1271af allocator: Document behaviour of `Box` (Boshen)

## [0.5.0] - 2024-01-12

### Features

- a6d9356 allocator: Add `From` API ([ref]) (Boshen)

## [0.4.0] - 2023-12-08

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.2.0] - 2023-09-14

### Refactor
- 12798e0 Improve code coverage a little bit (Boshen)- fdf288c Improve code coverage in various places ([ref]) (Boshen)

