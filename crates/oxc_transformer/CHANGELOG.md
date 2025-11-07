# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🐛 Bug Fixes

- 2bc1978 transformer/legacy-decorator: Correct generating metadata for getter/setter methods ([ref]) (Dunqing)


## [0.95.0] - 2025-10-15

### 🚀 Features

- bc4f0a1 transformer: Add ES2020 export namespace from transformation ([ref]) (Copilot)


## [0.94.0] - 2025-10-06

### 🚀 Features

- 588acd5 transformer: Add ES2026 target for explicit resource management ([ref]) (Boshen)




## [0.91.0] - 2025-09-22

### 🚀 Features

- d1a0d04 compat: Extract compatibility data to oxc_compat crate ([ref]) (sapphi-red)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🚀 Features

- d1a0d04 compat: Extract compatibility data to oxc_compat crate ([ref]) (sapphi-red)


## [0.90.0] - 2025-09-18

### 🐛 Bug Fixes

- 5ec9209 transformer/class-properties: Don't transform properties that have `declare` modifier ([ref]) (Dunqing)
- 7d0b8a1 transformer/typescript: Panic occurs when `declare` property and `definite` property that has initializer ([ref]) (Dunqing)



## [0.88.0] - 2025-09-15

### 🐛 Bug Fixes

- bb2bcf0 transformer: Improve legacy decorator handling and fix constructor parameter decorators ([ref]) (Dunqing)

### 🚜 Refactor

- 08cbd39 transformer, estree: Clarify code using `is_exhausted` stack methods ([ref]) (overlookmotel)


## [0.87.0] - 2025-09-08

### 🚀 Features

- 9590b57 regular_expression: Detect regex pattern modifiers usage ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 26ab087 transformer: Don't ignore the entity after a stray '&' ([ref]) (Shina)
- 34d3cde rust: Fix clippy issues ([ref]) (Boshen)

### 🚜 Refactor

- c17b80a regular_expression: Extract `has_unsupported_regular_expression_pattern` ([ref]) (sapphi-red)
- 14c40fd ast: Implement `RegExpLiteral::parse_pattern` ([ref]) (sapphi-red)


## [0.86.0] - 2025-08-31

### 💥 BREAKING CHANGES

- edeebc6 data_structures: [**BREAKING**] Rename `SliceIterExt` to `SliceIter` ([ref]) (overlookmotel)



## [0.84.0] - 2025-08-30

### 🐛 Bug Fixes

- 7ee19e2 transformer/styled-components: Remove leading whitespace when literal starts with block comment containing interpolation in CSS minification ([ref]) (overlookmotel)
- cf5175c transformer/styled-components: Remove unnecessary whitespace when removing block comments in CSS minification ([ref]) (overlookmotel)


## [0.83.0] - 2025-08-29

### 🐛 Bug Fixes

- c900b3e transformer/styled-components: Remove more escaped line breaks in CSS minification ([ref]) (overlookmotel)
- 6dc5b70 transformer/styled-components: Remove unnecessary whitespace around block comments in CSS minification ([ref]) (overlookmotel)
- 5a25c06 transformer/legacy-decorator: Simplify enum type inference ([ref]) (overlookmotel)
- 1fca9b8 transformer/styled-components: Remove trailing whitespace in CSS minification ([ref]) (overlookmotel)
- df38b2c transformer/styled-components: Remove space before line comment in CSS minification ([ref]) (overlookmotel)
- a7a06b7 transformer/styled-components: Fix block comment containing expression in CSS minification ([ref]) (overlookmotel)
- 35d83ca transformer/styled-components: Remove repeat whitespace in CSS minification ([ref]) (overlookmotel)
- 7aff3b6 transformer/styled-components: Preserve spaces between consecutive interpolations in CSS minification ([ref]) (Dunqing)
- 24fee15 transformer/legacy-decorator: Emit correct metadata types for enum ([ref]) (Dunqing)

### 🚜 Refactor

- be6677e transformer/styled-components: Clarify whitespace removal logic in CSS minification ([ref]) (overlookmotel)
- e7a49ed transformer/legacy-decorator: Eliminate unreliable identification of metadata ([ref]) (Dunqing)
- 66a5673 ecmascript: Add `ToUint32` trait ([ref]) (sapphi-red)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- 76a9865 transformer/legacy-decorator: Metadata should be inserted after all params decorators ([ref]) (Dunqing)

### 🚜 Refactor

- 5463a99 transformer: Shorten code ([ref]) (overlookmotel)
- 49a6fda transformer/decorator: Re-order methods ([ref]) (overlookmotel)

### ⚡ Performance

- ef3c23a transformer/decorator: Remove temporary `Vec` ([ref]) (overlookmotel)



## [0.82.1] - 2025-08-13

### 🐛 Bug Fixes

- 6fe0bb5 transformer/react: Spread props optimization breaks __self and __source injection ([ref]) ([ref]) (Dunqing)


## [0.82.0] - 2025-08-12

### 🚜 Refactor

- 0c5bffc ecmascript: Change `IsGlobalReference` to `GlobalContext` ([ref]) (Boshen)
- c072e01 all: Add missing lifetimes in function return types ([ref]) (overlookmotel)
- 65e2112 transformer: Use to `@babel/plugin-transform-explicit-resource-management` ([ref]) (Copilot)

### 📚 Documentation

- ed40581 transformer: Improve doc comment formatting ([ref]) (overlookmotel)
- d14b8b8 transformer/styled-components: Remove duplicate backtick ([ref]) (camc314)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 2cc1001 ast: [**BREAKING**] Remove `ExportDefaultDeclaration` `exported` field ([ref]) (overlookmotel)


## [0.80.0] - 2025-08-03

### 💥 BREAKING CHANGES

- 7332ae4 ast: [**BREAKING**] Box `rest` fields of `ArrayAssignmentTarget` and `ObjectAssignmentTarget` ([ref]) (Copilot)

### 🐛 Bug Fixes

- d02e17c transformer/class-properties: Preserve computed keys if they may have side effects when `remove_class_fields_without_initializer` is enabled ([ref]) (Dunqing)
- 701399e transformer/typescript: Don't remove class fields without initializers when class-properties plugin is enabled ([ref]) (Dunqing)
- 8854c1a transformer/typescript: Revert "remove properties with definite assignment assertion" ([ref]) (Copilot)
- 0e1e79d transformer/typescript: Remove properties with definite assignment assertion ([ref]) (Dunqing)

### 🚜 Refactor

- 5c9fdd2 transformer/object-rest-spread: Extract unboxed field earlier ([ref]) (overlookmotel)

### 📚 Documentation

- 514322c rust: Add minimal documentation to example files in crates directory ([ref]) (Copilot)
- 45e2fe8 rust: Fix typos and grammar mistakes in Rust documentation comments ([ref]) (Copilot)

### 🎨 Styling

- c15da81 codegen, formatter, linter, minifier, transformer: Re-order imports ([ref]) (Copilot)



## [0.79.0] - 2025-07-30

### 🐛 Bug Fixes

- 2f66dd2 transformer/styled-components: Preserve whitespace before interpolations in minification ([ref]) (Dunqing)


## [0.78.0] - 2025-07-24

### 💥 BREAKING CHANGES

- ccbcf3e transformer, minifier, syntax: [**BREAKING**] Remove `ESTarget::ES5` ([ref]) (Dunqing)

### 🚀 Features

- dee25f4 ast: Add `pife` field to `Function` ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 7c2d2c6 transformer/top-level-statements: Should not inject statements after non-import statement ([ref]) (Dunqing)
- dcb245c transformer/typescript: Incorrect evaluation of `TemplateLiteral` in enum ([ref]) (Dunqing)
- 986c48e transformer/decorator: Transformed decorators should be injected after class-properties has run ([ref]) (Dunqing)
- c4a2d79 transformer/typescript: Should remove `abstract` field early ([ref]) (Dunqing)

### 🚜 Refactor

- 3541739 transformer/typescript: Take a `Vec` rather than take elements of `Vec` one by one ([ref]) (Dunqing)
- 93a5b76 transformer/typescript: Simplify evaulating the of value an enum member without an initialzier ([ref]) (Dunqing)

### ⚡ Performance

- f32c816 transformer/typescript: Store `Atom` rather than `String` for `ConstantValue::String` ([ref]) (Dunqing)


## [0.77.3] - 2025-07-20

### 🚀 Features

- 0920e98 codegen: Keep arrow function PIFEs ([ref]) (sapphi-red)


## [0.77.2] - 2025-07-17

### 🚜 Refactor

- 7d1d515 transform/styled-components: Shorten code ([ref]) (overlookmotel)


## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)

### 🐛 Bug Fixes

- c7b1056 transformer/object-rest-spread: Arrow function expressions with object rest patterns ([ref]) (Jason Ho)
- fb76e3c transform/styled-components: Fix spans of quasis when some quasis removed ([ref]) (overlookmotel)

### 🚜 Refactor

- 9e1acc2 transform/styled-components: Use `SliceIterExt` ([ref]) (overlookmotel)
- 97e5f9c transform/styled-components: Rename var ([ref]) (overlookmotel)
- 6094099 transform/styled-components: Update comments ([ref]) (overlookmotel)
- ab9d91c transform/styled-components: Remove outdated comment ([ref]) (overlookmotel)

### ⚡ Performance

- 5ecf5c4 transform/styled-components: Optimize removal loop ([ref]) (overlookmotel)
- a8d1e22 transformer/styled-components: Remove quasis and expressions in batch ([ref]) (Dunqing)
- 8e13e2a transformer/styled-components: Simplify CSS minification ([ref]) (overlookmotel)


## [0.77.0] - 2025-07-12

### 🚀 Features

- 19b97c0 transformer: Support styled components plugin ([ref]) (Dunqing)

### 🐛 Bug Fixes

- 23c5951 transformer/legacy-decorator: Decorated fields with the `declare` modifier are not transformed ([ref]) (Dunqing)
- e93e4c8 transformer/styled-components: Template literal expressions order is wrong after minification ([ref]) (Dunqing)
- bfd47f8 transformer/styled-components: Should use source path to generate file hash when the path is absoulte path ([ref]) (Dunqing)

### 🚜 Refactor

- 836bf9d transformer/styled-components: Use `Atom` everywhere ([ref]) (overlookmotel)
- 0c08c37 transformer/styled-components: Store block name in arena ([ref]) (overlookmotel)
- 5fffa96 transformer/styled-components: Shorten code ([ref]) (overlookmotel)
- eaf1c42 transformer/styled-components: Fix typo ([ref]) (overlookmotel)
- 5ad62cd transformer/styled-components: Do not allocate temp data into arena ([ref]) (overlookmotel)
- 94796a0 transformer/styled-components: Simplify concating strs ([ref]) (Dunqing)
- 046f8d5 transformer/plugins: Short-circuit early when a call expressions is part of `ComputedMemberExpression` ([ref]) (Dunqing)
- a6ee13a transformer/plugins: Don't store `PluginOptions` ([ref]) (Dunqing)
- 466241d transformer/styled_components: Simplify code ([ref]) (overlookmotel)
- 4e58a2a transformer/styled_components: Make unreachable branch `unreachable!` ([ref]) (overlookmotel)
- e222e26 transformer/styled_components: Move clippy attr ([ref]) (overlookmotel)

### 📚 Documentation

- 86eb108 transformer/styled-components: Add comments about `CSSMinifier` ([ref]) (Dunqing)
- 59616ca transformer/styled-components: Add some comments ([ref]) (Dunqing)

### ⚡ Performance

- 242e721 transformer/styled-components: Pass `Atom` instead of `Option<Atom>` ([ref]) (overlookmotel)
- 9a20cde transformer/styled-components: Cache block name ([ref]) (Dunqing)
- daf6087 transformer/styled-components: Generate file path hash in `InlineString` ([ref]) (overlookmotel)
- c35fe73 transformer/styled-components: Cache more of component IDs ([ref]) (overlookmotel)
- 4118b96 transformer/styled-components: Reduce string comparisons ([ref]) (overlookmotel)
- 2b479fc transformer/styled_components: Mark `enter_expression` as `#[inline]` ([ref]) (overlookmotel)
- bcd5094 transformer/styled_components: Replace hashmap with array ([ref]) (overlookmotel)

### 🎨 Styling

- a45d749 transformer/styled_components: Reduce indentation ([ref]) (overlookmotel)

### 🧪 Testing

- 2951645 transformer/styled-components: Fix memory leak ([ref]) (overlookmotel)




## [0.75.0] - 2025-06-25

### 🚀 Features

- e36ca9a transformer/react-refresh: Support checking a variable whether is used in JSX elements or JSX-like calls ([ref]) (Dunqing)


## [0.74.0] - 2025-06-23

### 💥 BREAKING CHANGES

- 8ef1be2 traverse: [**BREAKING**] Introduce `TraverseCtx<'a, State>` ([ref]) (Boshen)





# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.0] - 2025-05-24

### Features

- 03390ad allocator: `TakeIn` trait with `AllocatorAccessor` ([ref]) (Boshen)
- 4feeeee span: Add `Atom::from_strs_array_in` method ([ref]) (overlookmotel)

### Performance

- 3281e99 transformer/react-refresh: Faster base64 encoding ([ref]) (overlookmotel)

### Refactor

- cef5452 allocator: `TakeIn::take_in_box` accept any `AllocatorAccessor` ([ref]) (overlookmotel)
- 202ffd2 transformer: Use `StringBuilder` instead of `String` ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

- 5d9344f rust: [**BREAKING**] Clippy avoid-breaking-exported-api = false ([ref]) (Boshen)

### Bug Fixes

- fcd5ba9 transformer/legacy-decorator: Decorates insertion order is incorrect ([ref]) (Dunqing)
- 468ddf4 transformer/legacy-decorator: Static class fields cannot be accessed in static field initializer when `class-properties` plugin is not enabled ([ref]) (Dunqing)
- 907e114 transformer/optional-chaining: Optional chaining expression isn't being transformed correctly when inside a double call expression ([ref]) (Dunqing)
- d374490 transformer/typescript: Panics when `setPublicClassFields = true` and the class includes private field ([ref]) (Dunqing)

### Refactor


## [0.70.0] - 2025-05-15

- 4e5c73b span: [**BREAKING**] `SourceType::from_path(".js")` return js instead of jsx ([ref]) (Boshen)

### Bug Fixes

- 6c20277 transformer: Always update jsx options from comments ([ref]) (magic-akari)
- 27a21a7 transformer/jsx: Fix parsing JSX pragma comments ([ref]) (overlookmotel)
- a39eb85 transformer/legacy-decorator: Abstract class doesn't work in metadata ([ref]) (Dunqing)

### Performance

- 1aed99b transformer/jsx: Use `memchr` for parsing JSX pragma comments ([ref]) (overlookmotel)

### Testing

- 6540f44 transformer/jsx: Fix tests for JSX pragma parsing ([ref]) (overlookmotel)

## [0.69.0] - 2025-05-09

- 8a3bba8 ast: [**BREAKING**] Fix field order for `PropertyDefinition` ([ref]) (overlookmotel)

- 5746d36 ast: [**BREAKING**] Fix field order for `NewExpression` ([ref]) (overlookmotel)

- ad4fbf4 ast: [**BREAKING**] Simplify `RegExpPattern` ([ref]) (overlookmotel)

### Features

- 6de0bc2 transformer/typescript: Support transforming class fields into this assignment ([ref]) (Dunqing)

### Bug Fixes

- a033c1e transformer/typescript: Panic when using `removeClassFieldsWithoutInitializer` and private class members ([ref]) (camc314)

### Refactor

- faf0a95 syntax: Rename `NameSpaceModule` to `NamespaceModule` ([ref]) (Dunqing)

## [0.68.0] - 2025-05-03

- a0a37e0 ast: [**BREAKING**] `AstBuilder` methods require an `Atom` with correct lifetime ([ref]) (overlookmotel)

- 315143a codegen: [**BREAKING**] Remove useless `CodeGenerator` type alias ([ref]) (Boshen)

### Performance

- 8d84cf5 transformer: Avoid copying string data ([ref]) (overlookmotel)
- 91df9d4 transformer: Optimize inserting var/let statements ([ref]) (Dunqing)
- 2256918 transformer/jsx: Skip creating temp `String` ([ref]) (overlookmotel)
- b57f2e8 transformer/refresh: `RefreshIdentifierResolver::parse` search string for `.` only once ([ref]) (overlookmotel)
- 9e557cf transformer/refresh: Remove temp `Vec` ([ref]) (overlookmotel)
- 2aa3c4c transformer/refresh: Reuse existing `Atom` ([ref]) (overlookmotel)
- 7d8efd8 transformer/refresh: Use `take/take_in` instead of `drain` ([ref]) (Dunqing)
- dec3c80 transformer/regexp: Do not store parsed regexp ([ref]) (overlookmotel)
- fc90298 transformer/regexp: Inline `enter_expression` ([ref]) (overlookmotel)
- 8e902a5 transformer/regexp: Avoid copying string data and temp `String` ([ref]) (overlookmotel)

### Refactor

- 62843e6 transformer/refresh: Shorten code ([ref]) (overlookmotel)
- c4a5dba transformer/refresh: Do not unnecessarily consume `Vec` ([ref]) (overlookmotel)

## [0.67.0] - 2025-04-27

### Features

- 42ca96a transformer, napi/transform: Deprecate `allowDeclareFields` option ([ref]) (Dunqing)
- fae8c26 transformer/typescript: Support `allowDeclareFields: false` for backward compatibility ([ref]) (Dunqing)
- 6bff64e transformer/typescript: Support `removeClassFieldsWithoutInitializer` option ([ref]) (Dunqing)
- 1962bc6 transformer_plugins: Split out `oxc_transformer_plugins` crate ([ref]) (Boshen)

### Bug Fixes

- bb522fa transformer/legacy-decorator: Should fallback to `Object` when a type reference refers to a type symbol ([ref]) (Dunqing)
- 6abc2f3 transformer/legacy-decorator: Keep imports when it's referenced as metadata ([ref]) (Dunqing)

### Performance

- bdcbeb4 traverse: Use `ArenaString` instead `CompactString` to store UID name ([ref]) (Dunqing)

### Documentation

- 73cd730 transformer: Add documentation for `CompilerAssumptions::set_public_class_fields` ([ref]) (Dunqing)

### Refactor

- b31ab87 traverse: Take `&str` instead of `CompactStr` in `TraverseScoping::rename_symbol` ([ref]) (Dunqing)
- f35efd3 traverse, semantic: Move `rename_symbol` from `TraverseScoping` to `Scoping` ([ref]) (Dunqing)

## [0.66.0] - 2025-04-23

### Bug Fixes

- 84742d8 transformer/module_runner: Fix export default live binding ([ref]) (hi-ogawa)
- 6c115c7 transformer/module_runner: Fix execution order of re-export ([ref]) (hi-ogawa)
- b9d84b0 transformer/typescript: Remove `StringLiteral::raw` when rewriting extensions ([ref]) (overlookmotel)

### Performance

- 3418ae5 transformer/class-properties: Re-use `InstanceInitializerVisitor` ([ref]) (overlookmotel)
- 7fcf0ac transformer/typescript: Reduce allocations renaming extensions ([ref]) (overlookmotel)

### Documentation

- 1a9530c transformer/class-properties: Fix typo ([ref]) (overlookmotel)

### Refactor

- 7e71282 transformer/class-properties: Correct outdated comment ([ref]) (overlookmotel)
- 596978b transformer/class-properties: Simplify to get `constructor` method only once ([ref]) (Dunqing)
- f13fe0a transformer/class-properties: Defer re-parenting initializers scopes until all instance properties are transformed ([ref]) (Dunqing)
- c83dad6 transformer/class-properties: Streamline handling scope of instance property initializer ([ref]) (Dunqing)

## [0.65.0] - 2025-04-21

### Bug Fixes

- 45f8cc0 transformer/class-properties: `private_field_count` is incorrect when class only have `accessor` with private field ([ref]) (Dunqing)
- 33a2625 transformer/typescript: Namespaces disappeared and do not transform when a type-only namespace followed by a value module namespace ([ref]) (Dunqing)
- 710a35c transformer/typescript: Variable declaration disappears when declaring type-alias/interface first and then declaring namespace ([ref]) (Dunqing)

### Refactor

- a5875da transformer/class-properties: Refactor code for decrementing `private_field_count` ([ref]) (overlookmotel)
- e0ef9a8 transformer/class-properties: Debug assert `private_field_count` is 0 at end of transform ([ref]) (overlookmotel)

## [0.64.0] - 2025-04-17

- 7284135 ast: [**BREAKING**] Remove `trailing_commas` from `ArrayExpression` and `ObjectExpression` ([ref]) (Boshen)

- 771d50f ast: [**BREAKING**] Change `Class::implements` to `Vec<TSClassImplements>` ([ref]) (Boshen)

- 521de23 ast: [**BREAKING**] Add `computed` property to `TSEnumMember` and `TSEnumMemberName::TemplateString` ([ref]) (Yuji Sugiura)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 08a1d4b transformer: Eliminate `ExportSpecifier` where refers to a `declare` declaration ([ref]) (Dunqing)
- dfef8b5 transformer: Enable `using` by default ([ref]) (Boshen)

### Bug Fixes

- 17d26d9 transformer/decorator-metadata: Serialize type reference nodes causing imports cannot be removed ([ref]) (Dunqing)
- 4e36b84 transformer/jsx: Do not report "duplicate __source/__self prop found" error when `development` is disabled ([ref]) (Dunqing)
- 1ff75bc transformer/module_runner: Hoist export ([ref]) (hi-ogawa)
- e0b6c8c transformer/react: Correct comment ([ref]) (overlookmotel)

### Performance

- ebe3496 transformer/class-properties: Return early if no private fields are found ([ref]) (Dunqing)
- 880647b transformer/decorator-metadata: Return `Object` as early as possible if there is a `TSTypeReference` within `TSUnionType` ([ref]) (Dunqing)
- 267922b transformer/jsx: Speed up decoding `JSXText` strings ([ref]) (overlookmotel)
- 25e4c53 transformer/object-rest-spread: Pass `Box` to `make_object_spread` ([ref]) (overlookmotel)
- 595c5df transformer/object_rest_spread: Use `ArenaVec` to store values that will be used in constructing AST ([ref]) (Dunqing)

### Refactor

- 3ebd494 transformer/class-properties: Re-order fields and expand comments ([ref]) (overlookmotel)
- 7508a43 transformer/typescript: Remove unnecessary specific handling of `TSModuleDeclaration` transformation ([ref]) (Dunqing)
- 032377d transformer/typescript: Do not need to go through `TSModuleDeclaration` if is a `NamespaceModule` ([ref]) (Dunqing)
- 4c14d0b transformer/typescript: Simplify `TypeScriptAnnotations::has_value_reference` method ([ref]) (Dunqing)

## [0.63.0] - 2025-04-08

### Features

- 78f1b3a transformer: Enable `using` by default ([ref]) (Boshen)

### Bug Fixes

- f48f895 transfomer/using: Remove use of child ids ([ref]) (camc314)
- d0001eb transformer/typescript: Redeclaration of `namespace` with `enum` causes syntax error ([ref]) (Dunqing)
- 778b044 transformer/using: Transform using declarations in try block ([ref]) (camc314)

### Performance

- f5b53d4 transformer: Do not update options from comments when `only_remove_type_imports` is enabled ([ref]) (Dunqing)

### Refactor

- bcdbd38 transformer, minifier: Replace `AstBuilder::move_xxxx` methods with `TakeIn` trait ([ref]) (Dunqing)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

- cd1f035 semantic: [**BREAKING**] Store symbol information as the first entry in `symbol_declarations` when it is redeclared ([ref]) (Dunqing)

### Features

- b804f7c semantic: Introduce `Redeclaraion` for `Scoping::symbol_declarations` ([ref]) (Dunqing)

### Bug Fixes

- e4ab61b transformer: `TransformOptions::enable_all` enable decorator transform ([ref]) (overlookmotel)
- 5ed31e0 transformer: Correct function symbol flags to `SymbolFlags::Function` ([ref]) (Dunqing)
- 44efec7 transformer/legacy-decorator: Do not emit decorator metadata if the class is not decorated or it is typescript syntax ([ref]) (Dunqing)
- 2c53a72 transformer/using: Correctly reparent scopes in for of stmt ([ref]) (camc314)

### Refactor

- a2b03d3 ast: Methods for fieldless enums take `self` not `&self` + remove unnecessary `matches!` ([ref]) (overlookmotel)
- 2720204 transformer: Use `FormalParameter::has_modifier` to detect parameter properties ([ref]) (Ulrich Stark 🦀)
- e4029b8 transformer/legacy-decorator: Split the transforming decorated class into two parts and run them in `exit_class` and `exit_statement` respectively ([ref]) (Dunqing)
- c99a317 transformer/using: Use `current_scope_id` consistently ([ref]) (camc314)

## [0.61.2] - 2025-03-23

### Features

- af78acb transformer: Add `StatementInjectorStore::move_insertions` method ([ref]) (overlookmotel)

### Bug Fixes

- c7fc700 transformer/decorator: Do not lose `WeakMap` when decorator and class properties transforms combined ([ref]) (overlookmotel)

### Performance

- 374050a transformer/jsx: Pre-allocate enough memory for `arguments` of `createElement`/`jsx` function ([ref]) (Dunqing)

### Refactor

- fbb268a minifier, transformer: Replace `vec_from_iter` with `vec_from_array` for array ([ref]) (Dunqing)
- 7f06cec transformer: Construct new AST instead of calling `ast.clone_in()` ([ref]) (Dunqing)
- ffd4d13 transformer/decorator: Rename `enter_statement` to `exit_statement` ([ref]) (overlookmotel)

## [0.61.0] - 2025-03-20

### Bug Fixes

- 1774225 transformer/using: Incorrect scope ids for bindings ([ref]) (camc314)

### Refactor

- dbe61c5 transformer/module-runner-transform: Remove redundant converison ([ref]) (Dunqing)
- ecdfe2e transformer/using: Move work to `exit_static_block` ([ref]) (camc314)

## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


## [0.59.0] - 2025-03-18

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Bug Fixes


### Refactor

- 43e8efd transformer/using: Remove use of child scope ids in enter_program ([ref]) (camc314)
- bda4b9a traverse: Add `TraverseCtx::insert_scope_below_statements` ([ref]) (overlookmotel)

## [0.58.1] - 2025-03-13

### Features

- a8331f7 transformer: Turn off explicit resource management by default ([ref]) (Boshen)

## [0.58.0] - 2025-03-13

### Features

- a10ead8 transformer: Transform explicit resource management ([ref]) (camc314)
- 3429898 transformer/module_runner_transform: Remove duplicate `deps` and `dynamicDeps` ([ref]) (Dunqing)

### Bug Fixes

- 475b48f ast: Change `ImportExpression::attributes` to `options` ([ref]) (Boshen)
- f9580d8 transformer/module_runner: Handle re-export as deps ([ref]) (hi-ogawa)

### Performance

- 31d626b transformer/module_runner: Use `itoa` to convert `u32` to string ([ref]) (overlookmotel)
- d303ba9 transformer/using: Inline `enter_statement` ([ref]) (overlookmotel)
- 15dd0d4 transformer/using: Avoid large types on stack ([ref]) (overlookmotel)

### Documentation

- 3ccb2fa transformer/module_runner: Reformat module doc comment ([ref]) (overlookmotel)

### Refactor

- 0903e7e transformer/using: Remove unused call to `enter_block_statement` ([ref]) (overlookmotel)
- f437a95 transformer/using: Remove unused call to `enter_statement` ([ref]) (camc314)
- b2fbd99 transformer/using: Remove unused call to `enter_statements` ([ref]) (camc314)
- 664c6f8 transformer/using: Rename vars ([ref]) (overlookmotel)
- 076d872 transformer/using: Remove `.into()` ([ref]) (overlookmotel)
- 3180c65 transformer/using: Shorten `AstBuilder` calls ([ref]) (overlookmotel)
- 06bd816 transformer/using: Add more comments and amend some ([ref]) (overlookmotel)
- ce810ae transformer/using: Re-order imports ([ref]) (overlookmotel)

### Testing

- 7f1a050 transformer/module_runner_transform: Add more tests that copy from Vite ([ref]) (Dunqing)
- 325a1a4 transformer/module_runner_transform: Add tests for `deps` and `dynamicDeps` ([ref]) (Dunqing)

## [0.57.0] - 2025-03-11

- 3c6f140 semantic: [**BREAKING**] Make `Scoping` methods consistent ([ref]) (Boshen)

- ef6e0cc semantic: [**BREAKING**] Combine `SymbolTable` and `ScopeTree` into `Scoping` ([ref]) (Boshen)

- 7331656 semantic: [**BREAKING**] Rename `SymbolTable` and `ScopeTree` methods ([ref]) (Boshen)

- 23738bf semantic: [**BREAKING**] Introduce `Scoping` ([ref]) (Boshen)

### Bug Fixes

- 29edb51 transformer: Fix module runner transform of export default expression ([ref]) (hi-ogawa)

### Refactor


## [0.56.4] - 2025-03-07

### Refactor

- 62bffed rust: Allow a few annoying clippy rules ([ref]) (Boshen)
- adf7987 transformer: Combine strings by `ctx.ast.atom_from_array` ([ref]) (Dunqing)

## [0.55.0] - 2025-03-05

### Features

- 45ace44 transformer: Add `/* @_PURE__ */` annotation for pure calls ([ref]) (Dunqing)
- ffd485c transformer, napi/transform: Expose `moduleRunnerTransform` function ([ref]) (Dunqing)

### Bug Fixes

- cead38d transformer/optional-chaining: Fix context of optional chain call ([ref]) (hi-ogawa)

### Performance

- 6b4a8c6 ast, codegen, transformer: Avoid allocations when converting `RegExpFlags` to string ([ref]) (overlookmotel)

### Refactor

- fb4d0b6 transformer: Shorten code for using `*_with_scope_id` methods ([ref]) (Dunqing)
- 0c46f2a transformer/object-rest-spread: Use `helper_call` instead of `helper_load` + `call_expression` ([ref]) (Dunqing)

## [0.54.0] - 2025-03-04

- 098f652 codegen: [**BREAKING**] Add `CommentAnnotation` to avoid parsing comments again ([ref]) (Boshen)

- a8d1d48 parser,codegen: [**BREAKING**] Parse and print`#__NO_SIDE_EFFECTS__` ([ref]) (Boshen)

- a5cde10 visit_ast: [**BREAKING**] Add `oxc_visit_ast` crate ([ref]) (Boshen)

### Features

- aa06932 transformer: Support `ModuleRunnerTransform` ([ref]) (Dunqing)

### Bug Fixes

- 7fde233 transformer/legacy-decorator: Incorrect check for potentially non-existent ident ([ref]) (Dunqing)
- b4f050c transformer/legacy-decorator: Metadata incorrectly wrapped by decorateParam ([ref]) (Dunqing)
- 5f67fa9 transformer/optional-chaning: Keep `this` when transforming `this.f?.()` ([ref]) (camc314)

### Performance


## [0.53.0] - 2025-02-26

### Refactor

- 7427900 ast: Re-order `ExportDefaultDeclaration` fields ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

### Features

- 90ba283 transformer/decorator: Support emitting decorator metadata ([ref]) (Dunqing)
- 3289721 transformer/statement-injector: Add an assertion to check if it still contains statements that don't inject ([ref]) (Dunqing)

### Bug Fixes

- c808c98 transformer: Fix `clippy::iter_on_single_items` warning ([ref]) (Boshen)
- c2101ad transformer/class-properties: Do not insert an empty iterator to `insert_many_before` ([ref]) (Dunqing)
- bad08cf transformer/decorator: Decoration disappear due to incorrect statement address ([ref]) (Dunqing)

### Refactor

- ef856f5 oxc: Apply `clippy::needless_pass_by_ref_mut` ([ref]) (Boshen)
- 63bb214 oxc: Apply `clippy::redundant_clone` ([ref]) (Boshen)
- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)
- 2501c63 transformer: Do not use `&mut` when `&` ref will do ([ref]) (overlookmotel)
- 5553935 transformer: Replace `DashMap` with `RwLock<FxHashMap>` ([ref]) (Boshen)
- f216651 transformer/decorators: Pass `Class` as first argument ([ref]) (overlookmotel)
- f7d95cb transformer/decorators: Get statement address with `GetAddress::address` ([ref]) (overlookmotel)
- 7c10ae5 transformer/jsx: Do not take `None` when extracting `key` prop ([ref]) (overlookmotel)
- 45e0876 transformer/jsx: Refactor and document `has_proto` ([ref]) (overlookmotel)
- 8fe8937 transformer/jsx: Avoid `span()` method calls ([ref]) (overlookmotel)
- 25c4d69 transformer/jsx: Take ownership of `Vec` values by `into_iter` rather than `drain` ([ref]) (Dunqing)
- 558ed8b transformer/jsx: Simplify and remove all `AstBuilder::copy` usages ([ref]) (Dunqing)

## [0.51.0] - 2025-02-15

### Features

- fef82ff transformer/helper-loader: Replace `@babel/runtime` with `@oxc-project/runtime` ([ref]) (Dunqing)

### Bug Fixes

- cfc71f9 ecmascript: To_string for shadowed undefined ([ref]) (sapphi-red)

## [0.50.0] - 2025-02-12

- d9189f1 ast: [**BREAKING**] Remove `PrivateInExpression::operator` field ([ref]) (overlookmotel)

### Refactor


## [0.49.0] - 2025-02-10

- bbb075d ast: [**BREAKING**] Name `AstBuilder` enum builders after variant name not type name ([ref]) (overlookmotel)

### Features

- 0a74cf5 data_structures: Add `first` and `first_mut` methods to stack types ([ref]) (overlookmotel)
- f2d28f3 transformer: Support for transforming legacy decorator ([ref]) (Dunqing)

### Bug Fixes

- 1b89e75 oxc_transformer: Avoid const unwrap in base64 length calc ([ref]) (碳苯 Carbon)
- 2c4f004 transformer/typescript: Typescript parameter properties disappear when there's two or more classes that uses that feature ([ref]) (Dunqing)

### Refactor


### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Features

- 3bc05fa transformer: Implement jsx spread child ([ref]) (Boshen)

### Documentation

- 57b7ca8 ast: Add documentation for all remaining JS AST methods ([ref]) (Cam McHenry)

## [0.48.1] - 2025-01-26

### Bug Fixes

- e7ab96c transformer/jsx: Incorrect `isStaticChildren` argument for `Fragment` with multiple children ([ref]) (Dunqing)
- 3e509e1 transformer/typescript: Enum merging when same name declared in outer scope ([ref]) (branchseer)

## [0.48.0] - 2025-01-24

### Refactor

- a3dc4c3 crates: Clean up snapshot files ([ref]) (Boshen)
- e66da9f isolated_declarations, linter, minifier, prettier, semantic, transformer: Remove unnecessary `ref` / `ref mut` syntax ([ref]) (overlookmotel)
- b8d9a51 span: Deal only in owned `Atom`s ([ref]) (overlookmotel)
- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)
- a730f99 transformer: Move `create_prototype_member` to utils module ([ref]) (Dunqing)
- 61d96fd transformer/class-properties: Correct comments ([ref]) (overlookmotel)

## [0.47.1] - 2025-01-19

### Bug Fixes

- 7421a52 transformer/typescript: Correctly resolve references to non-constant enum members ([ref]) (branchseer)

## [0.47.0] - 2025-01-18

- fae4cd2 allocator: [**BREAKING**] Remove `Vec::into_string` ([ref]) (overlookmotel)

### Features

- f413bb5 transformer/optional-chaining: Change parent scope for expression when it wrapped with an arrow function ([ref]) (Dunqing)

### Bug Fixes

- b552f5c transformer: `wrap_in_arrow_function_iife` take span of input `Expression` ([ref]) (overlookmotel)
- 9963533 transformer/arrow-functions: Visit arguments to `super()` call ([ref]) (overlookmotel)
- 06ccb51 transformer/async-to-generator: Move parameters to the inner generator function when they could throw errors ([ref]) (Dunqing)
- 356f0c1 transformer/class-properties: Handle nested `super()` calls ([ref]) (overlookmotel)
- a048337 transformer/class-static-blocks: Static block converted to IIFE use span of original block ([ref]) (overlookmotel)

### Performance

- 53ef263 transformer/arrow-functions: Bail out of visiting early when inserting `_this = this` after `super()` ([ref]) (overlookmotel)

### Refactor

- 712633f transformer: `wrap_statements_in_arrow_function_iife` utility function ([ref]) (overlookmotel)
- 5206c6a transformer: Rename `wrap_in_arrow_function_iife` ([ref]) (overlookmotel)
- 61077ca transformer: `wrap_arrow_function_iife` receive an owned `Expression` ([ref]) (overlookmotel)
- 6820d24 transformer: Move `wrap_arrow_function_iife` to root utils module ([ref]) (Dunqing)
- 52bd0b1 transformer: Move common utils functions to the root module ([ref]) (Dunqing)
- c30654a transformer/arrow-function: Wrapping arrow function iife by using `wrap_arrow_function_iife` ([ref]) (Dunqing)
- 2bc5175 transformer/arrow-functions: Rename method ([ref]) (overlookmotel)
- 72f425f transformer/class-properties: Fix lint warning in release mode ([ref]) (overlookmotel)
- 7e61b23 transformer/typescript: Shorten code ([ref]) (overlookmotel)

## [0.46.0] - 2025-01-14

### Bug Fixes

- c444de8 transformer/arrow-functions: Transform `this` and `super` incorrectly in async arrow function ([ref]) (Dunqing)
- 270245f transformer/typescript: Correct the semantic for TSImportEqualsDeclaration transformation ([ref]) (Dunqing)
- 2a400d6 transformer/typescript: Retain TSImportEqualsDeclaration when it is exported (Dunqing)
- ab694b0 transformer/typescript: Retain `TSImportEqualsDeclaration` in `namespace` when its binding has been referenced or `onlyRemoveTypeImports` is true ([ref]) (Dunqing)

### Refactor

- c83ce5c transformer/typescript: Improve transforming namespace ([ref]) (Dunqing)

## [0.45.0] - 2025-01-11

### Features

- 6c7acac allocator: Implement `IntoIterator` for `&mut Vec` ([ref]) (overlookmotel)
- 41ddf60 minfier: Add `CompressOptions::target` ([ref]) (Boshen)
- 0592a8b transformer/class-properties: Transform private in expression ([ref]) (Dunqing)
- ad77ad5 transformer/class-properties: Transform static/instance accessor methods ([ref]) (Dunqing)
- e405f79 transformer/class-properties: Transform static private method invoking ([ref]) (Dunqing)
- 3303e99 transformer/class-properties: Insert statements after statement of class expression ([ref]) (Dunqing)
- 0cc71cf transformer/class-properties: Transform super expressions and identifiers that refers to class binding in private method ([ref]) (Dunqing)
- 58ed832 transformer/class-properties: Transform private field expression which invokes private method ([ref]) (Dunqing)
- f14567a transformer/class-properties: Transform callee which invokes private method ([ref]) (Dunqing)
- 13349ef transformer/class-properties: Transform private methods ([ref]) (Dunqing)

### Bug Fixes

- 3eaff2a transformer: Ensure last expression statement in arrow function expression is wrapped in return ([ref]) (Dunqing)
- 3feac27 transformer/arrow-functions: Outer `super()` in nested class ([ref]) (Dunqing)
- 335065d transformer/arrow-functions: Do not transform super that inside nested non-async method ([ref]) (Dunqing)
- e4d66e4 transformer/arrow-functions: Store `super_methods` on a `Stack` to fix nested async methods ([ref]) (Dunqing)
- 775a289 transformer/arrow-functions: `_this = this` should be inserted after super call expression ([ref]) (Dunqing)
- ac72adb transformer/private-methods: Fix panic if instance private accessor in class ([ref]) (overlookmotel)
- f1f129b transformer/private-methods: Create brand binding `var` in hoist scope ([ref]) (overlookmotel)
- ab61425 transformer/private-methods: No temp var for class when unused private methods ([ref]) (overlookmotel)
- 9a03bd2 transformer/typescript: Remove type-only `import =` when `only_remove_type_imports` is true ([ref]) (Dunqing)
- 0df1866 transformer/typescript: Create `Reference` for `require` ([ref]) (overlookmotel)
- 78d7c97 transformer/typescript: Create `Reference` for `Infinity` ([ref]) (overlookmotel)
- 2e7207f transformer/typescript: Should strip import specifiers type with `only_remove_type_imports` ([ref]) (underfin)

### Performance

- 07edf74 transformer/arrow-function: Stop traversal at function as super() can't appear in a nested function ([ref]) (Dunqing)
- 62e3f7e transformer/arrow-functions: Reduce size of inlined visitor ([ref]) (overlookmotel)
- aebe0ea transformer/arrow-functions: Use `NonEmptyStack` instead of `Stack` ([ref]) (overlookmotel)

### Documentation

- 05cba5b transformer/private-methods: Amend comments ([ref]) (overlookmotel)

### Refactor

- 109b8fc transformer: Elide lifetimes where possible ([ref]) (overlookmotel)
- fb389f7 transformer/arrow-function: Create a new ident instead of clone ([ref]) (Dunqing)
- dddbd29 transformer/arrow-functions: Reorder assertions ([ref]) (overlookmotel)
- ce6c445 transformer/arrow-functions: Add TODO comments ([ref]) (overlookmotel)
- 73d0025 transformer/arrow-functions: Reduce repeated code ([ref]) (overlookmotel)
- 3dd08e9 transformer/arrow-functions: Do not inline non-trivial visitor method ([ref]) (overlookmotel)
- ea9cefb transformer/arrow-functions: Reorder visitor methods ([ref]) (overlookmotel)
- 37199a4 transformer/arrow-functions: Rename lifetime ([ref]) (overlookmotel)
- 57e9dcf transformer/arrow-functions: Shorten `AstBuilder` call ([ref]) (overlookmotel)
- a5e3528 transformer/async-to-generator: Pass `TraverseCtx` to function not `AstBuilder` ([ref]) (overlookmotel)
- e7c89ba transformer/class-properties: TODO comments ([ref]) (overlookmotel)
- 6790d1d transformer/class-properties: Simplify determining if class is declaration ([ref]) (overlookmotel)
- c786a13 transformer/class-properties: Share `replace_class_name_with_temp_var` in class_properties ([ref]) (Dunqing)
- f54f48e transformer/class-properties: Remove all `*_if_super` methods in `static_block_and_prop_init` ([ref]) (Dunqing)
- d82fb52 transformer/class-properties: Move `supers` to `super_converter` ([ref]) (Dunqing)
- 3dad85e transformer/private-methods: Remove unnecessary clone ([ref]) (overlookmotel)
- aa5e65f transformer/private-methods: Simplify finding parent statement of class expression ([ref]) (overlookmotel)
- c786fd1 transformer/private-methods: TODO comments ([ref]) (overlookmotel)

### Styling

- 45e2402 transformer/private-methods: Move comments ([ref]) (overlookmotel)
- 0a1ffc0 transformer/private-methods: Rename var ([ref]) (overlookmotel)

## [0.44.0] - 2024-12-25

### Features

- e632a7b transformer: Remove typescript symbols after transform ([ref]) (Boshen)

### Bug Fixes

- 3057686 transformer/class-properties: Unwrap parenthesised expressions ([ref]) (overlookmotel)
- e67cd05 transformer/class-properties: Correctly resolve private fields pointing to private accessors ([ref]) (overlookmotel)
- 6b08c6e transformer/class-properties: Correctly resolve private fields pointing to private methods ([ref]) (overlookmotel)
- 274f117 transformer/nullish-coalescing: Use correct scope id for binding ([ref]) (camc314)

### Refactor

- cbd5169 transformer/class-properties: Do not recreate private field if not transforming it ([ref]) (overlookmotel)
- 98e8a72 transformer/class-properties: Do not take mut ref when immut ref will do ([ref]) (overlookmotel)

## [0.43.0] - 2024-12-21

- de4c772 traverse: [**BREAKING**] Rename `Ancestor::is_via_*` methods to `is_parent_of_*` ([ref]) (overlookmotel)

- ed75e42 semantic: [**BREAKING**] Make SymbolTable fields `pub(crate)` instead of `pub` ([ref]) (Boshen)

### Features

- 897a1a8 transformer/class-properties: Exit faster from super replacement visitor ([ref]) (overlookmotel)
- 3ea4109 transformer/class-properties: Transform super update expressions within static prop initializer ([ref]) (Dunqing)
- cc57db3 transformer/class-properties: Transform super assignment expressions within static prop initializer ([ref]) (Dunqing)

### Bug Fixes

- 043252d transformer/class-properties: Replace `this` and class name in static blocks ([ref]) (overlookmotel)
- 273795d transformer/class-properties: Run other transforms on static properties, static blocks, and computed keys ([ref]) (overlookmotel)

### Performance

- 2736657 semantic: Allocate `UnresolvedReferences` in allocator ([ref]) (Boshen)
- 0f9308f transformer/react-refresh: Reduce allocations ([ref]) (overlookmotel)
- 0deb9e6 transformer/react-refresh: Reserve capacity in hook key string ([ref]) (overlookmotel)
- 7b70347 transformer/react-refresh: Avoid allocating string in each hook call ([ref]) (Dunqing)

### Refactor

- ac097e9 transformer/class-properties: Rename file ([ref]) (overlookmotel)
- 059a5dd transformer/class-properties: Do not pass `ScopeId` into `insert_instance_inits` ([ref]) (overlookmotel)
- 0a38eea transformer/class-properties: Use `temp_var_name_base` to generate temp var names for `super` transform ([ref]) (overlookmotel)
- d1b7181 transformer/class-properties: Rename var ([ref]) (overlookmotel)
- 5a23d72 transformer/class-properties: Remove outdated comment ([ref]) (overlookmotel)
- b3a5f3e transformer/class-properties: Mark `transform_assignment_expression_if_super_member_assignment_target` as inline ([ref]) (Dunqing)

## [0.42.0] - 2024-12-18

- c071494 semantic: [**BREAKING**] Remove `SymbolTable::rename` method ([ref]) (overlookmotel)

### Features

- c16a851 napi/transform: Add `jsx: 'preserve'` option ([ref]) (Boshen)
- c30a982 span: Add `impl From<ArenaString> for Atom` ([ref]) (overlookmotel)
- 02b653c transformer/class-properties: Do not create temp var for template literal computed key ([ref]) (overlookmotel)
- feac02e transformer/class-properties: Only rename symbols if necessary ([ref]) (overlookmotel)
- 6bc530d transformer/class-properties: Transform super call expression that is inside static prop initializer ([ref]) (Dunqing)
- 53e2bc0 traverse: Add `TraverseScoping::rename_symbol` method ([ref]) (overlookmotel)

### Bug Fixes

- 9a30910 oxc_transformer: Inject_global_variables should considering string imported name ([ref]) (IWANABETHATGUY)
- 4924073 semantic: `ScopeTree::rename_binding` preserve order of bindings ([ref]) (overlookmotel)
- bb38065 transformer/class-properties: Do not transform `super.prop` in nested method within static prop initializer ([ref]) (overlookmotel)
- e76fbb0 transformer/class-properties: Fix symbol clashes in instance prop initializers ([ref]) (overlookmotel)
- c0576fa transformer/class-properties: Use UID for `args` in created class constructor ([ref]) (overlookmotel)
- d660d8d transformer/optional-chaining: Do not create unused reference when `noDocumentAll` assumption ([ref]) (overlookmotel)
- 4920c6a transformer/optional-chaining: Avoid creating a useless reference when `noDocumentAll` is true ([ref]) (Dunqing)

### Performance

- b31f123 transformer/class-properties: Do not re-generate same method key ([ref]) (overlookmotel)
- 8ca8fce transformer/class-properties: Reduce work updating scopes when transforming static prop initializers ([ref]) (overlookmotel)
- 80d0b3e transformer/class-properties: Fast path for instance prop initializer scope re-parenting ([ref]) (overlookmotel)
- 38aafa2 transformer/class-properties: Reduce size of `transform_call_expression_for_super_member_expr` ([ref]) (overlookmotel)

### Documentation

- 10a86b9 transformer: Fix comments ([ref]) (overlookmotel)
- f4cb5d3 transformer: Clarify comment ([ref]) (overlookmotel)
- 41a1456 transformer/class-properties: Correct doc comments ([ref]) (overlookmotel)
- 18441af transformer/class-properties: Remove oudated todo for assignment expression ([ref]) (Dunqing)
- 1317c00 transformer/class-properties: Clarify doc comments ([ref]) (overlookmotel)
- 9989b58 transformer/class-properties: Re-order file list in doc comment ([ref]) (overlookmotel)
- 7390048 transformer/class-properties: Reformat doc comment ([ref]) (overlookmotel)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)
- d59bbae transformer: Remove unneeded lint `#[allow]` ([ref]) (overlookmotel)
- 2c94236 transformer: Improve encapsulation of transforms ([ref]) (overlookmotel)
- 34091b2 transformer: Use `Expression::is_super` ([ref]) (overlookmotel)
- d4d7bc0 transformer/async-to-generator: Avoid allocating unnecessary `Atom`s ([ref]) (overlookmotel)
- 2e5ffd3 transformer/class-properties: Store `temp_var_is_created` on `ClassBindings` ([ref]) (overlookmotel)
- 27cc6da transformer/class-properties: Store `is_declaration` only on `ClassDetails` ([ref]) (overlookmotel)
- ee282f8 transformer/class-properties: Remove `move_expression`s ([ref]) (overlookmotel)
- 94b376a transformer/class-properties: Simplify logic for when to create temp binding ([ref]) (overlookmotel)
- ff9d1b3 transformer/class-properties: Comments about shorter output ([ref]) (overlookmotel)
- 6fc40f0 transformer/class-properties: Pass `BoundIdentifier`s by reference ([ref]) (overlookmotel)
- 69eeeea transformer/class-properties: Methods take `&self` where possible ([ref]) (overlookmotel)
- 98340bb transformer/class-properties: Use stack of `ClassDetails` ([ref]) (overlookmotel)
- 088dd48 transformer/class-properties: Shorten code ([ref]) (overlookmotel)
- 544ffbf transformer/class-properties: Split up code into multiple files ([ref]) (overlookmotel)
- dcaf674 transformer/class-properties: Rename file ([ref]) (overlookmotel)
- 6243980 transformer/class-properties: Instance prop inits visitor use `Visit` ([ref]) (overlookmotel)
- eb47d43 transformer/class-properties: Re-use existing `Vec` ([ref]) (overlookmotel)
- 1380b7b transformer/class-properties: Reduce visibility of method ([ref]) (overlookmotel)
- 0f5e078 transformer/class-properties: Rename `*_owner` to `owned_*` ([ref]) (Dunqing)
- 4ea90d4 transformer/react-refresh: Calculate signature key once ([ref]) (Dunqing)
- 15b9bff transformer/typescript: Reuse `Atom` ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

### Testing

- e766051 transformer: Skip test which uses filesystem under miri ([ref]) (overlookmotel)
- f39e65e transformer: Prevent lint error when running miri ([ref]) (overlookmotel)

## [0.41.0] - 2024-12-13

- fb325dc ast: [**BREAKING**] `span` field must be the first element ([ref]) (Boshen)

### Features

- e727ae9 transformer/class-properties: Transform super member expressions that are inside static prop initializer ([ref]) (Dunqing)

### Bug Fixes

- 5b7e1ad transformer: Remove span of define value ([ref]) (Hiroshi Ogawa)
- 14896cb transformer/class-properties: Create temp vars in correct scope ([ref]) (overlookmotel)
- 25bb6da transformer/class-properties: Fix `ScopeId`s in instance prop initializers ([ref]) (overlookmotel)
- 65b109a transformer/class-properties: No `raw` for generated `StringLiteral` ([ref]) (overlookmotel)
- 2964a61 transformer/class-properties: Unwrap failed when private field expression doesn't contain optional expression in `ChainExpression` ([ref]) (Dunqing)
- 6fa6785 transformer/class-properties: Panic when the callee or member is `ParenthesisExpression` or TS-syntax expressions. ([ref]) (Dunqing)
- bb22c67 transformer/class-properties: Fix `ScopeId`s in static prop initializers ([ref]) (overlookmotel)
- caa57f1 transformer/class-properties: Fix scope flags in static prop initializers ([ref]) (overlookmotel)

### Refactor

- b290ebd transformer: Handle `<CWD>` in test runner ([ref]) (Dunqing)
- e70deb9 transformer/class-properties: Locate instance props insertion location in separate step ([ref]) (overlookmotel)
- afc5f1e transformer/class-properties: De-deduplicate code ([ref]) (overlookmotel)
- 47a91d2 transformer/class-properties: Shorten code ([ref]) (overlookmotel)
- 54ef2b9 transformer/class-properties: Rename `debug_assert_expr_is_not_parenthesis_or_typescript_syntax` ([ref]) (overlookmotel)
- 3cdc47c transformer/class-properties: `#[inline(always)]` on `assert_expr_neither_parenthesis_nor_typescript_syntax` ([ref]) (overlookmotel)

### Testing

- d72c888 transformer/replace-global-defines: Remove panicking test ([ref]) (overlookmotel)

## [0.40.0] - 2024-12-10

- 5913200 transformer/class-properties: [**BREAKING**] Rename `ClassPropertiesOptions::loose` ([ref]) (overlookmotel)

- 72eab6c parser: [**BREAKING**] Stage 3 `import source` and `import defer` ([ref]) (Boshen)

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Features

- 7dcf6b4 ast, transformer: Add `AstBuilder::use_strict_directive` method ([ref]) (overlookmotel)
- cf2ee06 data_structures: Add rope ([ref]) (Boshen)
- 2803aec napi/transform: Return helpers information ([ref]) (Boshen)
- c98457d napi/transformer: Add runtime helper mode ([ref]) (Boshen)
- 2e69720 transformer/class-properties: Support `private_fields_as_properties` assumption ([ref]) (overlookmotel)
- 86d4c90 transformer/class-properties: Support for transforming `AssignmentTarget` ([ref]) (Dunqing)
- c793d71 transformer/class-properties: Transform `ChainExpression` ([ref]) (Dunqing)
- e010b6a transformer/logical-assignment-operators: No temp vars for literals ([ref]) (overlookmotel)
- 8705a29 transformer/var-declaration: Add a series of `create_var*` methods ([ref]) (Dunqing)
- e8518e9 transformer/var-declarations: Add `insert_var_with_init` method ([ref]) (Dunqing)

### Bug Fixes

- f7d41dd oxc_transform: Overlap replacement ([ref]) (IWANABETHATGUY)
- 245d7d9 oxc_transformer: Alias `es2015` to `es6` ([ref]) (Kevin Deng 三咲智子)
- f42dbdf transformer/class-properties: Output is not the same with Babel when PrivateFieldExpression is optional ([ref]) (Dunqing)
- f52b1db transformer/class-properties: Output is not the same with Babel when callee has optional ([ref]) (Dunqing)
- 97e4185 transformer/class-properties: Fix `SymbolFlags` for `_super` function ([ref]) (overlookmotel)
- de5b0b6 transformer/class-properties: Make `_super` function outside class strict mode ([ref]) (overlookmotel)
- 72b5d58 transformer/class-properties: Create temp var for `this` in computed key ([ref]) (overlookmotel)
- ad76d1d transformer/class-properties: Transform `delete` chain expression in static prop initializers ([ref]) (overlookmotel)
- e48769a transformer/logic-assignment-operator: Always create `IdentifierReference`s with `ReferenceId` ([ref]) (overlookmotel)

### Performance

- 6c82589 transformer/class-properties: Replace recursion with loop ([ref]) (overlookmotel)
- 463fc5f transformer/logic-assignment-operator: Inline `enter_expression` visitor ([ref]) (overlookmotel)

### Documentation

- 5806942 transformer/class-properties: Correct doc comment ([ref]) (overlookmotel)
- 583b36b transformer/class-properties: Remove oudated todo ([ref]) (Dunqing)

### Refactor

- 9c2a1b6 transformer: `duplicate_expression` do not produce temp var for `super` ([ref]) (overlookmotel)
- a750ebc transformer: `duplicate_expression` take `mutated_symbol_needs_temp_var` param ([ref]) (overlookmotel)
- b500f55 transformer: Introduce `TransformCtx::duplicate_expression` ([ref]) (overlookmotel)
- 75ba4a9 transformer: Use `NONE` in AST builder calls ([ref]) (overlookmotel)
- 1925ddc transformer: Rename `VarDeclarationsStore` methods ([ref]) (overlookmotel)
- 0ca10e2 transformer: Use `ctx.var_declarations.create_var*` methods ([ref]) (Dunqing)
- 016ae92 transformer/class-properties: Rename file ([ref]) (overlookmotel)
- 9cacf64 transformer/class-properties: Transform the remaining PrivateFieldExpression in ChainExpression first ([ref]) (Dunqing)
- 7e0f7eb transformer/class-properties: Prefer `contains` to `intersects` for bitflags ([ref]) (overlookmotel)
- 7344d21 transformer/class-properties: TODO comments for future optimizations ([ref]) (overlookmotel)
- dd55b84 transformer/class-properties: Shorten output when `_super` function ([ref]) (overlookmotel)
- ac910ee transformer/class-properties: Move code out of `transform_assignment_target` ([ref]) (overlookmotel)
- e67e981 transformer/class-properties: Shorten code ([ref]) (overlookmotel)
- ab3e1c3 transformer/class-properties: Add TODO comments ([ref]) (overlookmotel)
- 28ce187 transformer/class-properties: `duplicate_object_twice` method ([ref]) (overlookmotel)
- 8883968 transformer/class-properties: Use `duplicate_object` in `transform_expression_to_wrap_nullish_check` ([ref]) (Dunqing)
- 44fe854 transformer/class-properties: Move logic for handling `delete` of chain expression into `transform_unary_expression` ([ref]) (overlookmotel)
- 3d593ec var-declarations: Remove unnecessary `init` parameter from `insert_var` ([ref]) (Dunqing)

### Styling

- e5145b0 transformer/class-properties: Reformat doc comments ([ref]) (overlookmotel)

## [0.39.0] - 2024-12-04

- f2f31a8 traverse: [**BREAKING**] Remove unsound APIs ([ref]) (overlookmotel)

- b0e1c03 ast: [**BREAKING**] Add `StringLiteral::raw` field ([ref]) (Boshen)

### Features

- a784a82 oxc_transformer: Support jsx pragma that are long member expressions ([ref]) (IWANABETHATGUY)
- a23ce15 oxc_transformer: Replace_global_define for assignmentTarget ([ref]) (IWANABETHATGUY)
- 3539f56 transformer/class-properties: Support for transforming `TaggedTemplateExpresssion` ([ref]) (Dunqing)

### Bug Fixes

- 64f92e9 oxc_transform: Oxc dot define is postfix of some MemberExpr ([ref]) (IWANABETHATGUY)
- 6af8659 oxc_transformer: Correct generate `ThisExpr` and `import.meta` in jsx pragma ([ref]) (IWANABETHATGUY)
- 58a125f transformer/async-to-generator: Correct the `SymbolFlags` of function id in module ([ref]) (Dunqing)
- eb825ed transformer/class-properties: Replace references to class name with temp var in static prop initializers ([ref]) (overlookmotel)
- 0eadd9f transformer/class-properties: Create temp var for class where required ([ref]) (overlookmotel)
- 199076b transformer/class-properties: Transform private property accesses in static prop initializers ([ref]) (overlookmotel)
- 37842c1 transformer/object-rest-spread: Generate catch variable binding with correct `SymbolFlags` ([ref]) (Dunqing)

### Performance

- 7ebe8c2 transformer: Use `FxDashMap` for browser query cache ([ref]) (overlookmotel)
- 5ca6eea transformer/class-properties: Inline visitor methods ([ref]) (overlookmotel)
- 3b1e63e transformer/jsx: No string comparisons generating pragma expression ([ref]) (overlookmotel)

### Documentation

- 370d4b9 transformer/class-properties: Add missing docs ([ref]) (overlookmotel)

### Refactor

- d21448b semantic, transformer: Simplify `FxIndexMap` type aliases ([ref]) (overlookmotel)
- 7d1c12e transformer/class-properties: Rename misleadingly-named method ([ref]) (overlookmotel)
- 802233d transformer/class-properties: Remove pointless method ([ref]) (overlookmotel)
- a07f278 transformer/class-properties: `PrivatePropsStack` type ([ref]) (overlookmotel)
- 7bd6350 transformer/class-properties: Move creating temp var out of main loop ([ref]) (overlookmotel)
- ebd11fb transformer/class-properties: Exit `transform_class` faster if nothing to do ([ref]) (overlookmotel)
- dccff38 transformer/class-properties: `ResolvedPrivateProp` type ([ref]) (overlookmotel)
- 367b6c8 transformer/class-properties: `shortcut_static_class` take `SymbolId` ([ref]) (overlookmotel)
- ab1214d transformer/class-properties: Rename `class_binding` ([ref]) (overlookmotel)
- d5aaee7 transformer/class-properties: Remove defunct comments ([ref]) (overlookmotel)
- 968863b transformer/class-properties: Move transform logic of `callee` of `CallExpression` to `transform_private_field_callee` ([ref]) (Dunqing)
- 5261547 transformer/class-properties: Remove a branch from `transform_call_expression_impl` ([ref]) (overlookmotel)
- 1c4b29c transformer/class-properties: Correct comments ([ref]) (overlookmotel)
- 8ad52be transformer/jsx: `Pragma::parse` take a `&str` ([ref]) (overlookmotel)
- ef62b9d transformer/react-refresh: Use `generate_uid_in_current_hoist_scope` to add hoisted binding ([ref]) (Dunqing)

### Testing

- 71b3437 oxc_transformer: Define works differently with esbuild ([ref]) (翠 / green)
- 2158c38 transformer/jsx: Move tests setup into a macro ([ref]) (overlookmotel)

## [0.38.0] - 2024-11-26

- bb2c0c2 transformer: [**BREAKING**] Return `String` as error instead of OxcDiagnostic ([ref]) (Boshen)

### Features

- 59e7e46 napi/transform: Add `TransformOptions::target` API ([ref]) (Boshen)
- e9f9e82 oxc_transformer: Replace_global_define ThisExpression ([ref]) (IWANABETHATGUY)
- 8797849 oxc_transformer: Replace_global_define destructuring assignment optimization ([ref]) (IWANABETHATGUY)
- 4bb1dca oxc_transformer: ReplaceGlobalDefines for ChainExpr ([ref]) (IWANABETHATGUY)
- d8c0931 oxc_transformer: Use better diagnostic message for `ReplaceGlobalDefinesPlugin` ([ref]) (dalaoshu)
- 21614f2 oxc_transformer: ReplaceGlobalDefinesPlugin for ComputedMemberExpr ([ref]) (IWANABETHATGUY)
- 9778298 transformer: Class properties transform ([ref]) (overlookmotel)

### Bug Fixes

- 7ff9f13 transformer: Correct all ReferenceFlags ([ref]) (Dunqing)
- 4d6bd07 transformer/async-generator-functions: Correct all binding scope id ([ref]) (Dunqing)
- 97de0b7 transformer/class-properties: Transform `this` in static prop initializers ([ref]) (overlookmotel)
- d2745df transformer/class-properties: Stop searching for `super()` in `TSModuleBlock`s ([ref]) (overlookmotel)

### Performance

- e26916c transformer/optional-chaining: Mark `enter_expression` as inline ([ref]) (Dunqing)

### Documentation

- 2a5954a transformer/class-properties: Document transform options ([ref]) (overlookmotel)

### Refactor

- e5d49db transformer/class-properties: Placeholder method for transforming private field assignment patterns ([ref]) (overlookmotel)
- abb0e0e transformer/class-properties: Rename var ([ref]) (overlookmotel)
- 25823c8 transformer/class-properties: Safer use of `GetAddress` ([ref]) (overlookmotel)
- 3396b69 transformer/exponentiation-operator: Correct comment ([ref]) (overlookmotel)
- eb39a50 transformer/logic-assignment: Shorten code ([ref]) (overlookmotel)
- 6fd0fcb transformer/object-rest-spread: Avoid multiple symbol lookups ([ref]) (overlookmotel)
- 52784d2 transformer/optional-chaining: Avoid multiple symbol lookups ([ref]) (overlookmotel)

### Styling

- 111d722 transformer/optional-chaining: Code style nit ([ref]) (overlookmotel)

## [0.37.0] - 2024-11-21

- f059b0e ast: [**BREAKING**] Add missing `ChainExpression` from `TSNonNullExpression` ([ref]) (Boshen)

- 41a0e60 ast: [**BREAKING**] Remove `impl GetAddress for Function` ([ref]) (overlookmotel)

- 1cbc624 traverse: [**BREAKING**] Rename `TraverseCtx` methods for creating `IdentifierReference`s ([ref]) (overlookmotel)

- e84ea2c traverse: [**BREAKING**] Remove `TraverseCtx::clone_identifier_reference` ([ref]) (overlookmotel)

- 44375a5 ast: [**BREAKING**] Rename `TSEnumMemberName` enum variants ([ref]) (overlookmotel)

### Features

- 39afb48 allocator: Introduce `Vec::from_array_in` ([ref]) (overlookmotel)
- d608012 transform_conformance: Snapshot our transformed outputs ([ref]) (Boshen)
- 224775c transformer: Transform object rest spread ([ref]) (Boshen)
- 885e37f transformer: Optional Chaining ([ref]) (Boshen)
- 6a98ef1 transformer: Add `CompilerAssumptions` to `TransformContext` ([ref]) (Boshen)
- faf8dde traverse: Add methods for creating `Expression::Identifier`s ([ref]) (overlookmotel)

### Bug Fixes

- b57d00d tasks/compat_data: Fix misplaced features ([ref]) (Boshen)
- c5f4ee7 transformer: Correct code comments ([ref]) (overlookmotel)
- 389b84e transformer/arrow-function: Handle unicode when capitalizing property name ([ref]) (overlookmotel)
- 7d75130 transformer/async-to-generator: `arguments` isn't correct after transformation ([ref]) (Dunqing)
- 5b5c8a9 transformer/nullish-coalescing: Correct span ([ref]) (overlookmotel)

### Performance

- 510b95d transformer: Use `AstBuilder::vec_from_array` ([ref]) (overlookmotel)
- e09d2df transformer/arrow-function: Create super method binding names lazily ([ref]) (overlookmotel)
- 0a24703 transformer/arrow-function: Optimize `generate_super_binding_name` ([ref]) (overlookmotel)
- 44fd962 transformer/arrow-functions: Move arguments transform checks to aid inlining ([ref]) (overlookmotel)
- 26d3e96 transformer/arrow-functions: Store state of whether arguments needs transform ([ref]) (overlookmotel)

### Documentation

- e219ae8 transformer/nullish-coalescing: Clarify doc comment ([ref]) (overlookmotel)

### Refactor

- 4acf2db transformer: Helper loader methods take `Span` ([ref]) (overlookmotel)
- 871e19b transformer/arrow-function: Comments on possible improvement ([ref]) (overlookmotel)
- ea08c1f transformer/arrow-function: Reserve correct capacity for `Vec` ([ref]) (overlookmotel)
- 5cfe0b6 transformer/arrow-function: `generate_super_binding_name` take `&str` and `&TraverseCtx` ([ref]) (overlookmotel)
- 5d85386 transformer/arrow-functions: Use `IndexMap` for `super` getter/setters ([ref]) (overlookmotel)
- 9f5ae56 transformer/nullish-coalescing: Split main logic into separate function ([ref]) (overlookmotel)
- 345fbb9 transformer/nullish-coalescing: Avoid repeated symbol lookups ([ref]) (overlookmotel)

## [0.36.0] - 2024-11-09

- b11ed2c ast: [**BREAKING**] Remove useless `ObjectProperty::init` field ([ref]) (Boshen)

- 0e4adc1 ast: [**BREAKING**] Remove invalid expressions from `TSEnumMemberName` ([ref]) (Boshen)

- 846711c transformer: [**BREAKING**] Change API to take a `&TransformOptions` instead of `TransformOptions` ([ref]) (Boshen)

- d1d1874 ast: [**BREAKING**] Change `comment.span` to real position that contain `//` and `/*` ([ref]) (Boshen)

- 843bce4 ast: [**BREAKING**] `IdentifierReference::reference_id` return `ReferenceId` ([ref]) (overlookmotel)

### Features

- ad3a2f5 tasks/compat_data: Generate our own compat table ([ref]) (Boshen)
- b4258ee transformer: Add defaulted `Module::Preserve` option ([ref]) (Boshen)
- 324c3fe transformer: Add `TransformOptions::module` option ([ref]) (Boshen)
- a166a4a transformer: Add esbuild comma separated target API `--target=es2020,chrome58` ([ref]) (Boshen)
- 3a20b90 transformer: Add es target to `engineTargets` ([ref]) (Boshen)
- 22898c8 transformer: Warn BigInt when targeting < ES2020 ([ref]) (Boshen)
- a579011 transformer: Add features `ES2018NamedCapturingGroupsRegex` and `ES2018LookbehindRegex` ([ref]) (Boshen)
- 8573f79 transformer: Turn on async_to_generator and async_generator_functions plugins in enable_all ([ref]) (Dunqing)
- df77241 transformer: Enable `ArrowFunctionConverter` in `async-to-generator` and `async-generator-functions` plugins ([ref]) (Dunqing)
- b6a5750 transformer/arrow-function-converter: Move scope to changed scope for `this_var` if scope have changed ([ref]) (Dunqing)
- 1910227 transformer/async-to-generator: Support inferring the function name from the ObjectPropertyValue's key ([ref]) (Dunqing)
- ffa8604 transformer/async-to-generator: Do not transform await expression if is not inside async function ([ref]) (Dunqing)
- e536d47 transformer/babel: Add support for trying to get the `Module` from `BabelPlugins` ([ref]) (Dunqing)
- 5cfdc05 transformer/typescript: Support transform `export =` and `import = require(...)` when module is commonjs ([ref]) (Dunqing)

### Bug Fixes

- c82b273 transformer/async-generator-functions: Only transform object method in exit_function ([ref]) (Dunqing)
- b2a888d transformer/async-generator-functions: Incorrect transformation for `for await` if it's not placed in a block ([ref]) (Dunqing)
- 19892ed transformer/async-generator-functions: Transform incorrectly for `for await` if it's in LabeledStatement ([ref]) (Dunqing)
- ede10dc transformer/async-to-generator: Incorrect transform when super expression is inside async method ([ref]) (Dunqing)
- 293d072 transformer/async-to-generator: Only transform object method in exit_function ([ref]) (Dunqing)
- ae692d7 transformer/async_to_generator: Fix checking if function is class method ([ref]) (overlookmotel)
- eea4ab8 transformer/helper-loader: Incorrect `SymbolFlags` for default import when `SourceType` is script ([ref]) (Dunqing)

### Refactor

- de56083 transformer: Add `impl TryFrom<EngineTargets> for EnvOptions` ([ref]) (Boshen)
- 0a43c64 transformer: Move `ESTarget` to its own file ([ref]) (Boshen)
- 0e1f12c transformer: Remove unimplemented `EnvOptions::bugfixes` ([ref]) (Boshen)
- a981caf transformer: Add `Engine` enum for `EngineTargets` ([ref]) (Boshen)
- 8340243 transformer: Rename `Query` to `BrowserslistQuery` ([ref]) (Boshen)
- 481f7e6 transformer: Change `Targets` to `EngineTargets` ([ref]) (Boshen)
- 55e6989 transformer: Deserialize engine target strings to specific keys ([ref]) (Boshen)
- fdfd9a4 transformer: Use `scope_id` etc methods ([ref]) (overlookmotel)
- ff8bd50 transformer: Move implementation of ArrowFunction to common/ArrowFunctionConverter ([ref]) (Dunqing)
- 4a515be transformer/arrow-function-coverter: Rename function name and add some comments to explain confusing parts. ([ref]) (Dunqing)
- c307e1b transformer/arrow-functions: Pass `ArenaBox` as function param ([ref]) (overlookmotel)
- 217d433 transformer/arrow-functions: Remove unused `&mut self` function param ([ref]) (overlookmotel)
- 426df71 transformer/arrow-functions: Use `scope_id` method ([ref]) (overlookmotel)
- 11c5e12 transformer/arrow-functions: Correct comments ([ref]) (overlookmotel)
- 1238506 transformer/async-generator-function: Remove inactive `#[expect(clippy::unused_self)]` attrs ([ref]) (overlookmotel)
- 84ee581 transformer/async-generator-functions: Simplify identifying whether within an async generator function ([ref]) (overlookmotel)
- 1b12328 transformer/async-generator-functions: Use `clone` not `clone_in` on `LabelIdentifier` ([ref]) (overlookmotel)
- cd1006f transformer/async-generator-functions: Do not transform yield expression where inside generator function ([ref]) (Dunqing)
- 2c5734d transformer/async-generator-functions: Do not transform await expression where inside ArrowFunctionExpression ([ref]) (Dunqing)
- 5ce83bd transformer/async-generator-functions: Remove dead code for handle await expression ([ref]) (Dunqing)
- e04ee97 transformer/async-generator-functions: Move handling of `MethodDefinition`'s value to `exit_function` ([ref]) (Dunqing)
- b57d5a5 transformer/async-to-generator: Remove unused `&self` function param ([ref]) (overlookmotel)
- f80085c transformer/async-to-generator: Move handling of `MethodDefinition`'s value to `exit_function` ([ref]) (Dunqing)
- e2241e6 transformer/jsx-self: Remove unused `&self` function params ([ref]) (overlookmotel)
- 1dfd241 transformer/optional-catch-binding: Remove inactive `#[expect(clippy::unused_self)]` attr ([ref]) (overlookmotel)
- fd9b44c transformer/typescript: Remove inactive `#[expect(clippy::unused_self)]` attr ([ref]) (overlookmotel)

### Styling

- 38a6df6 transformer/arrow-functions: Semicolon after return statements ([ref]) (overlookmotel)
- 64b7e3a transformer/async-generator-functions: Import `oxc_allocator::Vec` as `ArenaVec` ([ref]) (overlookmotel)

## [0.35.0] - 2024-11-04

- b8daab3 transformer: [**BREAKING**] API to `TryFrom<&EnvOptions> for TransformOptions` and `TryFrom<&BabelOptions> TransformOptions` ([ref]) (Boshen)

### Features

- bfdbcf1 transformer: Add `EnvOptions::from_browerslist_query` API ([ref]) (Boshen)
- 21b8e49 transformer: Add `ESTarget` ([ref]) (Boshen)
- fcaba4a transformer: Add `TransformerOptions::env` with `EnvOptions` ([ref]) (Boshen)
- 1d906c6 transformer: Class properties transform skeleton ([ref]) (overlookmotel)
- 934cb5e transformer: Add `async_generator_functions` plugin ([ref]) (Dunqing)

### Bug Fixes

- a2244ff transformer/async-to-generator: Output is incorrect when arrow function without params ([ref]) (Dunqing)

### Refactor

- 7f1d1fe transform: Deserialize `BabelPreests::env` directly ([ref]) (Boshen)
- 76947e2 transform: Refactor Babel Targets ([ref]) (Boshen)
- d03e622 transformer: Do not use `AstBuilder::*_from_*` methods ([ref]) (overlookmotel)
- 9d384ad transformer: Use `identifier_reference_with_reference_id` builder method ([ref]) (overlookmotel)
- 4688a06 transformer: Use `*_with_scope_id` builder methods where possible ([ref]) (overlookmotel)
- 7122e00 transformer: Use `ctx.alloc` over `ctx.ast.alloc` where possible ([ref]) (overlookmotel)
- a3b68b4 transformer: Flatten dir structure of options/babel/env ([ref]) (Boshen)
- 6d92f36 transformer: Deserialize `BabelOptions::compiler_assumptions` ([ref]) (Boshen)
- f83a760 transformer: Deserialize `BabelOptions::presets` ([ref]) (Boshen)
- 52c20d6 transformer: Deserialize `BabelOptions::plugins` ([ref]) (Boshen)
- e921df6 transformer: Rename `EnvOptions` to `BabelEnvOptions` ([ref]) (Boshen)
- af5140f transformer: Isolate babel options logic ([ref]) (Boshen)
- 12aa910 transformer: Clean up `env/targets/query.rs` ([ref]) (Boshen)
- 3d174bb transformer: Clean up `BabelOptions` ([ref]) (Boshen)
- 6284f84 transformer: Use `Browserslist::Version` ([ref]) (Boshen)
- 5b11cdf transformer: Clean up TransformerOptions ([ref]) (Boshen)
- f0c87d4 transformer: Mark all EnvOptions as not implemented ([ref]) (Boshen)
- d9edef6 transformer: Combine ObjectRestSpread into a single file ([ref]) (Boshen)
- c945fe7 transformer: Import `oxc_allocator::Box` as `ArenaBox` ([ref]) (overlookmotel)
- fc1af2e transformer: Import `oxc_allocator::Vec` as `ArenaVec` ([ref]) (overlookmotel)
- 63e8bfe transformer: Rename `AString` to `ArenaString` ([ref]) (overlookmotel)
- 562bb9a transformer/async-to-generator: Move transform methods to `AsyncGeneratorExecutor` and make it public ([ref]) (Dunqing)
- e23f7e6 transformer/common: `VarDeclarations` insert either `var` or `let` statements ([ref]) (overlookmotel)
- e5ecbb9 transformer/jsx: Return `&mut T` not `&mut ArenaBox<T>` ([ref]) (overlookmotel)
- 9e66c29 transformer/react-refresh: Small refactor ([ref]) (overlookmotel)
- 1ca8cd2 transformer/react-refresh: Avoid panic for `init` of `VariableDeclarator` isn't a `BindingIdentifier` ([ref]) (Dunqing)
- 5f153ac transformer/react-refresh: Use `VarDeclarations` to insert declarators ([ref]) (Dunqing)
- df3b089 transformer/react-refresh: Use `StatementInjector` to insert statements ([ref]) (Dunqing)
- ae22671 transformer/typescript: Pass `&mut T` not `&mut ArenaBox<T>` ([ref]) (overlookmotel)

### Styling

- 86ab091 transformer/common: Split up `StatementInjectorStore` methods into blocks ([ref]) (overlookmotel)

### Testing

- 6133a50 transformer: Use a single integration test for faster compilation ([ref]) (Boshen)

## [0.34.0] - 2024-10-26

- 4618aa2 transformer: [**BREAKING**] Rename `TransformerOptions::react` to `jsx` ([ref]) (Boshen)

### Features

- 0d0bb17 transformer: Complete the async-to-generator plugin ([ref]) (Dunqing)

### Bug Fixes

- 4dc5e51 transformer: Only run typescript plugin for typescript source ([ref]) (Boshen)
- 076f5c3 transformer/typescript: Retain ExportNamedDeclaration without specifiers and declaration ([ref]) (Dunqing)

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)
- 2d95009 transformer: Implement `Debug` on `StatementInjector` internal types ([ref]) (overlookmotel)
- c383c34 transformer: Make `StatementInjectorStore` methods generic over `GetAddress` ([ref]) (overlookmotel)
- 1f29523 transformer: Rename ReactJsx to Jsx ([ref]) (Boshen)
- 333b758 transformer: `StatementInjectorStore` methods take `&Statement` as target ([ref]) (overlookmotel)
- c19996c transformer: Add `StatementInjectorStore::insert_many_before` method ([ref]) (overlookmotel)
- 7339dde transformer: `StatementInjectorStore::insert_many_after` take an iterator ([ref]) (overlookmotel)
- 4348eae transformer/typescript: Re-order visitor methods ([ref]) (overlookmotel)
- 3a56d59 transformer/typescript: Insert assignments after super by `StatementInjector` ([ref]) (Dunqing)
- 60f487a traverse: `TraverseCtx::generate_binding` take an `Atom` ([ref]) (overlookmotel)

## [0.33.0] - 2024-10-24

- 4d2d214 ast, transformer: [**BREAKING**] Remove `StringLiteral::new` method ([ref]) (overlookmotel)

- aeaa27a ast, parser, transformer, traverse: [**BREAKING**] Remove `BindingIdentifier::new` methods ([ref]) (overlookmotel)

- ecc9151 ast, parser, transformer, traverse: [**BREAKING**] Remove `IdentifierReference::new` methods ([ref]) (overlookmotel)

- c91ffbc ast, transformer: [**BREAKING**] Remove `IdentifierName::new` method ([ref]) (overlookmotel)

- 2bee4e2 ast, transformer: [**BREAKING**] Remove `BlockStatement::new` methods ([ref]) (overlookmotel)

- 8032813 regular_expression: [**BREAKING**] Migrate to new regexp parser API ([ref]) (leaysgur)

### Features

- 10484cd transformer: Class static block transform ([ref]) (overlookmotel)
- 7fbca9d transformer: Introduce `StatementInjector` helper ([ref]) (Dunqing)

### Bug Fixes

- 1107770 coverage: Inject babel helpers for transform ([ref]) (Boshen)
- b711ee1 transformer: After using StatementInjector, some statements disappeared ([ref]) (Dunqing)

### Documentation

- ab03535 transformer: Correct typos and reformat doc comments ([ref]) (overlookmotel)

### Refactor

- ab8aa2f allocator: Move `GetAddress` trait into `oxc_allocator` ([ref]) (overlookmotel)
- 0e9b695 ast: Change `plain_function` to accept `FunctionBody` as a required parameter ([ref]) (Dunqing)
- b8dfa19 transformer: Shorten code ([ref]) (overlookmotel)
- 759710a transformer: Methods only take `&TraverseCtx` where possible ([ref]) (overlookmotel)
- 06e06e3 transformer: Rename `OxcVec` to `AVec` ([ref]) (overlookmotel)
- e5f4b4a transformer/react-refresh: Dereference `ScopeId` as soon as possible ([ref]) (overlookmotel)
- 57685b2 transformer/react-refresh: Unwrap `BindingIdentifier::symbol_id` ([ref]) (overlookmotel)
- 4f6dc22 transformer/react-refresh: Avoid re-creating `Atom`s ([ref]) (overlookmotel)
- 8316069 transformer/react-refresh: Shorten code by using `BoundIdentifier` ([ref]) (overlookmotel)
- fdd69e4 transformer/typescript: Use `TraverseCtx::generate_binding` to create a symbol ([ref]) (Dunqing)

### Styling

- 871b9f5 transformer/react-refresh: Fix whitespace ([ref]) (overlookmotel)

## [0.32.0] - 2024-10-19

- 5200960 oxc: [**BREAKING**] Remove passing `Trivias` around ([ref]) (Boshen)

### Features

- a01a5df transformer: Pass TransformerCtx to async-to-generator plugin ([ref]) (Dunqing)
- a9260cf transformer: `async-to-generator` plugin. ([ref]) (Ethan Goh)
- 8fe1b0a transformer: Support helper loader ([ref]) (Dunqing)
- ab51c2a transformer: Support `DefaultImport` in `ModuleImports` ([ref]) (Dunqing)
- a3dea9c transformer/async-to-generator: Handle arrow-function correctly ([ref]) (Dunqing)
- 41c8675 transformer/object-rest-spread: Using helper loader ([ref]) (Dunqing)

### Bug Fixes

- 1d3d256 transformer: Correctly trim JSX ([ref]) (magic-akari)
- c6f2b5f transformer: `HelperLoader` common transform: do not assume `babelHelpers` is global ([ref]) (overlookmotel)
- 85d93ed transformer: Arrow function transform: correctly resolve `this` in class accessor properties ([ref]) (overlookmotel)

### Performance

- f70a413 transformer: Object spread transform: do not lookup `Object` binding if not needed ([ref]) (overlookmotel)

### Documentation

- f3451d7 transformer/async-to-generator: Remove empty lines from doc comment ([ref]) (overlookmotel)
- 448388a transformer/module_imports: Update outdated comments ([ref]) (Dunqing)

### Refactor

- 856cab5 ecmascript: Move ToInt32 from `oxc_syntax` to `oxc_ecmascript` ([ref]) (Boshen)
- 1ba2a24 ecmascript: Remove `HasProto` which is not part of the spec ([ref]) (Boshen)
- 435a89c oxc: Remove useless `allocator.alloc(program)` calls ([ref]) (Boshen)
- 9281234 transformer: Shorten imports ([ref]) (overlookmotel)
- 3af0840 transformer: `HelperLoader`: add import immediately ([ref]) (overlookmotel)
- f81aa7f transformer: `HelperLoader` common transform: comments ([ref]) (overlookmotel)
- 679cc68 transformer: `HelperLoader` common transform: construct string directly in arena ([ref]) (overlookmotel)
- c346ebb transformer: `HelperLoader` common transform: `Helper` enum ([ref]) (overlookmotel)
- 7a028b3 transformer: Remove unnecessary `#![warn]` attr ([ref]) (overlookmotel)
- 8c6afe0 transformer: Reorder imports ([ref]) (overlookmotel)
- 779ff46 transformer: `HelperLoader` common transform: `Helper` struct ([ref]) (overlookmotel)
- bc24a24 transformer: `HelperLoader` common transform: use hashmap `Entry` API ([ref]) (overlookmotel)
- 9f02fc7 transformer: `HelperLoader` common transform: re-order fields ([ref]) (overlookmotel)
- 50ecade transformer: `HelperLoader` common transform: remove `Rc`s ([ref]) (overlookmotel)
- 1c1e9fc transformer: `HelperLoader` common transform: reorder methods ([ref]) (overlookmotel)
- c9054c8 transformer: Rename `ImportKind` to `Import` ([ref]) (overlookmotel)
- 9542c4e transformer: Add more specific methods to `ModuleImportsStore` ([ref]) (overlookmotel)
- 7e57a1d transformer: `ImportKind` use `BoundIdentifier` ([ref]) (overlookmotel)
- 602df9d transformer: Re-order fields of `Common` and `TransformCtx` ([ref]) (overlookmotel)
- 390abca transformer/async-to-generator: Use `helper_call_expr` ([ref]) (Dunqing)
- 2ff917f transformer/async-to-generator: Move internal methods below entry points ([ref]) (Dunqing)

### Styling

- 9d43a11 transformer: Re-order dependencies ([ref]) (overlookmotel)

## [0.31.0] - 2024-10-08

- 01b878e parser: [**BREAKING**] Use `BindingIdentifier` for `namespace` declaration names ([ref]) (DonIsaac)

- 020bb80 codegen: [**BREAKING**] Change to `CodegenReturn::code` and `CodegenReturn::map` ([ref]) (Boshen)

- 409dffc traverse: [**BREAKING**] `generate_uid` return a `BoundIdentifier` ([ref]) (overlookmotel)

- 5a73a66 regular_expression: [**BREAKING**] Simplify public APIs ([ref]) (leaysgur)

- 4f6bc79 transformer: [**BREAKING**] Remove `source_type` param from `Transformer::new` ([ref]) (overlookmotel)

- 82ab689 transformer,minifier: [**BREAKING**] Move define and inject plugin from minifier to transformer ([ref]) (Boshen)

### Features

- c3c3447 data_structures: Add `oxc_data_structures` crate; add stack ([ref]) (Boshen)
- 51a78d5 napi/transform: Rename all mention of React to Jsx; remove mention of `Binding` ([ref]) (Boshen)
- 9e62396 syntax_operations: Add crate `oxc_ecmascript` ([ref]) (Boshen)
- cf20f3a transformer: Exponentiation transform: support private fields ([ref]) (overlookmotel)

### Bug Fixes

- 9736aa0 oxc_transformer: Define `import.meta` and `import.meta.*` ([ref]) (IWANABETHATGUY)
- 2bcd12a transformer: Exponentiation transform: fix reference flags ([ref]) (overlookmotel)
- 28cbfa7 transformer: Exponentiation transform: fix temp var names ([ref]) (overlookmotel)
- 3a4bcc7 transformer: Exponentiation transform: fix temp var names ([ref]) (overlookmotel)
- ccb7bdc transformer: Exponentiation transform: do not replace object when private property ([ref]) (overlookmotel)
- 56d50cf transformer: Exponentiation transform: do not assume `Math` is not a local var ([ref]) (overlookmotel)
- bd81c51 transformer: Exponentiation transform: fix duplicate symbols ([ref]) (overlookmotel)
- 06797b6 transformer: Logical assignment operator transform: fix reference IDs ([ref]) (overlookmotel)
- 4b42047 transformer: Fix memory leak in `ReplaceGlobalDefines` ([ref]) (overlookmotel)
- a28926f transformer: Fix inserting `require` with `front` option ([ref]) (overlookmotel)
- b92fe84 transformer: `NonEmptyStack::push` write value before updating cursor ([ref]) (overlookmotel)

### Performance

- 788e444 transformer: Parse options from comments only once ([ref]) (overlookmotel)
- da2b2a4 transformer: Look up `SymbolId` for `require` only once ([ref]) (overlookmotel)
- 40bd919 transformer: Faster parsing JSX pragmas from comments ([ref]) (overlookmotel)

### Documentation

- eb1d0b8 transformer: Exponentiation transform: update doc comments ([ref]) (overlookmotel)

### Refactor

- bd5fb5a transformer: Exponentiation transform: rename methods ([ref]) (overlookmotel)
- 4aa4e6b transformer: Exponentiation transform: do not wrap in `SequenceExpression` if not needed ([ref]) (overlookmotel)
- a15235a transformer: Exponentiation transform: no cloning ([ref]) (overlookmotel)
- 7d93b25 transformer: Exponentiation transform: split into 2 paths ([ref]) (overlookmotel)
- 15cc8af transformer: Exponentiation transform: break up into functions ([ref]) (overlookmotel)
- 7f5a94b transformer: Use `Option::get_or_insert_with` ([ref]) (overlookmotel)
- 0cea6e9 transformer: Exponentiation transform: reduce identifier cloning ([ref]) (overlookmotel)
- ac7a3ed transformer: Logical assignment transform: reduce identifier cloning ([ref]) (overlookmotel)
- 527f7c8 transformer: Nullish coalescing transform: no cloning identifier references ([ref]) (overlookmotel)
- 7b62966 transformer: Move `BoundIdentifier` into `oxc_traverse` crate ([ref]) (overlookmotel)
- c7fbf68 transformer: Logical assignment operator transform: no cloning identifier references ([ref]) (overlookmotel)
- f0a74ca transformer: Prefer `create_bound_reference_id` to `create_reference_id` ([ref]) (overlookmotel)
- ba3e85b transformer: Fix spelling ([ref]) (overlookmotel)
- bc757c8 transformer: Move functionality of common transforms into stores ([ref]) (overlookmotel)
- 1c31932 transformer: Rename var in `VarDeclarations` common transform ([ref]) (overlookmotel)
- 0400ff9 transformer: `VarDeclarations` common transform: check if at top level with `ctx.parent()` ([ref]) (overlookmotel)
- 235cdba transformer: Use AstBuilder instance from TraverseCtx ([ref]) (overlookmotel)
- a7ed29e transformer: Insert `import` statement or `require` depending on source type ([ref]) (overlookmotel)
- 4c63f0e transformer: Rename methods ([ref]) (overlookmotel)
- 900cb46 transformer: Convert `ModuleImports` into common transform ([ref]) (overlookmotel)
- 00e2802 transformer: Introduce `TopLevelStatements` common transform ([ref]) (overlookmotel)
- 70d4c56 transformer: Rename `VarDeclarationsStore` methods ([ref]) (overlookmotel)
- 81be545 transformer: Export `var_declarations` module from `common` module ([ref]) (overlookmotel)
- 02fedf5 transformer: Shorten import ([ref]) (overlookmotel)
- f2ac584 transformer: Use TraverseCtx's ast in ModuleImports ([ref]) (Dunqing)
- 21b08ba transformer: Shared `VarDeclarations` ([ref]) (overlookmotel)
- 0dd9a2e traverse: Add helper methods to `BoundIdentifier` ([ref]) (overlookmotel)

## [0.30.5] - 2024-09-29

### Bug Fixes

- bfd1988 transformer/react: Should not collect use-hooks if it's a nested member expression ([ref]) (Dunqing)

### Refactor

- 375bebe transformer: Improve parsing React pragmas ([ref]) (overlookmotel)
- 0836f6b transformer: Move parsing pragmas into TS transform ([ref]) (overlookmotel)
- 30424fa transformer: TS transforms only store options they need ([ref]) (overlookmotel)

## [0.30.4] - 2024-09-28

### Bug Fixes

- 64d4756 transformer: Fix debug assertion in `Stack` ([ref]) (overlookmotel)

### Refactor

- 7bc3988 transformer: Remove dead code ([ref]) (overlookmotel)
- 07fe45b transformer: Exponentiation operator: convert to match ([ref]) (overlookmotel)
- 4387845 transformer: Share `TypeScriptOptions` with ref not `Rc` ([ref]) (overlookmotel)
- 09e41c2 transformer: Share `TransformCtx` with ref not `Rc` ([ref]) (overlookmotel)
- 58fd6eb transformer: Pre-allocate more stack space ([ref]) (overlookmotel)
- 9ac80bd transformer: Add wrapper around `NonNull` ([ref]) (overlookmotel)
- c50500e transformer: Move common stack functionality into `StackCommon` trait ([ref]) (overlookmotel)
- 9839059 transformer: Simplify `StackCapacity` trait ([ref]) (overlookmotel)

## [0.30.2] - 2024-09-27

### Features

- 60c52ba ast: Allow passing span to `void_0` method ([ref]) (Dunqing)
- 28da771 transformer: Do not transform `**` with bigint literals ([ref]) (Boshen)

### Bug Fixes

- c8682e9 semantic,codegen,transformer: Handle definite `!` operator in variable declarator ([ref]) (Boshen)

### Performance

- 85aff19 transformer: Introduce `Stack` ([ref]) (overlookmotel)
- ad4ef31 transformer: Introduce `NonEmptyStack` ([ref]) (overlookmotel)

### Refactor

- e60ce50 transformer: Add `SparseStack::with_capacity` method ([ref]) (overlookmotel)
- 1399d2c transformer: Move `SparseStack` definition into folder ([ref]) (overlookmotel)
- 6bd29dd transformer: Add more debug assertions ([ref]) (overlookmotel)
- c90b9bf transformer: Rename `SparseStack` methods ([ref]) (overlookmotel)
- 2b380c8 transformer: Remove unsued `self.ctx` ([ref]) (Boshen)

### Testing

- a4cec75 transformer: Enable tests ([ref]) (overlookmotel)

## [0.30.1] - 2024-09-24

### Performance

- 7b90d79 transformer: `SparseStack` always keep minimum 1 entry ([ref]) (overlookmotel)
- 28fe80a transformer: Logical assignment operator transform use `SparseStack` ([ref]) (overlookmotel)
- 9f7d4b7 transformer: Exponentiation operator transform use `SparseStack` ([ref]) (overlookmotel)
- 5dc0154 transformer: Nullish coalescing operator transform use `SparseStack` ([ref]) (overlookmotel)
- 618e89e transformer: Arrow function transform: reduce stack memory usage ([ref]) (overlookmotel)

### Documentation

- 860f108 transformer: Add to arrow functions transform docs ([ref]) (overlookmotel)

### Refactor

- f02bf51 transformer: Arrow function transform: remove unnecessary assertion ([ref]) (overlookmotel)

## [0.30.0] - 2024-09-23

- c96b712 syntax: [**BREAKING**] Remove `SymbolFlags::ArrowFunction` ([ref]) (overlookmotel)

### Features

- 3230ae5 semantic: Add `SemanticBuilder::with_excess_capacity` ([ref]) (overlookmotel)
- a07f03a transformer: Sync `Program::source_type` after transform ([ref]) (Boshen)

### Bug Fixes

- 87323c6 transformer: Arrow function transform: prevent stack getting out of sync ([ref]) (overlookmotel)
- 4e9e838 transformer: Fix arrow function transform ([ref]) (overlookmotel)
- 4d5c4f6 transformer: Fix reference flags in logical assignment operator transform ([ref]) (overlookmotel)
- d335a67 transformer: Fix references in logical assignment operator transform ([ref]) (overlookmotel)
- 9758c1a transformer: JSX source: add `var _jsxFileName` statement ([ref]) (overlookmotel)
- 49ee1dc transformer: Arrow function transform handle `this` in arrow function in class static block ([ref]) (overlookmotel)
- 172fa03 transformer: Fix stacks in arrow function transform ([ref]) (overlookmotel)
- d74c7fa transformer: Remove `AstBuilder::copy` from arrow functions transform ([ref]) (overlookmotel)
- 3cc38df transformer/react: React refresh panics when encounter `use` hook ([ref]) (Dunqing)

### Performance

- ff7d9c1 transformer: Arrow function transform: calculate whether `this` is in arrow function lazily ([ref]) (Dunqing)
- fd70c4b transformer: Arrow function transform more efficient scope search ([ref]) (overlookmotel)
- 56703a3 transformer: Make branch more predictable in arrow function transform ([ref]) (overlookmotel)
- 36e698b transformer: Call `transform_jsx` in `exit_expression` rather than `enter_expression` ([ref]) (Dunqing)
- aac8316 transformer/react: Improve `is_componentish_name`'s implementation ([ref]) (Dunqing)

### Documentation

- 7085829 transformer: Arrow function transform: comment about incomplete implementation ([ref]) (overlookmotel)
- 66b4688 transformer: React: convert docs to standard format ([ref]) (overlookmotel)
- 7f05eed transformer: Add comment about missing features in arrow function transform ([ref]) (overlookmotel)
- 8770647 transformer: Correct docs for arrow function transform ([ref]) (overlookmotel)

### Refactor

- 155d7fc transformer: Arrow function transform: ignore type fields when finding enclosing arrow function ([ref]) (overlookmotel)
- 2cf5607 transformer: Split up logical assignment operator transform into functions ([ref]) (overlookmotel)
- 41fbe15 transformer: Internal functions not `pub` in logical assignment operator transform ([ref]) (overlookmotel)
- b11d91c transformer: Remove nested match in logical assignment operator transform ([ref]) (overlookmotel)
- 52c9903 transformer: JSX: use `AstBuilder::vec_from_iter` ([ref]) (overlookmotel)
- 74364ad transformer: JSX: merge `transform_jsx_attribute_item` into `transform_jsx` ([ref]) (overlookmotel)
- d2eaa7d transformer: Reorder match arms in JSX transform ([ref]) (overlookmotel)
- 58a8327 transformer: Simplify match in JSX transform ([ref]) (overlookmotel)
- b9c4564 transformer: Transformer example output semantic + transformer errors ([ref]) (overlookmotel)
- 03e02a0 transformer: Comment about potential improvement to arrow function transform ([ref]) (overlookmotel)
- 40cdad5 transformer: Remove repeat code in arrow function transform ([ref]) (overlookmotel)
- 3dd188c transformer: Deref `SymbolId` immediately ([ref]) (overlookmotel)
- 03a9e1a transformer: Reorder methods in arrow function transform ([ref]) (overlookmotel)
- 4d97184 transformer: Rename vars in arrow function transform ([ref]) (overlookmotel)
- 01c5b7c transformer: Shorten code in arrow functions transform ([ref]) (overlookmotel)
- 85ac3f7 transformer: Arrow functions transform do not wrap function expressions in parentheses ([ref]) (overlookmotel)
- 1c1353b transformer: Use AstBuilder instead of using struct constructor ([ref]) (Boshen)

## [0.29.0] - 2024-09-13

### Features

- 953fe17 ast: Provide `NONE` type for AST builder calls ([ref]) (overlookmotel)

### Bug Fixes

- 77d9170 transformer/react: IsStaticChildren should be false when there is only one child ([ref]) (Dunqing)

### Refactor

- 4bdc202 rust: Remove some #[expect(unused)] ([ref]) (Boshen)
- cc0408b semantic: S/AstNodeId/NodeId ([ref]) (Boshen)

## [0.28.0] - 2024-09-11

- ee4fb42 ast: [**BREAKING**] Reduce size of `WithClause` by `Box`ing it ([ref]) (Boshen)

- b060525 semantic: [**BREAKING**] Remove `source_type` argument from `SemanticBuilder::new` ([ref]) (Boshen)

### Features

- 95a6d99 transformer: Enable the react refresh plugin in enable_all ([ref]) (Dunqing)
- 7b543df transformer/react: Handle `refresh_sig` and `refresh_reg` options correctly ([ref]) (Dunqing)

### Bug Fixes

- 1bc08e2 coverage: Parse babel unambiguously ([ref]) (Boshen)
- 919d17f transform_conformance: Only print semantic mismatch errors when output is correct ([ref]) (Boshen)
- 505d064 transformer: JSX transform delete references for `JSXClosingElement`s ([ref]) (overlookmotel)
- 9b7ecc7 transformer: RegExp transform only set span on final expression ([ref]) (overlookmotel)
- d1ece19 transformer: RegExp transform handle `Term::Quantifier` ([ref]) (overlookmotel)
- a1afd48 transformer/react: Incorrect scope_id for var hoisted in fast refresh plugin ([ref]) (Dunqing)
- f2f5e5a transformer/react: Missing scope_id for function in fast refresh plugin ([ref]) (Dunqing)
- a891c31 transformer/react: Refresh plugin has incorrect reference flags ([ref]) (Dunqing)
- 3e8b96f transformer/react: The refresh plugin cannot handle member expressions with React hooks ([ref]) (Dunqing)
- 0739b5f transformer/react: Don't transform declaration of function overloads ([ref]) (Dunqing)
- 3bf6aaf transformer/react: Support `emit_full_signatures` option in refresh plugin ([ref]) (Dunqing)
- 36d864a transformer/react: Don't transform if the variable does not have a value reference ([ref]) (Dunqing)

### Performance


### Documentation

- 9282647 transformer: Comment on RegExp transform for potential improvement ([ref]) (overlookmotel)

### Refactor

- 0ac420d linter: Use meaningful names for diagnostic parameters ([ref]) (Don Isaac)
- ce71982 transformer: Shorten code in JSX transform ([ref]) (overlookmotel)
- 758a10c transformer: RegExp transform reuse var ([ref]) (overlookmotel)
- fad0a05 transformer: RegExp transform unbox early ([ref]) (overlookmotel)

## [0.27.0] - 2024-09-06

- cba93f5 ast: [**BREAKING**] Add `ThisExpression` variants to `JSXElementName` and `JSXMemberExpressionObject` ([ref]) (overlookmotel)

### Features

- 32d4bbb transformer: Add `TransformOptions::enable_all` method ([ref]) (Boshen)
- c59d8b3 transformer: Support all /regex/ to `new RegExp` transforms ([ref]) (Dunqing)

### Bug Fixes

- 8f9627d transformer: RegExp transform do not transform invalid regexps ([ref]) (overlookmotel)
- 2060efc transformer: RegExp transform don't transform all RegExps ([ref]) (overlookmotel)
- cfe5497 transformer: Do not create double reference in JSX transform ([ref]) (overlookmotel)
- 0617249 transformer/nullish-coalescing-operator: Incorrect reference flags ([ref]) (Dunqing)

### Performance

- ed8937e transformer: Memoize rope instance ([ref]) (Dunqing)
- bfab091 transformer: Store needed options only on `RegExp` ([ref]) (overlookmotel)
- b4765af transformer: Pre-calculate if unsupported patterns in RegExp transform ([ref]) (overlookmotel)
- 182ab91 transformer: Pre-calculate unsupported flags in RegExp transform ([ref]) (overlookmotel)

### Refactor

- a96866d transformer: Re-order imports ([ref]) (overlookmotel)
- 6abde0a transformer: Clarify match in RegExp transform ([ref]) (overlookmotel)
- 09c522a transformer: RegExp transform report pattern parsing errors ([ref]) (overlookmotel)
- dd19823 transformer: RegExp transform do not take ownership of `Pattern` then reallocate it ([ref]) (overlookmotel)
- 2514cc9 transformer/react: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)
- c984219 transformer/typescript: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)

## [0.26.0] - 2024-09-03

- 1aa49af ast: [**BREAKING**] Remove `JSXMemberExpressionObject::Identifier` variant ([ref]) (Dunqing)

- 32f7300 ast: [**BREAKING**] Add `JSXElementName::IdentifierReference` and `JSXMemberExpressionObject::IdentifierReference` ([ref]) (Dunqing)

- 23e8456 traverse: [**BREAKING**] `TraverseCtx::ancestor` with level 0 = equivalent to `parent` ([ref]) (overlookmotel)

- 582ce9e traverse: [**BREAKING**] `TraverseCtx::ancestor` return `Ancestor::None` if out of bounds ([ref]) (overlookmotel)

### Features

- f81e8a1 linter: Add `oxc/no-async-endpoint-handlers` ([ref]) (DonIsaac)
- d04857b transformer: Support `Targets::from_query` method ([ref]) (Dunqing)
- 3d4a64c transformer: Make `Targets` public ([ref]) (Dunqing)
- 0eb7602 transformer: Support `TransformOptions::from_preset_env` API ([ref]) (Dunqing)
- 08dc0ad transformer: Add `object-spread` plugin ([ref]) (magic-akari)
- 01c0c3e transformer: Add remaining options to transformer options ([ref]) (Boshen)
- 056c667 transformer/arrow-functions: The output that uses `this` inside blocks doesn't match Babel ([ref]) (Dunqing)
- 0abfc50 transformer/typescript: Support `rewrite_import_extensions` option ([ref]) (Dunqing)

### Bug Fixes

- 35f03db transformer: `ArrowfunctionExpression`'s expression is true but has more than one body statement ([ref]) (Dunqing)
- 8d6b05c transformer: Class property with typescript value should not be removed ([ref]) (Boshen)
- 47e69a8 transformer-optional-catch-binding: The `unused` binding is not in the correct scope ([ref]) (Dunqing)
- 94ff94c transformer/arrow-functions: Reaches `unreachable` when `<this.foo>` is inside an arrow function ([ref]) (Dunqing)
- f8bb022 transformer/arrow-functions: Remove `SymbolFlags::ArrowFunction` ([ref]) (Dunqing)
- d9ba5ad transformer/arrow-functions: Correct scope for `_this` ([ref]) (Dunqing)
- 3acb3f6 transformer/react: Mismatch output caused by incorrect transformation ordering ([ref]) (Dunqing)
- 5754c89 transformer/typescript: Remove accessibility from `AccessorProperty` ([ref]) (Dunqing)

### Performance

- a1523c6 transformer: Remove an allocation from arrow functions transform ([ref]) (overlookmotel)

### Documentation

- 8334bd4 transformer: Add documentation for `Targets::get_targets` ([ref]) (Dunqing)
- d51a954 transformer: Add documentation for arrow-functions plugin ([ref]) (Dunqing)

### Refactor

- 960e1d5 ast: Rename `IdentifierReference::new_with_reference_id` ([ref]) (overlookmotel)
- 0de844d transformer: Remove unnecessary code from JSX transform ([ref]) (overlookmotel)
- 5136f01 transformer: Remove unnecessary type annotation ([ref]) (overlookmotel)
- 260c9d2 transformer/es2015: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)
- 1645115 transformer/object-reset-spread: Make plugin initialization unconditional ([ref]) (Dunqing)
- d2666fe transformer/object-rest-spread: Move plugin-relates files to `object_rest_spread` mod ([ref]) (Dunqing)
- 7e2a7af transformer/react: Remove `CalculateSignatureKey` implementation from refresh ([ref]) (Dunqing)

## [0.25.0] - 2024-08-23

- 78f135d ast: [**BREAKING**] Remove `ReferenceFlag` from `IdentifierReference` ([ref]) (Boshen)

- 5f4c9ab semantic: [**BREAKING**] Rename `SymbolTable::get_flag` to `get_flags` ([ref]) (overlookmotel)

- 58bf215 semantic: [**BREAKING**] Rename `Reference::flag` and `flag_mut` methods to plural ([ref]) (overlookmotel)

- c4c08a7 ast: [**BREAKING**] Rename `IdentifierReference::reference_flags` field ([ref]) (overlookmotel)

- d262a58 syntax: [**BREAKING**] Rename `ReferenceFlag` to `ReferenceFlags` ([ref]) (overlookmotel)

- c30e2e9 semantic: [**BREAKING**] `Reference::flag` method return `ReferenceFlag` ([ref]) (overlookmotel)

- f88970b ast: [**BREAKING**] Change order of fields in CallExpression ([ref]) (Burlin)

### Features

- 4b49cf8 transformer: Always pass in symbols and scopes ([ref]) (Boshen)
- f51d3f9 transformer/nullish-coalescing-operator: Handles nullish coalescing expression in the FormalParamter ([ref]) (Dunqing)
- f794870 transformer/nullish-coalescing-operator: Generate the correct binding name ([ref]) (Dunqing)
- 72ff2c6 transformer/nullish-coalescing-operator: Add comments in top of file ([ref]) (Dunqing)

### Bug Fixes

- 6ffbd78 transformer: Remove an `AstBuilder::copy` call from TS namespace transform ([ref]) (overlookmotel)
- a8dfdda transformer: Remove an `AstBuilder::copy` call from TS module transform ([ref]) (overlookmotel)
- 1467eb3 transformer: Remove an `AstBuilder::copy` call from TS enum transform ([ref]) (overlookmotel)
- 1365feb transformer: Remove an `AstBuilder::copy` call for TS `AssignmentTarget` transform ([ref]) (overlookmotel)
- edacf93 transformer: Remove an `AstBuilder::copy` call ([ref]) (overlookmotel)
- 3b35332 transformer/logical-assignment-operators: Fix semantic errors ([ref]) (Dunqing)

### Documentation

- 178d1bd transformer: Add documentation for exponentiation-operator plugin ([ref]) (Dunqing)
- d50eb72 transformer: Add documentation for `optional-catch-binding` plugin ([ref]) (Dunqing)
- 4425b17 transformer: Add documentation for `logical-assignment-operators` plugin ([ref]) (Dunqing)
- 1bd5853 transformer: Updated README re: order of methods ([ref]) (overlookmotel)

### Refactor

- cca7440 ast: Replace `AstBuilder::move_statement_vec` with `move_vec` ([ref]) (overlookmotel)
- 96422b6 ast: Make AstBuilder non-exhaustive ([ref]) (DonIsaac)
- ca70cc7 linter, mangler, parser, semantic, transformer, traverse, wasm: Rename various `flag` vars to `flags` ([ref]) (overlookmotel)
- 8d15e65 transformer: Use `into_member_expression` ([ref]) (overlookmotel)
- 4796ece transformer: TS annotations transform use `move_expression` ([ref]) (overlookmotel)
- a9fcf29 transformer/es2016: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)
- deda6ac transformer/es2019: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)
- 9df2f80 transformer/es2020: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)
- 3f9433c transformer/es2021: Move all entry points to implementation of Traverse trait ([ref]) (Dunqing)
- c60a50d transformer/exponentiation-operator: Use built-in `ctx.clone_identifier_reference` ([ref]) (Dunqing)
- bcc8da9 transformer/logical-assignment-operator: Use `ctx.clone_identifier_reference` ([ref]) (Dunqing)
- 38d4434 transformer/nullish-coalescing-operator: Move internal methods to bottom of the file ([ref]) (Dunqing)

## [0.24.3] - 2024-08-18

### Features

- d49fb16 oxc_codegen: Support generate range leading comments ([ref]) (IWANABETHATGUY)
- f1fcdde transformer: Support react fast refresh ([ref]) (Dunqing)
- 0d79122 transformer: Support logical-assignment-operators plugin ([ref]) (Dunqing)
- ab1d08c transformer: Support `optional-catch-binding` plugin ([ref]) (Dunqing)
- 69da9fd transformer: Support nullish-coalescing-operator plugin ([ref]) (Dunqing)
- 3a66e58 transformer: Support exponentiation operator plugin ([ref]) (Dunqing)
- f88cbcd transformer: Add `BoundIdentifier::new_uid_in_current_scope` method ([ref]) (overlookmotel)
- 1e6d0fe transformer: Add methods to `BoundIdentifier` ([ref]) (overlookmotel)

### Bug Fixes

- 2476dce transformer: Remove an `ast.copy` from `NullishCoalescingOperator` transform ([ref]) (overlookmotel)
- 248a757 transformer/typescript: Typescript syntax within `SimpleAssignmentTarget` with `MemberExpressions` is not stripped ([ref]) (Dunqing)

### Documentation

- 9c700ed transformer: Add README including style guide ([ref]) (overlookmotel)

### Refactor

- 1eb59d2 ast, isolated_declarations, transformer: Mark `AstBuilder::copy` as an unsafe function ([ref]) (overlookmotel)
- 452187a transformer: Rename `BoundIdentifier::new_uid_in_root_scope` ([ref]) (overlookmotel)
- 707a01f transformer: Re-order `BoundIdentifier` methods ([ref]) (overlookmotel)
- 117dff2 transformer: Improve comments for `BoundIdentifier` helper ([ref]) (overlookmotel)

## [0.24.2] - 2024-08-12

### Bug Fixes

- 62f759c transformer/typescript: Generated assignment for constructor arguments with access modifiers should be injected to the top of the constructor ([ref]) (Dunqing)

## [0.24.0] - 2024-08-08

- 75f2207 traverse: [**BREAKING**] Replace `find_scope` with `ancestor_scopes` returning iterator ([ref]) (overlookmotel)

- 506709f traverse: [**BREAKING**] Replace `find_ancestor` with `ancestors` returning iterator ([ref]) (overlookmotel)

### Bug Fixes

- 4797eaa transformer: Strip TS statements from for in/of statement bodies ([ref]) (overlookmotel)
- 5327acd transformer/react: The `require` IdentifierReference does not have a `reference_id` ([ref]) (Dunqing)
- 3987665 transformer/typescript: Incorrect enum-related `symbol_id`/`reference_id` ([ref]) (Dunqing)
- 4efd54b transformer/typescript: Incorrect `SymbolFlags` for jsx imports ([ref]) (Dunqing)

### Refactor

- 83546d3 traverse: Enter node before entering scope ([ref]) (overlookmotel)

## [0.23.1] - 2024-08-06

### Bug Fixes

- 5327acd transformer/react: The `require` IdentifierReference does not have a `reference_id` ([ref]) (Dunqing)
- 3987665 transformer/typescript: Incorrect enum-related `symbol_id`/`reference_id` ([ref]) (Dunqing)
- 4efd54b transformer/typescript: Incorrect `SymbolFlags` for jsx imports ([ref]) (Dunqing)

## [0.23.0] - 2024-08-01

### Bug Fixes

- d5c4b19 parser: Fix enum member parsing ([ref]) (DonIsaac)

### Refactor

- 96602bf transformer/typescript: Determine whether to remove `ExportSpeicifer` by `ReferenceFlags` ([ref]) (Dunqing)

## [0.22.1] - 2024-07-27

### Bug Fixes

- c04b9aa transformer: Add to `SymbolTable::declarations` for all symbols ([ref]) (overlookmotel)
- ecdee88 transformer/typescript: Incorrect eliminate exports when the referenced symbol is both value and type ([ref]) (Dunqing)

### Refactor

- f17254a semantic: Populate `declarations` field in `SymbolTable::create_symbol` ([ref]) (overlookmotel)

## [0.22.0] - 2024-07-23

- 85a7cea semantic: [**BREAKING**] Remove name from `reference` ([ref]) (Dunqing)

### Refactor


## [0.21.0] - 2024-07-18

### Features

- 7eb960d transformer: Decode xml character entity `&#xhhhh` and `&#nnnn;` ([ref]) (Boshen)

### Refactor

- a197e01 transformer/typescript: Remove unnecessary code ([ref]) (Dunqing)

## [0.20.0] - 2024-07-11

- 5731e39 ast: [**BREAKING**] Store span details inside comment struct ([ref]) (Luca Bruno)

### Bug Fixes

- 48947a2 ast: Put `decorators` before everything else. ([ref]) (rzvxa)

### Refactor


## [0.19.0] - 2024-07-09

- b936162 ast/ast_builder: [**BREAKING**] Shorter allocator utility method names. ([ref]) (rzvxa)

### Refactor


## [0.18.0] - 2024-07-09

- d347aed ast: [**BREAKING**] Generate `ast_builder.rs`. ([ref]) (rzvxa)

### Features


## [0.17.2] - 2024-07-08

### Bug Fixes

- 4413e2d transformer: Missing initializer for readonly consructor properties ([ref]) (Don Isaac)

## [0.17.0] - 2024-07-05

### Bug Fixes

- aaac2d8 codegen: Preserve parentheses from AST instead calculating from  operator precedence ([ref]) (Boshen)

## [0.16.3] - 2024-07-02

### Bug Fixes

- bdee156 transformer/typescript: `declare class` incorrectly preserved as runtime class ([ref]) (Dunqing)
- a50ce3d transformer/typescript: Missing initializer for class constructor arguments with `private` and `protected` modifier ([ref]) (Dunqing)

## [0.16.2] - 2024-06-30

### Performance

- 1eac3d2 semantic: Use `Atom<'a>` for `Reference`s ([ref]) (Don Isaac)

### Refactor

- 5845057 transformer: Pass in symbols and scopes ([ref]) (Boshen)

## [0.16.1] - 2024-06-29

### Refactor

- 2705df9 linter: Improve diagnostic labeling ([ref]) (DonIsaac)

## [0.16.0] - 2024-06-26

- 1f85f1a ast: [**BREAKING**] Revert adding `span` field to the `BindingPattern` type. ([ref]) (rzvxa)

- ae09a97 ast: [**BREAKING**] Remove `Modifiers` from ts nodes ([ref]) (Boshen)

- 1af5ed3 ast: [**BREAKING**] Replace `Modifiers` with `declare` and `const` on `EnumDeclaration` ([ref]) (Boshen)

- 0673677 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `Function` ([ref]) (Boshen)

- ee6ec4e ast: [**BREAKING**] Replace `Modifiers` with `declare` and `abstract` on `Class` ([ref]) (Boshen)

- 9b38119 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `VariableDeclaration` ([ref]) (Boshen)

- cfcef24 ast: [**BREAKING**] Add `directives` field to `TSModuleBlock` ([ref]) (Boshen)

- 4456034 ast: [**BREAKING**] Add `IdentifierReference` to `ExportSpecifier` ([ref]) (Boshen)

### Features

- 5501d5c transformer/typescript: Transform `import {} from "mod"` to import `"mod"` ([ref]) (Dunqing)

### Bug Fixes

- 08fcfb3 transformer: Fix spans and scopes in TS enum transform ([ref]) (overlookmotel)
- 17ad8f7 transformer: Create new scopes for new blocks in TS transform ([ref]) (overlookmotel)
- d76f34b transformer: TODO comments for missing scopes ([ref]) (overlookmotel)
- e470731 transformer: TS transform handle when type exports first ([ref]) (overlookmotel)
- d774e54 transformer: TS transform generate do not copy statements ([ref]) (overlookmotel)
- ff1da27 transformer: Correct comment in example ([ref]) (overlookmotel)
- 6dcc3f4 transformer: Fix TS annotation transform scopes ([ref]) (overlookmotel)
- aea3e9a transformer: Correct spans for TS annotations transform ([ref]) (overlookmotel)

### Performance
- 4f7ff7e Do not pass `&Atom` to functions ([ref]) (overlookmotel)

### Refactor

- 363d3d5 ast: Add span field to the `BindingPattern` type. ([ref]) (rzvxa)
- 5ef28b7 transformer: Shorten code ([ref]) (overlookmotel)
- d9f268d transformer: Shorten TS transform code ([ref]) (overlookmotel)
- 21b0d01 transformer: Pass ref to function ([ref]) (overlookmotel)
- 7c44703 transformer: Remove needless `pub` on TS enum transform methods ([ref]) (overlookmotel)
- 22c56d7 transformer: Move TSImportEqualsDeclaration transform code ([ref]) (overlookmotel)
- cd56aa9 transformer: Simplify TS export assignment transform ([ref]) (overlookmotel)
- 512740d transformer: Move and simplify TS enum transform entry point ([ref]) (overlookmotel)

## [0.15.0] - 2024-06-18

- 5c38a0f codegen: [**BREAKING**] New code gen API ([ref]) (Boshen)

### Features

- 750a534 coverage: Transformer idempotency test ([ref]) (Boshen)
- 4f2db46 transformer-dts: `--isolatedDeclarations` dts transform ([ref]) (Dunqing)

### Bug Fixes

- 59666e0 transformer: Do not rename accessible identifier references ([ref]) (Dunqing)

## [0.14.0] - 2024-06-12

### Bug Fixes

- 35e267b transformer: Arrow function transform use UIDs for `_this` vars ([ref]) (overlookmotel)
- 39bdebc transformer: Arrow func transform maintain scope ID ([ref]) (overlookmotel)
- 5cb7e6a transformer: Arrow func transform use correct spans ([ref]) (overlookmotel)
- 0c4ccb4 transformer: Arrow function transform alter `</this>` ([ref]) (overlookmotel)
- 8d237c4 transformer: JSX source calculate correct column when Unicode chars ([ref]) (overlookmotel)
- 9e8f4d6 transformer: Do not add `__source` for generated nodes ([ref]) (overlookmotel)
- 0fb4c35 transformer: Use UID for JSX source filename var ([ref]) (overlookmotel)

### Performance

- 3a59294 transformer: React display name transform reduce Atom allocations ([ref]) (overlookmotel)
- f4c1389 transformer: Create `Vec` with capacity ([ref]) (overlookmotel)

### Refactor

- 08f1010 ast: Make `AstBuilder` `Copy` ([ref]) (overlookmotel)
- 89bcbd5 transformer: Move `BoundIdentifier` into helpers ([ref]) (overlookmotel)
- 5793ff1 transformer: Replace `&’a Trivias` with `Rc<Trivias>` ([ref]) (Dunqing)
- 509871f transformer: Comment for unimplemented `spec` option in arrow fns transform ([ref]) (overlookmotel)
- 4b2e3a7 transformer: Fix indentation ([ref]) (overlookmotel)
- 3467e3d transformer: Remove outdated comment ([ref]) (overlookmotel)
- a799225 transformer: Flatten file structure for React transform ([ref]) (overlookmotel)
- 70f31a8 transformer: Reduce branching in JSX transform ([ref]) (overlookmotel)
- 3ae567d transformer: Remove dead code ([ref]) (overlookmotel)
- 60cbdec traverse: `generate_uid_in_root_scope` method ([ref]) (overlookmotel)

## [0.13.4] - 2024-06-07

### Features

- 646b993 coverage/transformer: Handle a contributor option ([ref]) (Dunqing)
- a939ddd transformer/typescript: Remove more typescript ast nodes ([ref]) (Dunqing)
- e8a20f8 transformer/typescript: Remove typescript ast nodes ([ref]) (Dunqing)
- ee9a215 transformer/typescript: Handle namespace directive correctly ([ref]) (Dunqing)

### Bug Fixes

- f6939cb transformer: Store `react_importer` in `Bindings` in JSX transform ([ref]) (overlookmotel)
- 7982b93 transformer: Correct spans for JSX transform ([ref]) (overlookmotel)
- c00598b transformer: JSX set `reference_id` on refs to imports ([ref]) (overlookmotel)

### Performance

- 37cdc13 transformer: Faster checks if JSX plugin enabled ([ref]) (overlookmotel)
- 9f467b8 transformer: Avoid fragment update where possible ([ref]) (overlookmotel)
- ac394f0 transformer: JSX parse pragma only once ([ref]) (overlookmotel)

### Refactor

- f2113ae transformer: Reduce cloning and referencing `Rc`s ([ref]) (overlookmotel)
- 0948124 transformer: Pass `Rc`s by value ([ref]) (overlookmotel)
- e4d74ac transformer: Remove `update_fragment` from JSX transform ([ref]) (overlookmotel)
- 73b7864 transformer: Combine import and usage in JSX transform ([ref]) (overlookmotel)
- 6978269 transformer/typescript: Replace reference collector with symbols references ([ref]) (Dunqing)

## [0.13.3] - 2024-06-04

### Bug Fixes

- 591c54b transformer: JSX set `symbol_id` on imports ([ref]) (overlookmotel)
- 837776e transformer: TS namespace transform do not track var decl names ([ref]) (overlookmotel)
- 8d2beff transformer: Use correct scope for TS namespaces ([ref]) (overlookmotel)
- 8e4f335 transformer: Output empty file for TS definition files ([ref]) (overlookmotel)

### Performance

- 91519d9 transformer: React JSX reduce allocations ([ref]) (overlookmotel)
- f3a755c transformer: React JSX reuse same `Atom`s ([ref]) (overlookmotel)

### Refactor

- 7bbd3da traverse: `generate_uid` return `SymbolId` ([ref]) (overlookmotel)

## [0.13.2] - 2024-06-03

### Features

- 0cdb45a oxc_codegen: Preserve annotate comment ([ref]) (IWANABETHATGUY)
- 574629e tasks/coverage: Turn on idempotency testing for transformer ([ref]) (Dunqing)
- 816a782 transformer: Support `targets` option of preset-env ([ref]) (Dunqing)
- 92df98b transformer/typescript: Report error that do not allow namespaces ([ref]) (Dunqing)
- a6b073a transformer/typescript: Report error for namespace exporting non-const ([ref]) (Dunqing)
- 150255c transformer/typescript: If within a block scope, use let to declare enum name ([ref]) (Dunqing)
- e80552c transformer/typescript: If binding exists, variable declarations are not created for namespace name ([ref]) (Dunqing)
- 241e8d1 transformer/typescript: If the binding exists, the identifier reference is not renamed ([ref]) (Dunqing)

### Bug Fixes

- 90b0f6d transformer: Use UIDs for React imports ([ref]) (overlookmotel)
- d4371e8 transformer: Use UIDs in TS namespace transforms ([ref]) (overlookmotel)
- baed1ca transformer/jsx-source: Add filename statement only after inserting the source object ([ref]) (Dunqing)
- b4fd1ad transformer/typescript: Variable declarations are not created when a function has a binding with the same name ([ref]) (Dunqing)

### Refactor

- 55bbde2 ast: Move scope from `TSModuleBlock` to `TSModuleDeclaration` ([ref]) (overlookmotel)
- 84feceb transformer: Explicit skip TS statements in TS namespace transform ([ref]) (overlookmotel)
- 7f7b5ea transformer: Shorter code in TS namespace transform ([ref]) (overlookmotel)
- 7e7b452 transformer: Panic on illegal cases in TS namespace transform ([ref]) (overlookmotel)
- 8e089a9 transformer: Rename var ([ref]) (overlookmotel)
- 0f69ffd transformer: Shorten code in TS namespace transform ([ref]) (overlookmotel)
- deef86a transformer: Remove unreachable code from TS namespace transform ([ref]) (overlookmotel)
- 9dc58d5 transformer/typescript: Use a memory-safe implementation instead ([ref]) (Dunqing)
- 1a50b86 typescript/namespace: Reuse TSModuleBlock's scope id ([ref]) (Dunqing)

## [0.13.1] - 2024-05-22

### Features

- e2c6fe0 transformer: Report errors when options have unknown fields ([ref]) (Dunqing)
- 9ee962a transformer: Support `from_babel_options` in TransformOptions ([ref]) (Dunqing)
- b9d69ad transformer: Do not add self attribute in react/jsx plugin ([ref]) (Dunqing)
- 421107a traverse: Pass `&mut TraverseCtx` to visitors ([ref]) (overlookmotel)

### Bug Fixes

- b4fa27a transformer: Do no add __self when the jsx is inside constructor ([ref]) (Dunqing)

### Refactor

- c9d84af diagnostics: S/warning/warn (Boshen)
- e7a6595 transformer: Correct spelling of var name ([ref]) (overlookmotel)
- dad47a5 transformer: Improve indentation ([ref]) (overlookmotel)
- 05c71d2 traverse: `Traverse` produce scopes tree using `Semantic` ([ref]) (overlookmotel)

## [0.13.0] - 2024-05-14

### Features

- f1ccbd4 syntax: Add `ToInt32` trait for f64 ([ref]) (Boshen)
- 870d11f syntax: Add `ToJsString` trait for f64 ([ref]) (Boshen)
- 34dd53c transformer: Report ambient module cannot be nested error ([ref]) (Dunqing)
- 1b29e63 transformer: Do not elide jsx imports if a jsx element appears somewhere ([ref]) (Dunqing)
- 905ee3f transformer: Add arrow-functions plugin ([ref]) (Dunqing)
- 78875b7 transformer: Implement typescript namespace ([ref]) (Boshen)
- a52e321 transformer/jsx-source: Get the correct lineNumber and columnNumber from the span. ([ref]) (Dunqing)
- 18d853b transformer/react: Support development mode ([ref]) (Dunqing)
- be8fabe transformer/react: Enable jsx plugin when development is true ([ref]) (Dunqing)

### Bug Fixes

- 9590eb0 transform: Implement `transform-react-display-name` with bottom-up lookup ([ref]) (overlookmotel)
- 6ac8a84 transformer: Correctly jsx-self inside arrow-function ([ref]) (Dunqing)
- b589496 transformer/arrow-functions: Should not transform `this` in class ([ref]) (Dunqing)

### Refactor

- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)
- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)
- be958ce transform: Transformer use `Traverse` ([ref]) (overlookmotel)
- 7067f9c transformer: Clean up more diagnostics (Boshen)
- d351f2d transformer: Unify diagnostics (Boshen)
- 9525653 transformer: Remove no-op scopes code ([ref]) (overlookmotel)
- a63a45d transformer: Remove the requirement of `Semantic` ([ref]) (Boshen)
- 843318c transformer/typescript: Reimplementation of Enum conversion based on Babel ([ref]) (Dunqing)- d8173e1 Remove all usages of `Into<Error>` (Boshen)

## [0.12.5] - 2024-04-22

### Performance

- 6c82961 ast: Box typescript enum variants. ([ref]) (Ali Rezvani)
- 48e2088 ast: Box enum variants ([ref]) (overlookmotel)
- 383b449 ast: Box `ImportDeclarationSpecifier` enum variants ([ref]) (overlookmotel)

## [0.12.4] - 2024-04-19

### Features

- b6b63ac transform_conformance: Skip tests with plugin.js ([ref]) (Boshen)
- ef602af transform_conformance: Skip plugins we don't support yet ([ref]) (Boshen)
- 85a3653 transformer: Add "_jsxFileName" variable in jsx source plugin ([ref]) (Boshen)
- e43c245 transformer: Add import helpers to manage module imports ([ref]) (Boshen)
- c211f1e transformer: Add diagnostics to react transform ([ref]) (Boshen)
- 3a6eae1 transformer: Apply jsx self and source plugin inside jsx transform ([ref]) (Boshen)
- bd9fc6d transformer: React jsx transform ([ref]) (Boshen)
- e673550 transformer: Start on TypeScript annotation removal ([ref]) (Miles Johnson)
- e651e50 transformer: Add the most basic plugin toggles ([ref]) (Boshen)
- 1475477 transformer: Implement react-jsx-source ([ref]) (Boshen)
- f903a22 transformer: Implement react-jsx-self ([ref]) (Boshen)
- 0c04bf7 transformer: Transform TypeScript namespace ([ref]) (Boshen)
- 3419306 transformer: Add filename ([ref]) (Boshen)
- b72bdca transformer/react: Reports duplicate __self/__source prop error ([ref]) (Dunqing)
- 3831147 transformer/typescript: Report error for export = <value> ([ref]) (Dunqing)
- 7416de2 transformer/typescript: Reports error for import lib = require(...); ([ref]) (Dunqing)
- e14ac17 transformer/typescript: Insert this assignment after the super call ([ref]) (Dunqing)
- afb1dd4 transformer/typescript: Support for transform TSImportEqualsDeclaration ([ref]) (Dunqing)
- 6732e8b transformer/typescript: Support for transform enum ([ref]) (Dunqing)
- 6a53fa3 transformer/typescript: Correct elide imports/exports statements ([ref]) (Dunqing)

### Bug Fixes

- 722d4c2 transformer: `TypeScriptOptions` deserialize should fallback to default ([ref]) (Boshen)
- 6704546 transformer: React `development` default value should be false ([ref]) (Boshen)
- c7e70c8 transformer: Deserialize ReactJsxRuntime with camelCase ([ref]) (Boshen)
- 10814d5 transformer: Turn on react preset by default ([ref]) (Boshen)
- 35e3b0f transformer: Fix incorrect jsx whitespace text handling ([ref]) (Boshen)
- 99e038c transformer/typescript: Modifiers should not be removed ([ref]) (Dunqing)

### Refactor

- 82e00bc transformer: Remove boilerplate code around decorators to reduce noise ([ref]) (Boshen)
- 60ccbb1 transformer: Clean up some code ([ref]) (Boshen)

## [0.12.3] - 2024-04-11

### Features

- 02adc76 transformer: Implement plugin-transform-react-display-name top-down ([ref]) (Boshen)
- 255c74c transformer: Add transform context to all plugins ([ref]) (Boshen)
- 79ca6fe transformer: Add transform callback methods ([ref]) (Boshen)
- d65eab3 transformer: Add react preset ([ref]) (Boshen)

## [0.12.1] - 2024-04-03

### Features

- 7710d8c transformer: Add compiler assumptions ([ref]) (Boshen)
- 7034bcc transformer: Add proposal-decorators ([ref]) (Boshen)
- ffadcb0 transformer: Add react plugins ([ref]) (Boshen)
- 293b9f4 transformer: Add `transform-typescript` boilerplate ([ref]) (Boshen)

### Bug Fixes

- 21a5e44 transformer: Add serde "derive" feature to fix compile error (Boshen)

## [0.11.0] - 2024-03-30

### Features

- 243131d transformer: Numeric separator plugin. ([ref]) (Ali Rezvani)
- 56493bd transformer: Add transform literal for numeric literals. ([ref]) (Ali Rezvani)
- 398a034 transformer/typescript: Remove `verbatim_module_syntax` option ([ref]) (Dunqing)

### Bug Fixes

- b76b02d parser: Add support for empty module declaration ([ref]) (Ali Rezvani)
- 528744c transformer: Optional-catch-binding unused variable side effect ([ref]) (Ali Rezvani)

### Refactor

- fc38783 ast: Add walk_mut functions ([ref]) (Ali Rezvani)
- 813226b ast: Get rid of unsafe transmutation in VisitMut trait. ([ref]) (Ali Rezvani)
- d9b77d8 sourcemap: Change sourcemap name to take a reference ([ref]) (underfin)
- fe12617 transformer: Pass options via context. ([ref]) (Ali Rezvani)

## [0.10.0] - 2024-03-14

### Features

- 4f9dd98 span: Remove `From<String>` and `From<Cow>` API because they create memory leak ([ref]) (Boshen)
- 308b780 transformer/decorators: Handling the coexistence of class decorators and member decorators ([ref]) (Dunqing)

### Bug Fixes

- 2a235d3 ast: Parse `with_clause` in re-export declaration ([ref]) (magic-akari)

### Refactor

- 0f86333 ast: Refactor `Trivias` API - have less noise around it ([ref]) (Boshen)- 0646bf3 Rename `CompactString` to `CompactStr` ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

### Features

- 3efbbb2 ast: Add "abstract" type to `MethodDefinition` and `PropertyDefinition` ([ref]) (Boshen)
- f760108 transformer: Call build module record ([ref]) (Dunqing)
- 6d43e85 transformer/typescript: Support transform constructor method ([ref]) (Dunqing)

### Bug Fixes

- 258b9b1 ast: Support FormalParameter.override ([ref]) (Arnaud Barré)
- 7a12514 transformer/decorators: Missing check private function ([ref]) (Dunqing)

### Refactor

- ef932a3 codegen: Clean up API around building sourcemaps ([ref]) (Boshen)
- 2c2256a transformer/typescript: Improve implementation of remove import/export ([ref]) (Dunqing)

## [0.8.0] - 2024-02-26

### Features

- 70295a5 ast: Update arrow_expression to arrow_function_expression ([ref]) (Dunqing)
- e6d536c codegen: Configurable typescript codegen ([ref]) (Andrew McClenaghan)
- cd75c1c transformer/decorators: Insert only one private in expression ([ref]) (Dunqing)
- 3d008ab transformer/decorators: Insert instanceBrand function ([ref]) (Dunqing)
- 2628c97 transformer/decorators: Transform getter function ([ref]) (Dunqing)

### Refactor

- 540f917 ast: Remove `TSEnumBody` ([ref]) (Boshen)
- d08abc6 ast: S/NumberLiteral/NumericLiteral to align with estree (Boshen)
- e6b391a ast: S/ArrowExpression/ArrowFunctionExpression to align estree (Boshen)
- 27b2c21 transformer/decorators: If it is a private method definition, transform it ([ref]) (Dunqing)
- 4b11183 transformer/decorators: Move get_decorator_info inside the decorators ([ref]) (Dunqing)

## [0.6.0] - 2024-02-03

### Features

- 2578bb3 ast: Remove generator property from ArrowFunction ([ref]) (Dunqing)
- 165f948 ast: Remove expression property from Function ([ref]) (Dunqing)
- 9e598ff transformer: Add decorators plugin ([ref]) (Dunqing)
- 02c18d8 transformer/decorators: Support for static and private member decorators ([ref]) (Dunqing)
- ba85b09 transformer/decorators: Support method decorator and is not static ([ref]) (Dunqing)
- a79988d transformer/decorators: Support static member ([ref]) (Dunqing)
- 3b85e18 transformer/decorators: Ensure property key consistency ([ref]) (Dunqing)
- e5719e9 transformer/decorators: Support transform member decorators ([ref]) (Dunqing)
- 7f89bfe transformer/decorators: Support version 2023-05 ([ref]) (Dunqing)
- 04b401c transformer/decorators: Support transform the class decorators in export declaration ([ref]) (Dunqing)
- b5b2ef3 transformer/typescript: Improve function parameters name ([ref]) (Dunqing)
- 7711f7a transformer/typescript: Support only_remove_type_imports option ([ref]) (Dunqing)
- f5bf5de transformer/typescript: Support transform exported TSModuleBlock ([ref]) (Dunqing)
- 56ca8b6 transformer/typescript: Support transform namespace ([ref]) (Dunqing)
- b89e84c transformer/typescript: Keep imports if import specifiers is empty ([ref]) (Dunqing)
- 3413bb3 transformer/typescript: Remove type-related exports ([ref]) (Dunqing)
- 95d741a transformer/typescript: Remove type only imports/exports correctly ([ref]) (Dunqing)
- 6c7f983 transformer/typescript: Remove export specifier that import_kind is type ([ref]) (Dunqing)
- ead4e8d transformer/typescript: Remove import if only have type reference ([ref]) (Dunqing)
- 2794064 transfrom: Transform-json-strings ([ref]) (underfin)

### Bug Fixes

- 777352e transformer: Always create valid identifiers ([ref]) (overlookmotel)

### Refactor

- b261e86 ast: Improve simple_assignment_target_identifier and simple_assignment_target_member_expression method ([ref]) (Dunqing)
- ee949fc transformer: Use `is_identifier_part` (overlookmotel)
- 040ee19 transformer: Use `is_identifier_name` from `oxc_syntax` (overlookmotel)
- de6d2f5 transformer/decorators: Optimizing code with ast.private_field ([ref]) (Dunqing)
- 51cecbb transformer/decorators: Align the implementation of all versions ([ref]) (Dunqing)
- 2e78b91 transformer/typescript: Move the ExportNamedDeclaration logic to its function ([ref]) (Dunqing)

## [0.5.0] - 2024-01-12

### Features

- 78b427b transform: Support es2015 new target ([ref]) (underfin)
- 6a7e4be transformer: Call enter_node/leave_node in visit_xxx ([ref]) (Dunqing)
- afb2c50 transformer: Support for transform TSImportEqualsDeclaration ([ref]) (Dunqing)
- ae27a8d transformer: Add partial support for babel-plugin-transform-instanceof ([ref]) (秦宇航)
- f58b627 transformer: Add arrow_functions plugin ([ref]) (Dunqing)
- e331cc2 transformer: Duplicate keys ([ref]) (Ken-HH24)
- 864176a transformer/react-jsx: Returns ThisExpression when identifier is this ([ref]) (Dunqing)

### Refactor

- a2858ed ast: Introduce `ThisParameter` ([ref]) (magic-akari)

## [0.4.0] - 2023-12-08

### Features

- c6ad660 semantic: Support scope descendents starting from a certain scope. ([ref]) (Miles Johnson)
- 92c1d9d transform: TypeScript Enum ([ref]) (magic-akari)
- 6cbc5dd transformer: Start on `function_name` transform. ([ref]) (Miles Johnson)
- c034eee transformer: Handle invalid react jsx  runtime ([ref]) (IWANABETHATGUY)
- f66e4d8 transformer: Add transform property-literal plugin ([ref]) (IWANABETHATGUY)
- f0e452a transformer: Support importSource option in react_jsx ([ref]) (Dunqing)
- b6393f0 transformer/react: Handle babel 8 breaking removed-options ([ref]) (IWANABETHATGUY)
- 7f01d48 transformer/react-jsx: Set `automatic` to the default value for `runtime` ([ref]) (Dunqing)
- 1eef241 transformer/react-jsx: Support for throwing SpreadChildrenAreNotSupported error ([ref]) (Dunqing)
- 39e6087 transformer/react-jsx: Support for throwing ImportSourceCannotBeSet error ([ref]) (Dunqing)
- b7e8feb transformer/react-jsx: Support throw valueless-key error ([ref]) (Dunqing)
- a22ced7 transformer/react-jsx: Implement `throwIfNamespace` option ([ref]) (Dunqing)
- d9b4504 transformer/react-jsx: When the source type is a script, use require to import the react ([ref]) (Dunqing)
- 8c624ab transformer/react-jsx: Throw the `pragma and pragmaFrag cannot be set when runtime is automatic` error ([ref]) (Dunqing)
- 7d85492 transformer/react-jsx: Support the `sourceType` is a `script` ([ref]) (Dunqing)
- 28c0b85 transformer/react-jsx: Support `@jsxFrag` annotation ([ref]) (Dunqing)
- 633c469 transformer/react-jsx: Support `@jsx` annotation ([ref]) (Dunqing)
- 3cb7c0b transformer/react-jsx: Support `pragmaFrag` option ([ref]) (Dunqing)
- 4ed0813 transformer/react-jsx: Support `pragma` option ([ref]) (Dunqing)
- bf23d87 transformer/react-jsx: Support `@jsxImportSource` annotation ([ref]) (Dunqing)

### Bug Fixes

- 4824236 transformer/react-jsx: Missing import jsxs in nested fragment ([ref]) (Dunqing)
- a0f40cb transformer/react-jsx: Missing default options when plugin without config ([ref]) (Dunqing)
- 3e15fa6 transformer/react-jsx: Undetectable comments in multiline comments ([ref]) (Dunqing)
- b65094b transformer/react-jsx: No need to wrap the Array when there is only one correct child element ([ref]) (Dunqing)

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)
- d62631e transformer/react-jsx: Use extend instead of for-in with push ([ref]) (Dunqing)
- 47ba874 transformer/react-jsx: Improve SpreadChildrenAreNotSupported error implementation ([ref]) (Dunqing)

## [0.3.0] - 2023-11-06

### Features

- e0ca09b codegen: Implement the basics of non-minifying codegen ([ref]) (Boshen)
- 2e2b758 playground: Add transform and minify ([ref]) (Boshen)
- f60fd65 transfomer: Implement react has_key_after_props_spread ([ref]) (Boshen)
- f71cb9f transform: Support TemplateLiteral of babel/plugin-transform-template-literals ([ref]) (Wenzhe Wang)
- b5bfc36 transform: Transform jsx element name ([ref]) (Wenzhe Wang)
- 09df8e6 transform: Sticky-regex ([ref]) (Wenzhe Wang)
- ce79bc1 transform_conformance: Move Formatter to codegen ([ref]) (Boshen)
- 46d2623 transform_conformance: Add jsx and ts tests (Boshen)
- e8a4e81 transformer: Implement some of jsx decode entities ([ref]) (Boshen)
- 0856111 transformer: Implement more of react transform attributes ([ref]) (Boshen)
- 96332c8 transformer: Import jsxs when children is static ([ref]) (Boshen)
- d411258 transformer: Finish transform jsx attribute value ([ref]) (Boshen)
- 5fb27fb transformer: Implement key extraction for react automatic ([ref]) (Boshen)
- 394ed35 transformer: Implement react get_attribute_name ([ref]) (Boshen)
- d6ba891 transformer: Add props `null` to React.createElement ([ref]) (Boshen)
- e16e7e4 transformer: Implement react transform attributes ([ref]) (Boshen)
- d8f1a7f transformer: Start implementing react jsx transform ([ref]) (Boshen)
- 1b64e48 transformer: Strip implicit type import for typescript ([ref]) (magic-akari)
- af1a76b transformer: Implement some of needs_explicit_esm for typescript ([ref]) (Boshen)
- d31a667 transformer: Drop `this` parameter from typescript functions ([ref]) (Boshen)
- dfee853 transformer: Add utils to make logical_assignment_operators pass ([ref]) (Boshen)
- 678db1d transformer: ES2020 Nullish Coalescing Operator ([ref]) (Boshen)
- c060621 transformer: Add unit tests and test coverage ([ref]) (Boshen)
- 0f72066 transformer: Finish 2016 exponentiation operator ([ref]) (Boshen)
- dc08c94 transformer: RegexpFlags ([ref]) (magic-akari)
- 9ad2634 transformer: Class Static Block ([ref]) (magic-akari)
- 21066a9 transformer: Shorthand Properties ([ref]) (magic-akari)
- 5973e5a transformer: Setup typescript and react transformers ([ref]) (Boshen)
- 5863f8f transformer: Logical assignment operators ([ref]) (Boshen)
- f4cea34 transformer: Add babel conformance test suite ([ref]) (Boshen)
- 419d5aa transformer: Transformer prototype ([ref]) (Boshen)
- 1051f15 transformer/jsx: Escape xhtml in jsx attributes ([ref]) (Boshen)
- 203cf37 transformer/react: Read comment pragma a contributor classic / automatic ([ref]) (Boshen)
- 262631d transformer/react: Implement fixup_whitespace_and_decode_entities ([ref]) (Boshen)
- 1b3b100 transformer_conformance: Read plugins options from babel `options.json` ([ref]) (Boshen)

### Bug Fixes

- 6295f9c ast: Jsx attribute value and text child should be jsx string ([ref]) (Boshen)
- a455c81 linter: Revert changes to JSX attribute strings ([ref]) (Boshen)
- fe4a5ed transformer: Fix position of inserted react import statement ([ref]) (Boshen)
- 1ad2dca transformer/react_jsx: Add imports to the top body ([ref]) (Boshen)

### Refactor

- 4787220 ast: Clean up some methods (Boshen)
- 903854d ast: Fix the lifetime annotations around Vist and VisitMut ([ref]) (Boshen)
- 70189f9 ast: Change the arguments order for some `new` functions (Boshen)
- 801d78a minifier: Make the minifier api only accept an ast ([ref]) (Boshen)
- 052661d transform_conformance: Improve report format (Boshen)
- 69150d8 transformer: Move Semantic into Transformer ([ref]) (Boshen)
- c7a04f4 transformer: Remove returning None from transform functions ([ref]) (Boshen)
- d9ba532 transformer: Add an empty SPAN utility for creating AST nodes ([ref]) (Boshen)
- 46a5c42 transformer: Add TransformerCtx struct for easier access to symbols and scopes (Boshen)
- 1e1050f transformer: Clean up the transformer constructor code (Boshen)

