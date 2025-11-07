# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🐛 Bug Fixes

- 597340e ast-tools: Use oxfmt to format generated code ([ref]) (camc314)



## [0.94.0] - 2025-10-06

### 🚀 Features

- 7e4d04f napi/parser: Add option to add `parent` prop to AST nodes with raw transfer ([ref]) (overlookmotel)




## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)



## [0.90.0] - 2025-09-18

### 🚀 Features

- 89e9f5f npm/oxc-types: Convert to ES modules ([ref]) (Boshen)












## [0.82.0] - 2025-08-12

### 🚜 Refactor

- bf9ae3b ast/estree: Remove custom serializer for `TSImportTypeQualifier` ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 50b91ac ast: [**BREAKING**] Remove `IdentifierReference` from `qualifier` field of `TSImportType` ([ref]) (camc314)

### 🐛 Bug Fixes

- 47e2c59 estree: Fix serialization of `TSImportTypeQualifier` ([ref]) (camc314)








## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)




## [0.75.1] - 2025-07-03

### 🐛 Bug Fixes

- d7076b3 ast/estree: Add optional `range` field to `Span` in TS type defs ([ref]) (overlookmotel)







# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Bug Fixes

- 8451bee ast/estree: Remove repeat fields from `BindingPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- 8842604 estree: Update `add_ts_def` types in oxc-types ([ref]) (Yuji Sugiura)

## [0.72.2] - 2025-05-31

### Features

- 1df6732 ast/estree: Add decorators to ESTree AST ([ref]) (overlookmotel)

### Refactor

- 12690a1 ast/estree: Re-order fields in visitation order ([ref]) (overlookmotel)
- 75ee3a5 ast/estree: Do not put TS struct fields last ([ref]) (overlookmotel)

## [0.72.0] - 2025-05-24

### Features

- 23182b8 ast/estree: Add `phase` field to `ImportExpression` in TS-ESTree AST ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

### Features

- d47b305 ast/estree: Add `phase` field to `ImportExpression` in ESTree AST ([ref]) (overlookmotel)
- 1bc8d29 ast/estree: Add `phase` field to `ImportDeclaration` in ESTree AST ([ref]) (overlookmotel)

## [0.70.0] - 2025-05-15

### Bug Fixes

- 8b8f78f ast/estree: Fix field order and type def for `RestElement` in `FormalParameters` ([ref]) (overlookmotel)

## [0.69.0] - 2025-05-09

- 2b5d826 ast: [**BREAKING**] Fix field order for `TSTypeAssertion` ([ref]) (overlookmotel)

- 1f35910 ast: [**BREAKING**] Fix field order for `TSNamedTupleMember` ([ref]) (overlookmotel)

### Bug Fixes

- 2c09243 ast: Fix field order for `AccessorProperty` ([ref]) (overlookmotel)
- 581d068 ast/estree: Fix TS type def for `RegExpLiteral` ([ref]) (overlookmotel)
- e7228fa ast/estree: Fix `optional` field of `TSMappedType` in TS-ESTree AST ([ref]) (overlookmotel)
- e6657ae ast/estree: Reorder fields for TS `Identifier` types in TS-ESTree AST ([ref]) (overlookmotel)

### Refactor

- daba0a7 estree: Remove regular expression types from ESTree AST ([ref]) (overlookmotel)

### Styling

- 62c3a4a ast_tools: Add full stop to end of generated comments ([ref]) (overlookmotel)

## [0.68.1] - 2025-05-04

### Bug Fixes

- 663fb53 ast/estree: For TS type def for `BigIntLiteral` ([ref]) (overlookmotel)

## [0.68.0] - 2025-05-03

- 28ceb90 ast: [**BREAKING**] Remove `TSMappedTypeModifierOperator::None` variant ([ref]) (overlookmotel)

### Refactor

- 050ecd9 ast/estree: Remove custom serializer for `TSMappedTypeModifierOperator` ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

### Bug Fixes

- 24ab2f3 ast/estree: Convert `TSClassImplements::expression` to `MemberExpression` in TS-ESTree AST ([ref]) (overlookmotel)
- 0825834 ast/estree: Correct `this` in `TSTypeName` in TS-ESTree AST ([ref]) (overlookmotel)
- d1f5abb ast/estree: Fix TS-ESTree AST for `TSModuleDeclaration` ([ref]) (overlookmotel)
- 66e384c ast/estree: Add missing fields to `ObjectPattern` in TS-ESTree AST ([ref]) (overlookmotel)

## [0.66.0] - 2025-04-23

### Bug Fixes

- f19b287 estree: Add `TSParameterProperty` ([ref]) (Yuji Sugiura)

## [0.65.0] - 2025-04-21

- 99d82db ast: [**BREAKING**] Move `type_parameters` field to before `extends` in `TSInterfaceDeclaration` ([ref]) (overlookmotel)

### Bug Fixes

- fbf0ae2 estree: Add missing fixed fields to `AssignmentPattern` ([ref]) (Yuji Sugiura)

### Refactor


## [0.64.0] - 2025-04-17

- 521de23 ast: [**BREAKING**] Add `computed` property to `TSEnumMember` and `TSEnumMemberName::TemplateString` ([ref]) (Yuji Sugiura)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 4c246fb ast: Add `override` field in `AccessorProperty` ([ref]) (Yuji Sugiura)

### Bug Fixes

- f3ddefb ast/estree: Add missing fields to `AssignmentTargetRest` in TS-ESTree AST ([ref]) (overlookmotel)
- 4817c7e ast/estree: Add fields to `AssignmentTargetPattern` in TS-ESTree AST ([ref]) (overlookmotel)
- b3094b3 ast/estree: Add `optional` field to `AssignmentTargetProperty` in TS-ESTree AST ([ref]) (overlookmotel)
- a7fd30f ast/estree: Add fields to `BindingRestElement` in TS-ESTree AST ([ref]) (overlookmotel)
- cc07efd ast/estree: Fix `JSXOpeningFragment` ([ref]) (therewillbecode)
- 2520b25 estree: Align `TSMappedType` fields ([ref]) (Yuji Sugiura)
- 3ed3669 estree: Rename `JSDocXxxType` to `TSJSDocXxxType` ([ref]) (Yuji Sugiura)
- b54fb3e estree: Rename `TSInstantiationExpression`.`type_parameters` to `type_arguments` ([ref]) (Yuji Sugiura)

### Refactor

- 294d24b ast/estree: Simplify serialization for `JSXOpeningFragment` ([ref]) (overlookmotel)

## [0.63.0] - 2025-04-08

### Bug Fixes

- e42c040 ast/estree: Add TS fields to `LabelIdentifier` ([ref]) (overlookmotel)
- 06fc07c ast/estree: Fix `TSImportType` ([ref]) (therewillbecode)
- 760188e ast/estree: Fix `BindingProperty` ([ref]) (therewillbecode)
- f547d76 ast/estree: Add `TSEnumBody` to `TSEnumDeclaration.body` ([ref]) (Yuji Sugiura)
- 34d5c00 ast/estree: Fix `ExportDefaultDeclaration` node ([ref]) (therewillbecode)
- 498b479 ast/estree: Fix `AccessorProperty` node ([ref]) (therewillbecode)
- bf90072 ast/estree: Fix `ObjectProperty` node ([ref]) (therewillbecode)
- 52f2a40 span/estree: Skip `ModuleKind::Unambiguous` varient for `estree` ([ref]) (Dunqing)

## [0.62.0] - 2025-04-01

### Bug Fixes

- 8408606 ast/estree: Fix `TSMethodSignature` ([ref]) (therewillbecode)
- 1a0bd7c ast/estree: Fix `TSPropertySignature` ([ref]) (therewillbecode)
- 707a776 ast/estree: Fix TS type defs for `TSIndexSignature` and `TSIndexSignatureName` ([ref]) (overlookmotel)
- c98d3f4 ast/estree: Add custom serializer for extends field of TSInterfaceDeclaration ([ref]) (therewillbecode)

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

## [0.61.0] - 2025-03-20

- c631291 parser: [**BREAKING**] Parse `TSImportAttributes` as `ObjectExpression` ([ref]) (Boshen)

### Features


### Bug Fixes

- 28a2ed3 estree/ast: Fix `IdentifierName` and `IdentifierReference` ([ref]) (hi-ogawa)

## [0.60.0] - 2025-03-18

### Bug Fixes

- 7b711f0 ast/estree: Make TS-only fields optional in TS type defs ([ref]) (overlookmotel)

### Performance

- 2d63704 ast: Re-order `VariableDeclarationKind` variants ([ref]) (overlookmotel)

## [0.59.0] - 2025-03-18

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Features

- db946e6 ast/estree: Order TS fields last by default ([ref]) (overlookmotel)

### Bug Fixes

- 3f858c4 ast/estree: Add `directive` field to `ExpressionStatement` in TS AST ([ref]) (overlookmotel)
- cd18358 ast/extree: Fix `Class.implements` ([ref]) (hi-ogawa)

## [0.58.1] - 2025-03-13

### Bug Fixes

- cd3f2fb ast/estree: Fix `JSXOpeningFragment` ([ref]) (Hiroshi Ogawa)
- fecec56 ast/estree: Fix `JSXOpeningElement` field order ([ref]) (hi-ogawa)

## [0.58.0] - 2025-03-13

- 842edd8 ast: [**BREAKING**] Add `raw` property to `JSXText` node ([ref]) (Yuji Sugiura)

### Features

- 446d11e ast/estree: Export `Node` union type ([ref]) (hi-ogawa)

## [0.57.0] - 2025-03-11

- 510446a parser: [**BREAKING**] Align JSXNamespacedName with ESTree ([ref]) (Arnaud Barré)

### Bug Fixes

- eae1a41 ast: Align `TSImportType` field names with ts-eslint ([ref]) (Boshen)

## [0.56.3] - 2025-03-07

### Features

- 6b95d25 parser: Disallow `TSInstantiationExpression` in `SimpleAssignmentTarget` ([ref]) (Boshen)

## [0.55.0] - 2025-03-05

### Features

- af02a87 ast/estree: `Property` have consistent field order ([ref]) (overlookmotel)

## [0.54.0] - 2025-03-04

### Features

- 2a08b14 parser: Support V8 intrinsics ([ref]) (injuly)

## [0.53.0] - 2025-02-26

### Bug Fixes

- e303767 ast/estree: Fix ESTree AST for imports and exports ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

### Bug Fixes

- 72bab88 ast/estree: Remove unused TS type def for `WithClause` ([ref]) (overlookmotel)

### Refactor

- 97cc1c8 ast: Remove `TSLiteral::NullLiteral` (replaced by `TSNullKeyword`) ([ref]) (Boshen)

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

## [0.50.0] - 2025-02-12

- d9189f1 ast: [**BREAKING**] Remove `PrivateInExpression::operator` field ([ref]) (overlookmotel)

### Bug Fixes

- 22d93be ast: Estree compat `AssignmentTargetPropertyIdentifier` ([ref]) (hi-ogawa)
- cd2e199 ast/estree: Fix serializing `RegExpLiteral` ([ref]) (overlookmotel)
- f705c64 ast/estree: Serialize `PrivateInExpression` as `BinaryExpression` ([ref]) (hi-ogawa)
- 2948804 ast/estree: Fix `ExportAllDeclaration` attributes ([ref]) (hi-ogawa)
- 2371dd4 ast/estree: Fix serializing import and export `attributes` ([ref]) (hi-ogawa)
- e75e1d2 ast/estree: Fix serializing `PrivateFieldExpression` ([ref]) (overlookmotel)
- fcb5490 ast/estree: Fix serializing `ImportExpression`s ([ref]) (overlookmotel)
- 9427007 ast/estree: Use `#[estree(append_to)]` for `TSModuleBlock` ([ref]) (overlookmotel)

### Refactor

- cb3240c ast/estree: Remove redundant `ts_type` ([ref]) (hi-ogawa)

## [0.49.0] - 2025-02-10

### Features

- 53ee053 ast: Improve TS type definitions for appended fields ([ref]) (overlookmotel)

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
- 0c55dd6 ast: Serialize `Function.params` like estree ([ref]) (Hiroshi Ogawa)

### Refactor

- 640db88 ast: Introduce `#[estree(ts_alias)]` attr and use it on `Elision` ([ref]) (overlookmotel)
- 66f0afb ast: Shorten TS type definitions for enums ([ref]) (overlookmotel)
- a6884e4 ast: Simplify serializing literal types ([ref]) (overlookmotel)
- c58f785 ast: Simplify serializing `SourceType` ([ref]) (overlookmotel)
- 223eb8d ast: Override TS type defs with `#[estree(custom_ts_def)]` attribute on type ([ref]) (overlookmotel)
- f6f92db ast: Re-order generated code ([ref]) (overlookmotel)

## [0.47.0] - 2025-01-18

- 19d3677 ast: [**BREAKING**] Always return `Array<ImportDeclarationSpecifier>` for `ImportDeclaration.specifiers` ([ref]) (sapphi-red)

### Bug Fixes


## [0.44.0] - 2024-12-25

- ad2a620 ast: [**BREAKING**] Add missing `AssignmentTargetProperty::computed` ([ref]) (Boshen)

### Bug Fixes


## [0.40.0] - 2024-12-10

- 72eab6c parser: [**BREAKING**] Stage 3 `import source` and `import defer` ([ref]) (Boshen)

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Features


### Bug Fixes

- 2179b93 estree: Make type of `BigIntLiteral::raw` prop in ESTree AST optional ([ref]) (overlookmotel)
- cbba26c estree: `raw: null` in ESTree AST for generated `NullLiteral`s ([ref]) (overlookmotel)
- 1d59fc8 estree: `raw: null` in ESTree AST for generated `BooleanLiteral`s ([ref]) (overlookmotel)

### Refactor


## [0.39.0] - 2024-12-04

- b0e1c03 ast: [**BREAKING**] Add `StringLiteral::raw` field ([ref]) (Boshen)

### Features


## [0.37.0] - 2024-11-21

- f059b0e ast: [**BREAKING**] Add missing `ChainExpression` from `TSNonNullExpression` ([ref]) (Boshen)

### Features

- 897d3b1 ast: Serialize StringLiterals to ESTree without `raw` ([ref]) (ottomated)

### Bug Fixes


### Performance

- c335f92 syntax: Reorder operator enum variants ([ref]) (overlookmotel)

### Refactor

- de472ca ast: Move `StringLiteral` definition higher up ([ref]) (overlookmotel)

## [0.36.0] - 2024-11-09

- b11ed2c ast: [**BREAKING**] Remove useless `ObjectProperty::init` field ([ref]) (Boshen)

- 0e4adc1 ast: [**BREAKING**] Remove invalid expressions from `TSEnumMemberName` ([ref]) (Boshen)

- 092de67 types: [**BREAKING**] Append `rest` field into `elements` for objects and arrays to align with estree ([ref]) (ottomated)

### Features

- dc0215c ast_tools: Add #[estree(append_to)], remove some custom serialization code ([ref]) (ottomated)
- 9d6cc9d estree: ESTree compatibility for all literals ([ref]) (ottomated)

### Bug Fixes


### Refactor


## [0.35.0] - 2024-11-04

### Features

- 9725e3c ast_tools: Add #[estree(always_flatten)] to Span ([ref]) (ottomated)

### Bug Fixes

- caaf00e parser: Fix incorrect parsed `TSIndexSignature` ([ref]) (Boshen)

### Refactor

- 9926990 napi: Move custom types to bottom of file ([ref]) (overlookmotel)
- 23157bd napi: Types file in root of types package ([ref]) (overlookmotel)

## [0.34.0] - 2024-10-26

- 67a7bde napi/parser: [**BREAKING**] Add typings to napi/parser ([ref]) (ottomated)

### Features

- 1145341 ast_tools: Output typescript to a separate package ([ref]) (ottomated)

### Bug Fixes

- b075982 types: Change @oxc/types package name ([ref]) (ottomated)

