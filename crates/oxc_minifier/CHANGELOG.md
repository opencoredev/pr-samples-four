# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).

## [0.96.0] - 2025-10-30

### 🚀 Features

- c51c036 minifier: Handle direct eval calls ([ref]) (sapphi-red)
- d09c7ee minifier: Add `drop_labels` feature ([ref]) (sapphi-red)


## [0.95.0] - 2025-10-15

### 🚀 Features

- bce31b5 napi/playground: Call `with_private_member_mappings()` for private class member mangling ([ref]) (copilot-swe-agent)

### 🐛 Bug Fixes

- 1bf83eb minifier: Bail out `arguments` copy loop substitution if the temporary variables are referenced outside the for loop ([ref]) (sapphi-red)


## [0.94.0] - 2025-10-06

### 🚀 Features

- 6123684 minifier: Inline single-use variable past read-only variables ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- c257b41 mangler: Avoid reusing same mangled names in the outer class ([ref]) (sapphi-red)
- fc519c8 mangler: Mangle private class members in subsequent classes correctly ([ref]) (sapphi-red)
- 6b2daa8 minifier: Don't inline single use variable in conditional logical expressions ([ref]) (sapphi-red)
- e4e963b minifier: Remove `continue` in the end of for-in / for-of ([ref]) (sapphi-red)
- 353c001 minifier: Keep private class members used in nested classes ([ref]) (sapphi-red)
- b83ffe5 mangler: Mangle private class members used in nested classes properly ([ref]) (sapphi-red)

### 🚜 Refactor

- 11dd63b minifier: Use `oxc_ast::NONE` ([ref]) (sapphi-red)


## [0.93.0] - 2025-09-28

### 🚀 Features

- 402e6c7 minifier: Inline single use variables within the same variable declarations ([ref]) (sapphi-red)
- 1337811 minifier: Evaluate `.concat` calls that has subsequent method calls ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 358f2fc minifier: Remove continue in for-in / for-of ([ref]) (夕舞八弦)
- d02d750 mangler: Mangle non top-level `exports` variable ([ref]) (sapphi-red)


## [0.92.0] - 2025-09-24

### 🚀 Features

- 0fe4d95 mangler: Mangle private class members ([ref]) (sapphi-red)
- aac45ef minifier: Remove unused private class members ([ref]) (sapphi-red)

### ⚡ Performance

- c0ef5f3 minifier: Use oxc_data_structures::stack::Stack for ClassSymbolsStack ([ref]) (sapphi-red)


## [0.91.0] - 2025-09-22

### 💥 BREAKING CHANGES

- 6fcb0d0 minifier: [**BREAKING**] Receive supported engines instead of ecmascript versions ([ref]) (sapphi-red)

### 🚀 Features

- b2b2037 minifier: Only apply `arguments` copy loop transformation in functions ([ref]) (sapphi-red)
- fa76365 minifier: Only apply `arguments` copy loop transformation in strict mode ([ref]) (sapphi-red)
- 638416e tasks/coverage: Add node compat table tests for minifier ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 5198a01 minifier: Handle __proto__ when inlining single-use variables ([ref]) (sapphi-red)

### 📚 Documentation

- 4817021 minifier: Clarify assumptions ([ref]) (sapphi-red)
- f1862c4 minifier: Add comprehensive documentation for oxc_minifier ([ref]) (Boshen)

### 💼 Other

- fb347da crates: V0.91.0 ([ref]) (Boshen)


## [0.91.0] - 2025-09-21

### 💥 BREAKING CHANGES

- 6fcb0d0 minifier: [**BREAKING**] Receive supported engines instead of ecmascript versions ([ref]) (sapphi-red)

### 🚀 Features

- b2b2037 minifier: Only apply `arguments` copy loop transformation in functions ([ref]) (sapphi-red)
- fa76365 minifier: Only apply `arguments` copy loop transformation in strict mode ([ref]) (sapphi-red)
- 638416e tasks/coverage: Add node compat table tests for minifier ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 5198a01 minifier: Handle __proto__ when inlining single-use variables ([ref]) (sapphi-red)

### 📚 Documentation

- 4817021 minifier: Clarify assumptions ([ref]) (sapphi-red)
- f1862c4 minifier: Add comprehensive documentation for oxc_minifier ([ref]) (Boshen)



## [0.89.0] - 2025-09-15

### 🐛 Bug Fixes

- f0af9a4 minifier: Don't inline single use variables that are not literals to for statement initializers ([ref]) (sapphi-red)

### 🧪 Testing

- fcc3663 minifier: Merge variable declarations into for statement initializers ([ref]) (sapphi-red)


## [0.88.0] - 2025-09-15

### 🚀 Features

- a49d7cf minifier: Remove `typeof` guarded global access expressions ([ref]) (sapphi-red)
- c364ad1 minifier: Support ForStatements for single use variable inlining ([ref]) (sapphi-red)
- c868796 minifier: Remove unused variable declarations in dead code ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 3d895cf minifier: Remove unused long array expressions ([ref]) (sapphi-red)
- f9fd65b minifier: Disallow merging assignments to let declarations when TDZ error would be introduced ([ref]) (sapphi-red)


## [0.87.0] - 2025-09-08

### 🚀 Features

- 2cd4c7b minifier: Inline constant that is declared in normal for statement initializer ([ref]) (sapphi-red)
- 52f3e89 minifier: Remove unused variables in for init ([ref]) (sapphi-red)
- b4dfddd minifier: Store symbol information for for init variables ([ref]) (sapphi-red)
- 05def8c minifier: Constant fold `RegExp.prototype.source` ([ref]) (sapphi-red)
- 78dcfc6 minifier: Return total iterations ran for DCE as well ([ref]) (sapphi-red)
- ecf69bb minifier: Respect `--max-iterations` for DCE as well ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 34d3cde rust: Fix clippy issues ([ref]) (Boshen)
- 946669b minifier: Inline multiple variable declarations at once ([ref]) (sapphi-red)

### ⚡ Performance

- 60dd9c9 minifier: Prealloc template exprs vec ([ref]) (camchenry)


## [0.86.0] - 2025-08-31

### 🚀 Features

- 2931356 minifier: Inline single use functions past sideeffectful expressions ([ref]) (sapphi-red)
- f97283b ecmascript: Support more cases for IsLiteralValue with `include_functions` ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 68b9b33 minifier: Set proper scope information for injected if blocks ([ref]) (sapphi-red)
- 73b93ce minifier: Set reference_id when removing `window.` from `window?.Object` ([ref]) (sapphi-red)
- 6d0e355 minifier: Avoid inlining single use variables when the name needs to be preserved ([ref]) (sapphi-red)

### 🚜 Refactor

- 46fc83d minifier: Use `.reference_id()` instead of `.reference_id` ([ref]) (sapphi-red)



## [0.84.0] - 2025-08-30

### 🚀 Features

- 95d4311 ecmascript: Check side effects inside static blocks ([ref]) (sapphi-red)
- 2d0414d minifier: Remove pure function calls when the return value is not used ([ref]) (sapphi-red)
- c557854 ecmascript: Support MayHaveSideEffects for Statements ([ref]) (sapphi-red)

### 🐛 Bug Fixes

- 3e902a0 minifier: Keep argument spread side effects against empty functions ([ref]) (sapphi-red)


## [0.83.0] - 2025-08-29

### 💥 BREAKING CHANGES

- e459866 ecmascript: [**BREAKING**] Remove `PropertyReadSideEffects::OnlyMemberPropertyAccess` ([ref]) (sapphi-red)

### 🚀 Features

- a40140a minifier: Use `is_literal_value` in `substitute_single_use_symbol_in_expression` ([ref]) (sapphi-red)
- ac2067b ecmascript: Examine and improve `is_literal_value` ([ref]) (sapphi-red)
- 56d2da3 minifier: Inline top-level variables for module scripts ([ref]) (sapphi-red)
- 593f54c minifier: Add `--max-iterations` for debugging ([ref]) (sapphi-red)
- a08dd5a minifier: Merge assignments in sequence exprs to variable declaration ([ref]) (sapphi-red)
- a19e84f minifier: Merge assignment to variable declaration ([ref]) (sapphi-red)
- 07afa70 minifier: Support remaining expressions for single use variable inlining ([ref]) (sapphi-red)
- 8e34656 ecmascript: Implement MayHaveSideEffects for AssignmentTarget ([ref]) (sapphi-red)
- a951eee minifier: Support more statements for single use variable inlining ([ref]) (sapphi-red)
- dcda3a2 minifier: Support more expressions for single use variable inlining ([ref]) (sapphi-red)
- 66d6005 minifier: Implement basic single use variable inlining ([ref]) (sapphi-red)
- 53f55a4 minifier: Remove unnecessary parenthesis from nested optional chaining ([ref]) (sapphi-red)
- 8ca9909 minifier: Remove unused assignments for vars ([ref]) (sapphi-red)
- cae222c minifier: Compress `return void foo()` => `foo(); return` ([ref]) (sapphi-red)
- a1b6ad4 minifier: Implement known methods `Math.clz32` and `Math.imul` ([ref]) (Ethan Wu)

### 🐛 Bug Fixes

- 72468f9 minifier: Keep variables that are modified by `typeof foo === 'object' && foo !== null` compression (2) ([ref]) (sapphi-red)
- 5d898e8 ecmascript: Treat shadowed global calls correctly ([ref]) (sapphi-red)
- 87e68b5 minifier: Keep variables that are modified by `typeof foo === 'object' && foo !== null` compression ([ref]) (sapphi-red)
- 0e804aa minifier: Keep variables that are modified by combined assignments made by minification ([ref]) (sapphi-red)
- 6003285 minifier: Keep property access before call expressions as-is to preserve `this` value ([ref]) (sapphi-red)

### ⚡ Performance

- d7c9169 minifier: Exit early in `is_closest_function_scope_an_async_generator` ([ref]) (sapphi-red)

### 🧪 Testing

- d0f1d63 minifier: Share test helper functions between unit tests and integration tests ([ref]) (sapphi-red)


## [0.82.3] - 2025-08-20

### 🐛 Bug Fixes

- d27a04b ecmascript: Skip array length evaluation if there are any spread elements ([ref]) (Monad)
- f10ac33 codegen: Remove end sourcemaps for `}`, `]`, `)` ([ref]) (Boshen)


## [0.82.2] - 2025-08-17

### 🚀 Features

- fbe6663 minifier: Mark more known global methods as side-effect free ([ref]) (Boshen)
- 36386e4 ecmascript: Treat `[...arguments]` as side effect free ([ref]) (sapphi-red)
- 5dfb40e minifier: Drop `var r = [...arguments]` if `r` is not used ([ref]) (sapphi-red)
- 3d0d31a minifier: Rewrite `arguments` copy loops to spread syntax ([ref]) (sapphi-red)
- dea41dc minifier: Compress `Object(expr)(args)` to `(0, expr)(args)` ([ref]) (sapphi-red)
- fe4589b minifier: Mark more global constructors as side-effect free ([ref]) (Boshen)

### 🐛 Bug Fixes

- 896c3ba minifier: Keep `Array` reference id when compressing `Array()` ([ref]) (sapphi-red)
- 6686cc4 minifier: Do not remove `using x = ` ([ref]) (Boshen)

### 🚜 Refactor

- a36c3ce minfier: Consistent method names ([ref]) (Boshen)
- e190ee5 minifier: Clean up `remove_unused_expression` ([ref]) (Boshen)

### ⚡ Performance

- 2625bdf minifier: No need to collect references if AST is not changed ([ref]) (Boshen)


## [0.82.1] - 2025-08-13

### 🚀 Features

- 993db89 minifier: `.minify` and `.dce` methods; run dce in loop ([ref]) (Boshen)

### 🚜 Refactor

- 73a6f25 minifier: Inline statement methods ([ref]) (Boshen)
- 53c51f9 minifier: Remove clippy allow directives and fix needless_pass_by_ref_mut warnings in oxc_minifier ([ref]) (Copilot)
- 3a8a3ce minifier: Remove clippy::unused_self allow directive by converting methods to associated functions ([ref]) (Copilot)
- 7223686 minifier: Use the original vec in-place in `minimize_statements` ([ref]) (Boshen)


## [0.82.0] - 2025-08-12

### 🚀 Features

- 54d1750 ecmascript: Handle `typeof` guarded global access as side effect free ([ref]) (Copilot)
- 7b9a781 minifier: Return total number of iterations for debugging ([ref]) (Boshen)
- 33c0e9f ecmascript: Add global `isNaN`, `isFinite`, `parseFloat`, `parseInt` functions support to constant evaluation ([ref]) (Copilot)
- 577d742 minifier: Logical assignment with sequential ([ref]) (sapphi-red)
- 96a1a4f minifier: Remove optional chaining calls when the function is `undefined` or `null` ([ref]) (sapphi-red)
- 208e6f7 ecmascript: Add URI encoding/decoding support to constant evaluation ([ref]) (Copilot)
- 53f7a9f minifier: `new Date()` has `ValueType::Object` ([ref]) (Boshen)
- e0e835b minifier: `f(!a === !1)` -> `f(!!a)` ([ref]) (Boshen)
- 6e393ec minifier: Evaluate String constructor ([ref]) (Boshen)
- 784796d minifier: Fold `(!0).toString()` to `true` ([ref]) (Boshen)
- 2c303f5 minifier: Fold `({ ...!0 })` into `({})` ([ref]) (Boshen)

### 🐛 Bug Fixes

- 64326c1 minifier: Improve quoted property key handling for class methods and properties ([ref]) (Copilot)
- ad4aeaf minifier: Evaluate `e ? consequent : alternate` ([ref]) (Boshen)

### 🚜 Refactor

- ca91a26 minfier: Single match expression ([ref]) (Boshen)
- 70f742a minifier: Change AST in-place instead of returning `Option<Expression>` ([ref]) (Boshen)
- d3ba782 minifier: Fix double mut in DerefMut for Ctx by correcting Target type ([ref]) (Copilot)
- 451bc07 minifier: Change AST in-place instead of returning `Option<Expression>` ([ref]) (Boshen)
- e5e2496 minifier: Clean up `try_compress_typeof_undefined` ([ref]) (Boshen)
- 8a5c9b9 minifier,ecmascript: Clean up `is_global_reference` ([ref]) (Boshen)
- 0c5bffc ecmascript: Change `IsGlobalReference` to `GlobalContext` ([ref]) (Boshen)

### 📚 Documentation

- 3ce27e9 ecmascript, minifier: Revert changes to changelogs ([ref]) (overlookmotel)

### ⚡ Performance

- 96b4009 minifier: Remove late optimization pass ([ref]) (Boshen)

### 🧪 Testing

- 2c06eda minifier: Add comprehensive test coverage for unary plus removal ([ref]) (Copilot)


## [0.81.0] - 2025-08-06

### 🐛 Bug Fixes

- 44b37f7 minifier: Keep classes with static properties + side effect initializer ([ref]) (Boshen)
- 00fda91 minifier: Fix `KATAKANA MIDDLE DOT` syntax error for unicode 4.1 to 15 ([ref]) (Boshen)


## [0.80.0] - 2025-08-03

### 🐛 Bug Fixes

- 7dae2e4 minifier: Keep class if class has decorators ([ref]) (Boshen)

### 🚜 Refactor

- 5f50bc3 minifier: Move string method constant evaluation from minifier to ecmascript crate ([ref]) (Copilot)

### 📚 Documentation

- 514322c rust: Add minimal documentation to example files in crates directory ([ref]) (Copilot)

### 🎨 Styling

- c15da81 codegen, formatter, linter, minifier, transformer: Re-order imports ([ref]) (Copilot)

### 🧪 Testing

- 16312d7 minifier: Add more tests ([ref]) (Copilot)


## [0.79.1] - 2025-07-31

### 🚀 Features

- a286dd4 minifier: Remove unnecessary 'use strict' directive ([ref]) (Boshen)
- 763a618 minifier: Inline small constant values ([ref]) (Boshen)
- f46818a minifier: Remove unused class expression ([ref]) (Boshen)

### 🐛 Bug Fixes

- 08a7379 minifier: Do not read constant value from for loop init ([ref]) (Boshen)
- 5642b29 minifier: Initialize constant value in DCE ([ref]) (Boshen)


## [0.79.0] - 2025-07-30

### 🚀 Features

- 23f7f82 minifier: Remove unused assignment expression ([ref]) (Boshen)
- b877039 minifier: Inline `const` variables that are only used once ([ref]) (Boshen)

### 🐛 Bug Fixes

- fe9c8e1 minifier: Do not remove non-plain empty functions ([ref]) (Boshen)


## [0.78.0] - 2025-07-24

### 🚀 Features

- c135beb codegen: Keep function expression PIFEs ([ref]) (sapphi-red)
- f6e2f29 minifier: Remove unused class declaration ([ref]) (Boshen)

### 🚜 Refactor

- 6838948 minifier: Remove change detection based on function changes ([ref]) (Boshen)
- 1cf08c0 minifier: Make DCE remove more code to align with rollup ([ref]) (Boshen)


## [0.77.3] - 2025-07-20

### 🚀 Features

- 0920e98 codegen: Keep arrow function PIFEs ([ref]) (sapphi-red)
- 998c67b minifier: Remove no-op function call ([ref]) (Boshen)

### ⚡ Performance

- 8bae417 codegen: Remove the useless tokens generated by some expressions ([ref]) (Boshen)


## [0.77.2] - 2025-07-17

### 🐛 Bug Fixes

- ed696b5 minifier: Remove more unused assignment expressions ([ref]) (Boshen)
- 8777839 minifier: Improve remove unused variable declaration ([ref]) (Boshen)

### 🚜 Refactor

- cc3bea4 minifier: Do not remove unused assignment expression yet ([ref]) (Boshen)
- eb12132 minifier: Unify access `CompressOptions` through `ctx.state` ([ref]) (Boshen)
- 7aea02c minifier: Move `State` to a separate file ([ref]) (Boshen)


## [0.77.1] - 2025-07-16

### 🚀 Features

- 1b80633 minifier: Remove unused function declaration ([ref]) (Boshen)
- 3f33e8c minifier: Remove unused assignment expression ([ref]) (Boshen)
- fb8289c minifier: Remove unused variable declaration ([ref]) (Boshen)
- 2cdf722 minifier: Constant fold small integer multiplication (n <= 255) ([ref]) (Boshen)
- 314f970 minifier: Remove unused `-1n` ([ref]) (Boshen)

### 🚜 Refactor

- 30e8690 minifier: Move tests around ([ref]) (Boshen)



## [0.76.0] - 2025-07-08

### 💥 BREAKING CHANGES

- 8b30a5b codegen: [**BREAKING**] Introduce `CommentOptions` ([ref]) (Boshen)

### 🚀 Features

- 35c6d48 minifier: Implement `Number` known methods ([ref]) (Ethan Wu)


## [0.75.1] - 2025-07-03

### 🚀 Features

- b44386e minifier: Constant evaluate `.toLowerCase().startsWith('prod');` ([ref]) (Boshen)

### 🐛 Bug Fixes

- 50fd11e minifier: Always escape `$` when concatenating template literals ([ref]) (Boshen)


## [0.75.0] - 2025-06-25

### 🚀 Features

- 1b3f909 minifier: Apply `TreeShakeOptions::annotations` ([ref]) (Boshen)


## [0.74.0] - 2025-06-23

### 💥 BREAKING CHANGES

- e81be6e semantic: [**BREAKING**] Rename `symbol_is_used` to `symbol_is_unused` ([ref]) (Boshen)
- 7a05e71 minifier: [**BREAKING**] Add `Treeshake` options ([ref]) (Boshen)
- 8ef1be2 traverse: [**BREAKING**] Introduce `TraverseCtx<'a, State>` ([ref]) (Boshen)

### 🚀 Features

- d462ead minifier: Remove dead code that evaluates to a constant value ([ref]) (Boshen)

### 🚜 Refactor

- 5a46641 ecmascript: Move `get_constant_value_for_reference_id` to `IsGlobalReference` trait ([ref]) (Boshen)
- d5a8f18 minifier: Make `Ctx` take `&mut TraverseCtx` ([ref]) (Boshen)




## [0.73.0] - 2025-06-13

### 💥 BREAKING CHANGES

- f3eaefb ast: [**BREAKING**] Add `value` field to `BigIntLiteral` ([ref]) (overlookmotel)

### 🚀 Features

- 40ac186 minifier: Annotate more pure constructors ([ref]) (Boshen)


# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project does not adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) until v1.0.0.

## [0.72.3] - 2025-06-06

### Bug Fixes

- 0d27e58 minifier: Fix incorrect span when performing collapse variable declarations ([ref]) (Boshen)

## [0.72.1] - 2025-05-28

### Features

- f88f666 minifier: Normalize `Number.NaN` as `NaN` ([ref]) (Boshen)
- d6fc750 minifier: Add `pure` to side-effect free global constructor during DCE ([ref]) (Boshen)

## [0.72.0] - 2025-05-24

### Features

- 03390ad allocator: `TakeIn` trait with `AllocatorAccessor` ([ref]) (Boshen)

### Refactor

- cef5452 allocator: `TakeIn::take_in_box` accept any `AllocatorAccessor` ([ref]) (overlookmotel)

## [0.71.0] - 2025-05-20

- 65a6419 mangler: [**BREAKING**] `Mangler::build_with_semantic` take mut ref to `Semantic` ([ref]) (overlookmotel)

### Performance


## [0.70.0] - 2025-05-15

### Refactor

- 751876b parser: Rewrite parse class element ([ref]) (Boshen)

## [0.68.1] - 2025-05-04

### Features

- d04ab1f minifier: Inline object literal including __proto__ with spread operator ([ref]) (sapphi-red)
- 41c928f minifier: Remove function expressions passed to object spreads ([ref]) (sapphi-red)
- 54840d5 minifier: Inline nested spread object literals ([ref]) (sapphi-red)

### Bug Fixes

- 7a4babe minifier: Keep string spread in object literals as-is ([ref]) (sapphi-red)

## [0.68.0] - 2025-05-03

- a0a37e0 ast: [**BREAKING**] `AstBuilder` methods require an `Atom` with correct lifetime ([ref]) (overlookmotel)

- 315143a codegen: [**BREAKING**] Remove useless `CodeGenerator` type alias ([ref]) (Boshen)

### Features

- b01cb45 codegen: A way to keep legal comments after minification ([ref]) (Boshen)

### Performance

- c279f16 minifier: Avoid temp `String`s and copying string data ([ref]) (overlookmotel)

### Refactor


## [0.64.0] - 2025-04-17

- 7284135 ast: [**BREAKING**] Remove `trailing_commas` from `ArrayExpression` and `ObjectExpression` ([ref]) (Boshen)

### Bug Fixes

- 48c711a minifier: Panic when compressing `a ? b() : b()` ([ref]) (翠 / green)

### Performance

- 8db9dc5 minifier/minimize_statements: Reduce allocations of `Vec` ([ref]) (Dunqing)

### Refactor


## [0.63.0] - 2025-04-08

### Features

- 603abdc minifier: Compress assignment to prefix increment ([ref]) (Ulrich Stark)
- aaafdbf minifier: Fold `String::trimStart` / `String::trimEnd` ([ref]) (sapphi-red)
- af7a298 minifier: Support advanced `String::indexOf` evaluation ([ref]) (sapphi-red)
- bc5411d minifier: Compress `if (foo, !!bar)` to `if (foo, bar)` ([ref]) (sapphi-red)
- 395b545 minifier: Compress `foo == true` into `foo == 1` ([ref]) (sapphi-red)

### Bug Fixes

- c35d01a minifier: Keep side effect in `String::replace` argument ([ref]) (sapphi-red)
- bac8ca0 minifier: Non-constant argument passed to `String::substring` ([ref]) (sapphi-red)

### Performance

- 876b6ea minifier: Reduce allocations ([ref]) (overlookmotel)
- 0186383 minifier: Avoid cloning `Cow` and allocating `Atom` ([ref]) (overlookmotel)

### Refactor

- 9ffb613 minifier: Prefer `is_empty()` over `len() == 0` ([ref]) (overlookmotel)
- bcdbd38 transformer, minifier: Replace `AstBuilder::move_xxxx` methods with `TakeIn` trait ([ref]) (Dunqing)

### Styling

- 66a0001 all: Remove unnecessary semi-colons ([ref]) (overlookmotel)

### Testing

- 3a64819 minifier: `String::replace` for objects with `Symbol.replace` ([ref]) (sapphi-red)

## [0.62.0] - 2025-04-01

- 4077868 ecmascript: [**BREAKING**] Introduce MayHaveSideEffectsContext ([ref]) (sapphi-red)

### Features

- 11ddda6 ecmascript: Add `unknown_global_side_effects` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)
- ef3451c ecmascript: Add `property_read_side_effects` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)
- ac2ecbb ecmascript: Add `is_pure_call` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)
- e004a3f ecmascript: Add `respect_annotations` to `MayHaveSideEffectsContext` ([ref]) (sapphi-red)

### Refactor


## [0.61.2] - 2025-03-23

### Features

- ea3de06 mangler: Support `keep_names` option ([ref]) (sapphi-red)

### Refactor

- 5ff50e6 minifier: Add `State` for checking changes ([ref]) (Boshen)
- fbb268a minifier, transformer: Replace `vec_from_iter` with `vec_from_array` for array ([ref]) (Dunqing)

## [0.61.0] - 2025-03-20

- eef7eb6 minifier: [**BREAKING**] Rename `CompressOptions::all_true`/`all_false` to `smallest`/`safest` ([ref]) (sapphi-red)

### Features

- dcd356e minifier: Support `keep_names` option ([ref]) (sapphi-red)

### Performance

- b272893 mangler, minifier: Initialize a Vec with a specific value using `Vec::from_iter_in` combined with `repeat_with` ([ref]) (Dunqing)

### Refactor


## [0.60.0] - 2025-03-18

- b3ce925 data_structures: [**BREAKING**] Put all parts behind features ([ref]) (overlookmotel)

### Features


## [0.59.0] - 2025-03-18

- 3d17860 ast: [**BREAKING**] Reorder fields of `TemplateElement` ([ref]) (overlookmotel)

### Bug Fixes

- f707d1f parser: Set kind of var_declarator correctly for using decl ([ref]) (camc314)

### Refactor


## [0.58.0] - 2025-03-13

### Documentation

- a6c9b09 napi/minifier: Improve documentation ([ref]) (Boshen)

## [0.57.0] - 2025-03-11

- ef6e0cc semantic: [**BREAKING**] Combine `SymbolTable` and `ScopeTree` into `Scoping` ([ref]) (Boshen)

- 7331656 semantic: [**BREAKING**] Rename `SymbolTable` and `ScopeTree` methods ([ref]) (Boshen)

- 23738bf semantic: [**BREAKING**] Introduce `Scoping` ([ref]) (Boshen)

### Features

- b6deff8 ecmascript: Support integer index access for array and string in `may_have_side_effects` ([ref]) (sapphi-red)
- 047fb01 minifier: Place `void 0` on right hand side if possible ([ref]) (sapphi-red)
- 36f8703 minifier: Compress `[] + string` to `string` ([ref]) (sapphi-red)
- 554c4ce minifier: Compress constant integer index access ([ref]) (sapphi-red)
- e3c2015 minifier: Allow compressing computed __proto__ more precisely ([ref]) (sapphi-red)
- 6a57198 minifier: Allow compressing computed constructor/prototype keys precisely ([ref]) (sapphi-red)

### Bug Fixes

- 96eef8b ecmascript: `(foo() + "").length` may have a side effect ([ref]) (sapphi-red)
- 24d9261 minifier: Remove names from functions / classes in normal pass to make the minifier idempotent ([ref]) (sapphi-red)

### Refactor


## [0.56.2] - 2025-03-07

### Refactor

- 2cbfacb minifier: Remove `clippy::needless_pass_by_ref_mut` (Boshen)

## [0.56.1] - 2025-03-07

### Testing

- 6fd11ce minifier: Test var decl in catch clause edge case ([ref]) (翠 / green)

## [0.56.0] - 2025-03-06

### Features

- a92b863 minifier: Keep indirect access more precisely ([ref]) (sapphi-red)

### Bug Fixes

- 7a220a3 minifier: Keep indirect access for `delete` and `typeof` ([ref]) (sapphi-red)

## [0.55.0] - 2025-03-05

### Features

- 9321439 minifier: Merge throw statements at the end ([ref]) (sapphi-red)
- 803f061 minifier: Apply `__NO_SIDE_EFFECTS__` ([ref]) (Boshen)

### Testing

- dc1465e minifier: Enable some tests in minimize_conditions ([ref]) (sapphi-red)
- 0a5c73b minifier: Enable some tests in peephole directory ([ref]) (sapphi-red)
- 55e7ee9 minifier: Enable some esbuild tests ([ref]) (sapphi-red)

## [0.54.0] - 2025-03-04

- a5cde10 visit_ast: [**BREAKING**] Add `oxc_visit_ast` crate ([ref]) (Boshen)

### Features

- 64f4a82 ecmascript: Handle pure call expression in chain expressions ([ref]) (sapphi-red)
- 32139d2 ecmascript: Support `/* @__PURE__ */` in may_have_side_effects ([ref]) (sapphi-red)
- f5453f6 minifier: Flatten spread args in new expressions ([ref]) (sapphi-red)
- f8073f3 minifier: Support if with side effects in dead code elimination ([ref]) (sapphi-red)
- 10eb8f7 minifier: Use `remove_unused_expression` in `try_fold_sequence_expression` in `remove_dead_code` ([ref]) (sapphi-red)
- 70916db minifier: Remove unused expression in for init and update ([ref]) (sapphi-red)
- 26fde56 minifier: Inline simple IIFEs in `remove_unused_expression` ([ref]) (sapphi-red)
- ec2193e minifier: Support extracting arguments in pure calls in `remove_unused_expression` ([ref]) (sapphi-red)
- 007051c minifier: Compress `a != null && a.b()` to `a?.b()` in `remove_unused_expression` ([ref]) (sapphi-red)
- 50fce20 minifier: Support binary expression in `remove_unused_expression` ([ref]) (sapphi-red)
- ed9ede3 minifier: Support conditional expression in `remove_unused_expression` ([ref]) (sapphi-red)
- 3520538 minifier: Support object expression in `remove_unused_expression` ([ref]) (sapphi-red)
- fb8a93d minifier: Improve array expression handling in `remove_unused_expression` ([ref]) (sapphi-red)
- ff477cd minifier: Support template literals in `remove_unused_expression` ([ref]) (sapphi-red)
- 0d26113 minifier: Compress `/* @__PURE__ */ a() ? b : b` to `b` ([ref]) (sapphi-red)
- 7d7f16c parser: Apply pure to rhs of binary expression ([ref]) (Boshen)

### Bug Fixes

- f5bbd5d ecmascript: Fix toString for negative numbers ([ref]) (sapphi-red)
- d2cd975 ecmascript: Fix may_have_side_effects for `${a() === b}` ([ref]) (sapphi-red)
- 584d847 ecmascript: Objects passed to template literals may have side effects ([ref]) (sapphi-red)
- 1fff993 minifier: Correctly remove dead code in `try` with `finally` ([ref]) (sapphi-red)
- 0b96ebe minifier: Don't inline IIFE with parameters ([ref]) (sapphi-red)
- 071c84c minifier: Skip `try_fold_stmt_in_boolean_context` on `ExpressionStatement` ([ref]) (sapphi-red)
- 306284d minifier: Call mark_current_function_as_changed in remove_unused_expression ([ref]) (sapphi-red)

### Refactor

- bbb450c minifier: Move `a != null && b` -> `a ?? b` compression to `remove_unused_expression` ([ref]) (sapphi-red)
- b93774c minifier: Move `try_fold_iife` to `remove_unused_expression` ([ref]) (sapphi-red)
- 96a9719 minifier: Use `may_have_side_effects` in `remove_unused_expression` ([ref]) (sapphi-red)

### Testing

- c187b11 ecmascript: Add comments and tests for cases where `ToPropertyKey` throws an error ([ref]) (sapphi-red)

## [0.53.0] - 2025-02-26

### Features

- e10fb97 ecmascript: Improve may_have_side_effects for `.length` ([ref]) (sapphi-red)
- 35e5ca9 ecmascript: Improve may_have_side_effects for `instanceof` ([ref]) (sapphi-red)
- 11012c6 ecmascript: Improve ValueType for coalesce operator ([ref]) (sapphi-red)
- b7998fd ecmascript: To_number for object without toString ([ref]) (sapphi-red)
- e51d563 minifier: Concatenate strings with template literals on right side ([ref]) (sapphi-red)
- 9d7db54 minifier: Concatenate strings with template literals ([ref]) (sapphi-red)

### Bug Fixes

- f5c8698 ecmascript: Correct may_have_side_effects for classes ([ref]) (sapphi-red)
- d3ed128 minifier: Do not remove `=== 0` if the lhs can be NaN ([ref]) (sapphi-red)

### Refactor

- faf966f ecmascript: Don't check side effects in constant_evaluation ([ref]) (sapphi-red)

## [0.52.0] - 2025-02-21

### Features

- dde05e3 mangler: Opt-out of direct eval ([ref]) (Boshen)
- 857f901 minifier: Inline constant values in template literals ([ref]) (sapphi-red)

### Bug Fixes

- d2ab0fe minifier: Fix `clippy::suspicious_operation_groupings` warning ([ref]) (Boshen)

### Refactor

- 3b1497b minifier: Improve minimize_if_statement ([ref]) (Boshen)
- 814eab6 minifier: `Math.pow(a,b)` -> `a ** (+b)` instead of `(+a) ** (+b)` ([ref]) (Boshen)
- ef856f5 oxc: Apply `clippy::needless_pass_by_ref_mut` ([ref]) (Boshen)
- 9f36181 rust: Apply `cllippy::nursery` rules ([ref]) (Boshen)

## [0.51.0] - 2025-02-15

### Features

- 36c8640 ecmascript: Support more string concatenation ([ref]) (sapphi-red)
- 6936b08 ecmascript: Fold `typeof` with ValueType information ([ref]) (sapphi-red)
- b25b84b minifier: Substitute redundant assignment target bindings ([ref]) (camchenry)
- 125d610 minifier: Fold String::charAt / String::charCodeAt more precisely ([ref]) (sapphi-red)
- 237ffba minifier: Fold bitwise binary expressions with negative BigInts ([ref]) (sapphi-red)
- 24830e6 minifier: Fold `a + 'a' + 1` to `a + 'a1'` ([ref]) (sapphi-red)
- b5eb6e5 minifier: Improve `remove_unused_expression` ([ref]) (Boshen)

### Bug Fixes

- eb7cd62 ecmascript: To_number for shadowed undefined ([ref]) (sapphi-red)
- 8cbdf00 ecmascript: To_boolean for shadowed undefined ([ref]) (sapphi-red)
- 17c745c ecmascript: To_string for object with toString ([ref]) (sapphi-red)
- cfc71f9 ecmascript: To_string for shadowed undefined ([ref]) (sapphi-red)
- 2ab2a8f ecmascript: Handle shadowed global variables in `ValueType` ([ref]) (sapphi-red)
- 2fd1589 minifier: Compress computed string literals in method/property definitions ([ref]) (camchenry)

### Refactor

- 8bd6eef ecmascript: Merge constant evaluation logics ([ref]) (sapphi-red)
- b164072 ecmascript: Extract to_numeric ([ref]) (sapphi-red)
- 8f79012 ecmascript: Pass IsGlobalReference to DetermineValueType instead of extending it ([ref]) (sapphi-red)
- db1744c ecmascript: Remove "constant_evaluation" / "side_effects" features ([ref]) (sapphi-red)
- d670ec7 ecmascript: Pass IsGlobalReference to MayHaveSideEffects instead of extending it ([ref]) (sapphi-red)
- f4e2d4e ecmascript: Allow IsGlobalReference to return None ([ref]) (sapphi-red)
- 29be94d minifier: Inline more minification methods ([ref]) (Boshen)
- 80f719e minifier: Clean up minimize_statements.rs ([ref]) (Boshen)
- d5edde0 minifier: Minimize `if (!foo) foo = bar;` -> `foo ||= bar` in the same AST pass ([ref]) (Boshen)

## [0.50.0] - 2025-02-12

### Features

- 4d2b0d5 minifier: Port esbuild `SimplifyUnusedExpr` ([ref]) (Boshen)
- df6941d minifier: Fold unary not ([ref]) (Boshen)

## [0.49.0] - 2025-02-10

- bbb075d ast: [**BREAKING**] Name `AstBuilder` enum builders after variant name not type name ([ref]) (overlookmotel)

- b7ff7e1 span: [**BREAKING**] Export `ContentEq` trait from root of `oxc_span` crate ([ref]) (overlookmotel)

### Features

- ad1a878 ecmascript: Support BigInt comparison ([ref]) (sapphi-red)
- d515cfd ecmascript: Detect objects without overridden `toString`/`valueOf`/`Symbol.toPrimitive` ([ref]) (sapphi-red)
- 2a10a99 ecmascript: Support arrays and objects for unary expression may_have_side_effects ([ref]) (sapphi-red)
- dd383c0 ecmascript: `ValueType::from` for PrivateInExpression ([ref]) (sapphi-red)
- c3eef2f ecmascript: `ValueType::from` for parenthesized expressions ([ref]) (sapphi-red)
- 2c3a46d ecmascript: Support more simple expressions by `ValueType::from` ([ref]) (sapphi-red)
- 4cec83f ecmascript: `ValueType::from` for bitwise not operator ([ref]) (sapphi-red)
- e3e9999 ecmascript: Complete may_have_side_effects ([ref]) (sapphi-red)
- cd84a05 minifier: Minimize expression statement `!x` -> `x` ([ref]) (Boshen)
- b416334 minifier: Remove useless string addition ([ref]) (sapphi-red)
- beeb2fb minifier: Implement `optimizeImplicitJump` ([ref]) (Boshen)
- ce3b744 minifier: Remove name from function / class expressions ([ref]) (sapphi-red)
- 3f7faed minifier: Remove unused function expression with name by remove_dead_code ([ref]) (sapphi-red)
- ec601f2 minifier: Improve `mangleFor` ([ref]) (Boshen)
- ca4831b minifier: Fold `typeof class {}` to `'function'` ([ref]) (sapphi-red)
- 9ffe9e9 minifier: Fold `typeof (() => {})` to `'function'` ([ref]) (sapphi-red)
- 36007de minifier: Fold typeof `{ foo }` when `foo` is declared ([ref]) (sapphi-red)
- 56575b2 minifier: Fold complicated array literals passed to unary `+` ([ref]) (sapphi-red)
- 14462be minifier: Fold simple literals passed to unary `+` ([ref]) (sapphi-red)
- 4a86467 minifier: Remove unnecessary unary `+` inside numeric binary operators ([ref]) (sapphi-red)
- 4b4d543 minifier: Minimize block statements ([ref]) (Boshen)
- d6d13dd minifier: Minimize `!!(boolean_expr)` -> `boolean_expr` ([ref]) (Boshen)
- 20f2c46 minifier: `for (;;) { var x }` -> `for (;;) var x;` ([ref]) (Boshen)
- e623745 minifier: Minify `String::concat` into template literal ([ref]) (sapphi-red)
- 84b62c7 minifier: Implement minimize for statement ([ref]) (Boshen)

### Bug Fixes

- 9a5a926 ecmascript: Fix may_have_side_effects for binary expressions ([ref]) (sapphi-red)
- 660c314 ecmascript: Fix may_have_side_effects for unary expressions ([ref]) (sapphi-red)
- 8ab7204 ecmascript: Fix `ValueType::from` for `AssignmentExpression` ([ref]) (sapphi-red)
- aeb122d ecmascript: Fix `ValueType::from` for numeric binary operators ([ref]) (sapphi-red)
- 1182c20 ecmascript: `ValueType::from` for unknown value should return Undetermined instead of Number ([ref]) (sapphi-red)
- b5a7785 minifier: Fix comparison of strings with unicode characters ([ref]) (sapphi-red)
- 4a723f1 minifier: Should not merge conditional function calls if referencing the function has a side-effect ([ref]) (sapphi-red)

### Refactor

- 9b5d800 minifier: Move equality comparison to ConstantEvaluation ([ref]) (sapphi-red)
- 9193217 minifier: Remove duplicated `typeof` comparison to non-strict equality compression ([ref]) (sapphi-red)
- 85b8ea4 minifier: Extract `symbols().symbol_is_used(symbol_id)` ([ref]) (sapphi-red)
- 9c84c6d minifier: Break up methods into different files ([ref]) (Boshen)

### Styling

- a4a8e7d all: Replace `#[allow]` with `#[expect]` ([ref]) (overlookmotel)

### Testing

- e1fd3e8 ecmascript: Add tests for `ValueType` for undetermined cases ([ref]) (sapphi-red)
- cc7bb9c ecmascript: Add test for `ValueType` and update document ([ref]) (sapphi-red)
- cebb350 minfier: Clean up some esbuild tests (Boshen)
- 8495c21 minifier: Enable passed tests (Boshen)
- f6d43f5 minifier: Enable esbuild constant evaluation tests ([ref]) (sapphi-red)

## [0.48.2] - 2025-02-02

### Features

- 86b6219 mangler: Use characters in the order of their likely frequency ([ref]) (sapphi-red)
- d553318 minifier: Complete `MangleIf` ([ref]) (Boshen)
- 5cfea76 minifier: Compress `(a = _a) != null ? a : b` and `(a = _a) != null ? a.b() : undefined` ([ref]) (sapphi-red)
- f02d9e9 minifier: Merge single var declarations without init into for-of ([ref]) (sapphi-red)
- 99b47ed minifier: Merge single var declarations without init into for-in ([ref]) (sapphi-red)
- d9f1d0d minifier: Merge expressions in for-in statement head ([ref]) (sapphi-red)
- 18f1b15 minifier: Implement known method `Array.of` ([ref]) (7086cmd)
- e525e60 minifier: Compress `a != null ? a.b : undefined` to `a?.b` ([ref]) ([ref]) (Boshen)
- e353a01 minifier: Compress `a != null ? a.b : undefined` to `a?.b` ([ref]) (sapphi-red)
- 72d74a2 minifier: Compress `a != null ? a : b` into `a ?? b` ([ref]) (sapphi-red)
- 249895f minifier: Implement variadic Math methods in known methods ([ref]) (Ethan Goh)
- 7ea99f4 minifier: Compress array of string literals to `'str1,str2'.split(',')` ([ref]) (sapphi-red)
- 6c627df minifier: Implement unary Math functions in known methods ([ref]) (7086cmd)
- ad14403 minifier: Compress `typeof a.b === 'undefined'` to `a.b === void 0` ([ref]) (sapphi-red)
- f7f2d2f minifier: Compress `a == null && b` to `a ?? b` when return value is ignored ([ref]) (sapphi-red)
- 3c1c92c minifier: Support `a[0]` and `this.a` in `has_no_side_effect_for_evaluation_same_target` ([ref]) (sapphi-red)
- 29417dd minifier: Minimize `!(a, b)` -> `a, !b` ([ref]) (Boshen)
- 3ece991 minifier: Remove unused `import.meta` statement ([ref]) (Boshen)
- 3ef980a minifier: Remove unreachable statements after `break` and `continue` ([ref]) (Boshen)

### Bug Fixes

- 831928d minifier: Mark as changed when `else if` was converted to `if` ([ref]) (翠 / green)
- f8548ec minifier: Unreachable error when compressing string literal arrays with `.split()` ([ref]) (sapphi-red)
- 2eac9c0 minifier: Fix `var undefined = 1; foo === null || foo === undefined` should not be compressed ([ref]) (sapphi-red)
- ae7f670 minifier: Avoid minifying `+void unknown` to `NaN` and fix typo ([ref]) (7086cmd)
- 8781537 minifier: `{ let foo; const bar = undefined; }` -> `{ let foo, bar; }` ([ref]) (Boshen)
- 8a6ae8a minifier: Do not change `const` to `let` if assignment to constant variable. ([ref]) (Boshen)
- 66c33ed minifier: Remove incorrect not + conditional expression compression ([ref]) (翠 / green)
- a3b078a minifier: Fix crash with `[]['concat'](1)` ([ref]) (sapphi-red)

### Refactor

- 6aa2dde codegen: Accept SymbolTable instead of Mangler ([ref]) (Daniel Bulant)
- 3abf2f7 minifier: Extract `extract_id_or_assign_to_id` method ([ref]) (sapphi-red)
- a861d93 minifier: Port esbuild's `mangleStmts` ([ref]) (Boshen)
- 0fcff20 minifier: Remove `EmptyStatement` in a single place ([ref]) (Boshen)

### Testing

- dc4c388 minifier: Fail tests when parse fails ([ref]) (sapphi-red)
- 3ac5020 minifier: Enable more passed esbuild tests ([ref]) (Boshen)
- 0c4c739 minifier: Cleanup some tests in substitute_alternate_syntax ([ref]) (sapphi-red)
- 79d5481 minifier: Add and enable some tests in fold_constants ([ref]) (sapphi-red)
- ef55e7c minifier: Check idempotency for all tests ([ref]) (Boshen)
- d072f09 minifier: Enable more ignored tests ([ref]) (Boshen)
- e78e468 minifier: Cleanup some tests in minimize_conditions ([ref]) (sapphi-red)

## [0.48.1] - 2025-01-26

### Features

- 6589c3b mangler: Reuse variable names ([ref]) (翠 / green)
- 29bd215 minifier: Minimize `Infinity.toString(radix)` to `'Infinity'` ([ref]) (Boshen)
- e0117db minifier: Replace `const` with `let` for non-exported read-only variables ([ref]) (sapphi-red)
- 9e32f55 minifier: Evaluate `Math.sqrt` and `Math.cbrt` ([ref]) (sapphi-red)
- 360d49e minifier: Replace `Math.pow` with `**` ([ref]) (sapphi-red)
- 2e9a560 minifier: `NaN.toString(radix)` is always `NaN` ([ref]) (Boshen)
- cbe0e82 minifier: Minimize `foo(...[])` -> `foo()` ([ref]) (Boshen)
- e9fb5fe minifier: Dce pure expressions such as `new Map()` ([ref]) (Boshen)

### Bug Fixes

- 33de70a mangler: Handle cases where a var is declared in a block scope ([ref]) (翠 / green)
- d982cdb minifier: `Unknown.fromCharCode` should not be treated as `String.fromCharCode` ([ref]) (sapphi-red)

### Performance

- e472ced mangler: Optimize handling of collecting lived scope ids ([ref]) (Dunqing)
- 8587965 minifier: Normalize `undefined` to `void 0` before everything else ([ref]) (Boshen)

### Refactor

- 58002e2 ecmascript: Remove the lifetime annotation on `MayHaveSideEffects` ([ref]) (Boshen)
- 6bc906c minifier: Allow mutating arguments in methods called from `try_fold_known_string_methods` ([ref]) (sapphi-red)
- bf8be23 minifier: Use `Ctx` ([ref]) (Boshen)
- 0af0267 minifier: Side effect detection needs symbols resolution ([ref]) (Boshen)
- 32e0e47 minifier: Clean up `Normalize` ([ref]) (Boshen)

### Testing

- 03229c5 minifier: Fix broken tests ([ref]) (Boshen)

## [0.48.0] - 2025-01-24

### Features

- 343690e minifier: Replace `Number.*_SAFE_INTEGER`/`Number.EPSILON` ([ref]) (sapphi-red)
- 0c5bb30 minifier: Replace `Number.POSITIVE_INFINITY`/`Number.NEGATIVE_INFINITY`/`Number.NaN` ([ref]) (sapphi-red)
- 835b258 minifier: Compress `typeof foo === 'object' && foo !== null` to `typeof foo == 'object' && !!foo` ([ref]) (sapphi-red)
- 2bcbed2 minifier: Compress `(a = b) === null || a === undefined` to `(a = b) == null` ([ref]) (sapphi-red)

### Bug Fixes

- 883d25b minifier: Keep esm in dce ([ref]) (Boshen)
- 878ce10 minifier: `void 0` equals to `undefined` ([ref]) (Boshen)
- ba201a6 minifier: Remove "non esbuild optimizations" which is incorrect ([ref]) (Boshen)
- 8c8b5fa minifier: Avoid minifing `String(a)` into `"" + a` for symbols ([ref]) (翠 / green)
- 4ff6e85 minifier: Remove expression statement `void 0` ([ref]) (Boshen)
- 93d643e minifier: Keep side effects when folding const conditional exprs ([ref]) (camc314)

### Performance

- 9953ac7 minifier: Add `LatePeepholeOptimizations` ([ref]) (Boshen)
- 00dc63f minifier: Only substitute typed array constructor once ([ref]) (Boshen)
- 3e19e4e minifier: Remove the useless empty statement removal code in statement fusion ([ref]) (Boshen)
- 5b3c412 minifier: Only run optimizations on local changes ([ref]) (Boshen)

### Refactor

- e66da9f isolated_declarations, linter, minifier, prettier, semantic, transformer: Remove unnecessary `ref` / `ref mut` syntax ([ref]) (overlookmotel)
- ce2b9da minifier: Remove `wrap_to_avoid_ambiguous_else` ([ref]) (Boshen)
- 75a579b minifier: Clean up `has_no_side_effect_for_evaluation_same_target` ([ref]) (Boshen)
- 1bb2539 minifier: Move more code into `minimize_conditions` local loop ([ref]) (Boshen)
- 13e4a45 minifier: Move conditional assignment to `minimize_conditions` ([ref]) (Boshen)
- ae895d8 minifier: Use `NonEmptyStack` for function stack ([ref]) (Boshen)
- 3802d28 minifier: Clean up `try_minimize_conditional` ([ref]) (Boshen)
- dcc1f2b minifier: Rename `ast_passes` to `peephole` ([ref]) (Boshen)
- 52458de minifier: Remove unused code and traits ([ref]) (Boshen)
- 6f95cd5 minifier: Remove all the unnecessary fake ast passes ([ref]) (Boshen)
- 712cae0 minifier: Run the compressor on all test cases ([ref]) (Boshen)
- ac4f98e span: Derive `Copy` on `Atom` ([ref]) (branchseer)

### Testing

- d9f5e7f minifier: Enable passed esbuild tests (Boshen)

## [0.47.1] - 2025-01-19

### Bug Fixes

- 7b219a9 minifier: Fix dce shadowed undefined ([ref]) (Boshen)

## [0.47.0] - 2025-01-18

### Features

- 4d4e805 minifier: Collapse if stmt with empty consequent ([ref]) (camc314)
- 991a22f minifier: Fold `Array::concat` into literal ([ref]) (sapphi-red)
- 3dc2d8b minifier: Fold string concat chaining ([ref]) (sapphi-red)
- a4ae450 minifier: Fold array concat chaining ([ref]) (sapphi-red)
- 7cc81ef minifier: Fold invalid typeof comparisons ([ref]) (camc314)
- 927f43f minifier: Improve `.charCodeAt(arg)` when arg is valid ([ref]) (Boshen)
- 06f14d5 minifier: Remove empty class static block `class Foo { static {} }` ([ref]) (Boshen)
- 1860411 minifier: Remove last redundant return statement ([ref]) (Boshen)

### Bug Fixes

- 65c596d minifer: Keep idents if not in scope when minimizing array exprs ([ref]) (camc314)
- f57aac2 minifier: Incorrect folding of expr in bool ctx ([ref]) (camc314)
- 946ad76 minifier: `(-Infinity).toString()` -> `'-Infinity'` ([ref]) (Boshen)
- b1d0186 minifier: Do not fold `!!void b` ([ref]) (Boshen)
- 53adde5 minifier: `x['-2147483648']` -> `x[-2147483648]` ([ref]) (Boshen)
- 405b73d minifier: Do not change `delete undefined` to `delete void 0` ([ref]) (Boshen)
- 92e44cb minifier: Do not remove `undefined` in `var x = undefined` ([ref]) (Boshen)
- 209e313 minifier: `class C { ['-1']() {} }` cannot be minifized ([ref]) (Boshen)
- 6585463 minifier: Always keep the last value of sequence expression ([ref]) (Boshen)

### Refactor

- 8f57929 minifier: Merge `try_compress_type_of_equal_string` into `try_minimize_binary` ([ref]) (sapphi-red)

### Testing

- e0f5d6c minifier: Update esbuild test (Boshen)
- 629c417 minifier: Port esbuild minification tests ([ref]) (Boshen)

## [0.46.0] - 2025-01-14

### Features

- 8accfef minifier: Minify `var x; void x` -> `void 0` ([ref]) (Boshen)
- 870a583 minifier: Fold `false['toString']` ([ref]) (Boshen)
- 4ad695d napi/minify: Implement napi ([ref]) (Boshen)

### Bug Fixes

- 4c6675c minifier: Do not convert while to fors in DCE ([ref]) (Boshen)
- 1d6e84d minifier: Fix incorrect `null.toString()` and `1n.toString()` ([ref]) (Boshen)
- 25d4bf9 minifier: Remove usage of empty spans ([ref]) (Boshen)
- dd64340 minifier: Keep `return undefined` in async generator function ([ref]) (Boshen)

### Performance

- 8fc238a minifier: Merge `Normalize` and `RemoveSyntax` pass ([ref]) (Boshen)
- 372eb09 minifier: Preallocate mangler's semantic data ([ref]) (Boshen)

## [0.45.0] - 2025-01-11

### Features

- 6c7acac allocator: Implement `IntoIterator` for `&mut Vec` ([ref]) (overlookmotel)
- 41ddf60 minfier: Add `CompressOptions::target` ([ref]) (Boshen)
- d56020b minifier: Drop `0` from `new Int8Array(0)` and other TypedArrays ([ref]) (sapphi-red)
- f935d94 minifier: Remove `new` from NativeErrors / `AggregateError` ([ref]) (sapphi-red)
- dab7a51 minifier: Minimize not `!(x === undefined)` -> `x !== undefined` ([ref]) (Boshen)
- 0e7bab8 minifier: Remove `if(false){}` in a single pass ([ref]) (Boshen)
- 5b5b844 minifier: Fold `ambiguous if else` ([ref]) (Boshen)
- 438a6e7 minifier: Minimize conditions in boolean context ([ref]) (Boshen)
- 793cb43 minifier: `a != null ? a : b` -> `a ?? b` ([ref]) (camc314)
- 814da55 minifier: Compress `x = x || 1` to `x ||= 1` ([ref]) (sapphi-red)
- a596821 minifier: Compress `a.b = a.b + c` to `a.b += c` ([ref]) (sapphi-red)
- 579eb60 minifier: Compress `a.b || (a.b = c)` to `a.b ||= c` ([ref]) (sapphi-red)
- f367a16 minifier: Port esbuild conditional expr minification ([ref]) (camc314)
- 8d52cd0 minifier: Merge assign expression in conditional expression ([ref]) (sapphi-red)
- a69d15f minifier: Compress `new Array(2)` -> `[,,]` ([ref]) (sapphi-red)
- 819c475 minifier: Compress `new Array(7n)` -> `[7n]` ([ref]) (sapphi-red)
- e085d66 minifier: Remove empty IIFE ([ref]) (Boshen)
- 2c2e483 minifier: Fold object spread `({ ...null })` -> `({})` ([ref]) (Boshen)
- 6220e05 minifier: Remove empty if statment `if (test) {}` -> `test` ([ref]) (Boshen)
- a76dfae minifier: Remove label statement with empty body ([ref]) (Boshen)
- e88a6bd minifier: Minimize `!0 + null !== 1` -> `!0 + null != 1` ([ref]) (Boshen)
- ec88c68 minifier: Compress `a || (a = b)` to `a ||= b` ([ref]) (sapphi-red)
- e6fe84d minifier: Compress `a = a + b` to `a += b` ([ref]) (sapphi-red)
- 9ea4e31 minifier: Remove `new` from `new Error`/`new Function`/`new RegExp` ([ref]) (sapphi-red)
- 051fbb6 minifier: Minimize `x["0"]` -> x[0] ([ref]) (Boshen)
- a542013 minifier: Minimize `do{}while(true)` -> `do;while(true)` ([ref]) (Boshen)
- e3ff81e minifier: Minimize `(x = 1) === 1` -> `(x = 1) == 1` ([ref]) (Boshen)
- 4b68cc0 minifier: Minimize empty `try` statement ([ref]) (Boshen)
- 922c514 minifier: Fold `.toString()` ([ref]) (Boshen)
- 66a2443 minifier: Minify sequence expressions ([ref]) (camc314)
- af65c36 minifier: Minimize double negated binary expressions ([ref]) (camc314)
- 76c778b minifier: Remove logical nots when arg is a delete expression ([ref]) (camc314)
- 5ed439b minifier: Minify typeof in binary expressions ([ref]) (camc314)
- 6afc590 minifier: Compress typeof addition string ([ref]) (camc314)
- ecc789f minifier: Fold `if(x >> y == 0){}` -> `if(!(x >> y)){}` ([ref]) (Boshen)
- 0e3b79a minifier: Fold `String()` -> `''`, `Number()` -> `false` ([ref]) (Boshen)
- c9cf593 minifier: Compress  property key `{[1]: _}`  -> {1: _} ([ref]) (Boshen)
- b92b2ab minifier: Fold `BigInt(1n)` -> `1n` ([ref]) (Boshen)
- a4df387 minifier: Compress loose equals undefined ([ref]) (camc314)
- f000596 minifier: Minify call expressionsto `Number` ([ref]) (camc314)
- 092aeaf minifier: Flatten spread args in call expressions ([ref]) (camc314)
- 04ec38d minifier: Remove unused arrow function expressions ([ref]) (camc314)
- e446c15 minifier: Improve minimizing unary not expressions ([ref]) (camc314)
- 7f19211 minifier: Minimize unary expression statements ([ref]) (camc314)
- cec63e2 minifier: `{}` evals to `f64::NaN` (Boshen)
- 4d8a08d minifier: Improve constant evaluation ([ref]) (Boshen)
- e84f267 minifier: Compress more property keys ([ref]) (Boshen)
- d1224f9 minifier: Improve minimizing conditional expressions ([ref]) (camc314)
- 65f46f5 minifier: Constant fold `String.fromCharCode` ([ref]) (Boshen)
- bd8d677 minifier: Minimize `~undefined`, `~null`, `~true`, `~false` ([ref]) (Boshen)
- f73dc9e minifier: Constant fold `'x'.toString()` and `true.toString()` ([ref]) (Boshen)
- fd5af73 minifier: Minimize `Number` constructor ([ref]) (Boshen)
- 2f52f33 minifier: Minsize `!!!foo ? bar : baz` -> `foo ? baz : bar` ([ref]) (Boshen)
- ccdc039 minifier: Always put literals on the rhs of equal op `1==x` => `x==1` ([ref]) (Boshen)
- 39353b2 minifier: Improve minimizing conditionals ([ref]) (Cameron)
- c90fc16 minifier: Restore conditional minification and fix edge case ([ref]) (camc314)
- 6c8ee9f minifier: Remove last redundant `return` statement ([ref]) (Boshen)
- 51f4792 minifier: Minimize `foo ? foo : bar` and `foo ? bar : foo` ([ref]) (Boshen)
- 6e2ec17 minifier: Statement fusion switch cases; improved minimize exit poitns ([ref]) (Boshen)
- 574a242 minifier: Minimize all variants of `typeof x == 'undefined'` ([ref]) (Boshen)
- 2041477 minifier: Fold `if(x)return;y` -> `if(!x)y` ([ref]) (Boshen)
- 9c1afa4 minifier: Optional catch binding when catch param is unused ([ref]) (Boshen)
- 4a29845 minifier: Add `ConvertToDottedProperties` ([ref]) (Boshen)
- 2786dea minifier: Add `RemoveUnusedCode` ([ref]) (Boshen)
- cd274ee minifier: Minimize logical exprs ([ref]) (Cameron)
- 4ae15df minifier: Imprve more conditional expr minification with boolean lit ([ref]) (camc314)
- 3202b4f minifier: Imprve conditional expr minification with boolean lit ([ref]) (camc314)
- 3b45011 minifier: Handle conditional expr with boolean lit ([ref]) (camc314)
- 4c2059a minifier: Reverse negated conditional exprs ([ref]) (camc314)
- 4804933 minifier: Add `MinimizeExitPoints` and ExploitAssigns` boilerplate ([ref]) (Boshen)
- bf266e1 minifier: Try collapse conditional to logical or expr ([ref]) (Cameron)
- 06e1780 minifier: Improve `StatementFusion` ([ref]) (Boshen)
- 42e211a minifier: Only constant fold numbers when result is smaller ([ref]) (Boshen)
- d0de560 minifier: Change `NaN` to `f64::NAN` ([ref]) (Boshen)
- cef8eb8 minifier: Change `foo?.['bar']` to `foo?.bar` ([ref]) (翠 / green)
- 8149e34 minifier: Optional catch binding when es target >= es2019 ([ref]) (Boshen)
- fc43ec5 minifier: Fold `string.length` / `array.length` ([ref]) (sapphi-red)
- 29dc0dc minifier: Change `foo['bar']` -> foo.bar ([ref]) (Boshen)
- 3c5718d minifier: Fold `typeof foo == undefined` into `foo == undefined` when possible ([ref]) (翠 / green)
- f3a36e1 minifier: Fold `typeof foo != "undefined"` into `typeof foo < "u"` ([ref]) (翠 / green)
- 37c9959 minifier: Normalize `Infinity` into `f64::Infinity` ([ref]) (Boshen)
- 8fb71f5 minifier: Minify string `PropertyKey` ([ref]) (Boshen)
- 6615e1e minifier: Constant fold `instanceof` ([ref]) (翠 / green)
- 2b2a373 minifier: Minimize `a + 'b' + 'c'` -> `a + 'bc'` ([ref]) (Boshen)
- 213364a minifier: Minimize `if (x) if (y) z` -> `if (x && y) z` ([ref]) (Boshen)
- 6b51e6d minifier: Minimize `if(foo) bar else baz` -> `foo ? bar : baz` ([ref]) (Boshen)
- f615bfa minifier: Minimize `if (x) return; return 1` -> `return x ? void 0 : 1` ([ref]) (Boshen)
- f0b1ee5 minifier: Minimize `if(!x) foo()` -> `x || foo()` ([ref]) (Boshen)
- f8200a8 minifier: Minimize `if(foo) bar` -> `foo && bar` ([ref]) (Boshen)
- 72d9967 minifier: Add `Normalize` ast pass ([ref]) (Boshen)
- fef0b25 minifier: Collapse `var` into for loop initializer ([ref]) (Boshen)
- 2331ea8 minifier: `typeof foo === 'number'` => `typeof foo == 'number'` ([ref]) (Boshen)
- ad9a0a9 mininifier: Minimize variants of `a instanceof b == true` ([ref]) (Boshen)

### Bug Fixes

- 74572de ecmascript: Incorrect `to_int_32` value for Infinity ([ref]) (翠 / green)
- 5c63414 mangler: Keep exported symbols for `top_level: true` ([ref]) (翠 / green)
- 3c93549 minifier: Dce if statement should keep side effects and vars ([ref]) (Boshen)
- 52f88c0 minifier: Rotate associative operators to make it more idempotent ([ref]) (camc314)
- a80460c minifier: Correctly set `self.changed` when minimizing if stmts ([ref]) (camc314)
- d4ca8d4 minifier: `!!x` is not idempotent in `RemoveDeadCode` ([ref]) (Boshen)
- 357b61d minifier: Do not minify `Object.defineProperty` in sequence expressions ([ref]) (Boshen)
- 0efc845 minifier: `+0n` produces `TypeError` ([ref]) (Boshen)
- 7ce6a7c minifier: `a in b` has error throwing side effect ([ref]) (Boshen)
- 2f3a9dc minifier: Cannot transform property key `#constructor` ([ref]) (Boshen)
- c0a3dda minifier: `instanceof` has error throwing side effect ([ref]) (Boshen)
- 5516f7f minifier: Do not fold object comparisons ([ref]) (Boshen)
- cb098c7 minifier: Computed property key `prototype` cannot be changed ([ref]) (Boshen)
- 82ee77e minifier: Do not remove shadowned `undefined` in return statement ([ref]) (Boshen)
- f87da16 minifier: Do not fold literals in `-0 != +0` ([ref]) (Boshen)
- 62a2644 minifier: Handle arrow fn expressions correctly in `is_in_boolean_context` ([ref]) (camc314)
- d2f8eaa minifier: Fix panic in `peephole_minimize_conditions` ([ref]) (Boshen)
- a698def minifier: Fix incorrect return value for `(x ? true : y)` ([ref]) (Boshen)
- 56b7f13 minifier: Do not constant fold `0 instanceof F` ([ref]) (Boshen)
- 75d5f17 minifier: Minify string `PropertyKey` ([ref]) (sapphi-red)

### Documentation

- aaa009d minifier: Clarify assumptions for compressor ([ref]) (翠 / green)

### Refactor

- fb2acd8 minifier: Change minimize conditionals into a loop ([ref]) (Boshen)
- baaec60 minifier: Remove the buggy `??` transform ([ref]) (Boshen)
- 1c4658d minifier: Change ast passes order, `!in_fixed_loop` happen last ([ref]) (Boshen)
- 09f0f48 minifier: Remove the buggy `minimize_exit_points` implementation ([ref]) (Boshen)
- 9a5c66a minifier: Clean up ([ref]) (Boshen)
- 98f2b1c minifier: Clean up `peephole_substitute_alternate_syntax` ([ref]) (Boshen)
- fc662b7 minifier: Handle big int values later ([ref]) (Boshen)
- d16e598 minifier: Clean up `peephole_replace_known_methods` ([ref]) (Boshen)
- b8d26ea minifier: Move optional catch param to peephole_substitute_alternate_syntax ([ref]) (Boshen)
- 0845162 minifier: Clean up `ReplaceKnownMethods` (Boshen)
- 7c7f5d7 minifier: Clean up `peephole_fold_constants` (Boshen)
- bf0fbce minifier: Improve constant fold numbers ([ref]) (Boshen)
- 62f8fba minifier: Move all conditional minification logic to minimze_conditions ([ref]) (camc314)
- cfb51f2 minifier: Fuse ast passes ([ref]) (Boshen)
- bf9cafe minifier: Clean up `peephole_substitute_alternate_syntax` a little bit (Boshen)
- 75264ed minifier: Clean up `try_optimize_block` ([ref]) (Boshen)
- c22062b minifier: Cleanup peephole_minimize_conditions ([ref]) (Boshen)
- e594c39 minifier: Clean up `peephole_substitute_alternate_syntax.rs` ([ref]) (Boshen)

### Testing

- 3149fe0 minifier: Add anonymous function test case for logical expression to logical assignment compression ([ref]) (sapphi-red)
- 91b42de minifier: Enable some passing tests ([ref]) (camc314)
- 1fa5341 minifier: Port tests from ConvertToDottedPropertiesTest ([ref]) (sapphi-red)

## [0.44.0] - 2024-12-25

### Features

- 5397fe9 minifier: Constant fold `undefined?.bar` -> `undefined` ([ref]) (Boshen)
- 1932f1e minifier: Fold `foo === undefined || foo === null` ([ref]) (翠 / green)

### Bug Fixes

- b605baa minifier: Constant fold strings with tab char ([ref]) (Boshen)

### Refactor

- 8b54d89 minifier: Remove parens must happen on enter ([ref]) (Boshen)
- 7cb84f3 minifier: Only minify on ast node exit ([ref]) (Boshen)
- 77d845a minifier: Fuse DCE AST passes ([ref]) (Boshen)
- 6123f5e minifier: Fold statements on exit ([ref]) (Boshen)

## [0.42.0] - 2024-12-18

### Features

- db9e93b mangler: Mangle top level variables ([ref]) (翠 / green)
- 075bd16 minifier: Fold bitwise operation ([ref]) (翠 / green)

### Bug Fixes

- 4799471 minfier: Bigint bitwise operation only works with bigint ([ref]) (Boshen)
- de8a86e minifier: Incorrect minification in `try_fold_left_child_op` ([ref]) (翠 / green)

### Refactor

- 3858221 global: Sort imports ([ref]) (overlookmotel)
- 1314c97 minifier: Expose dce as an API instead of an option ([ref]) (Boshen)

### Styling

- 7fb9d47 rust: `cargo +nightly fmt` ([ref]) (Boshen)

## [0.40.0] - 2024-12-10

- ebc80f6 ast: [**BREAKING**] Change 'raw' from &str to Option<Atom> ([ref]) (Song Gao)

### Refactor


## [0.39.0] - 2024-12-04

- f2f31a8 traverse: [**BREAKING**] Remove unsound APIs ([ref]) (overlookmotel)

- b0e1c03 ast: [**BREAKING**] Add `StringLiteral::raw` field ([ref]) (Boshen)

### Features

- 97af341 minifier: Minify alternated one child if block ([ref]) (7086cmd)
- ac0d25c minifier: Minify one child if statement expression ([ref]) (Ethan Goh)

### Bug Fixes

- 896ff86 minifier: Do not fold if statement block with lexical declaration ([ref]) (Boshen)

### Performance

- c133693 minifier: Fuse ast passes ([ref]) (Boshen)

### Refactor

- 63a66cf minifier: Remove unused ast pass from DCE ([ref]) (Boshen)
- 625a5ba minifier: Improve ast passes ([ref]) (Boshen)

### Testing

- 9d6e14b ecmascript: Move tests to `oxc_minifier` due to cyclic dependency with `oxc_parser` ([ref]) (Boshen)

## [0.37.0] - 2024-11-21

### Features

- 39afb48 allocator: Introduce `Vec::from_array_in` ([ref]) (overlookmotel)

### Bug Fixes

- cf99be0 minifier: Do not compare bigint with object ([ref]) (7086cmd)

### Testing

- 0d6a66a minifier: Fix minimize condition tests ([ref]) (7086cmd)

## [0.36.0] - 2024-11-09

### Refactor

- a297765 minifier: Use `map` and `and_then` instead of let else ([ref]) (7086cmd)

## [0.35.0] - 2024-11-04

### Refactor

- 97caae1 minifier: Do not use `AstBuilder::*_from_*` methods ([ref]) (overlookmotel)
- 2c7ac29 minifier: Remove `Tri`, use `Option<bool>` instead ([ref]) (Boshen)

## [0.34.0] - 2024-10-26

### Features

- 4429754 ecmascript: Constant eval `null` to number ([ref]) (Boshen)
- fd57e00 ecmascript: Add abstract_relational_comparison to dce ([ref]) (Boshen)
- 8bcaf59 minifier: Late peeophole optimization ([ref]) (Boshen)
- 860cbca minifier: Implement folding simple arrow fns ([ref]) (camc314)
- c26020e minifier: Implement folding String.prototype.replaceAll ([ref]) (camc314)
- 50744f3 minifier: Implement folding String.prototype.replace ([ref]) (camc314)
- fccf82e minifier: Implement folding `substring` string fns ([ref]) (camc314)
- e6a5a1b minifier: Implement folding `charCodeAt` string fns ([ref]) (camc314)

### Bug Fixes

- a47c70e minifier: Fix remaining runtime bugs ([ref]) (Boshen)
- 686727f minifier: Reference read has side effect ([ref]) (Boshen)
- c658d93 minifier: Keep template literals with expressions ([ref]) (Boshen)

### Refactor

- 423d54c rust: Remove the annoying `clippy::wildcard_imports` ([ref]) (Boshen)

## [0.33.0] - 2024-10-24

### Features

- b4bc300 minifier: Improve folding block stmts ([ref]) (camc314)
- 34fe7c0 minifier: Dce meaningless labeled statements ([ref]) (7086cmd)

### Bug Fixes

- 2f6ad42 codegen: Print negative bigint `1n- -1n` correctly after constant folding ([ref]) (Boshen)
- ca79993 minifier: Do not dce object literals yet ([ref]) (Boshen)
- ec5a19b minifier: Do not remove binary expressions ([ref]) (Boshen)
- 22355f7 minifier: Do not remove `undefined` for destructuring patterns ([ref]) (Boshen)

### Refactor

- 8b25131 minifier: Binary operations use `ConstantEvaluation` ([ref]) (Boshen)

## [0.32.0] - 2024-10-19

### Features

- e5ed6a5 codegen: Print negative numbers ([ref]) (Boshen)
- 15c04e5 ecmascript: Add feature flag for constant evaluation (Boshen)
- e561880 ecmascript: Add constant_evaluation and side_effects code ([ref]) (Boshen)
- 3556062 ecmascript: Add `ConstantEvaluation` ([ref]) (Boshen)
- 39c2e66 ecmascript: Add `ToBigInt` and `StringToBigInt` ([ref]) (Boshen)
- 6f22538 ecmascript: Add `ToBoolean`, `ToNumber`, `ToString` ([ref]) (Boshen)
- 071e564 minifier: Finish implementing folding object expressions ([ref]) (camc314)
- 590925a minifier: Finish implementing folding array expressions ([ref]) (camc314)
- ef237cf minifier: Complete implementation of statement fusion ([ref]) (camc314)
- 97c8a36 minifier: Implement `collapse-variable-declarations` ([ref]) (dalaoshu)
- 096e590 minifier: Implement folding `charAt` string fns ([ref]) (camc314)
- e5a6f5d minifier: Implement converting template literals to strings ([ref]) (camc314)
- 14d0590 minifier: Implement folding of simple function calls (`Boolean`) ([ref]) (camc314)
- 7fbc7b6 minifier: Implement folding of simple function calls (`String`) ([ref]) (camc314)
- a4f57a4 minifier: Implement folding `indexOf` and `lastIndexOf` string fns ([ref]) (camc314)
- 3677ef8 minifier: Dce ExpressionStatements with no side effect ([ref]) (7086cmd)
- 06ea121 minifier: Fold for statement ([ref]) (7086cmd)
- a9544ae minifier: Partially implement minification for some known string methods ([ref]) (camc314)
- 9dc4ee9 minifier: Implement block stmt support for `StatementFusion` ([ref]) (camc314)
- ebbf77d minifier: Implement calculations for NumberValue ([ref]) (7086cmd)
- 97ac179 minifier: Arithmetic operations for infinity. ([ref]) (7086cmd)
- 13b0b0b minifier: Fold literal object constructors on window ([ref]) (dalaoshu)

### Bug Fixes

- 389d261 minifier: `~~` operator should only work on numbers ([ref]) (Boshen)
- 16bea12 minifier: Use `to_js_string()` instead of `fs64::to_string` ([ref]) (Boshen)
- a71e8a0 minifier: Preserve init variable declarations when removing `for` statements during DCE ([ref]) (magic-akari)

### Refactor

- 6d041fb ecmascript: Remove `NumberValue` ([ref]) (Boshen)
- 856cab5 ecmascript: Move ToInt32 from `oxc_syntax` to `oxc_ecmascript` ([ref]) (Boshen)
- f4cdc56 minifier: Use constant folding unary expression from `oxc_ecmascript` ([ref]) (Boshen)
- 67ad08a minifier: Unify `ValueType` ([ref]) (Boshen)
- bbca743 minifier: Move string methods to `oxc_ecmascript` ([ref]) (Boshen)
- 702c049 minifier: Move compress block to dce ([ref]) (7086cmd)
- 46a38c6 minifier: Remove allow `clippy::unused_self` ([ref]) (Boshen)
- 994b60b minifier: Use builtin get_number_value. ([ref]) (7086cmd)
- 435a89c oxc: Remove useless `allocator.alloc(program)` calls ([ref]) (Boshen)
- 1a90ec4 rust: Backport v1.82.0 changes to main branch first ([ref]) (Boshen)

### Testing

- c5deb32 minifier: Port the rest of tests ([ref]) (7086cmd)
- e59da61 minifier: Add all test cases for `collapse_variable_declarations` ([ref]) (dalaoshu)
- 73d6a4a minifier: Port all replace_known_methods tests. ([ref]) (7086cmd)

## [0.31.0] - 2024-10-08

- 020bb80 codegen: [**BREAKING**] Change to `CodegenReturn::code` and `CodegenReturn::map` ([ref]) (Boshen)

- 82ab689 transformer,minifier: [**BREAKING**] Move define and inject plugin from minifier to transformer ([ref]) (Boshen)

### Features

- e304e8c minifier: Minify exponential arithmetic operation. ([ref]) (7086cmd)
- f9ae70c minifier: Minify basic arithmetic calculations. ([ref]) (7086cmd)
- 4008afe minifier: Fold array and object constructors ([ref]) (camchenry)
- 115ccc9 minifier: Bitwise not in exceeded value. ([ref]) (7086cmd)
- ee6c850 minifier: Scaffold peephole replace known methods. ([ref]) (7086cmd)
- c32af57 minifier: Fold demical bitwise not for bigint. ([ref]) (7086cmd)
- 23b6464 minifier: Fold true / false comparison. ([ref]) (7086cmd)
- 585ccda minifier: Support subtraction assignment. ([ref]) (7086cmd)
- cca0034 minifier: Handle positive `NaN` and `Infinity`. ([ref]) (7086cmd)
- dac8f09 minifier: Minify unary plus negation. ([ref]) (7086cmd)
- 3b79e1b minifier: Evaluate bigint in fold constant ([ref]) (Boshen)
- 9e62396 syntax_operations: Add crate `oxc_ecmascript` ([ref]) (Boshen)

### Bug Fixes

- d953a6b minifier: Correct the reference link ([ref]) (dalaoshu)
- 37cbabb minifier: Should not handle the strict operation for bool comparison. ([ref]) (7086cmd)
- e29c067 minifier: Handle exceeded shifts. ([ref]) (7086cmd)

### Refactor

- ac5a23f minifier: Use ctx.ast.vec instead of Vec::new. ([ref]) (7086cmd)
- 1cee207 minifier: Some boilerplate work for PeepholeFoldConstants ([ref]) (Boshen)

### Testing

- 964d71e minifier: Add arithmetic tests for fold constants. ([ref]) (7086cmd)
- fcb4651 minifier: Enable null comparison with bigint. ([ref]) (7086cmd)

## [0.30.2] - 2024-09-27

### Features

- 60c52ba ast: Allow passing span to `void_0` method ([ref]) (Dunqing)

### Bug Fixes

- e0a8959 minifier: Compute `void number` as `undefined` ([ref]) (Boshen)

## [0.30.1] - 2024-09-24

### Features

- 5c323a2 minifier: Loop compressor passes ([ref]) (Boshen)

### Refactor

- 0a2f687 minifier: Move dce conditional expression to `RemoveDeadCode` ([ref]) (Boshen)

## [0.30.0] - 2024-09-23

### Features

- 9076dee minifier: Implement part of `StatementFusion` ([ref]) (Boshen)

### Bug Fixes

- 362c427 mangler,codegen: Do not mangle top level symbols ([ref]) (Boshen)

### Refactor

- 943bd76 minifier: Move tests to their src files ([ref]) (Boshen)
- cbaeea6 minifier: Clean up some tests ([ref]) (Boshen)
- 144611e minifier: Align ast pass names with closure compiler ([ref]) (Boshen)

## [0.29.0] - 2024-09-13

### Features

- 953fe17 ast: Provide `NONE` type for AST builder calls ([ref]) (overlookmotel)
- e968e9f minifier: Constant fold nullish coalescing operator ([ref]) (Boshen)
- 6bc13f6 minifier: Add `MinimizeConditions` pass ([ref]) (Boshen)

### Bug Fixes

- 8ff013a minifier: Handle dce CallExpression::callee ([ref]) (Boshen)

### Performance

- d18c896 rust: Use `cow_utils` instead ([ref]) (dalaoshu)

### Refactor

- 2890c98 minifier: Add tests for `remove_syntax` ([ref]) (Boshen)
- 9a9d8f6 minifier: Replace `self.ast` with `ctx.ast` ([ref]) (Boshen)
- 746f7b3 minifier: Align code with closure compiler ([ref]) (Boshen)
- 21e2df5 minifier: Replace `VisitMut` with `Traverse` for inject and define plugins ([ref]) (Boshen)

## [0.28.0] - 2024-09-11

- ee4fb42 ast: [**BREAKING**] Reduce size of `WithClause` by `Box`ing it ([ref]) (Boshen)

- 4a8aec1 span: [**BREAKING**] Change `SourceType::js` to `SourceType::cjs` and `SourceType::mjs` ([ref]) (Boshen)

- b060525 semantic: [**BREAKING**] Remove `source_type` argument from `SemanticBuilder::new` ([ref]) (Boshen)

### Features

- 68c3cf5 minifier: Fold `void 1` -> `void 0` ([ref]) (Boshen)
- c6bbf94 minifier: Constant fold unary expression ([ref]) (Boshen)
- 86256ea minifier: Constant fold `typeof` ([ref]) (Boshen)

### Bug Fixes

- b8f8dd6 minifier/replace_global_defines: Do not replace shadowed identifiers ([ref]) (Boshen)

### Performance


### Refactor

- 067f9b5 semantic: Introduce `IsGlobalReference` trait ([ref]) (Boshen)

## [0.27.0] - 2024-09-06

### Features

- ba4b68c minifier: Remove parenthesized expression for dce ([ref]) (Boshen)

## [0.25.0] - 2024-08-23

- 78f135d ast: [**BREAKING**] Remove `ReferenceFlag` from `IdentifierReference` ([ref]) (Boshen)

- c4c08a7 ast: [**BREAKING**] Rename `IdentifierReference::reference_flags` field ([ref]) (overlookmotel)

- d262a58 syntax: [**BREAKING**] Rename `ReferenceFlag` to `ReferenceFlags` ([ref]) (overlookmotel)

- ce4d469 codegen: [**BREAKING**] Remove const generic `MINIFY` ([ref]) (Boshen)

### Features

- 2b21be3 oxc_minifier: Define plugin with postfix wildcard ([ref]) (IWANABETHATGUY)

### Refactor

- 0f64d10 minifier: Remove duplicated helper `move_out_expression` ([ref]) (IWANABETHATGUY)
- b4407c4 oxc,mangler: `oxc` crate add mangler; mangler use options API (Boshen)

## [0.24.3] - 2024-08-18

### Bug Fixes

- 46cb1c1 minifier: Handle `Object.definedPropert(exports` for @babel/types/lib/index.js ([ref]) (Boshen)
- 81fd637 minifier: Do not fold `0 && (module.exports = {})` for `cjs-module-lexer` ([ref]) (Boshen)
- 879a271 minifier: Do not join `require` calls for `cjs-module-lexer` ([ref]) (Boshen)

## [0.24.2] - 2024-08-12

### Performance

- 504ac0b minifier: `InjectGlobalVariables` only add to `replaced_dot_defines` once for each ([ref]) (overlookmotel)
- 35f2742 minifier: Avoid repeated `Atom` creation in `InjectGlobalVariables` ([ref]) (overlookmotel)

## [0.24.1] - 2024-08-10

### Features

- c519295 minifier: Add `InjectGlobalVariables` plugin (`@rollup/plugin-inject`) ([ref]) (Boshen)

## [0.24.0] - 2024-08-08

### Features

- 229a0e9 minifier: Implement dot define for member expressions ([ref]) (camc314)

### Bug Fixes

- 94d3c31 minifier: Avoid removing function declaration from `KeepVar` ([ref]) (Boshen)
- bf43148 minifier: Do not `remove_syntax` in dead_code_elimination (Boshen)
- bf48c7f minifier: Fix `keep_var` keeping vars from arrow functions ([ref]) (Boshen)
- 9be29af minifier: Temporarily fix shadowed `undefined` variable ([ref]) (Boshen)
- e8b662a minifier: Various fixes to pass minifier conformance ([ref]) (Boshen)

### Performance

- 0f5e982 minifier: Only visit arrow expression after dropping `console.log` ([ref]) (Boshen)

### Refactor

- fbfd852 minifier: Add `NodeUtil` trait for accessing symbols on ast nodes ([ref]) (Boshen)
- e0832f8 minifier: Use `oxc_traverse` for AST passes ([ref]) (Boshen)
- 17602db minifier: Move tests and files around (Boshen)
- 3289477 minifier: Clean up tests ([ref]) (Boshen)
- e78cba6 minifier: Ast passes infrastructure ([ref]) (Boshen)

## [0.23.1] - 2024-08-06

### Features

- 229a0e9 minifier: Implement dot define for member expressions ([ref]) (camc314)

### Bug Fixes

- bf48c7f minifier: Fix `keep_var` keeping vars from arrow functions ([ref]) (Boshen)
- 9be29af minifier: Temporarily fix shadowed `undefined` variable ([ref]) (Boshen)
- e8b662a minifier: Various fixes to pass minifier conformance ([ref]) (Boshen)

### Performance

- 0f5e982 minifier: Only visit arrow expression after dropping `console.log` ([ref]) (Boshen)

### Refactor

- e78cba6 minifier: Ast passes infrastructure ([ref]) (Boshen)

## [0.23.0] - 2024-08-01

### Features

- a558492 codegen: Implement `BinaryExpressionVisitor` ([ref]) (Boshen)

### Bug Fixes

- 6a94e3f codegen: Fixes for esbuild test cases ([ref]) (Boshen)

## [0.22.0] - 2024-07-23

### Features

- 0deb027 minfier: Dce `if (xxx) else if (false) { REMOVE }` ([ref]) (Boshen)
- e33ec18 minifier: Compress `typeof foo == "undefined"` into `typeof foo > "u"` ([ref]) (Boshen)

### Bug Fixes

- 267f7c4 minifier: Skip `Object.defineProperty(exports, ...)` for `cjs-module-lexer` ([ref]) (Boshen)

## [0.21.0] - 2024-07-18

### Features

- 83c2c62 codegen: Add option for choosing quotes; remove slow `choose_quot` method ([ref]) (Boshen)
- 5d17675 mangler: Add debug mode ([ref]) (Boshen)
- e3e663b mangler: Initialize crate and integrate into minifier ([ref]) (Boshen)
- c818472 minifier: Dce conditional expression `&&` or `||` ([ref]) (Boshen)

### Bug Fixes

- e167ef7 codegen: Print parenthesis properly ([ref]) (Boshen)
- f144082 minifier: RemoveDeadCode should visit nested expression ([ref]) (underfin)

### Refactor

- 2c7bb9f ast: Pass final `ScopeFlags` into `visit_function` ([ref]) (overlookmotel)

## [0.20.0] - 2024-07-11

### Features

- 54cd04a minifier: Implement dce with var hoisting ([ref]) (Boshen)
- 44a894a minifier: Implement return statement dce ([ref]) (Boshen)

## [0.19.0] - 2024-07-09

- b936162 ast/ast_builder: [**BREAKING**] Shorter allocator utility method names. ([ref]) (rzvxa)

### Refactor


## [0.18.0] - 2024-07-09

- d347aed ast: [**BREAKING**] Generate `ast_builder.rs`. ([ref]) (rzvxa)

### Features

- c6c16a5 minifier: Dce all conditional expressions ([ref]) (Boshen)

## [0.17.1] - 2024-07-06

### Bug Fixes

- 719fb96 minifier: Omit dce `undefined` which can be a shadowed variable ([ref]) (Boshen)

## [0.17.0] - 2024-07-05

### Features

- 0da9dfb minifier: Add constant folding to remove dead code ([ref]) (Boshen)

### Bug Fixes

- aaac2d8 codegen: Preserve parentheses from AST instead calculating from  operator precedence ([ref]) (Boshen)

### Refactor

- edb557c minifier: Add a folder struct for constant folding ([ref]) (Boshen)

## [0.16.2] - 2024-06-30

### Performance

- 1eac3d2 semantic: Use `Atom<'a>` for `Reference`s ([ref]) (Don Isaac)

## [0.16.0] - 2024-06-26

- 6796891 ast: [**BREAKING**] Rename all instances of `BigintLiteral` to `BigIntLiteral`. ([ref]) (rzvxa)

### Features

- dd540c8 minifier: Add skeleton for ReplaceGlobalDefines ast pass ([ref]) (Boshen)
- f3c3970 minifier: Add skeleton for RemoveDeadCode ast pass ([ref]) (Boshen)

### Bug Fixes


### Refactor

- 8027b1e minifier: Change prepass to ast_passes::remove_parens ([ref]) (Boshen)

## [0.15.0] - 2024-06-18

- 5c38a0f codegen: [**BREAKING**] New code gen API ([ref]) (Boshen)

- 534242a codegen: [**BREAKING**] Remove `CodegenOptions::enable_typescript` ([ref]) (Boshen)

### Features

- 38a75e5 coverage: Improve codegen ([ref]) (Boshen)

### Bug Fixes

- 8f64d99 minifier: Respect `join_vars: false` option ([ref]) (mysteryven)

## [0.14.0] - 2024-06-12

### Refactor

- e90e6a2 minifier: Make `Prepass` `Copy` ([ref]) (overlookmotel)

## [0.13.4] - 2024-06-07

### Bug Fixes

- affb2c8 codegen: Print indentation before directive ([ref]) (Dunqing)

## [0.13.2] - 2024-06-03

### Features

- 0cdb45a oxc_codegen: Preserve annotate comment ([ref]) (IWANABETHATGUY)

## [0.13.1] - 2024-05-22

### Features

- e2dd8ac syntax: Export `is_reserved_keyword` and `is_global_object` method ([ref]) (Boshen)

## [0.13.0] - 2024-05-14

### Refactor

- 7e1fe36 ast: Squash nested enums ([ref]) (overlookmotel)
- a8af5de syntax: Move number related functions to number module ([ref]) (Boshen)

## [0.11.0] - 2024-03-30

### Refactor

- fc38783 ast: Add walk_mut functions ([ref]) (Ali Rezvani)
- d9b77d8 sourcemap: Change sourcemap name to take a reference ([ref]) (underfin)

## [0.10.0] - 2024-03-14

### Features

- 4f9dd98 span: Remove `From<String>` and `From<Cow>` API because they create memory leak ([ref]) (Boshen)

### Refactor
- cbc2f5f Remove unused dependencies ([ref]) (Boshen)- 8001b2f Make `CompactStr` immutable ([ref]) (overlookmotel)- 0646bf3 Rename `CompactString` to `CompactStr` ([ref]) (overlookmotel)

## [0.9.0] - 2024-03-05

### Refactor

- ef932a3 codegen: Clean up API around building sourcemaps ([ref]) (Boshen)
- 903f17c span: Move base54 method to mangler ([ref]) (Boshen)

## [0.8.0] - 2024-02-26

### Features

- 6b3b260 Codegen: Improve codegen ([ref]) (Andrew McClenaghan)
- e6d536c codegen: Configurable typescript codegen ([ref]) (Andrew McClenaghan)

### Refactor

- d08abc6 ast: S/NumberLiteral/NumericLiteral to align with estree (Boshen)
- e6b391a ast: S/ArrowExpression/ArrowFunctionExpression to align estree (Boshen)- a2c173d Remove `panic!` from examples ([ref]) (Boshen)- 70a0076 Remove global allocator from non-user facing apps ([ref]) (Boshen)

## [0.7.0] - 2024-02-09

### Refactor

- 1822cfe ast: Fix BigInt memory leak by removing it ([ref]) (Boshen)

## [0.6.0] - 2024-02-03

### Features

- 1ee6d8c codegen: Move string test to codegen ([ref]) (Wenzhe Wang)
- 18a58d4 minifier: Handle more expressions for side effects ([ref]) (Bradley Farias)

### Bug Fixes

- 29dc5e6 codegen: Add parenthesis in binary expression by precedence ([ref]) (Wenzhe Wang)

## [0.4.0] - 2023-12-08

### Features

- c6ad660 semantic: Support scope descendents starting from a certain scope. ([ref]) (Miles Johnson)

### Refactor

- 1a576f6 rust: Move to workspace lint table ([ref]) (Boshen)

## [0.3.0] - 2023-11-06

### Features

- e0ca09b codegen: Implement the basics of non-minifying codegen ([ref]) (Boshen)
- 809f050 codegen: Move minifying printer to codegen crate ([ref]) (Boshen)
- ef8aaa7 minifier: Re-enable mangler ([ref]) (Boshen)
- 14e1dac minifier: Reenable minifier tests ([ref]) (Boshen)
- f0029d5 minifier: Reenable mangler (Boshen)
- 55b2f03 minifier: Partially re-enable minifier ([ref]) (Boshen)
- 5b1e1e5 parser: TypeScript 5.2 ([ref]) (Cameron)
- 2e2b758 playground: Add transform and minify ([ref]) (Boshen)
- ce79bc1 transform_conformance: Move Formatter to codegen ([ref]) (Boshen)
- 678db1d transformer: ES2020 Nullish Coalescing Operator ([ref]) (Boshen)
- 0f72066 transformer: Finish 2016 exponentiation operator ([ref]) (Boshen)- 0e91044 Adjust the order of print semicolon ([ref]) (Wenzhe Wang)

### Refactor

- 4787220 ast: Clean up some methods (Boshen)
- 903854d ast: Fix the lifetime annotations around Vist and VisitMut ([ref]) (Boshen)
- db5417f clippy: Allow clippy::too_many_lines (Boshen)
- eaeb630 clippy: Allow struct_excessive_bools (Boshen)
- 801d78a minifier: Make the minifier api only accept an ast ([ref]) (Boshen)
- 110059f rust: Change `RefCell.clone().into_inner()` to `RefCell.get()` (Boshen)

## [0.2.0] - 2023-09-14

### Features

- 027a67d minifier: Constant addition expression folding ([ref]) (Don Isaac)
- e090b56 minifier: Initialize conditions folding ([ref]) (阿良仔)
- c5ff534 semantic: Add `node_id` to `Reference` ([ref]) (Makoto Tateno)

### Refactor

- 3516759 ast: Use `atom` for `Directive` and `Hashbang` ([ref]) (Yunfei He)

