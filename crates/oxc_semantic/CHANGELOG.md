# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🚀 Features

- 1611b4f semantic: Add `is_inside_comment` method ([ref]) (camc314)
- ae2003c semantic: Add `symbol_id` to ts function type binding idents ([ref]) (camc314)
- bec7a7d semantic: Add scope to `TSConstructorType` ([ref]) (camc314)
- f45d2f0 semantic: Add scope to `TSCallSignatureDeclaration` ([ref]) (camc314)

### 🐛 Bug Fixes

- 7e888d2 cfg: Append switch case condition to correct block ([ref]) (camc314)
- aec04f2 semantic/cfg: Update example docs + code ([ref]) (camc314)
- cdf2d07 semantic: Add condition basic blocks to CFG for logical expressions ([ref]) (camc314)
- be94bfd semantic: Add scope tracking for `with` statements ([ref]) (Boshen)

### 🚜 Refactor

- 109f452 semantic: Eliminate manual current_node_ix manipulation in try statements ([ref]) (camc314)


## [0.95.0] - 2025-10-15

### 🐛 Bug Fixes

- baab7eb semantic: Fix quote handling in jsdoc parser([ref]) ([ref]) (Li Wei)


## [0.94.0] - 2025-10-06

### 🚀 Features

- 3656908 rust: Oxc-index-vec v4.0 ([ref]) (Boshen)

### 🐛 Bug Fixes

- 81a28d4 parser: Forbid abstract class members with implementation in parser instead of semantic ([ref]) (Ulrich Stark)


## [0.93.0] - 2025-09-28

### 🚀 Features

- 5e05d1b semantic: Put jsdoc behind linter feature, remove runtime flag ([ref]) (Boshen)
- 71af1aa semantic: Add "linter" feature ([ref]) (Boshen)

### 🐛 Bug Fixes

- f2fd7da semantic: Don't report abstract method with implementation twice ([ref]) (Ulrich Stark)

### 🚜 Refactor

- 3542572 semantic: Do not use `Astnodes::get_node` for `check_unresolved_exports` ([ref]) (Boshen)
- ad0e5df semantic: Split node.rs into node/mod.rs and node/nodes.rs ([ref]) (Boshen)
- 497236e semantic: Move AstNode::cfg_id to struct of arrays in AstNodes ([ref]) (Boshen)
- 5ba765c semantic: Move AstNode::flags to struct of arrays in AstNodes ([ref]) (Boshen)



## [0.91.0] - 2025-09-22

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- f067159 parser: Forbid readonly in parser instead of semantic ([ref]) (Ulrich Stark)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- f067159 parser: Forbid readonly in parser instead of semantic ([ref]) (Ulrich Stark)




## [0.88.0] - 2025-09-15

### 🐛 Bug Fixes

- 9fa551a semantic: Handle edge cases checking `super` ([ref]) (overlookmotel)
- 198243b semantic: Dont parse `@` as jsdoc tags inside quotes ([ref]) (Gwenn Le Bihan)

### 📚 Documentation

- 5dc82ff semantic: Make doc tests for `AstNode::contains_any` etc runnable ([ref]) (overlookmotel)

### ⚡ Performance

- 08c05df semantic: Make CFG construction a compile-time feature ([ref]) (Boshen)


## [0.87.0] - 2025-09-08

### 🚀 Features

- f00adbe semantic: Add ability to lookup if AST contains any node kinds ([ref]) (camchenry)

### 🐛 Bug Fixes

- d6b2e57 semantic: Correct comment on `AstTypesBitset` ([ref]) (overlookmotel)
- dc9645f semantic: Allow super in object literal method inside a class ([ref]) (Boshen)

### ⚡ Performance

- 5648b31 semantic: Speed up `Scoping::clone_in_with_semantic_ids_with_another_arena` ([ref]) (overlookmotel)




## [0.84.0] - 2025-08-30

### 🐛 Bug Fixes

- fd3233c semantic: Flag `super` in function inside `ObjectExpression` ([ref]) (overlookmotel)

### 🚜 Refactor

- 84a584c semantic: Clarify logic when checking `super` ([ref]) (overlookmotel)


## [0.83.0] - 2025-08-29

### 🚀 Features

- 9a828de semantic: Derive `Default` for `Semantic` ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 8a43068 semantic: Allow `super` in object method in js but not in ts ([ref]) (Boshen)

### 🚜 Refactor

- d787517 semantic: Store comments as a slice instead of `&Vec` ([ref]) (overlookmotel)


## [0.82.3] - 2025-08-20

### 🚜 Refactor

- cc067c2 semantic: Implement `Send` and `Sync` for `ScopingCell` ([ref]) (overlookmotel)




## [0.82.0] - 2025-08-12

### 🐛 Bug Fixes

- 724837e semantic: Label redeclaration check for crossing boundary on arrow function ([ref]) ([ref]) (Li Wei)

### 🚜 Refactor

- c072e01 all: Add missing lifetimes in function return types ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 2cc1001 ast: [**BREAKING**] Remove `ExportDefaultDeclaration` `exported` field ([ref]) (overlookmotel)
- 50b91ac ast: [**BREAKING**] Remove `IdentifierReference` from `qualifier` field of `TSImportType` ([ref]) (camc314)

### 🚜 Refactor

- 69fd08d semantic: Improve unused label tracking and add debug assertions ([ref]) (camc314)

### ⚡ Performance

- 09ae2a9 linter: Eliminate unnecessary Iterator::collect() allocations ([ref]) (Copilot)


## [0.80.0] - 2025-08-03

### 💥 BREAKING CHANGES

- 3175aa3 semantic: [**BREAKING**] `Scoping::get_resolved_reference_ids` return slice ([ref]) (overlookmotel)

### 🚜 Refactor

- 6a1c7c6 semantic: `ArrowFunctionExpression` leave scope before leaving node ([ref]) (overlookmotel)
- 090cf88 semantic: Fix typo in comment ([ref]) (overlookmotel)
- 79cc41f semantic: Move LabeledStatement enter node handling to visit methods ([ref]) (camc314)
- bbc446f semantic: Move LabeledStatement exit node handling to visit methods ([ref]) (camc314)
- e741634 semantic: Move comments ([ref]) (overlookmotel)
- 109fc3c semantic: Move Function and ArrowFunctionExpression handling to visit methods ([ref]) (camc314)
- 8369bbd semantic: Move AstKind::Class handling from leave_kind to visit_class ([ref]) (camc314)

### 📚 Documentation

- 514322c rust: Add minimal documentation to example files in crates directory ([ref]) (Copilot)
- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)

### ⚡ Performance

- 2ccf725 semantic: Remove function stack ([ref]) (overlookmotel)
- 6564215 semantic: Remove check for `Program` when iterating ancestors ([ref]) (overlookmotel)

### 🎨 Styling

- da3a881 semantic: Remove extraneous line breaks ([ref]) (overlookmotel)
- 65847c0 semantic: Reorder imports ([ref]) (overlookmotel)

### 🧪 Testing

- 2aa65b9 semantic: Remove unnecessary clone ([ref]) (overlookmotel)


## [0.79.1] - 2025-07-31

### 🚜 Refactor

- f12e3a0 semantic: Remove unnecessary lifetime extension ([ref]) (overlookmotel)


## [0.79.0] - 2025-07-30

### 💥 BREAKING CHANGES

- 5a7e72a semantic: [**BREAKING**] `AstNodes::program` return `&Program` not `Option<&Program>` ([ref]) (overlookmotel)

### 🚜 Refactor

- a696227 linter: Remove AstKind for SimpleAssignmentTarget ([ref]) (Tyler Earls)
- 8912134 semantic: Remove `AstNodes` `program` field ([ref]) (overlookmotel)
- 89d747a semantic: Correct comment ([ref]) (overlookmotel)


## [0.78.0] - 2025-07-24

### 🚜 Refactor

- 2874ec4 semantic: Remove redundant default implementation for `Binder::binder` ([ref]) (Dunqing)



## [0.77.2] - 2025-07-17

### 🚜 Refactor

- 3c6b88b semantic: Refactor `check_binding_identifier` ([ref]) (overlookmotel)

### ⚡ Performance

- b60d63b semantic: Reduce match arms in `check_binding_identifier` ([ref]) (overlookmotel)


## [0.77.1] - 2025-07-16

### 🚀 Features

- fb8289c minifier: Remove unused variable declaration ([ref]) (Boshen)
- c995fe2 semantic: Build semantic for `.d.ts` files ([ref]) (camc314)

### 🐛 Bug Fixes

- 089f7b1 semantic: Allow `arguments`/`eval` as name of `TSTypeAliasDeclaration`, `TSInterfaceDeclaration` ([ref]) (camc314)
- 1bfd44f semantic: Allow `arguments`/`eval` as spread argument name inside `TSMethodSignature`, `TSFunctionType` ([ref]) (camc314)
- a740f3f semantic: Allow `arguments`/`eval` as argument name inside `TSMethodSignature` ([ref]) (camc314)
- cd98426 semantic: Handle var hoisting in catch block with same catch parameter name ([ref]) (Dunqing)
- e82f758 semantic: Allow `arguments`/`eval` as argument name inside `TSFunctionType` ([ref]) (camc314)
- 2a1e805 semantic: Allow assigning to `eval` and `arguments` in ambient context ([ref]) (camc314)

### 🚜 Refactor

- ee761de ast: Remove `AstKind` for `AssignmentTarget` ([ref]) (Tyler Earls)
- c025868 ast: Remove `AstKind` for `TSFunctionType` ([ref]) (camc314)

### ⚡ Performance

- 6f58abc semantic: Inline `SemanticBuilder::pop_ast_node` ([ref]) (Boshen)


## [0.77.0] - 2025-07-12

### 🐛 Bug Fixes

- e095e99 semantic: Panics when function is the part of `IfStatement` ([ref]) (Dunqing)

### 🚜 Refactor

- 8a7c9e8 semantic: Streamline handling of no side effects for function ([ref]) (Dunqing)
- c868ee3 semantic: Rename `AstNodeIdAncestorsIter` and add comments ([ref]) (overlookmotel)
- 8814c53 ast: Remove `AstKind` for `PropertyKey` ([ref]) (camchenry)
- 228cff5 semantic,linter: Assert that Program is always the first node ([ref]) (Ulrich Stark)

### ⚡ Performance

- c7889c3 semantic,linter: Simplify implementation and uses of ancestors iterators ([ref]) (Ulrich Stark)
- 6cfcb7e semantic: Dereference `parent_id`s to slice only once ([ref]) (overlookmotel)


## [0.76.0] - 2025-07-08

### 🚜 Refactor

- e8e2a25 ast: Remove `AstKind` for `AssignmentTargetPattern` ([ref]) (camchenry)
- 54cf5cb semantic: Remove Option from parent_* methods ([ref]) (Ulrich Stark)

### ⚡ Performance

- 2bf1d7e semantic: Implement `FusedIterator` for `AstNodeParentIter` ([ref]) (overlookmotel)


## [0.75.1] - 2025-07-03

### 🚀 Features

- c9b6513 semantic/example: Add ability to print symbols and references in example ([ref]) (camchenry)

### 🐛 Bug Fixes

- 2e79d01 semantic: Panic when brackets are unmatched ([ref]) (camc314)
- 404cb14 semantic: Remove needless ts type param empty check ([ref]) (camc314)

### 🚜 Refactor

- 07e14a4 semantic: Remove redundant code handling reference flags ([ref]) (Dunqing)
- f1d4086 ast: Remove `AstKind` for `ModuleDeclaration` ([ref]) (camchenry)
- 754c05a ast: Remove `AstKind` for `TSTypeName` ([ref]) (camchenry)
- d6563f8 semantic: Derive `PartialEq`, `Eq` for `JSDocCommentPart` ([ref]) (camc314)
- f7a2ae4 ast: Add `AstKind` for `AssignmentTargetPropertyIdentifier`, `AssignmentTargetPropertyProperty` ([ref]) (camc314)
- 54582cb ast: Add `AstKind` for `BindingProperty` ([ref]) (camc314)
- 9f6784a ast: Add `AstKind` for `TSInterfaceBody` ([ref]) (camc314)
- 3f50cef ast: Add `AstKind` for `TSIndexSignature` ([ref]) (camc314)
- 03bce3f ast: Add `AstKind` for `TSConstructorType` ([ref]) (camc314)
- 0cef370 ast: Add `AstKind::TemplateElement` ([ref]) (camchenry)

### 📚 Documentation

- 9bf52f9 semantic: Add docs for `JSDocCommentPart` ([ref]) (camc314)
- 5845a24 semantic: Add docs for `JSDocTagTypePart` ([ref]) (camc314)
- 1a612ad semantic: Add docs for `JSDoctagTypeNamePart` ([ref]) (camc314)


## [0.75.0] - 2025-06-25

### 🚜 Refactor

- 87b8496 ast: Remove `AstKind` for `MemberExpression` and replace with `StaticMemberExpression` and `PrivateFieldExpression` ([ref]) (camchenry)
- 190e390 ast: Add `AstKind` for `ComputedMemberExpression` ([ref]) (camchenry)


## [0.74.0] - 2025-06-23

### 💥 BREAKING CHANGES

- e81be6e semantic: [**BREAKING**] Rename `symbol_is_used` to `symbol_is_unused` ([ref]) (Boshen)


## [0.73.2] - 2025-06-18

### 🚀 Features

- 4ad86ff sema/check: Check for reserved type names ([ref]) (Don Isaac)

### 🚜 Refactor

- eccac91 semantic: Rename function params ([ref]) (overlookmotel)


## [0.73.1] - 2025-06-17

### 🚀 Features

- 371473c ast, semantic: Implement `GetAddress` for `AstKind` and `AstNode` ([ref]) (overlookmotel)
- 6095438 ast: Add AstKind to TSRestType node ([ref]) (therewillbecode)
- b949ece ast: Add AstKind to TSTupleType node ([ref]) (therewillbecode)
- d74c4af ast: Add AstKind to `TSTypePredicate` node ([ref]) (therewillbecode)
- c25b153 ast: Add AstKind to ` TSCallSignatureDeclaration` node ([ref]) (therewillbecode)
- 866470a ast: Add AstKind to `TSIndexSignature` node ([ref]) (therewillbecode)

### 🚜 Refactor

- 5ca3d04 ast: Add `TSArrayType` as `AstKind` ([ref]) (camchenry)
- 4fbe4b1 ast: Remove AstKind from `TSModuleReference` node ([ref]) (therewillbecode)
- 219adcc ast: Don't generate AstKind for ArrayExpressionElement ([ref]) (Ulrich Stark)
- b0a1561 parser: Move empty ts type parameter checks to parser ([ref]) (Don Isaac)
- ff19684 semantic: Shorten Span construction ([ref]) (Ulrich Stark)


## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- 3b03fd3 parser: Produce correct syntax error for `interface I extends (typeof T)` ([ref]) (Boshen)

### 🚜 Refactor

- d41fb13 ast: Get jsx types out of AstKind exceptions ([ref]) (Ulrich Stark)

### ⚡ Performance

- b34c6f6 parser,semantic: Improve handling of diagnostics ([ref]) (Boshen)

### 🎨 Styling

- 24fd4bc ast: Import `Span` at top level ([ref]) (overlookmotel)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.0] - 2025-05-24

### Features

- 2398906 parser: Check mixed coalesce and new exponential with `preserveParens:false` ([ref]) (Boshen)

### Bug Fixes

- c4f8690 parser: Fix "Enum member must have initializer." false positive ([ref]) (Boshen)

## [0.71.0] - 2025-05-20

- 65a6419 mangler: [**BREAKING**] `Mangler::build_with_semantic` take mut ref to `Semantic` ([ref]) (overlookmotel)

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Performance


### Refactor

- bb8bde3 various: Update macros to use `expr` fragment specifier ([ref]) (overlookmotel)

## [0.70.0] - 2025-05-15

### Bug Fixes

- 126ae75 semantic: Distinguish class private elements ([ref]) (magic-akari)

## [0.69.0] - 2025-05-09

- 2b5d826 ast: [**BREAKING**] Fix field order for `TSTypeAssertion` ([ref]) (overlookmotel)

- 1f35910 ast: [**BREAKING**] Fix field order for `TSNamedTupleMember` ([ref]) (overlookmotel)

- 0139793 ast: [**BREAKING**] Re-order fields of `TaggedTemplateExpression` ([ref]) (overlookmotel)

- cc2ed21 ast: [**BREAKING**] Fix field order for `JSXElement` and `JSXFragment` ([ref]) (overlookmotel)

### Bug Fixes

- 773d0de semantic: Correctly handle nested brackets in jsdoc parsing ([ref]) (camc314)
- b215b6c semantic: Dont parse `@` as jsdoc tags inside `[`/`]` ([ref]) (camc314)
- 6e47699 semantic, syntax: TS value module cannot be referenced as type ([ref]) (Dunqing)

### Refactor

- faf0a95 syntax: Rename `NameSpaceModule` to `NamespaceModule` ([ref]) (Dunqing)

## [0.68.0] - 2025-05-03

### Bug Fixes

- d1d05d3 parser: Check comma in JSX expr lazily ([ref]) (Yuji Sugiura)

### Performance

- 3de1b31 semantic: Reuse `Atom` ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

- a2b7e9d semantic: [**BREAKING**] Do not need to return old name in `Scoping::set_symbol_name` ([ref]) (Dunqing)

### Features


### Performance

- 075d4b5 semantic: Optimize `Scoping::rename_symbol` method ([ref]) (Dunqing)

### Refactor

- f35efd3 traverse, semantic: Move `rename_symbol` from `TraverseScoping` to `Scoping` ([ref]) (Dunqing)

## [0.65.0] - 2025-04-21

- 99d82db ast: [**BREAKING**] Move `type_parameters` field to before `extends` in `TSInterfaceDeclaration` ([ref]) (overlookmotel)

- 7212803 ast: [**BREAKING**] Change `TSInterfaceDeclaration::extends` from `Option<Vec>` to `Vec` ([ref]) (overlookmotel)

- d6b7982 ast: [**BREAKING**] Improve pluralization of `TSClassImplements` ([ref]) (overlookmotel)

### Features

- 588da69 parser: A rest parameter cannot have an initializer ([ref]) (Boshen)

### Refactor


## [0.64.0] - 2025-04-17

- 771d50f ast: [**BREAKING**] Change `Class::implements` to `Vec<TSClassImplements>` ([ref]) (Boshen)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 1a37e3f semantic: Add `SymbolFlags::Ambient` for declaration with `declare` modifier ([ref]) (Dunqing)

### Bug Fixes

- dd2aef0 semantic: Incorrect `SymbolFlags` of `TSModuleDeclaration` ([ref]) (Dunqing)
- c37f048 semantic: Do not declare a `Symbol` for an `ModuleDeclaration` where the `id` is not a `BindingIdentifier` ([ref]) (Dunqing)

## [0.63.0] - 2025-04-08

### Bug Fixes

- f48f895 transfomer/using: Remove use of child ids ([ref]) (camc314)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

- cd1f035 semantic: [**BREAKING**] Store symbol information as the first entry in `symbol_declarations` when it is redeclared ([ref]) (Dunqing)

### Features

- f6d181f semantic: Add `symbol_id` for `declare class` binding ([ref]) (Dunqing)
- 9b92919 semantic: Check redeclaration of function declaration and class declaration ([ref]) (Dunqing)
- 84a3490 semantic: Add `symbol_id` for declare function binding ([ref]) (Dunqing)
- 370266c semantic: Check redeclaration of variable declaration and function declaration in the block scope ([ref]) (Dunqing)
- b804f7c semantic: Introduce `Redeclaraion` for `Scoping::symbol_declarations` ([ref]) (Dunqing)
- 528469e semantic/scoping: Add `declaration` and `flags` fields for Redeclaraion ([ref]) (Dunqing)

### Bug Fixes

- 765ef4c semantic: Function declaration is not allowed in `LabeledStatement` ([ref]) (Dunqing)
- be08766 semantic: False positive checking redeclaration of function in script code ([ref]) (Dunqing)
- bcd9a03 semantic: Use `FormalParameter::has_modifier` to detect parameter properties ([ref]) (Ulrich Stark 🦀)
- 6687f5b semantic: Define a variable in a function expression whose name is the same as the function name which is considered a redeclaration ([ref]) (Dunqing)

### Performance

- 84e167e semantic: Use `FxHashMap` to replace `IndexVec` for `symbol_redeclarations` ([ref]) (Dunqing)

### Documentation

- 5983760 semantic: Fix instructions for running semantic example ([ref]) (overlookmotel)

### Refactor

- dc3602c semantic: Align handling of declaring symbol for `class` with TypeScript ([ref]) (Dunqing)
- 5d829c2 semantic: Align handling of declaring symbol for function with TypeScript ([ref]) (Dunqing)
- 0fa58d7 semantic: Always use `SymbolFlags::Function` for function id ([ref]) (Dunqing)

## [0.61.2] - 2025-03-23

### Features

- b4f3d00 oxc_semantic: Make `Scoping` cloneable ([ref]) (IWANABETHATGUY)

## [0.61.0] - 2025-03-20

### Features

- 38ad787 data_structures: Add `assert_unchecked!` macro ([ref]) (overlookmotel)

### Bug Fixes

- 3d4c5f3 semantic: Correctly visit `IfStmt` `test` when building cfg ([ref]) (camc314)

### Performance

- f7d078c semantic: Use `reserve_exact` instead of `reserve` to save memory in pre-reserve ([ref]) (Dunqing)

## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


### Bug Fixes

- bc8bc08 semantic: Use correct scope flags for using declarations ([ref]) (camc314)

### Performance

- 3f808cb semantic: Speed up creating redeclarations ([ref]) (overlookmotel)

### Refactor

- 78d0713 semantic: Remove dead code ([ref]) (overlookmotel)

## [0.59.0] - 2025-03-18

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Bug Fixes


## [0.57.0] - 2025-03-11

- b0d979d semantic: [**BREAKING**] Make `Scoping::references` private ([ref]) (Boshen)

- 3c6f140 semantic: [**BREAKING**] Make `Scoping` methods consistent ([ref]) (Boshen)

- ef6e0cc semantic: [**BREAKING**] Combine `SymbolTable` and `ScopeTree` into `Scoping` ([ref]) (Boshen)

- 7331656 semantic: [**BREAKING**] Rename `SymbolTable` and `ScopeTree` methods ([ref]) (Boshen)

- 23738bf semantic: [**BREAKING**] Introduce `Scoping` ([ref]) (Boshen)

### Bug Fixes


### Refactor

- a43c341 semantic: Add `Scoping` to `Semantic` ([ref]) (Boshen)

## [0.56.5] - 2025-03-07

### Refactor

- 5103322 semantic: Move `IsGlobalReference` to its own file ([ref]) (Boshen)
- b7484b8 semantic: Remove `CompactStr` usage from `ClassTable` ([ref]) (Boshen)

## [0.56.3] - 2025-03-07

### Features

- 6b95d25 parser: Disallow `TSInstantiationExpression` in `SimpleAssignmentTarget` ([ref]) (Boshen)

## [0.56.0] - 2025-03-06

- 48a0394 ast: [**BREAKING**] Add `scope_id` to `TSFunctionType` ([ref]) (camc314)

### Features


### Bug Fixes

- bbb4f98 semantic: Insert binding into correct scope for TSInferType ([ref]) (camc314)

## [0.55.0] - 2025-03-05

### Features

- 803f061 minifier: Apply `__NO_SIDE_EFFECTS__` ([ref]) (Boshen)

## [0.54.0] - 2025-03-04

- 098f652 codegen: [**BREAKING**] Add `CommentAnnotation` to avoid parsing comments again ([ref]) (Boshen)

- a5cde10 visit_ast: [**BREAKING**] Add `oxc_visit_ast` crate ([ref]) (Boshen)

### Features


### Performance


## [0.53.0] - 2025-02-26

### Refactor

- 7427900 ast: Re-order `ExportDefaultDeclaration` fields ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

### Features

- dde05e3 mangler: Opt-out of direct eval ([ref]) (Boshen)

### Refactor

- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)
- 9c3549d traverse: Apply `clippy::redundant_pub_crate` ([ref]) (Boshen)

## [0.49.0] - 2025-02-10

### Refactor

- 85b8ea4 minifier: Extract `symbols().symbol_is_used(symbol_id)` ([ref]) (sapphi-red)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Features

- 256ae78 semantic: Report error for empty JSX attribute expression ([ref]) (Dunqing)

### Refactor

- 6aa2dde codegen: Accept SymbolTable instead of Mangler ([ref]) (Daniel Bulant)

## [0.48.1] - 2025-01-26

### Features

- 6589c3b mangler: Reuse variable names ([ref]) (翠 / green)

### Refactor

- c792068 semantic: Simplify `ScopeTree::iter_bindings` ([ref]) (Dunqing)

## [0.48.0] - 2025-01-24

### Bug Fixes

- d1c5dc4 semantic: Fix const assertions in `UnresolvedReferencesStack` ([ref]) (overlookmotel)

### Documentation

- 5029547 semantic: Fix and reformat doc comments ([ref]) (overlookmotel)

### Refactor

- a3dc4c3 crates: Clean up snapshot files ([ref]) (Boshen)
- e66da9f isolated_declarations, linter, minifier, prettier, semantic, transformer: Remove unnecessary `ref` / `ref mut` syntax ([ref]) (overlookmotel)
- b8d9a51 span: Deal only in owned `Atom`s ([ref]) (overlookmotel)
- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)

## [0.47.0] - 2025-01-18

- 4ce6329 semantic: [**BREAKING**] Ensure program outlives semantic ([ref]) (Valentinas Janeiko)

### Bug Fixes


### Performance

- 30a869e semantic: Use `oxc_allocator::HashMap` in `ScopeTree` ([ref]) (overlookmotel)

### Refactor

- b5ed58e span: All methods take owned `Span` ([ref]) (overlookmotel)

## [0.45.0] - 2025-01-11

### Features

- 55744fd semantic: Allow getting mutable reference to symbols table ([ref]) (Max Stoumen)

### Bug Fixes

- 79a8fc6 semantic: Report error for super property appearing in function body ([ref]) (Dunqing)
- 79af100 semantic: Reference flags not correctly resolved when after an export stmt ([ref]) (camc314)

### Refactor

- 0903501 semantic: Check super usage based on scope ([ref]) (Dunqing)

## [0.44.0] - 2024-12-25

### Features

- e632a7b transformer: Remove typescript symbols after transform ([ref]) (Boshen)

### Bug Fixes

- de82492 parser: Report syntax errors for missing constructor implementations ([ref]) (camc314)
- 708e9cf semantic: Report errors for missing class method impls ([ref]) (camc314)

## [0.43.0] - 2024-12-21

- ed75e42 semantic: [**BREAKING**] Make SymbolTable fields `pub(crate)` instead of `pub` ([ref]) (Boshen)

### Features

- 8547e02 ast: Implement `allocator_api2` for `Allocator` ([ref]) (Boshen)

### Performance

- 2736657 semantic: Allocate `UnresolvedReferences` in allocator ([ref]) (Boshen)
- 2e8872c semantic: Allocate child scope in allocator ([ref]) (Boshen)
- 414e828 semantic: Allocate symbol data in Allocator ([ref]) (Boshen)
- 7aebed0 semantic: Allocate `Bindings` in allocator ([ref]) (Boshen)

### Refactor

- f1adf9f semantic: `ScopeTree::rename_binding` remove old binding first ([ref]) (overlookmotel)
- 02f968d semantic: Change `Bindings` to a plain `FxHashMap` ([ref]) (Boshen)
- e7476a1 semantic: Remove `serialize` ([ref]) (Boshen)
- 1cf7b83 semantic: Simplify handling namespace stack ([ref]) (Dunqing)
- 48cb52b semantic: Remove resetting `current_reference_flags` in visit functions ([ref]) (Dunqing)
- 3250a47 semantic: Remove unused current_symbol_flags ([ref]) (Dunqing)
- efe96ec semantic: Use `Stack` for function stack node ids ([ref]) (Dunqing)

### Testing

- bcb33c0 semantic: Add a test for catch parameters reference ([ref]) (Dunqing)

## [0.42.0] - 2024-12-18

- c071494 semantic: [**BREAKING**] Remove `SymbolTable::rename` method ([ref]) (overlookmotel)

### Features

- b9322c6 semantic: Re-export all flags and ID types ([ref]) (overlookmotel)

### Bug Fixes

- 3659e6d cfg: Include export default code in CFG instructions ([ref]) (Jan Olaf Martin)
- 14c51ff semantic: Remove inherting `ScopeFlags::Modifier` from parent scope ([ref]) (Dunqing)
- 596aead semantic: Reset references flags when resolved ([ref]) (Dunqing)
- 4924073 semantic: `ScopeTree::rename_binding` preserve order of bindings ([ref]) (overlookmotel)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)
- 6551dfe semantic: Pass `&str` instead of `Cow` ([ref]) (overlookmotel)
- b8d2bd2 semantic: Move determining references flags for export specifier to `visit_export_named_declaration` ([ref]) (Dunqing)
- 98d7946 semantic: Import flags and ID types from `oxc_syntax` ([ref]) (overlookmotel)
- 1cf8f8f semantic: `SymbolTable::set_name` return old name ([ref]) (overlookmotel)
- 5d42df8 semantic: Use `Expression::is_super` ([ref]) (overlookmotel)
- 8cf9766 semantic, syntax, wasm: Remove `#![expect(non_snake_case)]` ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

### Testing

- 523d48c transformer: Move named test to exports folder ([ref]) (Dunqing)

## [0.41.0] - 2024-12-13

- 96a26d3 ast: [**BREAKING**] Rename `is_strict` methods to `has_use_strict_directive` ([ref]) (overlookmotel)

### Bug Fixes

- 9479e2b semantic: Missing references when `export {}` references a type-only binding and a normal ([ref]) (Yunfei He)
- 7a83230 semantic: Missing reference when `export default` references a type alias binding ([ref]) (Dunqing)
- 4a3bca8 semantic: Fix identifying strict mode arrow functions ([ref]) (overlookmotel)

### Refactor

- 0f367e5 semantic: Improve the logic of resolving references to be cleaner ([ref]) (Dunqing)
- 5710950 semantic: Move export-related reference flags logic to visit functions ([ref]) (Dunqing)

## [0.40.0] - 2024-12-10

- 72eab6c parser: [**BREAKING**] Stage 3 `import source` and `import defer` ([ref]) (Boshen)

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Features

- 78dff7d semantic: Add `SymbolTable::symbol_is_mutated` method ([ref]) (overlookmotel)

### Refactor


## [0.39.0] - 2024-12-04

- 0be5233 semantic: [**BREAKING**] Remove `ModuleRecord` from `Semantic` ([ref]) (Boshen)

- 8a788b8 parser: [**BREAKING**] Build `ModuleRecord` directly in parser ([ref]) (Boshen)

### Features

- d2767be semantic: Syntax error for `delete object?.#a` ([ref]) (Boshen)
- 206de91 semantic: Add `SymbolTable::add_resolved_reference` method ([ref]) (overlookmotel)

### Bug Fixes

- 1486849 semantic: Syntax error for undeclared private field access ([ref]) (Boshen)
- f3850eb semantic: Correctly resolve binding for return type of functions ([ref]) (overlookmotel)

### Refactor

- d21448b semantic, transformer: Simplify `FxIndexMap` type aliases ([ref]) (overlookmotel)

### Testing

- fed8327 semantic: Add a test for `UpdateExpression` ([ref]) (Dunqing)
- 4b0720a semantic: Re-organize snapshot-based tests ([ref]) (Dunqing)

## [0.38.0] - 2024-11-26

- 27b2268 semantic: [**BREAKING**] Remove `SymbolFlags::Export` ([ref]) (Dunqing)

- 6f0fe38 semantic: [**BREAKING**] Correct all `ReferenceFlags::Write` according to the spec ([ref]) (Dunqing)

### Bug Fixes


### Refactor


## [0.37.0] - 2024-11-21

### Features

- 3dcac1a linter: React/exhaustive-deps ([ref]) (camc314)
- 8cfea3c oxc_cfg: Add implicit return instruction ([ref]) (IWANABETHATGUY)

### Bug Fixes

- 7d75130 transformer/async-to-generator: `arguments` isn't correct after transformation ([ref]) (Dunqing)

### Refactor

- 84038ee semantic: Shorten code ([ref]) (overlookmotel)
- 9e85cc1 semantic: Remove duplicated code ([ref]) (overlookmotel)

### Testing

- 080a67b semantic: Semantic checker store conformance pass/fail info in a separate file ([ref]) (Boshen)

## [0.36.0] - 2024-11-09

- b11ed2c ast: [**BREAKING**] Remove useless `ObjectProperty::init` field ([ref]) (Boshen)

- 0e4adc1 ast: [**BREAKING**] Remove invalid expressions from `TSEnumMemberName` ([ref]) (Boshen)

- d1d1874 ast: [**BREAKING**] Change `comment.span` to real position that contain `//` and `/*` ([ref]) (Boshen)

- 843bce4 ast: [**BREAKING**] `IdentifierReference::reference_id` return `ReferenceId` ([ref]) (overlookmotel)

### Features


### Refactor

- c5485ae semantic: Add `ancestor_kinds` iterator function ([ref]) (camchenry)
- abf1602 semantic: Rename `iter_parents` to `ancestors` ([ref]) (camchenry)
- 42171eb semantic: Rename `ancestors` to `ancestor_ids` ([ref]) (camchenry)

## [0.35.0] - 2024-11-04

- 9a6a2f9 semantic: [**BREAKING**] Remove `SymbolTable::get_symbol_id_from_span` API ([ref]) (Boshen)

### Bug Fixes

- da199c7 ecmascript: Allow getting PropName for object methods ([ref]) (camchenry)

### Refactor


## [0.34.0] - 2024-10-26

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

- 1248557 ast: [**BREAKING**] Remove `AstKind::FinallyClause` ([ref]) (Boshen)

- 202c7f6 ast: [**BREAKING**] Remove `AstKind::ExpressionArrayElement` and `AstKind::ClassHeritage` ([ref]) (Boshen)

### Features

- 5928f04 semantic: Add `move_binding` API in ` ScopeTree` ([ref]) (Dunqing)
- e7e60da semantic: Add `change_parent_id` API in ScopeTree ([ref]) (Dunqing)
- 10484cd transformer: Class static block transform ([ref]) (overlookmotel)

### Bug Fixes


### Refactor


## [0.32.0] - 2024-10-19

- 5200960 oxc: [**BREAKING**] Remove passing `Trivias` around ([ref]) (Boshen)

- 2808973 ast: [**BREAKING**] Add `Program::comments` ([ref]) (Boshen)

### Features

- e310e52 parser: Generate `Serialize` impls in ast_tools ([ref]) (ottomated)

### Bug Fixes

- 834ee2a semantic: `TSConditionalType` scope enter/exit locations ([ref]) (DonIsaac)

### Refactor

- 073b02a ast: Type params field before params in TS function declaration types ([ref]) (overlookmotel)
- 435a89c oxc: Remove useless `allocator.alloc(program)` calls ([ref]) (Boshen)

## [0.31.0] - 2024-10-08

- 01b878e parser: [**BREAKING**] Use `BindingIdentifier` for `namespace` declaration names ([ref]) (DonIsaac)

- 95ca01c cfg: [**BREAKING**] Make BasicBlock::unreachable private ([ref]) (DonIsaac)

### Features

- 14275b1 cfg: Color-code edges in CFG dot diagrams ([ref]) (DonIsaac)
- 9e62396 syntax_operations: Add crate `oxc_ecmascript` ([ref]) (Boshen)

### Bug Fixes

- 6159560 parser: String `ImportSpecifier`s for type imports ([ref]) (DonIsaac)

### Refactor

- 40932f7 cfg: Use IndexVec for storing basic blocks ([ref]) (DonIsaac)
- bdd9e92 semantic: Rename vars from `ast_node_id` to `node_id` ([ref]) (overlookmotel)
- d110700 semantic: Dereference IDs as quickly as possible ([ref]) (overlookmotel)

### Testing

- d4f2ee9 transformer: Tidy up transform checker ([ref]) (overlookmotel)
- 0f5afd7 transformer: Transform checker output symbol name for mismatches ([ref]) (overlookmotel)

## [0.30.4] - 2024-09-28

### Refactor

- 2090fce semantic: Fix lint warning in nightly ([ref]) (overlookmotel)

## [0.30.3] - 2024-09-27

### Bug Fixes

- 933a743 semantic: Add interfaces and functions to `SymbolFlags::ClassExcludes`  ([ref]) (DonIsaac)

## [0.30.2] - 2024-09-27

### Features

- f866781 semantic: Check for type annotations on left side of `for..in` and `for..of` iterators ([ref]) (DonIsaac)
- 8b2e9aa semantic: Check for JSDoc types in TS type annotations ([ref]) (DonIsaac)

### Bug Fixes

- b1af73d semantic: Do not create a `global` symbol for `declare global {}` ([ref]) (DonIsaac)
- c8682e9 semantic,codegen,transformer: Handle definite `!` operator in variable declarator ([ref]) (Boshen)

### Documentation

- efabfc8 semantic: Improve doc comments on `Reference` methods ([ref]) (overlookmotel)

### Testing

- 93575cd semantic: Add comprehensive regression test suite ([ref]) (DonIsaac)

## [0.30.1] - 2024-09-24

### Performance

- 2b17003 linter, prettier, diagnostics: Use `FxHashMap` instead of `std::collections::HashMap` ([ref]) (camchenry)

### Documentation

- 1abfe8f semantic: Document `SymbolTable` ([ref]) (DonIsaac)
- f5eee72 semantic: Correct docs for `Reference` ([ref]) (overlookmotel)

## [0.30.0] - 2024-09-23

- c96b712 syntax: [**BREAKING**] Remove `SymbolFlags::ArrowFunction` ([ref]) (overlookmotel)

### Features

- a111bb6 oxc_wasm: Add `verbse` option to `debug_dot`  ([ref]) (IWANABETHATGUY)
- 74d8714 semantic: Add help message for invalid `let x?: number` ([ref]) (DonIsaac)
- 3230ae5 semantic: Add `SemanticBuilder::with_excess_capacity` ([ref]) (overlookmotel)
- a07f03a transformer: Sync `Program::source_type` after transform ([ref]) (Boshen)

### Bug Fixes

- f1551d6 semantic: `?` on variable declaration type annotations is a syntax error ([ref]) (DonIsaac)
- a23879c semantic: Analyze `ReferenceFlags` incorrectly when there are nested `AssignmentTarget` ([ref]) (Dunqing)

### Performance

- c3e0fb6 semantic: Simplify resetting ReferenceFlags in `AssignmentExpression` ([ref]) (Dunqing)

### Documentation

- 1ccf290 semantic: Document `AstNode` and `AstNodes` ([ref]) (DonIsaac)

### Refactor

- 6dd6f7c ast: Change `Comment` struct ([ref]) (Boshen)
- d910304 semantic: Rename lifetime on `impl IntoIterator for &AstNodes` ([ref]) (overlookmotel)
- f360e2c semantic: Remove redundunt is_leading check for JSDoc ([ref]) (leaysgur)
- 9115dd9 semantic: Use `Comment::attached_to` for jsdoc attachment ([ref]) (Boshen)
- db4f16a semantic: Call `with_trivias` before `build_with_jsdoc` ([ref]) (Boshen)
- 3d13c6d semantic: Impl `IntoIterator` for `&AstNodes` ([ref]) (DonIsaac)
- 47d9ad8 semantic: Remove unused vars warning in release mode ([ref]) (overlookmotel)

## [0.29.0] - 2024-09-13

### Features

- 805fbac oxc_cfg: Better control flow graph dot dot repr ([ref]) (IWANABETHATGUY)
- f3baa49 semantic: Add `SemanticBuilder::with_stats` ([ref]) (overlookmotel)
- 7fa0cb3 semantic: Expose `Stats` ([ref]) (overlookmotel)

### Refactor

- 4bdc202 rust: Remove some #[expect(unused)] ([ref]) (Boshen)
- a35fb14 semantic: `Stats::assert_accurate` take `self` ([ref]) (overlookmotel)
- 4b896f1 semantic: Make `Stats` `Copy` ([ref]) (overlookmotel)
- b4b460f semantic: `Stats` store counts as `u32` ([ref]) (overlookmotel)
- 667170c semantic: Rename `Counts` to `Stats` ([ref]) (overlookmotel)
- cc0408b semantic: S/AstNodeId/NodeId ([ref]) (Boshen)
- 7dfcdfc semantic: Remove `more-asserts` dependency ([ref]) (overlookmotel)
- 6436524 semantic: Fix dead code warning in release mode ([ref]) (overlookmotel)
- e02621d semantic: Re-order use statements ([ref]) (overlookmotel)
- ac6203c semantic: Move `Counts` code into counter module ([ref]) (overlookmotel)
- 339fcfc semantic: Rename `Counts` in transform checker ([ref]) (overlookmotel)
- d8ec781 semantic: Remove `record_ast_node` call for `Program` ([ref]) (overlookmotel)

### Styling

- 1857ff0 semantic: Rename vars for node IDs ([ref]) (overlookmotel)

## [0.28.0] - 2024-09-11

- 1fa3e56 semantic: [**BREAKING**] Rename `SymbolTable::iter` to `symbol_ids` ([ref]) (overlookmotel)

- 96a1552 semantic: [**BREAKING**] Remove `SymbolTable::iter_rev` ([ref]) (overlookmotel)

- 4a8aec1 span: [**BREAKING**] Change `SourceType::js` to `SourceType::cjs` and `SourceType::mjs` ([ref]) (Boshen)

- 603817b oxc: [**BREAKING**] Add `SourceType::Unambiguous`; parse `.js` as unambiguous ([ref]) (Boshen)

- b060525 semantic: [**BREAKING**] Remove `source_type` argument from `SemanticBuilder::new` ([ref]) (Boshen)

### Features

- 86256ea minifier: Constant fold `typeof` ([ref]) (Boshen)
- 642295c semantic: Add `SymbolTable::delete_resolved_reference` method ([ref]) (overlookmotel)

### Bug Fixes

- f9e3a41 semantic: Bind `SymbolId` to function name in `if (foo) function id() {}` ([ref]) (Boshen)
- 36d864a transformer/react: Don't transform if the variable does not have a value reference ([ref]) (Dunqing)

### Refactor

- 0ac420d linter: Use meaningful names for diagnostic parameters ([ref]) (Don Isaac)
- 731ffaa semantic: Compare nodes by pointer equality ([ref]) (overlookmotel)
- 067f9b5 semantic: Introduce `IsGlobalReference` trait ([ref]) (Boshen)
- d22a9b7 semantic: `SymbolTable::is_empty` use `is_empty` ([ref]) (overlookmotel)

### Testing
- dc92489 Add trailing line breaks to conformance fixtures ([ref]) (overlookmotel)

## [0.27.0] - 2024-09-06

- bd820f9 semantic: [**BREAKING**] Remove `SymbolTable::get_symbol_id_from_name` and `SymbolTable::get_scope_id_from_name` ([ref]) (overlookmotel)

### Features

- 0f50b1e semantic: Check for initializers in ambient `VariableDeclaration`s ([ref]) (DonIsaac)
- 62f7fff semantic: Check for non-declared, non-abstract object accessors without bodies ([ref]) (DonIsaac)
- 5407143 semantic: Check for non-declared, non-abstract class accessors without bodies ([ref]) (DonIsaac)
- 052e94c semantic: Check for parameter properties in constructor overloads ([ref]) (DonIsaac)

### Bug Fixes

- 7a797ac semantic: Incorrect reference when `MemberExpression` used in `TSPropertySignature` ([ref]) (Dunqing)
- d8b9909 semantic: `IdentifierReference` within `TSPropertySignature` cannot reference type-only import binding ([ref]) (Dunqing)

### Refactor

- e4ed41d semantic: Change the reference flag to `ReferenceFlags::Type` if it is used within a `TSTypeQuery` ([ref]) (Dunqing)

### Styling

- 2a43fa4 linter: Introduce the writing style from PR [ref] and reduce the if nesting ([ref]) (dalaoshu)

### Testing

- 340b535 linter/no-unused-vars: Arrow functions in tagged templates ([ref]) (Don Isaac)

## [0.26.0] - 2024-09-03

- 01cc2ce semantic: [**BREAKING**] Add `ScopeTree:get_child_ids` API behind a runtime flag ([ref]) (Boshen)

- 32f7300 ast: [**BREAKING**] Add `JSXElementName::IdentifierReference` and `JSXMemberExpressionObject::IdentifierReference` ([ref]) (Dunqing)

- 234a24c ast: [**BREAKING**] Merge `UsingDeclaration` into `VariableDeclaration` ([ref]) (Kevin Deng 三咲智子)

- c100826 semantic: [**BREAKING**] Always create a scope for `for` statements ([ref]) (overlookmotel)

- d304d6f semantic: [**BREAKING**] Always create a scope for `CatchClause` ([ref]) (overlookmotel)

### Features

- c2fa725 ast,parser: Parse `TSTypeAnnotations` on `AccessorProperty` ([ref]) (DonIsaac)
- be4642f semantic: Transform checker check child scope IDs ([ref]) (overlookmotel)
- 6e969f9 semantic: Add `ScopeTree::delete_root_unresolved_reference` ([ref]) (overlookmotel)

### Bug Fixes

- 293413f semantic: Implicit return `UpdateExpression` in `ArrowFunctionExpression` does not as read reference ([ref]) (Dunqing)
- f8bb022 transformer/arrow-functions: Remove `SymbolFlags::ArrowFunction` ([ref]) (Dunqing)
- d594818 traverse: `insert_scope_below` update child scopes records ([ref]) (overlookmotel)

### Refactor

- 3ae94b8 semantic: Change `build_module_record` to accept &Path instead of PathBuf (Boshen)
- 05d25e2 semantic: Combine add scope methods ([ref]) (overlookmotel)
- fdedc0f semantic: Transform checker: rename `SemanticData` to `Scoping` ([ref]) (overlookmotel)
- 1086109 semantic: Transform checker do not output spans in errors ([ref]) (overlookmotel)
- af5713e semantic: Transform checker continue checks if missing IDs ([ref]) (overlookmotel)
- 943454f semantic: Update transform checker for no conditional scopes ([ref]) (overlookmotel)
- 892a7fa semantic: Replace `ref` syntax ([ref]) (overlookmotel)
- cbb4725 semantic: Add comment to transform checker ([ref]) (overlookmotel)
- a17cf33 semantic: Remove `ScopeTree::child_ids` ([ref]) (Boshen)
- d5a4940 semantic: Rewrite handling of label statement errors ([ref]) (Boshen)

### Testing

- be7b8c6 semantic: Add `JSXIdentifierReference`-related tests ([ref]) (Dunqing)

## [0.25.0] - 2024-08-23

- f2b8d82 semantic: [**BREAKING**] `ScopeTree::get_child_ids` + `get_child_ids_mut` return value not `Option` ([ref]) (overlookmotel)

- 5f4c9ab semantic: [**BREAKING**] Rename `SymbolTable::get_flag` to `get_flags` ([ref]) (overlookmotel)

- 58bf215 semantic: [**BREAKING**] Rename `Reference::flag` and `flag_mut` methods to plural ([ref]) (overlookmotel)

- d262a58 syntax: [**BREAKING**] Rename `ReferenceFlag` to `ReferenceFlags` ([ref]) (overlookmotel)

- c30e2e9 semantic: [**BREAKING**] `Reference::flag` method return `ReferenceFlag` ([ref]) (overlookmotel)

- f88970b ast: [**BREAKING**] Change order of fields in CallExpression ([ref]) (Burlin)

### Bug Fixes

- 1bd9365 coverage: Correctly check semantic data after transform ([ref]) (Boshen)
- ad2be97 semantic: Incorrect semantic check for label has same name ([ref]) (heygsc)
- d5de97d semantic: Transform checker check reference flags ([ref]) (overlookmotel)
- 90c74ee semantic: Transform checker check reference symbol IDs ([ref]) (overlookmotel)
- a8005b9 semantic: Transform checker check symbol redeclarations ([ref]) (overlookmotel)
- 205bff7 semantic: Transform checker check symbol references ([ref]) (overlookmotel)
- 4a57086 semantic: Transform checker check symbol IDs ([ref]) (overlookmotel)
- ea7d216 semantic: Transform checker check symbol spans ([ref]) (overlookmotel)
- 1b6b27a semantic: Transform checker check symbol flags ([ref]) (overlookmotel)
- 6d87b0f semantic: Fix error message for duplicated label ([ref]) (Boshen)
- 05fff16 semantic: Transform checker compare binding symbol IDs ([ref]) (overlookmotel)
- f187b71 semantic: Transform checker compare scope children ([ref]) (overlookmotel)
- b52c6a4 semantic: Transform checker compare scope parents ([ref]) (overlookmotel)
- da64014 semantic: Transform checker catch more scope flags mismatches ([ref]) (overlookmotel)
- 67d1a96 semantic: Transform checker compare scope flags ([ref]) (overlookmotel)
- 863b9cb semantic: Transform checker handle conditional scopes ([ref]) (overlookmotel)
- 47029c4 semantic: Transform checker output symbol names in errors ([ref]) (overlookmotel)

### Refactor

- ca70cc7 linter, mangler, parser, semantic, transformer, traverse, wasm: Rename various `flag` vars to `flags` ([ref]) (overlookmotel)
- 9da6a21 semantic: Rename transform checker output for reference symbol mismatches ([ref]) (overlookmotel)
- fb46eaf semantic: Add remap functions to transform checker ([ref]) (overlookmotel)
- a00bf18 semantic: Add `IdMapping` to transform checker ([ref]) (overlookmotel)
- b14a302 semantic: Transform checker: change symbol name mismatch error ([ref]) (overlookmotel)
- b8c6ce5 semantic: Rename vars in transform checker ([ref]) (overlookmotel)
- 7156fd2 semantic: Transform checker `Pair` structure ([ref]) (overlookmotel)
- 0ba6f50 semantic: Simplify raising errors in transform checker ([ref]) (overlookmotel)
- ee7ac8b semantic: Store all data in `PostTransformChecker` in transform checker ([ref]) (overlookmotel)
- 4e1f4ab semantic: Add `SemanticIds` to transformer checker ([ref]) (overlookmotel)
- c1da574 semantic: Add comments to transformer checker ([ref]) (overlookmotel)
- 8cded08 semantic: Rename error labels in transformer checker snapshots ([ref]) (overlookmotel)
- 602244f semantic: Rename vars in transformer checker ([ref]) (overlookmotel)
- ae94b9a semantic: Remove unused function params in transformer checker ([ref]) (overlookmotel)
- 586e15c semantic: Reformat transform checker errors ([ref]) (overlookmotel)
- d69e34e semantic: Fix indentation ([ref]) (overlookmotel)
- 4336a32 semantic: Rename fields in snapshots from `flag` to `flags` ([ref]) (overlookmotel)
- 83dfb14 semantic: Rename vars from `flag` to `flags` ([ref]) (overlookmotel)
- 3b7de18 semantic: Rename `SemanticBuilder::current_reference_flags` field ([ref]) (overlookmotel)
- 0bacdd8 semantic: Rename `Reference::flag` field to `flags` ([ref]) (overlookmotel)
- 896b92f semantic: Correct typo in doc comment ([ref]) (overlookmotel)
- d677b8e semantic: Do not reserve space in `resolved_references` ([ref]) (overlookmotel)
- a7ef30d semantic: `UnresolvedReferencesStack` contain only `ReferenceId` ([ref]) (overlookmotel)
- 59d15c7 semantic: `root_unresolved_references` contain only `ReferenceId` ([ref]) (overlookmotel)

### Testing

- 0df1a94 semantic: Add more symbol and reference checks to `PostTransformChecker` (Boshen)

## [0.24.3] - 2024-08-18

### Features

- 80d0d1f semantic: Check for invalid interface heritage clauses ([ref]) (DonIsaac)
- 48821c0 semantic,syntax: Add SymbolFlags::ArrowFunction ([ref]) (DonIsaac)

### Documentation

- 0a01a47 semantic: Improve documentation ([ref]) (DonIsaac)

### Refactor

- ea1e64a semantic: Make SemanticBuilder opaque ([ref]) (DonIsaac)

## [0.24.0] - 2024-08-08

### Features

- fd2d9da ast: Improve `AstKind::debug_name` ([ref]) (DonIsaac)
- 33f1312 semantic: Impl GetSpan for AstNode ([ref]) (DonIsaac)

### Bug Fixes

- 03c643a semantic: Incorrect `scope_id` for catch parameter symbols ([ref]) (Dunqing)
- 6c612d1 semantic/jsdoc: Handle whitespace absence ([ref]) (leaysgur)
- 0d2c41a semantic/jsdoc: Panic on parsing `type_name_comment`. ([ref]) (rzvxa)

### Refactor

- 09d9822 semantic: Simplify setting scope flags ([ref]) (overlookmotel)
- 6e453db semantic: Simplify inherit scope flags from parent scope ([ref]) (Dunqing)

## [0.23.1] - 2024-08-06

### Features

- fd2d9da ast: Improve `AstKind::debug_name` ([ref]) (DonIsaac)

### Bug Fixes

- 03c643a semantic: Incorrect `scope_id` for catch parameter symbols ([ref]) (Dunqing)
- 6c612d1 semantic/jsdoc: Handle whitespace absence ([ref]) (leaysgur)
- 0d2c41a semantic/jsdoc: Panic on parsing `type_name_comment`. ([ref]) (rzvxa)

### Refactor

- 09d9822 semantic: Simplify setting scope flags ([ref]) (overlookmotel)
- 6e453db semantic: Simplify inherit scope flags from parent scope ([ref]) (Dunqing)

## [0.23.0] - 2024-08-01

### Features

- b952942 linter: Add eslint/no-unused-vars (⭐ attempt 3.2) ([ref]) (DonIsaac)
- cf1854b semantic: Remove `ReferenceFlags::Value` from non-type-only exports that referenced type binding ([ref]) (Dunqing)

### Bug Fixes

- d5c4b19 parser: Fix enum member parsing ([ref]) (DonIsaac)

### Refactor

- 16c7b98 semantic: Move CatchClause scope binding logic to visit_block_statement ([ref]) (Dunqing)
- d6974d4 semantic: `AstNodeParentIter` fetch nodes lazily ([ref]) (overlookmotel)
- d914b14 semantic: Reusing the same reference ([ref]) (Dunqing)
- 7b5e1f5 semantic: Use `is_empty()` instead of `len() == 0` ([ref]) (overlookmotel)
- 9db4259 semantic: Inline trivial methods ([ref]) (overlookmotel)

## [0.22.1] - 2024-07-27

### Features

- 2477330 ast: Add `AstKind::TSExportAssignment` ([ref]) (Dunqing)
- aaee07e ast: Add `AstKind::AssignmentTargetPattern`, `AstKind::ArrayAssignmentTarget` and `AstKind::ObjectAssignmentTarget` ([ref]) (Dunqing)

### Bug Fixes

- 36bb680 semantic: `TSExportAssignment` cannot reference type binding ([ref]) (Dunqing)
- cb2fa49 semantic: `typeof` operator cannot reference type-only import ([ref]) (Dunqing)
- ef0e953 semantic: Generic passed to typeof not counted as a reference ([ref]) (Dunqing)
- 40cafb8 semantic: Params in `export default (function() {})` flagged as `SymbolFlags::Export` ([ref]) (Dunqing)
- 2e01a45 semantic: Non-exported namespace member symbols flagged as exported ([ref]) (Don Isaac)
- e4ca06a semantic: Incorrect symbol’s scope_id after var hoisting ([ref]) (Dunqing)
- 77bd5f1 semantic: Use correct span for namespace symbols ([ref]) (Don Isaac)

### Performance

- 348c1ad semantic: Remove `span` field from `Reference` ([ref]) (overlookmotel)
- 6a9f4db semantic: Reduce storage size for symbol redeclarations ([ref]) (overlookmotel)

### Documentation

- 871b3d6 semantic: Add doc comments for SymbolTester and SemanticTester ([ref]) (DonIsaac)

### Refactor

- ccb1835 semantic: Methods take `Span` as param, not `&Span` ([ref]) (overlookmotel)
- f17254a semantic: Populate `declarations` field in `SymbolTable::create_symbol` ([ref]) (overlookmotel)
- a49f491 semantic: Re-order `SymbolTable` fields ([ref]) (overlookmotel)
- 7cd53f3 semantic: Var hoisting ([ref]) (Dunqing)
- 4f5a7cb semantic: Mark SemanticTester and SymbolTester as must_use ([ref]) (DonIsaac)
- c99b3eb syntax: Give `ScopeId` a niche ([ref]) (overlookmotel)

### Testing

- 4b274a8 semantic: Add more test cases for symbol references ([ref]) (DonIsaac)

## [0.22.0] - 2024-07-23

- 85a7cea semantic: [**BREAKING**] Remove name from `reference` ([ref]) (Dunqing)

### Bug Fixes

- ac08de8 linter/react_perf: Allow new objects, array, fns, etc in top scope ([ref]) (DonIsaac)
- bc8d4e5 semantic: Correct comment ([ref]) (overlookmotel)
- 6ffce86 semantic: Align `visit_arrow_function_expression` field visit order with ast ([ref]) (Dunqing)
- f8565ae transformer/typescript: Unexpectedly removed class binding from ExportNamedDeclaration ([ref]) (Dunqing)

### Performance

- 1b51511 semantic: Use `Atom` instead of `CompactStr` for `UnresolvedReferencesStack` ([ref]) (Dunqing)
- 40f9356 semantic: Calculate number of nodes, scopes, symbols, references before visiting AST ([ref]) (Dunqing)
- da13d93 semantic: Remove bounds checks on unresolved references stack ([ref]) (overlookmotel)
- e70c67b semantic: Remove a branch from `add_scope` ([ref]) (overlookmotel)
- 402006f semantic: Simplify logic in `enter_scope` + `leave_scope` ([ref]) (overlookmotel)
- 7469e01 semantic: Remove branch from `Nodes::add_node` ([ref]) (overlookmotel)- a207923 Replace some CompactStr usages with Cows ([ref]) (DonIsaac)

### Refactor

- 58f6ec2 ast: Enter node before scope ([ref]) (Dunqing)
- 5d77b36 semantic: `visit_program` visit `hashbang` field ([ref]) (overlookmotel)
- f7b9ada semantic: `Program` visitor leave scope before node ([ref]) (overlookmotel)
- 729b288 semantic: Shorten code ([ref]) (overlookmotel)
- 21d0eee semantic: Use error codes for ts diagnostics ([ref]) (DonIsaac)

## [0.21.0] - 2024-07-18

- d7ab0b8 semantic: [**BREAKING**] Simplify node creation ([ref]) (lucab)

### Features

- af4dc01 ast: Align ts ast scope with typescript ([ref]) (Dunqing)
- 20cdb1f semantic: Align class scope with typescript ([ref]) (Dunqing)
- 92ee774 semantic: Add `ScopeFlags::CatchClause` for use in CatchClause ([ref]) (Dunqing)

### Bug Fixes

- 9badac0 semantic: Avoid var hosting insert the var variable to the `CatchClause` scope ([ref]) (Dunqing)
- 95e15b6 semantic: Incorrect resolve references for `ExportSpecifier` ([ref]) (Dunqing)
- c362bf7 semantic: Incorrect resolve references for `TSInterfaceHeritage` ([ref]) (Dunqing)
- 351ecf2 semantic: Incorrect resolve references for `TSTypeQuery` ([ref]) (Dunqing)
- 1108f2a semantic: Resolve references to the incorrect symbol ([ref]) (Dunqing)
- 22d56bd semantic: Do not resolve references after `FormalParameters` in TS type ([ref]) (overlookmotel)

### Performance

- f9d3f2e semantic: Inline ast record functions ([ref]) (overlookmotel)
- 23743db semantic: Do not record ast nodes for cfg if cfg disabled ([ref]) (overlookmotel)
- da69076 semantic: Reduce overhead of cfg recording ast nodes ([ref]) (overlookmotel)
- cb15303 semantic: Reduce memory copies ([ref]) (overlookmotel)
- ef4c1f4 semantic: Reduce lookups ([ref]) (overlookmotel)
- f23e54f semantic: Recycle unresolved references hash maps ([ref]) (overlookmotel)
- 2602ce2 semantic: Reuse existing map of unresolved refs ([ref]) (lucab)

### Refactor

- 2c7bb9f ast: Pass final `ScopeFlags` into `visit_function` ([ref]) (overlookmotel)
- 3e099fe ast: Move `enter_scope` after `visit_binding_identifier` ([ref]) (Dunqing)
- aab7aaa ast/visit: Fire node events as the outermost one. ([ref]) (rzvxa)
- c5731a5 semantic: Remove defunct code setting ScopeFlags twice ([ref]) (overlookmotel)
- 16698bc semantic: Move function/class-specific code into specific visitors ([ref]) (overlookmotel)
- ee16668 semantic: Rename function param ([ref]) (overlookmotel)
- 25f0771 semantic: Alter syntax of `control_flow!` macro ([ref]) (overlookmotel)
- 639fd48 semantic: Comment why extra CFG enabled check ([ref]) (overlookmotel)
- c418bf5 semantic: Directly record `current_node_id` when adding a scope ([ref]) (Dunqing)
- ace4f1f semantic: Update the order of `visit_function` and `Visit` fields in the builder to be consistent ([ref]) (Dunqing)
- 8bfeabf semantic: Simplify adding `SymbolFlags::Export` ([ref]) (Dunqing)
- dc2b3c4 semantic: Add strict mode in scope flags for class definitions ([ref]) (Dunqing)
- 81ed588 semantic: Convert scope fields to IndexVecs ([ref]) (lucab)
- bbe5ded semantic: Set `current_scope_id` to `scope_id` in `enter_scope` ([ref]) (Dunqing)
- 7f1addd semantic: Correct scope in CatchClause ([ref]) (Dunqing)
- fc0b17d syntax: Turn the `AstNodeId::dummy` into a constant field. ([ref]) (rzvxa)

## [0.20.0] - 2024-07-11

- 5731e39 ast: [**BREAKING**] Store span details inside comment struct ([ref]) (Luca Bruno)

### Features

- 67fe75e ast, ast_codegen: Pass the `scope_id` to the `enter_scope` event. ([ref]) (rzvxa)

### Performance

- 2203143 semantic: Store unresolved refs in a stack ([ref]) (lucab)
- fca9706 semantic: Faster search for leading comments ([ref]) (Boshen)

### Refactor

- 03ad1e3 semantic: Tweak comment argument type ([ref]) (lucab)

## [0.18.0] - 2024-07-09

### Features

- 2f53bdf semantic: Check for abstract ClassElements in non-abstract classes ([ref]) (DonIsaac)
- c4ee9f8 semantic: Check for abstract initializations and implementations ([ref]) (Don Isaac)

## [0.17.2] - 2024-07-08

### Features

- e386b62 semantic: Check for invalid type import assignments ([ref]) (DonIsaac)

### Bug Fixes

- 0f02608 semantic: Bind `TSImportEqualsDeclaration`s ([ref]) (Don Isaac)

### Performance

- 9114c8e semantic: Keep a single map of unresolved references ([ref]) (Luca Bruno)

## [0.17.0] - 2024-07-05

- 1df6ac0 ast: [**BREAKING**] Rename `visit_enum_memeber` to `visit_ts_enum_member`. ([ref]) (rzvxa)

- 4a0eaa0 ast: [**BREAKING**] Rename `visit_enum` to `visit_ts_enum_declaration`. ([ref]) (rzvxa)

- c98d8aa ast: [**BREAKING**] Rename `visit_arrow_expression` to `visit_arrow_function_expression`. ([ref]) (rzvxa)

### Refactor


## [0.16.3] - 2024-07-02

### Bug Fixes

- d995f94 semantic: Resolve reference incorrectly when a parameter references a parameter that hasn't been defined yet ([ref]) (Dunqing)

## [0.16.2] - 2024-06-30

### Performance

- b234ddd semantic: Only check for jsdoc if jsdoc building is enabled (Boshen)
- 1eac3d2 semantic: Use `Atom<'a>` for `Reference`s ([ref]) (Don Isaac)

## [0.16.1] - 2024-06-29

### Features

- f64ad4b semantic: Make jsdoc building optional (turned off by default) ([ref]) (Boshen)

### Refactor

- 2705df9 linter: Improve diagnostic labeling ([ref]) (DonIsaac)
- 15ec254 semantic: Remove the unused `Semantic::build2` function (Boshen)

## [0.16.0] - 2024-06-26

- 6796891 ast: [**BREAKING**] Rename all instances of `BigintLiteral` to `BigIntLiteral`. ([ref]) (rzvxa)

- ae09a97 ast: [**BREAKING**] Remove `Modifiers` from ts nodes ([ref]) (Boshen)

- 1af5ed3 ast: [**BREAKING**] Replace `Modifiers` with `declare` and `const` on `EnumDeclaration` ([ref]) (Boshen)

- 0673677 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `Function` ([ref]) (Boshen)

- ee6ec4e ast: [**BREAKING**] Replace `Modifiers` with `declare` and `abstract` on `Class` ([ref]) (Boshen)

- 9b38119 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `VariableDeclaration` ([ref]) (Boshen)

- 4456034 ast: [**BREAKING**] Add `IdentifierReference` to `ExportSpecifier` ([ref]) (Boshen)

### Features

- d5f6aeb semantic: Check for illegal symbol modifiers ([ref]) (Don Isaac)

### Bug Fixes

- 8c9fc63 semantic: Apply strict mode scope flag for strict mode TS Modules ([ref]) (overlookmotel)
- 99a40ce semantic: `export default foo` should have `ExportLocalName::Default(NameSpan)` entry ([ref]) (Boshen)
- 17ad8f7 transformer: Create new scopes for new blocks in TS transform ([ref]) (overlookmotel)

### Performance

- 10d1de5 semantic: Remove uneccessary allocation in builder ([ref]) (DonIsaac)- 4f7ff7e Do not pass `&Atom` to functions ([ref]) (overlookmotel)

### Refactor

- 187f078 parser: Improve parsing of `parse_function_or_constructor_type` ([ref]) (Boshen)- d6437fe Clean up some usages of `with_labels` ([ref]) (Boshen)

## [0.15.0] - 2024-06-18

- 0537d29 cfg: [**BREAKING**] Move control flow to its own crate. ([ref]) (rzvxa)

- 4bce59d semantic/cfg: [**BREAKING**] Re-export `petgraph` as `control_flow::graph`. ([ref]) (rzvxa)

- 0578ece ast: [**BREAKING**] Remove `ExportDefaultDeclarationKind::TSEnumDeclaration` ([ref]) (Dunqing)

### Features

- 046ff3f linter/eslint: Add `no_unreachable` rule. ([ref]) (rzvxa)
- 9c31ed9 semantic/cfg: Propagate unreachable edges through subgraphs. ([ref]) (rzvxa)
- d9c5b33 semantic/cfg: Add `Condition` instruction. ([ref]) (Ali Rezvani)
- f2dfd66 semantic/cfg: Add iteration instructions. ([ref]) (rzvxa)

### Bug Fixes

- 70fc69b semantic: Add Eq to CtxFlags ([ref]) (Yuji Sugiura)
- 7a58fec semantic/cfg: Issue in unlabeled `Ctx`s. ([ref]) (rzvxa)
- abd6ac8 semantic/cfg: Discrete finalization path after `NewFunction`s. ([ref]) (rzvxa)
- e148a32 semantic/cfg: Correct unreachability propagation in try-finally. ([ref]) (Ali Rezvani)

### Performance

- 2717a1a semantic/cfg: Lower the visits in `neighbors_filtered_by_edge_weight`. ([ref]) (rzvxa)

### Refactor

- 7ec44f8 semantic: Rename `cfg` macro to `control_flow`. ([ref]) (rzvxa)
- d8ad321 semantic: Make control flow generation optional. ([ref]) (rzvxa)
- a94a72d semantic: Expose 1 checker function instead of 2 ([ref]) (Boshen)
- bd8d115 semantic/cfg: Remove unused types. ([ref]) (rzvxa)
- f702fb9 semantic/cfg: Cleanup control flow and it's builder. ([ref]) (rzvxa)

## [0.14.0] - 2024-06-12

### Refactor

- 84304b4 linter: Add a `ctx.module_record()` method ([ref]) (Boshen)
- 7d61832 semantic: Pass `Rc` by value ([ref]) (overlookmotel)
- 5793ff1 transformer: Replace `&’a Trivias` with `Rc<Trivias>` ([ref]) (Dunqing)
- 60cbdec traverse: `generate_uid_in_root_scope` method ([ref]) (overlookmotel)

## [0.13.4] - 2024-06-07

### Bug Fixes

- c00598b transformer: JSX set `reference_id` on refs to imports ([ref]) (overlookmotel)

### Refactor

- 6978269 transformer/typescript: Replace reference collector with symbols references ([ref]) (Dunqing)

## [0.13.3] - 2024-06-04

### Refactor

- 7bbd3da traverse: `generate_uid` return `SymbolId` ([ref]) (overlookmotel)

## [0.13.2] - 2024-06-03

### Features

- 3a5f088 linter/jsdoc: Implement require-returns rule ([ref]) (Yuji Sugiura)
- bcdc658 transformer: Add `TraverseCtx::generate_uid` ([ref]) (overlookmotel)

### Bug Fixes

- 5e06298 linter: Memorize visited block id in `neighbors_filtered_by_edge_weight` ([ref]) (mysteryven)
- 6f71541 semantic: Set program scope_id for TS definition files ([ref]) (overlookmotel)
- d4371e8 transformer: Use UIDs in TS namespace transforms ([ref]) (overlookmotel)

### Refactor

- 55bbde2 ast: Move scope from `TSModuleBlock` to `TSModuleDeclaration` ([ref]) (overlookmotel)
- 9c58231 semantic: Use a simpler way to resolve reference for ReferenceFlag::Type ([ref]) (Dunqing)- de75fb2 Compile less test binaries to speed up CI ([ref]) (Boshen)

## [0.13.1] - 2024-05-22

### Refactor

- 6f3b1c8 semantic: Semantic populate `scope_id` fields in AST ([ref]) (overlookmotel)
- 78e6326 semantic/cfg: Alias petgraph's `NodeIndex` as `BasicBlockId`. ([ref]) (rzvxa)

## [0.13.0] - 2024-05-14

### Features

- 44b16ef linter/eslint: Implement max-classes-per-file ([ref]) (Jelle van der Waa)
- 5866086 linter/jsdoc: Implement no-defaults rule ([ref]) (Yuji Sugiura)
- 1f135ce linter/react: Add the `rules_of_hooks` rule. ([ref]) (rzvxa)
- c3d8a85 semantic: Report that enum member must have initializer ([ref]) (Dunqing)
- 2dd96df semantic: Report namespace related errors ([ref]) (Dunqing)

### Bug Fixes

- 5e36e0d semantic: Add `cfg` nodes for `ConditionalExpression`s. ([ref]) (Ali Rezvani)
- c91d261 semantic: Connect `test` expression of `for` statements to the cfg. ([ref]) (Ali Rezvani)
- dcb2528 semantic: Revert test code pushed to the main by accident. ([ref]) (Ali Rezvani)
- 8d17ab3 semantic: Allow `root_node` to be empty for empty trees. ([ref]) (Ali Rezvani)

### Refactor

- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)
- dbde5b3 diagnostics: Remove export of `miette` (Boshen)
- 312f74b diagnostics: S/OxcDiagnostic::new/OxcDiagnostic::error (Boshen)
- c5588c9 semantic: Clean up redeclaration diagnostic (Boshen)
- 09f34fc semantic: Unify diagnostic in checker (Boshen)
- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)- 893af23 Clean up more diagnostics usages (Boshen)- d8173e1 Remove all usages of `Into<Error>` (Boshen)

## [0.12.5] - 2024-04-22

### Features

- 92d709b ast: Add `CatchParameter` node ([ref]) (Boshen)
- 57ad6c4 semantic: Add root node to the `AstNodes` structure. ([ref]) (Ali Rezvani)

### Bug Fixes

- 84c43c8 semantic: Correctly resolve identifiers inside catch parameter initializers ([ref]) (Boshen)
- 1f7033e semantic: Correctly resolve identifiers inside parameter initializers ([ref]) (Boshen)

## [0.12.4] - 2024-04-19

### Features

- 40af2b1 semantic/jsdoc: Handle optional type syntax for type name part ([ref]) (Yuji Sugiura)

### Bug Fixes

- 2c325ef semantic/jsdoc: Skip parsing `@` inside of backticks ([ref]) (Yuji Sugiura)

## [0.12.3] - 2024-04-11

### Refactor

- 0a77d62 semantic/jsdoc: Rework JSDoc struct for better Span handling ([ref]) (Yuji Sugiura)

## [0.12.2] - 2024-04-08

### Features

- aa63b64 linter: Implement jsdoc/check-access ([ref]) (Yuji Sugiura)

### Bug Fixes

- 1ea24ea semantic: Symbols inside functions and classes incorrectly flagged as exported ([ref]) (Don Isaac)

## [0.12.1] - 2024-04-03

### Bug Fixes

- d3eb1c3 semantic: Flag function expressions with `SymbolFlags::Function` ([ref]) (Don Isaac)

## [0.11.0] - 2024-03-30

### Features

- 712b3d2 semantic: Distinguish type imports in ModuleRecord ([ref]) (Dunqing)
- df744b2 semantic/jsdoc: Add `Span` for JSDoc, JSDocTag ([ref]) (Yuji Sugiura)

### Bug Fixes

- df62828 linter/import: Ignore export declaration in no-duplicates ([ref]) (Dunqing)
- 947a9f0 semantic: Missing SymbolFlags::Export when identifier used in ExportDefaultDeclaration ([ref]) (Dunqing)
- b28b617 semantic: Incorrect ExportEntry span for ExportAllDeclaration in ModuleRecord ([ref]) (Dunqing)
- b6e493b semantic: ModuleRecord's indirect_export_entires missing reexported imports ([ref]) (Dunqing)

### Refactor

- 1b5e544 semantic: Distinguish whether requested_modules is type imports/exports ([ref]) (Dunqing)
- 4a42c5f semantic/jsdoc: JSDocTag parser rework ([ref]) (Yuji Sugiura)

## [0.10.0] - 2024-03-14

### Features

- 57ce737 semantic: Move redeclare varaibles to symbol table ([ref]) (Dunqing)
- 4f9dd98 span: Remove `From<String>` and `From<Cow>` API because they create memory leak ([ref]) (Boshen)- 697b6b7 Merge features `serde` and `wasm` to `serialize` ([ref]) (Boshen)

### Bug Fixes

- b00d4b8 semantic/jsdoc: Support multibyte chars ([ref]) (Yuji Sugiura)
- 2609e90 semantic/jsdoc: Fix up builder ([ref]) (Yuji Sugiura)

### Refactor

- 0f86333 ast: Refactor `Trivias` API - have less noise around it ([ref]) (Boshen)
- cba1e2f ast: Import `Tsify` to shorten code ([ref]) (overlookmotel)
- 6b5723c ast: Shorten manual TS defs ([ref]) (overlookmotel)- cbc2f5f Remove unused dependencies ([ref]) (Boshen)- 3c1e0db Reduce `cfg_attr` boilerplate with `SerAttrs` derive ([ref]) (overlookmotel)- d76ee6b "wasm" feature enable "serde" feature ([ref]) (overlookmotel)- 8001b2f Make `CompactStr` immutable ([ref]) (overlookmotel)- 0646bf3 Rename `CompactString` to `CompactStr` ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

### Features

- d41dcc3 linter: Remove all commonjs logic for import plugin ([ref]) (Boshen)
- f760108 transformer: Call build module record ([ref]) (Dunqing)

### Bug Fixes

- 37de80d semantic: Jsx reference with an incorrect node id ([ref]) (Dunqing)
- 1519b90 semantic: Incorrect scope for switch statement ([ref]) (Dunqing)

### Refactor

- 1391e4a semantic/jsdoc: Misc fixes for JSDoc related things ([ref]) (Yuji Sugiura)- c56b6cb Replace InlinableString with CompactString for `Atom` ([ref]) (Boshen)

## [0.8.0] - 2024-02-26

### Features

- f5aadc7 linter: Handle cjs `module.exports = {} as default export ([ref]) (Boshen)
- f64c7e0 linter: Handle cjs `module.exports.foo = bar` and `exports.foo = bar` ([ref]) (Boshen)
- d0a9c46 linter: Handle top-level `require` for import plugin ([ref]) (Boshen)
- 197fa16 semantic: Add check for duplicate class elements in checker ([ref]) (Dunqing)
- 950298d semantic: Add static property, ElementKind::Getter, ElementKind::Setter in ClassTable ([ref]) (Dunqing)

### Bug Fixes

- fba66dc linter: Improve import/no-named-as-default ([ref]) (Boshen)
- 4c2e2bd semantic: Add export symbol flag to identifiers in export declarations ([ref]) (Dunqing)
- 04f4621 semantic: Should return nearest JSDoc ([ref]) (Yuji Sugiura)
- bc22ae5 semantic: Refactor jsdoc finding ([ref]) (Yuji Sugiura)
- 5bd2ce6 semantic: Incorrect reference flag for MemberExpression assign ([ref]) (Dunqing)

### Performance

- 8110288 semantic: Reduce visit parent nodes in resolve_reference_usages ([ref]) (Dunqing)

### Refactor

- d08abc6 ast: S/NumberLiteral/NumericLiteral to align with estree (Boshen)
- e6b391a ast: S/ArrowExpression/ArrowFunctionExpression to align estree (Boshen)
- 7c2d868 semantic: Delete the redundant code in binder ([ref]) (Dunqing)
- c6767fa semantic: Reduce allocation in resolve_references_for_current_scope ([ref]) (Dunqing)
- 28ba28f semantic: Check directive by current_scope_id ([ref]) (Dunqing)- a2c173d Remove `panic!` from examples ([ref]) (Boshen)

## [0.7.0] - 2024-02-09

### Features

- d571839 ast: Enter AstKind::ExportDefaultDeclaration, AstKind::ExportNamedDeclaration and AstKind::ExportAllDeclaration ([ref]) (Dunqing)
- 40e9541 semantic: Add export binding for ExportDefaultDeclarations in module record ([ref]) (Dunqing)
- a3570d4 semantic: Report parameter related errors for setter/getter ([ref]) (Dunqing)
- 9ca13d0 semantic: Report type parameter list cannot be empty ([ref]) (Dunqing)
- f53c54c semantic: Report unexpected type annotation in ArrayPattern ([ref]) (Dunqing)
- f3035f1 semantic: Apply ImportSpecifier's binder and remove ModuleDeclaration's binder ([ref]) (Dunqing)
- 6002560 span: Fix memory leak by implementing inlineable string for oxc_allocator ([ref]) (Boshen)

### Bug Fixes

- 540b2a0 semantic: Remove unnecessary SymbolFlags::Import ([ref]) (Dunqing)
- cb17a83 semantic: Remove ignore cases ([ref]) (Dunqing)

## [0.6.0] - 2024-02-03

### Features

- f673e41 ast: Remove serde skip for symbol_id and reference_id ([ref]) (Dunqing)
- cd5026c ast: TypeScript definition for wasm target ([ref]) (Nicholas Roberts)
- 721a869 linter: Improve no_redeclare rule implementation ([ref]) (Dunqing)
- 2768195 oxc_semantic: Improve sample visualization ([ref]) (Tzvi Melamed)
- 28daf83 semantic: Report no class name error ([ref]) (Boshen)
- da2ffdf semantic: Check parameters property ([ref]) (Dunqing)
- d71175e semantic: Check optional parameters ([ref]) (Dunqing)
- 8d99a15 semantic: Report error on optional variable declaration in TypeScript ([ref]) (Boshen)
- e561457 semantic: Track cfg index per ast node ([ref]) (Tzvi Melamed)
- 8898377 semantic: Cfg prototype ([ref]) (Boshen)
- ead4e8d transformer/typescript: Remove import if only have type reference ([ref]) (Dunqing)

### Bug Fixes

- 989ab88 codegen: Print `Directive` original string ([ref]) (underfin)
- f4674f3 oxc_semantic: Handle short-circuiting operators in CFG ([ref]) (Tzvi Melamed)
- 73ccf8a oxc_semantic: Proper traversal of try statements ([ref]) (Tzvi Melamed)
- 972be83 semantic: Fix incorrect semantic example ([ref]) (Dunqing)
- 122abd5 semantic: Replace ClassStatickBlockAwait with ClassStaticBlockAwait ([ref]) (Dunqing)
- 24ac957 semantic: Incorrect reference flag ([ref]) (Dunqing)

### Refactor

- 766ca63 ast: Rename RestElement to BindingRestElement ([ref]) (Dunqing)
- 2924258 semantic: Adding binder for ImportSpecifier replaces the ModuleDeclaration's binder ([ref]) (Dunqing)
- c62495d semantic: Get function by scope_id in set_function_node_flag ([ref]) (Dunqing)
- f59e87f semantic: Checking label in ContinueStatement based on LabelBuilder ([ref]) (Dunqing)
- 56adfb1 semantic: Use LabelBuilder instead of UnusedLabeled ([ref]) (Dunqing)
- fc1592b semantic: Remove all #[dead_code[ from tester (Boshen)
- 8bccdab semantic: Add binder for FormalParameters and RestElement, replacing the binder for FormalParameters ([ref]) (Dunqing)
- 8e43eef semantic: Improve declare symbol logic in FormalParameters ([ref]) (Dunqing)- 87b9978 Move all miette usages to `oxc_diagnostics` (Boshen)

## [0.5.0] - 2024-01-12

### Features

- f45a3cc linter: Support eslint/no-unused-private-class-members rule ([ref]) (Dunqing)
- f1b433b playground: Visualize symbol ([ref]) (Dunqing)
- 45a7985 playground: Visualize scope ([ref]) (Dunqing)
- 3b4fe0e semantic: Allow reserved keyword defined in ts module block ([ref]) (Dunqing)
- b0569bc semantic: Add current_scope_flags function in SemanticBuilder ([ref]) (Dunqing)
- b9bdf36 semantic: Improve check super implementation, reduce access nodes ([ref]) (Dunqing)
- f7b7f0a semantic: Support get node id by scope id ([ref]) (Dunqing)
- ca04312 semantic: Add ClassTable ([ref]) (Dunqing)
- edc6fa4 semantic: Add SymbolFlags::Function for FunctionDeclaration ([ref]) (Dunqing)
- 78b427b transform: Support es2015 new target ([ref]) (underfin)

### Bug Fixes

- 9c9d882 semantic: Remove duplicate errors in ModuleDeclaration::ImportDeclaration ([ref]) (Dunqing)

### Performance

- 0080638 linter/react: Find class node by symbols in get_parent_es6_component ([ref]) (Dunqing)
- dae5f62 semantic: Check duplicate parameters in Binder of FormalParameters ([ref]) (Dunqing)
- a743d06 semantic: Just need to find the AstKind::FormalParameter in is_in_formal_parameters ([ref]) (Dunqing)
- 0e0f258 semantic: Reduce calls to span() ([ref]) (Dunqing)

### Refactor

- 6c5b22f semantic: Improve ClassTable implmention and merge properties and methods to elements ([ref]) (Dunqing)
- bfd5cd9 semantic: Improve check function declaration implementation ([ref]) (Dunqing)
- 497a0b8 semantic: Rename `add_node_id` to `add_current_node_id_to_current_scope` ([ref]) (Dunqing)
- d63c50a semantic: Improve check private identifier implementation ([ref]) (Dunqing)
- da67fe1 semantic: Remove unused methods from `AstNode` (Boshen)

## [0.4.0] - 2023-12-08

### Features

- 446ba16 ast: Add to_string function to VariableDelcartionKind ([ref]) (Dunqing)
- 0115314 ast/semantic: Parse jsdoc on `PropertyDefinition` ([ref]) (Shannon Rothe)
- 5f31662 prettier: Add the basics of comment printing ([ref]) (Boshen)
- c6ad660 semantic: Support scope descendents starting from a certain scope. ([ref]) (Miles Johnson)

### Refactor

- be043c3 ast: VariableDeclarationKind::to_string -> as_str ([ref]) (Boshen)
- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- 2453954 linter: Add no-redeclare rule. ([ref]) (cin)
- ef8aaa7 minifier: Re-enable mangler ([ref]) (Boshen)
- 55b2f03 minifier: Partially re-enable minifier ([ref]) (Boshen)
- a442fad semantic: Bind function expression name ([ref]) (Boshen)
- 1661385 semantic: Check non-simple lhs expression of assignment expression ([ref]) (Boshen)
- af1a76b transformer: Implement some of needs_explicit_esm for typescript ([ref]) (Boshen)
- dfee853 transformer: Add utils to make logical_assignment_operators pass ([ref]) (Boshen)
- 678db1d transformer: ES2020 Nullish Coalescing Operator ([ref]) (Boshen)
- 0f72066 transformer: Finish 2016 exponentiation operator ([ref]) (Boshen)
- 203cf37 transformer/react: Read comment pragma a contributor classic / automatic ([ref]) (Boshen)

### Bug Fixes

- 0f02d37 semantic: Make ExportDeclaration span accurate ([ref]) (Wenzhe Wang)

### Refactor

- 903854d ast: Fix the lifetime annotations around Vist and VisitMut ([ref]) (Boshen)
- 69150d8 transformer: Move Semantic into Transformer ([ref]) (Boshen)

### Testing

- b4b39b8 semantic: Add scoping test cases ([ref]) (Don Isaac)

## [0.2.0] - 2023-09-14

### Features

- e7c2313 ast: Add `SymbolId` and `ReferenceId` ([ref]) (Yunfei He)
- 4e5f63a linter: Implement re-exports ([ref]) (Boshen)
- ee54575 linter: Add runner for import-plugin ([ref]) (Boshen)
- c5ff534 semantic: Add `node_id` to `Reference` ([ref]) (Makoto Tateno)
- 75d928a syntax: Add loaded_modules to ModuleRecord (Boshen)

### Bug Fixes

- 2f48bdf parser,semantic: Make semantic own `Trivias` ([ref]) (Boshen)
- 815db57 semantic: Symbol of identifier of top level function declaration should be in the root scope ([ref]) (Yunfei He)
- d3accc1 semantic: Nested references ([ref]) (Don Isaac)

### Performance

- babbc47 parser: Lazily build trivia map instead of build in-place ([ref]) (Boshen)

### Testing

- 38fb4c2 semantic: Test harness ([ref]) (Don Isaac)

