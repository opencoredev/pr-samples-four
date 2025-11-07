# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).



## [0.94.0] - 2025-10-06

### 🚀 Features

- 588acd5 transformer: Add ES2026 target for explicit resource management ([ref]) (Boshen)
- 6374065 napi/parser: Raw transfer support `range` field ([ref]) (overlookmotel)
- 3656908 rust: Oxc-index-vec v4.0 ([ref]) (Boshen)


## [0.93.0] - 2025-09-28

### 🚜 Refactor

- 7e42b0a syntax: Use allocator HashMap in ModuleRecord fields ([ref]) (Boshen)
- 0a9473d syntax: Remove unnecessary `#[estree(field_order)]` attr ([ref]) (overlookmotel)



## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)





## [0.88.0] - 2025-09-15

### 🐛 Bug Fixes

- ab51394 raw_transfer: Disable layout assertions on some 32-bit platforms ([ref]) (overlookmotel)

### 🚜 Refactor

- babbaca all: Remove `pub` from modules with no exports ([ref]) (overlookmotel)










## [0.82.0] - 2025-08-12

### 🚀 Features

- 33c0e9f ecmascript: Add global `isNaN`, `isFinite`, `parseFloat`, `parseInt` functions support to constant evaluation ([ref]) (Copilot)


## [0.81.0] - 2025-08-06

### ⚡ Performance

- 2c4369a syntax,codegen: Replace `ryu_js` with `dragonbox_ecma` for floating point formatting ([ref]) (Copilot)


## [0.80.0] - 2025-08-03

### 📚 Documentation

- 45e2fe8 rust: Fix typos and grammar mistakes in Rust documentation comments ([ref]) (Copilot)
- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)




## [0.78.0] - 2025-07-24

### 💥 BREAKING CHANGES

- ccbcf3e transformer, minifier, syntax: [**BREAKING**] Remove `ESTarget::ES5` ([ref]) (Dunqing)





## [0.77.0] - 2025-07-12

### 🚜 Refactor

- 228cff5 semantic,linter: Assert that Program is always the first node ([ref]) (Ulrich Stark)



## [0.75.1] - 2025-07-03

### 🚜 Refactor

- 016634f ast/estree: Introduce `serialize_span` method ([ref]) (overlookmotel)
- 754f01d ast/estree: Move `start` and `end` fields to last ([ref]) (overlookmotel)
- 4597311 ast/estree: Remove temp vars for `ranges` from serializer ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)






# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.2] - 2025-05-31

### Refactor

- 1d1ebd6 ast_tools/estree: Order `type` and `span` fields first by default ([ref]) (overlookmotel)

## [0.72.0] - 2025-05-24

### Features

- 3eb027b formatter: Support printing binary like expression ([ref]) (Dunqing)
- c2c0268 syntax: Introduce `CommentNodeId` ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Performance

- 2b0a69f ast: Re-order struct fields to reduce padding ([ref]) (overlookmotel)

### Refactor


## [0.69.0] - 2025-05-09

### Features

- d066516 ast_tools: Support `#[estree(prepend_to)]` ([ref]) (overlookmotel)

### Bug Fixes

- 6e47699 semantic, syntax: TS value module cannot be referenced as type ([ref]) (Dunqing)

### Refactor

- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)
- faf0a95 syntax: Rename `NameSpaceModule` to `NamespaceModule` ([ref]) (Dunqing)

### Styling

- 62c3a4a ast_tools: Add full stop to end of generated comments ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

### Features

- d0ba83c ast_tools: Support `#[estree(via)]` on fieldless enum variants ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

### Refactor

- d22c1ae syntax: Move `CloneIn` impls ([ref]) (overlookmotel)

## [0.65.0] - 2025-04-21

### Bug Fixes

- 4f1343b parser: Fix missing type export in module information ([ref]) (Ulrich Stark)
- 33a2625 transformer/typescript: Namespaces disappeared and do not transform when a type-only namespace followed by a value module namespace ([ref]) (Dunqing)

## [0.64.0] - 2025-04-17

### Features

- 1a37e3f semantic: Add `SymbolFlags::Ambient` for declaration with `declare` modifier ([ref]) (Dunqing)

### Bug Fixes

- dd2aef0 semantic: Incorrect `SymbolFlags` of `TSModuleDeclaration` ([ref]) (Dunqing)

### Refactor

- 032377d transformer/typescript: Do not need to go through `TSModuleDeclaration` if is a `NamespaceModule` ([ref]) (Dunqing)

## [0.63.0] - 2025-04-08

### Performance

- fa0e455 cfg, diagnostics, lexer, syntax, tasks: Remove `write!` macro where unnecessary ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

### Features

- 8cd7430 allocator: `TakeIn` trait ([ref]) (overlookmotel)

### Refactor

- dc3602c semantic: Align handling of declaring symbol for `class` with TypeScript ([ref]) (Dunqing)
- 5d829c2 semantic: Align handling of declaring symbol for function with TypeScript ([ref]) (Dunqing)
- 0fa58d7 semantic: Always use `SymbolFlags::Function` for function id ([ref]) (Dunqing)

## [0.61.2] - 2025-03-23

### Refactor

- d3d7d98 ast: Shorten generated code for `CloneIn` ([ref]) (overlookmotel)
- 28179cd ast_tools: Simplify `CloneIn` derive ([ref]) (overlookmotel)

## [0.61.1] - 2025-03-21

### Features

- bc0670c tasks,oxc_allocator: Add new method clone_in_with_semantic_ids for `CloneIn` trait ([ref]) (IWANABETHATGUY)

## [0.61.0] - 2025-03-20

### Features

- 38ad787 data_structures: Add `assert_unchecked!` macro ([ref]) (overlookmotel)

## [0.56.0] - 2025-03-06

### Bug Fixes

- bbb4f98 semantic: Insert binding into correct scope for TSInferType ([ref]) (camc314)

## [0.55.0] - 2025-03-05

### Features

- d55dbe2 ast/estree: Raw transfer (experimental) ([ref]) (overlookmotel)

## [0.54.0] - 2025-03-04

### Performance

- b0a0a82 ast/estree: Reduce overhead serializing static strings ([ref]) (overlookmotel)

### Refactor

- dcff40c ast_tools: Generate layout assertions in multiple crates ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

### Refactor

- 55ed1df ast/estree: Shorten `ESTree` impls for enums ([ref]) (overlookmotel)
- 12e89e0 syntax: Reduce scope of `unsafe` blocks ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

### Features

- 3e7b21c ast_tools: Add `#[builder(default)]` attribute for structs and enums ([ref]) (overlookmotel)
- dde05e3 mangler: Opt-out of direct eval ([ref]) (Boshen)

### Refactor

- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)
- 5640611 syntax: Shorten `Serialize` impls ([ref]) (overlookmotel)

## [0.51.0] - 2025-02-15

### Features

- b5eb6e5 minifier: Improve `remove_unused_expression` ([ref]) (Boshen)

### Bug Fixes

- 15f23f1 napi/parser: Utf16 span for module record ([ref]) (hi-ogawa)

### Styling

- 23f53c0 syntax: Name trait method param without underscore ([ref]) (overlookmotel)

## [0.49.0] - 2025-02-10

- b7ff7e1 span: [**BREAKING**] Export `ContentEq` trait from root of `oxc_span` crate ([ref]) (overlookmotel)

### Bug Fixes

- 7e6a537 ast: Include `directives` in `body` ([ref]) (hi-ogawa)

### Refactor

- cbb4e9c ast: Generated `Serialize` impls flatten struct fields ([ref]) (overlookmotel)
- 6628e1d ast: Move `#[estree(skip)]` to types ([ref]) (overlookmotel)
- 3407d47 ast: Move `#[clone_in(default)]` to types ([ref]) (overlookmotel)
- caa651c ast: `#[content_eq(skip)]` attr ([ref]) (overlookmotel)
- abfe5bf ast: Shorten generated code for numbers ([ref]) (overlookmotel)
- f69de07 ast: Remove unneeded lint attrs from generated code ([ref]) (overlookmotel)
- 768ad4f syntax: Add `#[ast]` attr to semantic ID types ([ref]) (overlookmotel)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Bug Fixes

- 8a6ae8a minifier: Do not change `const` to `let` if assignment to constant variable. ([ref]) (Boshen)

### Refactor

- 0568210 ast: Remove excess line breaks from generated code ([ref]) (overlookmotel)

## [0.48.0] - 2025-01-24

### Refactor

- 23b49a6 linter: Use `cow_to_ascii_lowercase` instead `cow_to_lowercase` ([ref]) (Boshen)
- b8d9a51 span: Deal only in owned `Atom`s ([ref]) (overlookmotel)

## [0.47.0] - 2025-01-18

- 7066d1c ast, span, syntax, regular_expression: [**BREAKING**] Remove `ContentHash` ([ref]) (overlookmotel)

### Features

- c479a58 napi/parser: Expose dynamic import expressions ([ref]) (Boshen)

## [0.46.0] - 2025-01-14

- 7eb6ccd ast: [**BREAKING**] Remove unused and not useful `ContentHash` ([ref]) (Boshen)

### Features


## [0.45.0] - 2025-01-11

### Features

- 41ddf60 minfier: Add `CompressOptions::target` ([ref]) (Boshen)
- ec88c68 minifier: Compress `a || (a = b)` to `a ||= b` ([ref]) (sapphi-red)
- e6fe84d minifier: Compress `a = a + b` to `a += b` ([ref]) (sapphi-red)
- 7f19211 minifier: Minimize unary expression statements ([ref]) (camc314)
- 2331ea8 minifier: `typeof foo === 'number'` => `typeof foo == 'number'` ([ref]) (Boshen)

### Bug Fixes

- c0a3dda minifier: `instanceof` has error throwing side effect ([ref]) (Boshen)

## [0.44.0] - 2024-12-25

### Features

- be4feb4 syntax: Add `SymbolId::new` method ([ref]) (overlookmotel)

## [0.43.0] - 2024-12-21

### Refactor

- e7476a1 semantic: Remove `serialize` ([ref]) (Boshen)

## [0.42.0] - 2024-12-18

- 84b75a0 semantic: [**BREAKING**] Remove `ScopeFlags::Modifiers` ([ref]) (overlookmotel)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)
- 8cf9766 semantic, syntax, wasm: Remove `#![expect(non_snake_case)]` ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.41.0] - 2024-12-13

### Refactor

- 0f367e5 semantic: Improve the logic of resolving references to be cleaner ([ref]) (Dunqing)

## [0.40.0] - 2024-12-10

### Features

- 00fea92 napi/parser: Expose span positions of `import.meta` ([ref]) (Boshen)
- b8dc333 syntax: Add `ExportEntry::is_type` ([ref]) (Boshen)

### Refactor

- c6a19aa linter: Remove unused `serde` features ([ref]) (Boshen)

## [0.39.0] - 2024-12-04

- c2ced15 parser,linter: [**BREAKING**] Use a different `ModuleRecord` for linter ([ref]) (Boshen)

- 8a788b8 parser: [**BREAKING**] Build `ModuleRecord` directly in parser ([ref]) (Boshen)

### Features

- 7c62a33 napi/parser: Return esm info ([ref]) (Boshen)
- 33e5a49 syntax: Add statement span to `ImportEntry` and `ExportEntry` ([ref]) (Boshen)

### Performance

- 4a98230 syntax: Use `FxDashMap` for exported bindings ([ref]) (overlookmotel)

### Refactor

- 169b8bf linter, syntax: Introduce type alias `FxDashMap` ([ref]) (overlookmotel)
- f0e7acc syntax: Change `ModuleRecord::not_esm` to `has_module_syntax` ([ref]) (Boshen)
- 18519de syntax: Remove `ModuleRecord::export_default` ([ref]) (Boshen)
- d476660 syntax: Remove `ModuleRecord::exported_bindings_duplicated` because it is a syntax error ([ref]) (Boshen)
- 17663f5 syntax: Remove `ModuleRecord::export_default_duplicated` because it is a syntax error ([ref]) (Boshen)
- 79014ff syntax: Clean up `ModuleRecord` ([ref]) (Boshen)

## [0.38.0] - 2024-11-26

- 27b2268 semantic: [**BREAKING**] Remove `SymbolFlags::Export` ([ref]) (Dunqing)

- 6f0fe38 semantic: [**BREAKING**] Correct all `ReferenceFlags::Write` according to the spec ([ref]) (Dunqing)

### Bug Fixes


### Refactor

- d7d0735 semantic: Remove `SymbolFlags::TypeLiteral` ([ref]) (Dunqing)

## [0.37.0] - 2024-11-21

### Features

- 2534cde syntax: Add `AssignmentOperator::to_logical_operator` and `to_binary_operator` methods ([ref]) (overlookmotel)

### Performance

- c335f92 syntax: Reorder operator enum variants ([ref]) (overlookmotel)

### Documentation

- 9b9d020 semantic: Document the meaning of `ReferenceFlags::Read` and `Write` ([ref]) (Boshen)
- b3d5802 syntax: More comments for `ReferenceFlags` ([ref]) (overlookmotel)

### Styling

- b5a2027 syntax: Improve formatting ([ref]) (overlookmotel)

## [0.36.0] - 2024-11-09

### Features

- dc0215c ast_tools: Add #[estree(append_to)], remove some custom serialization code ([ref]) (ottomated)

## [0.35.0] - 2024-11-04

### Features

- 169fa22 ast_tools: Default enums to rename_all = "camelCase" ([ref]) (ottomated)

## [0.34.0] - 2024-10-26

### Features

- 1145341 ast_tools: Output typescript to a separate package ([ref]) (ottomated)

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

### Refactor

- 85e69a1 ast_tools: Add line breaks to generated code for `ESTree` derive ([ref]) (overlookmotel)
- ad8e293 ast_tools: Shorten generated code for `impl Serialize` ([ref]) (overlookmotel)
- 9ba2b0e ast_tools: Move `#[allow]` attrs to top of generated files ([ref]) (overlookmotel)

## [0.32.0] - 2024-10-19

### Features

- e310e52 parser: Generate `Serialize` impls in ast_tools ([ref]) (ottomated)

### Bug Fixes

- 2ce3e5f identifier: Add `ZWSP` to `is_irregular_whitespace` ([ref]) (Boshen)
- 1d3d256 transformer: Correctly trim JSX ([ref]) (magic-akari)

### Documentation

- 335b7f2 syntax: Enable lint warnings on missing docs, and add a lot of documentation ([ref]) (DonIsaac)

### Refactor

- 856cab5 ecmascript: Move ToInt32 from `oxc_syntax` to `oxc_ecmascript` ([ref]) (Boshen)

## [0.31.0] - 2024-10-08

### Refactor

- 03bc041 syntax: Remove some unsafe code creating IDs ([ref]) (overlookmotel)

## [0.30.3] - 2024-09-27

### Bug Fixes

- 933a743 semantic: Add interfaces and functions to `SymbolFlags::ClassExcludes`  ([ref]) (DonIsaac)

## [0.30.2] - 2024-09-27

### Bug Fixes

- e0a8959 minifier: Compute `void number` as `undefined` ([ref]) (Boshen)

## [0.30.0] - 2024-09-23

- c96b712 syntax: [**BREAKING**] Remove `SymbolFlags::ArrowFunction` ([ref]) (overlookmotel)

### Documentation

- 1ccf290 semantic: Document `AstNode` and `AstNodes` ([ref]) (DonIsaac)
- e04841c syntax: Add ModuleRecord documentation ([ref]) (DonIsaac)

### Refactor


## [0.29.0] - 2024-09-13

### Bug Fixes

- 042afa9 syntax: Correctly check for valid `RedeclarationId`s ([ref]) (overlookmotel)

### Refactor

- cc0408b semantic: S/AstNodeId/NodeId ([ref]) (Boshen)

## [0.27.0] - 2024-09-06

### Features

- 90facd3 ast: Add `ContentHash` trait; remove noop `Hash` implementation from `Span` ([ref]) (rzvxa)
- 23285f4 ast: Add `ContentEq` trait. ([ref]) (rzvxa)

### Performance

- bfabd8f syntax: Further optimize `is_identifier_name` ([ref]) (overlookmotel)
- aeda84f syntax: Optimize `is_identifier_name` ([ref]) (overlookmotel)

### Refactor

- ccc8a27 ast, ast_tools: Use full method path for generated derives trait calls. ([ref]) (rzvxa)
- e4ed41d semantic: Change the reference flag to `ReferenceFlags::Type` if it is used within a `TSTypeQuery` ([ref]) (Dunqing)
- b47aca0 syntax: Use `generate_derive` for `CloneIn` in types outside of `oxc_ast` crate. ([ref]) (rzvxa)

## [0.25.0] - 2024-08-23

- d262a58 syntax: [**BREAKING**] Rename `ReferenceFlag` to `ReferenceFlags` ([ref]) (overlookmotel)

### Refactor


## [0.24.3] - 2024-08-18

### Features

- 48821c0 semantic,syntax: Add SymbolFlags::ArrowFunction ([ref]) (DonIsaac)

### Documentation

- 0a01a47 semantic: Improve documentation ([ref]) (DonIsaac)

### Refactor

- 48a1c32 syntax: Inline trivial bitflags methods ([ref]) (overlookmotel)

## [0.24.0] - 2024-08-08

### Features

- 82e2f6b ast_codegen: Process AST-related `syntax` types. ([ref]) (rzvxa)
- 6a36616 syntax: Derive `CloneIn` for the AST-related items. ([ref]) (rzvxa)

### Bug Fixes

- 9f8f299 syntax: Prevent creating invalid u32 IDs ([ref]) (overlookmotel)

### Refactor

- e24fb5b syntax: Add explicit enum discriminants to AST related types. ([ref]) (rzvxa)
- 3f3cb62 syntax, span: Reduce #[cfg_attr] boilerplate in type defs ([ref]) (overlookmotel)

## [0.23.1] - 2024-08-06

### Bug Fixes

- 9f8f299 syntax: Prevent creating invalid u32 IDs ([ref]) (overlookmotel)

## [0.23.0] - 2024-08-01

### Features

- a558492 codegen: Implement `BinaryExpressionVisitor` ([ref]) (Boshen)
- 35654e6 codegen: Align operator precedence with esbuild ([ref]) (Boshen)
- b952942 linter: Add eslint/no-unused-vars (⭐ attempt 3.2) ([ref]) (DonIsaac)

## [0.22.1] - 2024-07-27

### Bug Fixes

- 1667491 syntax: Correct `is_reserved_keyword_or_global_object`'s incorrect function calling. ([ref]) (Ethan Goh)
- 82ba2a0 syntax: Fix unsound use of `NonZeroU32` ([ref]) (overlookmotel)

### Performance

- 24beaeb semantic: Give `AstNodeId` a niche ([ref]) (overlookmotel)
- 6a9f4db semantic: Reduce storage size for symbol redeclarations ([ref]) (overlookmotel)

### Refactor

- c99b3eb syntax: Give `ScopeId` a niche ([ref]) (overlookmotel)
- 96fc94f syntax: Use `NonMaxU32` for IDs ([ref]) (overlookmotel)

## [0.22.0] - 2024-07-23

### Bug Fixes

- f8565ae transformer/typescript: Unexpectedly removed class binding from ExportNamedDeclaration ([ref]) (Dunqing)

## [0.21.0] - 2024-07-18

### Features

- 92ee774 semantic: Add `ScopeFlags::CatchClause` for use in CatchClause ([ref]) (Dunqing)

### Bug Fixes

- 95e15b6 semantic: Incorrect resolve references for `ExportSpecifier` ([ref]) (Dunqing)
- 1108f2a semantic: Resolve references to the incorrect symbol ([ref]) (Dunqing)

### Performance

- 8fad7db semantic: Reduce `AstNodeId` to `u32` ([ref]) (overlookmotel)

### Refactor

- fc0b17d syntax: Turn the `AstNodeId::dummy` into a constant field. ([ref]) (rzvxa)

## [0.16.3] - 2024-07-02

### Bug Fixes

- d995f94 semantic: Resolve reference incorrectly when a parameter references a parameter that hasn't been defined yet ([ref]) (Dunqing)

## [0.16.2] - 2024-06-30

### Performance

- 0c81fbe syntax: Use `NonZeroU32` for `SymbolId` and `ReferenceId` ([ref]) (Boshen)

## [0.16.0] - 2024-06-26

### Bug Fixes

- 99a40ce semantic: `export default foo` should have `ExportLocalName::Default(NameSpan)` entry ([ref]) (Boshen)

## [0.13.4] - 2024-06-07

### Bug Fixes

- c00598b transformer: JSX set `reference_id` on refs to imports ([ref]) (overlookmotel)

## [0.13.1] - 2024-05-22

### Features

- e2dd8ac syntax: Export `is_reserved_keyword` and `is_global_object` method ([ref]) (Boshen)

### Bug Fixes

- b4fa27a transformer: Do no add __self when the jsx is inside constructor ([ref]) (Dunqing)

## [0.13.0] - 2024-05-14

### Features

- f1ccbd4 syntax: Add `ToInt32` trait for f64 ([ref]) (Boshen)
- 870d11f syntax: Add `ToJsString` trait for f64 ([ref]) (Boshen)
- 46c02ae traverse: Add scope flags to `TraverseCtx` ([ref]) (overlookmotel)

### Bug Fixes

- 4e20b04 traverse: Create scope for function nested in class method ([ref]) (overlookmotel)

### Refactor

- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)
- ae65613 syntax: Use `FxHashMap` for `ModuleRecord::request_modules` ([ref]) (Boshen)

## [0.12.5] - 2024-04-22

### Features

- e6d11c6 syntax: Module graph visitor. ([ref]) (Ali Rezvani)

### Bug Fixes

- 1f7033e semantic: Correctly resolve identifiers inside parameter initializers ([ref]) (Boshen)

### Refactor

- 1249c6c ast: Implement same traits on all fieldless enums ([ref]) (overlookmotel)

## [0.12.2] - 2024-04-08

### Bug Fixes

- 1ea24ea semantic: Symbols inside functions and classes incorrectly flagged as exported ([ref]) (Don Isaac)

## [0.12.1] - 2024-04-03

### Features

- 7710d8c transformer: Add compiler assumptions ([ref]) (Boshen)

## [0.11.0] - 2024-03-30

### Features

- 712b3d2 semantic: Distinguish type imports in ModuleRecord ([ref]) (Dunqing)

### Bug Fixes

- df62828 linter/import: Ignore export declaration in no-duplicates ([ref]) (Dunqing)

### Refactor

- 1b5e544 semantic: Distinguish whether requested_modules is type imports/exports ([ref]) (Dunqing)

## [0.10.0] - 2024-03-14

### Features

- 366a879 linter: Resolve ESM star exports ([ref]) (Boshen)- 697b6b7 Merge features `serde` and `wasm` to `serialize` ([ref]) (Boshen)

### Refactor

- cba1e2f ast: Import `Tsify` to shorten code ([ref]) (overlookmotel)
- 6b5723c ast: Shorten manual TS defs ([ref]) (overlookmotel)- 89e8d15 Derive `SerAttrs` on all AST types ([ref]) (overlookmotel)- 3c1e0db Reduce `cfg_attr` boilerplate with `SerAttrs` derive ([ref]) (overlookmotel)- d76ee6b "wasm" feature enable "serde" feature ([ref]) (overlookmotel)- 0646bf3 Rename `CompactString` to `CompactStr` ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

### Features

- d41dcc3 linter: Remove all commonjs logic for import plugin ([ref]) (Boshen)

## [0.8.0] - 2024-02-26

### Features

- 6b3b260 Codegen: Improve codegen ([ref]) (Andrew McClenaghan)
- f64c7e0 linter: Handle cjs `module.exports.foo = bar` and `exports.foo = bar` ([ref]) (Boshen)
- 950298d semantic: Add static property, ElementKind::Getter, ElementKind::Setter in ClassTable ([ref]) (Dunqing)
- 3e1794d syntax: Implement `Debug` for `ModuleRecord` ([ref]) (Boshen)

### Bug Fixes

- fba66dc linter: Improve import/no-named-as-default ([ref]) (Boshen)

### Refactor

- 67d7a46 linter: Get arrow expression by scope_id in no_render_return_value ([ref]) (Dunqing)

## [0.7.0] - 2024-02-09

### Bug Fixes

- 540b2a0 semantic: Remove unnecessary SymbolFlags::Import ([ref]) (Dunqing)

## [0.6.0] - 2024-02-03

### Features

- f673e41 ast: Remove serde skip for symbol_id and reference_id ([ref]) (Dunqing)
- cd5026c ast: TypeScript definition for wasm target ([ref]) (Nicholas Roberts)
- ead4e8d transformer/typescript: Remove import if only have type reference ([ref]) (Dunqing)

### Bug Fixes

- 29dc5e6 codegen: Add parenthesis in binary expression by precedence ([ref]) (Wenzhe Wang)

### Refactor

- bc7ea0b parser: Make `is_identifier` methods consistent (overlookmotel)
- 0dc1804 syntax: Don't re-export `unicode_id_start` (overlookmotel)
- 27aaff2 syntax: ASCII tables static not const ([ref]) (overlookmotel)
- 4f59c4f syntax: Reformat identifier byte tables ([ref]) (overlookmotel)

## [0.5.0] - 2024-01-12

### Features

- 90524c8 linter: Add eslint-plugin-import(export) rule ([ref]) (Wenzhe Wang)
- f1b433b playground: Visualize symbol ([ref]) (Dunqing)
- 3b4fe0e semantic: Allow reserved keyword defined in ts module block ([ref]) (Dunqing)
- b9bdf36 semantic: Improve check super implementation, reduce access nodes ([ref]) (Dunqing)
- ca04312 semantic: Add ClassTable ([ref]) (Dunqing)

### Refactor

- 6c5b22f semantic: Improve ClassTable implmention and merge properties and methods to elements ([ref]) (Dunqing)

## [0.4.0] - 2023-12-08

### Features

- da87b9b prettier: Binaryish expressions with parens ([ref]) (Boshen)
- 1bd1c5b prettier: Check parens for `(let)[a] = 1` ([ref]) (Boshen)
- f19032e prettier: Support quoteProps option in PropertyKey ([ref]) (Dunqing)

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- 55b2f03 minifier: Partially re-enable minifier ([ref]) (Boshen)
- 1661385 semantic: Check non-simple lhs expression of assignment expression ([ref]) (Boshen)
- 5863f8f transformer: Logical assignment operators ([ref]) (Boshen)
- 1051f15 transformer/jsx: Escape xhtml in jsx attributes ([ref]) (Boshen)
- 1b3b100 transformer_conformance: Read plugins options from babel `options.json` ([ref]) (Boshen)

## [0.2.0] - 2023-09-14

### Features

- e7c2313 ast: Add `SymbolId` and `ReferenceId` ([ref]) (Yunfei He)
- e090b56 minifier: Initialize conditions folding ([ref]) (阿良仔)
- 75d928a syntax: Add loaded_modules to ModuleRecord (Boshen)

### Performance

- 6628fc8 linter: Reduce mallocs ([ref]) (Don Isaac)

### Refactor
- 12798e0 Improve code coverage a little bit (Boshen)- fdf288c Improve code coverage in various places ([ref]) (Boshen)

