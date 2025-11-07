# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).






## [0.91.0] - 2025-09-22

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)







## [0.86.0] - 2025-08-31

### 🚀 Features

- f97283b ecmascript: Support more cases for IsLiteralValue with `include_functions` ([ref]) (sapphi-red)



## [0.84.0] - 2025-08-30

### 🚀 Features

- 95d4311 ecmascript: Check side effects inside static blocks ([ref]) (sapphi-red)
- c557854 ecmascript: Support MayHaveSideEffects for Statements ([ref]) (sapphi-red)


## [0.83.0] - 2025-08-29

### 💥 BREAKING CHANGES

- e459866 ecmascript: [**BREAKING**] Remove `PropertyReadSideEffects::OnlyMemberPropertyAccess` ([ref]) (sapphi-red)

### 🚀 Features

- ac2067b ecmascript: Examine and improve `is_literal_value` ([ref]) (sapphi-red)
- 8e34656 ecmascript: Implement MayHaveSideEffects for AssignmentTarget ([ref]) (sapphi-red)
- a1b6ad4 minifier: Implement known methods `Math.clz32` and `Math.imul` ([ref]) (Ethan Wu)

### 🐛 Bug Fixes

- 5d898e8 ecmascript: Treat shadowed global calls correctly ([ref]) (sapphi-red)

### 🚜 Refactor

- 66a5673 ecmascript: Add `ToUint32` trait ([ref]) (sapphi-red)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- d27a04b ecmascript: Skip array length evaluation if there are any spread elements ([ref]) (Monad)


## [0.82.2] - 2025-08-17

### 🚀 Features

- fbe6663 minifier: Mark more known global methods as side-effect free ([ref]) (Boshen)
- 36386e4 ecmascript: Treat `[...arguments]` as side effect free ([ref]) (sapphi-red)
- fe4589b minifier: Mark more global constructors as side-effect free ([ref]) (Boshen)

### 🚜 Refactor

- e190ee5 minifier: Clean up `remove_unused_expression` ([ref]) (Boshen)


## [0.82.1] - 2025-08-13

### 📚 Documentation

- 9c05e2f ecmascript: Correct docs for `GlobalContext::is_global_reference` ([ref]) (overlookmotel)


## [0.82.0] - 2025-08-12

### 🚀 Features

- 54d1750 ecmascript: Handle `typeof` guarded global access as side effect free ([ref]) (Copilot)
- 33c0e9f ecmascript: Add global `isNaN`, `isFinite`, `parseFloat`, `parseInt` functions support to constant evaluation ([ref]) (Copilot)
- 208e6f7 ecmascript: Add URI encoding/decoding support to constant evaluation ([ref]) (Copilot)
- 53f7a9f minifier: `new Date()` has `ValueType::Object` ([ref]) (Boshen)
- 784796d minifier: Fold `(!0).toString()` to `true` ([ref]) (Boshen)
- bc1d716 ecmascript: Add ARM64 FJCVTZS instruction optimization for ToInt32 with function-specific target features and runtime detection ([ref]) (copilot-swe-agent)

### 🐛 Bug Fixes

- c72f49e ecmascript: Fix merge error (Boshen)

### 🚜 Refactor

- 8a5c9b9 minifier,ecmascript: Clean up `is_global_reference` ([ref]) (Boshen)
- 0c5bffc ecmascript: Change `IsGlobalReference` to `GlobalContext` ([ref]) (Boshen)
- c072e01 all: Add missing lifetimes in function return types ([ref]) (overlookmotel)

### 📚 Documentation

- 3ce27e9 ecmascript, minifier: Revert changes to changelogs ([ref]) (overlookmotel)


## [0.81.0] - 2025-08-06

### 🚜 Refactor

- f3f6012 ecmascript: Avoid redundant checks by splitting up match arms ([ref]) (Ulrich Stark)


## [0.80.0] - 2025-08-03

### 🚜 Refactor

- 5f50bc3 minifier: Move string method constant evaluation from minifier to ecmascript crate ([ref]) (Copilot)

### 📚 Documentation

- 45e2fe8 rust: Fix typos and grammar mistakes in Rust documentation comments ([ref]) (Copilot)


## [0.79.1] - 2025-07-31

### 🚀 Features

- 763a618 minifier: Inline small constant values ([ref]) (Boshen)


## [0.79.0] - 2025-07-30

### 🚀 Features

- b877039 minifier: Inline `const` variables that are only used once ([ref]) (Boshen)

### 🐛 Bug Fixes

- fe9c8e1 minifier: Do not remove non-plain empty functions ([ref]) (Boshen)





## [0.77.1] - 2025-07-16

### 🚜 Refactor

- c68b607 ast: Rename `TemplateLiteral::quasi` to `TemplateLiteral::single_quasi` ([ref]) (Dunqing)
- 32c32af ast: Check whether there is a single `quasi` in `TemplateLiteral::quasi` ([ref]) (Dunqing)


## [0.77.0] - 2025-07-12

### 🚜 Refactor

- d5c94a8 ecmascript: Move `is_less_than` to its own file ([ref]) (Boshen)





## [0.74.0] - 2025-06-23

### 💥 BREAKING CHANGES

- 7a05e71 minifier: [**BREAKING**] Add `Treeshake` options ([ref]) (Boshen)

### 🚀 Features

- d462ead minifier: Remove dead code that evaluates to a constant value ([ref]) (Boshen)

### 🚜 Refactor

- 5a46641 ecmascript: Move `get_constant_value_for_reference_id` to `IsGlobalReference` trait ([ref]) (Boshen)




## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- 40ac186 minifier: Annotate more pure constructors ([ref]) (Boshen)

### ⚡ Performance

- 365d8e5 ecmascript: Faster parsing integers ([ref]) (overlookmotel)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.69.0] - 2025-05-09

### Refactor

- 7c6ac7c ecmascript: Remove outdated todo comment ([ref]) (Ulrich Stark)

## [0.62.0] - 2025-04-01

- 4077868 ecmascript: [**BREAKING**] Introduce MayHaveSideEffectsContext ([ref]) (sapphi-red)

### Features

- 11ddda6 ecmascript: Add `unknown_global_side_effects` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)
- ef3451c ecmascript: Add `property_read_side_effects` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)
- ac2ecbb ecmascript: Add `is_pure_call` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)
- e004a3f ecmascript: Add `respect_annotations` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)

### Refactor


## [0.57.0] - 2025-03-11

### Features

- b6deff8 ecmascript: Support integer index access for array and string in `may_have_side_effects` ([ref]) (sapphi-red)

### Bug Fixes

- 96eef8b ecmascript: `(foo() + "").length` may have a side effect ([ref]) (sapphi-red)

## [0.56.4] - 2025-03-07

### Refactor

- 62bffed rust: Allow a few annoying clippy rules ([ref]) (Boshen)

## [0.54.0] - 2025-03-04

### Features

- 64f4a82 ecmascript: Handle pure call expression in chain expressions ([ref]) (sapphi-red)
- 32139d2 ecmascript: Support `/* @__PURE__ */` in may_have_side_effects ([ref]) (sapphi-red)

### Bug Fixes

- f5bbd5d ecmascript: Fix toString for negative numbers ([ref]) (sapphi-red)
- d2cd975 ecmascript: Fix may_have_side_effects for `${a() === b}` ([ref]) (sapphi-red)
- 584d847 ecmascript: Objects passed to template literals may have side effects ([ref]) (sapphi-red)

### Testing

- c187b11 ecmascript: Add comments and tests for cases where `ToPropertyKey` throws an error ([ref]) (sapphi-red)

## [0.53.0] - 2025-02-26

### Features

- e10fb97 ecmascript: Improve may_have_side_effects for `.length` ([ref]) (sapphi-red)
- 35e5ca9 ecmascript: Improve may_have_side_effects for `instanceof` ([ref]) (sapphi-red)
- 11012c6 ecmascript: Improve ValueType for coalesce operator ([ref]) (sapphi-red)
- b7998fd ecmascript: To_number for object without toString ([ref]) (sapphi-red)
- e51d563 minifier: Concatenate strings with template literals on right side ([ref]) (sapphi-red)

### Bug Fixes

- f5c8698 ecmascript: Correct may_have_side_effects for classes ([ref]) (sapphi-red)
- d3ed128 minifier: Do not remove `=== 0` if the lhs can be NaN ([ref]) (sapphi-red)

### Refactor

- faf966f ecmascript: Don't check side effects in constant_evaluation ([ref]) (sapphi-red)

## [0.52.0] - 2025-02-21

### Documentation

- 3414824 oxc: Enable `clippy::too_long_first_doc_paragraph` ([ref]) (Boshen)

### Refactor

- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)

## [0.51.0] - 2025-02-15

### Features

- 36c8640 ecmascript: Support more string concatenation ([ref]) (sapphi-red)
- 6936b08 ecmascript: Fold `typeof` with ValueType information ([ref]) (sapphi-red)
- 125d610 minifier: Fold String::charAt / String::charCodeAt more precisely ([ref]) (sapphi-red)
- 237ffba minifier: Fold bitwise binary expressions with negative BigInts ([ref]) (sapphi-red)

### Bug Fixes

- eb7cd62 ecmascript: To_number for shadowed undefined ([ref]) (sapphi-red)
- 8cbdf00 ecmascript: To_boolean for shadowed undefined ([ref]) (sapphi-red)
- 17c745c ecmascript: To_string for object with toString ([ref]) (sapphi-red)
- cfc71f9 ecmascript: To_string for shadowed undefined ([ref]) (sapphi-red)
- 2ab2a8f ecmascript: Handle shadowed global variables in `ValueType` ([ref]) (sapphi-red)

### Refactor

- 8bd6eef ecmascript: Merge constant evaluation logics ([ref]) (sapphi-red)
- b164072 ecmascript: Extract to_numeric ([ref]) (sapphi-red)
- fc53cdd ecmascript: Generalize ToPrimitive ([ref]) (sapphi-red)
- d951390 ecmascript: Use value_type in to_primitive ([ref]) (sapphi-red)
- 8f79012 ecmascript: Pass IsGlobalReference to DetermineValueType instead of extending it ([ref]) (sapphi-red)
- db1744c ecmascript: Remove "constant_evaluation" / "side_effects" features ([ref]) (sapphi-red)
- 329de94 ecmascript: Extract ToPrimitive ([ref]) (sapphi-red)
- d670ec7 ecmascript: Pass IsGlobalReference to MayHaveSideEffects instead of extending it ([ref]) (sapphi-red)
- f4e2d4e ecmascript: Allow IsGlobalReference to return None ([ref]) (sapphi-red)

## [0.49.0] - 2025-02-10

### Features

- ad1a878 ecmascript: Support BigInt comparison ([ref]) (sapphi-red)
- d515cfd ecmascript: Detect objects without overridden `toString`/`valueOf`/`Symbol.toPrimitive` ([ref]) (sapphi-red)
- 2a10a99 ecmascript: Support arrays and objects for unary expression may_have_side_effects ([ref]) (sapphi-red)
- dd383c0 ecmascript: `ValueType::from` for PrivateInExpression ([ref]) (sapphi-red)
- c3eef2f ecmascript: `ValueType::from` for parenthesized expressions ([ref]) (sapphi-red)
- 2c3a46d ecmascript: Support more simple expressions by `ValueType::from` ([ref]) (sapphi-red)
- 4cec83f ecmascript: `ValueType::from` for bitwise not operator ([ref]) (sapphi-red)
- e3e9999 ecmascript: Complete may_have_side_effects ([ref]) (sapphi-red)
- ca4831b minifier: Fold `typeof class {}` to `'function'` ([ref]) (sapphi-red)
- 9ffe9e9 minifier: Fold `typeof (() => {})` to `'function'` ([ref]) (sapphi-red)
- 36007de minifier: Fold typeof `{ foo }` when `foo` is declared ([ref]) (sapphi-red)
- 56575b2 minifier: Fold complicated array literals passed to unary `+` ([ref]) (sapphi-red)
- 14462be minifier: Fold simple literals passed to unary `+` ([ref]) (sapphi-red)
- d6d13dd minifier: Minimize `!!(boolean_expr)` -> `boolean_expr` ([ref]) (Boshen)

### Bug Fixes

- 9a5a926 ecmascript: Fix may_have_side_effects for binary expressions ([ref]) (sapphi-red)
- 660c314 ecmascript: Fix may_have_side_effects for unary expressions ([ref]) (sapphi-red)
- 8ab7204 ecmascript: Fix `ValueType::from` for `AssignmentExpression` ([ref]) (sapphi-red)
- aeb122d ecmascript: Fix `ValueType::from` for numeric binary operators ([ref]) (sapphi-red)
- 1182c20 ecmascript: `ValueType::from` for unknown value should return Undetermined instead of Number ([ref]) (sapphi-red)
- b5a7785 minifier: Fix comparison of strings with unicode characters ([ref]) (sapphi-red)

### Refactor

- 9b5d800 minifier: Move equality comparison to ConstantEvaluation ([ref]) (sapphi-red)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

### Testing

- cc7bb9c ecmascript: Add test for `ValueType` and update document ([ref]) (sapphi-red)

## [0.48.2] - 2025-02-02

### Bug Fixes

- ae7f670 minifier: Avoid minifying `+void unknown` to `NaN` and fix typo ([ref]) (7086cmd)

## [0.48.1] - 2025-01-26

### Refactor

- 58002e2 ecmascript: Remove the lifetime annotation on `MayHaveSideEffects` ([ref]) (Boshen)
- 0af0267 minifier: Side effect detection needs symbols resolution ([ref]) (Boshen)

### Testing

- 03229c5 minifier: Fix broken tests ([ref]) (Boshen)

## [0.48.0] - 2025-01-24

### Bug Fixes

- 4ff6e85 minifier: Remove expression statement `void 0` ([ref]) (Boshen)

### Performance

- 9953ac7 minifier: Add `LatePeepholeOptimizations` ([ref]) (Boshen)

## [0.47.1] - 2025-01-19

### Bug Fixes

- 7b219a9 minifier: Fix dce shadowed undefined ([ref]) (Boshen)

## [0.47.0] - 2025-01-18

### Features

- 927f43f minifier: Improve `.charCodeAt(arg)` when arg is valid ([ref]) (Boshen)

### Bug Fixes

- b1d0186 minifier: Do not fold `!!void b` ([ref]) (Boshen)

### Refactor

- 8f57929 minifier: Merge `try_compress_type_of_equal_string` into `try_minimize_binary` ([ref]) (sapphi-red)

## [0.46.0] - 2025-01-14

### Bug Fixes

- 1d6e84d minifier: Fix incorrect `null.toString()` and `1n.toString()` ([ref]) (Boshen)

## [0.45.0] - 2025-01-11

### Features

- 438a6e7 minifier: Minimize conditions in boolean context ([ref]) (Boshen)
- e88a6bd minifier: Minimize `!0 + null !== 1` -> `!0 + null != 1` ([ref]) (Boshen)
- 922c514 minifier: Fold `.toString()` ([ref]) (Boshen)
- 66a2443 minifier: Minify sequence expressions ([ref]) (camc314)
- f000596 minifier: Minify call expressionsto `Number` ([ref]) (camc314)
- cec63e2 minifier: `{}` evals to `f64::NaN` (Boshen)
- 4d8a08d minifier: Improve constant evaluation ([ref]) (Boshen)
- bd8d677 minifier: Minimize `~undefined`, `~null`, `~true`, `~false` ([ref]) (Boshen)
- f73dc9e minifier: Constant fold `'x'.toString()` and `true.toString()` ([ref]) (Boshen)
- fc43ec5 minifier: Fold `string.length` / `array.length` ([ref]) (sapphi-red)
- 6615e1e minifier: Constant fold `instanceof` ([ref]) (翠 / green)
- ad9a0a9 mininifier: Minimize variants of `a instanceof b == true` ([ref]) (Boshen)

### Bug Fixes

- 74572de ecmascript: Incorrect `to_int_32` value for Infinity ([ref]) (翠 / green)
- 0efc845 minifier: `+0n` produces `TypeError` ([ref]) (Boshen)
- 7ce6a7c minifier: `a in b` has error throwing side effect ([ref]) (Boshen)
- c0a3dda minifier: `instanceof` has error throwing side effect ([ref]) (Boshen)
- 5516f7f minifier: Do not fold object comparisons ([ref]) (Boshen)
- 05be1fc minifier: Remove incorrect fold `Expression::AssignmentExpression` ([ref]) (Boshen)
- 56b7f13 minifier: Do not constant fold `0 instanceof F` ([ref]) (Boshen)

### Refactor

- 1835687 ecmascript: Remove unnecessary `use` statement ([ref]) (overlookmotel)
- 9a5c66a minifier: Clean up ([ref]) (Boshen)

## [0.44.0] - 2024-12-25

### Features

- 5397fe9 minifier: Constant fold `undefined?.bar` -> `undefined` ([ref]) (Boshen)

## [0.42.0] - 2024-12-18

### Features

- 075bd16 minifier: Fold bitwise operation ([ref]) (翠 / green)

### Bug Fixes

- 4799471 minfier: Bigint bitwise operation only works with bigint ([ref]) (Boshen)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.39.0] - 2024-12-04

- b0e1c03 ast: [**BREAKING**] Add `StringLiteral::raw` field ([ref]) (Boshen)

### Features

- 24189f2 ecma: Implement array join method ([ref]) (7086cmd)

### Testing

- 9d6e14b ecmascript: Move tests to `oxc_minifier` due to cyclic dependency with `oxc_parser` ([ref]) (Boshen)

## [0.35.0] - 2024-11-04

### Bug Fixes

- da199c7 ecmascript: Allow getting PropName for object methods ([ref]) (camchenry)

## [0.34.0] - 2024-10-26

### Features

- 4429754 ecmascript: Constant eval `null` to number ([ref]) (Boshen)
- fd57e00 ecmascript: Add abstract_relational_comparison to dce ([ref]) (Boshen)
- 8bcaf59 minifier: Late peeophole optimization ([ref]) (Boshen)
- fccf82e minifier: Implement folding `substring` string fns ([ref]) (camc314)
- e6a5a1b minifier: Implement folding `charCodeAt` string fns ([ref]) (camc314)

### Bug Fixes

- a47c70e minifier: Fix remaining runtime bugs ([ref]) (Boshen)
- 686727f minifier: Reference read has side effect ([ref]) (Boshen)

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

### Refactor

- 8b25131 minifier: Binary operations use `ConstantEvaluation` ([ref]) (Boshen)

## [0.32.0] - 2024-10-19

### Features

- 15c04e5 ecmascript: Add feature flag for constant evaluation (Boshen)
- d11770d ecmascript: Add `StringToNumber` ([ref]) (Boshen)
- e561880 ecmascript: Add constant_evaluation and side_effects code ([ref]) (Boshen)
- 3556062 ecmascript: Add `ConstantEvaluation` ([ref]) (Boshen)
- 39c2e66 ecmascript: Add `ToBigInt` and `StringToBigInt` ([ref]) (Boshen)
- 6f22538 ecmascript: Add `ToBoolean`, `ToNumber`, `ToString` ([ref]) (Boshen)
- 071e564 minifier: Finish implementing folding object expressions ([ref]) (camc314)
- 096e590 minifier: Implement folding `charAt` string fns ([ref]) (camc314)

### Refactor

- aa6ba24 ecmascript: Improve string to number conversion ([ref]) (magic-akari)
- 6d041fb ecmascript: Remove `NumberValue` ([ref]) (Boshen)
- 856cab5 ecmascript: Move ToInt32 from `oxc_syntax` to `oxc_ecmascript` ([ref]) (Boshen)
- 1ba2a24 ecmascript: Remove `HasProto` which is not part of the spec ([ref]) (Boshen)
- f4cdc56 minifier: Use constant folding unary expression from `oxc_ecmascript` ([ref]) (Boshen)
- bbca743 minifier: Move string methods to `oxc_ecmascript` ([ref]) (Boshen)

## [0.31.0] - 2024-10-08

### Features

- 9e62396 syntax_operations: Add crate `oxc_ecmascript` ([ref]) (Boshen)

