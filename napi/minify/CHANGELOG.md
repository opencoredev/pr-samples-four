# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🚀 Features

- 9e36186 napi/minify: Expose `drop_labels` option ([ref]) (sapphi-red)
- d09c7ee minifier: Add `drop_labels` feature ([ref]) (sapphi-red)


## [0.95.0] - 2025-10-15

### 🚀 Features

- c19c9ec napi/minify: Expose join_vars, sequences, and max_iterations options ([ref]) (IWANABETHATGUY)

### 🐛 Bug Fixes

- 32a41cf napi/minify: S/passes/max_iterations to avoid confusion ([ref]) (Boshen)
- 14686a4 napi/minify: Handle boolean values for `compress.unused` option ([ref]) (Kentaro Suzuki)






## [0.92.0] - 2025-09-24

### 🐛 Bug Fixes

- 2f9e16d napi/minifier, napi/transformer: Rename CommonJS file to `.cjs` ([ref]) (overlookmotel)

### 🚜 Refactor

- cc0019f napi: Move scripts into `scripts` directory ([ref]) (overlookmotel)


## [0.92.0] - 2025-09-24

### 🐛 Bug Fixes

- 2f9e16d napi/minifier, napi/transformer: Rename CommonJS file to `.cjs` ([ref]) (overlookmotel)

### 🚜 Refactor

- cc0019f napi: Move scripts into `scripts` directory ([ref]) (overlookmotel)


## [0.91.0] - 2025-09-22

### 💥 BREAKING CHANGES

- 6fcb0d0 minifier: [**BREAKING**] Receive supported engines instead of ecmascript versions ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-22

### 💥 BREAKING CHANGES

- 6fcb0d0 minifier: [**BREAKING**] Receive supported engines instead of ecmascript versions ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 💥 BREAKING CHANGES

- 6fcb0d0 minifier: [**BREAKING**] Receive supported engines instead of ecmascript versions ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)


## [0.91.0] - 2025-09-21

### 💥 BREAKING CHANGES

- 6fcb0d0 minifier: [**BREAKING**] Receive supported engines instead of ecmascript versions ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 21bbf95 napi: Rebuild bindings file for NAPI packages ([ref]) (overlookmotel)


## [0.90.0] - 2025-09-18

### 🚀 Features

- b52389a node: Bump `engines` field to require Node.js 20.19.0+ for ESM support ([ref]) (Copilot)

### 🐛 Bug Fixes

- 9796ec1 napi: Fix binding files (Boshen)


## [0.90.0] - 2025-09-18

### 🚀 Features

- b52389a node: Bump `engines` field to require Node.js 20.19.0+ for ESM support ([ref]) (Copilot)

### 🐛 Bug Fixes

- 9796ec1 napi: Fix binding files (Boshen)














## [0.83.0] - 2025-08-29

### 💥 BREAKING CHANGES

- 34d0a01 napi/minify,transform: [**BREAKING**] Change module type to ESM ([ref]) (Boshen)

### 🚀 Features

- 593f54c minifier: Add `--max-iterations` for debugging ([ref]) (sapphi-red)
- a0e0a91 oxc_minify_napi: Expose `CodeGenOptions` ([ref]) (sapphi-red)


## [0.83.0] - 2025-08-29

### 💥 BREAKING CHANGES

- 34d0a01 napi/minify,transform: [**BREAKING**] Change module type to ESM ([ref]) (Boshen)

### 🚀 Features

- 593f54c minifier: Add `--max-iterations` for debugging ([ref]) (sapphi-red)
- a0e0a91 oxc_minify_napi: Expose `CodeGenOptions` ([ref]) (sapphi-red)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- f10ac33 codegen: Remove end sourcemaps for `}`, `]`, `)` ([ref]) (Boshen)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- f10ac33 codegen: Remove end sourcemaps for `}`, `]`, `)` ([ref]) (Boshen)


## [0.82.2] - 2025-08-17

### 🚜 Refactor

- 5223562 codegen: Adjust some source mappings ([ref]) (Boshen)


## [0.82.2] - 2025-08-17

### 🚜 Refactor

- 5223562 codegen: Adjust some source mappings ([ref]) (Boshen)


## [0.82.1] - 2025-08-13

### 🚀 Features

- 993db89 minifier: `.minify` and `.dce` methods; run dce in loop ([ref]) (Boshen)


## [0.82.1] - 2025-08-13

### 🚀 Features

- 993db89 minifier: `.minify` and `.dce` methods; run dce in loop ([ref]) (Boshen)






## [0.80.0] - 2025-08-03

### 🚀 Features

- 2093f65 napi/minify: Make `MinifyOptions` pub ([ref]) (Boshen)

### 🧪 Testing

- 0ec214b napi: Compile tests in debug mode ([ref]) (overlookmotel)


## [0.80.0] - 2025-08-03

### 🚀 Features

- 2093f65 napi/minify: Make `MinifyOptions` pub ([ref]) (Boshen)

### 🧪 Testing

- 0ec214b napi: Compile tests in debug mode ([ref]) (overlookmotel)


## [0.79.1] - 2025-07-31

### 🚀 Features

- a286dd4 minifier: Remove unnecessary 'use strict' directive ([ref]) (Boshen)
- 75cf797 napi/minify: Publish crate ([ref]) (Boshen)


## [0.79.1] - 2025-07-31

### 🚀 Features

- a286dd4 minifier: Remove unnecessary 'use strict' directive ([ref]) (Boshen)
- 75cf797 napi/minify: Publish crate ([ref]) (Boshen)



## [0.78.0] - 2025-07-24

### 🚜 Refactor

- 1cf08c0 minifier: Make DCE remove more code to align with rollup ([ref]) (Boshen)


## [0.77.3] - 2025-07-20

### ⚡ Performance

- 8bae417 codegen: Remove the useless tokens generated by some expressions ([ref]) (Boshen)



## [0.77.1] - 2025-07-16

### 🚀 Features

- 1b80633 minifier: Remove unused function declaration ([ref]) (Boshen)
- 3f33e8c minifier: Remove unused assignment expression ([ref]) (Boshen)
- fb8289c minifier: Remove unused variable declaration ([ref]) (Boshen)

### 🐛 Bug Fixes

- cd98426 semantic: Handle var hoisting in catch block with same catch parameter name ([ref]) (Dunqing)


## [0.77.0] - 2025-07-12

### 🚜 Refactor

- baa3726 tests/napi: Add `build-test` script for tests ([ref]) (camc314)


## [0.76.0] - 2025-07-08

### 🚀 Features

- 395aa5e napi/minify: Return parse errors ([ref]) (Boshen)




## [0.74.0] - 2025-06-23

### 💥 BREAKING CHANGES

- 7a05e71 minifier: [**BREAKING**] Add `Treeshake` options ([ref]) (Boshen)



## [0.73.1] - 2025-06-17

### 🚀 Features

- 81ef443 napi: Add `aarch64-linux-android` target ([ref]) (LongYinan)


## [0.73.0] - 2025-06-13

### 📚 Documentation

- b5a6a6e napi: Add stackblitz examples (Boshen)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Features

- 1401839 napi: Add webcontainer fallback to transform and minify packages ([ref]) (Boshen)

### Bug Fixes

- ab0dd29 napi: Napi build cache problem ([ref]) (LongYinan)

## [0.71.0] - 2025-05-20

### Features

- d67c9e5 napi: Bump napi to beta ([ref]) (Boshen)

### Bug Fixes

- 963167d napi: Fix cfg feature on global_allocator (Boshen)

## [0.70.0] - 2025-05-15

### Features

- 647b6f3 napi: Add arm musl ([ref]) (Bernd Storath)

### Bug Fixes

- 584d8b9 napi: Enable mimalloc `no_opt_arch` feature on linux aarch64 ([ref]) (Boshen)

## [0.69.0] - 2025-05-09

### Features

- 22ba60b napi: Add `s390x-unknown-linux-gnu` build ([ref]) (Boshen)
- 308fe73 napi: Add `x86_64-unknown-freebsd` and `riscv64gc-unknown-linux-gnu` builds ([ref]) (Boshen)

## [0.68.1] - 2025-05-04

### Bug Fixes

- bd953fc napi/minify: Need to remove all comments ([ref]) (Boshen)

## [0.68.0] - 2025-05-03

### Features

- b01cb45 codegen: A way to keep legal comments after minification ([ref]) (Boshen)

## [0.61.2] - 2025-03-23

### Features

- ea3de06 mangler: Support `keep_names` option ([ref]) (sapphi-red)

## [0.61.0] - 2025-03-20

### Features

- dcd356e minifier: Support `keep_names` option ([ref]) (sapphi-red)
- 6565fc4 napi: Feature gate allocator ([ref]) (Boshen)

### Testing

- e637e2e napi/parser: Tweak vitest config ([ref]) (Hiroshi Ogawa)

## [0.60.0] - 2025-03-18

### Features

- aa3dff8 napi: Add mimalloc to parser and transformr ([ref]) (Boshen)

### Refactor

- 7106e5d napi: Disable unused browser fs ([ref]) (hi-ogawa)

## [0.59.0] - 2025-03-18

### Performance

- 84fa538 minify: Use mimalloc-safe to replace mimalloc ([ref]) (LongYinan)

## [0.58.0] - 2025-03-13

### Documentation

- a6c9b09 napi/minifier: Improve documentation ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- ef6e0cc semantic: [**BREAKING**] Combine `SymbolTable` and `ScopeTree` into `Scoping` ([ref]) (Boshen)

### Refactor

- c6edafe napi: Remove `npm/oxc-*/` npm packages ([ref]) (Boshen)

