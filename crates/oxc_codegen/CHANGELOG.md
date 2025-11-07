# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🐛 Bug Fixes

- 3fbb307 codegen: Avoid invalid sourcemap tokens for positions beyond source bounds ([ref]) (copilot-swe-agent)
- 4904710 codegen: Print legal comments above directives ([ref]) (Boshen)


## [0.95.0] - 2025-10-15

### ⚡ Performance

- ea3f362 codegen: Reorder match arms based on usage patterns ([ref]) (Boshen)


## [0.94.0] - 2025-10-06

### 🚀 Features

- 3656908 rust: Oxc-index-vec v4.0 ([ref]) (Boshen)

### 🐛 Bug Fixes

- fc519c8 mangler: Mangle private class members in subsequent classes correctly ([ref]) (sapphi-red)
- b83ffe5 mangler: Mangle private class members used in nested classes properly ([ref]) (sapphi-red)


## [0.93.0] - 2025-09-28

### 🐛 Bug Fixes

- aa927ab codegen: Don't inject parenthesis in optional chaining within new expressions ([ref]) (sapphi-red)


## [0.92.0] - 2025-09-24

### 🚀 Features

- 0fe4d95 mangler: Mangle private class members ([ref]) (sapphi-red)


## [0.91.0] - 2025-09-22

### 🐛 Bug Fixes

- 8f3f460 codegen: Add missing dot when printing import.defer and import.source ([ref]) (Boshen)

### ⚡ Performance

- ed8ff7d codegen: Unroll loop in `SourcemapBuilder::update_generated_line_and_column` ([ref]) (翠)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)





## [0.88.0] - 2025-09-15

### 🐛 Bug Fixes

- bf50a02 codegen: Avoid backticks for object property keys in destructuring assignments ([ref]) (copilot-swe-agent)

### ⚡ Performance

- d4608f1 codegen: Reduce memory usage in `SourcemapBuilder` ([ref]) (overlookmotel)
- 4ded22b codegen: Reduce allocations in `SourcemapBuilder` ([ref]) (overlookmotel)
- b35bf30 codegen: Optimize sourcemap builder to reduce allocations ([ref]) (Boshen)
- 641b252 codegen: Reduce branches when printing `ObjectProperty` and `BindingProperty` ([ref]) (overlookmotel)


## [0.87.0] - 2025-09-08

### 🐛 Bug Fixes

- e11a946 rust: Fix missing docs ([ref]) (Boshen)
- 34d3cde rust: Fix clippy issues ([ref]) (Boshen)


## [0.86.0] - 2025-08-31

### 💥 BREAKING CHANGES

- edeebc6 data_structures: [**BREAKING**] Rename `SliceIterExt` to `SliceIter` ([ref]) (overlookmotel)

### 🚀 Features

- 5b139aa data_structures: Add `ptr` and `end_ptr` methods to `SliceIterExt` ([ref]) (overlookmotel)
- d8b027f data_structures: Add `SliceIterExt::peek` method ([ref]) (overlookmotel)

### 🚜 Refactor

- 9c3b060 codegen: Clarify choice of quote when printing strings ([ref]) (overlookmotel)

### ⚡ Performance

- 39fc0d6 codegen: Use `isize` for quote counters ([ref]) (overlookmotel)




## [0.83.0] - 2025-08-29

### 🐛 Bug Fixes

- b53a294 codegen: Add end sourcemaps for arguments ([ref]) (sapphi-red)
- 1044566 codegen: Add end sourcemaps for array literals and object literals ([ref]) (sapphi-red)

### 🧪 Testing

- f547c94 codegen: Add test that verifies stack traces are correct ([ref]) (sapphi-red)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- 8f533aa codegen: Correct `CRLF` handling in comment processing ([ref]) (copilot-swe-agent)
- f10ac33 codegen: Remove end sourcemaps for `}`, `]`, `)` ([ref]) (Boshen)

### 🚜 Refactor

- 51ca0ad codegen: Reduce repeated code ([ref]) (overlookmotel)
- 3548cf4 sourcemap: Improve sourcemap visualization code ([ref]) (Boshen)

### ⚡ Performance

- e3bfff1 codegen: Faster splitting comments into lines ([ref]) (overlookmotel)


## [0.82.2] - 2025-08-17

### 🚀 Features

- df3829c oxc_codegen: Support configure initial indent when using `oxc_codegen` ([ref]) (IWANABETHATGUY)

### 🚜 Refactor

- 5223562 codegen: Adjust some source mappings ([ref]) (Boshen)

### ⚡ Performance

- 1385c71 codegen: Further reduce memory allocations in `generate_line_offset_tables` ([ref]) (overlookmotel)
- ab685bd codegen: Reduce memory allocations in `generate_line_offset_tables` ([ref]) (Boshen)


## [0.82.1] - 2025-08-13

### 🚀 Features

- 2c5fa58 codegen: Allow attaching comment to the top of the file. ([ref]) (Boshen)


## [0.82.0] - 2025-08-12

### 💥 BREAKING CHANGES

- 128b527 data_structures: [**BREAKING**] Remove `PointerExt` trait ([ref]) (overlookmotel)

### 🚜 Refactor

- f6475e1 codegen: Remove the redundant `base_len` variable ([ref]) (Dunqing)

### ⚡ Performance

- 017e200 codegen: Comprehensive optimization of `print_minified_number` method ([ref]) (Copilot)

### 🎨 Styling

- af065ff codegen: Re-order imports ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 50b91ac ast: [**BREAKING**] Remove `IdentifierReference` from `qualifier` field of `TSImportType` ([ref]) (camc314)

### 🐛 Bug Fixes

- 3eed87a codegen: Wrap parens for `TSUnionType` ([ref]) (Boshen)

### ⚡ Performance

- 2c4369a syntax,codegen: Replace `ryu_js` with `dragonbox_ecma` for floating point formatting ([ref]) (Copilot)


## [0.80.0] - 2025-08-03

### 💥 BREAKING CHANGES

- cd93174 ast: [**BREAKING**] Introduce `WithClauseKeyword` ([ref]) (overlookmotel)

### 🚀 Features

- af4d558 codegen: Add options to control indentation ([ref]) (Copilot)

### 📚 Documentation

- 514322c rust: Add minimal documentation to example files in crates directory ([ref]) (Copilot)
- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)

### 🎨 Styling

- c15da81 codegen, formatter, linter, minifier, transformer: Re-order imports ([ref]) (Copilot)




## [0.78.0] - 2025-07-24

### 🚀 Features

- c135beb codegen: Keep function expression PIFEs ([ref]) (sapphi-red)


## [0.77.3] - 2025-07-20

### 🚀 Features

- 0920e98 codegen: Keep arrow function PIFEs ([ref]) (sapphi-red)

### 🚜 Refactor

- 8917a5f codegen: Remove clone of source text in sourcemap builder ([ref]) (Boshen)

### ⚡ Performance

- 8bae417 codegen: Remove the useless tokens generated by some expressions ([ref]) (Boshen)
- 7d64eb9 codegen: Replace loop + push with `std::iter::repeat` ([ref]) (Boshen)



## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)

### 🚜 Refactor

- bb047a9 codegen: Use `SliceIterExt` in string printer ([ref]) (overlookmotel)



## [0.76.0] - 2025-07-08

### 💥 BREAKING CHANGES

- 8b30a5b codegen: [**BREAKING**] Introduce `CommentOptions` ([ref]) (Boshen)

### 🐛 Bug Fixes

- 92af759 codegen: Wrap comment and object literal with parens to avoid invalid syntax ([ref]) (Boshen)


## [0.75.1] - 2025-07-03

### 🚀 Features

- 28fca3c codegen: Preserve comments for lingui /*i18n*/ ([ref]) (Boshen)

### 🐛 Bug Fixes

- 22799c3 codegen: Escape `</script` ([ref]) (Cheng Xu)
- b8ede17 codegen: Fix sourcemap for template literals ([ref]) (Boshen)

### 🚜 Refactor

- e0d70ef codegen: Clarify comments ([ref]) (overlookmotel)

### ⚡ Performance

- 5b99cad codegen: Optimize printing strings ([ref]) (overlookmotel)
- 41ec54e codegen: Reduce branches printing `TemplateLiteral`s ([ref]) (overlookmotel)
- 3982963 codegen: Remove branch ([ref]) (overlookmotel)


## [0.75.0] - 2025-06-25

### 🐛 Bug Fixes

- f41705f codegen: Do not generate sourcemap for empty length spans ([ref]) (Boshen)





## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🐛 Bug Fixes

- 7266200 parser: Parse `@x() @y() export default abstract class {}` ([ref]) (Boshen)
- e4804ba parser: Parse decorator on `abstract class` ([ref]) (Boshen)

### 🚜 Refactor

- e9a8832 parser: Rewrite decorator parsing ([ref]) (Boshen)

### 📚 Documentation

- 630a17a codegen: Clarify `Codegen::source_map_path` option ([ref]) (Boshen)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Features

- 7e88451 parser: Syntax errors for decorators appearing in conflicting places ([ref]) (Boshen)

### Bug Fixes

- 392752f parser: Handle `import {type as as}` correctly ([ref]) (camchenry)
- f729734 parser: Fix decorator placed incorrectly in initializers ([ref]) (Boshen)

### Performance

- 25167f2 parser: Parse ts type signature without rewind ([ref]) (Boshen)

## [0.72.2] - 2025-05-31

### Bug Fixes

- daaa8f5 parser: Correctly parse decorators of property declaration ([ref]) (magic-akari)

## [0.71.0] - 2025-05-20

- 1a4fec0 codegen: [**BREAKING**] A legal comment can also be a jsdoc comment ([ref]) (Boshen)

### Features

- fa06d7f codegen: Print override modifier of FormalParameter ([ref]) (Ulrich Stark)
- c29b1b8 codegen: Deduplicate repeated legal comments ([ref]) (Boshen)
- c79a7d0 data_structures: Introduce `PointerExt` trait ([ref]) (overlookmotel)

### Bug Fixes

- ef72143 parser: Parse index signature with multiple parameter ([ref]) (Boshen)

### Performance

- b9e51e2 ast: Reduce size of `Comment` to 16 bytes ([ref]) (camchenry)

## [0.70.0] - 2025-05-15

### Features

- 4a72b58 codegen: Print comments inside `JSXEmptyExpression` ([ref]) (Boshen)
- 1673ffb codegen: Rework printing normal / legal / annotation comments ([ref]) (Boshen)

### Refactor

- 9225bde codegen: Make `Statement::Gen` code more compact ([ref]) (Boshen)
- 751876b parser: Rewrite parse class element ([ref]) (Boshen)

## [0.69.0] - 2025-05-09

- ad4fbf4 ast: [**BREAKING**] Simplify `RegExpPattern` ([ref]) (overlookmotel)

### Bug Fixes

- 2c05fa1 parser: Fix rhs precedence while parsing `PrivateInExpression` ([ref]) (Boshen)
- 087af52 parser: Set the correct context for class property definition ([ref]) (Boshen)

### Refactor


## [0.68.1] - 2025-05-04

### Bug Fixes

- 368d05f codegen: Make `source_text` an option, avoid panic ([ref]) (Cameron)

## [0.68.0] - 2025-05-03

- 28ceb90 ast: [**BREAKING**] Remove `TSMappedTypeModifierOperator::None` variant ([ref]) (overlookmotel)

- 315143a codegen: [**BREAKING**] Remove useless `CodeGenerator` type alias ([ref]) (Boshen)

### Features

- 2d13b49 codegen: Expose `with_source_text` function ([ref]) (camc314)
- b01cb45 codegen: A way to keep legal comments after minification ([ref]) (Boshen)

### Bug Fixes

- 4825eb5 codegen: Add missing `in` `out` from ts type parameter ([ref]) (Boshen)
- 06f796f codegen: Add missing return type from object methods ([ref]) (Boshen)
- 8c499c6 linter: Fix panic when doing code gen on regexp ([ref]) (camc314)

### Refactor


## [0.66.0] - 2025-04-23

- 10e1018 codegen: [**BREAKING**] Print `StringLiteral` `raw` if `minify` option disabled ([ref]) (overlookmotel)

### Features


### Bug Fixes

- 3ebf220 codegen: Generate missing `type` in `export type {} from 'mod'` ([ref]) (Boshen)

### Performance

- 6a045c8 codegen: Speed up printing `Directive`s ([ref]) (overlookmotel)

### Testing

- 14bb2be codegen: Add more tests for strings ([ref]) (overlookmotel)

## [0.65.0] - 2025-04-21

- 7212803 ast: [**BREAKING**] Change `TSInterfaceDeclaration::extends` from `Option<Vec>` to `Vec` ([ref]) (overlookmotel)

### Features

- 5ba02b0 parser: Set `pure` on typescript wrapped AST nodes ([ref]) (Boshen)

### Refactor


## [0.64.0] - 2025-04-17

- c538efa ast: [**BREAKING**] `ImportExpression` only allows one option argument ([ref]) (Boshen)

- 7284135 ast: [**BREAKING**] Remove `trailing_commas` from `ArrayExpression` and `ObjectExpression` ([ref]) (Boshen)

- 771d50f ast: [**BREAKING**] Change `Class::implements` to `Vec<TSClassImplements>` ([ref]) (Boshen)

- 521de23 ast: [**BREAKING**] Add `computed` property to `TSEnumMember` and `TSEnumMemberName::TemplateString` ([ref]) (Yuji Sugiura)

- 49732ff ast: [**BREAKING**] Re-introduce `TSEnumBody` AST node ([ref]) (Yuji Sugiura)

### Features

- 4c246fb ast: Add `override` field in `AccessorProperty` ([ref]) (Yuji Sugiura)
- 2c66ac2 codegen: Preserve code coverage ignore comments (e.g. `v8 ignore`) ([ref]) (Boshen)

### Bug Fixes

- 82ba30b codegen: Fix spaces before `AssignmentTargetRest` ([ref]) (overlookmotel)
- b54fb3e estree: Rename `TSInstantiationExpression`.`type_parameters` to `type_arguments` ([ref]) (Yuji Sugiura)
- 5850a0d parse: `type x = typeof import('')` -> ` TSTypeQuery(TSImportType)` ([ref]) (Boshen)
- 41d8e9d parser: `ExportNamedDeclaration.exportKind` should be `type` for `declare` declaration ([ref]) (Yuji Sugiura)

### Performance

- 426f8cb codegen: Reduce checks printing strings ([ref]) (overlookmotel)

### Refactor

- 6e6c777 ast: Add `TSEnumMemberName` variant to replace `computed` field ([ref]) (Yuji Sugiura)

## [0.63.0] - 2025-04-08

- a26fd34 ast: [**BREAKING**] Remove `JSXOpeningElement::self_closing` field ([ref]) (overlookmotel)

### Bug Fixes

- 38d2bea parser: Fix parsing lone surrogates in `StringLiteral`s ([ref]) (overlookmotel)

### Performance

- 6c9b094 codegen: Optimize `Codegen::print_list` method ([ref]) (Dunqing)
- 775abac codegen: Speed up printing `StringLiteral`s ([ref]) (overlookmotel)

### Refactor

- f7ff816 codegen: Improve code with `split_first` ([ref]) (Boshen)
- ca8f174 codegen: Do not print useless comma for TSEnumMember ([ref]) (Yuji Sugiura)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

### Testing

- 7672620 parser: Tests for lone surrogates and lossy escape characters ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

### Bug Fixes

- 9b6e344 codegen: Do not escape `$` in strings unless using backtick as quote ([ref]) (overlookmotel)
- c903e42 codegen: Prevent arithmetic overflow calculating quote for `StringLiteral`s ([ref]) (overlookmotel)
- 418cfaf parser: Handle asi for `declare module "foo";` ([ref]) (Boshen)
- f0e1510 parser: Store lone surrogates as escape sequence ([ref]) (overlookmotel)

### Performance

- d190466 codegen: Faster printing quotes ([ref]) (overlookmotel)

### Refactor

- 719742b codegen: Print string literals containing lone surrogates without reference to `raw` ([ref]) (overlookmotel)

## [0.61.2] - 2025-03-23

### Bug Fixes

- eaea5fd parser: Handle invalid surrogate pair as lossy ([ref]) (hi-ogawa)

## [0.61.0] - 2025-03-20

- c631291 parser: [**BREAKING**] Parse `TSImportAttributes` as `ObjectExpression` ([ref]) (Boshen)

### Features

- 59c8f71 parser,codegen: Handle lone surrogate in string literal ([ref]) (Boshen)

## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


## [0.59.0] - 2025-03-18

- ce6808a parser: [**BREAKING**] Rename `type_parameters` to `type_arguments` where needed  ([ref]) (hi-ogawa)

### Bug Fixes

- a113f7e parser: Error when `}` and `>` appear in `JSXText` ([ref]) (Boshen)
- 8abb4f6 parser: Correctly set `export_kind` for `ExportNamedDeclaration` ([ref]) (camc314)

## [0.58.0] - 2025-03-13

### Bug Fixes

- 475b48f ast: Change `ImportExpression::attributes` to `options` ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- 510446a parser: [**BREAKING**] Align JSXNamespacedName with ESTree ([ref]) (Arnaud Barré)

- ef6e0cc semantic: [**BREAKING**] Combine `SymbolTable` and `ScopeTree` into `Scoping` ([ref]) (Boshen)

- 7331656 semantic: [**BREAKING**] Rename `SymbolTable` and `ScopeTree` methods ([ref]) (Boshen)

### Bug Fixes

- eae1a41 ast: Align `TSImportType` field names with ts-eslint ([ref]) (Boshen)

### Refactor


## [0.56.3] - 2025-03-07

### Features

- 6b95d25 parser: Disallow `TSInstantiationExpression` in `SimpleAssignmentTarget` ([ref]) (Boshen)

## [0.55.0] - 2025-03-05

### Features

- 2326cef parser: Apply `pure` to argument of unary expression ([ref]) (Dunqing)

### Performance

- 6b4a8c6 ast, codegen, transformer: Avoid allocations when converting `RegExpFlags` to string ([ref]) (overlookmotel)

## [0.54.0] - 2025-03-04

- 098f652 codegen: [**BREAKING**] Add `CommentAnnotation` to avoid parsing comments again ([ref]) (Boshen)

- a8d1d48 parser,codegen: [**BREAKING**] Parse and print`#__NO_SIDE_EFFECTS__` ([ref]) (Boshen)

### Features

- 7d7f16c parser: Apply pure to rhs of binary expression ([ref]) (Boshen)
- 2a08b14 parser: Support V8 intrinsics ([ref]) (injuly)
- 9b7017c parser,codegen: Pure annotations ([ref]) (Boshen)

### Bug Fixes

- 75f06ad codegen: Do not print comments when only `annotation_comments` is enabled ([ref]) (Dunqing)
- 9c6ae9f parser: `@__NO_SIDE_EFFECTS` only affects const variable decl ([ref]) (Boshen)
- b7d5513 parser: Parse `@__NO_SIDE_EFFECTS__` between `export default` and `async function` ([ref]) (Boshen)
- 58defe3 parser: Mark expression as pure in chain expression ([ref]) (sapphi-red)
- 2a03689 parser: Mark expressions on the left side of logical and conditional expressions as pure ([ref]) (sapphi-red)

### Performance


### Refactor

- 19c4835 codegen: Simplify printing comments between arguments in call-like expressions ([ref]) (Dunqing)

## [0.53.0] - 2025-02-26

### Performance

- 35ee399 codegen: Use `iter::repeat_n` in `CodeBuffer` ([ref]) (overlookmotel)

### Refactor

- 9d98444 codegen, data_structures: Move `CodeBuffer` into `oxc_data_structures` crate ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

### Bug Fixes

- 1cc1669 codegen: Fix `clippy::unused_peekable` warning ([ref]) (Boshen)

### Refactor

- 97cc1c8 ast: Remove `TSLiteral::NullLiteral` (replaced by `TSNullKeyword`) ([ref]) (Boshen)
- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)

### Testing

- 51c4491 codegen: Clean up esbuild tests (Boshen)

## [0.51.0] - 2025-02-15

- 21a9476 ast: [**BREAKING**] Remove `TSLiteral::RegExpLiteral` ([ref]) (Dunqing)

- 9091387 ast: [**BREAKING**] Remove `TSType::TSQualifiedName` ([ref]) (Dunqing)

### Features


### Bug Fixes

- d9684af codegen: Fix missing StringLiteral sourcemap ([ref]) (hi-ogawa)

## [0.49.0] - 2025-02-10

### Features

- b4ee617 codegen: Prefer backquotes over double / single quotes ([ref]) (sapphi-red)

### Bug Fixes

- be71b03 codegen: Parenthesis is lacking when a pure comment is placed before a function expression inside a call expression ([ref]) (Dunqing)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

## [0.48.2] - 2025-02-02

### Bug Fixes

- 0928a19 codegen: Emit this parameters of class methods ([ref]) (michaelm)

### Performance

- d8fac6d codegen: Avoid a heap allocation when printing floats ([ref]) (Boshen)

### Refactor

- 6aa2dde codegen: Accept SymbolTable instead of Mangler ([ref]) (Daniel Bulant)

## [0.48.1] - 2025-01-26

### Bug Fixes

- 0944758 codegen: Remove parens from `new (import(''), function() {})` ([ref]) (Boshen)

## [0.48.0] - 2025-01-24

### Features

- 99607d3 codegen: Print comments in `TSTypeLiteral` ([ref]) (Boshen)

### Performance

- d966e0a codegen: Do not check for comments if turned off ([ref]) (Boshen)

### Refactor

- db863a3 codegen: Use `Stack` for `binary_expr_stack` ([ref]) (Boshen)
- 8cce69a codegen: Remove `match_member_expression` ([ref]) (Boshen)
- a3dc4c3 crates: Clean up snapshot files ([ref]) (Boshen)
- 23b49a6 linter: Use `cow_to_ascii_lowercase` instead `cow_to_lowercase` ([ref]) (Boshen)

### Testing

- 39dbd2d codegen: Fix snapshot file ([ref]) (Boshen)

## [0.47.0] - 2025-01-18

### Bug Fixes

- 855c839 codegen: Shorthand assignment target identifier consider mangled names ([ref]) (Boshen)

## [0.46.0] - 2025-01-14

### Refactor

- 6e64eef codegen: Remove `match_expression!` ([ref]) (Boshen)

## [0.45.0] - 2025-01-11

### Features

- ad146bb codegen: Print real newline when `\n` is inside template literals ([ref]) (Boshen)
- a542013 minifier: Minimize `do{}while(true)` -> `do;while(true)` ([ref]) (Boshen)

### Bug Fixes

- a1752a0 codegen: Fix incorrect minified `return 1n` output ([ref]) (Boshen)
- 5a648bc codegen: Fix white space issue with do statements ([ref]) (Boshen)
- b6d16f4 codegen: Print parenthesis on negative bigint lit when neccessary ([ref]) (camc314)
- 8ed9766 codegen: Source map builder panicked because it attempted to subtract with overflow in `search_original_line_and_column` ([ref]) (Dunqing)
- ad61e70 codegen: Print if else without block with proper indentation ([ref]) (Boshen)

## [0.44.0] - 2024-12-25

- ad2a620 ast: [**BREAKING**] Add missing `AssignmentTargetProperty::computed` ([ref]) (Boshen)

### Features

- 618b6aa codege: Minify whitespace in object getter / setter ([ref]) (Boshen)
- 4727667 codegen: Minify arrow expr `(x) => y` -> `x => y` ([ref]) (Boshen)
- 0562830 codegen: Minify string with backtick when needed ([ref]) (Boshen)
- 6237c05 codegen: Minify more whitespace ([ref]) (Boshen)
- 6355b7c codegen: Minify `export { 's' as 's' }` -> `export { 's' }` ([ref]) (Boshen)
- fccfda9 codegen: Minify `class{static[computed]}` ([ref]) (Boshen)
- f873139 codegen: Minify `for (_ of [])` -> `for(_ of[])` ([ref]) (Boshen)
- 8b8cbcd codegen: Minify `case "foo"` -> `case"foo"` ([ref]) (Boshen)
- 414c118 codegen: Minify `yield "s"` -> `yield"s"` ([ref]) (Boshen)
- f8f067b codegen: Minify class method `async*fn(){}` ([ref]) (Boshen)
- 1d5ae81 codegen: Minify `const [foo] = bar` -> `const[foo]=bar` ([ref]) (Boshen)
- e3f78fb codegen: `new Foo()` -> `new Foo` when minify ([ref]) (Boshen)
- d84d60a codegen: Minify numbers with large exponents ([ref]) (Boshen)
- 373279b codegen: Balance string quotes when minify whitespace ([ref]) (Boshen)

### Bug Fixes

- bdc241d codegen: Disallow template literals in object property key ([ref]) (Boshen)
- 728ed20 codegen: Print `yield * ident` correctly (Boshen)

### Performance

- 78d2e83 sourcemap: Improve perf of `search_original_line_and_column` ([ref]) (Cameron)

### Refactor

- 7110c7b codegen: Add `print_quoted_utf16` and `print_unquoted_utf16` methods ([ref]) (Boshen)

## [0.43.0] - 2024-12-21

### Performance

- 862838f codegen: Remove useless to_owned ([ref]) (Dunqing)

## [0.42.0] - 2024-12-18

### Bug Fixes

- 850dd43 codegen: Missing `,` when generating type parameters with jsx ([ref]) (Dunqing)

### Performance

- 4b24335 codegen: Improve printing of statement comments ([ref]) (Boshen)
- 71a40a2 codegen: Guard comment printing comments when there are no comments ([ref]) (Boshen)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.41.0] - 2024-12-13

### Performance

- 4448b63 codegen: Faster writing indentation ([ref]) (overlookmotel)
- afaaffa codegen: Fast path for `options.print_comments()` ([ref]) (Boshen)

## [0.40.0] - 2024-12-10

- 72eab6c parser: [**BREAKING**] Stage 3 `import source` and `import defer` ([ref]) (Boshen)

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Features

- d0b78f7 codegen: Minify whitespace for some expressions ([ref]) (Boshen)
- c523ccb codegen: Better whitespace minification for import / export statements ([ref]) (Boshen)

### Bug Fixes

- a222f2b codegen: Print `delete 2e308` as `delete (0, Infinity)` ([ref]) (Boshen)
- b701232 codegen: Print quote correctly for directive ([ref]) (Boshen)
- 8c3a954 codegen: Missing parens for `in` in `for in` loop init ([ref]) (Dunqing)
- 4afbe55 codegen: Missing parens for `in` in for loop init when it includes two binary expression ([ref]) (Dunqing)

### Refactor


## [0.39.0] - 2024-12-04

### Bug Fixes

- e787e9d codegen: Print parentheses correctly for ClassHeritage ([ref]) (Boshen)

## [0.38.0] - 2024-11-26

### Bug Fixes

- d5df615 oxc_codegen: Don't emit empty span mapping ([ref]) (Hiroshi Ogawa)

## [0.37.0] - 2024-11-21

- f059b0e ast: [**BREAKING**] Add missing `ChainExpression` from `TSNonNullExpression` ([ref]) (Boshen)

- 44375a5 ast: [**BREAKING**] Rename `TSEnumMemberName` enum variants ([ref]) (overlookmotel)

### Features

- 82773cb codegen: Remove underscore from bigint ([ref]) (Boshen)

### Bug Fixes

- c587dd3 codegen: Do not print parenthesis for `in` expression in ArrowFunctionExpression ([ref]) (Dunqing)
- a0766e6 codegen: Fix arithmetic overflow printing unspanned nodes ([ref]) (overlookmotel)
- 33ec4e6 codegen: Fix arithmetic overflow printing unspanned `NewExpression` ([ref]) (overlookmotel)
- 1282221 codegen: Print comments when block is empty ([ref]) (Boshen)

### Refactor

- 58db9ef codegen: Do not print unnecessary parentheses if both sides use the same logical operator ([ref]) (Dunqing)

## [0.36.0] - 2024-11-09

- 0e4adc1 ast: [**BREAKING**] Remove invalid expressions from `TSEnumMemberName` ([ref]) (Boshen)

- d1d1874 ast: [**BREAKING**] Change `comment.span` to real position that contain `//` and `/*` ([ref]) (Boshen)

### Features


## [0.35.0] - 2024-11-04

### Features

- caa4b1f codegen: Improve printing of comments ([ref]) (Boshen)
- 001058a codegen: Always print legal comments on its own line ([ref]) (Boshen)
- 413973d codegen: Print linked and external legal comment ([ref]) (Boshen)
- ee27b92 codegen: Print eof legal comments ([ref]) (Boshen)
- 6516f9e codegen: Print inline legal comments ([ref]) (Boshen)

### Refactor

- dd79c1b codegen: Replace `daachorse` with string match for annotation comment ([ref]) (Boshen)
- 0bb1aa4 codegen: Move options to its own file ([ref]) (Boshen)

## [0.34.0] - 2024-10-26

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

### Bug Fixes

- 05ef03d codegen: Correct print `__proto__` shorthand ([ref]) (Boshen)
- 1b7897c codegen: Print `#field in {} << 0;` correctly ([ref]) (Boshen)
- 2f6ad42 codegen: Print negative bigint `1n- -1n` correctly after constant folding ([ref]) (Boshen)
- 8f17953 coverage: Remove some broken cases ([ref]) (Boshen)

### Documentation

- 374b972 codegen: Add `#![warn(missing_docs)]` to `oxc_codegen` ([ref]) (DonIsaac)

## [0.32.0] - 2024-10-19

- c0e9d7e codegen: [**BREAKING**] `Codegen::into_source_text` consume `Codegen` ([ref]) (overlookmotel)

- 782f0a7 codegen: [**BREAKING**] Rename `print_char` method to `print_ascii_byte` ([ref]) (overlookmotel)

- 91c87dd codegen: [**BREAKING**] Remove `Codegen::enableSourceMap` API ([ref]) (Boshen)

- 7645e5c codegen: [**BREAKING**] Remove CommentOptions API ([ref]) (Boshen)

- 5200960 oxc: [**BREAKING**] Remove passing `Trivias` around ([ref]) (Boshen)

### Features

- e5ed6a5 codegen: Print negative numbers ([ref]) (Boshen)

### Bug Fixes

- ba385fc codegen: Panic occurred when printing the comment of the right parenthesis ([ref]) (Dunqing)
- 02bfbfe codegen: Preserve parenthesis for `ChainExpression` ([ref]) (Dunqing)
- 2ade16e codegen: Invalid codegen when `in` inside bin expr in or loop ([ref]) (camc314)
- 6896efc codegen: Fix `in` in sequence expr in for loops ([ref]) (camc314)

### Performance

- 77f3a1a codegen: Check last char with byte methods ([ref]) (overlookmotel)
- 18b68ff codegen: Optimize `CodeBuffer::print_ascii_byte` ([ref]) (overlookmotel)

### Documentation

- 7e909a7 codegen: Fix example for `CodeBuffer::print_ascii_bytes` ([ref]) (overlookmotel)
- 235d357 codegen: Improve doc comments for `CodeBuffer` ([ref]) (overlookmotel)
- c8fa2eb codegen: Correct and reformat doc comments for `CodeBuffer` ([ref]) (overlookmotel)
- 40d1ee4 codegen: Fix and reformat `CodeBuffer` examples ([ref]) (overlookmotel)

### Refactor

- 51fc63d codegen: Rename `CodeBuffer::print_bytes_unchecked` method ([ref]) (overlookmotel)
- 05a2ebd codegen: Reorder dependencies in `Cargo.toml` ([ref]) (overlookmotel)
- e7f3e28 codegen: Rename var in `CodeBuffer` ([ref]) (overlookmotel)
- 1bbd383 codegen: Rename `CodeBuffer::print_ascii_bytes` method ([ref]) (overlookmotel)
- cd9fe9e codegen: Rename vars in `CodeBuffer` methods ([ref]) (overlookmotel)
- fc536a5 codegen: Inline `CodeBuffer` methods ([ref]) (overlookmotel)
- 7420620 codegen: Add `CodeBuffer::as_bytes` method ([ref]) (overlookmotel)
- 8ae174b codegen: Rename `CodeBuffer::print_byte_unchecked` method ([ref]) (overlookmotel)
- 5843e01 codegen: Shorten `CodeBuffer::take_source_text` ([ref]) (overlookmotel)
- 951def6 codegen: Clarify safety comments in `CodeBuffer` ([ref]) (overlookmotel)
- 84a51ee codegen: Rename vars in `CodeBuffer` ([ref]) (overlookmotel)
- 05bd616 codegen: Add line break ([ref]) (overlookmotel)
- 204bf55 codegen: Add `CodeBuffer` to fix soundness hole ([ref]) (DonIsaac)
- 702b574 codegen: Only print necessary parentheses in TSAsExpression ([ref]) (Dunqing)
- f4cdc56 minifier: Use constant folding unary expression from `oxc_ecmascript` ([ref]) (Boshen)
- 1a90ec4 rust: Backport v1.82.0 changes to main branch first ([ref]) (Boshen)

### Testing

- e7c89a5 codegen: Uncomment passed tests that are related to trailing comments ([ref]) (Dunqing)
- d816b0b codegen: Add test for `CodeBuffer::print_byte_unchecked` ([ref]) (overlookmotel)

## [0.31.0] - 2024-10-08

- 020bb80 codegen: [**BREAKING**] Change to `CodegenReturn::code` and `CodegenReturn::map` ([ref]) (Boshen)

### Bug Fixes

- 84b2d07 codegen: Converts line comment to block comment if it is a `PURE` comment ([ref]) (Dunqing)

### Refactor


## [0.30.5] - 2024-09-29

### Refactor

- ab187d1 codegen: Restrict visibility of internal methods ([ref]) (DonIsaac)

## [0.30.4] - 2024-09-28

### Bug Fixes

- 8582ae3 codegen: Missing parentheses if there is a pure comment before a NewExpression as a ComputedMemberExpression's callee ([ref]) (Dunqing)

### Performance

- 05852a0 codegen: Do not check whether there are annotation comments or not if we don't preserve annotation comments ([ref]) (Dunqing)

## [0.30.2] - 2024-09-27

### Features

- cca433f codegen: Print `vite` / `webpack` special comments ([ref]) (Dunqing)

### Bug Fixes

- c8682e9 semantic,codegen,transformer: Handle definite `!` operator in variable declarator ([ref]) (Boshen)

### Refactor

- fe696f0 codegen: Simplify printing annotation comments ([ref]) (Dunqing)

## [0.30.1] - 2024-09-24

### Bug Fixes

- 9ca202a codegen: Preserve newlines between comments ([ref]) (Boshen)
- 4a99372 codegen: Print jsdoc comments for `TSEnumMember`s ([ref]) (camc314)

## [0.30.0] - 2024-09-23

### Features

- d901772 codegen: Implement minify number from terser ([ref]) (Boshen)
- 9f6696a codegen: Add new lines to `TSTypeParameterDeclaration` ([ref]) (Boshen)
- bcdbba3 codegen: Print jsdoc comments that are attached to statements and class elements ([ref]) (Boshen)
- 26386da codegen: Have `with_source_text` reserve memory for code buffer ([ref]) (DonIsaac)
- dfbde2c isolated_declarations: Print jsdoc comments ([ref]) (Boshen)

### Bug Fixes

- f4aefb5 codegen: Print `let[0]` as `(let)[0]` ([ref]) (Boshen)
- cee9d0b codegen: Fix spacing of `for await (x of y)` ([ref]) (Boshen)
- 5901d2a codegen: Various spacing issues ([ref]) (Boshen)
- 362c427 mangler,codegen: Do not mangle top level symbols ([ref]) (Boshen)
- 42dcadf parser: Hashbang comment should not keep the end newline char ([ref]) (Boshen)

### Refactor

- 6dd6f7c ast: Change `Comment` struct ([ref]) (Boshen)
- bb95306 codegen: Change annotation comment tests to snapshot ([ref]) (Boshen)
- e613a3d codegen: Prepare to add leading comments by adding a template method pattern ([ref]) (Boshen)
- 7caae5b codegen: Add `GetSpan` requirement to `Gen` trait ([ref]) (Boshen)

## [0.29.0] - 2024-09-13

### Performance

- d18c896 rust: Use `cow_utils` instead ([ref]) (dalaoshu)

## [0.28.0] - 2024-09-11

- ee4fb42 ast: [**BREAKING**] Reduce size of `WithClause` by `Box`ing it ([ref]) (Boshen)

- 4a8aec1 span: [**BREAKING**] Change `SourceType::js` to `SourceType::cjs` and `SourceType::mjs` ([ref]) (Boshen)

### Features


### Bug Fixes

- d62defb codegen: Do not print trailing commas for `ArrayExpression` ([ref]) (Boshen)

### Performance


## [0.27.0] - 2024-09-06

- cba93f5 ast: [**BREAKING**] Add `ThisExpression` variants to `JSXElementName` and `JSXMemberExpressionObject` ([ref]) (overlookmotel)

- 87c5df2 ast: [**BREAKING**] Rename `Expression::without_parentheses` ([ref]) (overlookmotel)

### Features

- 59abf27 ast, parser: Add `oxc_regular_expression` types to the parser and AST. ([ref]) (rzvxa)
- c782916 codegen: Print `type_parameters` in `TaggedTemplateExpression` ([ref]) (Dunqing)

### Bug Fixes

- 0df1d9d ast, codegen, linter: Panics in fixers. ([ref]) (rzvxa)

### Refactor

- d9d7e7c ast: Remove `IdentifierName` from `TSThisParameter` ([ref]) (overlookmotel)

## [0.26.0] - 2024-09-03

- 1aa49af ast: [**BREAKING**] Remove `JSXMemberExpressionObject::Identifier` variant ([ref]) (Dunqing)

- 32f7300 ast: [**BREAKING**] Add `JSXElementName::IdentifierReference` and `JSXMemberExpressionObject::IdentifierReference` ([ref]) (Dunqing)

- 234a24c ast: [**BREAKING**] Merge `UsingDeclaration` into `VariableDeclaration` ([ref]) (Kevin Deng 三咲智子)

### Features

- 5505749 ast: Add `accessibility` field to `AccessorProperty` ([ref]) (Dunqing)
- 292d162 codegen: Print missing fields for `AccessorProperty` ([ref]) (Dunqing)

### Bug Fixes

- 5c4c001 codegen: Print `export a contributor declare abstract class Foo` correctly ([ref]) (Boshen)
- 7b1546b codegen: Do not print comments when `--minify` (Boshen)

### Performance

- 12a7607 codegen: Inline `Codegen::print_list` ([ref]) (overlookmotel)
- fb847bd codegen: Slightly faster `print_list` ([ref]) (Boshen)

### Refactor

- d4c3778 codegen: Rename vars ([ref]) (overlookmotel)
- 543cad6 codegen: Remove some pub APIs (Boshen)

## [0.25.0] - 2024-08-23

- ce4d469 codegen: [**BREAKING**] Remove const generic `MINIFY` ([ref]) (Boshen)

### Features


### Bug Fixes
- b7db235 Comments gen regression ([ref]) (IWANABETHATGUY)

### Refactor

- cd9cf5e oxc: Remove `remove_whitespace` (Boshen)

## [0.24.3] - 2024-08-18

### Features

- d49fb16 oxc_codegen: Support generate range leading comments ([ref]) (IWANABETHATGUY)

### Bug Fixes

- bbf9ec0 codegen: Add missing `declare` to `PropertyDefinition` ([ref]) (Boshen)
- f210cf7 codegen: Print `TSSatisfiesExpression` and `TSInstantiationExpression` ([ref]) (Boshen)
- 21f5762 codegen: Minify large numbers ([ref]) (Boshen)
- e8de4bd codegen: Fix whitespace issue when minifying `x in new Error()` ([ref]) (Boshen)
- a226962 codegen: Print `TSNonNullExpression` ([ref]) (Boshen)
- 3da33d3 codegen: Missing parenthesis for `PrivateInExpression` ([ref]) (Boshen)
- 1808529 codegen: Dedupe pure annotation comments ([ref]) (IWANABETHATGUY)
- 508644a linter/tree-shaking: Correct the calculation of `>>`, `<<` and `>>>` ([ref]) (mysteryven)

## [0.24.0] - 2024-08-08

### Bug Fixes

- 4a56954 codegen: Print raw if value is number is Infinity ([ref]) (Boshen)
- a40a217 parser: Parse `assert` keyword in `TSImportAttributes` ([ref]) (Boshen)

### Performance

- 8dd76e4 codegen: Reduce size of `LineOffsetTable` ([ref]) (overlookmotel)
- b8e6753 codegen: `u32` indexes in `LineOffsetTable` for source maps ([ref]) (overlookmotel)

### Refactor

- e78cba6 minifier: Ast passes infrastructure ([ref]) (Boshen)

## [0.23.1] - 2024-08-06

### Bug Fixes

- 4a56954 codegen: Print raw if value is number is Infinity ([ref]) (Boshen)
- a40a217 parser: Parse `assert` keyword in `TSImportAttributes` ([ref]) (Boshen)

### Performance

- 8dd76e4 codegen: Reduce size of `LineOffsetTable` ([ref]) (overlookmotel)
- b8e6753 codegen: `u32` indexes in `LineOffsetTable` for source maps ([ref]) (overlookmotel)

### Refactor

- e78cba6 minifier: Ast passes infrastructure ([ref]) (Boshen)

## [0.23.0] - 2024-08-01

- 27fd062 sourcemap: [**BREAKING**] Avoid passing `Result`s ([ref]) (overlookmotel)

### Features

- a558492 codegen: Implement `BinaryExpressionVisitor` ([ref]) (Boshen)
- 7446e98 codegen: Align more esbuild implementations ([ref]) (Boshen)
- 35654e6 codegen: Align operator precedence with esbuild ([ref]) (Boshen)

### Bug Fixes

- b58ed80 codegen: Enable more test cases ([ref]) (Boshen)
- 6a94e3f codegen: Fixes for esbuild test cases ([ref]) (Boshen)
- d5c4b19 parser: Fix enum member parsing ([ref]) (DonIsaac)

### Performance

- 7585e16 linter: Remove allocations for string comparisons ([ref]) (DonIsaac)

### Refactor


## [0.22.0] - 2024-07-23

### Bug Fixes

- 44a10c4 codegen: Object shorthand with parens `({x: (x)})` -> `({ x })` ([ref]) (Boshen)
- 3d88f20 codegen: Print shorthand for all `{ x }` variants ([ref]) (Boshen)
- e624dff codegen,mangler: Do not print shorthand for `ObjectProperty` ([ref]) (Boshen)

## [0.21.0] - 2024-07-18

### Features

- 83c2c62 codegen: Add option for choosing quotes; remove slow `choose_quot` method ([ref]) (Boshen)
- e3e663b mangler: Initialize crate and integrate into minifier ([ref]) (Boshen)

### Bug Fixes

- bf3d8d3 codegen: Print annotation comment inside parens for new and call expressions ([ref]) (Boshen)
- 084ab76 codegen: Use `ryu-js` for f64 to string (Boshen)
- e167ef7 codegen: Print parenthesis properly ([ref]) (Boshen)
- c65198f codegen: Choose the right quote for jsx attribute string ([ref]) (Boshen)
- be82c28 codegen: Print `JSXAttributeValue::StringLiteral` directly ([ref]) (Boshen)
- 3df9e69 mangler: No shorthand `BindingProperty`; handle var hoisting and export variables ([ref]) (Boshen)
- 66b455a oxc_codegen: Avoid print same pure comments multiple time ([ref]) (IWANABETHATGUY)- 1c117eb Avoid print extra semicolon after accessor property ([ref]) (IWANABETHATGUY)

### Refactor

- d1c4be0 codegen: Clean up annotation_comment (Boshen)
- 06197b8 codegen: Separate tests (Boshen)
- aa22073 codegen: Improve print API ([ref]) (Boshen)

## [0.20.0] - 2024-07-11

- 5731e39 ast: [**BREAKING**] Store span details inside comment struct ([ref]) (Luca Bruno)

### Refactor


## [0.18.0] - 2024-07-09

### Features

- 365d9ba oxc_codegen: Generate annotation comments before `CallExpression` and `NewExpression` ([ref]) (IWANABETHATGUY)

## [0.17.2] - 2024-07-08

### Bug Fixes

- 5472b7c codegen: 256 indentations level is not enough for codegen (Boshen)

## [0.17.1] - 2024-07-06

### Bug Fixes

- 564a75a codegen: Missing TypeParameters in TSConstructSignature ([ref]) (michaelm)

## [0.17.0] - 2024-07-05

### Features

- 7768d23 isolated-declarations: Support optional class methods ([ref]) (Egor Blinov)

### Bug Fixes

- aaac2d8 codegen: Preserve parentheses from AST instead calculating from  operator precedence ([ref]) (Boshen)
- 5e5b1b1 codegen: Correct accessibility emit for class formal-parameters/methods/properties ([ref]) (Egor Blinov)
- 7844734 codegen: Missing const keyword in TSTypeParamter ([ref]) (Dunqing)
- 6254a41 codegen: Missing TypeParamters in TSCallSignature ([ref]) (Dunqing)

## [0.16.3] - 2024-07-02

### Bug Fixes

- 23038ad codegen: Print `TSFunctionType` inside `TSTypeAssertion` ([ref]) (Boshen)

## [0.16.2] - 2024-06-30

### Features

- dc6d45e ast,codegen: Add `TSParenthesizedType` and print type parentheses correctly ([ref]) (Boshen)

### Bug Fixes

- dac617d codegen: Print some missing typescript attributes ([ref]) (Boshen)

## [0.16.1] - 2024-06-29

### Bug Fixes

- 51e54f9 codegen: Should print `TSModuleDeclarationKind` instead of just `module` ([ref]) (Dunqing)

## [0.16.0] - 2024-06-26

- 6796891 ast: [**BREAKING**] Rename all instances of `BigintLiteral` to `BigIntLiteral`. ([ref]) (rzvxa)

- ae09a97 ast: [**BREAKING**] Remove `Modifiers` from ts nodes ([ref]) (Boshen)

- 1af5ed3 ast: [**BREAKING**] Replace `Modifiers` with `declare` and `const` on `EnumDeclaration` ([ref]) (Boshen)

- 0673677 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `Function` ([ref]) (Boshen)

- ee6ec4e ast: [**BREAKING**] Replace `Modifiers` with `declare` and `abstract` on `Class` ([ref]) (Boshen)

- 9b38119 ast: [**BREAKING**] Replace `Modifiers` with `declare` on `VariableDeclaration` ([ref]) (Boshen)

- cfcef24 ast: [**BREAKING**] Add `directives` field to `TSModuleBlock` ([ref]) (Boshen)

- 4456034 ast: [**BREAKING**] Add `IdentifierReference` to `ExportSpecifier` ([ref]) (Boshen)

### Features

- 5847e16 ast,parser: Add `intrinsic` keyword ([ref]) (Boshen)
- 01da2f7 codegen: Print TSThisParameter for TSCallSignatureDeclaration and TSMethodSignature ([ref]) (Dunqing)
- 2821e0e codegen: Print readonly keyword for TSIndexSignature ([ref]) (Dunqing)
- 97575d8 codegen: Print TSClassImplements and TSThisParameter ([ref]) (Dunqing)

### Bug Fixes

- 2766594 codegen: Print type parameters for MethodDefinition ([ref]) (Dunqing)

### Performance
- 4f7ff7e Do not pass `&Atom` to functions ([ref]) (overlookmotel)

### Refactor

- 4cf3c76 parser: Improve parsing of TypeScript types ([ref]) (Boshen)

## [0.15.0] - 2024-06-18

- 5c38a0f codegen: [**BREAKING**] New code gen API ([ref]) (Boshen)

- 534242a codegen: [**BREAKING**] Remove `CodegenOptions::enable_typescript` ([ref]) (Boshen)

- 0578ece ast: [**BREAKING**] Remove `ExportDefaultDeclarationKind::TSEnumDeclaration` ([ref]) (Dunqing)

### Features

- 5a99d30 codegen: Improve codegen formatting ([ref]) (Boshen)
- bf9b38a codegen: Improve codegen formatting ([ref]) (Boshen)
- 4a004e2 codegen: Print TSImport remaining fields ([ref]) (Dunqing)
- a56cb1b codegen: Print accessibility for MethodDefinition ([ref]) (Dunqing)
- 38a75e5 coverage: Improve codegen ([ref]) (Boshen)
- 4f2db46 transformer-dts: `--isolatedDeclarations` dts transform ([ref]) (Dunqing)

### Bug Fixes

- da1e2d0 codegen: Improve typescript codegen ([ref]) (Boshen)

### Refactor

- fa7a6ba codegen: Add `gen` method to ast nodes ([ref]) (Boshen)
- 09b92b6 codegen: Move `gen_ts` into `gen` to make searching things easier ([ref]) (Boshen)
- 815260e isolated-declarations: Decouple codegen ([ref]) (Boshen)
- 4f16664 transformer_dts: Create a `Program` for codegen ([ref]) (Boshen)

## [0.14.0] - 2024-06-12

### Refactor

- f98f777 linter: Add rule fixer ([ref]) (Don Isaac)

## [0.13.4] - 2024-06-07

### Features

- 5c8e16c coverage: Second transformer build does not print typescript ([ref]) (Dunqing)

### Bug Fixes

- affb2c8 codegen: Print indentation before directive ([ref]) (Dunqing)

## [0.13.3] - 2024-06-04

### Bug Fixes

- 98c9029 codegen: Should be double quote for jsx attribute value ([ref]) (Dunqing)
- d8063b6 codegen: Wrong escape string ([ref]) (Dunqing)

### Refactor

- ddac2a0 codegen: Reduce allocation for print_unquoted_str ([ref]) (Dunqing)

## [0.13.2] - 2024-06-03

### Features

- 0cdb45a oxc_codegen: Preserve annotate comment ([ref]) (IWANABETHATGUY)

## [0.13.1] - 2024-05-22

### Features

- e2dd8ac syntax: Export `is_reserved_keyword` and `is_global_object` method ([ref]) (Boshen)

### Bug Fixes

- a12ed0f codegen: Using declaration in for statement ([ref]) (Don Isaac)

### Refactor

- 9ced605 parser: Start porting arrow function parsing from tsc ([ref]) (Boshen)
- e879685 sourcemap: Using binary search to search original position ([ref]) (underfin)

## [0.13.0] - 2024-05-14

### Features

- eefb66f ast: Add type to AccessorProperty to support TSAbractAccessorProperty ([ref]) (Dunqing)

### Bug Fixes

- 0ba7778 parser: Correctly parse cls.fn<C> = x ([ref]) (Dunqing)

### Refactor

- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)
- 0185eb2 ast: Remove duplicate `TSNamedTupleMember` representation ([ref]) (overlookmotel)
- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)

## [0.12.5] - 2024-04-22

### Features

- 92d709b ast: Add `CatchParameter` node ([ref]) (Boshen)

## [0.12.4] - 2024-04-19

### Features

- fd5002b codegen: Correctly print type-only imports/exports ([ref]) (Dunqing)

## [0.12.1] - 2024-04-03

### Bug Fixes

- 28fae2e sourcemap: Using serde_json::to_string to quote sourcemap string ([ref]) (underfin)

### Refactor

- 114f68e codegen: Make codegen sourcemap builder clearer ([ref]) (underfin)

## [0.11.0] - 2024-03-30

### Features

- 243131d transformer: Numeric separator plugin. ([ref]) (Ali Rezvani)- b199cb8 Add oxc sourcemap crate ([ref]) (underfin)- a2cfc86 SourcemapVisualizer ([ref]) (underfin)

### Bug Fixes

- 6177c2f codegen: Sourcemap token name should be original name ([ref]) (underfin)
- b76b02d parser: Add support for empty module declaration ([ref]) (Ali Rezvani)

### Performance

- 2be5f9d codegen: Avoid unnecessary copy ([ref]) (underfin)
- d7004da sourcemap: Remove unnecessary binary search ([ref]) (underfin)

### Refactor

- d9b77d8 sourcemap: Change sourcemap name to take a reference ([ref]) (underfin)

## [0.10.0] - 2024-03-14

- c3477de ast: [**BREAKING**] Rename BigintLiteral to BigIntLiteral ([ref]) (Arnaud Barré)

### Bug Fixes

- 9609c34 codegen: `CallExpression` sourcemap ([ref]) (underfin)
- b453a07 parser: Parse named rest element in type tuple ([ref]) (Arnaud Barré)

## [0.9.0] - 2024-03-05

- f66059e ast: [**BREAKING**] Align TSImportType with ESTree ([ref]) (Arnaud Barré)

### Features

- 20c7bf7 ast: Add `AssignmentTargetRest` ([ref]) (Boshen)
- 3efbbb2 ast: Add "abstract" type to `MethodDefinition` and `PropertyDefinition` ([ref]) (Boshen)
- 8bb1084 codegen: Add sourcemap ([ref]) (Boshen)

### Bug Fixes

- ea30fd5 codegen: Fix adding mapping to sourcemaps ([ref]) (overlookmotel)
- fe29fa4 codegen: Correct sourcemaps when Windows line breaks + unicode ([ref]) (overlookmotel)
- 517026b codegen: Correct sourcemaps when unicode chars ([ref]) (overlookmotel)

### Performance

- b7f5c63 codegen: Speed up generating sourcemap mappings ([ref]) (overlookmotel)
- 42fa8eb codegen: Speed up building sourcemap line tables ([ref]) (overlookmotel)

### Refactor

- ef932a3 codegen: Clean up API around building sourcemaps ([ref]) (Boshen)

## [0.8.0] - 2024-02-26

### Features

- 6b3b260 Codegen: Improve codegen ([ref]) (Andrew McClenaghan)
- e6d536c codegen: Configurable typescript codegen ([ref]) (Andrew McClenaghan)

### Bug Fixes

- 4327916 codegen: Remove redundant semicolon in PropertyDefinition ([ref]) (Dunqing)
- b5deb9a codegen: When `async` is on the left-hand side of a for-of, wrap it in parentheses ([ref]) (Dunqing)
- 384d5ac codegen: Lower the level of precedence in TaggedTemplateExpression ([ref]) (Wenzhe Wang)

### Refactor

- 540f917 ast: Remove `TSEnumBody` ([ref]) (Boshen)
- 9087f71 ast: S/TSThisKeyword/TSThisType to align with estree (Boshen)
- d08abc6 ast: S/NumberLiteral/NumericLiteral to align with estree (Boshen)
- e6b391a ast: S/ArrowExpression/ArrowFunctionExpression to align estree (Boshen)- a2c173d Remove `panic!` from examples ([ref]) (Boshen)

## [0.7.0] - 2024-02-09

### Features

- 55011e2 codegen: Avoid printing comma in ArrayAssignmentTarget if the elements is empty ([ref]) (Dunqing)

### Bug Fixes

- 2eb489e codegen: Format new expession + import expression with the correct parentheses ([ref]) (Dunqing)
- 721f6cb codegen: Format new expression + call expression with the correct parentheses ([ref]) (Boshen)

### Refactor

- 1822cfe ast: Fix BigInt memory leak by removing it ([ref]) (Boshen)

## [0.6.0] - 2024-02-03

### Features

- 8ac0202 codegen: Keep shorthand in ObjectPattern and ObjectProperty ([ref]) (Dunqing)
- fa555ce codegen: Change back to read raw ([ref]) (Wenzhe Wang)
- 9333264 codegen: Print TemplateLiteral with `print_str` ([ref]) (Wenzhe Wang)
- 1ee6d8c codegen: Move string test to codegen ([ref]) (Wenzhe Wang)

### Bug Fixes

- 0c225a4 codegen: Print space before with clause in import ([ref]) (Wenzhe Wang)
- d34650a codegen: Print necessary spaces for `ExportAllDeclaration` ([ref]) (Yunfei He)
- 989ab88 codegen: Print `Directive` original string ([ref]) (underfin)
- 29dc5e6 codegen: Add parenthesis in binary expression by precedence ([ref]) (Wenzhe Wang)

### Refactor

- 766ca63 ast: Rename RestElement to BindingRestElement ([ref]) (Dunqing)

## [0.5.0] - 2024-01-12

### Refactor

- a6717db formatter,linter,codegen: Remove oxc_formatter ([ref]) (Boshen)

## [0.4.0] - 2023-12-08

### Features

- 9ff0ffc ast: Implement new proposal-import-attributes ([ref]) (magic-akari)

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- cef78ac codegen: Indent inner class ([ref]) (Wenzhe Wang)
- 854b55a codegen: Json strings proposal ([ref]) (Boshen)
- 6c18b3e codegen: Beauty class print ([ref]) (Wenzhe Wang)
- e0ca09b codegen: Implement the basics of non-minifying codegen ([ref]) (Boshen)
- 809f050 codegen: Move minifying printer to codegen crate ([ref]) (Boshen)
- f28d96c codegen: Initialize the codegen crate and struct ([ref]) (Boshen)
- 2e2b758 playground: Add transform and minify ([ref]) (Boshen)
- e8a4e81 transformer: Implement some of jsx decode entities ([ref]) (Boshen)
- af1a76b transformer: Implement some of needs_explicit_esm for typescript ([ref]) (Boshen)
- dfee853 transformer: Add utils to make logical_assignment_operators pass ([ref]) (Boshen)
- 678db1d transformer: ES2020 Nullish Coalescing Operator ([ref]) (Boshen)- 094dfa5 Support filter exec snap ([ref]) (Wenzhe Wang)- 0e91044 Adjust the order of print semicolon ([ref]) (Wenzhe Wang)

### Bug Fixes

- 6295f9c ast: Jsx attribute value and text child should be jsx string ([ref]) (Boshen)
- f32bf27 codegen: Fix some typescript codegen problems ([ref]) (Boshen)
- a455c81 linter: Revert changes to JSX attribute strings ([ref]) (Boshen)

### Refactor

- 801d78a minifier: Make the minifier api only accept an ast ([ref]) (Boshen)
- 110059f rust: Change `RefCell.clone().into_inner()` to `RefCell.get()` (Boshen)

