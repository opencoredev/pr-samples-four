# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🐛 Bug Fixes

- 384ea3c parser: Report err on missing function body in expression ([ref]) (camc314)


## [0.95.0] - 2025-10-15

### 🚜 Refactor

- 496dd62 parser: Introduce `context_add` and `context_remove` functions ([ref]) (Ulrich Stark)

### ⚡ Performance

- 8f056ad parser: Cache cur_kind() to eliminate redundant calls ([ref]) (Boshen)
- 2b6a3b4 parser: Use range checks for is_any_keyword() and is_number() ([ref]) (Boshen)
- 1f5167a parser: Inline escaped keyword check in advance() ([ref]) (Boshen)
- 791c72a parser: Add separate token kinds for BigInt literals ([ref]) (Boshen)
- 266b982 parser: Cache `has_separator()` result in literal parsing ([ref]) (Boshen)
- beeb129 parser: Optimize comment annotation parsing ([ref]) (Boshen)


## [0.94.0] - 2025-10-06

### 🐛 Bug Fixes

- 81a28d4 parser: Forbid abstract class members with implementation in parser instead of semantic ([ref]) (Ulrich Stark)

### 🚜 Refactor

- feca94e parser: Split `check_method_definition` by method kind ([ref]) (Ulrich Stark)

### ⚡ Performance

- 653aa8a parser: Cleanup and optimize re-lexing angle tokens ([ref]) (Ulrich Stark)
- ff3c240 parser: Cleanup and optimize parsing jsx ([ref]) (Ulrich Stark)
- e6118fa parser: Optimize expect() to reduce branch misprediction ([ref]) (Boshen)


## [0.93.0] - 2025-09-28

### ⚡ Performance

- 5b74a81 parser: Apply #[cold] attribute to error handling functions ([ref]) (Boshen)
- af88e94 parser: Cleanup and optimize various parsing functions ([ref]) (Ulrich Stark)


## [0.92.0] - 2025-09-24

### 🐛 Bug Fixes

- f4d6790 parser: Forbid accessors named `constructor` ([ref]) (Don Isaac)


## [0.91.0] - 2025-09-22

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- f067159 parser: Forbid readonly in parser instead of semantic ([ref]) (Ulrich Stark)

### ⚡ Performance

- 035ea19 parser: Optimize `parse_simple_arrow_function_expression` ([ref]) (Ulrich Stark)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 🚀 Features

- a14aa79 npm/oxlint: Convert to ES modules ([ref]) (Boshen)

### 🐛 Bug Fixes

- f067159 parser: Forbid readonly in parser instead of semantic ([ref]) (Ulrich Stark)


## [0.90.0] - 2025-09-18

### 🐛 Bug Fixes

- 00e4477 parser: Update ident reference check in jsx ([ref]) (camc314)

### 📚 Documentation

- 3a03b85 parser: Improve docs for `Token::read_bool` ([ref]) (overlookmotel)
- 5d4e4f0 parser: Document is_on_new_line and read_bool performance characteristics ([ref]) (Boshen)

### ⚡ Performance

- ca4a081 parser: Cache redundant token operations in hot paths ([ref]) (Boshen)



## [0.88.0] - 2025-09-15

### 🚀 Features

- db33196 parser: Adds typescript rule for empty argument list ([ref]) (Karan Kiri)

### 🐛 Bug Fixes

- f795d69 parser: Improve diagnostics around modifier checks ([ref]) (Ulrich Stark)


## [0.87.0] - 2025-09-08

### 🐛 Bug Fixes

- 34d3cde rust: Fix clippy issues ([ref]) (Boshen)
- 65aca9e parser: Reset popped lexer errors when rewinding ([ref]) (Ulrich Stark)

### ⚡ Performance

- 3ead0dd parser: Store Option<diagnostic> for lexer errors ([ref]) (camc314)





## [0.83.0] - 2025-08-29

### 🚀 Features

- 903a150 parser: Report more invalid modifier locations ([ref]) (Ulrich Stark)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- ade2ccb parser: Produce syntax error for `export enum` and similar ts syntaxes ([ref]) (Boshen)

### 🚜 Refactor

- b2d59a2 parser: Improve safety of char to bytes conversions ([ref]) (overlookmotel)


## [0.82.2] - 2025-08-17

### 🚜 Refactor

- fdfec21 lexer: Simplify byte handler macros ([ref]) (overlookmotel)

### 📚 Documentation

- 56ae824 lexer: Update comment to match code ([ref]) (overlookmotel)



## [0.82.0] - 2025-08-12

### 💥 BREAKING CHANGES

- 128b527 data_structures: [**BREAKING**] Remove `PointerExt` trait ([ref]) (overlookmotel)

### 🚜 Refactor

- 51aaafd rust: Enable `unnecessary_unwrap` lint ([ref]) (camc314)

### ⚡ Performance

- 47a565f lexer: Only check for hashbang at start of file ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 💥 BREAKING CHANGES

- 2cc1001 ast: [**BREAKING**] Remove `ExportDefaultDeclaration` `exported` field ([ref]) (overlookmotel)
- 50b91ac ast: [**BREAKING**] Remove `IdentifierReference` from `qualifier` field of `TSImportType` ([ref]) (camc314)

### 🚜 Refactor

- febb4fa parser: Add `StatementContext::TopLevelStatementList` ([ref]) (overlookmotel)

### ⚡ Performance

- 373b5b7 lexer: Add `#[cold]` to unicode path ([ref]) (copilot-swe-agent)
- ae0137c lexer: Improve byte_handlers for `!` and `?` ([ref]) (Boshen)
- 5d96425 parser: Register `import` / `export` statements in module record directly ([ref]) (overlookmotel)
- 00bdfc0 parser: Remove a bound check in `match_keyword` ([ref]) (Boshen)


## [0.80.0] - 2025-08-03

### 💥 BREAKING CHANGES

- cd93174 ast: [**BREAKING**] Introduce `WithClauseKeyword` ([ref]) (overlookmotel)
- 7332ae4 ast: [**BREAKING**] Box `rest` fields of `ArrayAssignmentTarget` and `ObjectAssignmentTarget` ([ref]) (Copilot)

### 🐛 Bug Fixes

- e836e55 parser: Prevent panic when parsing invalid extends clause ([ref]) (Cameron)
- ce5876d parser: Validate inner expression of type assertions in assignment targets ([ref]) (camc314)

### 🚜 Refactor

- 4fc0868 parser: Reduce unnecessary backtracking in hot paths ([ref]) (Copilot)
- 8a27974 parser: Shorten `AstBuilder` calls ([ref]) (overlookmotel)

### 📚 Documentation

- 514322c rust: Add minimal documentation to example files in crates directory ([ref]) (Copilot)
- 45e2fe8 rust: Fix typos and grammar mistakes in Rust documentation comments ([ref]) (Copilot)
- de1de35 rust: Add comprehensive README.md documentation for all Rust crates ([ref]) (Copilot)



## [0.79.0] - 2025-07-30

### 🎨 Styling

- 977d3ba lexer: Reformat `Kind` matchers ([ref]) (overlookmotel)


## [0.78.0] - 2025-07-24

### 🚀 Features

- c135beb codegen: Keep function expression PIFEs ([ref]) (sapphi-red)


## [0.77.3] - 2025-07-20

### 🚀 Features

- 0920e98 codegen: Keep arrow function PIFEs ([ref]) (sapphi-red)



## [0.77.1] - 2025-07-16

### 🚀 Features

- 9b14fbc ast: Add `ThisExpression` to `TSTypeName` ([ref]) (Boshen)

### 🚜 Refactor

- 4d88252 parser: Remove unnecessary `unbox` ([ref]) (overlookmotel)
- 1058e8a parser: Shorten code ([ref]) (overlookmotel)


## [0.77.0] - 2025-07-12

### 🐛 Bug Fixes

- a46708f parser: Handle `%` token as a v8_intrinsic only if option is enabled ([ref]) (leaysgur)


## [0.76.0] - 2025-07-08

### ⚡ Performance

- 349d395 parser: Speed up simple lookaheads by introducing `Lexer::peek_token` ([ref]) (Ulrich Stark)
- 494c29d parser: Optimize around `parse_return_type` ([ref]) (Ulrich Stark)


## [0.75.1] - 2025-07-03

### 🚀 Features

- b446a66 parser: Report duplicate `private` / `protected` / `public` modifier ([ref]) (Boshen)

### 🐛 Bug Fixes

- 6c9c580 parser: Panic when parsing interface with missing implements ([ref]) (camc314)


## [0.75.0] - 2025-06-25

### 💥 BREAKING CHANGES

- 9a2548a napi/parser: [**BREAKING**] Add `range` option ([ref]) (Bacary Bruno Bodian)

### 🐛 Bug Fixes

- 066c4c4 parser: Do not produce AST for incorrect rest parameter position ([ref]) (Boshen)


## [0.74.0] - 2025-06-23

### 🚜 Refactor

- edb47e5 parser: Simplify `parse_import_or_export_specifier` ([ref]) (Ulrich Stark)
- 7d31600 parser: Avoid unnecessary referencing ([ref]) (Ulrich Stark)

### ⚡ Performance

- a8e4f01 parser: Avoid redundant Kind checks when parsing for loops ([ref]) (Ulrich Stark)


## [0.73.2] - 2025-06-18

### 🚀 Features

- 8c341a2 sema/check: Ts setters cannot have initializers ([ref]) (Don Isaac)


## [0.73.1] - 2025-06-17

### 🚀 Features

- e05d9bb parser: Introduce `ParserImpl::token_source` method ([ref]) (overlookmotel)
- 563684a parser: Emit diagnostic for modifiers on static block ([ref]) (Ulrich Stark)
- 8fb53b6 parser: Forbid `declare` on class getter and setter ([ref]) (Boshen)

### 🐛 Bug Fixes

- 854b0f1 parser: Allocate all strings in arena ([ref]) (overlookmotel)

### 🚜 Refactor

- b0a1561 parser: Move empty ts type parameter checks to parser ([ref]) (Don Isaac)
- cf35cfd parser: Shorten Span construction ([ref]) (Ulrich Stark)

### ⚡ Performance

- 2f25ca6 parser: Optimize code around parsing delimited list and object ([ref]) (Ulrich Stark)


## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- e0ae6b2 parser: Produce syntax error for decorator in class methods in js ([ref]) (Boshen)
- cdf7cdc parser: Produce syntax error for decorators in non-class methods ([ref]) (Boshen)
- 3b03fd3 parser: Produce correct syntax error for `interface I extends (typeof T)` ([ref]) (Boshen)
- ab3284a parser: Produce syntax error for `interface A implements B {}` ([ref]) (Boshen)
- 844a8a8 parser: Produce syntax error for `declare function foo() {}` ([ref]) (Boshen)
- 387c7f6 parser: Add better debug impl for `Token` ([ref]) (camc314)

### 🐛 Bug Fixes

- 4e40089 parser: Parse `TSTypePredicate` correctly ([ref]) (Boshen)
- eb55d83 parser: Parse `using()` correctly ([ref]) (Boshen)
- 7266200 parser: Parse `@x() @y() export default abstract class {}` ([ref]) (Boshen)
- 40ca1ef parser: Don't parse a single "webpack" word as a webpack magic comment ([ref]) (Boshen)
- e4804ba parser: Parse decorator on `abstract class` ([ref]) (Boshen)
- cb17dae parser: Report error on malformed template expressions ([ref]) (camc314)
- 069c2b4 parser: Correct `TemplateTail::to_str` from `$}` to `}` ([ref]) (camc314)
- 551cd2a parser: Fix parsing of `import source` and `import defer` ([ref]) (camchenry)

### 🚜 Refactor

- e519176 parser: Remove rewind in hot path for parsing `?.something` and `?.[` ([ref]) (camchenry)
- 4140bb8 parser: Remove rewind in hot path for parsing `for (let` ([ref]) (camchenry)
- 40b3a0e parser: Reduce rewind in checking if start of function type or constructor type ([ref]) (camchenry)
- 850543b parser: Remove lookahead in parsing intrinsic keyword ([ref]) (camchenry)
- b7b0dc3 parser: Improve `TSModuleDeclaration` parsing ([ref]) (Boshen)
- e9a8832 parser: Rewrite decorator parsing ([ref]) (Boshen)
- b2bd741 parser: Speed up and migrate ts errors for parsing ts tuple elements ([ref]) (Ulrich Stark)
- 4130b41 parser: Store export entries in arena ([ref]) (camchenry)

### ⚡ Performance

- b34c6f6 parser,semantic: Improve handling of diagnostics ([ref]) (Boshen)
- 78f1336 parser: Remove lookahead for checking for-let-of and for-async-of ([ref]) (camchenry)
- e389748 parser: Add early returns when eating modifiers before decorators ([ref]) (camchenry)
- f224585 parser: Improve perf of parse_template_lit ([ref]) (camc314)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Features

- d2da854 parser: Produce syntax error for `satisfies` and `as` in js files ([ref]) (Boshen)
- cd063d1 parser: Produce syntax error for decorators on overload ([ref]) (Boshen)
- 458c372 parser: Produce syntax error for decorators in incorrect places ([ref]) (Boshen)
- 7e88451 parser: Syntax errors for decorators appearing in conflicting places ([ref]) (Boshen)

### Bug Fixes

- 392752f parser: Handle `import {type as as}` correctly ([ref]) (camchenry)
- be3bd8c parser: Fix panic while parsing `async await => {}` in module ([ref]) (Boshen)
- e291191 parser: Fix panic when parsing `export import` ([ref]) (Boshen)
- f729734 parser: Fix decorator placed incorrectly in initializers ([ref]) (Boshen)

### Performance

- 7a5295d parser: Skip `try_parse` when current token is not an identifier ([ref]) (leaysgur)
- 25167f2 parser: Parse ts type signature without rewind ([ref]) (Boshen)
- 2e5a243 parser: Rewrite parse object literal element to avoid rewind ([ref]) (Boshen)
- b776847 parser: Parse `async function` without rewind ([ref]) (Boshen)
- dc110f5 parser: Parse binding list without token peek ([ref]) (Boshen)
- 2953a07 parser: Parse `<` without token peek ([ref]) (Boshen)
- 6203181 parser: Parse jsx open fragment without token peek ([ref]) (Boshen)
- 767e759 parser: Import `import` statement without token peak ([ref]) (Boshen)
- e41f85c parser: Optimize around `eat_decorators` ([ref]) (Ulrich Stark)
- d79cac1 parser: Parse `const` declaration without token peek ([ref]) (Boshen)
- b1d8d98 parser: Parse `let` declaration without token peek ([ref]) (Boshen)
- eaf19ed parser: Optimize around `parse_type_arguments_in_expression` ([ref]) (Ulrich Stark)

### Refactor

- bf974da parser: Remove lookahead for parsing import declarations and specifiers ([ref]) (camchenry)
- 333b801 parser: Reduce backtracking during postfix type parsing ([ref]) (therewillbecode)
- a3e1585 parser: Reduce backtracking for literal type node parsing ([ref]) (therewillbecode)
- ed57fa3 parser: Reduce backtracking for assertion signature parsing ([ref]) (therewillbecode)

## [0.72.2] - 2025-05-31

### Bug Fixes

- daaa8f5 parser: Correctly parse decorators of property declaration ([ref]) (magic-akari)

### Performance

- 24aba18 parser: Avoid checkpoint when parsing left curly in jsx ([ref]) (Ulrich Stark)
- 1bdeed2 parser: Remove lexer lookahead ([ref]) (Boshen)

### Refactor

- 996194a parser: Remove unnecessary Tristate and checks ([ref]) (Ulrich Stark)
- cd3ed4d parser: Replace `at` and `bump` combinations with `eat` ([ref]) (Ulrich Stark)
- 4c49274 parser: Rewrite import/export specifier parsing ([ref]) (camchenry)
- bfaa443 parser: Consolidate export type `lookahead()` calls ([ref]) (leaysgur)

## [0.72.1] - 2025-05-28

### Performance

- 14cb3c7 parser: Simplify getting span of identifiers and literals ([ref]) (overlookmotel)
- 2372f00 parser: `check_identifier` match on `Kind` not `&str` ([ref]) (overlookmotel)
- 552a977 parser: Avoid work in `parse_function_id` ([ref]) (overlookmotel)
- 6eda38a parser: Remove branch parsing class elements ([ref]) (overlookmotel)

### Refactor

- 069b843 parser: Avoid peek in parse_delimited_list ([ref]) (leaysgur)
- 99e6490 parser: Remove lexer lookahead in module parsing ([ref]) (camchenry)
- 08eb1eb parser: Align jsx parsing to tsc ([ref]) (leaysgur)
- 54dfbd3 parser: Remove Lexer lookahead from JS function parsing ([ref]) (therewillbecode)
- 44bb9fb parser: Remove lexer lookahead in JS let declaration parsing ([ref]) (therewillbecode)
- 2e43b6f parser: Remove Lexer peeking for js/expression ([ref]) (leaysgur)
- 7f2d660 parser: Remove lexer lookahead in object parsing ([ref]) (camchenry)
- 8a062b5 parser: Remove lexer lookahead in JS statement parsing ([ref]) (camchenry)

## [0.72.0] - 2025-05-24

### Features

- 03390ad allocator: `TakeIn` trait with `AllocatorAccessor` ([ref]) (Boshen)
- 2398906 parser: Check mixed coalesce and new exponential with `preserveParens:false` ([ref]) (Boshen)

### Bug Fixes

- aa510cf parser: Produce syntax error for `({}) = x` when `preserveParens:false` ([ref]) (Boshen)
- dcdcf12 parser: Parse `new (import("x"))` with `preserveParens: false` ([ref]) (Boshen)
- 8e8dea5 parser: Fix incorrect token start in `re_lex_right_angle` ([ref]) (Boshen)

### Performance

- 254048d lexer: Remove string allocation ([ref]) (overlookmotel)
- 14fcf89 parser: Remove redundant checks ([ref]) (Ulrich Stark)

### Refactor

- 02d3bb7 parser: Use `StringBuilder` instead of `String` ([ref]) (overlookmotel)
- b99749c parser: Remove lexer lookahead in parsing TS statements ([ref]) (camchenry)
- 4e12796 parser: Remove Lexer peeking for js/class ([ref]) (leaysgur)
- 6ddf7a8 parser: Remove token lookahead in type parsing ([ref]) (camchenry)
- 86e753d parser: Remove Lexer peeking for jsx ([ref]) (leaysgur)
- 07e6ae0 parser: Remove Lexer peeking for modifiers ([ref]) (leaysgur)
- 62f7184 parser: Replace peek in `parse_rest_binding` with checkpoint ([ref]) (camchenry)
- def05bc parser: Remove lookahead usage in parsing arrow function expressions ([ref]) (camchenry)
- a9dbf0a parser: Use checkpoints instead of `peek_at` in `is_un_parenthesized_async_arrow_function_worker` ([ref]) (camchenry)
- a4e2eb1 parser: Make lexer code slightly more readable ([ref]) (Ulrich Stark)

## [0.71.0] - 2025-05-20

- 1a4fec0 codegen: [**BREAKING**] A legal comment can also be a jsdoc comment ([ref]) (Boshen)

### Bug Fixes

- 83e4f9b parser: Fix reading `Token` flags on big-endian systems ([ref]) (overlookmotel)
- ef72143 parser: Parse index signature with multiple parameter ([ref]) (Boshen)

### Performance

- 6571b9b ast: Use bitflags for storing comment newline state ([ref]) (camchenry)
- b9e51e2 ast: Reduce size of `Comment` to 16 bytes ([ref]) (camchenry)
- 0f9b43e lexer: Tighten search loops ([ref]) (overlookmotel)
- 261e78b lexer: Use `offset_from` and `offset_from_unsigned` for pointer comparisons ([ref]) (overlookmotel)

### Refactor

- 58c7de6 ast: Rename `CommentNewlines` fields ([ref]) (overlookmotel)
- 7b9ab22 parser: Use bump instead of eat if ignoring return value ([ref]) (Ulrich Stark)
- bb8bde3 various: Update macros to use `expr` fragment specifier ([ref]) (overlookmotel)

## [0.70.0] - 2025-05-15

### Bug Fixes

- 635aa96 napi: Computed final source type from `lang` then `sourceType` ([ref]) (Boshen)
- 4c9a9b3 parser: Guard against re-lex tokens when fatal error ([ref]) (Boshen)
- 2b02d84 parser: Allow `for(using using` stmts ([ref]) (camc314)

### Performance

- 80c2a5b parser: Use 8 bits for each `Token` flag ([ref]) (overlookmotel)
- a711ff4 parser: Make `Kind::Eof` (default) 0 ([ref]) (overlookmotel)
- cfd1ed3 parser: Explore packed tokens ([ref]) (Tom Gasson)

### Refactor

- 47c624b lexer: Re-order `Token` methods ([ref]) (overlookmotel)
- c0b68eb lexer: Harden safety of transmute ([ref]) (overlookmotel)
- 54bfb4b lexer: Tidy tests for `Token` ([ref]) (overlookmotel)
- de3035a parser: `Token::set_has_separator` take `bool` ([ref]) (overlookmotel)
- 919cc59 parser: Make `ParserImpl::asi` implementation more compact ([ref]) (Boshen)
- 751876b parser: Rewrite parse class element ([ref]) (Boshen)
- b526da9 parser: Make `Token` fields private ([ref]) (Boshen)
- c993edd parser/lexer: Shorten code ([ref]) (overlookmotel)

### Styling

- c049765 lexer: Reformat comments ([ref]) (overlookmotel)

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

- 3cf867c napi/parser: Expose module record data for `export default interface` ([ref]) (Boshen)
- 539eb9d parser: `accessor` modifier cannot be used with `readonly` and `declare` modifier. ([ref]) (Boshen)

### Bug Fixes

- 2c09243 ast: Fix field order for `AccessorProperty` ([ref]) (overlookmotel)
- 2c05fa1 parser: Fix rhs precedence while parsing `PrivateInExpression` ([ref]) (Boshen)
- 087af52 parser: Set the correct context for class property definition ([ref]) (Boshen)

### Refactor

- d5cd29d parser: Refactor parse member expression ([ref]) (Boshen)

## [0.68.0] - 2025-05-03

- 28ceb90 ast: [**BREAKING**] Remove `TSMappedTypeModifierOperator::None` variant ([ref]) (overlookmotel)

### Bug Fixes

- 7234ba4 estree: Adjust span for `TSTypePredicate`.`typeAnnotation` ([ref]) (Yuji Sugiura)
- 2718f29 parser: Fix panic when the parser tries to re-lex `>>` ([ref]) (Boshen)
- d1d05d3 parser: Check comma in JSX expr lazily ([ref]) (Yuji Sugiura)
- f803807 parser: Fix crash when parsing `for(in` ([ref]) (Boshen)

### Performance

- 4861a62 parser: Faster parsing `TemplateElement`s ([ref]) (overlookmotel)

### Documentation

- 24ada6f lexer: Correct comment ([ref]) (overlookmotel)

### Refactor


## [0.67.0] - 2025-04-27

### Features

- e228840 parser: Fast forward lexer to EOF if errors are encountered ([ref]) (Boshen)

### Bug Fixes

- a9785e3 parser,linter: Consider typescript declarations for named exports ([ref]) (Ulrich Stark)

### Performance

- e6d5a44 lexer: Use `get_unchecked` for byte access in comment parsing ([ref]) (camc314)
- f89aec6 parser: Improve perf of checking for licence/legal comments ([ref]) (Cameron)
- 7059ffa parser: Mark error paths as cold ([ref]) (Don Isaac)
- 3fafc0d parser: Fast path for parsing ts declarations ([ref]) (Boshen)
- 4f56b2c parser: Remove `-> Result<T>` from all parsing methods ([ref]) (Boshen)

### Refactor

- 76ea6a9 parser: Remove return `Result` from `read_regex` ([ref]) (Boshen)

## [0.66.0] - 2025-04-23

### Features

- 7d5ad7d parser: Report error when `import type { type }` is used ([ref]) (camc314)
- 6e40fac parser: Report error when `export type { type }` is used ([ref]) (camc314)

## [0.65.0] - 2025-04-21

- 99d82db ast: [**BREAKING**] Move `type_parameters` field to before `extends` in `TSInterfaceDeclaration` ([ref]) (overlookmotel)

- 7212803 ast: [**BREAKING**] Change `TSInterfaceDeclaration::extends` from `Option<Vec>` to `Vec` ([ref]) (overlookmotel)

### Features

- 5ba02b0 parser: Set `pure` on typescript wrapped AST nodes ([ref]) (Boshen)
- 588da69 parser: A rest parameter cannot have an initializer ([ref]) (Boshen)
- c8336dd parser: Error for `const { ...a: b } = {}` ([ref]) (Boshen)

### Bug Fixes

- 4f1343b parser: Fix missing type export in module information ([ref]) (Ulrich Stark)
- 7664bd0 parser: Fix `using` asi ([ref]) (Boshen)
- b7e0536 parser: Correct AST for `a<b>?.()` ([ref]) (Boshen)

### Documentation

- ac23773 parser: Update parser example ([ref]) (overlookmotel)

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

- 9734152 ast: Handle `TSThisType` in `TSTypePredicate` ([ref]) (Yuji Sugiura)
- b54fb3e estree: Rename `TSInstantiationExpression`.`type_parameters` to `type_arguments` ([ref]) (Yuji Sugiura)
- 5850a0d parse: `type x = typeof import('')` -> ` TSTypeQuery(TSImportType)` ([ref]) (Boshen)
- 58ab8ff parser: Adjust class start position when decorators are involved ([ref]) (Boshen)
- 3d7bcac parser: Fix span position for `+ ++x` ([ref]) (Boshen)
- f9fd666 parser: Report errors for duplicate extends/implements clauses(TS1172/1173/1175) ([ref]) (Yuji Sugiura)
- 385d009 parser: Correctly handle `?` postfixed element type in `TupleType` ([ref]) (Yuji Sugiura)
- 41d8e9d parser: `ExportNamedDeclaration.exportKind` should be `type` for `declare` declaration ([ref]) (Yuji Sugiura)
- 4fe9151 parser: Handle `JSDocUnknownType` correctly ([ref]) (Yuji Sugiura)

### Performance

- 93b8e86 parser: Use `ArenaVec` to store decorators ([ref]) (Dunqing)
- 0a42695 parser: Pass span starts (u32) around instead of Span (2x u32) ([ref]) (Boshen)

### Refactor

- 6e6c777 ast: Add `TSEnumMemberName` variant to replace `computed` field ([ref]) (Yuji Sugiura)
- a6b2232 parser: Shorten code ([ref]) (overlookmotel)

## [0.63.0] - 2025-04-08

- a26fd34 ast: [**BREAKING**] Remove `JSXOpeningElement::self_closing` field ([ref]) (overlookmotel)

### Bug Fixes

- 27768a5 parser: Store lone surrogates in `TemplateElementValue` as escape sequence ([ref]) (overlookmotel)
- 38d2bea parser: Fix parsing lone surrogates in `StringLiteral`s ([ref]) (overlookmotel)

### Performance

- fa0e455 cfg, diagnostics, lexer, syntax, tasks: Remove `write!` macro where unnecessary ([ref]) (overlookmotel)

### Documentation

- d8bbe2a lexer: Fix doc comment ([ref]) (overlookmotel)

### Refactor

- ec10d94 parser: Use `AstBuilder::string_literal_with_lone_surrogates` ([ref]) (overlookmotel)
- bcdbd38 transformer, minifier: Replace `AstBuilder::move_xxxx` methods with `TakeIn` trait ([ref]) (Dunqing)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

## [0.62.0] - 2025-04-01

### Bug Fixes

- 418cfaf parser: Handle asi for `declare module "foo";` ([ref]) (Boshen)
- f0e1510 parser: Store lone surrogates as escape sequence ([ref]) (overlookmotel)

### Performance

- 59b855f lexer: Faster decoding unicode escape sequences ([ref]) (overlookmotel)

### Refactor

- 630e189 lexer: Shorten code for parsing hex digit ([ref]) (overlookmotel)
- a24cceb lexer: Remove unnecessary line ([ref]) (overlookmotel)
- c7079b5 lexer: Clarify and reformat comments ([ref]) (overlookmotel)
- 326b4df lexer: Simplify macros for string parsing + correct comment ([ref]) (overlookmotel)
- b93c394 parser: Rename var ([ref]) (overlookmotel)

## [0.61.2] - 2025-03-23

### Bug Fixes

- eaea5fd parser: Handle invalid surrogate pair as lossy ([ref]) (hi-ogawa)
- e696fda parser: Fix broken `regular_expression` feature ([ref]) (Boshen)

## [0.61.0] - 2025-03-20

- c631291 parser: [**BREAKING**] Parse `TSImportAttributes` as `ObjectExpression` ([ref]) (Boshen)

### Features

- 38ad787 data_structures: Add `assert_unchecked!` macro ([ref]) (overlookmotel)
- a9a47a6 parser: Add regex cargo feature to oxc_parser ([ref]) (Toshit)
- d4a83ba parser: Report duplicate modifier `Accessibility modifier already seen.` ([ref]) (Boshen)
- 59c8f71 parser,codegen: Handle lone surrogate in string literal ([ref]) (Boshen)

## [0.59.0] - 2025-03-18

- 3d17860 ast: [**BREAKING**] Reorder fields of `TemplateElement` ([ref]) (overlookmotel)

### Bug Fixes

- a113f7e parser: Error when `}` and `>` appear in `JSXText` ([ref]) (Boshen)
- 8abb4f6 parser: Correctly set `export_kind` for `ExportNamedDeclaration` ([ref]) (camc314)
- f707d1f parser: Set kind of var_declarator correctly for using decl ([ref]) (camc314)

### Performance

- 6fc26db lexer: Mark error case as cold branch when parsing `JSXText` ([ref]) (overlookmotel)

### Refactor

- 3945385 parser: Simplify parsing extends clause ([ref]) (Dunqing)

## [0.58.0] - 2025-03-13

- 842edd8 ast: [**BREAKING**] Add `raw` property to `JSXText` node ([ref]) (Yuji Sugiura)

### Features


### Performance

- a83cebd parser: Do not call `ParserImpl::end_span` twice for `StringLiteral`s ([ref]) (overlookmotel)

## [0.57.0] - 2025-03-11

- 510446a parser: [**BREAKING**] Align JSXNamespacedName with ESTree ([ref]) (Arnaud Barré)

### Features

- 638007b parser: Apply `preserveParens` to `TSParenthesizedType` ([ref]) (Boshen)

### Bug Fixes

- eae1a41 ast: Align `TSImportType` field names with ts-eslint ([ref]) (Boshen)
- cfdcfdb parser: Fix end span for optional binding pattern without type annotation ([ref]) (Boshen)
- 26da65d parser: Parse asi after class accessor property ([ref]) (Boshen)
- 87462fd parser: Fix end span for `using` declaration ([ref]) (Boshen)

## [0.56.4] - 2025-03-07

### Refactor

- 62bffed rust: Allow a few annoying clippy rules ([ref]) (Boshen)

## [0.56.3] - 2025-03-07

### Features

- 6b95d25 parser: Disallow `TSInstantiationExpression` in `SimpleAssignmentTarget` ([ref]) (Boshen)

## [0.55.0] - 2025-03-05

### Features

- 2326cef parser: Apply `pure` to argument of unary expression ([ref]) (Dunqing)

### Bug Fixes

- a88eb56 parser: Parsing errors occur when type parameters are followed by `as` or `satisfies` ([ref]) (Dunqing)
- 2c6e3f1 parser: Fix false positive parsing optional member expr ([ref]) (camc314)

## [0.54.0] - 2025-03-04

- 098f652 codegen: [**BREAKING**] Add `CommentAnnotation` to avoid parsing comments again ([ref]) (Boshen)

- a8d1d48 parser,codegen: [**BREAKING**] Parse and print`#__NO_SIDE_EFFECTS__` ([ref]) (Boshen)

- a5cde10 visit_ast: [**BREAKING**] Add `oxc_visit_ast` crate ([ref]) (Boshen)

### Features

- 7d7f16c parser: Apply pure to rhs of binary expression ([ref]) (Boshen)
- 2a08b14 parser: Support V8 intrinsics ([ref]) (injuly)
- 9b7017c parser,codegen: Pure annotations ([ref]) (Boshen)

### Bug Fixes

- 9c6ae9f parser: `@__NO_SIDE_EFFECTS` only affects const variable decl ([ref]) (Boshen)
- b7d5513 parser: Parse `@__NO_SIDE_EFFECTS__` between `export default` and `async function` ([ref]) (Boshen)
- 01de74c parser: Correctly fail parsing when parsing `foo.bar?.` ([ref]) (camc314)
- 58defe3 parser: Mark expression as pure in chain expression ([ref]) (sapphi-red)
- 2a03689 parser: Mark expressions on the left side of logical and conditional expressions as pure ([ref]) (sapphi-red)

### Performance


## [0.53.0] - 2025-02-26

### Performance

- 61939ca ast/estree: Faster UTF-8 to UTF-16 span conversion ([ref]) (overlookmotel)

### Refactor

- 7427900 ast: Re-order `ExportDefaultDeclaration` fields ([ref]) (overlookmotel)
- b09249c ast/estree: Rename serializers and serialization methods ([ref]) (overlookmotel)
- 4e9e8cf lexer: Reduce scope of `unsafe` blocks ([ref]) (overlookmotel)

## [0.52.0] - 2025-02-21

- 216b33f ast/estree: [**BREAKING**] Replace `serde` with custom `ESTree` serializer ([ref]) (overlookmotel)

### Features

- bde4126 parser: Parse `a ? b ? (c = 0) : d => 1 : (e = 2) : f => 3` ([ref]) (Boshen)

### Documentation

- 3414824 oxc: Enable `clippy::too_long_first_doc_paragraph` ([ref]) (Boshen)

### Refactor

- ef856f5 oxc: Apply `clippy::needless_pass_by_ref_mut` ([ref]) (Boshen)
- d615b34 parser: Add `ArrowFunctionHead` struct ([ref]) (Boshen)
- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)

## [0.51.0] - 2025-02-15

- 21a9476 ast: [**BREAKING**] Remove `TSLiteral::RegExpLiteral` ([ref]) (Dunqing)

### Features


### Bug Fixes

- bc64c9d lexer: Fix decoding lone `\r` in template literals ([ref]) (overlookmotel)
- b8278d8 parser: Parse `let _: null` as `TSNullKeyword` ([ref]) (Boshen)

## [0.50.0] - 2025-02-12

- d9189f1 ast: [**BREAKING**] Remove `PrivateInExpression::operator` field ([ref]) (overlookmotel)

### Bug Fixes

- 662ab90 parser: Correct AST for `#field in x << y` ([ref]) (Boshen)
- 567bc2c parser: Fix `SequenceExpression` span ([ref]) (hi-ogawa)

### Refactor


## [0.49.0] - 2025-02-10

- bbb075d ast: [**BREAKING**] Name `AstBuilder` enum builders after variant name not type name ([ref]) (overlookmotel)

### Refactor


### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

### Testing

- cebb350 minfier: Clean up some esbuild tests (Boshen)

## [0.48.1] - 2025-01-26

### Features

- b7f13e6 ast: Implement utf8 to utf16 span converter ([ref]) (Boshen)

## [0.48.0] - 2025-01-24

### Bug Fixes

- 178c232 parser: Parse `intrinsic` TS keyword ([ref]) (Kevin Deng 三咲智子)
- 48717ab parser: Parse `true` as `TSLiteralType` ([ref]) (Kevin Deng 三咲智子)

### Performance

- 3fa87ff lexer: Peak 2 bytes after `!` ([ref]) (Boshen)

### Documentation

- 3be0392 lexer: Fix doc comment ([ref]) (overlookmotel)

### Refactor

- 864b8ef parser: Shorten code ([ref]) (overlookmotel)
- b8d9a51 span: Deal only in owned `Atom`s ([ref]) (overlookmotel)
- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)

## [0.47.0] - 2025-01-18

### Features

- c479a58 napi/parser: Expose dynamic import expressions ([ref]) (Boshen)

### Refactor

- 2857ae1 parser: Refactor visitor in regexp example ([ref]) (overlookmotel)
- b5ed58e span: All methods take owned `Span` ([ref]) (overlookmotel)

## [0.45.0] - 2025-01-11

### Features

- 6c7acac allocator: Implement `IntoIterator` for `&mut Vec` ([ref]) (overlookmotel)
- 2da4365 parser: Missing initializer in destructuring declaration inside for loop head ([ref]) (Boshen)

### Bug Fixes

- e1f8ea4 lexer: `Source` is not `Clone` ([ref]) (overlookmotel)
- f88acb3 parser: Allow line breaks between `const` and `enum` ([ref]) (branchseer)

### Refactor

- 64bfdfe lexer: Tighten safety of lexer by always including lifetime on `SourcePosition` ([ref]) (overlookmotel)
- 0344e98 lexer: Make `handle_byte` a method of `Lexer` ([ref]) (overlookmotel)
- fabf116 lexer: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)
- 0462edb lexer: Rename function param ([ref]) (overlookmotel)

### Styling

- 4d2888d lexer: Reorder imports ([ref]) (overlookmotel)

### Testing

- 16dcdaf lexer: Assert size of `Token` in 32-bit WASM ([ref]) (overlookmotel)

## [0.44.0] - 2024-12-25

- ad2a620 ast: [**BREAKING**] Add missing `AssignmentTargetProperty::computed` ([ref]) (Boshen)

### Bug Fixes

- 55d6eb9 parser: Disallow type parameters on class constructors ([ref]) (injuly)
- be2c60d parser: Parse `import source from from 'mod'` ([ref]) (Boshen)

## [0.42.0] - 2024-12-18

### Features

- 81eedb1 parser: 'readonly' type modifier is only permitted on array and tuple literal types. ([ref]) (Boshen)

### Bug Fixes

- 111dc52 parser: Include export token in spans of TSNamespaceExportDeclaration ([ref]) (branchseer)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.41.0] - 2024-12-13

- fb325dc ast: [**BREAKING**] `span` field must be the first element ([ref]) (Boshen)

### Bug Fixes

- 7610dc1 parser: Parse `import source from 'mod'` ([ref]) (Boshen)

### Refactor


## [0.40.0] - 2024-12-10

- 72eab6c parser: [**BREAKING**] Stage 3 `import source` and `import defer` ([ref]) (Boshen)

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Features

- 00fea92 napi/parser: Expose span positions of `import.meta` ([ref]) (Boshen)
- b8dc333 syntax: Add `ExportEntry::is_type` ([ref]) (Boshen)

### Bug Fixes

- 8c0b0ee parser: Better diagnostic for invalid `for await` syntax ([ref]) (Boshen)

### Performance

- d503a84 parser: Reorder `parse_statement` match conditions ([ref]) (Boshen)
- e923e4e parser: Inline all token kind checks ([ref]) (Boshen)

### Refactor

- 36d1493 parser: Use `ModuleRecord::has_module_syntax` for setting sourceType ([ref]) (Boshen)

## [0.39.0] - 2024-12-04

- c2ced15 parser,linter: [**BREAKING**] Use a different `ModuleRecord` for linter ([ref]) (Boshen)

- 8a788b8 parser: [**BREAKING**] Build `ModuleRecord` directly in parser ([ref]) (Boshen)

- b0e1c03 ast: [**BREAKING**] Add `StringLiteral::raw` field ([ref]) (Boshen)

### Features

- 33e5a49 syntax: Add statement span to `ImportEntry` and `ExportEntry` ([ref]) (Boshen)

### Refactor

- b24beeb parser: Use `PropName` trait from `oxc_ecmascript` ([ref]) (Boshen)
- f0e7acc syntax: Change `ModuleRecord::not_esm` to `has_module_syntax` ([ref]) (Boshen)
- 18519de syntax: Remove `ModuleRecord::export_default` ([ref]) (Boshen)
- d476660 syntax: Remove `ModuleRecord::exported_bindings_duplicated` because it is a syntax error ([ref]) (Boshen)
- 17663f5 syntax: Remove `ModuleRecord::export_default_duplicated` because it is a syntax error ([ref]) (Boshen)

## [0.37.0] - 2024-11-21

- f059b0e ast: [**BREAKING**] Add missing `ChainExpression` from `TSNonNullExpression` ([ref]) (Boshen)

- 878189c parser,linter: [**BREAKING**] Add `ParserReturn::is_flow_language`; linter ignore flow error ([ref]) (Boshen)

- 44375a5 ast: [**BREAKING**] Rename `TSEnumMemberName` enum variants ([ref]) (overlookmotel)

### Features

- e6922df parser: Fix incorrect AST for `x?.f<T>()` ([ref]) (Boshen)

### Bug Fixes

- 666b6c1 parser: Add missing `ChainExpression` in optional `TSInstantiationExpression` ([ref]) (Boshen)

### Refactor


## [0.36.0] - 2024-11-09

- b11ed2c ast: [**BREAKING**] Remove useless `ObjectProperty::init` field ([ref]) (Boshen)

- 0e4adc1 ast: [**BREAKING**] Remove invalid expressions from `TSEnumMemberName` ([ref]) (Boshen)

- d1d1874 ast: [**BREAKING**] Change `comment.span` to real position that contain `//` and `/*` ([ref]) (Boshen)

### Features

- 9d6cc9d estree: ESTree compatibility for all literals ([ref]) (ottomated)

### Refactor


## [0.35.0] - 2024-11-04

### Bug Fixes

- caaf00e parser: Fix incorrect parsed `TSIndexSignature` ([ref]) (Boshen)

### Performance

- fa9a4ec parser: Check `.` before `[` in `parse_member_expression_rest` ([ref]) (Boshen)

### Refactor

- 953b051 parser: Remove `oxc_ecmascript` crate ([ref]) (Boshen)
- fdd480d parser: Do not use `AstBuilder::*_from_*` methods ([ref]) (overlookmotel)
- 9e85b10 parser: Add `ParserImpl::alloc` method ([ref]) (overlookmotel)
- 17a938e parser: Use function `parse_type_member_semicolon` ([ref]) (Boshen)
- aa1b29c parser: Remove `parse_ts_index_signature_member` function ([ref]) (Boshen)

## [0.34.0] - 2024-10-26

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

- a1ca964 ast, parser: [**BREAKING**] Remove `NumericLiteral::new` method ([ref]) (overlookmotel)

- aeaa27a ast, parser, transformer, traverse: [**BREAKING**] Remove `BindingIdentifier::new` methods ([ref]) (overlookmotel)

- ecc9151 ast, parser, transformer, traverse: [**BREAKING**] Remove `IdentifierReference::new` methods ([ref]) (overlookmotel)

- 8032813 regular_expression: [**BREAKING**] Migrate to new regexp parser API ([ref]) (leaysgur)

### Bug Fixes


### Refactor


## [0.32.0] - 2024-10-19

- 5200960 oxc: [**BREAKING**] Remove passing `Trivias` around ([ref]) (Boshen)

- 2808973 ast: [**BREAKING**] Add `Program::comments` ([ref]) (Boshen)

### Features

- 58467a5 parser: Better handling of invalid modifiers ([ref]) (DonIsaac)
- 8ea6b72 parser: Better errors for reserved words used as identifier names ([ref]) (DonIsaac)

### Bug Fixes

- 721cf0f parser: Should be treated comments where after `(` as leading comments of next token ([ref]) (Dunqing)
- b1bf12c parser: Do not parse `as` and `satisfies` expression in javascript ([ref]) (Boshen)

### Performance

- 4d8bc8c parser: Precompute `is_typescript` ([ref]) (Boshen)

### Refactor

- 073b02a ast: Type params field before params in TS function declaration types ([ref]) (overlookmotel)
- c45723b parser: Fix typo in var name ([ref]) (overlookmotel)

## [0.31.0] - 2024-10-08

- 01b878e parser: [**BREAKING**] Use `BindingIdentifier` for `namespace` declaration names ([ref]) (DonIsaac)

- 5a73a66 regular_expression: [**BREAKING**] Simplify public APIs ([ref]) (leaysgur)

- 32d972e parser: [**BREAKING**] Treat unambiguous files containing TS export assignments as modules ([ref]) (overlookmotel)

### Features

- 9e62396 syntax_operations: Add crate `oxc_ecmascript` ([ref]) (Boshen)

### Bug Fixes

- 6159560 parser: String `ImportSpecifier`s for type imports ([ref]) (DonIsaac)
- 1380d8b parser: Should regard comments where after `=` as leading comments of next token ([ref]) (Dunqing)

### Refactor

- 3b53dd4 parser: Provide better error messages for `const` modifiers on class elements ([ref]) (DonIsaac)

## [0.30.4] - 2024-09-28

### Bug Fixes

- fd6798f parser: Remove unintended `pub Kind` ([ref]) (Boshen)

## [0.30.2] - 2024-09-27

### Bug Fixes

- 0658576 paresr: Do not report missing initializer error in ambient context ([ref]) (Boshen)

## [0.30.0] - 2024-09-23

### Features

- e8bf30a ast: Add `Comment::real_span` ([ref]) (Boshen)
- bcdbba3 codegen: Print jsdoc comments that are attached to statements and class elements ([ref]) (Boshen)
- 8e7556f parser: Calculate leading and trailing position for comments ([ref]) (Boshen)

### Bug Fixes

- 42dcadf parser: Hashbang comment should not keep the end newline char ([ref]) (Boshen)

### Documentation

- 3120c6c parser: Add module and struct level documentation ([ref]) (DonIsaac)

### Refactor

- 6dd6f7c ast: Change `Comment` struct ([ref]) (Boshen)
- 31e9db4 parser: Shorten `UniquePromise` code ([ref]) (overlookmotel)
- 2322b8b parser: Remove dead code warning when running tests ([ref]) (overlookmotel)
- 4abfa76 parser: Add `--ast` and `--comments` to example (Boshen)
- a4b55bf parser: Use AstBuilder ([ref]) (Boshen)

## [0.29.0] - 2024-09-13

### Features

- 953fe17 ast: Provide `NONE` type for AST builder calls ([ref]) (overlookmotel)

### Performance

- d18c896 rust: Use `cow_utils` instead ([ref]) (dalaoshu)

## [0.28.0] - 2024-09-11

- ee4fb42 ast: [**BREAKING**] Reduce size of `WithClause` by `Box`ing it ([ref]) (Boshen)

- 4a8aec1 span: [**BREAKING**] Change `SourceType::js` to `SourceType::cjs` and `SourceType::mjs` ([ref]) (Boshen)

- 603817b oxc: [**BREAKING**] Add `SourceType::Unambiguous`; parse `.js` as unambiguous ([ref]) (Boshen)

### Features


### Performance


### Refactor

- 0ac420d linter: Use meaningful names for diagnostic parameters ([ref]) (Don Isaac)

## [0.27.0] - 2024-09-06

- cba93f5 ast: [**BREAKING**] Add `ThisExpression` variants to `JSXElementName` and `JSXMemberExpressionObject` ([ref]) (overlookmotel)

### Features

- 59abf27 ast, parser: Add `oxc_regular_expression` types to the parser and AST. ([ref]) (rzvxa)
- 10279f5 parser: Add syntax error for hyphen in `JSXMemberExpression` `<Foo.bar-baz />` ([ref]) (Boshen)

### Refactor

- d9d7e7c ast: Remove `IdentifierName` from `TSThisParameter` ([ref]) (overlookmotel)

## [0.26.0] - 2024-09-03

- 1aa49af ast: [**BREAKING**] Remove `JSXMemberExpressionObject::Identifier` variant ([ref]) (Dunqing)

- 32f7300 ast: [**BREAKING**] Add `JSXElementName::IdentifierReference` and `JSXMemberExpressionObject::IdentifierReference` ([ref]) (Dunqing)

- 234a24c ast: [**BREAKING**] Merge `UsingDeclaration` into `VariableDeclaration` ([ref]) (Kevin Deng 三咲智子)

### Features

- 5505749 ast: Add `accessibility` field to `AccessorProperty` ([ref]) (Dunqing)
- 49cd5db ast,parser: Add `definite` flag to `AccessorProperty` node ([ref]) (DonIsaac)
- c2fa725 ast,parser: Parse `TSTypeAnnotations` on `AccessorProperty` ([ref]) (DonIsaac)
- 7dfd51a parser: Report class properties that are both definite and optional ([ref]) (DonIsaac)
- a563968 parser: Report errors on optional accessor properties ([ref]) (DonIsaac)

### Bug Fixes

- d4c06ef parser: Revert "check for `@flow` with recoverable errors as well" ([ref]) (overlookmotel)
- e1d8b92 parser: Check for `@flow` with recoverable errors as well (Boshen)
- e6fd52e parser: Change unterminated regex error to be non-recoverable ([ref]) (Boshen)
- 1686920 parser: Span for invalid regex flags ([ref]) (leaysgur)

### Refactor

- d236554 parser: Move `JSXIdentifier` conversion code into parser ([ref]) (overlookmotel)
- bc59dd2 parser: Improve example for `byte_search!` macro usage ([ref]) (overlookmotel)
- a3ddfdd parser: Improve lexer pointer maths ([ref]) (overlookmotel)

### Testing

- 7009177 parser: Fix incorrect flow error test (Boshen)

## [0.25.0] - 2024-08-23

- b2ff2df parser: [**BREAKING**] Remove builder pattern from `Parser` struct ([ref]) (Boshen)

- f88970b ast: [**BREAKING**] Change order of fields in CallExpression ([ref]) (Burlin)

### Features

- 6800e69 oxc: Add `Compiler` and `CompilerInterface` ([ref]) (Boshen)
- afe728a parser: Parse regular expression with regex parser ([ref]) (Boshen)

### Bug Fixes

- efbdced parser: Only show flow error if it's a flow file ([ref]) (Boshen)

### Refactor

- ca70cc7 linter, mangler, parser, semantic, transformer, traverse, wasm: Rename various `flag` vars to `flags` ([ref]) (overlookmotel)

## [0.24.3] - 2024-08-18

### Bug Fixes

- 21f5762 codegen: Minify large numbers ([ref]) (Boshen)
- 1bdde2c parser: Detect a contributor in `/** a contributor */ comment ([ref]) (Boshen)

## [0.24.2] - 2024-08-12

### Documentation

- 559baa5 parser: Clean up doc regarding performance; remove conformance (Boshen)

## [0.24.0] - 2024-08-08

### Bug Fixes

- a40a217 parser: Parse `assert` keyword in `TSImportAttributes` ([ref]) (Boshen)

### Refactor

- d25dea7 parser: Use `ast_builder` in more places. ([ref]) (rzvxa)

## [0.23.1] - 2024-08-06

### Bug Fixes

- a40a217 parser: Parse `assert` keyword in `TSImportAttributes` ([ref]) (Boshen)

### Refactor

- d25dea7 parser: Use `ast_builder` in more places. ([ref]) (rzvxa)

## [0.23.0] - 2024-08-01

### Features

- 7446e98 codegen: Align more esbuild implementations ([ref]) (Boshen)
- 35654e6 codegen: Align operator precedence with esbuild ([ref]) (Boshen)

### Bug Fixes

- d5c4b19 parser: Fix enum member parsing ([ref]) (DonIsaac)

### Performance

- 55a8763 parser: Faster decoding unicode escapes in identifiers ([ref]) (overlookmotel)
- ae1d38f parser: Fast path for ASCII when checking char after numeric literal ([ref]) (overlookmotel)
- 56ae615 parser: Make not at EOF the hot path in `Source` methods ([ref]) (overlookmotel)
- 25679e6 parser: Optimize `Lexer::hex_digit` ([ref]) (overlookmotel)
- bb33bcc parser: Speed up lexing non-decimal numbers ([ref]) (overlookmotel)
- ab8509e parser: Use `-` not `saturating_sub` ([ref]) (overlookmotel)
- c9c38a1 parser: Support peeking over bytes ([ref]) (lucab)
- 0870ee1 parser: Get and check lookahead token ([ref]) (lucab)

### Refactor

- e68ed62 parser: Convert lexer byte handler for `|` to a single match ([ref]) (overlookmotel)
- bba824b parser: Convert `Lexer::read_minus` to a single match ([ref]) (overlookmotel)
- ef5418a parser: Convert `Lexer::read_left_angle` to a single match ([ref]) (overlookmotel)
- 9e5be78 parser: Add `Lexer::consume_2_chars` ([ref]) (overlookmotel)
- 649913e parser: Extract `u8` not `&u8` when iterating over bytes ([ref]) (overlookmotel)
- 59f00c0 parser: Rename function ([ref]) (overlookmotel)
- 8e3e910 parser: Rename vars ([ref]) (overlookmotel)
- 0c0601f parser: Rename function ([ref]) (overlookmotel)
- 0acc4a7 parser: Fetch 2 bytes in `?` byte handler ([ref]) (overlookmotel)
- 565eccf parser: Shorten lexer code ([ref]) (overlookmotel)
- 148bdb5 parser: Adjust function inlining ([ref]) (overlookmotel)

## [0.22.1] - 2024-07-27

### Performance

- 868fc87 parser: Optimize conditional advance on ASCII values ([ref]) (lucab)

## [0.22.0] - 2024-07-23

- f68b659 ast: [**BREAKING**] Reorder fields of `ArrowFunctionExpression` ([ref]) (Dunqing)

### Bug Fixes

- aece1df ast: Visit `Program`s `hashbang` field first ([ref]) (overlookmotel)

### Refactor

- a2eabe1 parser: Use error codes for ts diagnostics ([ref]) (DonIsaac)

## [0.21.0] - 2024-07-18

### Features

- 20cdb1f semantic: Align class scope with typescript ([ref]) (Dunqing)

### Bug Fixes

- 9a87e41 parser: Avoid crashing on invalid const modifier ([ref]) (lucab)
- 641a78b parser: Fix tests for number parsing ([ref]) (overlookmotel)

### Performance

- a8dc4f3 parser: Speed up parsing numbers with `_` separators ([ref]) (overlookmotel)
- b94540d parser: Speed up parsing octal literals ([ref]) (overlookmotel)
- a7b328c parser: Faster parsing decimal numbers ([ref]) (overlookmotel)

### Refactor

- 2c7bb9f ast: Pass final `ScopeFlags` into `visit_function` ([ref]) (overlookmotel)
- ace4f1f semantic: Update the order of `visit_function` and `Visit` fields in the builder to be consistent ([ref]) (Dunqing)

## [0.20.0] - 2024-07-11

- 5731e39 ast: [**BREAKING**] Store span details inside comment struct ([ref]) (Luca Bruno)

### Bug Fixes

- 48947a2 ast: Put `decorators` before everything else. ([ref]) (rzvxa)
- 4a656c3 lexer: Incorrect lexing of large hex/octal/binary literals ([ref]) (DonIsaac)
- 28eeee0 parser: Fix asi error diagnostic pointing at invalid text causing crash ([ref]) (Boshen)

### Refactor


## [0.19.0] - 2024-07-09

- b936162 ast/ast_builder: [**BREAKING**] Shorter allocator utility method names. ([ref]) (rzvxa)

### Refactor


## [0.18.0] - 2024-07-09

- d347aed ast: [**BREAKING**] Generate `ast_builder.rs`. ([ref]) (rzvxa)

### Features

- 3a0f2aa parser: Check for illegal modifiers in modules and namespaces ([ref]) (DonIsaac)

## [0.17.1] - 2024-07-06

### Performance

- 7fe2a2f parser: Do not copy comments ([ref]) (overlookmotel)

## [0.17.0] - 2024-07-05

- e32b4bc ast: [**BREAKING**] Store trivia comments in a sorted slice ([ref]) (Luca Bruno)

### Refactor

- 243c9f3 parser: Use function instead of trait to parse list with rest element ([ref]) (Boshen)
- 1dacb1f parser: Use function instead of trait to parse delimited lists ([ref]) (Boshen)

## [0.16.3] - 2024-07-02

### Refactor

- d0eac46 parser: Use function instead of trait to parse normal lists ([ref]) (Boshen)

## [0.16.2] - 2024-06-30

### Features

- dc6d45e ast,codegen: Add `TSParenthesizedType` and print type parentheses correctly ([ref]) (Boshen)
- 63f36da parser: Parse modifiers with `parse_modifiers` (take 2) ([ref]) (DonIsaac)

## [0.16.1] - 2024-06-29

### Features

- 7b38bde parser: Parse modifiers with `parse_modifiers` ([ref]) (DonIsaac)

### Refactor

- 2705df9 linter: Improve diagnostic labeling ([ref]) (DonIsaac)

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

- 5847e16 ast,parser: Add `intrinsic` keyword ([ref]) (Boshen)
- dd540c8 minifier: Add skeleton for ReplaceGlobalDefines ast pass ([ref]) (Boshen)

### Bug Fixes

- 275349a parser: Parse function type parameter name `accessor` ([ref]) (Boshen)
- ef82c78 parser: Trailing comma is not allowed in ParenthesizedExpression ([ref]) (Dunqing)
- 13754cb parser: Change diagnostic to "modifier cannot be used here" ([ref]) (Boshen)

### Performance

- 4bf405d parser: Add a few more inline hints to cursor functions ([ref]) (Boshen)- 4f7ff7e Do not pass `&Atom` to functions ([ref]) (overlookmotel)

### Refactor

- 363d3d5 ast: Add span field to the `BindingPattern` type. ([ref]) (rzvxa)
- a471e62 parser: Clean up `try_parse` ([ref]) (Boshen)
- 3db2553 parser: Improve parsing of TypeScript type arguments ([ref]) (Boshen)
- 4cf3c76 parser: Improve parsing of TypeScript types ([ref]) (Boshen)
- 187f078 parser: Improve parsing of `parse_function_or_constructor_type` ([ref]) (Boshen)
- 97d59fc parser: Move code around for parsing `Modifiers` ([ref]) (Boshen)- d6437fe Clean up some usages of `with_labels` ([ref]) (Boshen)

## [0.15.0] - 2024-06-18

### Features

- d65c652 parser: Display jsx mismatch error, e.g. `<Foo></Bar>` ([ref]) (Boshen)

### Bug Fixes

- da1e2d0 codegen: Improve typescript codegen ([ref]) (Boshen)

## [0.13.2] - 2024-06-03

### Bug Fixes

- 350cd91 parser: Should parser error when function declaration has no name ([ref]) (Dunqing)
- cf41513 parser: Parse const extends in arrow functions correctly ([ref]) (Dunqing)
- 6078a6d parser: Fix lexer error while parsing parenthesized arrow expressions ([ref]) (Boshen)

## [0.13.1] - 2024-05-22

### Performance

- 27030b9 lexer: Use bitshifting when parsing known integers ([ref]) (Don Isaac)
- 508dae6 lexer: Dedupe numeric separator check ([ref]) (Don Isaac)
- fdb31c3 parser: More efficient number parsing ([ref]) (overlookmotel)
- 46cb5f9 parser: Use `FxHashSet` for `not_parenthesized_arrow` ([ref]) (Boshen)

### Refactor

- 6b3d019 paresr: Move some structs to js module ([ref]) (Boshen)
- 89a1f97 parser: Improve expression parsing ([ref]) (Boshen)
- e818fba parser: Improve `parse_simple_arrow_function_expression` ([ref]) (Boshen)
- 1e802c7 parser: Clean up `ParserState` ([ref]) (Boshen)
- 0742081 parser: Improve is_parenthesized_arrow_function_expression ([ref]) (Boshen)
- 9ced605 parser: Start porting arrow function parsing from tsc ([ref]) (Boshen)

## [0.13.0] - 2024-05-14

### Features

- eefb66f ast: Add type to AccessorProperty to support TSAbractAccessorProperty ([ref]) (Dunqing)

### Bug Fixes

- c4ccf9f parser: Parse `DecoratorCallExpression` when `Arguments` contains `MemberExpression` ([ref]) (Boshen)
- 0ba7778 parser: Correctly parse cls.fn<C> = x ([ref]) (Dunqing)

### Performance

- 7338364 lexer: Improve comment building performance by using a vec instead of btreemap ([ref]) (Boshen)

### Refactor

- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)
- 0185eb2 ast: Remove duplicate `TSNamedTupleMember` representation ([ref]) (overlookmotel)
- 942b2ba ast: Add array element `Elision` type ([ref]) (overlookmotel)
- 312f74b diagnostics: S/OxcDiagnostic::new/OxcDiagnostic::error (Boshen)
- b27a905 parser: Simplify `Context` passing ([ref]) (Boshen)
- 2064ae9 parser,diagnostic: One diagnostic struct to eliminate monomorphization of generic types ([ref]) (Boshen)
- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)- 1b4ebb3 Run fmt (Boshen)

## [0.12.5] - 2024-04-22

### Features

- 92d709b ast: Add `CatchParameter` node ([ref]) (Boshen)

### Bug Fixes

- d44301c parser: Fix comment typos ([ref]) (overlookmotel)

### Performance

- 6c82961 ast: Box typescript enum variants. ([ref]) (Ali Rezvani)
- 48e2088 ast: Box enum variants ([ref]) (overlookmotel)
- 383b449 ast: Box `ImportDeclarationSpecifier` enum variants ([ref]) (overlookmotel)
- 2804e7d ast: Reduce indirection in AST types ([ref]) (overlookmotel)

## [0.12.3] - 2024-04-11

### Refactor

- 5974819 ast: Clean up the ts type visit methods (Boshen)

## [0.11.0] - 2024-03-30

### Bug Fixes

- b76b02d parser: Add support for empty module declaration ([ref]) (Ali Rezvani)
- 798a1fd parser: Fix failed to parse `JSXChild` after `JSXEmptyExpression` ([ref]) (Boshen)

### Performance

- e793063 parser: Faster lexing JSX identifiers ([ref]) (overlookmotel)

### Refactor

- fc38783 ast: Add walk_mut functions ([ref]) (Ali Rezvani)
- 198eea0 ast: Add walk functions to Visit trait. ([ref]) (Ali Rezvani)

## [0.10.0] - 2024-03-14

- c3477de ast: [**BREAKING**] Rename BigintLiteral to BigIntLiteral ([ref]) (Arnaud Barré)

- 7768123 parser: [**BREAKING**] Drop TSImportEqualsDeclaration.is_export ([ref]) (Arnaud Barré)

### Features
- 697b6b7 Merge features `serde` and `wasm` to `serialize` ([ref]) (Boshen)- 265b2fb Miette v7 ([ref]) (Boshen)

### Bug Fixes

- 6c6adb4 ast: Parse rest parameter with the correct optional and type annotation syntax ([ref]) (Boshen)
- 2a235d3 ast: Parse `with_clause` in re-export declaration ([ref]) (magic-akari)
- 86ee074 parser: Remove all duplicated comments in trivia builder ([ref]) (Boshen)
- cda9c93 parser: Improve lexing of jsx identifier to fix duplicated comments after jsx name ([ref]) (Boshen)
- b378e7e parser: Fix span for JSXEmptyExpression with comment ([ref]) (Arnaud Barré)
- 8226031 parser: Fix span start for return type in function type ([ref]) (Arnaud Barré)
- b453a07 parser: Parse named rest element in type tuple ([ref]) (Arnaud Barré)

### Refactor

- 0f86333 ast: Refactor `Trivias` API - have less noise around it ([ref]) (Boshen)
- 240ff19 parser: Improve parsing of `BindingPattern` in TypeScript ([ref]) (Boshen)- 0646bf3 Rename `CompactString` to `CompactStr` ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

- f66059e ast: [**BREAKING**] Align TSImportType with ESTree ([ref]) (Arnaud Barré)

### Features

- 20c7bf7 ast: Add `AssignmentTargetRest` ([ref]) (Boshen)
- 3efbbb2 ast: Add "abstract" type to `MethodDefinition` and `PropertyDefinition` ([ref]) (Boshen)
- 9479865 napi/parser: Expose `preserveParans` option ([ref]) (Boshen)
- e2d2ce3 parser: Parse decorators properly ([ref]) (Boshen)

### Bug Fixes

- 637cd1d ast: Support TSIndexSignature.readonly ([ref]) (Arnaud Barré)
- 258b9b1 ast: Support FormalParameter.override ([ref]) (Arnaud Barré)
- 78f30bc ast: Change TSMappedType.type_annotation from TSTypeAnnotation to TSType ([ref]) (Arnaud Barré)
- 97aa9cf parser: Fix span end for TSEmptyBodyFunctionExpression ([ref]) (Arnaud Barré)
- 9cc960e parser: Fix duplicated comments during parser rewind ([ref]) (Boshen)
- 24d46bc parser: Fix span start for TSModuleDeclaration ([ref]) (Arnaud Barré)
- ac520d0 parser: Fix span start for TSExportAssignment ([ref]) (Arnaud Barré)
- d9cc429 parser: Parse empty method declaration as TSEmptyBodyFunctionExpression ([ref]) (Arnaud Barré)
- 32028eb parser: TSConditionalType span start ([ref]) (Arnaud Barré)
- 6700810 parser: Set span end for TSEnumDeclaration ([ref]) (Arnaud Barré)
- 8a81851 parser: Don't parse null as a literal type ([ref]) (Arnaud Barré)

### Performance

- bf42158 parser: Inline `end_span` and `parse_identifier_kind` which are on the hot path ([ref]) (Boshen)
- 78f8c2c parser: Lex JSXText with memchr ([ref]) (overlookmotel)
- 5a13714 parser: Faster lexing template strings ([ref]) (overlookmotel)
- 24ded3c parser: Lex JSX strings with `memchr` ([ref]) (overlookmotel)

### Refactor

- dd31c64 parser: `byte_search` macro evaluate to matched byte ([ref]) (overlookmotel)
- c579620 parser: Small efficiencies in `byte_search` macro usage ([ref]) (overlookmotel)
- 18cff6a parser: Remove start params for `byte_search` macro arms ([ref]) (overlookmotel)
- 34ecdd5 parser: Simplify `byte_search` macro ([ref]) (overlookmotel)
- ddccaa1 parser: Remove unsafe code in lexer ([ref]) (overlookmotel)
- 9d7ea6b parser: Single function for all string slicing ([ref]) (overlookmotel)
- 0ddfc85 parser: Remove unsafe code ([ref]) (overlookmotel)

## [0.8.0] - 2024-02-26

### Features

- 6b3b260 Codegen: Improve codegen ([ref]) (Andrew McClenaghan)
- 70295a5 ast: Update arrow_expression to arrow_function_expression ([ref]) (Dunqing)
- 7a796c4 ast: Add `TSModuleDeclaration.kind` ([ref]) (Boshen)
- 60db720 parser: Parse import attributes in TSImportType ([ref]) (Dunqing)
- ef336cb parser: Recover from `async x [newline] => x` ([ref]) (Boshen)
- 197fa16 semantic: Add check for duplicate class elements in checker ([ref]) (Dunqing)

### Bug Fixes

- 5212f7b parser: Fix missing end span from `TSTypeAliasDeclaration` ([ref]) (Boshen)
- 73e116e parser: Incorrect parsing of class accessor property name ([ref]) (Dunqing)

### Performance

- 996a9d2 parser: `byte_search` macro always unroll main loop ([ref]) (overlookmotel)
- 383f5b3 parser: Consume multi-line comments faster ([ref]) (overlookmotel)
- c4fa738 parser: Consume single-line comments faster ([ref]) (overlookmotel)
- 0be8397 parser: Optimize lexing strings ([ref]) (overlookmotel)

### Refactor

- 9087f71 ast: S/TSThisKeyword/TSThisType to align with estree (Boshen)
- d08abc6 ast: S/NumberLiteral/NumericLiteral to align with estree (Boshen)
- 3cbe786 ast: Update TSImportType parameter to argument ([ref]) (Dunqing)
- a78303d parser: `continue_if` in `byte_search` macro not unsafe ([ref]) (overlookmotel)
- a5a3c69 parser: Correct comment ([ref]) (overlookmotel)
- cc2ddbe parser: Catch all illegal UTF-8 bytes ([ref]) (overlookmotel)
- b29719d parser: Add methods to `Source` + `SourcePosition` ([ref]) (overlookmotel)
- 79ae9a9 parser: Extend `byte_search` macro ([ref]) (overlookmotel)- a2c173d Remove `panic!` from examples ([ref]) (Boshen)

## [0.7.0] - 2024-02-09

### Features

- a3570d4 semantic: Report parameter related errors for setter/getter ([ref]) (Dunqing)

### Bug Fixes

- 2f6cf73 parser: Remove erroneous debug assertion ([ref]) (overlookmotel)

### Performance

- c0d1d6b parser: Lex strings as bytes ([ref]) (overlookmotel)
- 8376f15 parser: Eat whitespace after line break ([ref]) (overlookmotel)
- d3a59f2 parser: Lex identifiers as bytes not chars ([ref]) (overlookmotel)

### Refactor

- 1822cfe ast: Fix BigInt memory leak by removing it ([ref]) (Boshen)
- 6910e4f parser: Macro for ASCII identifier byte handlers ([ref]) (overlookmotel)
- 6f597b1 parser: All pointer manipulation through `SourcePosition` ([ref]) (overlookmotel)
- 185b3db parser: Fix outdated comment ([ref]) (overlookmotel)
- f347016 parser: Make `Source::set_position` safe ([ref]) (overlookmotel)
- 0bdecb5 parser: Wrapper type for parser ([ref]) (overlookmotel)
- cdef41d parser: Lexer replace `Chars` with `Source` ([ref]) (overlookmotel)
- 9811c3a parser: Name byte handler functions ([ref]) (overlookmotel)

## [0.6.0] - 2024-02-03

### Features

- 2578bb3 ast: Remove generator property from ArrowFunction ([ref]) (Dunqing)
- 165f948 ast: Remove expression property from Function ([ref]) (Dunqing)
- 36c718e tasks: Benchmarks for lexer ([ref]) (overlookmotel)

### Bug Fixes

- ea8cc98 ast: AcessorProperty is missing decorators ([ref]) (Dunqing)
- 2beacd3 lexer: Correct the span for irregular whitespaces ([ref]) (Boshen)
- e123be0 parser: Correct MAX_LEN for 32-bit systems ([ref]) (overlookmotel)
- 2f5afff parser: Fix crash on TSTemplateLiteralType in function return position ([ref]) (Boshen)
- 712e99c parser: Restore regex flag parsing ([ref]) (overlookmotel)

### Performance

- 81e33a3 parser: Faster offset calculation ([ref]) (overlookmotel)
- 20679d1 parser: Pad `Token` to 16 bytes ([ref]) (overlookmotel)
- 66a7a68 parser: Lexer byte handlers consume ASCII chars faster ([ref]) (overlookmotel)
- 60a927d parser: Lexer match byte not char ([ref]) (overlookmotel)
- 1886a5b parser: Reduce `Token` size from 16 to 12 bytes ([ref]) (Boshen)

### Refactor

- 766ca63 ast: Rename RestElement to BindingRestElement ([ref]) (Dunqing)
- 622a2c3 lexer: Don't use `lexer.current.chars` directly ([ref]) (overlookmotel)
- d0d7082 parser: Consume chars when parsing surrogate pair escape ([ref]) (overlookmotel)
- 5279e89 parser: Byte handler for illegal bytes ([ref]) (overlookmotel)
- 3d79d77 parser: Split lexer into multiple files ([ref]) (overlookmotel)
- 51ac392 parser: Mark `ByteHandler`s unsafe ([ref]) (overlookmotel)
- 872d751 parser: Re-order match branches ([ref]) (overlookmotel)
- 71898ff parser: Move source length check into lexer ([ref]) (overlookmotel)
- bc7ea0b parser: Make `is_identifier` methods consistent (overlookmotel)
- 3f2b48f parser: Remove useless string builder from jsx text lexer ([ref]) (Boshen)
- 0e32618 parser: Combine token kinds for skipped tokens ([ref]) (overlookmotel)
- 8d5f5b8 parser: Macro for ASCII byte handlers ([ref]) (overlookmotel)
- 408acb9 parser: Lexer handle unicode without branch ([ref]) (overlookmotel)
- b4d76f0 parser: Remove noop code ([ref]) (overlookmotel)
- 6996948 parser: Remove extraneous code from regex parsing ([ref]) (overlookmotel)

## [0.5.0] - 2024-01-12

### Features

- c1cfd17 linter: No-irregular-whitespace rule ([ref]) (Deivid Almeida)

### Bug Fixes

- b50c5ec parser: Unexpected ts type annotation in get/set ([ref]) (Dunqing)
- eb2966c parser: Fix incorrectly identified directives ([ref]) (overlookmotel)
- c3090c2 parser: Terminate parsing if an EmptyParenthesizedExpression error occurs ([ref]) (Dunqing)
- 62bc8c5 parser: Error on source larger than 4 GiB ([ref]) (overlookmotel)
- 2b4d1bf parser: Await in jsx expression (Boshen)
- 19e77b0 parser: False postive for "Missing initializer in const declaration" in declare + namespace ([ref]) (Boshen)

### Refactor

- a2858ed ast: Introduce `ThisParameter` ([ref]) (magic-akari)
- aa91fde parser: Only allocate for escaped template strings ([ref]) (Boshen)
- 38f86b0 parser: Remove string builder from number parsing ([ref]) (Boshen)
- c731685 parser: Reduce work parsing regexps ([ref]) (overlookmotel)
- 4706765 parser: Reduce `Token` size from 32 to 16 bytes ([ref]) (Boshen)
- 6e0bd52 parser: Remove TokenValue::Number from Token ([ref]) (Boshen)
- 08438e0 parser: Remove TokenValue::RegExp from `Token` ([ref]) (Boshen)
- 7eb2573 parser: Parse BigInt lazily ([ref]) (Boshen)
- 5b2696b parser: Report `this` parameter error ([ref]) (magic-akari)

## [0.4.0] - 2023-12-08

### Features

- 9ff0ffc ast: Implement new proposal-import-attributes ([ref]) (magic-akari)
- 07b0109 parser: Add `preserve_parens` option (default: true) ([ref]) (Boshen)
- 1554f7c parsr: Parse `let.a = 1` with error recovery ([ref]) (Boshen)
- 567c6ed prettier: Print directives ([ref]) (Boshen)
- 0218ae8 prettier: Print leading comments with newlines ([ref]) (Boshen)

### Bug Fixes

- a7e0706 parser: Correct `import_kind` of `TSImportEqualsDeclaration` ([ref]) (magic-akari)
- 4453529 parser: Fix type import ([ref]) (magic-akari)
- 9c0aafc parser: Disallow ReservedWord in NamedExports ([ref]) (magic-akari)
- 8afb81a parser: ASI of async class member ([ref]) (magic-akari)

### Refactor

- 9842be4 parser: Remove duplicated code (Boshen)
- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- 854b55a codegen: Json strings proposal ([ref]) (Boshen)
- 55b2f03 minifier: Partially re-enable minifier ([ref]) (Boshen)
- 5b1e1e5 parser: TypeScript 5.2 ([ref]) (Cameron)
- af1a76b transformer: Implement some of needs_explicit_esm for typescript ([ref]) (Boshen)

### Bug Fixes

- 6295f9c ast: Jsx attribute value and text child should be jsx string ([ref]) (Boshen)
- a455c81 linter: Revert changes to JSX attribute strings ([ref]) (Boshen)- 266253c Ts parsing error ([ref]) (IWANABETHATGUY)

### Refactor

- 4787220 ast: Clean up some methods (Boshen)
- 70189f9 ast: Change the arguments order for some `new` functions (Boshen)
- db5417f clippy: Allow clippy::too_many_lines (Boshen)

## [0.2.0] - 2023-09-14

### Features

- e7c2313 ast: Add `SymbolId` and `ReferenceId` ([ref]) (Yunfei He)

### Bug Fixes

- 7c8e6ab parser: Parse [+In] in object binding initializer ([ref]) (Boshen)
- 2f48bdf parser,semantic: Make semantic own `Trivias` ([ref]) (Boshen)

### Performance

- f447cf3 lexer: Only check the first lower case for `match_keyword` ([ref]) (Boshen)
- 7962e81 lexer: Remove an extra branch from `identifier_name_handler` ([ref]) (Boshen)
- d25355c lexer: Reduce an extra branch from peek ([ref]) (Boshen)
- a272c1f lexer: Reduce checks on ident -> keyword ([ref]) (Boshen)
- c8a215e lexer: Jump table ([ref]) (Boshen)
- babbc47 parser: Lazily build trivia map instead of build in-place ([ref]) (Boshen)
- 1793397 parser: Remove an extra branch from `parse_member_expression_rhs` hot path ([ref]) (Boshen)

### Refactor

- 3516759 ast: Use `atom` for `Directive` and `Hashbang` ([ref]) (Yunfei He)
- 56aaf31 benchmark: Use codspeed for all benchmarks ([ref]) (Boshen)- a2dbfee Clean up fuzzer, move it to repo root ([ref]) (Boshen)- 12798e0 Improve code coverage a little bit (Boshen)

