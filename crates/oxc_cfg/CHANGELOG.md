# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 📚 Documentation

- a1cda35 semantic/cfg: Add documentation for `EdgeType` ([ref]) (camc314)



## [0.94.0] - 2025-10-06

### 🚀 Features

- 3656908 rust: Oxc-index-vec v4.0 ([ref]) (Boshen)




## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)














## [0.82.0] - 2025-08-12

### 🚜 Refactor

- 1cb8e1b cfg, formatter: Remove unnecessary `return` statements ([ref]) (overlookmotel)



## [0.80.0] - 2025-08-03

### 📚 Documentation

- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)
















# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.71.0] - 2025-05-20

### Refactor

- bb8bde3 various: Update macros to use `expr` fragment specifier ([ref]) (overlookmotel)

## [0.63.0] - 2025-04-08

### Performance

- fa0e455 cfg, diagnostics, lexer, syntax, tasks: Remove `write!` macro where unnecessary ([ref]) (overlookmotel)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

### Bug Fixes

- 358320d cfg: Fix `clippy::debug_assert_with_mut_call` ([ref]) (Boshen)

### Refactor

- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)

## [0.49.0] - 2025-02-10

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.37.0] - 2024-11-21

### Features

- 8cfea3c oxc_cfg: Add implicit return instruction ([ref]) (IWANABETHATGUY)

## [0.31.0] - 2024-10-08

- 95ca01c cfg: [**BREAKING**] Make BasicBlock::unreachable private ([ref]) (DonIsaac)

### Features

- fa4d505 cfg: Derive more base traits for CFG blocks ([ref]) (DonIsaac)
- 14275b1 cfg: Color-code edges in CFG dot diagrams ([ref]) (DonIsaac)

### Refactor

- 40932f7 cfg: Use IndexVec for storing basic blocks ([ref]) (DonIsaac)
- a1e0d30 cfg: Add type alias for Graph ([ref]) (DonIsaac)
- 7672793 cfg: Move block data types to separate file ([ref]) (DonIsaac)

## [0.29.0] - 2024-09-13

### Refactor

- cc0408b semantic: S/AstNodeId/NodeId ([ref]) (Boshen)

## [0.21.0] - 2024-07-18

### Refactor

- fc0b17d syntax: Turn the `AstNodeId::dummy` into a constant field. ([ref]) (rzvxa)

## [0.20.0] - 2024-07-11

### Bug Fixes

- 7a059ab cfg: Double resolution of labeled statements. ([ref]) (rzvxa)

## [0.16.0] - 2024-06-26

### Features

- 3e78f98 cfg: Add depth first search with hash sets. ([ref]) (rzvxa)

## [0.15.0] - 2024-06-18

- 0537d29 cfg: [**BREAKING**] Move control flow to its own crate. ([ref]) (rzvxa)

### Refactor

- d8ad321 semantic: Make control flow generation optional. ([ref]) (rzvxa)

