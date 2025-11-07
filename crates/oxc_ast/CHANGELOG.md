# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🚀 Features

- b063e0e ast: Add `is_inside_comment` method ([ref]) (camc314)
- bec7a7d semantic: Add scope to `TSConstructorType` ([ref]) (camc314)
- f45d2f0 semantic: Add scope to `TSCallSignatureDeclaration` ([ref]) (camc314)

### 🐛 Bug Fixes

- 47d8db1 linter/plugins: Prevent `comments` being accessed after file is linted ([ref]) (overlookmotel)
- be94bfd semantic: Add scope tracking for `with` statements ([ref]) (Boshen)
- 84b2605 linter/plugins: Remove `parent` property from comments ([ref]) (overlookmotel)

### 🚜 Refactor

- 14de671 linter/plugins: Simplify `comments` getter ([ref]) (overlookmotel)
- 2b14abc napi/parser: Shorten raw transfer deserializer for `Comment` ([ref]) (overlookmotel)

### ⚡ Performance

- 58ba6d6 linter/plugins: Lazy deserialize comments array ([ref]) (Arsh)

### 🎨 Styling

- 3029dfb linter/plugins: Reorder code ([ref]) (overlookmotel)


## [0.95.0] - 2025-10-15

### 🚀 Features

- b1a9a03 linter/plugins: Implement `SourceCode#getAllComments` ([ref]) (Arsh)
- 368829b ast: Show `JSXText({value})` in `debug_name()` ([ref]) (leaysgur)

### 🐛 Bug Fixes

- a86ca0b ast: Skip `source_text` and `comments` fields in `ContentEq` for `Program` ([ref]) (overlookmotel)


## [0.94.0] - 2025-10-06

### 🚀 Features

- 7e4d04f napi/parser: Add option to add `parent` prop to AST nodes with raw transfer ([ref]) (overlookmotel)
- 6374065 napi/parser: Raw transfer support `range` field ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- a11bc9f napi/parser, linter/plugins: Add `range` field to `TemplateElement` ([ref]) (overlookmotel)

### 🚜 Refactor

- 34e1c0b napi/parser: Use minifier to generate JS/TS raw transfer deserializers from single source ([ref]) (overlookmotel)

### ⚡ Performance

- e75d42d napi/parser, linter/plugins: Remove runtime `preserveParens` option from raw transfer deserializers ([ref]) (overlookmotel)


## [0.93.0] - 2025-09-28

### 🚜 Refactor

- 6fffdf9 ast: Remove unneccesary `#[estree(field_order)]` attrs ([ref]) (overlookmotel)



## [0.91.0] - 2025-09-22

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- 0185984 napi/parser: Raw transfer `preserveParens` option apply to `TSParenthesizedType` ([ref]) (overlookmotel)

### 📚 Documentation

- af8473a ast: Document `JSDocUnknownType` ([ref]) (overlookmotel)

### 🎨 Styling

- 830b733 ast: Remove trailing whitespace ([ref]) (overlookmotel)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)


## [0.90.0] - 2025-09-18

### 🚀 Features

- 24a21b3 napi/parser: `preserveParens` option for raw transfer ([ref]) (overlookmotel)



## [0.88.0] - 2025-09-15

### 🐛 Bug Fixes

- ab51394 raw_transfer: Disable layout assertions on some 32-bit platforms ([ref]) (overlookmotel)

### 🚜 Refactor

- babbaca all: Remove `pub` from modules with no exports ([ref]) (overlookmotel)


## [0.87.0] - 2025-09-08

### 🚀 Features

- f00adbe semantic: Add ability to lookup if AST contains any node kinds ([ref]) (camchenry)

### 🐛 Bug Fixes

- e11a946 rust: Fix missing docs ([ref]) (Boshen)

### 🚜 Refactor

- 14c40fd ast: Implement `RegExpLiteral::parse_pattern` ([ref]) (sapphi-red)


## [0.86.0] - 2025-08-31

### 🐛 Bug Fixes

- e3f953d mangler: Keep names for parenthesized functions and classes ([ref]) (sapphi-red)




## [0.83.0] - 2025-08-29

### 🚀 Features

- 53f55a4 minifier: Remove unnecessary parenthesis from nested optional chaining ([ref]) (sapphi-red)



## [0.82.2] - 2025-08-17

### 🐛 Bug Fixes

- 6686cc4 minifier: Do not remove `using x = ` ([ref]) (Boshen)

### 🚜 Refactor

- 7b86340 ast: Shorten serialize code using let chains ([ref]) (overlookmotel)



## [0.82.0] - 2025-08-12

### 🚜 Refactor

- bf9ae3b ast/estree: Remove custom serializer for `TSImportTypeQualifier` ([ref]) (overlookmotel)
- e5e2496 minifier: Clean up `try_compress_typeof_undefined` ([ref]) (Boshen)
- c072e01 all: Add missing lifetimes in function return types ([ref]) (overlookmotel)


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

### 📚 Documentation

- d7a3e03 ast: Improve docs for `ImportSpecifier` ([ref]) (overlookmotel)
- eb22805 ast: Fix JavaScript/TypeScript code snippets to use proper backticks in documentation ([ref]) (Copilot)
- 45e2fe8 rust: Fix typos and grammar mistakes in Rust documentation comments ([ref]) (Copilot)
- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)



## [0.79.0] - 2025-07-30

### 🚀 Features

- 26249cf ast: Add `AstKind::ident_reference_is_assigned_to_in_parent` method ([ref]) (overlookmotel)
- 106f56f ast: Add `MemberExpressionKind::is_assigned_to_in_parent` method ([ref]) (overlookmotel)
- c763e0e ast: Implement `GetAddress` for `MemberExpressionKind` ([ref]) (overlookmotel)
- 23f7f82 minifier: Remove unused assignment expression ([ref]) (Boshen)
- 515b473 ast: Add `as_property` method to `ObjectPropertyKind` to access `ObjectProperty` if relevent ([ref]) (camc314)

### 🐛 Bug Fixes

- 94b06ef ast: Correct logic in `Expression::is_call_like_expression` ([ref]) (Dunqing)

### 🚜 Refactor

- a696227 linter: Remove AstKind for SimpleAssignmentTarget ([ref]) (Tyler Earls)


## [0.78.0] - 2025-07-24

### 🚀 Features

- dee25f4 ast: Add `pife` field to `Function` ([ref]) (sapphi-red)


## [0.77.3] - 2025-07-20

### 🚀 Features

- 0920e98 codegen: Keep arrow function PIFEs ([ref]) (sapphi-red)


## [0.77.2] - 2025-07-17

### 🚀 Features

- 37be46c ast: Introduce `NewExpression::arguments_span` ([ref]) (camc314)
- 6b8f77d ast: Introduce `CallExpression::arguments_span` ([ref]) (camc314)


## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)

### 🚜 Refactor

- ee761de ast: Remove `AstKind` for `AssignmentTarget` ([ref]) (Tyler Earls)
- c025868 ast: Remove `AstKind` for `TSFunctionType` ([ref]) (camc314)
- c68b607 ast: Rename `TemplateLiteral::quasi` to `TemplateLiteral::single_quasi` ([ref]) (Dunqing)
- 32c32af ast: Check whether there is a single `quasi` in `TemplateLiteral::quasi` ([ref]) (Dunqing)


## [0.77.0] - 2025-07-12

### 🚜 Refactor

- 8814c53 ast: Remove `AstKind` for `PropertyKey` ([ref]) (camchenry)

### ⚡ Performance

- 4c35f4a napi/parser: Optimize raw transfer deserializer for `TSClassImplements` ([ref]) (overlookmotel)


## [0.76.0] - 2025-07-08

### 💥 BREAKING CHANGES

- 8b30a5b codegen: [**BREAKING**] Introduce `CommentOptions` ([ref]) (Boshen)

### 🚜 Refactor

- e8e2a25 ast: Remove `AstKind` for `AssignmentTargetPattern` ([ref]) (camchenry)


## [0.75.1] - 2025-07-03

### 🚀 Features

- 79c93e3 ast: Add `range` field to custom serializers ([ref]) (Bacary Bruno Bodian)
- 6a4db24 ast: Derive `Debug, Clone, Copy` on `MemberExpressionKind` ([ref]) (Boshen)
- be5e5e8 ast: Add `MemberExpressionKind::static_property_info` ([ref]) (Boshen)

### 🐛 Bug Fixes

- 6d865af parser: Allow `extends this.B` syntax ([ref]) (camchenry)
- 43e6962 ast/estree: Add `range` field to `TSModuleDeclaration` ([ref]) (overlookmotel)

### 🚜 Refactor

- f5ec26b ast: Fix misspelling ([ref]) (overlookmotel)
- f1d4086 ast: Remove `AstKind` for `ModuleDeclaration` ([ref]) (camchenry)
- 754c05a ast: Remove `AstKind` for `TSTypeName` ([ref]) (camchenry)
- 016634f ast/estree: Introduce `serialize_span` method ([ref]) (overlookmotel)
- 754f01d ast/estree: Move `start` and `end` fields to last ([ref]) (overlookmotel)
- 8f83067 ast: Remove dummy comment ([ref]) (overlookmotel)
- 4597311 ast/estree: Remove temp vars for `ranges` from serializer ([ref]) (overlookmotel)
- dc04dbc ast/estree: Simplify adding `range` field ([ref]) (overlookmotel)
- f7a2ae4 ast: Add `AstKind` for `AssignmentTargetPropertyIdentifier`, `AssignmentTargetPropertyProperty` ([ref]) (camc314)
- cfa52c2 ast: Add `AstKind` for `AssignmentTargetRest` ([ref]) (camc314)
- 54582cb ast: Add `AstKind` for `BindingProperty` ([ref]) (camc314)
- 9f6784a ast: Add `AstKind` for `TSInterfaceBody` ([ref]) (camc314)
- 3f50cef ast: Add `AstKind` for `TSIndexSignature` ([ref]) (camc314)
- 03bce3f ast: Add `AstKind` for `TSConstructorType` ([ref]) (camc314)
- 0cef370 ast: Add `AstKind::TemplateElement` ([ref]) (camchenry)

### 📚 Documentation

- 81ff679 ast: Improve docs for TS types ([ref]) (overlookmotel)
- 4a408c3 napi/parser: Document options ([ref]) (overlookmotel)

### ⚡ Performance

- 735c0d3 ast: Call `Expression::without_parentheses` only once ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)

### 🐛 Bug Fixes

- fe78dcf ast: `MemberExpression::static_property_info` use `cooked` not `raw` for `TemplateElement`s ([ref]) (overlookmotel)

### 🚜 Refactor

- 87b8496 ast: Remove `AstKind` for `MemberExpression` and replace with `StaticMemberExpression` and `PrivateFieldExpression` ([ref]) (camchenry)
- 190e390 ast: Add `AstKind` for `ComputedMemberExpression` ([ref]) (camchenry)

### ⚡ Performance

- 5500d2d ast: Remove redundant checks from `MemberExpression::static_property_info` and `ComputedMemberExpression::static_property_name` ([ref]) (overlookmotel)


## [0.74.0] - 2025-06-23

### 🐛 Bug Fixes

- 8627ced ast: `ComputedMemberExpression::static_property_name` use `cooked` for `TemplateElement`s ([ref]) (overlookmotel)

### 🚜 Refactor

- 08e666f ast/estree: Add `#[estree]` attrs to `RegExpFlagsAlias` ([ref]) (overlookmotel)



## [0.73.1] - 2025-06-17

### 🚀 Features

- 371473c ast, semantic: Implement `GetAddress` for `AstKind` and `AstNode` ([ref]) (overlookmotel)
- 17f5dbe ast: Add AstKind to ImportAttribute node ([ref]) (therewillbecode)
- eb9db97 ast: Add AstKind to AccessorProperty node ([ref]) (therewillbecode)
- 584844c ast: Add AstKind to TSNamespaceExportDeclaration node ([ref]) (therewillbecode)
- 6095438 ast: Add AstKind to TSRestType node ([ref]) (therewillbecode)
- b8237b8 ast: Add AstKind to TSOptionalType node ([ref]) (therewillbecode)
- b949ece ast: Add AstKind to TSTupleType node ([ref]) (therewillbecode)
- d74c4af ast: Add AstKind to `TSTypePredicate` node ([ref]) (therewillbecode)
- c25b153 ast: Add AstKind to ` TSCallSignatureDeclaration` node ([ref]) (therewillbecode)
- 866470a ast: Add AstKind to `TSIndexSignature` node ([ref]) (therewillbecode)
- 37d4c9a ast: Add `AstKind` for `WithClause` ([ref]) (camchenry)

### 🐛 Bug Fixes

- 6feab7e ast/estree: Remove custom serializer for `MethodDefinition` `key` field ([ref]) (overlookmotel)

### 🚜 Refactor

- 3d89012 ast: Add `AstKind` for `TSTypeOperator` ([ref]) (camchenry)
- 5ca3d04 ast: Add `TSArrayType` as `AstKind` ([ref]) (camchenry)
- 4fbe4b1 ast: Remove AstKind from `TSModuleReference` node ([ref]) (therewillbecode)
- 219adcc ast: Don't generate AstKind for ArrayExpressionElement ([ref]) (Ulrich Stark)


## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- 3b03fd3 parser: Produce correct syntax error for `interface I extends (typeof T)` ([ref]) (Boshen)

### 🚜 Refactor

- 8e30c5f ast: Don't generate AstKind for ForStatementInit ([ref]) (Ulrich Stark)
- 9136685 ast: Create AstKinds for jsdoc types ([ref]) (Ulrich Stark)
- d41fb13 ast: Get jsx types out of AstKind exceptions ([ref]) (Ulrich Stark)

### ⚡ Performance

- d5866e8 ast/estree: Convert `NumericLiteral` `raw` field to JSON without escaping ([ref]) (overlookmotel)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Features

- 590b809 span: Add `Atom::from_cow_in` method ([ref]) (overlookmotel)

### Bug Fixes

- 90b8b33 ast: Restore `#[ts]` attribute to `FormalParameter` `decorators` field ([ref]) (overlookmotel)
- f79b43a ast: Emit parameter decorators in js estree ([ref]) (Boshen)
- 8451bee ast/estree: Remove repeat fields from `BindingPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- 953e61b ast/estree: Fix field order of `PropertyKey` constructor in raw transfer TS-ESTree AST ([ref]) (overlookmotel)
- ec4fc83 estree: Use consistent field order in serialization ([ref]) (Yuji Sugiura)

### Documentation

- ca3214d ast: Correct and improve docs for `BindingPattern` ([ref]) (overlookmotel)

## [0.72.2] - 2025-05-31

### Features

- 1df6732 ast/estree: Add decorators to ESTree AST ([ref]) (overlookmotel)

### Documentation

- a30cd3f ast: Fix typo in docs for `TSPropertySignature` ([ref]) (overlookmotel)

### Refactor

- 12690a1 ast/estree: Re-order fields in visitation order ([ref]) (overlookmotel)
- 75ee3a5 ast/estree: Do not put TS struct fields last ([ref]) (overlookmotel)
- 4c49274 parser: Rewrite import/export specifier parsing ([ref]) (camchenry)

## [0.72.1] - 2025-05-28

### Features

- f88f666 minifier: Normalize `Number.NaN` as `NaN` ([ref]) (Boshen)

### Refactor

- 3a49220 ast: Remove `AstKind::get_container_scope_id` ([ref]) (Dunqing)

## [0.72.0] - 2025-05-24

### Features

- 03390ad allocator: `TakeIn` trait with `AllocatorAccessor` ([ref]) (Boshen)
- 23182b8 ast/estree: Add `phase` field to `ImportExpression` in TS-ESTree AST ([ref]) (overlookmotel)
- 4feeeee span: Add `Atom::from_strs_array_in` method ([ref]) (overlookmotel)
- c2c0268 syntax: Introduce `CommentNodeId` ([ref]) (overlookmotel)

### Refactor

- f05c506 ast: Move `AstBuilder` type definition ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

- 1a4fec0 codegen: [**BREAKING**] A legal comment can also be a jsdoc comment ([ref]) (Boshen)

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Features

- c60382d allocator/vec2: Change `len` and `cap` fields from `usize` to `u32` ([ref]) (Dunqing)
- d47b305 ast/estree: Add `phase` field to `ImportExpression` in ESTree AST ([ref]) (overlookmotel)
- 1bc8d29 ast/estree: Add `phase` field to `ImportDeclaration` in ESTree AST ([ref]) (overlookmotel)
- 9e90e00 ast_tools: Introduce `#[js_only]` attr for struct fields and converters ([ref]) (overlookmotel)

### Bug Fixes


### Performance

- 6571b9b ast: Use bitflags for storing comment newline state ([ref]) (camchenry)
- 2b0a69f ast: Re-order struct fields to reduce padding ([ref]) (overlookmotel)
- b9e51e2 ast: Reduce size of `Comment` to 16 bytes ([ref]) (camchenry)

### Documentation

- e92bf1f napi: Update docs for `oxc-parser` ([ref]) (overlookmotel)

### Refactor

- 20a4a8c ast: Shorten `CommentNewlines` methods ([ref]) (overlookmotel)
- 58c7de6 ast: Rename `CommentNewlines` fields ([ref]) (overlookmotel)
- e5438dc ast: Inline `Comment` newline flags setters ([ref]) (overlookmotel)

### Styling

- b3519ca ast: Remove dummy comment ([ref]) (overlookmotel)

## [0.70.0] - 2025-05-15

### Features

- 1673ffb codegen: Rework printing normal / legal / annotation comments ([ref]) (Boshen)

### Bug Fixes

- 6f3f9d7 ast/estree: Fix `raw_deser` for `TSMappedTypeOptional` serializer ([ref]) (overlookmotel)
- 53329f8 ast/estree: Fix field order for `FormalParameter` ([ref]) (overlookmotel)
- 8b8f78f ast/estree: Fix field order and type def for `RestElement` in `FormalParameters` ([ref]) (overlookmotel)
- 2b76ab5 ast/estree: Fix `TSModuleDeclaration` raw deserializer ([ref]) (overlookmotel)
- d036cf5 estree: Ensure the same key order for `AssignmentPattern` ([ref]) (Yuji Sugiura)

### Performance

- a4b5716 ast/estree: Streamline raw deserializer for `WithClause` ([ref]) (overlookmotel)

### Documentation

- 206e07d ast: Fix docs for `ExportSpecifier` ([ref]) (overlookmotel)
- b23fef7 ast/estree: Standardize doc comments for ESTree serializers ([ref]) (overlookmotel)

### Refactor

- 6cc74ff ast/estree: Add semi-colon ([ref]) (overlookmotel)
- 2958ff7 ast/estree: Rename serializers ([ref]) (overlookmotel)
- b8018b9 ast/estree: Split custom serializers into multiple files ([ref]) (overlookmotel)
- 08f1f3f ast/estree: Remove custom serializer for `Elision` ([ref]) (overlookmotel)
- d01a47b ast/estree: Simplify custom serializers for `FormalParameters` ([ref]) (overlookmotel)
- bfc6b9a ast/estree: Rename custom serializers for fields containing `FormalParameters` ([ref]) (overlookmotel)

### Styling

- 6d4936f ast/estree: Reformat `raw_deser` code ([ref]) (overlookmotel)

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

### Bug Fixes

- 2c09243 ast: Fix field order for `AccessorProperty` ([ref]) (overlookmotel)
- 581d068 ast/estree: Fix TS type def for `RegExpLiteral` ([ref]) (overlookmotel)
- e7228fa ast/estree: Fix `optional` field of `TSMappedType` in TS-ESTree AST ([ref]) (overlookmotel)
- 6f0638a ast/estree: Remove `TSImportTypeOptions` custom serializer ([ref]) (overlookmotel)
- e6657ae ast/estree: Reorder fields for TS `Identifier` types in TS-ESTree AST ([ref]) (overlookmotel)

### Performance

- 49a6f97 napi/parser: Faster fixup of `BigInt`s and `RegExp`s ([ref]) (overlookmotel)

### Documentation

- 4863eef ast: Improve docs for `TSImportType` ([ref]) (overlookmotel)

### Refactor

- 805735b ast: Remove quotes from `#[estree(append_to)]` attributes ([ref]) (overlookmotel)
- 0f7e755 ast/estree: Use `#[estree(prepend_to)]` ([ref]) (overlookmotel)
- b16331e ast/estree: Generalize concatenating fields with `Concat2` ([ref]) (overlookmotel)
- daba0a7 estree: Remove regular expression types from ESTree AST ([ref]) (overlookmotel)

### Styling

- 62c3a4a ast_tools: Add full stop to end of generated comments ([ref]) (overlookmotel)

## [0.68.1] - 2025-05-04

### Bug Fixes

- 663fb53 ast/estree: For TS type def for `BigIntLiteral` ([ref]) (overlookmotel)
- c33eb9c ast/estree: Fix raw deser for `TSTypeReference` ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

- 28ceb90 ast: [**BREAKING**] Remove `TSMappedTypeModifierOperator::None` variant ([ref]) (overlookmotel)

- a0a37e0 ast: [**BREAKING**] `AstBuilder` methods require an `Atom` with correct lifetime ([ref]) (overlookmotel)

### Features

- 60347e7 ast_tools: `AstBuilder` generator support types with more than 1 `Atom` field ([ref]) (overlookmotel)

### Bug Fixes

- 8bfd5e3 ast: `AssignmentTargetMaybeDefault::identifier` preserve lifetime ([ref]) (overlookmotel)
- 61d825b ast/estree: Rename `assert` to `with` in `TSImportType` `options` in TS-ESTree AST ([ref]) (overlookmotel)

### Refactor

- 050ecd9 ast/estree: Remove custom serializer for `TSMappedTypeModifierOperator` ([ref]) (overlookmotel)

### Styling

- c18c81f ast: Import `Display` trait ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

### Bug Fixes

- 24ab2f3 ast/estree: Convert `TSClassImplements::expression` to `MemberExpression` in TS-ESTree AST ([ref]) (overlookmotel)
- 0825834 ast/estree: Correct `this` in `TSTypeName` in TS-ESTree AST ([ref]) (overlookmotel)
- d1f5abb ast/estree: Fix TS-ESTree AST for `TSModuleDeclaration` ([ref]) (overlookmotel)
- 66e384c ast/estree: Add missing fields to `ObjectPattern` in TS-ESTree AST ([ref]) (overlookmotel)

### Styling

- 02300aa ast/estree: Add semicolons to end of lines in `raw_deser` impls ([ref]) (overlookmotel)

## [0.66.0] - 2025-04-23

### Bug Fixes

- 43ad4e9 ast: Box `this_param` in `TSCallSignatureDeclaration` ([ref]) (Yuji Sugiura)
- 8eb3c0a ast/estree: Fix raw deser for `FormalParameter` ([ref]) (overlookmotel)
- f19b287 estree: Add `TSParameterProperty` ([ref]) (Yuji Sugiura)

## [0.65.0] - 2025-04-21

- 99d82db ast: [**BREAKING**] Move `type_parameters` field to before `extends` in `TSInterfaceDeclaration` ([ref]) (overlookmotel)

- 7212803 ast: [**BREAKING**] Change `TSInterfaceDeclaration::extends` from `Option<Vec>` to `Vec` ([ref]) (overlookmotel)

- d6b7982 ast: [**BREAKING**] Improve pluralization of `TSClassImplements` ([ref]) (overlookmotel)

### Bug Fixes

- 1952e30 ast/estree: Serialize class constructor key as `Identifier` in TS-ESTree AST ([ref]) (overlookmotel)
- fbf0ae2 estree: Add missing fixed fields to `AssignmentPattern` ([ref]) (Yuji Sugiura)
- a42d85f estree: `FormalParameters` serializer for TS types ([ref]) (Yuji Sugiura)

### Refactor

- cfdfa2e ast/estree: Move `FunctionFormalParameters` serializer to be with other serializers for `FormalParameters` ([ref]) (overlookmotel)
- 852c8a7 ast/estree: Improve readability of custom serializers ([ref]) (overlookmotel)

## [0.64.0] - 2025-04-17

- 09f4c30 ast: [**BREAKING**] Remove `ArrayAssignmentTarget::new_with_elements` and `ObjectAssignmentTarget::new_with_properties` ([ref]) (overlookmotel)

- c538efa ast: [**BREAKING**] `ImportExpression` only allows one option argument ([ref]) (Boshen)

- 7284135 ast: [**BREAKING**] Remove `trailing_commas` from `ArrayExpression` and `ObjectExpression` ([ref]) (Boshen)

- 771d50f ast: [**BREAKING**] Change `Class::implements` to `Vec<TSClassImplements>` ([ref]) (Boshen)

- 521de23 ast: [**BREAKING**] Add `computed` property to `TSEnumMember` and `TSEnumMemberName::TemplateString` ([ref]) (Yuji Sugiura)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 4c246fb ast: Add `override` field in `AccessorProperty` ([ref]) (Yuji Sugiura)
- 2c66ac2 codegen: Preserve code coverage ignore comments (e.g. `v8 ignore`) ([ref]) (Boshen)

### Bug Fixes

- f3ddefb ast/estree: Add missing fields to `AssignmentTargetRest` in TS-ESTree AST ([ref]) (overlookmotel)
- 77b6f7e ast/estree: Fix start span of `Program` in TS-ESTree AST where first statement is `@dec export class C {}` ([ref]) (overlookmotel)
- 4817c7e ast/estree: Add fields to `AssignmentTargetPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- b3094b3 ast/estree: Add `optional` field to `AssignmentTargetProperty` in TS-ESTree AST ([ref]) (overlookmotel)
- a7fd30f ast/estree: Add fields to `BindingRestElement` in TS-ESTree AST ([ref]) (overlookmotel)
- 9d82402 ast/estree: Fix `Program` span when contains no statements ([ref]) (overlookmotel)
- cc07efd ast/estree: Fix `JSXOpeningFragment` ([ref]) (therewillbecode)
- 48ed6a1 ast/estree: Fix span for `TemplateElement` in TS AST ([ref]) (overlookmotel)
- 2520b25 estree: Align `TSMappedType` fields ([ref]) (Yuji Sugiura)
- 3ed3669 estree: Rename `JSDocXxxType` to `TSJSDocXxxType` ([ref]) (Yuji Sugiura)
- b54fb3e estree: Rename `TSInstantiationExpression`.`type_parameters` to `type_arguments` ([ref]) (Yuji Sugiura)
- 5850a0d parse: `type x = typeof import('')` -> ` TSTypeQuery(TSImportType)` ([ref]) (Boshen)
- dd2aef0 semantic: Incorrect `SymbolFlags` of `TSModuleDeclaration` ([ref]) (Dunqing)

### Documentation

- c6f08d0 ast: Improve docs for `AssignmentTargetRest` ([ref]) (overlookmotel)

### Refactor

- 192717c ast: `ModuleDeclaration::with_clause` return `Option<&WithClause>` ([ref]) (overlookmotel)
- 6e6c777 ast: Add `TSEnumMemberName` variant to replace `computed` field ([ref]) (Yuji Sugiura)
- 294d24b ast/estree: Simplify serialization for `JSXOpeningFragment` ([ref]) (overlookmotel)

## [0.63.0] - 2025-04-08

- a26fd34 ast: [**BREAKING**] Remove `JSXOpeningElement::self_closing` field ([ref]) (overlookmotel)

- 5ad41c9 ast: [**BREAKING**] Remove unnecessary `AstBuilder::alloc_*` methods ([ref]) (overlookmotel)

- 14ff99c ast: [**BREAKING**] Remove all `AstBuilder::move_xxxx` methods ([ref]) (Dunqing)

### Features

- 8bbaedc ast_tools: Derive `Hash` for `AstType` ([ref]) (lazytype)

### Bug Fixes

- 08a0d5e ast: Fix `Display` impl for `RegExpFlags` ([ref]) (overlookmotel)
- e42c040 ast/estree: Add TS fields to `LabelIdentifier` ([ref]) (overlookmotel)
- 06fc07c ast/estree: Fix `TSImportType` ([ref]) (therewillbecode)
- 760188e ast/estree: Fix `BindingProperty` ([ref]) (therewillbecode)
- db0b2eb ast/estree: Add ts-estree fields to `FormalParametersRest` custom serializer ([ref]) (therewillbecode)
- abc9ea4 ast/estree: Better align program span start ([ref]) (therewillbecode)
- f547d76 ast/estree: Add `TSEnumBody` to `TSEnumDeclaration.body` ([ref]) (Yuji Sugiura)
- 34d5c00 ast/estree: Fix `ExportDefaultDeclaration` node ([ref]) (therewillbecode)
- 498b479 ast/estree: Fix `AccessorProperty` node ([ref]) (therewillbecode)
- bf90072 ast/estree: Fix `ObjectProperty` node ([ref]) (therewillbecode)
- 27768a5 parser: Store lone surrogates in `TemplateElementValue` as escape sequence ([ref]) (overlookmotel)

### Performance

- 5b4c2ae ast: Remove `write!` macro where unnecessary ([ref]) (overlookmotel)

### Documentation

- 4d33af7 ast: Correct comment ([ref]) (overlookmotel)

### Refactor

- 5525206 ast/estree: Simplify static converters ([ref]) (overlookmotel)
- b662df4 ast/estree: Alter `Program` start span with converter ([ref]) (overlookmotel)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)
- 2dde8be ast: Reformat AST types ([ref]) (overlookmotel)
- c290faa ast: Reformat `AstBuilder` doc comments ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

- 45015ee ast: [**BREAKING**] Remove unused `Function::symbol_id` method ([ref]) (Dunqing)

### Features

- 8cd7430 allocator: `TakeIn` trait ([ref]) (overlookmotel)

### Bug Fixes

- 95e69f6 ast/estree: Fix `StringLiteral`s containing lone surrogates ([ref]) (overlookmotel)
- 8408606 ast/estree: Fix `TSMethodSignature` ([ref]) (therewillbecode)
- 1a0bd7c ast/estree: Fix `TSPropertySignature` ([ref]) (therewillbecode)
- 707a776 ast/estree: Fix TS type defs for `TSIndexSignature` and `TSIndexSignatureName` ([ref]) (overlookmotel)
- c98d3f4 ast/estree: Add custom serializer for extends field of TSInterfaceDeclaration ([ref]) (therewillbecode)
- f0e1510 parser: Store lone surrogates as escape sequence ([ref]) (overlookmotel)

### Refactor

- a2b03d3 ast: Methods for fieldless enums take `self` not `&self` + remove unnecessary `matches!` ([ref]) (overlookmotel)
- 5f45005 ast: `AstBuilder::move_*` methods use `TakeIn` ([ref]) (overlookmotel)
- 0fa58d7 semantic: Always use `SymbolFlags::Function` for function id ([ref]) (Dunqing)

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

- d3d7d98 ast: Shorten generated code for `CloneIn` ([ref]) (overlookmotel)
- db642eb ast/estree: Shorten raw deser code ([ref]) (overlookmotel)
- dc3e725 ast/estree: Expose `INCLUDE_TS_FIELDS` constant on `Serializer` ([ref]) (overlookmotel)
- 28179cd ast_tools: Simplify `CloneIn` derive ([ref]) (overlookmotel)
- 30990d2 ast_tools/estree: Re-order custom serializers ([ref]) (overlookmotel)

## [0.61.1] - 2025-03-21

### Features

- bc0670c tasks,oxc_allocator: Add new method clone_in_with_semantic_ids for `CloneIn` trait ([ref]) (IWANABETHATGUY)

## [0.61.0] - 2025-03-20

- c631291 parser: [**BREAKING**] Parse `TSImportAttributes` as `ObjectExpression` ([ref]) (Boshen)

### Features

- 59c8f71 parser,codegen: Handle lone surrogate in string literal ([ref]) (Boshen)

### Bug Fixes

- 28a2ed3 estree/ast: Fix `IdentifierName` and `IdentifierReference` ([ref]) (hi-ogawa)- 68018e1 Ast changes (Boshen)

### Performance

- 5f97f28 ast/estree: Speed up raw deser for `JSXElement` ([ref]) (overlookmotel)

### Refactor

- 62e2859 ast/ast_builder: Use `self.vec_from_iter` instead of `Vec::from_iter_in` for consistency ([ref]) (Dunqing)

## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


### Bug Fixes

- bc8bc08 semantic: Use correct scope flags for using declarations ([ref]) (camc314)

### Performance

- 2d63704 ast: Re-order `VariableDeclarationKind` variants ([ref]) (overlookmotel)

## [0.59.0] - 2025-03-18

- 3d17860 ast: [**BREAKING**] Reorder fields of `TemplateElement` ([ref]) (overlookmotel)

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Features

- db946e6 ast/estree: Order TS fields last by default ([ref]) (overlookmotel)

### Bug Fixes

- 3f858c4 ast/estree: Add `directive` field to `ExpressionStatement` in TS AST ([ref]) (overlookmotel)
- cd18358 ast/extree: Fix `Class.implements` ([ref]) (hi-ogawa)
- 8abb4f6 parser: Correctly set `export_kind` for `ExportNamedDeclaration` ([ref]) (camc314)

### Refactor


## [0.58.1] - 2025-03-13

### Bug Fixes

- cd3f2fb ast/estree: Fix `JSXOpeningFragment` ([ref]) (Hiroshi Ogawa)
- fecec56 ast/estree: Fix `JSXOpeningElement` field order ([ref]) (hi-ogawa)

## [0.58.0] - 2025-03-13

- 842edd8 ast: [**BREAKING**] Add `raw` property to `JSXText` node ([ref]) (Yuji Sugiura)

### Features


### Bug Fixes

- 475b48f ast: Change `ImportExpression::attributes` to `options` ([ref]) (Boshen)
- 0d1e2c5 transformer: Fix `TSInstantiationExpression` not being removed ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- 510446a parser: [**BREAKING**] Align JSXNamespacedName with ESTree ([ref]) (Arnaud Barré)

### Features

- 554c4ce minifier: Compress constant integer index access ([ref]) (sapphi-red)

### Bug Fixes

- eae1a41 ast: Align `TSImportType` field names with ts-eslint ([ref]) (Boshen)

## [0.56.4] - 2025-03-07

### Refactor

- 62bffed rust: Allow a few annoying clippy rules ([ref]) (Boshen)

## [0.56.3] - 2025-03-07

### Features

- 6b95d25 parser: Disallow `TSInstantiationExpression` in `SimpleAssignmentTarget` ([ref]) (Boshen)

## [0.56.0] - 2025-03-06

- 48a0394 ast: [**BREAKING**] Add `scope_id` to `TSFunctionType` ([ref]) (camc314)

### Features


### Bug Fixes

- bbb4f98 semantic: Insert binding into correct scope for TSInferType ([ref]) (camc314)

## [0.55.0] - 2025-03-05

- 4056560 ast/estree: [**BREAKING**] Option to return JS-only AST ([ref]) (overlookmotel)

### Features

- 59a9f1d ast: Add `AstBuilder::*_with_pure` etc methods ([ref]) (Dunqing)
- af02a87 ast/estree: `Property` have consistent field order ([ref]) (overlookmotel)
- 3e4f909 ast/estree: ESTree AST `ExportNamedDeclaration` always have `attributes` field ([ref]) (overlookmotel)
- d55dbe2 ast/estree: Raw transfer (experimental) ([ref]) (overlookmotel)

### Performance

- 6b4a8c6 ast, codegen, transformer: Avoid allocations when converting `RegExpFlags` to string ([ref]) (overlookmotel)

### Refactor

- 734b6b6 ast: `RegExpFlags::to_string` return flags in alphabetical order ([ref]) (overlookmotel)
- c1a8cea ast/estree: Simplify serializing `RegExpLiteral`s ([ref]) (overlookmotel)

## [0.54.0] - 2025-03-04

- 098f652 codegen: [**BREAKING**] Add `CommentAnnotation` to avoid parsing comments again ([ref]) (Boshen)

- a8d1d48 parser,codegen: [**BREAKING**] Parse and print`#__NO_SIDE_EFFECTS__` ([ref]) (Boshen)

- a5cde10 visit_ast: [**BREAKING**] Add `oxc_visit_ast` crate ([ref]) (Boshen)

- abb15e0 ast: [**BREAKING**] Add `pure` field to `Function`, `CallExpression`, and `NewExpression` ([ref]) (overlookmotel)

### Features

- 26fde56 minifier: Inline simple IIFEs in `remove_unused_expression` ([ref]) (sapphi-red)
- 2a08b14 parser: Support V8 intrinsics ([ref]) (injuly)
- 9b7017c parser,codegen: Pure annotations ([ref]) (Boshen)

### Bug Fixes

- b371fdc estree/ast: Camel-case `typeAnnotation` field ([ref]) (overlookmotel)

### Performance

- 10e4431 ast/estree: Skip escaping identifiers ([ref]) (overlookmotel)
- b0a0a82 ast/estree: Reduce overhead serializing static strings ([ref]) (overlookmotel)

### Refactor

- 8916335 ast/estree: Convert enums with converters on variants ([ref]) (overlookmotel)
- dcff40c ast_tools: Generate layout assertions in multiple crates ([ref]) (overlookmotel)

## [0.53.0] - 2025-02-26

### Features

- 5c775ea ast/estree: Enable serialization without TS fields ([ref]) (overlookmotel)

### Bug Fixes

- 6a8f53f ast/estree: Visit `JSXOpeningFragment` and `JSXClosingFragment` ([ref]) (overlookmotel)
- e303767 ast/estree: Fix ESTree AST for imports and exports ([ref]) (overlookmotel)

### Performance

- 82adab9 ast/estree: Speed up building UTF8-UTF16 translation table with SIMD ([ref]) (overlookmotel)
- 61939ca ast/estree: Faster UTF-8 to UTF-16 span conversion ([ref]) (overlookmotel)
- 1bfc459 ast/estree: Pre-allocate `CodeBuffer` for JSON output ([ref]) (overlookmotel)

### Refactor

- 7427900 ast: Re-order `ExportDefaultDeclaration` fields ([ref]) (overlookmotel)
- b09249c ast/estree: Rename serializers and serialization methods ([ref]) (overlookmotel)
- 55ed1df ast/estree: Shorten `ESTree` impls for enums ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

- 611b029 ast: [**BREAKING**] Remove `AstBuilder::copy` ([ref]) (Dunqing)

### Features


### Bug Fixes

- 72bab88 ast/estree: Remove unused TS type def for `WithClause` ([ref]) (overlookmotel)

### Documentation

- d4d01c3 ast: Correct and improve docs for `get_identifier` methods on JSX types ([ref]) (overlookmotel)
- 70726e9 ast: Docs for `AstBuilder` `*_with_*` methods list extra field names, not field types ([ref]) (overlookmotel)

### Refactor

- 97cc1c8 ast: Remove `TSLiteral::NullLiteral` (replaced by `TSNullKeyword`) ([ref]) (Boshen)
- 46b9151 ast/estree: Simplify serializer for `BindingProperty` ([ref]) (overlookmotel)
- 2e2823b ast/estree: Define custom ESTree serializers on struct fields via meta types ([ref]) (overlookmotel)
- 3236fe4 ast/estree: Simplify serializing `FormalParameters` ([ref]) (overlookmotel)

## [0.51.0] - 2025-02-15

- 21a9476 ast: [**BREAKING**] Remove `TSLiteral::RegExpLiteral` ([ref]) (Dunqing)

- 9091387 ast: [**BREAKING**] Remove `TSType::TSQualifiedName` ([ref]) (Dunqing)

### Features


### Bug Fixes

- 38f81af ast/estree: Order fields same as Acorn ([ref]) (overlookmotel)
- 67f8932 ast/estree: `CatchParameter` do not include `type` and `Span` twice ([ref]) (overlookmotel)
- 1b02fe0 ast/estree: `FormalParameter` do not include `Span` twice ([ref]) (overlookmotel)
- d3b5fb0 ast/estree: Fix TS type for `AssignmentTargetPropertyIdentifier` ([ref]) (overlookmotel)
- d8d80a9 ast/estree: Fix TS types for `BigIntLiteral` and `RegExpLiteral` ([ref]) (overlookmotel)
- 15f23f1 napi/parser: Utf16 span for module record ([ref]) (hi-ogawa)
- 9edfb1d napi/parser: Fix unicode comment panic ([ref]) (hi-ogawa)

### Documentation

- 896d770 ast: Add missing docs and fix broken code for assignment targets ([ref]) (camchenry)

### Refactor

- 08b2d80 ast/estree: Define TS types for extra fields on converters ([ref]) (overlookmotel)
- 6c5a435 ast/estree: Define types for `#[estree(add_fields)]` converters ([ref]) (overlookmotel)

## [0.50.0] - 2025-02-12

- d9189f1 ast: [**BREAKING**] Remove `PrivateInExpression::operator` field ([ref]) (overlookmotel)

### Bug Fixes

- 22d93be ast: Estree compat `AssignmentTargetPropertyIdentifier` ([ref]) (hi-ogawa)
- cd2e199 ast/estree: Fix serializing `RegExpLiteral` ([ref]) (overlookmotel)
- f705c64 ast/estree: Serialize `PrivateInExpression` as `BinaryExpression` ([ref]) (hi-ogawa)
- 2948804 ast/estree: Fix `ExportAllDeclaration` attributes ([ref]) (hi-ogawa)
- 2371dd4 ast/estree: Fix serializing import and export `attributes` ([ref]) (hi-ogawa)
- 2b47299 ast/estree: Fix serializing `RegExpLiteral` flags ([ref]) (overlookmotel)
- e75e1d2 ast/estree: Fix serializing `PrivateFieldExpression` ([ref]) (overlookmotel)
- fcb5490 ast/estree: Fix serializing `ImportExpression`s ([ref]) (overlookmotel)
- cac5545 ast/estree: Fix serializing `BigInt`s ([ref]) (overlookmotel)
- 9427007 ast/estree: Use `#[estree(append_to)]` for `TSModuleBlock` ([ref]) (overlookmotel)

### Documentation

- 11829bf ast: Improve and reformat doc comments ([ref]) (overlookmotel)

### Refactor

- cb3240c ast/estree: Remove redundant `ts_type` ([ref]) (hi-ogawa)
- eef8874 ast/estree: Re-arrange and comment custom serialization code ([ref]) (overlookmotel)
- 8db4727 ast/estree: Remove serialization wrapper ([ref]) (overlookmotel)

### Styling

- 50a87c2 ast: Reformat `#[estree]` attribute ([ref]) (overlookmotel)

## [0.49.0] - 2025-02-10

- bbb075d ast: [**BREAKING**] Name `AstBuilder` enum builders after variant name not type name ([ref]) (overlookmotel)

- b7ff7e1 span: [**BREAKING**] Export `ContentEq` trait from root of `oxc_span` crate ([ref]) (overlookmotel)

### Features

- c940826 ast_tools: Get extra params for visitor methods from `#[visit(args)]` attr ([ref]) (overlookmotel)
- f2d28f3 transformer: Support for transforming legacy decorator ([ref]) (Dunqing)

### Bug Fixes

- 1daa8fe ast: Estree compat `AssignmentTargetPropertyProperty` ([ref]) (hi-ogawa)
- e0646d7 ast: Estree compat `ArrayAssignmentTarget` ([ref]) (hi-ogawa)
- d7802a7 ast: Serialize `ArrowFunctionExpression.body: FunctionBody | Expression` ([ref]) (Hiroshi Ogawa)
- 7e6a537 ast: Include `directives` in `body` ([ref]) (hi-ogawa)
- ec1d593 ast: Add missing estree props for `ArrowFunctionExpression` ([ref]) (camchenry)
- 8eccdec ast: Estree compat `CatchClause` ([ref]) (hi-ogawa)
- 2ee1d6c ast: Estree compat `Property` ([ref]) (hi-ogawa)
- 801d78e ast: Estree compat `UnaryExpression` ([ref]) (hi-ogawa)
- a2883b1 ast: Estree compat `Function` ([ref]) (hi-ogawa)
- a520986 ast: Estree compat `Program.sourceType` ([ref]) (Hiroshi Ogawa)
- e30cf6a ast: Estree compat `MemberExpression` ([ref]) (Hiroshi Ogawa)
- 315fec6 ast: Fix lifetimes on custom `Serialize` impls ([ref]) (overlookmotel)
- 0c55dd6 ast: Serialize `Function.params` like estree ([ref]) (Hiroshi Ogawa)
- 9a5a926 ecmascript: Fix may_have_side_effects for binary expressions ([ref]) (sapphi-red)

### Performance

- fcfc274 ast: Assume `serde_json` output is valid UTF8 string ([ref]) (overlookmotel)

### Documentation

- 705208b ast: Do not include `r#` prefix in doc comments for `AstBuilder` methods ([ref]) (overlookmotel)

### Refactor

- 0929320 ast: Add `NULL` value for serializing null types ([ref]) (camchenry)
- a1ca2eb ast: Support `#[estree(ts_alias)]` attr on enums and use it on `RegExpPattern` and `RegExpFlags` ([ref]) (overlookmotel)
- 515eb52 ast: Shorten code for `impl Serialize for Elision` ([ref]) (overlookmotel)
- 640db88 ast: Introduce `#[estree(ts_alias)]` attr and use it on `Elision` ([ref]) (overlookmotel)
- a6884e4 ast: Simplify serializing literal types ([ref]) (overlookmotel)
- c58f785 ast: Simplify serializing `SourceType` ([ref]) (overlookmotel)
- 647a288 ast: Rename `#[estree(add_entry)]` to `#[estree(add_fields)]` ([ref]) (overlookmotel)
- cbb4e9c ast: Generated `Serialize` impls flatten struct fields ([ref]) (overlookmotel)
- 5cb8466 ast: Estree `via` on struct fields implement `From` ([ref]) (overlookmotel)
- 223eb8d ast: Override TS type defs with `#[estree(custom_ts_def)]` attribute on type ([ref]) (overlookmotel)
- a36bc5f ast: Generate `Visit` methods in order of type definitions ([ref]) (overlookmotel)
- 893339d ast: Record plural names in `#[plural]` attr ([ref]) (overlookmotel)
- 5f5188c ast: Shorten generated code for `GetSpan` ([ref]) (overlookmotel)
- 571fb70 ast: Derive `ContentEq` on literal types ([ref]) (overlookmotel)
- 04786ac ast: Use `=` syntax for `#[scope]` attrs ([ref]) (overlookmotel)
- 6628e1d ast: Move `#[estree(skip)]` to types ([ref]) (overlookmotel)
- 3407d47 ast: Move `#[clone_in(default)]` to types ([ref]) (overlookmotel)
- 6839433 ast: Communicate type of `RegExpFlags` to `oxc_ast_tools` with alias type ([ref]) (overlookmotel)
- abfe5bf ast: Shorten generated code for numbers ([ref]) (overlookmotel)
- f6f92db ast: Re-order generated code ([ref]) (overlookmotel)
- f69de07 ast: Remove unneeded lint attrs from generated code ([ref]) (overlookmotel)
- 6d1e1d8 ast: Make generated code consistent ([ref]) (overlookmotel)
- a5bdf32 ast_tools: Re-vamp `oxc_ast_tools` ([ref]) (overlookmotel)
- 768ad4f syntax: Add `#[ast]` attr to semantic ID types ([ref]) (overlookmotel)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Features

- d553318 minifier: Complete `MangleIf` ([ref]) (Boshen)
- e353a01 minifier: Compress `a != null ? a.b : undefined` to `a?.b` ([ref]) (sapphi-red)

### Documentation

- 57b7ca8 ast: Add documentation for all remaining JS AST methods ([ref]) (Cam McHenry)
- b00b8c8 ast: Correct documentation for `JSXExpression::EmptyExpression`  ([ref]) (Dunqing)
- c63291a ast: Add more docs for JS expressions, declarations, and module AST types ([ref]) (Cam McHenry)
- fb5b1fa ast: Reformat `AstBuilder` doc comments ([ref]) (overlookmotel)

### Refactor

- 0568210 ast: Remove excess line breaks from generated code ([ref]) (overlookmotel)
- 30eec26 ast: Make generated code for `Visit` more understandable ([ref]) (overlookmotel)
- d4eee50 ast: Comments for enums with no `AstKind` in generated code for `Visit` trait ([ref]) (overlookmotel)
- 87a7711 ast: Shorten generated code for `VisitMut` ([ref]) (overlookmotel)
- 70ad879 ast: Remove unnecessary lint from generated code for `AstKind` ([ref]) (overlookmotel)
- beeda9a ast: Alter comments in generated `Visit` trait ([ref]) (overlookmotel)
- 8cf9d34 ast: Rename `#[estree(type)]` attr on struct fields to `#[estree(ts_type)]` ([ref]) (overlookmotel)
- a316b10 ast: Rename `#[estree(type)]` attr on types to `#[estree(rename)]` ([ref]) (overlookmotel)
- a861d93 minifier: Port esbuild's `mangleStmts` ([ref]) (Boshen)

## [0.48.1] - 2025-01-26

### Features

- b7f13e6 ast: Implement utf8 to utf16 span converter ([ref]) (Boshen)
- e0117db minifier: Replace `const` with `let` for non-exported read-only variables ([ref]) (sapphi-red)

## [0.48.0] - 2025-01-24

### Refactor

- 997859c ast: Align `#[estree(via)]` behavior ([ref]) (sapphi-red)
- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)

## [0.47.0] - 2025-01-18

- 19d3677 ast: [**BREAKING**] Always return `Array<ImportDeclarationSpecifier>` for `ImportDeclaration.specifiers` ([ref]) (sapphi-red)

- 7066d1c ast, span, syntax, regular_expression: [**BREAKING**] Remove `ContentHash` ([ref]) (overlookmotel)

### Features

- a6d71f8 ast: Add `AstKind::ty` method ([ref]) (overlookmotel)

### Bug Fixes

- 855c839 codegen: Shorthand assignment target identifier consider mangled names ([ref]) (Boshen)

### Performance

- 3fff7d2 span: Align `Span` same as `usize` ([ref]) (overlookmotel)

### Refactor

- ac05134 allocator: `String` type ([ref]) (overlookmotel)
- fcbca32 ast: Rename `#[estree(with)]` to `#[estree(via)]` ([ref]) (overlookmotel)
- 007e8c0 ast, regular_expression: Shorten `ContentEq` implementations ([ref]) (overlookmotel)

## [0.46.0] - 2025-01-14

- 7eb6ccd ast: [**BREAKING**] Remove unused and not useful `ContentHash` ([ref]) (Boshen)

### Features


## [0.45.0] - 2025-01-11

- 7f69561 ast: [**BREAKING**] `oxc_ast` do not export `BigUint` ([ref]) (overlookmotel)

- d8b27af ast: [**BREAKING**] No unneccesary trailing underscores on `AstBuilder` method names ([ref]) (overlookmotel)

- 5106088 ast: [**BREAKING**] Remove `FromIn<Expression> for Statement` ([ref]) (overlookmotel)

### Features

- 3212bcd ast_tools: Ignore `raw` field of `NumericLiteral` and `StringLiteral` in `ContentEq` ([ref]) (Boshen)
- 8d52cd0 minifier: Merge assign expression in conditional expression ([ref]) (sapphi-red)
- e84f267 minifier: Compress more property keys ([ref]) (Boshen)
- ccdc039 minifier: Always put literals on the rhs of equal op `1==x` => `x==1` ([ref]) (Boshen)
- 213364a minifier: Minimize `if (x) if (y) z` -> `if (x && y) z` ([ref]) (Boshen)
- fef0b25 minifier: Collapse `var` into for loop initializer ([ref]) (Boshen)

### Bug Fixes

- 97a7992 ast: Fix `ContentEq` and `ContentHash` impls for literal types ([ref]) (overlookmotel)

### Documentation

- c8e4843 ast: Fix doc comment ([ref]) (overlookmotel)

### Refactor

- b29655f ast: Rearrange impls for literal types in same order as they are defined ([ref]) (overlookmotel)
- 0db2a22 ast: `AstBuilder` enum builder methods use `alloc_*` methods ([ref]) (overlookmotel)
- aea9551 ast: Simplify `get_identifier_reference` of `TSType` and `TSTypeName` ([ref]) (Dunqing)

## [0.44.0] - 2024-12-25

- ad2a620 ast: [**BREAKING**] Add missing `AssignmentTargetProperty::computed` ([ref]) (Boshen)

### Features

- c2daa20 ast: Add `Expression::into_inner_expression` ([ref]) (overlookmotel)

### Bug Fixes


## [0.43.0] - 2024-12-21

### Features

- 63a95e4 ast: Add `AstBulder::move_property_key` ([ref]) (overlookmotel)

### Performance

- c0dd3f8 ast: `move_expression` and `move_statement` produce dummy with no span ([ref]) (overlookmotel)

### Documentation

- df5c341 ast: Improve docs for `AstBuilder::move_*` methods ([ref]) (overlookmotel)

## [0.42.0] - 2024-12-18

### Features

- 8b7c5ae ast: Add `AstBuilder::atom_from_cow` ([ref]) (overlookmotel)
- c30a982 span: Add `impl From<ArenaString> for Atom` ([ref]) (overlookmotel)
- 6bc530d transformer/class-properties: Transform super call expression that is inside static prop initializer ([ref]) (Dunqing)

### Bug Fixes

- 3659e6d cfg: Include export default code in CFG instructions ([ref]) (Jan Olaf Martin)

### Performance

- a5f04a7 ast: Faster `Comment::is_jsdoc` ([ref]) (overlookmotel)

### Documentation

- e49de81 ast: Document `Expression::is_*` methods ([ref]) (overlookmotel)

### Refactor

- beb982a ast: Use exhaustive match for `Argument` to `ArrayExpressionElement` conversion ([ref]) (overlookmotel)
- 3858221 global: Sort imports ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.41.0] - 2024-12-13

- fb325dc ast: [**BREAKING**] `span` field must be the first element ([ref]) (Boshen)

- 96a26d3 ast: [**BREAKING**] Rename `is_strict` methods to `has_use_strict_directive` ([ref]) (overlookmotel)

### Features

- 8991f33 ast: Add `visit_span` to `Visit` and `VisitMut` ([ref]) (overlookmotel)
- f7900ab ast: Add `ArrowFunctionExpression::has_use_strict_directive` method ([ref]) (overlookmotel)

### Refactor


## [0.40.0] - 2024-12-10

- 72eab6c parser: [**BREAKING**] Stage 3 `import source` and `import defer` ([ref]) (Boshen)

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Features

- 7dcf6b4 ast, transformer: Add `AstBuilder::use_strict_directive` method ([ref]) (overlookmotel)
- bd9d38a linter: Implement eslint:yoda ([ref]) (tbashiyy)

### Bug Fixes

- 2179b93 estree: Make type of `BigIntLiteral::raw` prop in ESTree AST optional ([ref]) (overlookmotel)
- cbba26c estree: `raw: null` in ESTree AST for generated `NullLiteral`s ([ref]) (overlookmotel)
- 1d59fc8 estree: `raw: null` in ESTree AST for generated `BooleanLiteral`s ([ref]) (overlookmotel)

### Refactor

- 98afe65 ast: `AstBuilder` extra methods use `SPAN` ([ref]) (overlookmotel)
- 8993e89 ast: Shorten code ([ref]) (overlookmotel)
- 746c8aa ast: Rename vars ([ref]) (overlookmotel)

### Styling

- 0c9cc48 ast: Import `Atom` ([ref]) (overlookmotel)

## [0.39.0] - 2024-12-04

- b0e1c03 ast: [**BREAKING**] Add `StringLiteral::raw` field ([ref]) (Boshen)

### Features


## [0.38.0] - 2024-11-26

### Features

- eb70219 ast: Derive `GetAddress` on all enum types ([ref]) (overlookmotel)

## [0.37.0] - 2024-11-21

- f059b0e ast: [**BREAKING**] Add missing `ChainExpression` from `TSNonNullExpression` ([ref]) (Boshen)

- 41a0e60 ast: [**BREAKING**] Remove `impl GetAddress for Function` ([ref]) (overlookmotel)

- 44375a5 ast: [**BREAKING**] Rename `TSEnumMemberName` enum variants ([ref]) (overlookmotel)

### Features

- 39afb48 allocator: Introduce `Vec::from_array_in` ([ref]) (overlookmotel)
- 897d3b1 ast: Serialize StringLiterals to ESTree without `raw` ([ref]) (ottomated)
- 224775c transformer: Transform object rest spread ([ref]) (Boshen)
- 885e37f transformer: Optional Chaining ([ref]) (Boshen)

### Bug Fixes


### Performance

- c84e892 ast: `AstBuilder::vec1` use `Vec::from_array_in` ([ref]) (overlookmotel)

### Documentation

- f0affa2 ast: Improve docs examples for `PropertyDefinition` ([ref]) (overlookmotel)
- 740ba4b ast: Correct doc comment for `StringLiteral` ([ref]) (overlookmotel)

### Refactor

- de472ca ast: Move `StringLiteral` definition higher up ([ref]) (overlookmotel)
- d3d58f8 ast: Remove `inherit_variants!` from `TSEnumMemberName` ([ref]) (overlookmotel)

### Styling

- 10cdce9 ast: Add line break ([ref]) (overlookmotel)

## [0.36.0] - 2024-11-09

- b11ed2c ast: [**BREAKING**] Remove useless `ObjectProperty::init` field ([ref]) (Boshen)

- 0e4adc1 ast: [**BREAKING**] Remove invalid expressions from `TSEnumMemberName` ([ref]) (Boshen)

- 092de67 types: [**BREAKING**] Append `rest` field into `elements` for objects and arrays to align with estree ([ref]) (ottomated)

- d1d1874 ast: [**BREAKING**] Change `comment.span` to real position that contain `//` and `/*` ([ref]) (Boshen)

- 843bce4 ast: [**BREAKING**] `IdentifierReference::reference_id` return `ReferenceId` ([ref]) (overlookmotel)

### Features

- cc8a191 ast: Methods on AST nodes to get `scope_id` etc ([ref]) (overlookmotel)
- dc0215c ast_tools: Add #[estree(append_to)], remove some custom serialization code ([ref]) (ottomated)
- 9d6cc9d estree: ESTree compatibility for all literals ([ref]) (ottomated)

### Bug Fixes


### Refactor

- d27e14f ast: `AstKind::as_*` methods take `self` ([ref]) (overlookmotel)
- fac5042 ast: Use `scope_id` etc methods ([ref]) (overlookmotel)

## [0.35.0] - 2024-11-04

- f543a8d ast: [**BREAKING**] Remove `AstBuilder::*_from_*` methods ([ref]) (overlookmotel)

### Features

- 854870e ast: Label AST fields with #[ts] ([ref]) (ottomated)
- ce5b609 ast: Remove explicit untagged marker on enums ([ref]) (ottomated)
- 9725e3c ast_tools: Add #[estree(always_flatten)] to Span ([ref]) (ottomated)
- fbc297e ast_tools: Move tsify custom types to estree attribute macro ([ref]) (ottomated)
- 169fa22 ast_tools: Default enums to rename_all = "camelCase" ([ref]) (ottomated)
- 6516f9e codegen: Print inline legal comments ([ref]) (Boshen)
- 1e2f012 linter: Add `oxc/no-map-spread` ([ref]) (DonIsaac)

### Bug Fixes

- 0601271 ast: Fix `StaticMemberExpression.get_first_object` ([ref]) (tomoya yanagibashi)
- f5a7134 linter/no-unused-vars: False positive for discarded reads within sequences ([ref]) (DonIsaac)
- caaf00e parser: Fix incorrect parsed `TSIndexSignature` ([ref]) (Boshen)

### Performance

- 6ca01b9 ast: Reduce size of `Comment` ([ref]) (overlookmotel)

### Refactor

- b0211a1 ast: `StaticMemberExpression::get_first_object` use loop instead of recursion ([ref]) (overlookmotel)
- fc07458 ast: Move custom types `.d.ts` file ([ref]) (overlookmotel)
- c41c013 ast: Rename lifetime ([ref]) (overlookmotel)
- 4cf0085 ast_tools: Reorder imports in generated code ([ref]) (overlookmotel)
- 4688a06 transformer: Use `*_with_scope_id` builder methods where possible ([ref]) (overlookmotel)
- df3b089 transformer/react-refresh: Use `StatementInjector` to insert statements ([ref]) (Dunqing)

## [0.34.0] - 2024-10-26

### Features

- 1145341 ast_tools: Output typescript to a separate package ([ref]) (ottomated)
- 0d0bb17 transformer: Complete the async-to-generator plugin ([ref]) (Dunqing)

### Bug Fixes

- a47c70e minifier: Fix remaining runtime bugs ([ref]) (Boshen)

### Documentation

- 6eeb0e6 ast: Mention typescript-eslint, field ordering and shape ([ref]) (Boshen)

### Refactor

- 3e7507f ast_tools: Reduce macro usage ([ref]) (overlookmotel)
- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

### Styling

- 262b2ed ast: Move crate doc comment to top of file ([ref]) (overlookmotel)

## [0.33.0] - 2024-10-24

- 718ccde ast: [**BREAKING**] Remove unused `new` methods ([ref]) (overlookmotel)

- 4d2d214 ast, transformer: [**BREAKING**] Remove `StringLiteral::new` method ([ref]) (overlookmotel)

- a1ca964 ast, parser: [**BREAKING**] Remove `NumericLiteral::new` method ([ref]) (overlookmotel)

- aeaa27a ast, parser, transformer, traverse: [**BREAKING**] Remove `BindingIdentifier::new` methods ([ref]) (overlookmotel)

- ecc9151 ast, parser, transformer, traverse: [**BREAKING**] Remove `IdentifierReference::new` methods ([ref]) (overlookmotel)

- c91ffbc ast, transformer: [**BREAKING**] Remove `IdentifierName::new` method ([ref]) (overlookmotel)

- 2bee4e2 ast, transformer: [**BREAKING**] Remove `BlockStatement::new` methods ([ref]) (overlookmotel)

- 1248557 ast: [**BREAKING**] Remove `AstKind::FinallyClause` ([ref]) (Boshen)

- 202c7f6 ast: [**BREAKING**] Remove `AstKind::ExpressionArrayElement` and `AstKind::ClassHeritage` ([ref]) (Boshen)

### Features

- 78fee6e ast: Add `AstBuilder::*_with_scope_id` etc methods ([ref]) (overlookmotel)
- b2f3040 ast: Add `GetAddress` trait ([ref]) (Dunqing)

### Bug Fixes

- 53049fe wasm: Remove type defs for `ArrayExpressionElement` and `Elision` ([ref]) (overlookmotel)

### Documentation

- 63ce9be ast: Enable crate-wide warnings on missing doc comments ([ref]) (DonIsaac)
- 91651e0 ast: Fix comment for `ClassElement::r#static` ([ref]) (overlookmotel)
- c916505 ast: Fix comment of `ClassElement::r#static` ([ref]) (_Kerman)
- 46720be ast: Improve formatting of `AstBuilder` doc comments ([ref]) (overlookmotel)
- a7dd5aa ast: Enforce doc comments on AST node methods ([ref]) (DonIsaac)
- 8d27e2d ast: Enforce doc comments on generated ASTBuilder methods ([ref]) (DonIsaac)
- bad8770 ast: Enforce doc comments on JSX nodes, literal nodes, and comments ([ref]) (DonIsaac)

### Refactor

- ab8aa2f allocator: Move `GetAddress` trait into `oxc_allocator` ([ref]) (overlookmotel)
- b66ae2e ast: Move `impl GetAddress for Statement` ([ref]) (overlookmotel)
- 0e9b695 ast: Change `plain_function` to accept `FunctionBody` as a required parameter ([ref]) (Dunqing)
- 85e69a1 ast_tools: Add line breaks to generated code for `ESTree` derive ([ref]) (overlookmotel)
- ad8e293 ast_tools: Shorten generated code for `impl Serialize` ([ref]) (overlookmotel)
- 9ba2b0e ast_tools: Move `#[allow]` attrs to top of generated files ([ref]) (overlookmotel)
- 11458a5 ast_tools: Shorten generated code by avoiding `ref` in matches ([ref]) (overlookmotel)

## [0.32.0] - 2024-10-19

- 5200960 oxc: [**BREAKING**] Remove passing `Trivias` around ([ref]) (Boshen)

- 2808973 ast: [**BREAKING**] Add `Program::comments` ([ref]) (Boshen)

### Features

- 6f22538 ecmascript: Add `ToBoolean`, `ToNumber`, `ToString` ([ref]) (Boshen)
- 590925a minifier: Finish implementing folding array expressions ([ref]) (camc314)
- e310e52 parser: Generate `Serialize` impls in ast_tools ([ref]) (ottomated)
- b5b0af9 regular_expression: Support RegExp Modifiers ([ref]) (leaysgur)

### Bug Fixes

- 02bfbfe codegen: Preserve parenthesis for `ChainExpression` ([ref]) (Dunqing)
- a71e8a0 minifier: Preserve init variable declarations when removing `for` statements during DCE ([ref]) (magic-akari)
- 834ee2a semantic: `TSConditionalType` scope enter/exit locations ([ref]) (DonIsaac)

### Refactor

- 073b02a ast: Type params field before params in TS function declaration types ([ref]) (overlookmotel)
- 458f8f3 ast_tools: Consistent comments on `AstBuilder` methods ([ref]) (overlookmotel)

## [0.31.0] - 2024-10-08

- 01b878e parser: [**BREAKING**] Use `BindingIdentifier` for `namespace` declaration names ([ref]) (DonIsaac)

- 5a73a66 regular_expression: [**BREAKING**] Simplify public APIs ([ref]) (leaysgur)

### Features

- 9e62396 syntax_operations: Add crate `oxc_ecmascript` ([ref]) (Boshen)

### Refactor

- acab777 regular_expression: Misc fixes ([ref]) (leaysgur)

## [0.30.2] - 2024-09-27

### Features

- 60c52ba ast: Allow passing span to `void_0` method ([ref]) (Dunqing)
- 28da771 transformer: Do not transform `**` with bigint literals ([ref]) (Boshen)

### Bug Fixes

- b1af73d semantic: Do not create a `global` symbol for `declare global {}` ([ref]) (DonIsaac)

### Refactor

- 1fc80d1 ast: Move all ts ast related impl methods to `ast_impl` ([ref]) (Dunqing)

## [0.30.1] - 2024-09-24

### Documentation

- 5a0d17c ast: Document more AST nodes ([ref]) (DonIsaac)
- 1abfe8f semantic: Document `SymbolTable` ([ref]) (DonIsaac)

## [0.30.0] - 2024-09-23

- 033b907 ast: [**BREAKING**] Apply `#[non_exhaustive]`, must use `AstBuilder` ([ref]) (Boshen)

### Features

- ae89145 ast: Revert `#[non_exhaustive]` change ([ref]) (Boshen)
- e8bf30a ast: Add `Comment::real_span` ([ref]) (Boshen)
- bcdbba3 codegen: Print jsdoc comments that are attached to statements and class elements ([ref]) (Boshen)
- 4a62703 isolated-declarations: Handle `export` in the `namespace` correctly ([ref]) (Dunqing)
- 3bf7b24 linter: Make `typescript/no-duplicate-enum-values` a `correctness` rule ([ref]) (DonIsaac)
- 8e7556f parser: Calculate leading and trailing position for comments ([ref]) (Boshen)
- 65c337a prettier: Improve ts compatibility ([ref]) (Alexander S.)
- 6d9ccdd prettier: Support TSMappedType ([ref]) (Alexander S.)
- b5ac5a6 prettier: Support TSModuleDeclaration ([ref]) (Alexander S.)

### Bug Fixes

- 66e919e ast: Correct TS types for JSX ([ref]) (overlookmotel)
- 0d10521 ast: Serialize `JSXMemberExpressionObject` to estree ([ref]) (overlookmotel)
- a822c9d ast: Serialize `JSXElementName` to estree ([ref]) (Boshen)
- 8780c54 isolated-declarations: Do not union a undefined when the param type is any or unknown ([ref]) (Dunqing)

### Documentation

- acc2d16 ast: Document most TypeScript AST nodes ([ref]) (DonIsaac)
- 47c2faa ast: Document TryStatement and related nodes ([ref]) (DonIsaac)

### Refactor

- f4fac0f ast: Remove `.iter()` where not needed ([ref]) (camchenry)
- 6dd6f7c ast: Change `Comment` struct ([ref]) (Boshen)
- 7caae5b codegen: Add `GetSpan` requirement to `Gen` trait ([ref]) (Boshen)
- 1c1353b transformer: Use AstBuilder instead of using struct constructor ([ref]) (Boshen)

## [0.29.0] - 2024-09-13

- c3dd2a0 ast: [**BREAKING**] Revert: reduce byte size of `TaggedTemplateExpression::quasi` by `Boxing` it ([ref]) ([ref]) (overlookmotel)

### Features

- 953fe17 ast: Provide `NONE` type for AST builder calls ([ref]) (overlookmotel)

### Performance


## [0.28.0] - 2024-09-11

- afc4548 ast: [**BREAKING**] Educe byte size of `TaggedTemplateExpression::quasi` by `Boxing` it ([ref]) (Boshen)

- 7415e85 ast: [**BREAKING**] Reduce byte size of `TSImportType::attributes` by `Box`ing it ([ref]) (Boshen)

- ee4fb42 ast: [**BREAKING**] Reduce size of `WithClause` by `Box`ing it ([ref]) (Boshen)

### Features

- 2da5ad1 ast: Add `JSXElementName::get_identifier` method ([ref]) (overlookmotel)
- 68c3cf5 minifier: Fold `void 1` -> `void 0` ([ref]) (Boshen)
- c6bbf94 minifier: Constant fold unary expression ([ref]) (Boshen)

### Bug Fixes

- 28b934c coverage: Apply `always_strict` to test262 and typescript per the specifcation ([ref]) (Boshen)
- 0511d55 regular_expression: Report more MayContainStrings error in (nested)class ([ref]) (leaysgur)

### Performance


### Refactor

- 14ee086 ast: Inline `AstKind::as_*` methods ([ref]) (overlookmotel)
- 2da42ef regular_expression: Improve AST docs with refactoring may_contain_strings ([ref]) (leaysgur)- 26d9235 Enable clippy::ref_as_ptr  ([ref]) (夕舞八弦)

## [0.27.0] - 2024-09-06

- cba93f5 ast: [**BREAKING**] Add `ThisExpression` variants to `JSXElementName` and `JSXMemberExpressionObject` ([ref]) (overlookmotel)

- 87c5df2 ast: [**BREAKING**] Rename `Expression::without_parentheses` ([ref]) (overlookmotel)

### Features

- 90facd3 ast: Add `ContentHash` trait; remove noop `Hash` implementation from `Span` ([ref]) (rzvxa)
- 23285f4 ast: Add `ContentEq` trait. ([ref]) (rzvxa)
- 59abf27 ast, parser: Add `oxc_regular_expression` types to the parser and AST. ([ref]) (rzvxa)
- 68a1c01 ast_tools: Add dedicated `Derive` trait. ([ref]) (rzvxa)
- 62f7fff semantic: Check for non-declared, non-abstract object accessors without bodies ([ref]) (DonIsaac)
- 5407143 semantic: Check for non-declared, non-abstract class accessors without bodies ([ref]) (DonIsaac)
- cedf7a4 xtask: Impl `as_ast_kind` method for each variant ([ref]) (IWANABETHATGUY)

### Bug Fixes

- 0df1d9d ast, codegen, linter: Panics in fixers. ([ref]) (rzvxa)- b96bea4 Add back lifetime ([ref]) (IWANABETHATGUY)

### Documentation

- 64db1b4 ast: Clarify docs for `RegExpPattern` ([ref]) (overlookmotel)

### Refactor

- a43e951 ast: Use loop instead of recursion ([ref]) (overlookmotel)
- 2224cc4 ast: Renumber `JSXMemberExpressionObject` discriminants ([ref]) (overlookmotel)
- a952c47 ast: Use loop not recursion ([ref]) (overlookmotel)
- d9d7e7c ast: Remove `IdentifierName` from `TSThisParameter` ([ref]) (overlookmotel)
- ccc8a27 ast, ast_tools: Use full method path for generated derives trait calls. ([ref]) (rzvxa)
- fdb8857 linter: Use "parsed pattern" in `no_div_regex` rule. ([ref]) (rzvxa)
- b47aca0 syntax: Use `generate_derive` for `CloneIn` in types outside of `oxc_ast` crate. ([ref]) (rzvxa)

## [0.26.0] - 2024-09-03

- 1aa49af ast: [**BREAKING**] Remove `JSXMemberExpressionObject::Identifier` variant ([ref]) (Dunqing)

- 32f7300 ast: [**BREAKING**] Add `JSXElementName::IdentifierReference` and `JSXMemberExpressionObject::IdentifierReference` ([ref]) (Dunqing)

- 234a24c ast: [**BREAKING**] Merge `UsingDeclaration` into `VariableDeclaration` ([ref]) (Kevin Deng 三咲智子)

- c100826 semantic: [**BREAKING**] Always create a scope for `for` statements ([ref]) (overlookmotel)

- d304d6f semantic: [**BREAKING**] Always create a scope for `CatchClause` ([ref]) (overlookmotel)

### Features

- 180b1a1 ast: Add `Function::name()` ([ref]) (DonIsaac)
- 5505749 ast: Add `accessibility` field to `AccessorProperty` ([ref]) (Dunqing)
- 49cd5db ast,parser: Add `definite` flag to `AccessorProperty` node ([ref]) (DonIsaac)
- c2fa725 ast,parser: Parse `TSTypeAnnotations` on `AccessorProperty` ([ref]) (DonIsaac)
- f81e8a1 linter: Add `oxc/no-async-endpoint-handlers` ([ref]) (DonIsaac)

### Bug Fixes

- 8ebc23f ast: Serialize `TSParenthesizedType` with camelCase ([ref]) (Kevin Deng 三咲智子)
- 8a17807 parser: Treat JSX element tags starting with `_` or `$` as `IdentifierReference`s ([ref]) (overlookmotel)

### Performance

- 292f217 ast: Optimize `JSXIdentifier::is_reference` ([ref]) (overlookmotel)

### Refactor

- c2d8c9e ast: Reduce allocations in `AstBuilder::move_assignment_target` ([ref]) (overlookmotel)
- 946c867 ast: Box `TSThisParameter` ([ref]) (overlookmotel)
- 960e1d5 ast: Rename `IdentifierReference::new_with_reference_id` ([ref]) (overlookmotel)
- f63b568 ast: Remove `#[non_exhaustive]` attr from `AstBuilder` ([ref]) (overlookmotel)
- d236554 parser: Move `JSXIdentifier` conversion code into parser ([ref]) (overlookmotel)

## [0.25.0] - 2024-08-23

- 78f135d ast: [**BREAKING**] Remove `ReferenceFlag` from `IdentifierReference` ([ref]) (Boshen)

- c4c08a7 ast: [**BREAKING**] Rename `IdentifierReference::reference_flags` field ([ref]) (overlookmotel)

- d262a58 syntax: [**BREAKING**] Rename `ReferenceFlag` to `ReferenceFlags` ([ref]) (overlookmotel)

- f88970b ast: [**BREAKING**] Change order of fields in CallExpression ([ref]) (Burlin)

### Features

- 714373d ast: `inherit_variants!` macro add `into_*` methods ([ref]) (overlookmotel)

### Bug Fixes

- 7f3129e ast: Correct code comment ([ref]) (overlookmotel)
- 1365feb transformer: Remove an `AstBuilder::copy` call for TS `AssignmentTarget` transform ([ref]) (overlookmotel)- b7db235 Comments gen regression ([ref]) (IWANABETHATGUY)

### Refactor

- cca7440 ast: Replace `AstBuilder::move_statement_vec` with `move_vec` ([ref]) (overlookmotel)
- 4012260 ast: `AstBuilder::move_identifier_reference` do not allocate empty string ([ref]) (overlookmotel)
- 96422b6 ast: Make AstBuilder non-exhaustive ([ref]) (DonIsaac)
- 4796ece transformer: TS annotations transform use `move_expression` ([ref]) (overlookmotel)

## [0.24.3] - 2024-08-18

### Features

- fd34640 traverse: Support `generate_uid_based_on_node` method in `TraverseCtx` ([ref]) (Dunqing)

### Bug Fixes

- c0b26f4 ast: Do not include `scope_id` fields in JSON AST ([ref]) (overlookmotel)
- 879a271 minifier: Do not join `require` calls for `cjs-module-lexer` ([ref]) (Boshen)
- 248a757 transformer/typescript: Typescript syntax within `SimpleAssignmentTarget` with `MemberExpressions` is not stripped ([ref]) (Dunqing)

### Documentation

- 47c9552 ast, ast_macros, ast_tools: Better documentation for `Ast` helper attributes. ([ref]) (rzvxa)

### Refactor

- 90d0b2b allocator, ast, span, ast_tools: Use `allocator` as var name for `Allocator` ([ref]) (overlookmotel)
- 1eb59d2 ast, isolated_declarations, transformer: Mark `AstBuilder::copy` as an unsafe function ([ref]) (overlookmotel)
- 8e8fcd0 ast_tools: Rename `oxc_ast_codegen` to `oxc_ast_tools`. ([ref]) (rzvxa)

## [0.24.2] - 2024-08-12

### Documentation

- 8827659 ast: More doc comments for JSX nodes ([ref]) (DonIsaac)

### Refactor

- 0ea697b ast, ast_codegen: `CloneIn` implementations now initialize semantic related cells with `Default` value. ([ref]) (rzvxa)
- ecfa124 ast_codegen: Add line break to generated code ([ref]) (overlookmotel)
- 096ac7b linter: Clean up jsx-a11y/anchor-is-valid ([ref]) (DonIsaac)

## [0.24.1] - 2024-08-10

### Bug Fixes

- fff9da3 ast, ast_codegen: Use `generate_derive` instead of visitable for generating span derives. ([ref]) (rzvxa)
- f5eeebd ast_macros: Raise compile error on invalid `generate_derive` input. ([ref]) (rzvxa)

### Refactor

- daa0b2e ast: `oxc_ast` crate re-export AST types from other crates ([ref]) (overlookmotel)
- d4a3be8 ast_codegen: Line breaks between types in layout assertions ([ref]) (overlookmotel)
- dbb5f4c ast_codegen: Remove unnecessary imports from generated files ([ref]) (overlookmotel)
- 2dea0ca ast_codegen: Consistent import order ([ref]) (overlookmotel)

## [0.24.0] - 2024-08-08

### Features

- 51c1ca0 ast: Derive `CloneIn` for AST types, using `generate_derive`. ([ref]) (rzvxa)
- e12bd1e ast: Allow conversion from TSAccessibility into &'static str ([ref]) (DonIsaac)
- fd2d9da ast: Improve `AstKind::debug_name` ([ref]) (DonIsaac)
- b3b7028 ast: Implement missing Clone, Hash, and Display traits for literals ([ref]) (DonIsaac)
- 54047e0 ast: `GetSpanMut` trait ([ref]) (overlookmotel)
- eae401c ast, ast_macros: Apply stable repr to all `#[ast]` enums ([ref]) (rzvxa)
- ec0b4cb ast_codegen: Add `derive_clone_in` generator. ([ref]) (rzvxa)
- 82e2f6b ast_codegen: Process AST-related `syntax` types. ([ref]) (rzvxa)
- 0c52c0d ast_codegen: Add alignment and size data to the schema. ([ref]) (rzvxa)
- 07607d3 ast_codegen, span: Process `Span` through ast_codegen ([ref]) (overlookmotel)
- 125c5fd ast_codegen, span: Process `SourceType` through ast_codegen. ([ref]) (rzvxa)
- eaddc8f linter: Add fixer for eslint/func_names ([ref]) (DonIsaac)

### Bug Fixes

- a40a217 parser: Parse `assert` keyword in `TSImportAttributes` ([ref]) (Boshen)

### Documentation

- c69ada4 ast: Improve AST node documentation ([ref]) (Rintaro Itokawa)

### Refactor

- 579b797 ast: Use type identifier instead of `CloneIn::Cloned` GAT. ([ref]) (rzvxa)
- 475266d ast: Use correct lifetimes for name-related methods ([ref]) (DonIsaac)
- 83b6ca9 ast: Add explicit enum discriminants. ([ref]) (rzvxa)
- ba70001 ast: Put `assert_layouts.rs` behind `debug_assertions` ([ref]) (rzvxa)
- 2218340 ast, ast_codegen: Use `generate_derive` for implementing `GetSpan` and `GetSpanMut` traits. ([ref]) (rzvxa)

### Testing

- 49d5196 ast: Fix `assert_layouts.rs` offset tests on 32bit platforms. ([ref]) (rzvxa)

## [0.23.1] - 2024-08-06

### Features

- fd2d9da ast: Improve `AstKind::debug_name` ([ref]) (DonIsaac)
- b3b7028 ast: Implement missing Clone, Hash, and Display traits for literals ([ref]) (DonIsaac)
- 54047e0 ast: `GetSpanMut` trait ([ref]) (overlookmotel)
- eae401c ast, ast_macros: Apply stable repr to all `#[ast]` enums ([ref]) (rzvxa)
- 0c52c0d ast_codegen: Add alignment and size data to the schema. ([ref]) (rzvxa)

### Bug Fixes

- a40a217 parser: Parse `assert` keyword in `TSImportAttributes` ([ref]) (Boshen)

### Documentation

- c69ada4 ast: Improve AST node documentation ([ref]) (Rintaro Itokawa)

### Refactor

- ba70001 ast: Put `assert_layouts.rs` behind `debug_assertions` ([ref]) (rzvxa)

### Testing

- 49d5196 ast: Fix `assert_layouts.rs` offset tests on 32bit platforms. ([ref]) (rzvxa)

## [0.23.0] - 2024-08-01

### Features

- 35654e6 codegen: Align operator precedence with esbuild ([ref]) (Boshen)
- b952942 linter: Add eslint/no-unused-vars (⭐ attempt 3.2) ([ref]) (DonIsaac)
- 85e8418 linter: Add react/jsx-curly-brace-presence ([ref]) (Don Isaac)

### Bug Fixes

- d5c4b19 parser: Fix enum member parsing ([ref]) (DonIsaac)

### Performance

- c9c38a1 parser: Support peeking over bytes ([ref]) (lucab)

### Documentation

- 0914e47 ast: Add doc comments to literal nodes ([ref]) (DonIsaac)
- c6a11be ast: Auto-generate doc comments for AstBuilder methods ([ref]) (DonIsaac)

## [0.22.1] - 2024-07-27

### Features

- 2477330 ast: Add `AstKind::TSExportAssignment` ([ref]) (Dunqing)
- aaee07e ast: Add `AstKind::AssignmentTargetPattern`, `AstKind::ArrayAssignmentTarget` and `AstKind::ObjectAssignmentTarget` ([ref]) (Dunqing)
- fd363d1 ast: Add AstKind::get_container_scope_id ([ref]) (DonIsaac)

### Bug Fixes

- 368112c ast: Remove `#[visit(ignore)]` from `ExportDefaultDeclarationKind`'s `TSInterfaceDeclaration` ([ref]) (Dunqing)

### Documentation

- f5f0ba8 ast: Add doc comments to more AST nodes ([ref]) (Don Isaac)

### Refactor

- 9c5d2f9 ast/builder: Use `Box::new_in` over `.into_in` ([ref]) (overlookmotel)

## [0.22.0] - 2024-07-23

- f68b659 ast: [**BREAKING**] Reorder fields of `ArrowFunctionExpression` ([ref]) (Dunqing)

### Features

- d345b84 ast: Add `#[ast]` attribute to non-visited AST types. ([ref]) (rzvxa)
- 3c0c709 linter: Add typescript-eslint/no-extraneous-class ([ref]) (Jaden Rodriguez)
- 68efcd4 linter/react-perf: Handle new objects and arrays in prop assignment patterns ([ref]) (DonIsaac)

### Bug Fixes

- aece1df ast: Visit `Program`s `hashbang` field first ([ref]) (overlookmotel)

### Performance
- a207923 Replace some CompactStr usages with Cows ([ref]) (DonIsaac)

### Refactor

- d213773 ast: Replace serde rename "lowercase" with "camelCase" ([ref]) (overlookmotel)
- abfccbd ast: Reduce `#[cfg_attr]` boilerplate in AST type defs ([ref]) (overlookmotel)
- 5f1c7ec ast: Rename the `visited_node` marker to `ast`. ([ref]) (rzvxa)
- 59aea73 ast: Scope is created only if CatchClause has param ([ref]) (Dunqing)
- 7a3e925 ast_codegen: Better visit marker parsing. ([ref]) (rzvxa)

## [0.21.0] - 2024-07-18

### Features

- af4dc01 ast: Align ts ast scope with typescript ([ref]) (Dunqing)
- 20cdb1f semantic: Align class scope with typescript ([ref]) (Dunqing)
- 92ee774 semantic: Add `ScopeFlags::CatchClause` for use in CatchClause ([ref]) (Dunqing)

### Bug Fixes

- e167ef7 codegen: Print parenthesis properly ([ref]) (Boshen)
- 1108f2a semantic: Resolve references to the incorrect symbol ([ref]) (Dunqing)

### Refactor

- 2c7bb9f ast: Pass final `ScopeFlags` into `visit_function` ([ref]) (overlookmotel)
- 3e099fe ast: Move `enter_scope` after `visit_binding_identifier` ([ref]) (Dunqing)
- aab7aaa ast/visit: Fire node events as the outermost one. ([ref]) (rzvxa)
- ace4f1f semantic: Update the order of `visit_function` and `Visit` fields in the builder to be consistent ([ref]) (Dunqing)
- 7f1addd semantic: Correct scope in CatchClause ([ref]) (Dunqing)
- 1458d81 visit: Add `#[inline]` to empty functions ([ref]) (overlookmotel)

## [0.20.0] - 2024-07-11

- 5731e39 ast: [**BREAKING**] Store span details inside comment struct ([ref]) (Luca Bruno)

### Features

- 67fe75e ast, ast_codegen: Pass the `scope_id` to the `enter_scope` event. ([ref]) (rzvxa)

### Bug Fixes

- 48947a2 ast: Put `decorators` before everything else. ([ref]) (rzvxa)

### Documentation

- bdcc298 ast: Update the note regarding the `ast_codegen` markers. ([ref]) (rzvxa)

### Refactor


## [0.19.0] - 2024-07-09

- b936162 ast/ast_builder: [**BREAKING**] Shorter allocator utility method names. ([ref]) (rzvxa)

### Features

- 485c871 ast: Allow conversion from `Expression` into `Statement` with `FromIn` trait. ([ref]) (rzvxa)

### Refactor


## [0.18.0] - 2024-07-09

- d347aed ast: [**BREAKING**] Generate `ast_builder.rs`. ([ref]) (rzvxa)

### Features

- 2f53bdf semantic: Check for abstract ClassElements in non-abstract classes ([ref]) (DonIsaac)
- c4ee9f8 semantic: Check for abstract initializations and implementations ([ref]) (Don Isaac)

## [0.17.2] - 2024-07-08

### Features

- e386b62 semantic: Check for invalid type import assignments ([ref]) (DonIsaac)

## [0.17.1] - 2024-07-06

### Bug Fixes

- aa585d3 ast_codegen, ast: Visit `ExpressionArrayElement` as `Expression`. ([ref]) (rzvxa)

### Refactor

- 8fa98e0 ast: Inline trivial functions and shorten code ([ref]) (overlookmotel)

## [0.17.0] - 2024-07-05

- e32b4bc ast: [**BREAKING**] Store trivia comments in a sorted slice ([ref]) (Luca Bruno)

- 1df6ac0 ast: [**BREAKING**] Rename `visit_enum_memeber` to `visit_ts_enum_member`. ([ref]) (rzvxa)

- 4a0eaa0 ast: [**BREAKING**] Rename `visit_enum` to `visit_ts_enum_declaration`. ([ref]) (rzvxa)

- c98d8aa ast: [**BREAKING**] Rename `visit_arrow_expression` to `visit_arrow_function_expression`. ([ref]) (rzvxa)

### Features

- 1854a52 ast_codegen: Introduce the `#[span]` hint. ([ref]) (rzvxa)
- 7538af1 ast_codegen: Add visit generator ([ref]) (rzvxa)

### Bug Fixes

- 05a047c isolated-declarations: Method following an abstract method gets dropped ([ref]) (Dunqing)

### Refactor

- b51f75b ast_codegen: No longer outputs discard variable for empty visitors. ([ref]) (rzvxa)

## [0.16.3] - 2024-07-02

### Features

- b257d53 linter: Support report `@typescript-eslint/consistent-type-imports` ([ref]) (mysteryven)

### Bug Fixes

- d995f94 semantic: Resolve reference incorrectly when a parameter references a parameter that hasn't been defined yet ([ref]) (Dunqing)

### Refactor

- 0fe22a8 ast: Reorder fields to reflect their visit order. ([ref]) (rzvxa)

## [0.16.2] - 2024-06-30

### Features

- dc6d45e ast,codegen: Add `TSParenthesizedType` and print type parentheses correctly ([ref]) (Boshen)

## [0.16.1] - 2024-06-29

### Bug Fixes

- 31e4c3b isolated-declarations: `declare global {}` should be kept even if it is not exported ([ref]) (Dunqing)

## [0.16.0] - 2024-06-26

- 6796891 ast: [**BREAKING**] Rename all instances of `BigintLiteral` to `BigIntLiteral`. ([ref]) (rzvxa)

- 1f85f1a ast: [**BREAKING**] Revert adding `span` field to the `BindingPattern` type. ([ref]) (rzvxa)

- ae09a97 ast: [**BREAKING**] Remove `Modifiers` from ts nodes ([ref]) (Boshen)

- 1af5ed3 ast: [**BREAKING**] Replace `Modifiers` with `declare` and `const` on `EnumDeclaration` ([ref]) (Boshen)

- 0673677 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `Function` ([ref]) (Boshen)

- ee6ec4e ast: [**BREAKING**] Replace `Modifiers` with `declare` and `abstract` on `Class` ([ref]) (Boshen)

- 9b38119 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `VariableDeclaration` ([ref]) (Boshen)

- cfcef24 ast: [**BREAKING**] Add `directives` field to `TSModuleBlock` ([ref]) (Boshen)

- 4456034 ast: [**BREAKING**] Add `IdentifierReference` to `ExportSpecifier` ([ref]) (Boshen)

### Features

- 497769c ast: Add some visitor functions ([ref]) (Dunqing)
- 4b06dc7 ast: Add TSType::TSIntrinsicKeyword to is_keyword ([ref]) (Dunqing)
- 5847e16 ast,parser: Add `intrinsic` keyword ([ref]) (Boshen)
- 2e026e1 ast_codegen: Generate `ast_kind.rs`. ([ref]) (rzvxa)
- 09f4d3c ast_codegen: Add `ImplGetSpanGenerator`. ([ref]) (rzvxa)
- d5f6aeb semantic: Check for illegal symbol modifiers ([ref]) (Don Isaac)

### Bug Fixes

- 063cfde ast: Correct JSON serialization of `TSModuleBlock` ([ref]) (overlookmotel)
- 66f404c ast: Fix JSON serialization of `BindingPattern` ([ref]) (overlookmotel)
- 59ce38b isolated-declarations: Inferring of UnrayExpression incorrectly ([ref]) (Dunqing)
- 8c9fc63 semantic: Apply strict mode scope flag for strict mode TS Modules ([ref]) (overlookmotel)
- aea3e9a transformer: Correct spans for TS annotations transform ([ref]) (overlookmotel)

### Performance
- 4f7ff7e Do not pass `&Atom` to functions ([ref]) (overlookmotel)

### Refactor

- 6f26087 ast: Add comment about alternatives to `AstBuilder::copy` ([ref]) (overlookmotel)
- 442aca3 ast: Add comment not to use `AstBuilder::copy` ([ref]) (overlookmotel)
- acf69fa ast: Refactor custom `Serialize` impls ([ref]) (overlookmotel)
- 9e148e9 ast: Add line breaks ([ref]) (overlookmotel)
- 363d3d5 ast: Add span field to the `BindingPattern` type. ([ref]) (rzvxa)
- a648748 ast: Shorten code in AST builder ([ref]) (overlookmotel)
- 1206967 ast: Reduce allocations in AST builder ([ref]) (overlookmotel)
- 4cf3c76 parser: Improve parsing of TypeScript types ([ref]) (Boshen)
- 97d59fc parser: Move code around for parsing `Modifiers` ([ref]) (Boshen)
- 1061baa traverse: Separate `#[scope]` attr ([ref]) (overlookmotel)
- fcd21a6 traverse: Indicate scope entry point with `scope(enter_before)` attr ([ref]) (overlookmotel)
- 2045c92 traverse: Improve parsing attrs in traverse codegen ([ref]) (overlookmotel)

## [0.15.0] - 2024-06-18

- 0578ece ast: [**BREAKING**] Remove `ExportDefaultDeclarationKind::TSEnumDeclaration` ([ref]) (Dunqing)

### Features

- 81e9526 isolated-declarations: Inferring set accessor parameter type from get accessor return type ([ref]) (Dunqing)
- 8f5655d linter: Add eslint/no-useless-constructor ([ref]) (Don Isaac)
- 046ff3f linter/eslint: Add `no_unreachable` rule. ([ref]) (rzvxa)
- 910193e transformer-dts: Report error for super class ([ref]) (Dunqing)
- 413d7be transformer-dts: Transform enum support ([ref]) (Dunqing)
- 35c382e transformer-dts: Remove type annotation from private field ([ref]) (Dunqing)
- 0e6d3ce transformer-dts: Report error for async function and generator ([ref]) (Dunqing)
- b22b59a transformer-dts: Transform namespace support ([ref]) (Dunqing)
- 4f2db46 transformer-dts: `--isolatedDeclarations` dts transform ([ref]) (Dunqing)

### Bug Fixes

- 2158268 ast: Incorrect visit order in function ([ref]) (Dunqing)
- da1e2d0 codegen: Improve typescript codegen ([ref]) (Boshen)
- 90743e2 traverse: Change visit order for `Function` ([ref]) (overlookmotel)

### Refactor

- fa7a6ba codegen: Add `gen` method to ast nodes ([ref]) (Boshen)

## [0.14.0] - 2024-06-12

### Features

- f6d9ca6 linter: Add `eslint/sort-imports` rule ([ref]) (Wang Wenzhe)

### Bug Fixes

- f8f6d33 ast: Correct `visited_node` attr for strict mode of arrow fns ([ref]) (overlookmotel)

### Performance

- 3a59294 transformer: React display name transform reduce Atom allocations ([ref]) (overlookmotel)

### Refactor

- 0f92521 ast: Replace recursion with loop ([ref]) (overlookmotel)
- 08f1010 ast: Make `AstBuilder` `Copy` ([ref]) (overlookmotel)
- f98f777 linter: Add rule fixer ([ref]) (Don Isaac)
- 89bcbd5 transformer: Move `BoundIdentifier` into helpers ([ref]) (overlookmotel)

## [0.13.4] - 2024-06-07

### Features

- a939ddd transformer/typescript: Remove more typescript ast nodes ([ref]) (Dunqing)
- e8a20f8 transformer/typescript: Remove typescript ast nodes ([ref]) (Dunqing)

## [0.13.2] - 2024-06-03

### Features

- 0d2c977 linter: Add `oxc/no-const-enum` rule ([ref]) (Wang Wenzhe)

### Bug Fixes

- ea53267 ast: UsingDeclaration is not a typescript syntax ([ref]) (Dunqing)

### Refactor

- ff7e8c7 ast: Update scope attrs ([ref]) (overlookmotel)
- 55bbde2 ast: Move scope from `TSModuleBlock` to `TSModuleDeclaration` ([ref]) (overlookmotel)
- 9c3d163 ast: Rename function params ([ref]) (overlookmotel)
- 286b5ed ast: Remove defunct hashing of `Span` ([ref]) (overlookmotel)

## [0.13.1] - 2024-05-22

### Bug Fixes

- 9594441 linter/react: `rules_of_hooks` add support for property hooks/components. ([ref]) (rzvxa)- 899a52b Fix some nightly warnings (Boshen)

### Performance

- 33386ef ast: Inline all `ASTBuilder` methods ([ref]) (Boshen)

### Refactor

- 938ae12 ast: Fix clippy lint on nightly ([ref]) (overlookmotel)
- 723a46f ast: Store `ScopeId` in AST nodes ([ref]) (overlookmotel)
- 89a1f97 parser: Improve expression parsing ([ref]) (Boshen)

## [0.13.0] - 2024-05-14

### Features

- eefb66f ast: Add type to AccessorProperty to support TSAbractAccessorProperty ([ref]) (Dunqing)
- ac1a40f ast: Add `callee_name` method to the `CallExpression`. ([ref]) (Ali Rezvani)
- 870d11f syntax: Add `ToJsString` trait for f64 ([ref]) (Boshen)
- be87ca8 transform: `oxc_traverse` crate ([ref]) (overlookmotel)
- 34dd53c transformer: Report ambient module cannot be nested error ([ref]) (Dunqing)
- 78875b7 transformer: Implement typescript namespace ([ref]) (Boshen)
- be8fabe transformer/react: Enable jsx plugin when development is true ([ref]) (Dunqing)
- 46c02ae traverse: Add scope flags to `TraverseCtx` ([ref]) (overlookmotel)

### Bug Fixes

- 81f90fd ast: Do not include `trailing_comma` in JSON AST ([ref]) (overlookmotel)
- 0ba7778 parser: Correctly parse cls.fn<C> = x ([ref]) (Dunqing)
- 65540c0 traverse: Set `ScopeFlags::Function` bit for class methods ([ref]) (overlookmotel)
- 6fd7a3c traverse: Create scopes for functions ([ref]) (overlookmotel)
- 4e20b04 traverse: Create scope for function nested in class method ([ref]) (overlookmotel)

### Documentation

- c6bd616 ast: Document enum inheritance ([ref]) (overlookmotel)

### Refactor

- 4208733 ast: Order AST type fields in visitation order ([ref]) (overlookmotel)
- c84c116 ast: Add `is_strict` methods ([ref]) (overlookmotel)
- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)
- 0185eb2 ast: Remove duplicate `TSNamedTupleMember` representation ([ref]) (overlookmotel)
- 942b2ba ast: Add array element `Elision` type ([ref]) (overlookmotel)
- f5dccc9 coverage: Avoid an `String::from_utf8` over head during serialization ([ref]) (Boshen)
- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)
- 5329b0f transform: Fix doc comments for methods generated by `inherit_variants!` macro ([ref]) (overlookmotel)

## [0.12.5] - 2024-04-22

### Features

- 92d709b ast: Add `CatchParameter` node ([ref]) (Boshen)

### Performance

- 6c82961 ast: Box typescript enum variants. ([ref]) (Ali Rezvani)
- 48e2088 ast: Box enum variants ([ref]) (overlookmotel)
- 383b449 ast: Box `ImportDeclarationSpecifier` enum variants ([ref]) (overlookmotel)
- 2804e7d ast: Reduce indirection in AST types ([ref]) (overlookmotel)

### Refactor

- 1249c6c ast: Implement same traits on all fieldless enums ([ref]) (overlookmotel)
- 0b9470e ast: Shorten code ([ref]) (overlookmotel)

## [0.12.4] - 2024-04-19

### Features

- bd9fc6d transformer: React jsx transform ([ref]) (Boshen)
- e673550 transformer: Start on TypeScript annotation removal ([ref]) (Miles Johnson)
- f903a22 transformer: Implement react-jsx-self ([ref]) (Boshen)
- 0c04bf7 transformer: Transform TypeScript namespace ([ref]) (Boshen)
- e14ac17 transformer/typescript: Insert this assignment after the super call ([ref]) (Dunqing)

## [0.12.3] - 2024-04-11

### Features

- 6c00908 oxc_ast: Add missing ast visits for types ([ref]) (Brad Zacher)

### Refactor

- 5974819 ast: Clean up the ts type visit methods (Boshen)

## [0.12.1] - 2024-04-03

### Bug Fixes

- 5f8f7f8 ast: `FinallyClause` won't get visited as `BlockStatement` anymore. ([ref]) (Ali Rezvani)

## [0.11.0] - 2024-03-30

### Bug Fixes

- b76b02d parser: Add support for empty module declaration ([ref]) (Ali Rezvani)

### Refactor

- fc38783 ast: Add walk_mut functions ([ref]) (Ali Rezvani)
- 198eea0 ast: Add walk functions to Visit trait. ([ref]) (Ali Rezvani)
- 813226b ast: Get rid of unsafe transmutation in VisitMut trait. ([ref]) (Ali Rezvani)

## [0.10.0] - 2024-03-14

- c3477de ast: [**BREAKING**] Rename BigintLiteral to BigIntLiteral ([ref]) (Arnaud Barré)

- 7768123 parser: [**BREAKING**] Drop TSImportEqualsDeclaration.is_export ([ref]) (Arnaud Barré)

### Features

- 0d7bc8f ast: Fill in missing ast visits ([ref]) (Boshen)
- 8e3e404 prettier: Print `with_clause` in reexport declaration ([ref]) (magic-akari)
- 4f9dd98 span: Remove `From<String>` and `From<Cow>` API because they create memory leak ([ref]) (Boshen)
- 308b780 transformer/decorators: Handling the coexistence of class decorators and member decorators ([ref]) (Dunqing)- 697b6b7 Merge features `serde` and `wasm` to `serialize` ([ref]) (Boshen)

### Bug Fixes

- c820a5b ast: Serialize empty array elements as null ([ref]) (overlookmotel)
- acf127b ast: Correct TS type for `ArrayAssignmentTarget` ([ref]) (overlookmotel)
- 3305734 ast: Add `type` field to TS types for `ObjectPattern` etc ([ref]) (overlookmotel)
- f27db30 ast: Fix TS type for `AssignmentTargetRest` ([ref]) (overlookmotel)
- d47f0e2 ast: Rename `TSIndexSignatureName` in JSON AST ([ref]) (overlookmotel)
- cc5be63 ast: Fix serializing rest elements ([ref]) (overlookmotel)
- 88f94bb ast: Add `RestElement`s in serialized AST to elements array ([ref]) (overlookmotel)
- 2a235d3 ast: Parse `with_clause` in re-export declaration ([ref]) (magic-akari)
- b453a07 parser: Parse named rest element in type tuple ([ref]) (Arnaud Barré)

### Refactor

- 0f86333 ast: Refactor `Trivias` API - have less noise around it ([ref]) (Boshen)
- cba1e2f ast: Import `Tsify` to shorten code ([ref]) (overlookmotel)
- a01cf9f ast: Remove `Serialize` impls for Identifier types ([ref]) (overlookmotel)
- 6b5723c ast: Shorten manual TS defs ([ref]) (overlookmotel)- 89e8d15 Derive `SerAttrs` on all AST types ([ref]) (overlookmotel)- 3c1e0db Reduce `cfg_attr` boilerplate with `SerAttrs` derive ([ref]) (overlookmotel)- d76ee6b "wasm" feature enable "serde" feature ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

- f66059e ast: [**BREAKING**] Align TSImportType with ESTree ([ref]) (Arnaud Barré)

### Features

- 1db307a ast: Serialize `BindingPattern` to estree ([ref]) (Boshen)
- f6709e4 ast: Serialize identifiers to ESTree ([ref]) (Arnaud Barré)
- 20c7bf7 ast: Add `AssignmentTargetRest` ([ref]) (Boshen)
- 3efbbb2 ast: Add "abstract" type to `MethodDefinition` and `PropertyDefinition` ([ref]) (Boshen)

### Bug Fixes

- 49778ab ast: Temporary fix tsify not generating some typings ([ref]) (Boshen)
- 1d65713 ast: Expose NumericLiteral.raw ([ref]) (Arnaud Barré)
- 637cd1d ast: Support TSIndexSignature.readonly ([ref]) (Arnaud Barré)
- 258b9b1 ast: Support FormalParameter.override ([ref]) (Arnaud Barré)
- 78f30bc ast: Change TSMappedType.type_annotation from TSTypeAnnotation to TSType ([ref]) (Arnaud Barré)
- e339461 ast: Rename serialized fields to camel case ([ref]) (overlookmotel)
- fd8f735 ast: Missing visit JSXElementName enum ([ref]) (Dunqing)
- d181209 ast: Add Function to generated TS types and fix ModifierKind serialization ([ref]) (Arnaud Barré)
- 6d5ec6d ast: Few serialization issues ([ref]) (Arnaud Barré)
- f00834d linter: Fix getter return rule false positives in TypeScript ([ref]) (BlackSoulHub)
- d9cc429 parser: Parse empty method declaration as TSEmptyBodyFunctionExpression ([ref]) (Arnaud Barré)
- 1519b90 semantic: Incorrect scope for switch statement ([ref]) (Dunqing)

## [0.8.0] - 2024-02-26

### Features

- 70295a5 ast: Update arrow_expression to arrow_function_expression ([ref]) (Dunqing)
- 7a796c4 ast: Add `TSModuleDeclaration.kind` ([ref]) (Boshen)
- f5aadc7 linter: Handle cjs `module.exports = {} as default export ([ref]) (Boshen)
- f64c7e0 linter: Handle cjs `module.exports.foo = bar` and `exports.foo = bar` ([ref]) (Boshen)
- 60db720 parser: Parse import attributes in TSImportType ([ref]) (Dunqing)
- 642484e prettier: Print newlines between array expression elements ([ref]) (Boshen)
- 3d008ab transformer/decorators: Insert instanceBrand function ([ref]) (Dunqing)

### Bug Fixes

- 871a73a prettier: Semi colon after class property ([ref]) (Boshen)

### Refactor

- 540f917 ast: Remove `TSEnumBody` ([ref]) (Boshen)
- 9087f71 ast: S/TSThisKeyword/TSThisType to align with estree (Boshen)
- d08abc6 ast: S/NumberLiteral/NumericLiteral to align with estree (Boshen)
- e6b391a ast: S/ArrowExpression/ArrowFunctionExpression to align estree (Boshen)
- 3cbe786 ast: Update TSImportType parameter to argument ([ref]) (Dunqing)

## [0.7.0] - 2024-02-09

### Features

- d571839 ast: Enter AstKind::ExportDefaultDeclaration, AstKind::ExportNamedDeclaration and AstKind::ExportAllDeclaration ([ref]) (Dunqing)
- a3570d4 semantic: Report parameter related errors for setter/getter ([ref]) (Dunqing)

### Bug Fixes

- 2eb489e codegen: Format new expession + import expression with the correct parentheses ([ref]) (Dunqing)
- b5e43fb linter: Fix no_dupe_keys false postive on similar key names ([ref]) (Boshen)

### Refactor

- 1822cfe ast: Fix BigInt memory leak by removing it ([ref]) (Boshen)

## [0.6.0] - 2024-02-03

### Features

- 2578bb3 ast: Remove generator property from ArrowFunction ([ref]) (Dunqing)
- 165f948 ast: Remove expression property from Function ([ref]) (Dunqing)
- f673e41 ast: Remove serde skip for symbol_id and reference_id ([ref]) (Dunqing)
- cd5026c ast: TypeScript definition for wasm target ([ref]) (Nicholas Roberts)
- 080e78c ast: Complete AccessorProperty todo in has_decorator ([ref]) (Dunqing)
- ac4b3a4 ast: Visit TSTypeQuery ([ref]) (Dunqing)
- d71175e semantic: Check optional parameters ([ref]) (Dunqing)
- 8898377 semantic: Cfg prototype ([ref]) (Boshen)
- 9e598ff transformer: Add decorators plugin ([ref]) (Dunqing)
- 02c18d8 transformer/decorators: Support for static and private member decorators ([ref]) (Dunqing)
- ba85b09 transformer/decorators: Support method decorator and is not static ([ref]) (Dunqing)
- e5719e9 transformer/decorators: Support transform member decorators ([ref]) (Dunqing)
- 7f89bfe transformer/decorators: Support version 2023-05 ([ref]) (Dunqing)
- 04b401c transformer/decorators: Support transform the class decorators in export declaration ([ref]) (Dunqing)
- 56ca8b6 transformer/typescript: Support transform namespace ([ref]) (Dunqing)
- 3413bb3 transformer/typescript: Remove type-related exports ([ref]) (Dunqing)

### Bug Fixes

- ea8cc98 ast: AcessorProperty is missing decorators ([ref]) (Dunqing)
- 2f5afff parser: Fix crash on TSTemplateLiteralType in function return position ([ref]) (Boshen)

### Refactor

- b261e86 ast: Improve simple_assignment_target_identifier and simple_assignment_target_member_expression method ([ref]) (Dunqing)
- 766ca63 ast: Rename RestElement to BindingRestElement ([ref]) (Dunqing)
- 1de3518 linter: Remove Regex and change error position ([ref]) (Wenzhe Wang)
- 2924258 semantic: Adding binder for ImportSpecifier replaces the ModuleDeclaration's binder ([ref]) (Dunqing)
- f59e87f semantic: Checking label in ContinueStatement based on LabelBuilder ([ref]) (Dunqing)
- 8bccdab semantic: Add binder for FormalParameters and RestElement, replacing the binder for FormalParameters ([ref]) (Dunqing)
- de6d2f5 transformer/decorators: Optimizing code with ast.private_field ([ref]) (Dunqing)

## [0.5.0] - 2024-01-12

### Features

- 0a08686 ast: Visit TSModuleReference ([ref]) (Dunqing)
- d41e3fd ast: Enter/leave ClassBody and PrivateInExpression ([ref]) (Dunqing)
- 67b7cc0 ast: Support visit more jsx ast in visit ([ref]) (Dunqing)
- c1cfd17 linter: No-irregular-whitespace rule ([ref]) (Deivid Almeida)
- f45a3cc linter: Support eslint/no-unused-private-class-members rule ([ref]) (Dunqing)
- 0c19991 prettier: Print CallExpression arguments correctly ([ref]) (Dunqing)
- ca04312 semantic: Add ClassTable ([ref]) (Dunqing)

### Bug Fixes

- adfe24e ast: Implement `GetSpan` for `JSXElement` ([ref]) (Qix)- 0d77e1e Default visitor should visit prop init at `visit_object_property` ([ref]) (underfin)

### Refactor

- a2858ed ast: Introduce `ThisParameter` ([ref]) (magic-akari)
- 08438e0 parser: Remove TokenValue::RegExp from `Token` ([ref]) (Boshen)

## [0.4.0] - 2023-12-08

### Features

- 4043ca9 ast: Add enter node and scope for `VisitMut` trait ([ref]) (IWANABETHATGUY)
- 9ff0ffc ast: Implement new proposal-import-attributes ([ref]) (magic-akari)
- 446ba16 ast: Add to_string function to VariableDelcartionKind ([ref]) (Dunqing)
- 0115314 ast/semantic: Parse jsdoc on `PropertyDefinition` ([ref]) (Shannon Rothe)
- afeed17 linter: Eslint-lugin-unicorn no_useless_length_check ([ref]) (Radu Baston)
- 9754ef0 pretter: Start formatting `ModuleDeclaration` and `ArrowExpression` ([ref]) (Boshen)
- da87b9b prettier: Binaryish expressions with parens ([ref]) (Boshen)
- 1bd1c5b prettier: Check parens for `(let)[a] = 1` ([ref]) (Boshen)
- c50fcec prettier: Wrap return statements with parentheses ([ref]) (Boshen)
- e55fdc6 prettier: Add parens to conditional and arrow expr ([ref]) (Boshen)
- 78c6fcd prettier: Improve format of ExportDefaultDeclaration  ([ref]) (Boshen)
- 064353c prettier: Turn off preserve_parens and start working on need-parens ([ref]) (Boshen)
- 0bf3dbf prettier: Add infra for need_parens ([ref]) (Boshen)
- 9a21d1a prettier: Print `ExportAllDeclaration` ([ref]) (Boshen)
- 6d8fa7f prettier: Sort regex flags ([ref]) (Boshen)
- bfdb6ea prettier: Print statements with newlines ([ref]) (Boshen)
- 5f31662 prettier: Add the basics of comment printing ([ref]) (Boshen)
- 92c1d9d transform: TypeScript Enum ([ref]) (magic-akari)
- 6cbc5dd transformer: Start on `function_name` transform. ([ref]) (Miles Johnson)- 872e8ad Eslint-plugin-unicorn (recommended) prefer-node-protocol ([ref]) (IWANABETHATGUY)

### Bug Fixes

- 6ebb42d ast: Remove debug_assertions from `debug_name` (Boshen)
- 9c0aafc parser: Disallow ReservedWord in NamedExports ([ref]) (magic-akari)

### Refactor

- be043c3 ast: VariableDeclarationKind::to_string -> as_str ([ref]) (Boshen)
- c5b138f prettier: Clean up object::print_object_properties ([ref]) (Boshen)
- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- 6c1388d ast: Enter/leave scopes in Visit (Don Isaac)
- 6c18b3e codegen: Beauty class print ([ref]) (Wenzhe Wang)
- e0ca09b codegen: Implement the basics of non-minifying codegen ([ref]) (Boshen)
- 25247e3 linter: Eslint/no-fallthrough (nursery) (Sg)
- ef8aaa7 minifier: Re-enable mangler ([ref]) (Boshen)
- 55b2f03 minifier: Partially re-enable minifier ([ref]) (Boshen)
- 5b1e1e5 parser: TypeScript 5.2 ([ref]) (Cameron)
- 1661385 semantic: Check non-simple lhs expression of assignment expression ([ref]) (Boshen)
- 0856111 transformer: Implement more of react transform attributes ([ref]) (Boshen)
- 5fb27fb transformer: Implement key extraction for react automatic ([ref]) (Boshen)
- 394ed35 transformer: Implement react get_attribute_name ([ref]) (Boshen)
- d8f1a7f transformer: Start implementing react jsx transform ([ref]) (Boshen)
- af1a76b transformer: Implement some of needs_explicit_esm for typescript ([ref]) (Boshen)
- dfee853 transformer: Add utils to make logical_assignment_operators pass ([ref]) (Boshen)
- 678db1d transformer: ES2020 Nullish Coalescing Operator ([ref]) (Boshen)
- 0f72066 transformer: Finish 2016 exponentiation operator ([ref]) (Boshen)
- 9ad2634 transformer: Class Static Block ([ref]) (magic-akari)
- 21066a9 transformer: Shorthand Properties ([ref]) (magic-akari)
- 5863f8f transformer: Logical assignment operators ([ref]) (Boshen)
- 419d5aa transformer: Transformer prototype ([ref]) (Boshen)
- 203cf37 transformer/react: Read comment pragma a contributor classic / automatic ([ref]) (Boshen)

### Bug Fixes

- 6295f9c ast: Jsx attribute value and text child should be jsx string ([ref]) (Boshen)
- f32bf27 codegen: Fix some typescript codegen problems ([ref]) (Boshen)
- a455c81 linter: Revert changes to JSX attribute strings ([ref]) (Boshen)- 266253c Ts parsing error ([ref]) (IWANABETHATGUY)

### Refactor

- 94792e9 ast: Split syntax_directed_operations into separate files (Boshen)
- 4787220 ast: Clean up some methods (Boshen)
- 903854d ast: Fix the lifetime annotations around Vist and VisitMut ([ref]) (Boshen)
- 70189f9 ast: Change the arguments order for some `new` functions (Boshen)
- db5417f clippy: Allow clippy::too_many_lines (Boshen)
- eaeb630 clippy: Allow struct_excessive_bools (Boshen)
- c7a04f4 transformer: Remove returning None from transform functions ([ref]) (Boshen)

## [0.2.0] - 2023-09-14

### Features

- 741aa8d ast: Add to ChainExpression and ExpressionArrayElement to ASTKind ([ref]) (u9g)
- e7c2313 ast: Add `SymbolId` and `ReferenceId` ([ref]) (Yunfei He)
- 4754133 ast: AstKind::debug_name() ([ref]) (Don Isaac)

### Performance

- 6628fc8 linter: Reduce mallocs ([ref]) (Don Isaac)
- babbc47 parser: Lazily build trivia map instead of build in-place ([ref]) (Boshen)

### Documentation

- 89b49bd ast: Document why Directive.directive is a raw string (Boshen)

### Refactor

- 3516759 ast: Use `atom` for `Directive` and `Hashbang` ([ref]) (Yunfei He)- fdf288c Improve code coverage in various places ([ref]) (Boshen)

