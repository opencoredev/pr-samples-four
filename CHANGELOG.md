# Change log

<!---
  Do NOT edit this CHANGELOG.md file by hand directly, as it is automatically updated.

  Please add an entry file to the https://code.example.com/rubocop/rubocop/blob/master/changelog/
  named `{change_type}_{change_description}.md` if the new code introduces user-observable changes.

  See https://code.example.com/rubocop/rubocop/blob/master/CONTRIBUTING.md#changelog-entry-format for details.
-->

## master (unreleased)

## 1.81.7 (2025-10-31)

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop error for `Layout/HashAlignment` when `EnforcedStyle: with_fixed_indentation` is specified for `Layout/ArgumentAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Naming/PredicateMethod` when using an `in` pattern with empty parentheses body. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SoleNestedConditional` when using nested single line `if`. ([a contributor][])
* [[ref]]([ref]): Fix false positives in `Style/ConstantVisibility` when visibility is declared with multiple constants. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/FloatDivision` when using `Regexp.last_match` or nth reference (e.g., `$1`). ([a contributor][])
* [[ref]]([ref]): Handle non-specific issues with the Gemfile to allow fallback. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Naming/MethodName` when the first argument to `alias` contains interpolation. ([a contributor][])

## 1.81.6 (2025-10-21)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/SelfAssignment` when using `[]=` assignment with no arguments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ArrayIntersect` when `intersection(other).any?` is called without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix a crash when `Style/ConditionalAssignment` is configured with `assign_inside_conditional` and the conditional contains a multi-line regex. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantInterpolation` when using a one-line `=>` pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/EndlessMethod` when heredoc is used in method body. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/EndlessMethod` when the endless method would exceed the maximum line length. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Lint/EmptyInterpolation` when interpolation is inside a `%W` literal. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantFormat` false positive when a interpolated value is given to a specifier with a width or precision. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantFormat` handling control characters like `\n`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/Semicolon` when a method call using hash value omission without parentheses is terminated with a semicolon. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Security/JSONLoad` when `create_additions` is explicitly specified. ([a contributor][])

### Changes

* [[ref]]([ref]): Enhance `Lint::ConstantOverwrittenInRescue` cop to detect offenses within fully qualified constants. ([a contributor][])
* [[ref]]([ref]): Enhance `Lint/ConstantOverwrittenInRescue` cop to detect offenses within nested constants. ([a contributor][])
* [[ref]]([ref]): Change `Lint/ConstantOverwrittenInRescue` to detect any constant assignment. ([a contributor][])
* [[ref]]([ref]): Make `Style/LambdaCall` autocorrection contextual. ([a contributor][])

## 1.81.1 (2025-09-26)

### Bug fixes

* [[ref]]([ref]): Fix incorrect autocorrection for `Lint/DeprecatedOpenSSLConstant` when `Cipher` appears twice. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow multiline method chain for `Style/NumberedParameters` and `Style/ItBlockParameter` with `EnforcedStyle: allow_single_line` when the block itself is on a single line. ([a contributor][])

## 1.81.0 (2025-09-25)

### New features

* [[ref]]([ref]): Add `Style/ArrayIntersectWithSingleElement` cop. ([a contributor][])
* [[ref]]([ref]): Support `EnforcedStyleForMultiline: diff_comma` in `Style/TrailingCommaInArguments`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/NilComparison` cop when using the `var.==(nil)` and `var.===(nil)` syntax. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/ExplicitBlockArgument` when there are two methods that share the same implementation. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/NumberedParameters` and `Style/ItBlockParameter` when using multiline method chain with `EnforcedStyle: allow_single_line`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Layout/MultilineOperationIndentation` when using indented code on LHS of equality operator in modifier method definition. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Layout/EmptyLineBetweenDefs` for `AllowAdjacentOneLineDefs: false` and `DefLikeMacros` that take no block. ([a contributor][])
* [[ref]]([ref]): Fix false positives when `EnforcedStyle: allowed_in_returns` and `!!` appears across multiple lines in return position. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when parentheses are used around a one-line `rescue` expression as a condition. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantRegexpEscape` when an escaped variable sigil follows `#` (e.g., `/#\@foo/`, `/#\@@bar/`, `/#\$baz/`). ([a contributor][])
* [[ref]]([ref]): Fix false negative in `Layout/RescueEnsureAlignment` with a block whose send node is split over multiple lines. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantFormat` when the format string has a variable width that isn't given as a literal value. ([a contributor][])
* [[ref]]([ref]): Fix gemspec parsing error when `ParserEngine: parser_prism` is configured in a base config file. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/Void` when using a return value in assignment method definition. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantRegexpArgument` when using escaped single quote character. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/UnlessElse` when using `unless` with `then`. ([a contributor][])
* [[ref]]([ref]): Fix the built-in Ruby LSP add-on not restarting when config files (`.rubocop.yml`, `.rubocop_todo.yml`) change. ([a contributor][])
* [[ref]]([ref]): Fix the built-in Ruby LSP add-on not respecting `.rubocop` config file. ([a contributor][])
* [[ref]]([ref]): Fix the built-in Ruby LSP add-on getting in an irrecoverable state when the config is invalid on startup. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/LineLength` autocorrection from splitting a block if its receiver contains a heredoc. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ShadowedArgument` when assigning inside a `rescue` block. ([a contributor][])

### Changes

* [[ref]]([ref]): Add support for LSP `positionEncoding` `utf-8` and `utf-32`. ([a contributor][])

## 1.80.2 (2025-09-03)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/SafeNavigation` when using ternary expression with index access call with method chain. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` with unary operators and `yield`, `super`, or `defined?`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` with method calls taking argument without parentheses like `return (x y) if z`. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/StringConcatenation` when a double-quoted string contains escaped quotes and interpolation. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/StringConcatenation` when a single-quoted string contains interpolation like `'#{foo}'`. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Naming/PredicateMethod` allow the `initialize` method. ([a contributor][])

## 1.80.1 (2025-08-27)

### Bug fixes

* [[ref]]([ref]): Don't invalidate cache when `--display-time` option is used on the CLI. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantBegin` using `begin` with multiple statements without `rescue` or `ensure`. ([a contributor][])
* [[ref]]([ref]): Fix cop errors during autocorrect for the build in LSP when analyzing as Ruby 3.4. ([a contributor][])

### Changes

* [[ref]]([ref]): Fix false negative for `Layout/EndAlignment` when `end` is not on a separate line. ([a contributor][])

## 1.80.0 (2025-08-22)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/BitwisePredicate` when using `&` with LHS flags in conjunction with `==` for comparisons. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/For` with save navigation in the collection. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for regexp cops when `Lint/DuplicateRegexpCharacterClassElement` is enabled. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/UselessAssignment` when duplicate assignments appear in nested `if` branches inside a loop and the variable is used outside `while` loop. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Naming/MethodName` when an operator method is defined using a string. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when `do`...`end` block is wrapped in parentheses as a method argument. ([a contributor][])
* [[ref]]([ref]): Better hash access handling in `Style/SafeNavigation`. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Layout/EmptyLinesAfterModuleInclusion` when `include` does not have exactly one argument. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SafeNavigation` cop to preserve existing safe navigation in fixed code. ([a contributor][])
* [[ref]]([ref]): Follow module inclusion with nonzero args with an empty line. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/UselessAssignment` with `for` loops when the variable is referenced in the collection. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/RedundantCondition` with a parenthesised method call in the condition. ([a contributor][])

### Changes

* [[ref]]([ref]): Enhance `Lint/SelfAssignment` to handle indexed assignment with multiple arguments. ([a contributor][])
* [[ref]]([ref]): Exclude `AutoCorrect` and `Include` from configuration parameters. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantBegin` aware of `case` pattern matching. ([a contributor][])
* [[ref]]([ref]): Register array intersection size checks as offenses under `Style/ArrayIntersect`. ([a contributor][])
* [[ref]]([ref]): Support LSP `TextDocumentSyncKind.Incremental`. ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantBegin` to register `begin` blocks inside `if`, `unless`, `case`, `while` and `until` as redundant. ([a contributor][])

## 1.79.2 (2025-08-05)

### Bug fixes

* [[ref]]([ref]): Cache wasn't getting used when using parallelization. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Layout/EmptyLinesAroundClassBody` when a class body starts with a blank line and defines a multiline superclass. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLinesAroundArguments` with multiline strings that contain only whitespace. ([a contributor][])
* [[ref]]([ref]): Fix false-positive for `Layout/EmptyLinesAfterModuleInclusion` when inclusion is called with modifier. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/UselessAssignment` when duplicate assignments appear in `if` branch inside a loop and the variable is used outside `while` loop. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/MapToHash` when using `to_h` with block argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/MapToSet` when using `to_set` with block argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SafeNavigation` when ternary expression with operator method call with method chain. ([a contributor][])

### Changes

* [[ref]]([ref]): Register offense for parentheses around method calls with blocks in `Style/RedundantParentheses`. ([a contributor][])

## 1.79.1 (2025-07-31)

### Bug fixes

* [[ref]]([ref]): Fix wrong autocorrect for `Style/ArgumentsForwarding` when the method arguments contain `*`, `**` or `&`, and the method call contains `self` as the first argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Layout/EmptyLinesAfterModuleInclusion` when `prepend` is used with block methods. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when parentheses are used around a one-line `rescue` expression inside a ternary operator. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/UselessAssignment` when duplicate assignments in `if` branch inside a loop. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Lint/UselessAssignment` with `retry` in `rescue` branch. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when parentheses are used around a one-line `rescue` expression inside array or hash literals. ([a contributor][])
* [[ref]]([ref]): Fix LSP handling of URI-encoded paths with spaces. ([a contributor][])

### Changes

* [[ref]]([ref]): Enhance `Naming/MethodName` cop to detect offenses within `alias` and `alias_method` calls. ([a contributor][])
* [[ref]]([ref]): Add support for `||` to `Lint/LiteralAsCondition`. ([a contributor][])

## 1.79.0 (2025-07-24)

### New features

* [[ref]]([ref]): Add new cop `Layout/EmptyLinesAfterModuleInclusion`. ([a contributor][])
* [[ref]]([ref]): Enhance `Naming/MethodName` cop to detect offenses within `Data` members. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/ParallelAssignment` when a lambda with parallel assignment is used on the RHS. ([a contributor][])
* [[ref]]([ref]): Fix comment duplication bug in `Style/AccessorGrouping` separated autocorrect. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAssignment` when the assignment is inside a loop body. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantParentheses` when using parentheses around a `rescue` expression on a one-line. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/AccessModifierDeclarations` when using a grouped access modifier declaration. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SingleLineMethods` when defining a single-line singleton method. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/SingleLineMethods` when a single-line method definition contains a modifier. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/MethodName` cop false positives with `define_method` and operator names. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/PredicateMethod` ignoring the implicit `nil` from missing `else` branches. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ItBlockParameter` cop error on `always` style and missing block body. ([a contributor][])
* [[ref]]([ref]): Update `Lint/RequireRangeParentheses` to not register false positives when range elements span multiple lines. ([a contributor][])
* [[ref]]([ref]): Update `Style/SoleNestedConditional` to properly correct assignments within `and`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `tsort` gem to runtime dependency for Ruby 3.5-dev. ([a contributor][])
* [[ref]]([ref]): Expand the scope of `Style/ItAssignment` to consider all local variable and method parameter names. ([a contributor][])
* [[ref]]([ref]): Change `Layout/SpaceAroundKeyword` to offend for missing whitespace between `return` and opening parenthesis. ([a contributor][])
* [[ref]]([ref]): Make `Layout/SpaceAroundOperators` aware of alternative and as pattern matchings. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantSafeNavigation` aware of builtin convert methods `to_s`, `to_i`, `to_f`, `to_a`, and `to_h`. ([a contributor][])
* [[ref]]([ref]): Add `InferNonNilReceiver` config to `Lint/RedundantSafeNavigation` to check previous code paths if the receiver is non-nil. ([a contributor][])
* [[ref]]([ref]): Offend `array1.any? { |elem| array2.member?(elem) }` and `array1.none? { |elem| array2.member?(elem) }` in `Style/ArrayIntersect`. ([a contributor][])

## 1.78.0 (2025-07-08)

### New features

* [[ref]]([ref]): Enhance `Naming/MethodName` cop to detect offenses within `define_method` calls. ([a contributor][])
* [[ref]]([ref]): Enhance `Naming/MethodName` cop to handle offenses within `Struct` members. ([a contributor][])
* [[ref]]([ref]): Enhance `Security/Eval` cop to detect `Kernel.eval` calls. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix autocorrect code for `Style/HashConversion` to avoid syntax error. ([a contributor][])
* [[ref]]([ref]): Avoid requiring parentheses for `Style/SingleLineMethods`. ([a contributor][])
* [[ref]]([ref]): Fix bug where specifying `--format` disables parallelization. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/DuplicateMethods` cop when self-alias trick is used. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/LiteralAsCondition` when a literal is used inside `||` in `case` condition. ([a contributor][])
* [[ref]]([ref]): Fix additional autocorrection errors in `Style/HashConversion` for nested `Hash[]` calls. ([a contributor][])
* [[ref]]([ref]): Honor --config options on server mode. ([a contributor][])
* [[ref]]([ref]): Fix the following incorrect autocorrect for `Lint/RedundantTypeConversion` when using parentheses with no arguments or any arguments. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/ItBlockParameter` when using a single numbered parameter after multiple numbered parameters in a method chain. ([a contributor][])
* [[ref]]([ref]): Move pending cops warning out of ConfigLoader. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `WaywardPredicates` config to `Naming/PredicateMethod` to handle methods that look like predicates but aren't. ([a contributor][])

## 1.77.0 (2025-06-20)

### New features

* [[ref]]([ref]): Add new `Gemspec/AttributeAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Allow long fully-qualified namespace strings to exceed max length. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/CollectionQuerying`. ([a contributor][])
* [[ref]]([ref]): Add new `DefaultToNil` option to `Style/FetchEnvVar` cop. ([a contributor][])
* [[ref]]([ref]): Enhance `Gemspec/RequireMFA` cop autocorrect to insert MFA directive after last `metadata` assignment. ([a contributor][])
* [[ref]]([ref]): Enhance `Layout/SpaceInsideArrayLiteralBrackets` cop to analyze nested constant patterns. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/HashConversion` when using nested `Hash[]`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SoleNestedConditional` when autocorrecting nested if/unless/if. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeBrackets` when call desugared `Hash#[]` to lvar receiver with a space around the dot. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when assigning a parenthesized one-line `in` pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantSelf` when receiver and lvalue have the same name in or-assignment. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/SelfAssignment` to allow inline RBS comments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MethodCallWithArgsParentheses` false positive on forwarded keyword argument with additional arguments. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection syntax error for multiline expressions in `Style/RedundantParentheses`. ([a contributor][])

### Changes

* [[ref]]([ref]): Update `Naming/PredicateMethod` to consider negation (`!`/`not`) as boolean values. ([a contributor][])
* [[ref]]([ref]): Update `Naming/PredicateMethod` to treat returned predicate method calls as boolean values. ([a contributor][])

## 1.76.2 (2025-06-17)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/EmptyInterpolation` when using a boolean literal inside interpolation. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessDefaultValueArgument` when `fetch` call without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ConditionalAssignment` cop when using one-line branches. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when using parenthesized one-line pattern matching in endless method definition. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantSelf` when local variable assignment name is used in nested `if`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Lint/SafeNavigationChain` when a safe navigation is used on the left-hand side of a `-` operator when inside an array. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `AllowedPatterns` and `AllowBangMethods` configuration to `Naming/PredicateMethod`. ([a contributor][])
* [[ref]]([ref]): Register operator expression range boundaries as offenses in `Lint/AmbiguousRange`. ([a contributor][])
* [[ref]]([ref]): Offend access modifiers used on top-level in `Lint/UselessAccessModifier`. ([a contributor][])
* [[ref]]([ref]): Register conditions wrapped in parentheses as offenses in `Style/MinMaxComparison`. ([a contributor][])

## 1.76.1 (2025-06-09)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/EmptyInterpolation` when using primitives in interpolation. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SafeNavigation` when using ternary expression with index access call. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SafeNavigation` when using ternary expression with operator method call. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantArrayFlatten` when `Array#join` is used with an argument other than the default `nil`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when using one-line `in` pattern matching in operator. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/PredicateMethod` cop error on empty parentheses method body. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SafeNavigation` cop error on indexed assignment in ternary expression. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SafeNavigation` invalid autocorrection on double colon method call. ([a contributor][])

## 1.76.0 (2025-06-04)

### New features

* [[ref]]([ref]): Add new `Naming/PredicateMethod` cop to check that predicate methods end with `?` and non-predicate methods do not. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyStringInsideInterpolation` cop. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/RedundantArrayFlatten`. ([a contributor][])
* [[ref]]([ref]): Add new cop `Lint/UselessOr`. ([a contributor][])
* [[ref]]([ref]): Enhance `Gemspec` department cops to detect offenses if specification variable is `it` or a numbered parameter. ([a contributor][])
* [[ref]]([ref]): Add new cop `Lint/UselessDefaultValueArgument`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when using a one-line `rescue` expression as a method argument. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when using one-line pattern matching. ([a contributor][])
* [[ref]]([ref]): False negatives in `Style/SafeNavigation` when a ternary expression is used in a method argument. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/LiteralAsCondition` autocorrect when branches of a condition have comments. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `EnforcedStyle: allow_single_line` as the default to `Style/ItBlockParameter`. ([a contributor][])
* [[ref]]([ref]): Disable `Lint/ShadowingOuterLocalVariable` by default. ([a contributor][])
* [[ref]]([ref]): Recognize inequation (`!=`) in `Lint/IdentityComparison`. ([a contributor][])

## 1.75.8 (2025-05-28)

### Bug fixes

* [[ref]]([ref]): Fix `Lint/FloatComparison` cop to detect floating-point number comparisons in `case` statements. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantFormat` with invalid format arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/DefWithParentheses` when using endless method definition with empty parentheses and a space before `=`. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop error for `EnforcedStyle: with_fixed_indentation` of `Layout/ArgumentAlignment` and `EnforcedStyle: consistent` of `Layout/FirstArgumentIndentation` and `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EmptyLinesAroundAccessModifier` cop error on trailing access modifier. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/DuplicateMethods` cop error on `to` option is dynamically generated and `prefix` is enabled. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrection for `Style/MapToHash` with destructuring argument. ([a contributor][])
* [[ref]]([ref]): Modify condition for `rubocop:todo` EOL comment. ([a contributor][])

## 1.75.7 (2025-05-21)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/IfUnlessModifierOfIfUnless` when using nested modifier. ([a contributor][])
* [[ref]]([ref]): Fix negatives for `Layout/SpaceBeforeBrackets` when using space between method argument parentheses and left bracket. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Layout/SpaceBeforeBrackets` when using space between receiver and left brackets, and a space inside left bracket. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessModifierDeclarations` cop error on semicolon after modifier. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessModifierDeclarations` cop error on symbol modifier without surrounding scope. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessModifierDeclarations` cop false positives when there are no method definitions and style is `inline`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UselessAssignment` cop error when using nested assignment with splat. ([a contributor][])

### Changes

* [[ref]]([ref]): Enhance `Gemspec/DuplicatedAssignment` cop to detect duplicated indexed assignment. ([a contributor][])
* [[ref]]([ref]): Recognize `prefix` argument for `delegate` method in `Lint/DuplicateMethods`. ([a contributor][])

## 1.75.6 (2025-05-15)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/MultilineIfModifier` when using nested modifier. ([a contributor][])
* [[ref]]([ref]): Change `nil` representation in todo file comments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when variables are assigned using unary operator in chained assignment and remain unreferenced. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/StringConcatenation` when using implicit concatenation with string interpolation. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SoleNestedConditional` when using nested `if` and `not` in condition. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceInsideArrayLiteralBrackets` cop error on array pattern without brackets. ([a contributor][])
* [[ref]]([ref]): Fix `Style/PercentQLiterals` cop error on Unicode escape sequence. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Style/ComparableBetween` as unsafe. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DuplicateMethods` aware of Active Support's `delegate` method. ([a contributor][])
* [[ref]]([ref]): Make `Style/IfUnlessModifier` allow endless method definition in the `if` body. ([a contributor][])

## 1.75.5 (2025-05-05)

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop error for `Layout/SpaceAfterSemicolon` with `Layout/SpaceBeforeSemicolon` when a sequence of semicolons appears. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/ArrayLiteralInRegexp` cop error on empty interpolation. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect issue in `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ArgumentsForwarding` when using anonymous block argument forwarding to a method with a block. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/LeadingCommentSpace` to allow splitting long inline RBS comment signatures across multiple lines. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/LiteralAsCondition` cop error on `if` without body. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Void` cop error on nested empty `begin`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IdenticalConditionalBranches` cop failure in case of `if` node with implicit `then`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MethodCallWithArgsParentheses` cop error on complex numbers when `EnforcedStyle` is set to `omit_parentheses`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/TrailingCommaInArguments` cop error if `EnforcedStyleForMultiline` is set to `comma`. ([a contributor][])

### Changes

* [[ref]]([ref]): `Layout/SpaceInsideArrayLiteralBrackets` make aware of array pattern matching. ([a contributor][])
* [[ref]]([ref]): `Layout/SpaceInsideHashLiteralBraces` make aware of hash pattern matching. ([a contributor][])

## 1.75.4 (2025-04-28)

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop error for `Lint/BooleanSymbol` when using the rocket hash syntax with a boolean symbol key. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ComparableBetween` when comparing the value with itself. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SafeNavigation` when the RHS of `&&` is a complex `||` expression composed of `&&` conditions. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ArgumentsForwarding` when using default positional arg, keyword arg, and block arg in Ruby 3.1. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when parens around basic conditional as the second argument of a parenthesized method call. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when parens around unparenthesized method call as the second argument of a parenthesized method call. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/LiteralAsCondition` autocorrect when a literal is the condition of an elsif followed by an else. ([a contributor][])
* [[ref]]([ref]): Make `Style/TrailingCommaInArguments` cop aware of trailing commas in `[]` method call. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassAndModuleChildren` cop error on tab-intended compactable modules. ([a contributor][])

### Changes

* [[ref]]([ref]): Enable `Lint/CircularArgumentReference` on Ruby 3.4. ([a contributor][])

## 1.75.3 (2025-04-22)

### Bug fixes

* [[ref]]([ref]): Allow RuboCop to inspect hidden directories if they are explicitly provided. ([a contributor][])
* [[ref]]([ref]): Allow writing RBS::Inline annotation `#:` after end keyword in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLineAfterGuardClause` when calling a method on the result of a single-line `if` with `return`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when using parens around singleton method body. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `EnforcedStyleForMultiline: diff_comma` of `Style/TrailingCommaInArrayLiteral` and `Style/TrailingCommaInHashLiteral` when trailing comma with comment. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Style/RedundantParentheses` when using some operator methods with a parenthesized argument. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/MultilineOperationIndentation` cop error on `indexasgn` node without arguments. ([a contributor][])
* [[ref]]([ref]): Fix redundant current directory prefix regexp. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassAndModuleChildren` cop error on one-liner class definition and nested enforced style. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ConditionalAssignment` cop error on one-line if-then-else. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ConditionalAssignment` cop error on indexed assignment without arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantLineContinuation` cop error on multiline assignment with line continuation. ([a contributor][])
* [[ref]]([ref]): Fix error for `Style/SafeNavigation` with longer `&&` chain (e.g. `a && a.b && a.b.c`). ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrection for `Style/MapIntoArray` when using `push` or `append` with hash argument without braces. ([a contributor][])

### Changes

* [[ref]]([ref]): Register offenses for redundant parens around method arguments for `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): Prefer `References` over `Reference` in cop configs. ([a contributor][])

## 1.75.2 (2025-04-03)

### Changes

* [[ref]]([ref]): Update `Lint/RedundantTypeConversion` to register an offense for `to_json.to_s`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error when using ERB templated config YAML with server mode. ([a contributor][])
* [[ref]]([ref]): Do not emit a warning for a zero-sized file while checking if it is executable. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Lint/DeprecatedOpenSSLConstant` cipher constant argument is not `cbc`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/RedundantCondition` when true is used as the true branch and the condition takes arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/ReturnInVoidContext` when returning inside `define_method` or a nested singleton method. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ConditionalAssignment` cop error on dynamic string node in branch. ([a contributor][])
* [[ref]]([ref]): Fix `Style/FrozenStringLiteralComment` cop errors on emacs-styled magic comment. ([a contributor][])

## 1.75.1 (2025-03-26)

### Changes

* [[ref]]([ref]): Rename `EnforcedStyle: allow_named_parameter` to `EnforcedStyle: only_numbered_parameters` in `Style/ItBlockParameter`. ([a contributor][])

## 1.75.0 (2025-03-26)

### New features

* [[ref]]([ref]): Add new `Style/HashFetchChain` cop to detect chained `fetch` calls that can be replaced with a single call to `dig`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ItBlockParameter` cop. ([a contributor][])
* [[ref]]([ref]): Enable reusable Prism parse result for Ruby LSP add-on. ([a contributor][])
* [[ref]]([ref]): Support `it` block parameter in `Layout` cops. ([a contributor][])
* [[ref]]([ref]): Support `it` block parameter in `Lint` cops. ([a contributor][])
* [[ref]]([ref]): Support `it` block parameter in `Metrics` cops. ([a contributor][])
* [[ref]]([ref]): Support `it` block parameter in `Style` cops. ([a contributor][])
* [[ref]]([ref]): Support `TargetRubyVersion: 3.5` (experimental). ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/HashFetchChain` when no arguments are given to `fetch`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Layout/MultilineMethodParameterLineBreaks` when class method definitions are used. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Layout/LineLength` when autocorrecting class method definitions. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop between `Layout/SpaceAroundOperators` and `Layout/HashAlignment` with `EnforcedHashRocketStyle` being an array containing `table`. ([a contributor][])
* [[ref]]([ref]): Fix handling of long heredoc lines with SplitStrings enabled. ([a contributor][])
* [[ref]]([ref]): Fix `InternalAffairs/RedundantDescribedClassAsSubject` cop error on missing `describe`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Lint/ShadowingOuterLocalVariable` when block local variable is used inside a condition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAssignment` when a variable is reassigned in a different branch. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrections for `Style/SoleNestedConditional`. ([a contributor][])
* [[ref]]([ref]): Fix comment autocorrection for `Style/IfInsideElse`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `does` as a forbidden prefix to `Naming/PredicateName`. ([a contributor][])
* [[ref]]([ref]): Add `ForbiddenIdentifiers` and `ForbiddenPatterns` config options to `Naming/MethodName` cop. ([a contributor][])
* [[ref]]([ref]): Add support for `Array#intersection` to `Style/ArrayIntersect`. ([a contributor][])
* [[ref]]([ref]): Allow cop renames to trigger warnings instead of fatal errors. ([a contributor][])
* [[ref]]([ref]): Use the `prism` translation layer to analyze Ruby 3.4+ by default. ([a contributor][])
* [[ref]]([ref]): Change `Style/RedundantParentheses` to offend parentheses for chained `&&` expressions. ([a contributor][])
* [[ref]]([ref]): Add `AllowConsecutiveConditionals` setting to `Style/Next` to allow consecutive conditional statements. ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantFormat` to register offenses when the only argument to `format` or `sprintf` is a constant. ([a contributor][])

## 1.74.0 (2025-03-13)

### New features

* [[ref]]([ref]): Adds new cop `Style/ComparableBetween`. ([a contributor][])
* [[ref]]([ref]): Allow writing steep annotation to method definition for `Style/CommentedKeyword`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/SharedMutableDefault` when `capacity` keyword argument is used. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/DoubleNegation` when calling `define_method`/`define_singleton_method` with a numblock. ([a contributor][])
* [[ref]]([ref]): Fix false alarm for config obsoletion. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/ReturnInVoidContext` when returning out of a block. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/UselessConstantScoping` for constants defined in `class << self`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/NonLocalExitFromIterator` with numblocks. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantCurrentDirectoryInPath` when using a complex current directory path in `require_relative`. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Lint/LiteralAsCondition` when the literal is followed by `return`, `break`, or `next`. ([a contributor][])
* [[ref]]([ref]): Fix some false positives for `Style/MethodCallWithArgsParentheses` with `EnforcedStyle: omit_parentheses` style and numblocks. ([a contributor][])
* [[ref]]([ref]): Fix sporadic errors about `rubocop-rails` or `rubocop-performance` extraction, even if they are already part of the Gemfile. ([a contributor][])
* [[ref]]([ref]): Prevent redundant plugin loading when a duplicate plugin is specified in an inherited config. ([a contributor][])
* [[ref]]([ref]): Update `Lint/RedundantCopDisableDirective` to register an offense when cop names are given with improper casing. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/RescueModifier` when using parallel assignment and the right-hand-side is not a bracketed array. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `EnforcedStyleForClasses` and `EnforcedStyleForModules` configuration options to `Style/ClassAndModuleChildren`. ([a contributor][])
* [[ref]]([ref]): Add `Mode: conservative` configuration to `Style/FormatStringToken` to make the cop only register offenses for strings given to `printf`, `sprintf`, `format`, and `%`. ([a contributor][])
* [[ref]]([ref]): Allow `TLS1_1` and `TLS1_2` by default in `Naming/VariableNumber` to accommodate OpenSSL version parameter names. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantTypeConversion` aware of redundant `to_d`. ([a contributor][])

## 1.73.2 (2025-03-04)

### Bug fixes

* [[ref]]([ref]): Fix incorrect disabling of departments when inheriting configuration. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/InverseMethods` when using `any?` or `none?` with safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantCondition` when a variable or a constant is used. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantFreeze` when calling methods that produce frozen objects with numblocks. ([a contributor][])
* [[ref]]([ref]): Fix `end pattern with unmatched parenthesis: / (RegexpError)` on Ruby 3.2.0. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/KeywordParametersOrder` when the arguments are on multiple lines and contain comments. ([a contributor][])

### Changes

* [[ref]]([ref]): Update autocorrection for `Lint/EmptyConditionalBody` to be safe. ([a contributor][])

## 1.73.1 (2025-02-27)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/MixedCaseRange` when `/[[ ]]/` is used. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Lint/EmptyConditionalBody` when assigning to a variable with only a single branch. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantCondition` when using when true is used as the true branch and the condition is not a predicate method. ([a contributor][])
* [[ref]]([ref]): Fix false positive with `Layout/ClosingParenthesisIndentation` when first parameter is a hash. ([a contributor][])
* [[ref]]([ref]): Fix writing generics type of rbs-inline annotation for nested class in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/LiteralAsCondition` acting on the right hand side of && nodes. ([a contributor][])

## 1.73.0 (2025-02-26)

### New features

* [[ref]]([ref]): Add `require_always` option to `Style/EndlessMethod`. ([a contributor][])
* [[ref]]([ref]): Add `require_single_line` option to `Style/EndlessMethod`. ([a contributor][])
* [[ref]]([ref]): Introduce EnforcedStyleForMultiline "diff_comma". ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for plugins when not running RuboCop through Bundler. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Style/RedundantSelfAssignment` when the method receives a block. ([a contributor][])
* [[ref]]([ref]): Fix false positives for regex cops when `Lint/MixedCaseRange` is enabled. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/Void` when using operator method call without argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/TrivialAccessors` with `instance_eval` and numblocks. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/EndlessMethod` when using setter method definitions. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for `Layout/LineLength` with interpolated strings when not on the first line. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop between `Layout/EmptyLinesAroundAccessModifier` and `Layout/EmptyLinesAroundBlockBody` with `EnforcedStyle: no_empty_lines`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessorGrouping` with constants. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantFormat` for annotated template strings with missing hash keys. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantFormat` when given double-splatted arguments. ([a contributor][])
* [[ref]]([ref]): Don't offer autocorrect for `Style/StringConcatenation` when numblocks are used. ([a contributor][])
* [[ref]]([ref]): Don't consider `require 'pp'` to be redundant for `Lint/RedundantRequireStatement`. ([a contributor][])
* [[ref]]([ref]): Update `Style/HashExcept` and `Style/HashSlice` to not register an offense if selecting over the hash value. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `ForbiddenNames` configuration to `Naming/VariableName` to specify names that are forbidden. ([a contributor][])
* [[ref]]([ref]): Add partial autocorrect support to `Lint/LiteralAsCondition` cop to check for redundant conditions. ([a contributor][])
* [[ref]]([ref]): Allow merging of configured arrays and non-arrays. ([a contributor][])
* [[ref]]([ref]): Add `Reference` to common params. ([a contributor][])
* [[ref]]([ref]): Update `Lint/RedundantTypeConversion` to not register an offense when given a constructor with `exception: false`. ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantCondition` cop to detect conditional expressions where the true branch is `true` and suggest replacing them with a logical OR. ([a contributor][])

## 1.72.2 (2025-02-17)

### Bug fixes

* [[ref]]([ref]): Fix exclusion of relative paths in plugin's `AllCops: Exclude` as expected. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantFormat` when a template argument is used without keyword arguments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantFormat` when numeric placeholders is used in the template argument. ([a contributor][])
* [[ref]]([ref]): Fix `ArgumentError` related to two deprecated `AllowedPattern` APIs. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessConstantScoping` when multiple assigning to constants after `private` access modifier. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/UselessConstantScoping` when a constant is used after `private` access modifier with arguments. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Style/RedundantFormat` as unsafe autocorrect. ([a contributor][])

## 1.72.1 (2025-02-15)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/RedundantParentheses` when a different expression appears before a range literal. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/RedundantTypeConversion` when passing block arguments when generating a Hash or a Set. ([a contributor][])

### Changes

* [[ref]]([ref]): Extension plugin is loaded automatically with `require 'rubocop/rspec/support'. ([a contributor][])

## 1.72.0 (2025-02-14)

### New features

* [[ref]]([ref]): Add new `Lint/CopDirectiveSyntax` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/SuppressedExceptionInNumberConversion` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RedundantTypeConversion` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UselessConstantScoping` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantFormat` cop to check for uses of `format` or `sprintf` with only a single string argument. ([a contributor][])
* [[ref]]([ref]): Add new `InternalAffairs/LocationExists` cop to check for code that can be replaced with `Node#loc?` or `Node#loc_is?`. ([a contributor][])
* [[ref]]([ref]): Make server mode detect local paths in .rubocop.yml under `inherit_from` and `require` for automatically restart. ([a contributor][])
* [[ref]]([ref]): `Naming/PredicateName`: Optionally use Sorbet to detect predicate methods. ([a contributor][])
* [[ref]]([ref]): Support RuboCop extension plugin. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when chaining `[]` method calls. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when `[]` method is called with variable or constant receivers. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when handling range literals with redundant parentheses. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Layout/EmptyLinesAroundMethodBody` for endless methods. ([a contributor][])
* [[ref]]([ref]): Fix false positive for format specifier with non-numeric precision. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/FormatParameterMismatch` when the width value is interpolated. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/BlockAlignment` for blocks that are the body of an endless method. ([a contributor][])
* [[ref]]([ref]): Fix undefined method Logger when processing watched file notifications. ([a contributor][])
* [[ref]]([ref]): Make the language_server-protocol dependency version stricter. ([a contributor][])

## 1.71.2 (2025-02-04)

### Bug fixes

* [[ref]]([ref]): Fix an error `Layout/ElseAlignment` when `else` is part of a numblock. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAssignment` when assigning in branch and block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/Void` when `each` numblock with conditional expressions that has multiple statements. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/ExplicitBlockArgument` when using arguments of `zsuper` in method definition. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EachWithObject` cop error in case of single block argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UnmodifiedReduceAccumulator` when omitting the accumulator in a nested numblock. ([a contributor][])

## 1.71.1 (2025-01-31)

### Bug fixes

* [[ref]]([ref]): Add the missing `include RuboCop::RSpec::ExpectOffense` in rubocop/rspec/support.rb. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/AmbiguousBlockAssociation` with numblocks. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/ConstantDefinitionInBlock` with numblocks. ([a contributor][])
* [[ref]]([ref]): Register an offense for `Naming/BlockForwarding` and `Style/ArgumentsForwarding` with Ruby >= 3.4 when the block argument is referenced inside a block. This was previously disabled because of a bug in Ruby 3.3.0. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/EmptyLineBetweenDefs` with `DefLikeMacros` and numblocks. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantParentheses` with numblocks. ([a contributor][])
* [[ref]]([ref]): Fix a false positive `Style/AccessModifierDeclarations` when using access modifier in a numblock. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/AssignmentInCondition` when assigning in numblocks. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Layout/RedundantLineBreak` when using numbered block parameter. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SuperArguments` when calling super in a numblock. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UnreachableCode` with `instance_eval` numblock. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantSelfAssignment` when assigning to attribute of `self`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/HashExcept` and `Style/HashSlice` when checking for inclusion with a range. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Layout/ExtraSpacing` with `ForceEqualSignAlignment: true` for endless methods. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IdenticalConditionalBranches` autocorrect when condition is inside assignment. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/SingleLineBlockChain` with numblocks. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/SoleNestedConditional` when using numblocks. ([a contributor][])

## 1.71.0 (2025-01-22)

### New features

* [[ref]]([ref]): Add new `Lint/ArrayLiteralInRegexp` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HashSlice` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/FrozenStringLiteralComment` when using the frozen string literal magic comment in Active Admin's arb files. ([a contributor][])
* [[ref]]([ref]): Add `rubocop_cache` to the path given by `--cache-root` when pruning cache. ([a contributor][])
* [[ref]]([ref]): Fix department disable/enable comments enabling the cop for the whole file even if that file is excluded by the cop. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/OutOfRangeRegexpRef` when matching with `match` using safe navigation. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/BlockDelimiters` when using brace blocks as conditions under `EnforcedStyle: semantic`. ([a contributor][])
* [[ref]]([ref]): Fix false negative on `Style/RedundantLineContinuation` when the continuation is preceded by an interpolated string. ([a contributor][])
* [[ref]]([ref]): Fix false negative on `Style/RedundantLineContinuation` when the continuation is followed by a percent array. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/RedundantLineContinuation` when the ruby code ends with a commented continuation. ([a contributor][])
* [[ref]]([ref]): Fix invalid autocorrect for `Style/ArrayFirstLast` when calling `.[]` or `&.[]` with 0 or -1. ([a contributor][])
* [[ref]]([ref]): Fix syntax error introduced by `Lint/SafeNavigationChain` when adding safe navigation to an operator call inside a hash. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/IfUnlessModifier` when using omitted hash values in an assignment. ([a contributor][])
* [[ref]]([ref]): Maintain precedence in autocorrect for `Style/SoleNestedConditional`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/RedundantLineContinuation` when calling methods with fully qualified constants. ([a contributor][])
* [[ref]]([ref]): Fix a RuboCop error on provided glob pattern which matches directory. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ConditionalAssignment` cop error on `unless` without `else` and `assign_inside_condition` enforced style. ([a contributor][])
* [[ref]]([ref]): Fix `Style/FrozenStringLiteralComment` cop error on unnormalized magic comment and `never` enforced style. ([a contributor][])
* [[ref]]([ref]): Update `Metrics/CollectionLiteralLength` to only register for `[]` when called on `Set`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add support for safe navigation to `Lint/FloatComparison`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Layout/MultilineMethodCallBraceLayout`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Layout/MultilineMethodArgumentLineBreaks`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Security/CompoundHash`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Style/BlockDelimiters`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Style/CollectionMethods`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Style/MapToSet`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Style/MethodCallWithoutArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Lint/NumericOperationWithConstantResult`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Lint/RedundantStringCoercion`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Lint/UselessNumericOperation`. ([a contributor][])
* [[ref]]([ref]): Add wildcard support to `--show-cops`. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantParentheses` aware of parenthesized assignment. ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantLineContinuation` to handle required continuations following `super`. ([a contributor][])

## 1.70.0 (2025-01-10)

### New features

* [[ref]]([ref]): Add new `Style/ItAssignment` cop to detect local assignments to `it` inside blocks. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/SharedMutableDefault` cop to alert on mutable Hash defaults. ([a contributor][])
* [[ref]]([ref]): Create new cop `Lint/ConstantReassignment`. ([a contributor][])
* [[ref]]([ref]): Make LSP server support quick fix code action. ([a contributor][])
* [[ref]]([ref]): Support passing the target ruby version through an environment variable. ([a contributor][])
* [[ref]]([ref]): Add support for Ruby LSP as a built-in add-on. ([a contributor][])
* [[ref]]([ref]): Add new `target_gem_version` API to change behavior of a cop at runtime depending on which gem version is present. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Lint/NonAtomicFileOperation` to detect offenses with fully qualified constants. ([a contributor][])
* [[ref]]([ref]): Fix CLI `--format` option to accept fully qualified formatter class names. ([a contributor][])
* [[ref]]([ref]): Don't show warnings from `Lint/Syntax` when a syntax error occurs. ([a contributor][])
* [[ref]]([ref]): Fix `RuboCop::Cop::Util.to_string_literal` to work correctly with frozen strings. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/Void` inside of non-modifier conditionals. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/MultipleComparison` when setting `AllowMethodComparison: false` and comparing with simple method calls. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLinesAroundAccessModifier` when an access modifier and an expression are on the same line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when setting `EnforcedStyle: omit_parentheses` and last argument is an endless range. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RaiseArgs` with anonymous splat and triple dot forwarding. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/NestedMethodDefinition` when defining a method on a constant or a method call. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/MultipleComparison` when using multiple safe navigation method calls. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantInitialize` when empty initialize method has arguments. ([a contributor][])
* [[ref]]([ref]): Fix crash when running `rubocop -d` on a config with a remote `inherit_from` that causes a duplicate setting warning. ([a contributor][])
* [[ref]]([ref]): Fix false negatives in `Style/RedundantLineContinuation` with multiple line continuations. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Naming/BlockForwarding` when method just returns the block argument. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Layout/HashAlignment` when there is a multiline positional argument and `Layout/ArgumentAlignment` is configured with `EnforcedStyle: with_fixed_indentation`. ([a contributor][])
* [[ref]]([ref]): Fix regression in `Layout/SpaceAroundOperators` when different comparison operators were aligned with each other. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/LiteralInInterpolation` cop error on invalid string literal. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/NonAtomicFileOperation` cop error on non-constant receiver. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Void` cop error on `if` without body. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassAndModuleChildren` cop error on `compact` enforced style and unindented body. ([a contributor][])
* [[ref]]([ref]): Fix `Style/FloatDivision` cop error if `#to_f` has implicit receiver. ([a contributor][])
* [[ref]]([ref]): Fixes `Style/HashExcept` to recognize safe navigation when `ActiveSupportExtensionsEnabled` config is enabled. ([a contributor][])
* [[ref]]([ref]): Fix `Style/HashSyntax` cop error on implicit `call` method. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MissingElse` cop error if `Style/EmptyElse`'s `EnforcedStyle` is not `both` and `if` expression contains `elsif`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MissingElse` cop error if `Style/EmptyElse`'s `EnforcedStyle` is not `both` and `if` expression contains multiple `elsif`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantCondition` cop error on parentheses and modifier `if` in `else`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/RedundantRegexpArgument` when the regex contains a single quote. ([a contributor][])
* [[ref]]([ref]): Fix `Style/YodaExpression` cop error in case of suffix form of operator. ([a contributor][])
* [[ref]]([ref]): Update `Layout/LineContinuationSpacing` to ignore continuations inside a `regexp` or `xstr`. ([a contributor][])
* [[ref]]([ref]): Update `Style/SuperArguments` to handle `super` with a block or with a chained method with a block. ([a contributor][])
* [[ref]]([ref]): Fix `NoMethodError` in `ConfigValidator` when a Cop's config is not a `Hash` and raise `ValidationError` instead. ([a contributor][])

### Changes

* [[ref]]([ref]): Add support for safe navigation to `Style/ObjectThen`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Layout/HeredocArgumentClosingParenthesis`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Layout/LineLength`. ([a contributor][])
* [[ref]]([ref]): Add support for safe navigation to `Style/SendWithLiteralMethodName`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/NumericOperationWithConstantResult`. ([a contributor][])
* [[ref]]([ref]): Fix invalid autocorrect for `Style/SlicingWithRange` when calling `.[]` or `&.[]` with a correctable range. ([a contributor][])
* [[ref]]([ref]): Enhance `Lint/DuplicateSetElement` to detect offences within `SortedSet`. ([a contributor][])
* [[ref]]([ref]): Update `Layout/TrailingWhitespace` to support blank characters other than space and tab. ([a contributor][])
* [[ref]]([ref]): Update `Metrics/MethodLength` to make use of `AllowedMethods` and `AllowedPatterns` for methods defined dynamically with `define_method`. ([a contributor][])
* [[ref]]([ref]): Update `Style/AccessModifierDeclarations` to add `AllowModifiersOnAliasMethod` configuration (default `true`). ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantSelfAssignment` to handle safe navigation on the right-hand side of the assignment. ([a contributor][])

## 1.69.2 (2024-12-12)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MultipleComparison` when a variable is compared multiple times after a method call. ([a contributor][])
* [[ref]]([ref]): Fix `Bundler/DuplicatedGem` cop error in case of empty branch. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UnescapedBracketInRegexp` cop failure with invalid multibyte escape. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/FileNull` when using `'nul'` string. ([a contributor][])
* [[ref]]([ref]): Fix `--disable-uncorrectable` to not insert directives inside a string. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect when `Layout/LineContinuationLeadingSpace` and `Style/StringLiterals` autocorrects in the same pass. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BlockDelimiters` to always accept braces when an operator method argument is chained. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantLineContinuation` false negatives when a redundant continuation follows a required continuation. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/IfWithSemicolon` when using multi value assignment in `if` with a semicolon is used. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/LineLength` cop failure in case of YARD-comment-like string. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/NonAtomicFileOperation` cop error in case of implicit receiver. ([a contributor][])
* [[ref]]([ref]): Fix `Metrics/ClassLength` cop error in case of chained assignments. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/RescuedExceptionsVariableName` cop error when exception is assigned with writer method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when a method definition is used as an argument for a method call. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ExactRegexpMatch` cop error on invalid regular expression literal. ([a contributor][])
* [[ref]]([ref]): Fix `Style/FrozenStringLiteralComment` false positive in case of non-downcased value literal. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MethodCallWithoutArgsParentheses` cop error in case of mass hash assignment. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantCondition` cop failure in case of empty arguments. ([a contributor][])
* [[ref]]([ref]): Update `Layout/ExtraSpacing` and `Layout/SpaceAroundOperators` to handle preceding operators inside strings. ([a contributor][])

## 1.69.1 (2024-12-03)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/DigChain` when using safe navigation method chain with `dig` method. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ParallelAssignment` when using the anonymous splat operator. ([a contributor][])
* [[ref]]([ref]): Fix some false positives in  `Lint/UnreachableCode`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/HashExcept` cop when using `reject/!include?`, `reject/!in?` or `select/!exclude?` combinations. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UnescapedBracketInRegexp` cop failure with invalid regular expression. ([a contributor][])
* [[ref]]([ref]): Fix `Style::AccessModifierDeclarations` cop failure in case of `if` node without `else`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantArgument` cop failure while inspecting string literal with invalid encoding. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantParentheses` cop failure in case of splatted `case` node without condition. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantSelf` cop failure with `kwnilarg` argument node. ([a contributor][])
* [[ref]]([ref]): Fix `Style/StringConcatenation` cop failure when there are mixed implicit and explicit concatenations. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Lint/UnescapedBracketInRegexp` when using regexp_parser 2.9.2 and earlier. ([a contributor][])
* [[ref]]([ref]): Update `Style/BlockDelimiters` to not change braces when they are required for syntax. ([a contributor][])
* [[ref]]([ref]): Update `Style/LambdaCall` to be aware of safe navigation. ([a contributor][])

## 1.69.0 (2024-11-26)

### New features

* [[ref]]([ref]): Add new `Lint/HashNewWithKeywordArgumentsAsDefault` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/NumericOperationWithConstantResult` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/DigChain` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FileNull` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FileTouch` cop. ([a contributor][])
* [[ref]]([ref]): Add a new cop `Lint/UselessDefined` to detect cases such as `defined?('Foo')` when `defined?(Foo)` was intended. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLineAfterGuardClause` when using a guard clause outside oneliner block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when there is a line continuation at the end of Ruby code followed by `__END__` data. ([a contributor][])
* [[ref]]([ref]): Allow to write generics type of RBS::Inline annotation after subclass definition in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/IfWithSemicolon` when using `return` with value in `if` with a semicolon is used. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/IfWithSemicolon` when the then body contains an arithmetic operator method call with an argument. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantCondition` skip autocorrection when a branch has a comment. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BitwisePredicate` when having regular method. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Lint/FloatComparison` against nil. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/InterpolationCheck` when using invalid syntax in interpolation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SafeNavigationConsistency` when using unsafe navigation with both `&&` and `||`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/MemoizedInstanceVariableName` for assignment methods`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Naming/MemoizedInstanceVariableName` when using `initialize_clone`, `initialize_copy`, or `initialize_dup`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SafeNavigation` when using a method chain that exceeds the `MaxChainLength` value and includes safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for `Style/AccessModifierDeclarations` for multiple inline symbols. ([a contributor][])
* [[ref]]([ref]): Fix EmptyLinesAroundMethodBody for methods with arguments spanning multiple lines. ([a contributor][])
* [[ref]]([ref]): Fix incorrect correction in `Lint/Void` if an operator is called in a void context using a dot. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/DeprecatedOpenSSLConstant` false positive when the argument is a safe navigation method call. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessModifierDeclarations` to register (as positive or negative, depending on `AllowModifiersOnSymbols` value) access modifiers with multiple symbols. ([a contributor][])
* [[ref]]([ref]): Fix incorrect offense and autocorrect for `Lint/RedundantSplatExpansion` when percent literal array is used in a safe navigation method call. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/NestedTernaryOperator` when ternary operators are nested and the inner condition is parenthesized. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/OneLineConditional` when the else branch of a ternary operator has multiple expressions. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantRegexpArgument` when using escaped double quote character. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop error for `Style/IfWithSemicolon` when using nested if/;/end in if body. ([a contributor][])
* [[ref]]([ref]): Update `Layout/LeadingCommentSpace` to accept multiline shebangs at the top of the file. ([a contributor][])
* [[ref]]([ref]): Update `Style/AccessModifierDeclarations` to handle `attr_*` methods with multiple parameters. ([a contributor][])
* [[ref]]([ref]): Update `Style/SingleLineDoEndBlock` to not register an offense if it will introduce a conflicting `Layout/RedundantLineBreak` offense. ([a contributor][])

### Changes

* [[ref]]([ref]): Add autocorrection for strings to `Layout/LineLength` when `SplitStrings` is set to `true`. ([a contributor][])
* [[ref]]([ref]): Make `Style/ArrayIntersect` aware of `none?`. ([a contributor][])
* [[ref]]([ref]): Support unicode-display_width v3. ([a contributor][])
* [[ref]]([ref]): Update `Lint/ItWithoutArgumentsInBlock` to not register offenses in Ruby 3.4. ([a contributor][])
* [[ref]]([ref]): Update `Lint/RedundantSafeNavigation` to register an offense when the receiver is `self`. ([a contributor][])
* [[ref]]([ref]): Update `Lint/UnusedMethodArgument` to allow the class names for `IgnoreNotImplementedMethods` to be configured. ([a contributor][])
* [[ref]]([ref]): Update `Style/AccessModifierDeclarations` to accept modifier with splatted method call. ([a contributor][])

## 1.68.0 (2024-10-31)

### New features

* [[ref]]([ref]): Add new `Style/BitwisePredicate` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/CombinableDefined` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/AmbiguousEndlessMethodDefinition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UnescapedBracketInRegexp` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowSteepAnnotation` config option to `Layout/LeadingCommentSpace`. ([a contributor][])
* [[ref]]([ref]): Add new `IgnoreDuplicateElseBranch` option to `Lint/DuplicateBranch`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SafeNavigationChainLength` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/KeywordArgumentsMerging` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Style/RedundantLineContinuation` when there is a line continuation at the EOF. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Naming/BlockForwarding` with `Style/ExplicitBlockArgument`. ([a contributor][])
* [[ref]]([ref]): Fix deserialization of unknown encoding offenses. ([a contributor][])
* [[ref]]([ref]): Ensure `Style/BlockDelimiters` autocorrection does not move other code between the block and comment. ([a contributor][])
* [[ref]]([ref]): Fix an error during error handling for custom ruby extractors when the extractor is a class. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/UselessAssignment` cop when there is a useless assignment followed by a block. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/MapIntoArray` when using non-splatted arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeBrackets` when there is a dot before `[]=`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/SafeNavigationConsistency` when using safe navigation on the LHS with operator method on the RHS of `&&`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/GuardClause` when using a local variable assigned in a conditional expression in a branch. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantLineContinuation` when required line continuations for `&&` is used with an assignment after a line break. ([a contributor][])
* [[ref]]([ref]): Fix false positives in `Style/RedundantParentheses` when parentheses are used around method chain with `do`...`end` block in keyword argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/SafeNavigationChain` when a safe navigation operator is used with a method call as the RHS operand of `&&` for the same receiver. ([a contributor][])
* [[ref]]([ref]): Fix `--disable-uncorrectable` to not insert a comment inside a string continuation. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect with `Lint/UselessAssignment` a multiple assignment or `for` contains an inner assignment. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/BlockDelimiters` when `EnforcedStyle: semantic` is set and used with `Layout/SpaceInsideBlockBraces`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantInterpolationUnfreeze` and `Style/RedundantFreeze` when strings contain interpolated global, instance, and class variables. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/LineLength` from breaking up a method with arguments chained onto a heredoc delimiter. ([a contributor][])
* [[ref]]([ref]): Return exit code 0 with `--display-only-correctable` and `--display-only-safe-correctable` when no offenses are displayed. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/MultipleComparison` when `ComparisonsThreshold` exceeds 2. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/NonAtomicFileOperation` when using a postfix `unless` for file existence checks before creating a file, in cases with `Dir.mkdir`. ([a contributor][])
* [[ref]]([ref]): Update `PercentLiteralCorrector` to be able to write pairs of delimiters without excessive escaping. ([a contributor][])
* [[ref]]([ref]): Update `Style/SafeNavigation` to not autocorrect if the RHS of an `and` node is an `or` node. ([a contributor][])
* [[ref]]([ref]): When removing parens in `Style/TernaryParentheses` with a `send` node condition, ensure its arguments are parenthesized. ([a contributor][])

### Changes

* [[ref]]([ref]): When running `rubocop -V`, show the analysis Ruby version of the current directory. ([a contributor][])

## 1.67.0 (2024-10-15)

### New features

* [[ref]]([ref]): Add new `Lint/DuplicateSetElement` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowRBSInlineAnnotation` config option to `Layout/LeadingCommentSpace` to support RBS::Inline style annotation comments. ([a contributor][])
* [[ref]]([ref]): Display analysis Ruby version in `rubocop -V`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Style/Semicolon` when using a semicolon between a closing parenthesis after a line break and a consequent expression. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `Lint/ParenthesesAsGroupedExpression` with compound ranges. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/BlockDelimiters` when a single line do-end block with an inline `rescue` with a semicolon before `rescue`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/AccessModifierIndentation` when the access modifier is on the same line as the class definition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OneLineConditional` when using nested if/then/else/end. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/ImplicitStringConcatenation` with `Lint/TripleQuotes` when string literals with triple quotes are used. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/ArgumentsForwarding` when using only forwarded arguments in brackets. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/CombinableLoops` when looping over the same data with different block variable names. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RescueModifier` when using modifier rescue for method call with heredoc argument. ([a contributor][])
* [[ref]]([ref]): Fix `--auto-gen-config` when passing an absolute config path. ([a contributor][])
* [[ref]]([ref]): Avoid syntax error when correcting `Style/OperatorMethodCall` with `/` operations followed by a parenthesized argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfUnlessModifier` when multiline `if` that fits on one line and using implicit method call with hash value omission syntax. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ArgumentsForwarding` with Ruby 3.0 and optional position arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/AmbiguousRange` when using rational literals. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RedundantSafeNavigation` with namespaced constants. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/OperatorMethodCall` with named forwarding. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/AccessModifierDeclarations` when `AllowModifiersOnAttrs: true` and using splat with a percent symbol array, or with a constant. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantLineContinuation` when line continuations with comparison operator and the LHS is wrapped in parentheses. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/ArgumentsForwarding` when argument is used inside a block. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/CollectionCompact` when using `delete_if`. ([a contributor][])
* [[ref]]([ref]): Fix omit_parentheses style for pattern match with value omission in single-line branch. ([a contributor][])
* [[ref]]([ref]): Handle crashes in custom Ruby extractors more gracefully. ([a contributor][])
* [[ref]]([ref]): Handle literal forward slashes inside a `regexp` in `Lint/LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/IfWithSemicolon` when single-line `if/;/end` when the then body contains a method call with `[]` or `[]=`. ([a contributor][])
* [[ref]]([ref]): Prevent modifying blocks with `Style/HashEachMethods` if the hash is modified within the block. ([a contributor][])
* [[ref]]([ref]): Fix `TargetRubyVersion` from a gemspec when the gemspec is not named like the folder it is located in. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/GuardClause` when using heredoc without `else` branch. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Lint/BigDecimalNew` when using `::BigDecimal.new`. ([a contributor][])
* [[ref]]([ref]): Fix wrong autocorrect for `Style/MethodCallWithArgsParentheses` with `EnforcedStyle: omit_parentheses` and whitespace. ([a contributor][])
* [[ref]]([ref]): Fix incompatible autocorrect between `Style/RedundantBegin` and `Style/BlockDelimiters` with `EnforcedStyle: braces_for_chaining`. ([a contributor][])

### Changes

* [[ref]]([ref]): Do not group accessors having RBS::Inline annotation comments in `Style/AccessorGrouping`. ([a contributor][])
* [[ref]]([ref]): Add `AllowedMethods` configuration to `Layout/FirstMethodArgumentLineBreak`. ([a contributor][])
* [[ref]]([ref]): Add support in `Style/ArgumentsForwarding` for detecting forwarding of all anonymous arguments. ([a contributor][])
* [[ref]]([ref]): Allow to write RBS::Inline annotation comments after method definition in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Emit a deprecation when custom cops inherit from `RuboCop::Cop::Cop`. ([a contributor][])
* [[ref]]([ref]): Set `EnforcedShorthandSyntax: either` by default for `Style/HashSyntax`. ([a contributor][])
* [[ref]]([ref]): Enhance the autocorrect for `Naming/InclusiveLanguage` when a sole suggestion is set. ([a contributor][])
* [[ref]]([ref]): Make server mode aware of auto-restart for local config update. ([a contributor][])
* [[ref]]([ref]): Make `Style/SelectByRegexp` aware of `filter` in Ruby version 2.6 or above. ([a contributor][])
* [[ref]]([ref]): Refine `Lint/SafeNavigationConsistency` cop to check that the safe navigation operator is applied consistently and without excess or deficiency. ([a contributor][])
* [[ref]]([ref]): Report and correct more `Style/SafeNavigation` offenses. ([a contributor][])
* [[ref]]([ref]): Support `filter/filter!` in `Style/CollectionCompact`. ([a contributor][])
* [[ref]]([ref]): Support Ruby 3.4 for `Lint/UriRegexp` to avoid obsolete API. ([a contributor][])
* [[ref]]([ref]): Update `Style/MapIntoArray` to be able to handle arrays created using `[].tap`. ([a contributor][])
* [[ref]]([ref]): Update `Style/ReturnNilInPredicateMethodDefinition` to detect implicit `nil` returns inside `if`. ([a contributor][])
* [[ref]]([ref]): Make server mode aware of auto-restart for .rubocop_todo.yml update. ([a contributor][])

## 1.66.1 (2024-09-04)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/IfWithSemicolon` when using nested single-line if/;/end in block of if/else branches. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/EmptyLiteral` with `Hash.new([])`. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/EmptyElse` when `AllowComments: true` and the else clause is missing. ([a contributor][])
* [[ref]]([ref]): Fix false negatives in `Style/MapIntoArray` autocorrection when using `ensure`, `def`, `defs` and `for`. ([a contributor][])

## 1.66.0 (2024-08-31)

### New features

* [[ref]]([ref]): Add new global `StringLiteralsFrozenByDefault` option for correct analysis with `RUBYOPT=--enable=frozen-string-literal`. ([a contributor][])
* [[ref]]([ref]): Add new `DocumentationExtension` global option to serve documentation with extensions different than `.html`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UselessNumericOperation` cop to check for inconsequential numeric operations. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantInterpolationUnfreeze` cop to check for `dup` and `@+` on interpolated strings in Ruby >= 3.0. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/ImplicitStringConcatenation` when implicitly concatenating a string literal with a line break and string interpolation. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IdenticalConditionalBranches` when handling empty case branches. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfWithSemicolon` when a nested `if` with a semicolon is used. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/InPatternThen` when using alternative pattern matching deeply. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OneLineConditional` when using if/then/else/end with multiple expressions in the `then` body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/EmptyLineBetweenDefs` when two method definitions are on the same line separated by a semicolon. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/IfWithSemicolon` when a single-line `if/;/end` has an argument in the then body expression. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/IfWithSemicolon` when using multiple expressions in the `else` body. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/TrailingBodyOnMethodDefinition` when an expression precedes a method definition on the same line with a semicolon. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect behavior for `Layout/BlockAlignment` when `EnforcedStyleAlignWith: either (default)`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MultipleComparison` when expression with more comparisons precedes an expression with less comparisons. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundExceptionHandlingKeywords` when `ensure` or `else` and `end` are on the same line. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/ImplicitStringConcatenation` when there are multiple adjacent string interpolation literals on the same line. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/GuardClause` when if clause is empty and correction would not fit on single line because of `Layout/LineLength`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ParallelAssignment` when using `__FILE__`. ([a contributor][])
* [[ref]]([ref]): Fix an error during `TargetRubyVersion` detection if the gemspec is not valid syntax. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/Void` when using `ensure`, `defs` and `numblock`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/MapIntoArray` when initializing the destination using `Array[]`, `Array([])`, or `Array.new([])`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/EmptyLiteral` when using `Array[]`, `Hash[]`, `Array.new([])` and `Hash.new([])`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/Alias` when using multiple `alias` in `def`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/EmptyElse` when a comment-only `else` is used after `elsif` and `AllowComments: true` is set. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MapIntoArray` when splatting. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ArgumentsForwarding` when forwarding kwargs/block arg with non-matching additional args. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantCondition` when using modifier `if` or `unless`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Lint/Void` when using using frozen literals. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Lint/EmptyConditionalBody` when missing `elsif` body with `end` on the same line. ([a contributor][])
* [[ref]]([ref]): Fix an error for the `Lockfile` parser when it contains incompatible `BUNDLED WITH` versions. ([a contributor][])
* [[ref]]([ref]): Fix detection of `TargetRubyVersion` through the gemfile if the gemfile ruby version is below 2.7. ([a contributor][])
* [[ref]]([ref]): Fixes an error when the server cache directory has too long path, causing rubocop to fail even with caching disabled. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow `get_!`, `set_!`, `get_?`, `set_?`, `get_=`, and `set_=` in `Naming/AccessorMethodName`. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UselessAssignment` autocorrection safe. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantRegexpArgument` respect the `EnforcedStyle` of `Style/StringLiterals`. ([a contributor][])
* [[ref]]([ref]): Remove dependency on the `rexml` gem. ([a contributor][])
* [[ref]]([ref]): Require RuboCop AST 1.32.0+ to use `RuboCop::AST::RationalNode`. ([a contributor][])

## 1.65.1 (2024-08-01)

### New features

* [[ref]]([ref]): Add config validation to `Naming/PredicateName` to check that all `ForbiddenPrefixes` are being checked. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/FloatComparison` when comparing with rational literal. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when same name variables are assigned using chained assignment. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/InvertibleUnlessCondition` when using empty parenthesis as condition. ([a contributor][])
* [[ref]]([ref]): Explicitly load `fileutils` before calculating `before_us`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/ImplicitStringConcatenation` when using adjacent string interpolation literals on the same line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/GlobalStdStream` when using namespaced constants like `Foo::STDOUT`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ZeroLengthPredicate` when using safe navigation and non-zero comparison. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/UselessAssignment` when pattern match variable is assigned and used in a block. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Naming/RescuedExceptionsVariableName` when using hash value omission. ([a contributor][])

## 1.65.0 (2024-07-10)

### New features

* [[ref]]([ref]): Add new `Gemspec/AddRuntimeDependency` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Style/ArgumentsForwarding` when arguments forwarding in `yield`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceAroundOperators` when using multiple spaces between an operator and a tailing comment. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ToEnumArguments` when enumerator is created for another method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when `EnforcedStyle: omit_parentheses` is set and parenthesized method call is used before constant resolution. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantBegin` when endless method definition with `rescue`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantRegexpCharacterClass` when using regexp_parser gem 2.3.1 or older. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SuperArguments` when the hash argument is or-assigned. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SymbolProc` when using lambda `->` with one argument and multiline `do`...`end` block. ([a contributor][])
* [[ref]]([ref]): Fix an error for the `inherit_gem` config when the Gemfile contains an uninstalled git gem. ([a contributor][])
* [[ref]]([ref]): Fix an error for the `inherit_gem` config when running RuboCop without bundler and no Gemfile exists. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UnmodifiedReduceAccumulator` when the block is empty. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/Void` when void expression with guard clause is not on last line. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/Void` when using parenthesized void operators. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/ZeroLengthPredicate` when using safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/NestedMethodDefinition` when definition of method on variable. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/HashExcept` when using `reject` and calling `include?` method with bang. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SendWithLiteralMethodName` using `send` with writer method name. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SuperArguments` when calling super in a block. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `CountModifierForms` option to `Metrics/BlockNesting` and set it to `false` by default. ([a contributor][])
* [[ref]]([ref]): Display warning messages for deprecated APIs. ([a contributor][])
* [[ref]]([ref]): Enable YJIT by default in server mode. ([a contributor][])
* [[ref]]([ref]): Make server mode aware of auto-restart for `bundle update`. ([a contributor][])
* [[ref]]([ref]): Make `Style/MapCompactWithConditionalBlock` aware of `filter_map`. ([a contributor][])
* [[ref]]([ref]): Support autocorrect for `Lint/ImplicitStringConcatenation`. ([a contributor][])

## 1.64.1 (2024-05-31)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/Copyright` when `AutocorrectNotice` is missing. ([a contributor][])
* [[ref]]([ref]): Fix end position of diagnostic for LSP. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SuperArguments` when the methods block argument is reassigned before `super`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantLineContinuation` when line continuations involve `break`, `next`, or `yield` with a return value. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SendWithLiteralMethodName` when `public_send` argument is a method name that cannot be autocorrected. ([a contributor][])

## 1.64.0 (2024-05-23)

### New features

* [[ref]]([ref]): Add new `either_consistent` `SupportedShorthandSyntax` to `Style/HashSyntax`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SendWithLiteralMethodName` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SuperArguments` cop. ([a contributor][])
* [[ref]]([ref]): Suggest correct formatter name for `--format` command line option. ([a contributor][])
* [[ref]]([ref]): Support `AllowModifiersOnAttrs` option for `Style/AccessModifierDeclarations`. ([a contributor][])
* [[ref]]([ref]): Support `AllowedMethods` for `Style/DocumentationMethod`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/Copyright` when using multiline copyright notice. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/EmptyComment` when using an empty comment next to code after comment line. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/ArgumentsForwarding` when forward target is `super`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/ArgumentsForwarding` when forward target is safe navigation method. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/MapIntoArray` when using `each` without receiver with `<<` to build an array. ([a contributor][])
* [[ref]]([ref]): Fix an error for the lockfile parser if a gemfile exists but a lockfile doesn't. ([a contributor][])
* [[ref]]([ref]): Fix `--no-exclude-limit` generating a todo with `Max` config instead of listing everything out with `Exclude`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `TargetRailsVersion` when parsing from the lockfile with prerelease rails. ([a contributor][])

### Changes

* [[ref]]([ref]): Add rubocop-rspec back to suggested extensions when rspec-rails is in use. ([a contributor][])
* [[ref]]([ref]): Align output from `cop.documentation_url` with `--show-docs-url` when passing a config as argument. ([a contributor][])
* [[ref]]([ref]): Support `ActiveSupportExtensionsEnabled` for `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Respect user's intentions with `workspace/executeCommand` LSP method. ([a contributor][])

## 1.63.5 (2024-05-09)

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop error for `Layout/FirstArgumentIndentation` when specifying `EnforcedStyle: with_fixed_indentation` of `Layout/ArrayAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Metrics/BlockLength` when the `CountAsOne` config is invalid. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect when `Style/NumericPredicate` is used with negations. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/CommentIndentation` for comment-only pattern matching. ([a contributor][])

## 1.63.4 (2024-04-28)

### Bug fixes

* [[ref]]([ref]): Fix an error for `rubocop -V` when `.rubocop.yml` contains ERB. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when line continuations involve `return` with a return value. ([a contributor][])
* [[ref]]([ref]): Fix handling of `textDocument/diagnostic`. ([a contributor][])
* [[ref]]([ref]): Fix Rails Cops, which weren't reporting any violations unless running with `bundle exec`. ([a contributor][])

## 1.63.3 (2024-04-22)

### Bug fixes

* [[ref]]([ref]): Fix false negatives for `Lint/UnreachableCode` when using pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/EmptyFile` in formatters when using cache. ([a contributor][])
* [[ref]]([ref]): Fix an error that occurs in `RuboCop::Lockfile` when the constant Bundler is uninitialized. ([a contributor][])

### Changes

* [[ref]]([ref]): Set custom program name for the built-in LSP server. ([a contributor][])

## 1.63.2 (2024-04-16)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/MixedCaseRange` when a character between `Z` and `a` is used in the regexp range. ([a contributor][])
* [[ref]]([ref]): Fix an error for `RuboCop::Lockfile` when there is no Bundler environment. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ArgumentsForwarding` when using block arg in nested method definitions. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/UnreachableLoop` when using pattern matching. ([a contributor][])
* [[ref]]([ref]): Allow global offenses to be disabled by directive comments. ([a contributor][])

### Changes

* [[ref]]([ref]): Exclude `debug/open_nonstop` from `Lint/Debugger` by default. ([a contributor][])

## 1.63.1 (2024-04-10)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/AssignmentInCondition` if assigning inside a method call. ([a contributor][])
* [[ref]]([ref]): Fixed "uninitialized constant `RuboCop::Lockfile::Bundler`", caused when running RuboCop without `bundler exec` on codebases that use `rubocop-rails`. ([a contributor][])

## 1.63.0 (2024-04-08)

### New features

* [[ref]]([ref]): Add new `Style/MapIntoArray` cop. ([a contributor][])
* [[ref]]([ref]): Add new `requires_gem` API for declaring which gems a Cop needs. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/RedundantWithIndex` when calling `with_index` with receiver and a block. ([a contributor][])
* [[ref]]([ref]): Added a comment recommending upgrading to the latest version of Rubocop in the error text when an Infinite loop detected error occurs. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/Alias` with `EnforcedStyle: prefer_alias` when calling `alias_method` with fewer than 2 arguments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ExactRegexpMatch` when calling `match` without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantEach` when using `reverse_each.each` without a block. ([a contributor][])
* [[ref]]([ref]): Treat `&.` the same way as `.` for setter methods in `Lint/AssignmentInCondition`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantLineContinuation` when using line continuation with modifier. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Naming/BlockForwarding` when using explicit block forwarding in block method and others. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/EvalWithLocation` when using `eval` with a line number from a method call or a variable. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantArgument` when when single-quoted strings for cntrl character. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantLineContinuation` when using line continuations with `&&` or `||` operator in assignment. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantLineContinuation` when multi-line continuations with operators. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/CollectionCompact` when using `delete_if`. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantPercentQ` safe on multiline strings. ([a contributor][])
* [[ref]]([ref]): Return global offenses for `Naming/FileName` and `Naming/InclusiveLanguage` for empty files. ([a contributor][])
* [[ref]]([ref]): Return global offenses for `Style/Copyright` when the file is empty. ([a contributor][])

### Changes

* [[ref]]([ref]): Add rubocop-rspec_rails to suggested extensions and extension doc. ([a contributor][])
* [[ref]]([ref]): Add support more Capybara debugger entry points for `Lint/Debugger`. ([a contributor][])
* [[ref]]([ref]): Adjust offending range in LSP. ([a contributor][])
* [[ref]]([ref]): Ignore `Rakefile.rb` in `Naming/FileName` in the default config. ([a contributor][])
* [[ref]]([ref]): Handle empty obsoletion config. ([a contributor][])
* [[ref]]([ref]): Make `Lint/Debugger` aware of `ruby/debug` requires. ([a contributor][])
* [[ref]]([ref]): Make `rubocop -V` display rubocop-rspec_rails version when using it. ([a contributor][])
* [[ref]]([ref]): Replace regex with `Bundler::LockfileParser`. ([a contributor][])

## 1.62.1 (2024-03-11)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/HashEachMethods` when the key block argument of `Enumerable#each` method is unused after `chunk`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/NilComparison` without receiver and `EnforcedStyle: comparison`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Gemspec/RequiredRubyVersion` when the file is empty. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/RedundantWithIndex` when the method has no receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessTimes` when no block is present. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ClassVars` when calling `class_variable_set` without arguments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/For` with `EnforcedStyle: for` when no receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/MultilineMethodCallIndentation` with safe navigation and assignment method. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/MixedCaseRange` with invalid byte sequence in UTF-8. ([a contributor][])
* [[ref]]([ref]): Fix an exception for `RedundantCurrentDirectoryInPath` in case of `require_relative` without arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/EmptyLineAfterMagicComment` when the file is comments only. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Layout/RedundantLineBreak` when using `&&` or `||` after a backslash newline. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop for `Style/MultilineMethodSignature` when there is a newline directly after the def keyword. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop for `Style/RaiseArgs` with `EnforcedStyle: compact` when passing more than 2 arguments to `raise`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Syntax` getting disabled by `rubocop:disable Lint/Syntax`. ([a contributor][])
* [[ref]]([ref]): Only parse target Ruby from gemspec if array elements are strings. ([a contributor][])

### Changes

* [[ref]]([ref]): Skip `LineLength` phase on `--auto-gen-only-exclude`. ([a contributor][])

## 1.62.0 (2024-03-06)

### New features

* [[ref]]([ref]): Support Prism as a Ruby parser (experimental). ([a contributor][])
* [[ref]]([ref]): Support `TargetRubyVersion 3.4` (experimental). ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/ToEnumArguments` when enumerator is created for another method in no arguments method definition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when using line concatenation and calling a method with keyword arguments without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/Encoding` when magic encoding with mixed case present. ([a contributor][])
* [[ref]]([ref]): Fix error determining target Ruby when gemspec `required_ruby_version` is read from another file. ([a contributor][])
* [[ref]]([ref]): Fix invalid autocorrect in `Layout/SpaceInsideHashLiteralBraces`. ([a contributor][])
* [[ref]]([ref]): Don't load excluded configuration. ([a contributor][])

## 1.61.0 (2024-02-29)

### New features

* [[ref]]([ref]): Add `--editor-mode` CLI option. ([a contributor][])
* [[ref]]([ref]): Support `AutoCorrect: contextual` option for LSP. ([a contributor][])
* [[ref]]([ref]): Make `OffenseCountFormatter` display autocorrection information. ([a contributor][])
* [[ref]]([ref]): Publish `RuboCop::LSP.enable` API to enable LSP mode. ([a contributor][])
* [[ref]]([ref]): Support searching for `.rubocop.yml` and `rubocop/config.yml` in compliance with dot-config. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/ArgumentsForwarding` when using block arg forwarding to within block with Ruby 3.3.0. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Gemspec/RequiredRubyVersion` when `required_ruby_version` is specified with `Gem::Requirement.new` and is higher than `TargetRubyVersion`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/CaseLikeIf` when using `==` with literal and using ternary operator. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/EmptyConditionalBody` when missing `if` body with conditional `else` body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MapCompactWithConditionalBlock` when using guard clause with `next` implicitly nil. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/ObjectThen` when using `yield_self` without receiver. ([a contributor][])
* [[ref]]([ref]): Fix `--auto-gen-config` bug for `Layout/SpaceBeforeBlockBraces`. ([a contributor][])
* [[ref]]([ref]): Fix regexp for inline disable comments in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Include` from inherited file in a parent directory. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/RedundantLineBreak` when using index access call chained on multiline hash literal. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/MultilineTernaryOperator` when nesting multiline ternary operators. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Style/RedundantAssignment` when using pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantReturn` when using pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/RedundantSafeNavigation` when using safe navigation operator for literal receiver. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/ArgumentsForwarding` when using forwardable block arguments with Ruby 3.2+. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/Void` when `each` block with conditional expressions that has multiple statements. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/InverseMethods` when using relational comparison operator with safe navigation. ([a contributor][])
* [[ref]]([ref]): Handle implicit receivers in `Style/InvertibleUnlessCondition`. ([a contributor][])
* [[ref]]([ref]): Fix numblock regressions in `omit_parentheses` `Style/MethodCallWithArgsParentheses`. ([a contributor][])

### Changes

* [[ref]]([ref]): Make error message clearer when the namespace is incorrect. ([a contributor][])
* [[ref]]([ref]): Mark `Style/RaiseArgs` as unsafe. ([a contributor][])
* [[ref]]([ref]): Change source order for target ruby to check gemspec after RuboCop configuration. ([a contributor][])

## 1.60.2 (2024-01-24)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/RedundantLineBreak` when using index access call chained on multiple lines with backslash. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ArgumentsForwarding` when naming a block argument `&`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashEachMethods` when both arguments are unused. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/HashEachMethods` when a block with both parameters has no body. ([a contributor][])
* [[ref]]([ref]): Fix an `Errno::ENOENT` error when using server mode. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ArgumentsForwarding` when using block arg forwarding with positional arguments forwarding to within block. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/HashEachMethods` when using array converter method. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error when `EnforcedStyle: explicit` of `Naming/BlockForwarding` with `Style/ArgumentsForwarding`. ([a contributor][])

## 1.60.1 (2024-01-17)

### Bug fixes

* [[ref]]([ref]): Fix an error when server cache dir has read-only file system. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ArgumentsForwarding` when using block argument forwarding with other arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positiveis for `Style/RedundantParentheses` when parentheses in control flow keyword with multiline style argument. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/CollectionCompact` aware of `grep_v` with nil. ([a contributor][])

## 1.60.0 (2024-01-15)

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop error for `Style/MultilineTernaryOperator` when using a method call as a ternary operator condition with a line break between receiver and method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when line continuations for multiline leading dot method chain with a blank line. ([a contributor][])
* [[ref]]([ref]): Accept parentheses in argument calls with blocks for `Style/MethodCallWithArgsParentheses` `omit_parentheses` style. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/EndAlignment` when misaligned in singleton class assignments with `EnforcedStyleAlignWith: variable`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/FirstArgumentIndentation` when specifying `EnforcedStyle: with_fixed_indentation` of `Layout/ArrayAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/ShadowedArgument` when self assigning to a block argument in `for`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IdenticalConditionalBranches` when using `if`...`else` with identical leading lines that assign to `self.foo`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `EnforcedStyle: omit_parentheses` of `Style/MethodCallWithArgsParentheses` with `Style/SuperWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MapToHash` when using `map.to_h` without receiver. ([a contributor][])
* [[ref]]([ref]): Let `--auto-gen-config` generate `Exclude` when `Max` is overridden. ([a contributor][])
* [[ref]]([ref]): Fix bug for unrecognized style in --auto-gen-config. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Lint/MixedRegexpCaptureTypes` when using look-ahead matcher. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when regexp literal attempts to match against a parenthesized condition. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/LiteralAssignmentInCondition` when a collection literal contains non-literal elements. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Naming/BlockForwarding` when using explicit block forwarding in block method. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when `AllowInMultilineConditions: true` of `Style/ParenthesesAroundCondition`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ArgumentsForwarding` when rest arguments forwarding to a method in block. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/HashEachMethods` when rest block argument of `Enumerable#each` method is used. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ParenthesesAroundCondition`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when parentheses are used around a semantic operator in expressions within assignments. ([a contributor][])
* [[ref]]([ref]): Fix false negative in `Style/ArgumentsForwarding` when a block is forwarded but other args aren't. ([a contributor][])
* [[ref]]([ref]): Handle trailing line continuation in `Layout/LineContinuationLeadingSpace`. ([a contributor][])
* [[ref]]([ref]): Make `Style/EachForSimpleLoop` accept block with no parameters. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow --autocorrect with --display-only-fail-level-offenses. ([a contributor][])
* [[ref]]([ref]): Follow a Ruby 3.3 warning for `Security/Open` when `open` with a literal string starting with a pipe. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantEach` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/SlicingWithRange` aware of redundant and beginless range. ([a contributor][])
* [[ref]]([ref]): Reject additional 'expanded' `EnforcedStyle` options when `--no-auto-gen-enforced-style` is given. ([a contributor][])
* [[ref]]([ref]): Require Parser 3.3.0.2 or higher. ([a contributor][])

## 1.59.0 (2023-12-11)

### New features

* [[ref]]([ref]): Add new `Lint/ItWithoutArgumentsInBlock` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/LiteralAssignmentInCondition` when using interpolated string or xstring literals. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SelfAssignment` when using attribute assignment with method call with arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/HashEachMethods` when receiver literal is not a hash literal. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when `EnforcedStyle: omit_parentheses` and parens in `when` clause is used to pass an argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when using parenthesized `lambda` or `proc` with `do`...`end` block. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/CombinableLoops` when looping over the same data as previous loop in `do`...`end` and `{`...`}` blocks. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/LiteralAssignmentInCondition` when using parallel assignment with splat operator in block of guard condition. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/HashEachMethods` when using destructed block arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when a part of range is a parenthesized condition. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocorrect for `Style/MapToHash` when using dot method calls for `to_h`. ([a contributor][])
* [[ref]]([ref]): Make `Lint/HashCompareByIdentity` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NextWithoutAccumulator` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NumberConversion` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantWithIndex` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantWithObject` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UnmodifiedReduceAccumulator` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/ClassCheck` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/CollectionCompact` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/ConcatArrayLiterals` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/DateTime` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/EachWithObject` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/HashExcept` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/MapCompactWithConditionalBlock` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/Next` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantArgument` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantFetchBlock` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Layout/RedundantLineBreak` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantSortBy` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantSortBy` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/ExactRegexpMatch` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/Sample` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/SelectByRegexp` cops aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Layout/SingleLineBlockChain` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/StringChars` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/Strip` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/UnpackFirst` aware of safe navigation operator. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/MethodCallWithoutArgsParentheses` allow the parenthesized `it` method in a block. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantSelf` allow the `self.it` method in a block. ([a contributor][])

## 1.58.0 (2023-12-01)

### New features

* [[ref]]([ref]): Add new `Lint/LiteralAssignmentInCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SuperWithArgsParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ArrayFirstLast` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/Debugger` when used within method arguments a `begin`...`end` block. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/Semicolon` when a semicolon at the beginning of a lambda block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/FloatComparison` when comparing against zero. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/RescueEnsureAlignment` when aligned `rescue` in `do`-`end` numbered block in a method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeSemicolon` when a space between an opening lambda brace and a semicolon. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantDoubleSplatHashBraces` when method call for parenthesized no hash double double splat. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Naming/BlockForwarding` and `Style/ArgumentsForwarding` when autocorrection conflicts for anonymous arguments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/RescueEnsureAlignment` when using `rescue` in `do`...`end` block assigned to object attribute. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/CombinableLoops` when looping over the same data for the third consecutive time or more. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/ExtraSpacing` when a file has exactly two comments. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/SymbolConversion` when using string interpolation. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantLineContinuation` when redundant line continuations for a block are used, especially without parentheses around first argument. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when parentheses around logical operator keywords in method definition. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantReturn` when `lambda` (`->`) ending with `return`. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/Void` when a collection literal that includes non-literal elements in a method definition. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MapToHash` with `Layout/SingleLineBlockChain`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/SafeNavigationChain` when ordinary method chain exists after safe navigation leading dot method call. ([a contributor][])
* [[ref]]([ref]): Fix incorrect rendering of HTML character entities in `HTMLFormatter` formatter. ([a contributor][])
* [[ref]]([ref]): Make `Style/HashEachMethods` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/InverseMethods` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/MapToHash` aware of safe navigation operator. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/AutoResourceCleanup` aware of `Tempfile.open`. ([a contributor][])
* [[ref]]([ref]): Enhance `Lint/RedundantSafeNavigation` to handle conversion methods with defaults. ([a contributor][])
* [[ref]]([ref]): Enhance `Lint/SelfAssignment` to check attribute assignment and key assignment. ([a contributor][])
* [[ref]]([ref]): Make `Style/HashEachMethods` aware of unused block value. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantParentheses` aware of lambda or proc. ([a contributor][])
* [[ref]]([ref]): Make `Style/SelfAssignment` aware of `%`, `^`, `<<`, and `>>` operators. ([a contributor][])
* [[ref]]([ref]): Require `rubocop-ast` version 1.30 or greater. ([a contributor][])
* [[ref]]([ref]): Supports `EnforcedStyleForRationalLiterals` option for `Layout/SpaceAroundOperators`. ([a contributor][])
* [[ref]]([ref]): Support `RedundantRestArgumentNames`, `RedundantKeywordRestArgumentNames`, and `RedundantBlockArgumentNames` options for `Style/ArgumentsForwarding`. ([a contributor][])

## 1.57.2 (2023-10-26)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/Void` when `each`'s receiver is an object of `Enumerator` to which `filter` has been applied. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Metrics/ClassLength` when a class with a singleton class definition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantDoubleSplatHashBraces` when using double splat hash braces with `merge` and method chain. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when using a parenthesized hash literal as the first argument in a method call without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SingleLineDoEndBlock` when using single line `do`...`end` with no body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashSyntax` when braced hash key and value are the same and it is used in `if`...`else`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/EndAlignment` when `EnforcedStyleAlignWith: variable` and using a conditional statement in a method argument on the same line and `end` with method call is not aligned. ([a contributor][])
* [[ref]]([ref]): Make `--auto-gen-config` generate `inherit_from` correctly inside ERB `if`. ([a contributor][])
* [[ref]]([ref]): Drop `base64` gem from runtime dependency. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IdenticalConditionalBranches` when `if`...`else` with identical leading lines and using index assign. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantDoubleSplatHashBraces` when using double splat with a hash literal enclosed in parenthesized ternary operator. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/EmptyConditionalBody` when missing 2nd `if` body with a comment. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantDoubleSplatHashBraces` when using double splat within block argument containing a hash literal in an array literal. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SingleArgumentDig` when using some anonymous argument syntax. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantFilterChain` aware of safe navigation operator. ([a contributor][])

## 1.57.1 (2023-10-13)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/RedundantSafeNavigation` when using snake case constant receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/MultilineMethodCallIndentation` when usingarithmetic operation with block inside a grouped expression. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantException`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop for `Layout/MultilineMethodCallIndentation` when multiline method chain with a block argument and method chain. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantDoubleSplatHashBraces` when method call for no hash braced double splat receiver. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantDoubleSplatHashBraces` when using double splat hash braces with `merge` method call twice. ([a contributor][])

## 1.57.0 (2023-10-11)

### New features

* [[ref]]([ref]): Add new `Style/SingleLineDoEndBlock` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantSafeNavigation` aware of constant receiver. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantDoubleSplatHashBraces` aware of `merge` methods. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/Debugger` when using debugger method inside block. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Metrics/ModuleLength` when defining a singleton class in a module. ([a contributor][])
* [[ref]]([ref]): Fix a false positive `Style/IdenticalConditionalBranches` when `if`..`else` with identical leading lines and assign to condition value. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/LiteralInInterpolation` to accept an empty string literal interpolated in words literal. ([a contributor][])
* [[ref]]([ref]): Fix an error for flip-flop with beginless or endless ranges. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/MixedCaseRange` when using nested character class in regexp. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/NestedTernaryOperator` when a ternary operator has a nested ternary operator within an `if`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/MultilineBlockChain` when using multiline block chain with safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantParentheses` when using logical or comparison expressions with redundant parentheses. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Layout/MultilineMethodCallIndentation` when aligning methods in multiline block chain. ([a contributor][])
* [[ref]]([ref]): Fixed an issue where the top-level cache folder was named differently during two consecutive rubocop runs. ([a contributor][])

### Changes

* [[ref]]([ref]): Enable auto parallel inspection when config file is specified. ([a contributor][])
* [[ref]]([ref]): Enhance `Style/FormatString`'s autocorrection when using known conversion methods whose return value is not an array. ([a contributor][])
* [[ref]]([ref]): Make `Style/GuardClause` aware of `define_method`. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantFilterChain` aware of `select.present?` when `ActiveSupportExtensionsEnabled` config is `true`. ([a contributor][])
* [[ref]]([ref]): Mark `Lint/RedundantRequireStatement` as unsafe autocorrect. ([a contributor][])
* [[ref]]([ref]): Mark unsafe autocorrect for `Style/ClassEqualityComparison`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/RedundantFilterChain` as unsafe autocorrect. ([a contributor][])

## 1.56.4 (2023-09-28)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLineAfterGuardClause` when using `return` before guard condition with heredoc. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/OrderedMagicComments` when comment text `# encoding: ISO-8859-1` is embedded within example code as source code comment. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OperatorMethodCall` when using `foo bar./ baz`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for the `--disable-uncorrectable` command line option when registering an offense is outside a percent array. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/SafeNavigationChain` when using safe navigation with comparison operator as an expression of logical operator or comparison operator's operand. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/OperatorMethodCall` when using `foo./bar`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantConditional` when unless/else with boolean results. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Layout/MultilineMethodCallIndentation` when using safe navigation operator. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/CollectionMethods` aware of `collect_concat`. ([a contributor][])

## 1.56.3 (2023-09-11)

### Bug fixes

* [[ref]]([ref]): Make `Layout/EmptyLineAfterGuardClause` allow `:nocov:` directive after guard clause. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/SpaceAfterNot` when a newline is present after `!`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/RedundantLineBreak` when using quoted symbols with a single newline. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceAroundOperators` when aligning operators vertically. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ArrayIntersect` when using block argument for `Enumerable#any?`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/EmptyCaseCondition` when using `return`, `break`, `next` or method call before empty case condition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Bundler/DuplicatedGroup` when there's a duplicate set of groups and the `group` value contains a splat. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when variables are assigned using chained assignment and remain unreferenced. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/UselessAssignment` when variables are assigned with sequential assignment using the comma operator and unreferenced. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SoleNestedConditional` when comment is in an empty nested `if` body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MultilineTernaryOperator` when returning a multiline ternary operator expression with safe navigation method call. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Style/ArgumentsForwarding` when there are repeated send nodes. ([a contributor][])
* [[ref]]([ref]): Set target version for `Layout/HeredocIndentation`. ([a contributor][])

## 1.56.2 (2023-08-29)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/LineContinuationLeadingSpace` when a backslash is part of a multiline string literal. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Layout/RedundantLineBreak` when using a modified singleton method definition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ToEnumArguments` when using anonymous keyword arguments forwarding. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/NonAtomicFileOperation` when using `FileUtils.remove_dir`, `FileUtils.remove_entry`, or `FileUtils.remove_entry_secure`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/ArgumentsForwarding` when method def includes additional kwargs. ([a contributor][])
* [[ref]]([ref]): Fix incorrect `diagnosticProvider` value of LSP. ([a contributor][])

## 1.56.1 (2023-08-21)

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Layout/LeadingCommentSpace` when using `#+` or `#-` as they are not RDoc comments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Bundler/DuplicatedGroup` when groups are duplicated but `source`, `git`, `platforms`, or `path` values are different. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when parentheses are used in one-line `in` pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Bundler/DuplicatedGroup` group declaration has keyword option. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ArgumentsForwarding` cop when forwarding kwargs/block arg and an additional arg. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ArgumentsForwarding` cop when not always forwarding block. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/Lambda` when using numbered parameter with a multiline `->` call. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/RedundantParentheses` when parentheses in `super` or `yield` call with multiline style argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/SymbolArray` when `%i` array containing unescaped `[`, `]`, `(`, or `)`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantSelfAssignmentBranch` to handle heredocs. ([a contributor][])
* [[ref]]([ref]): Fix target ruby `Gem::Requirement` matcher and version parsing to support multiple version constraints. ([a contributor][])

## 1.56.0 (2023-08-09)

### New features

* [[ref]]([ref]): Add new `Bundler/DuplicatedGroup` cop. ([a contributor][])
* [[ref]]([ref]): Make LSP server support `rubocop.formatAutocorrectsAll` execute command. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Style/RedundantReturn` when returning value with guard clause and `return` is used. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/Alias` when `EncforcedStyle: prefer_alias` and using `alias` with interpolated symbol argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ClassEqualityComparison` when comparing interpolated string class name for equality. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/LambdaCall` when using nested lambda call `x.().()`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/Alias` when `EncforcedStyle: prefer_alias_method` and using `alias` with interpolated symbol argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/SuppressedException` when `AllowNil: true` is set and endless method definition is used. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/ArgumentsForwarding` with additional args/kwargs in def/send nodes. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SymbolArray` false positives when using square brackets or interpolation in a symbol literal in a percent style array. ([a contributor][])
* [[ref]]([ref]): Support regex in StringLiteralsInInterpolation. ([a contributor][])
* [[ref]]([ref]): With `--fail-level A` ignore non-correctable offenses at :info severity. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `base64` gem to runtime dependency to suppress Ruby 3.3's warning. ([a contributor][])

## 1.55.1 (2023-07-31)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/ReturnNilInPredicateMethodDefinition` when the last method argument in method definition is `nil`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when a variable is assigned and unreferenced in `for` with multiple variables. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/MixinGrouping` when mixin method has no arguments. ([a contributor][])
* [[ref]]([ref]): Correct Rubocop for `private_class_method` method documentation. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/ArgumentsForwarding` when receiver forwards args/kwargs. ([a contributor][])

## 1.55.0 (2023-07-25)

### New features

* [[ref]]([ref]): Add support to `Style/ArgumentsForwarding` for anonymous arg/kwarg forwarding in Ruby 3.2. ([a contributor][])
* [[ref]]([ref]): Make LSP server support `layoutMode` option to run layout cops. ([a contributor][])
* [[ref]]([ref]): Make LSP server support `lintMode` option to run lint cops. ([a contributor][])
* [[ref]]([ref]): Make `ReturnNilInPredicateMethodDefinition` aware of `nil` at the end of predicate method definition. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Allow parentheses in single-line match patterns when using the `omit_parentheses` style of `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/RedundantLineBreak` when inspecting the `%` form string `%\n\n`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/CombinableLoops` when one of the loops is empty. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/StringLiteralsInInterpolation` for symbols with interpolation. ([a contributor][])
* [[ref]]([ref]): Fix false positive for when variable in inside conditional branch in nested node. ([a contributor][])
* [[ref]]([ref]): Improve handling of `[]` and `()` with percent symbol arrays. ([a contributor][])
* [[ref]]([ref]): Fix "Subfolders can't include glob special characters". ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix `LoadError` when loading RuboCop from a symlinked location on Windows. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/RedundantArgument` aware of `exit` and `exit!`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/HashConversion` as unsafe autocorrection. ([a contributor][])

## 1.54.2 (2023-07-13)

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Layout/ExtraSpacing` when some characters are vertically aligned. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/TrailingEmptyLines` to prevent the following incorrect autocorrection when inspecting the `%` form string `%\n\n`. ([a contributor][])
* [[ref]]([ref]): Fix an error when `AllCops:Exclude` is empty in .rubocop.yml. ([a contributor][])
* [[ref]]([ref]): Fix invalid byte sequence in UTF-8 error when using an invalid encoding string. ([a contributor][])
* [[ref]]([ref]): Output the "server restarting" message to stderr. ([a contributor][])

## 1.54.1 (2023-07-04)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/RedundantRegexpQuantifiers` when interpolation is used in a regexp literal. ([a contributor][])
* [[ref]]([ref]): This PR fixes an infinite loop error for `Layout/SpaceAfterComma` with `Layout/SpaceBeforeSemicolon` when autocorrection conflicts. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when part of a multiple assignment is enclosed in parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Metrics/MethodLength` when using a heredoc in a block without block arguments. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/RedundantRegexpArgument` when using safe navigation operator. ([a contributor][])

## 1.54.0 (2023-07-01)

### New features

* [[ref]]([ref]): Support safe or unsafe autocorrect config for LSP. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/Debugger` when using debugger method inside lambda. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/MixedCaseRange` when the number of characters at the start or end of range is other than 1. ([a contributor][])
* [[ref]]([ref]): Fix an unexpected `NoMethodError` for built-in language server when an internal error occurs. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/LineEndStringConcatenationIndentation` when inspecting the `%` from string `%\n\n`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/SpaceAroundOperators` when using unary operator with double colon. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfWithSemicolon` when without branch bodies. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/YodaCondition` when equality check method is used without the first argument. ([a contributor][])
* [[ref]]([ref]): Fix an error when inspecting blank heredoc delimiter. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantRegexpArgument` when using unicode chars. ([a contributor][])
* [[ref]]([ref]): Fix code length calculator for method calls with heredoc. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Void` cop for `__ENCODING__` constant. ([a contributor][])

### Changes

* [[ref]]([ref]): Add Ridgepole files to default `Include` list. ([a contributor][])
* [[ref]]([ref]): Enhances empty_line_between_defs to treat configured macros like defs. ([a contributor][])

## 1.53.1 (2023-06-26)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/RedundantCurrentDirectoryInPath` when using string interpolation in `require_relative`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantRegexpArgument` when using double quote and single quote characters. ([a contributor][])
* [[ref]]([ref]): Should not offense single-quoted symbol containing double quotes in `Lint/SymbolConversion` . ([a contributor][])

## 1.53.0 (2023-06-23)

### New features

* [[ref]]([ref]): Add new `Lint/MixedCaseRange` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RedundantRegexpQuantifiers` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantCurrentDirectoryInPath` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantRegexpArgument` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ReturnNilInPredicateMethodDefinition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/YAMLFileRead` cop. ([a contributor][])
* [[ref]]([ref]): Support built-in LSP server. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/DuplicateHashKey` when there is a duplicated constant key in the hash literal. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantSelfAssignmentBranch` when using method chaining or arguments in ternary branch. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/RedundantLineBreak` when using a line broken string. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RedundantRequireStatement` when using `PP.pp`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/NumberConversion` when using multiple number conversion methods. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/Void` when `CheckForMethodsWithNoSideEffects: true` and using a method definition. ([a contributor][])
* [[ref]]([ref]): Fix error for `Style/IdenticalConditionalBranches` when using empty parentheses in the `if` branch. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantStringEscape` when an escaped double quote precedes interpolation in a symbol literal. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ConditionalAssignment` with an assignment that uses `if` branch bodies, which include a block. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Layout/EmptyLinesAroundExceptionHandlingKeywords` when using Ruby 2.5's `rescue` inside block and Ruby 2.7's numbered block. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantRegexpEscape` string with invalid byte sequence in UTF-8. ([a contributor][])
* [[ref]]([ref]): Fixed escaped octal handling and detection in `Lint/DuplicateRegexpCharacterClassElement`. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Layout/ClassStructure` as unsafe to autocorrect. ([a contributor][])
* [[ref]]([ref]): Add `AllowedParentClasses` config to `Lint/MissingSuper`. ([a contributor][])

## 1.52.1 (2023-06-12)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SoleNestedConditional` with `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix exception on `Lint/InheritException` when class definition has non-constant siblings. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when a variable is assigned and unreferenced in `for`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/AmbiguousBlockAssociation`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RedundantSafeNavigation` when `&.` is used for `to_s`, `to_i`, `to_d`, and other coercion methods. ([a contributor][])

### Changes

* [[ref]]([ref]): Require Parser 3.2.2.3 or higher. ([a contributor][])

## 1.52.0 (2023-06-02)

### New features

* [[ref]]([ref]): Add `ComparisonsThreshold` config option to `Style/MultipleComparison`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantArrayConstructor` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantRegexpConstructor` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantFilterChain` cop. ([a contributor][])
* [[ref]]([ref]): Support `AllowedReceivers` for `Style/CollectionMethods`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/RedundantSafeNavigation` when `&.` is used for `to_d`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ExactRegexpMatch` when using literal with quantifier in regexp. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RequireOrder` when single-quoted string and double-quoted string are mixed. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SelectByRegexp` when Ruby 2.2 or lower analysis. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessorGrouping` to accept macros separated from accessors by space. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessAssignment` when a variable is assigned with rest assignment and unreferenced. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SingleLineMethods` when using Ruby 3.0 and `Style/EndlessMethod` is disabled. ([a contributor][])
* [[ref]]([ref]): Make `rubocop -V` display rubocop-factory_bot version when using it. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/InheritException` when inheriting `Exception` with omitted namespace. ([a contributor][])
* [[ref]]([ref]): Fix offences in calls inside blocks with braces for `Style/MethodCallWithArgsParentheses` with `omit_parentheses` enforced style. ([a contributor][])
* [[ref]]([ref]): Server mode: only read $stdin when -s or --stdin argument provided. ([a contributor][])

## 1.51.0 (2023-05-13)

### New features

* [[ref]]([ref]): Add autocorrection for `Lint/AmbiguousBlockAssociation`. ([a contributor][])
* [[ref]]([ref]): Add autocorrection for `Lint/UselessAssignment`. ([a contributor][])
* [[ref]]([ref]): Add autocorrection for `Lint/Void`. ([a contributor][])
* [[ref]]([ref]): Add autocorrection for `Naming/MemoizedInstanceVariableName`. ([a contributor][])
* [[ref]]([ref]): Add autocorrection for `Style/CombinableLoops`. ([a contributor][])
* [[ref]]([ref]): Add autocorrection for `Lint/TopLevelReturnWithArgument`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ExactRegexpMatch` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/CollectionCompact` aware of `delete_if`. ([a contributor][])
* [[ref]]([ref]): Make `Style/Semicolon` aware of redundant semicolons in string interpolation braces. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Style/Attr` when using `attr` and method definitions. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceAfterSemicolon` when no space between a semicolon and a closing brace of string interpolation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/IncompatibleIoSelectWithFiberScheduler`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RedundantStringCoercion` when using `to_s(argument)` in `puts` argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Naming/ConstantName` when assigning a constant from an empty branch of `else`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when using line concatenation for assigning a return value and without argument parentheses. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RegexpLiteral` when using a regexp starts with equal as a method argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/SpaceInsideBlockBraces` when a method call with a multiline block is used as an argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ConditionalAssignment` when `EnforcedStyle: assign_inside_condition` and using empty `case` condition. ([a contributor][])
* [[ref]]([ref]): Fix error for `Style/IfInsideElse` when a deep nested multiline `if...then...elsif...else...end`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfUnlessModifier` when using multiple `if` modifier in the long one line. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RequireOrder` when multiple `require` are not sorted. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Naming/RescuedExceptionsVariableName` when exception variable is referenced after `rescue` statement. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/EvalWithLocation` when using `eval` without line number and with parenthesized method call. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/GuardClause` when using `raise` in `else` branch in a one-liner with `then`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashExcept` when method's receiver/argument is not the same as block key argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives when using source comments in blocks. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UselessAssignment` false positive when using numbered block parameters. ([a contributor][])
* [[ref]]([ref]): Fix `Gemspec/DevelopmentDependencies` not trigger when add_development_dependency has more then one arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/EmptyConditionalBody` false-positives for commented empty `elsif` body. ([a contributor][])

### Changes

* [[ref]]([ref]): Add rubocop-factory_bot to suggested extensions. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Drop runtime support for Ruby 2.6 and JRuby 9.3 (CRuby 2.6 compatible). ([a contributor][])
* [[ref]]([ref]): Exclude `**/*.jb` from `Lint/TopLevelReturnWithArgument`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/DataInheritance` as unsafe autocorrect, `Style/OpenStructUse` as unsafe, and `Security/CompoundHash` as unsafe. ([a contributor][])

## 1.50.2 (2023-04-17)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/CollectionCompact` when using `reject` on hash to reject nils in Ruby 2.3 analysis. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/DuplicateMatchPattern` when using hash pattern with `if` guard. ([a contributor][])
* [[ref]]([ref]): Mark `Style/InvertibleUnlessCondition` as unsafe. ([a contributor][])

## 1.50.1 (2023-04-12)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/DuplicateMatchPattern` when repeated `in` patterns but different `if` guard is used. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/ParallelAssignment` when Ruby 2.7+. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` using line concatenation for assigning a return value and without argument parentheses. ([a contributor][])

## 1.50.0 (2023-04-11)

### New features

* [[ref]]([ref]): Add new `Lint/DuplicateMatchPattern` cop. ([a contributor][])
* [[ref]]([ref]): Make `Layout/ClassStructure` aware of singleton class. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantStringCoercion` aware of print method arguments. ([a contributor][])
* [[ref]]([ref]): Make `Metrics/ClassLength` aware of singleton class. ([a contributor][])
* [[ref]]([ref]): Make `Style/TrailingBodyOnClass` aware of singleton class. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when line continuations for string. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when using `&&` and `||` with a multiline condition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/MultilineMethodSignature` when line break after `def` keyword. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/ClassEqualityComparison`  when comparing a variable or return value for equality. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantLineContinuation` when using line concatenation and calling a method without parentheses. ([a contributor][])

## 1.49.0 (2023-04-03)

### New features

* [[ref]]([ref]): Add new `Style/RedundantLineContinuation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/DataInheritance` cop. ([a contributor][])
* [[ref]]([ref]): Make `Layout/EndAlignment` aware of pattern matching. ([a contributor][])
* [[ref]]([ref]): Make `Metrics/BlockNesting` aware of numbered parameter. ([a contributor][])
* [[ref]]([ref]): Make `Style/ClassEqualityComparison` aware of `Class#to_s` and `Class#inspect` for class equality comparison. ([a contributor][])
* [[ref]]([ref]): Make `Style/MapToHash` and `Style/MapToSet` aware of numbered parameters. ([a contributor][])
* [[ref]]([ref]): Make `Style/MapToHash` and `Style/MapToSet` aware of symbol proc. ([a contributor][])
* [[ref]]([ref]): Make `Naming/InclusiveLanguage` support autocorrection when there is only one suggestion. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Layout/HashAlignment` when using anonymous keyword rest arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessMethodDefinition` when method definition with non access modifier containing only `super` call. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/IfUnlessModifier` when using one-line pattern matching as a `if` condition. ([a contributor][])
* [[ref]]([ref]): Fix an error when insufficient permissions to server cache dir are granted. ([a contributor][])
* [[ref]]([ref]): Ensure default configuration loads. ([a contributor][])
* [[ref]]([ref]): Fix error handling in bundler standalone mode. ([a contributor][])
* [[ref]]([ref]): Fix a crash in `Lint/EmptyConditionalBody`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/ExtraSpacing` when there are many comments with extra spaces. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/NestedMethodDefinition` when nested definition inside `*_eval` and `*_exec` method call with a numblock. ([a contributor][])
* [[ref]]([ref]): Fix incorrect directive comment insertion when percent array violates `Layout/LineLength` cop. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop when `--disable-uncorrectable` option and there is a multi-line percent array violates `Layout/LineLength`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Syntax` behavior when `--only` is not given the cop name. ([a contributor][])
* [[ref]]([ref]): Fix value omission false positive in `Style/MethodCallWithArgsParentheses`. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/RedundantParentheses` aware of redundant method argument parentheses. ([a contributor][])
* [[ref]]([ref]): Use the path given by `--cache-root` to be the parent for `rubocop_cache` dir like other ways to specify it. ([a contributor][])

## 1.48.1 (2023-03-13)

### Bug fixes

* [[ref]]([ref]): Fix incorrect `Style/HashSyntax` autocorrection for assignment methods. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessRescue` when using `Thread#raise` in `rescue` clause. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/BlockEndNewline` when multiline block `}` is not on its own line and it is used as multiple arguments. ([a contributor][])
* [[ref]]([ref]): `Style/AccessorGrouping`: Fix sibling detection for methods with type sigs. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Debugger` should not allow pry. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Syntax` behavior when `Enabled: false` of `Lint` department. ([a contributor][])
* [[ref]]([ref]): Fix the severity for `Lint/Syntax`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Gemspec/DependencyVersion` when method called on gem name argument for `add_dependency`. ([a contributor][])

## 1.48.0 (2023-03-06)

### New features

* [[ref]]([ref]): Add new `Style/DirEmpty` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FileEmpty` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/MissingSuper` when no `super` call and when defining some method. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/Documentation` when namespace is a variable. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfWithBooleanLiteralBranches` when using `()` as a condition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/NegatedIfElseCondition` when using `()` as a condition. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/OrAssignmentToConstant` when using or-assignment to a constant in method definition. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/BlockDelimiters` when multi-line blocks to `{` and `}` with arithmetic operation method chain. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAccessModifier` when using same access modifier inside and outside the `included` block. ([a contributor][])
* [[ref]]([ref]): Suppress server mode message with `-f json`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect shorthand autocorrections in calls inside parentheses. ([a contributor][])
* [[ref]]([ref]): `Style/AccessorGrouping`: Fix detection of Sorbet `sig {}` blocks. ([a contributor][])
* [[ref]]([ref]): Use cop name to check if cop inside registry is enabled. Previously, it was able to cause large memory usage during linting. ([a contributor][])

### Changes

* [[ref]]([ref]): Avoid comment deletion by `Style/IfUnlessModifier` when the modifier form expression has long comment. ([a contributor][])
* [[ref]]([ref]): Support `MinBranchesCount` config for `Style/CaseLikeIf` cop. ([a contributor][])

## 1.47.0 (2023-03-01)

### New features

* [[ref]]([ref]): Add autocorrect for hash in `Lint/LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Add `Metrics/CollectionLiteralLength` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/MissingSuper` when no `super` call with `Class.new` block. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/MissingSuper` when using `Class.new` without parent class argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/IfUnlessModifier` when `defined?`'s argument value is undefined. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantRegexpEscape` when an escaped hyphen follows after an escaped opening square bracket within a character class. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ZeroLengthPredicate` when using `File.new(path).size.zero?`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/ConstantResolution` when using `__ENCODING__`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/EmptyConditionalBody` when missing `if` body and using method call for return value. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/ArgumentsForwarding` when using arguments forwarding for `.()` call. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/ClassStructure` using heredoc inside method. ([a contributor][])
* [[ref]]([ref]): Handle modifier `while` and `until` expressions in `Lint/UselessAssignment`. ([a contributor][])
* [[ref]]([ref]): Fixed usage of `--only` flag with `--auto-gen-config`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add rubocop-capybara to suggested extensions and extension doc. ([a contributor][])

## 1.46.0 (2023-02-22)

### New features

* [[ref]]([ref]): Support `TargetRubyVersion 3.3` (experimental). ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a broken shorthand syntax autocorrection. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/LineContinuationSpacing` when using percent literals. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/Debugger` when `p` is an argument of method call. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ToEnumArguments` when enumerator is not created for `__callee__` and `__callee__` methods. ([a contributor][])
* [[ref]]([ref]): Actually run temporarily enabled cops. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/HeredocArgumentClosingParenthesis` when heredoc is a method argument in a parenthesized block argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessRescue` when `rescue` does not exception variable and `ensure` has empty body. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/RefinementImportMethods` when using `include` on the top level. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/HeredocArgumentClosingParenthesis` when heredoc is a branch body in a method argument of a parenthesized argument. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EndAlignment` false negative. ([a contributor][])
* [[ref]]([ref]): Fix checking if token with large offset begins its line. ([a contributor][])
* [[ref]]([ref]): Mark `Style/ArrayIntersect` as unsafe. ([a contributor][])
* [[ref]]([ref]): Fixed false positives and negatives in `Style/RedundantRegexpCharacterClass` when using octal escapes (e.g. "\0"). ([a contributor][])
* [[ref]]([ref]): Fix parentheses in value omissions for multiple assignments. ([a contributor][])

### Changes

* [[ref]]([ref]): Handle `ruby2_keywords` in `Style/DocumentationMethod` cop. ([a contributor][])
* [[ref]]([ref]): Make `Naming/VariableNumber` to allow `x86_64` CPU architecture name by default. ([a contributor][])
* [[ref]]([ref]): Make `Style/AccessorGrouping` aware of method call before accessor. ([a contributor][])
* [[ref]]([ref]): Optimize `Style/WordArray` complex matrix check. ([a contributor][])
* [[ref]]([ref]): Handle hash patterns and pins in `Lint/OutOfRangeRegexpRef` cop. ([a contributor][])
* [[ref]]([ref]): Remove print debug methods from default for `Lint/Debugger`. ([a contributor][])

## 1.45.1 (2023-02-08)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/Debugger` when methods containing different method chains. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/AccessModifierDeclarations` when if a non method definition was included. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantCondition` when the branches contains empty hash literal argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for third party cops when inheriting `RuboCop::Cop::Cop`. ([a contributor][])

## 1.45.0 (2023-02-08)

### New features

* [[ref]]([ref]): Add API for 3rd party template support. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantHeredocDelimiterQuotes` cop. ([a contributor][])
* [[ref]]([ref]): Add a `--no-detach` option for `--start-server`. This will start the server process in the foreground, which can be helpful when running within Docker where detaching the process terminates the container. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UselessAccessModifier` aware of Ruby 3.2's `Data.define`. ([a contributor][])
* [[ref]]([ref]): Add ability to profile rubocop execution via `--profile` and `--memory` options. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a crash on `Lint/UselessAssignment`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Naming/HeredocDelimiterNaming` when using lowercase. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/YodaCondition` when using constant. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/YodaExpression` when using constant. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/FormatParameterMismatch` when using `Kernel.format` with the interpolated number of decimal places fields match. ([a contributor][])
* [[ref]]([ref]): Fix the following false positive for `Lint/NestedMethodDefinition` when using numbered parameter. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/NumberedParametersLimit` when only `_2` or higher numbered parameter is used. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/OperatorMethodCall` when using multiple arguments for operator method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantCondition` when using method argument with operator. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/ClassStructure` when definitions that need to be sorted are defined alternately. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/AccessModifierDeclarations` when multiple groupable access modifiers are defined. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MultilineTernaryOperator`  when contains a comment. ([a contributor][])
* [[ref]]([ref]): Don't flag default keyword arguments in `Style/ArgumentsForwarding`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/NestedMethodDefinition` when using Ruby 3.2's `Data.define`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/ArrayAlignment` when using assigning unbracketed array elements. ([a contributor][])
* [[ref]]([ref]): Fix missing parentheses in shorthand hash syntax as argument calls. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow `initialize` method in `Style/DocumentationMethod`. ([a contributor][])
* [[ref]]([ref]): Enable autocorrection for `Layout/LineContinuationLeadingSpace`. ([a contributor][])
* [[ref]]([ref]): Mark `Layout/AssignmentIndentation` as safe and `Lint/AssignmentInCondition` as unsafe for autocorrection. ([a contributor][])
* [[ref]]([ref]): Make `Lint/Debugger` aware of `p`, `PP.pp`, and `pp` methods. ([a contributor][])
* [[ref]]([ref]): Remove `bundler` from default `AllowedGems` of `Gemspec/DevelopmentDependencies`. ([a contributor][])

## 1.44.1 (2023-01-25)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/Void` when configuring `CheckForMethodsWithNoSideEffects: true`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Naming/BlockForwarding` and `Lint/AmbiguousOperator` when autocorrection conflicts for ambiguous splat argument. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/ClosingParenthesisIndentation` for keyword splat arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/FormatParameterMismatch` when format string is only interpolated string. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAssignment` when using numbered block parameter. ([a contributor][])

## 1.44.0 (2023-01-23)

### New features

* [[ref]]([ref]): Add new `Style/InvertibleUnlessCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ComparableClamp` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DeprecatedClassMethods` aware of deprecated `attr` with boolean 2nd argument. ([a contributor][])
* [[ref]]([ref]): Make `Metrics/BlockNesting` aware of pattern matching. ([a contributor][])
* [[ref]]([ref]): Make `Metrics/CyclomaticComplexity` aware of pattern matching. ([a contributor][])
* [[ref]]([ref]): Add `Gemspec/DevelopmentDependencies` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/BlockDelimiters` when there is a comment after the closing brace and bracket. ([a contributor][])
* [[ref]]([ref]): Apply value omission exceptions in super invocations. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessRescue`  when using exception variable in `ensure` clause. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OperatorMethodCall` when using `foo.> 42`. ([a contributor][])
* [[ref]]([ref]): Fix value omissions in `yield` invocations. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/MethodCallWithoutArgsParentheses` when calling method on a receiver and assigning to a variable with the same name. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/BlockEndNewline` when multiline blocks with newlines before the `; end`. ([a contributor][])
* [[ref]]([ref]): Fix a crash during anonymous rest argument forwarding. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantDoubleSplatHashBraces` when using nested double splat hash braces. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UselessRuby2Keywords` aware of conditions. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessMethodDefinition` when method definition contains rest arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when using anonymous rest arguments or anonymous keyword rest arguments. ([a contributor][])
* [[ref]]([ref]): Fix a crash in `Style/HashSyntax`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ShadowingOuterLocalVariable` when using numbered block parameter. ([a contributor][])
* [[ref]]([ref]): Fix an error when using YAML alias with server mode. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RedundantRequireStatement` when using `pretty_inspect`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/MinMaxComparison` when using `a < b a : b` with `elsif/else`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/FormatParameterMismatch` when include interpolated string. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/Void` when using methods that takes blocks. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/AccessModifierDeclarations` when access modifier is inlined with a method on the top level. ([a contributor][])
* [[ref]]([ref]): Fix crash with `super value_omission:` followed by a method call. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/Semicolon` aware of redundant semicolon in block. ([a contributor][])
* [[ref]]([ref]): Change to not output not configured warning when renamed and pending cop. ([a contributor][])

## 1.43.0 (2023-01-10)

### New features

* [[ref]]([ref]): Add new `Lint/UselessRescue` cop. ([a contributor][])
* [[ref]]([ref]): Add autocorrect for `Style/MissingElse`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/OperatorMethodCall` when using anonymous forwarding. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashSyntax` when using hash value omission and `EnforcedStyle: no_mixed_keys`. ([a contributor][])
* [[ref]]([ref]): Fix undefined method `range_between' for `Style/WhileUntilModifier`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/StringHashKeys` when using invalid symbol in encoding UTF-8 as keys. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantDoubleSplatHashBraces` using double splat in double splat hash braces. ([a contributor][])
* [[ref]]([ref]): Make `Style/HashEachMethods` aware of built-in `Thread.current`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashSyntax` when hash first argument key and hash value only are the same which has a method call on the next line. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/OperatorMethodCall` when using `a.+ b.something`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantRegexpEscape` when using `%r` to provide regexp expressions. ([a contributor][])
* [[ref]]([ref]): Fix bad offense for parenthesised calls in literals for `omit_parentheses` style in `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/HashSyntax` when expression follows hash key assignment. ([a contributor][])
* [[ref]]([ref]): Fix `Style/OperatorMethodCall` when forwarding arguments. ([a contributor][])

### Changes

* [[ref]]([ref]): Require `unicode-display_width` 2.4.0 or higher. ([a contributor][])
* [[ref]]([ref]): Require Parser 3.2.0.0 or higher. ([a contributor][])
* [[ref]]([ref]): Disable `Style/YodaExpression` by default. ([a contributor][])
* [[ref]]([ref]): Make `Metrics/ParameterLists` aware of `Struct.new` and `Data.define` blocks. ([a contributor][])

## 1.42.0 (2023-01-01)

### New features

* [[ref]]([ref]): Add new `Style/MapToSet` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MinMaxComparison` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/YodaExpression` cop. ([a contributor][])
* [[ref]]([ref]): Allow inherit_from to accept a glob. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Lint/RedundantCopDisableDirective` when using `--except` command line option. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessRuby2Keywords` when using `Proc#ruby2_keywords`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/RegexpAsCondition` when using regexp literal with bang. ([a contributor][])
* [[ref]]([ref]): Accept simple freezed constants in `Layout/ClassStructure` and correctly handle class methods. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/GuardClause` when using heredoc as an argument of raise in `then` branch and it does not have `else` branch. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RequireOrder` when only one `require`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SelectByRegexp` when block body is empty. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RequireParentheses` when assigning ternary operator. ([a contributor][])
* [[ref]]([ref]): Make `Style/MethodDefParentheses` aware of Ruby 3.2's anonymous rest and keyword rest arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantStringEscape` when using escaped space in heredoc. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IdenticalConditionalBranches` to ignore identical leading lines when branch has single child and is used in return context. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/CommentIndentation` comment aligned with access modifier indentation when EnforcedStyle is outdent. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RequireOrder` when using `require` inside `rescue` body. ([a contributor][])
* [[ref]]([ref]): Accept `super` within ranges for `Layout/SpaceAroundKeyword` cop. ([a contributor][])
* [[ref]]([ref]): Accept bracketed arrays within 2d arrays containing subarrays with complex content for `Style/WordArray` cop. ([a contributor][])

### Changes

* [[ref]]([ref]): Ignore private constants in `Layout/ClassStructure` cop. ([a contributor][])
* [[ref]]([ref]): Support autocorrection for percent literals in `Style/ConcatArrayLiterals`. ([a contributor][])
* [[ref]]([ref]): Make `Style/ZeroLengthPredicate` aware of `array.length.zero?`. ([a contributor][])
* [[ref]]([ref]): Support pattern matching for `Lint/OutOfRangeRegexpRef` cop. ([a contributor][])

## 1.41.1 (2022-12-22)

### Bug fixes

* [[ref]]([ref]): Fix a false negative for `Style/Documentation` when using macro. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/BlockForwarding` when the block argument is reassigned. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/Alias`cop when alias in a method def. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantStringEscape` when using a redundant escaped string interpolation `\#\{foo}`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/GuardClause` when using lvar as an argument of raise in `else` branch. ([a contributor][])
* [[ref]]([ref]): Fix disabling departments via comment. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Style/ConcatArrayLiterals` as unsafe. ([a contributor][])

## 1.41.0 (2022-12-20)

### New features

* [[ref]]([ref]): Add new `Style/RedundantDoubleSplatHashBraces` cop. ([a contributor][])
* [[ref]]([ref]): New AllowMultilineFinalElement option for all LineBreaks cops. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ConcatArrayLiterals` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/RequireOrder` when `require` with no arguments is put between `require`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/DuplicateMethods` when there are same `alias_method` name outside `rescue` or `ensure` scopes. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RequireOrder` when modifier conditional is used between `require`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RequireOrder` when `require` is a method argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantConstantBase` when enabling `Lint/ConstantResolution`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/NonAtomicFileOperation` when use file existence checks line break `unless` by postfix before creating file. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/WordArray` when assigning `%w()` array. ([a contributor][])
* [[ref]]([ref]): Fix `base_dir` in `TargetFinder#find_files()`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/GuardClause` when a method call whose last argument is not a string is in the condition body. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/SafeNavigationChain` to correctly handle `[]` operator followed by save navigation and method chain. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashSyntax` when without parentheses call expr follows after multiple keyword arguments method call. ([a contributor][])
* [[ref]]([ref]): Correctly detect Rails version when using only parts of the framework, instead of the "rails" gem. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfUnlessModifier` when the body is a method call with hash splat. ([a contributor][])
* [[ref]]([ref]): Fix `NoMethodError` for `Style/Documentation` when a class nested under non-constant values. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/IfWithSemicolon` aware of one line without `else` body. ([a contributor][])

## 1.40.0 (2022-12-08)

### New features

* [[ref]]([ref]): Add `Style/RedundantConstantBase` cop. ([a contributor][])
* [[ref]]([ref]): Add `--[no-]auto-gen-enforced-style` CLI option. ([a contributor][])
* [[ref]]([ref]): Add `Style/RequireOrder` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/SelectByRegexp` aware of `!~` method. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/ArrayIntersect` which replaces `(array1 & array2).any?` with `array1.intersect?(array2)`, method `Array#intersect?` was added in ruby 3.1. ([a contributor][])
* [[ref]]([ref]): Add autocorrect for `Lint/AssignmentInCondition`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix loading of configuration in multi-file edge case. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ParenthesesAsGroupedExpression` when using a block argument. ([a contributor][])
* [[ref]]([ref]): Fix RedundantCopDisableDirective errors when encountering several department comments. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/SafeNavigationChain` when using safe navigation with `[]` operator followed by method chain. ([a contributor][])
* [[ref]]([ref]): Fix pattern to match .tool-versions files that specify multiple runtimes. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/GuardClause` when using heredoc as an argument of raise in branch body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `EnforcedShorthandSyntax: always` of `Style/HashSyntax` with `Style/IfUnlessModifier` when using Ruby 3.1. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/ShadowingOuterLocalVariable` when a block local variable has same name as an outer `until` scope variable. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/EmptyConditionalBody` when one using line if/;/end without then body. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/GuardClause` when using `raise` in `then` body of `if..elsif..end` form. ([a contributor][])
* [[ref]]([ref]): Support redundant department disable in scope of `Lint/RedundantCopDisableDirective` cop. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/MultilineMethodCallBraceLayout` when using method chain for heredoc argument in multiline literal brace layout. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfWithSemicolon` when using one line if/;/end without then body. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantReturn` when dynamic define methods. ([a contributor][])

### Changes

* [[ref]]([ref]): Update severity of `Bundler/DuplicatedGem`, `Bundler/InsecureProtocolSource`, `Gemspec/DeprecatedAttributeAssignment`, `Gemspec/DuplicatedAssignment`, `Gemspec/RequireMFA`, `Gemspec/RequiredRubyVersion`, and `Gemspec/RubyVersionGlobalsUsage` cops to warning. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantArgument` aware of `Array#sum`. ([a contributor][])
* [[ref]]([ref]): Add ability to count method calls as one line to code length related `Metric` cops. ([a contributor][])
* [[ref]]([ref]): Make `Lint/Void` aware of used lambda and proc in void context. ([a contributor][])
* [[ref]]([ref]): Change `Lint/InterpolationCheck` from `Safe: false` to `SafeAutoCorrect: false`. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DeprecatedConstants` aware of deprecated `Struct::Group` and `Struct::Passwd` classes. ([a contributor][])
* [[ref]]([ref]): Remove `respond_to` from default value of `AllowedMethods` for `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Make `Style/HashSyntax` aware of without parentheses call expr follows. ([a contributor][])
* [[ref]]([ref]): Support multiple arguments on `Lint/SendWithMixinArgument`. ([a contributor][])
* [[ref]]([ref]): Add `cc` to `AllowedNames` of `MethodParameterName` cop. ([a contributor][])
* [[ref]]([ref]): Handle ternaries in `Style/SafeNavigation`. ([a contributor][])

## 1.39.0 (2022-11-14)

### New features

* [[ref]]([ref]): Add autocorrect for `Layout/LineContinuationLeadingSpace`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Improve `Style/RedundantRegexpEscape` to catch unnecessarily escaped hyphens within a character class. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/ClassEqualityComparison` when using instance variable comparison in module. ([a contributor][])
* [[ref]]([ref]): Fix a false positive cases for `Lint/DuplicateMethods` when using duplicate nested method. ([a contributor][])
* [[ref]]([ref]): Suppress "RuboCop server starting..." message with `--server --format json`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/OperatorMethodCall` autocorrection when operators are chained. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/HashEachMethods` when using each with a symbol proc argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashAsLastArrayItem` when using double splat operator. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SuppressedException`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection bug for `Style/StringLiterals` when using multiple escape characters. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantEach` when any method is used between methods containing `each` in the method name. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ObjectThen` cop with TargetRubyVersion < 2.6. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/CollectionCompact` when using `reject` with block pass arg and no parentheses. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantEach` when using a symbol proc argument. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantEach` for non-chained `each_` calls. ([a contributor][])

### Changes

* [[ref]]([ref]): Check blank percent literal by `Layout/SpaceInsidePercentLiteralDelimiters`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/HashExcept` as unsafe. ([a contributor][])
* [[ref]]([ref]): Support inline visibility definition on checking visibility. ([a contributor][])
* [[ref]]([ref]): Add `if` to allowed names list for MethodParameterName. ([a contributor][])

## 1.38.0 (2022-11-01)

### New features

* [[ref]]([ref]): Add new `Style/RedundantEach` cop. ([a contributor][])
* [[ref]]([ref]): Add simple autocorrect for `Style/GuardClause`. ([a contributor][])
* [[ref]]([ref]): Have `Lint/RedundantRequireStatement` mark `set` as a redundant require in Ruby 3.2+. ([a contributor][])
* [[ref]]([ref]): Add option to raise cop errors `--raise-cop-error`. ([a contributor][])
* [[ref]]([ref]): Opt-in cop compatibility in redundant directives. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Layout/SpaceInsideHashLiteralBraces` when using method argument that both key and value are hash literals. ([a contributor][])
* [[ref]]([ref]): Fix clobbering error on `Lint/EmptyConditionalBody`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/BlockDelimiters` when specifying `EnforcedStyle: semantic` and using a single line block with {} followed by a safe navigation method call. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/RedundantRequireStatement` when using redundant `require` with modifier form. ([a contributor][])

### Changes

* [[ref]]([ref]): Check newline in empty reference bracket on `Layout/SpaceInsideReferenceBrackets`. ([a contributor][])
* [[ref]]([ref]): Update the `Style/ModuleFunction` documentation to suggest `class << self` as an alternative. ([a contributor][])
* [[ref]]([ref]): Allow multiple `elsif` for `Style/IfWithBooleanLiteralBranches`. ([a contributor][])
* [[ref]]([ref]): Report the count of files in the Worst and the Offense Count formatters. ([a contributor][])

## 1.37.1 (2022-10-24)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/AccessModifierDeclarations` when using access modifier in a block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/OperatorMethodCall` when a constant receiver uses an operator method. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/CollectionCompact` when using `reject` method and receiver is a variable. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OperatorMethodCall` when using `obj.!`. ([a contributor][])
* [[ref]]([ref]): Fix an error when specifying `SuggestExtensions: true`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantStringEscape` when using character literals (e.g. `?a`). ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/RedundantStringEscape`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantStringEscape` cop when using `?\n` string character literal. ([a contributor][])

## 1.37.0 (2022-10-20)

### New features

* [[ref]]([ref]): Add new `Lint/DuplicateMagicComment` cop. ([a contributor][])
* [[ref]]([ref]): Add `--no-exclude-limit` CLI option. ([a contributor][])
* [[ref]]([ref]): Add autocorrect for `Style/StaticClass`. ([a contributor][])
* [[ref]]([ref]): Add `AllowedMethods` and `AllowedPatterns` for `Lint/NestedMethodDefinition`. ([a contributor][])
* [[ref]]([ref]): Implement `Lint/DuplicateMethods` for object singleton class. ([a contributor][])
* [[ref]]([ref]): Make `rubocop` command aware of `--server` option from .rubocop and RUBOCOP_OPTS. ([a contributor][])
* [[ref]]([ref]): Add new `Style/OperatorMethodCall` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantStringEscape` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix server mode behavior when using `--stderr`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RequireParentheses` when using ternary operator in square brackets. ([a contributor][])
* [[ref]]([ref]): Preserve comments on `Style/AccessModifierDeclarations` autocorrection. ([a contributor][])
* [[ref]]([ref]): Support `super` method in `Layout/FirstArgumentIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantRegexpCharacterClass` when using starting with "\0" number. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/SafeNavigationChain` when safe navigation on the right-hand side of the arithmetic operator. ([a contributor][])
* [[ref]]([ref]): Do not autocorrect parentheses for calls in assignments in conditional branches for `Style/MethodCallWithArgsParentheses` with `omit_parentheses`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ParallelAssignment` when using parallel assignment in singleton method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantBegin` when using endless method definition for `begin` with multiple statements. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RedundantDirGlobSort` when using `Dir.glob` with multiple arguments. ([a contributor][])
* [[ref]]([ref]): Check comments for disables in `RedundantInitialize` cop. ([a contributor][])
* [[ref]]([ref]): Fix clobbering exception in EmptyConditionalBody cop when if branch is empty but else is not. ([a contributor][])
* [[ref]]([ref]): Fix an error occurred for `Style/SymbolArray` and `Style/WordArray` when empty percent array. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantCondition`  when using redundant brackets access condition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/CollectionCompact` when using `to_enum.reject` or `lazy.reject` methods with Ruby 3.0 or lower. ([a contributor][])
* [[ref]]([ref]): Fix an autocorrect for `Lint/EmptyConditionalBody` that causes a SyntaxError when missing `if` and `else` body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/SafeNavigationChain` when using `+@` and `-@` methods. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashSyntax` when without parentheses call expr follows after nested method call. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/DuplicateRegexpCharacterClassElement` when using regexp character starts with escaped zero number. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/UnusedMethodArgument` and `Style::ExplicitBlockArgument` when autocorrection conflicts for `&block` argument. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/RedundantCopDisableDirective` when disable directive contains free comment. ([a contributor][])
* [[ref]]([ref]): Preserve comments on `Style/AccessorGrouping` autocorrection. ([a contributor][])
* [[ref]]([ref]): Fix an error when running 3rd party gem that does not require server. ([a contributor][])

### Changes

* [[ref]]([ref]): Implement correct behavior for compact mode for `Layout/SpaceInsideArrayLiteralBrackets`. ([a contributor][])
* [[ref]]([ref]): `Style/NegatedIfElseCondition` also checks negative conditions inside parentheses. ([a contributor][])
* [[ref]]([ref]): Mark `Lint/OrderedMagicComments` as unsafe autocorrection. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantRequireStatement` aware of `pp`, `ruby2_keywords`, and `fiber`. ([a contributor][])
* [[ref]]([ref]): Raise error when both safe and unsafe autocorrect options are specified. ([a contributor][])
* [[ref]]([ref]): Detect empty Hash literal braces containing only newlines and spaces on `Layout/SpaceInsideHashLiteralBraces`. ([a contributor][])

## 1.36.0 (2022-09-01)

### New features

* [[ref]]([ref]): Add `AllowOnSelfClass` option to `Style/CaseEquality`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop for `Layout/SpaceInsideBlockBraces` when `EnforcedStyle` is `no_space` and using multiline block. ([a contributor][])
* [[ref]]([ref]): Skip forking off extra processes for parallel inspection when only a single file needs to be inspected. ([a contributor][])
* [[ref]]([ref]): Fix a huge performance regression between 1.32.0 and 1.33.0. ([a contributor][])
* [[ref]]([ref]): Fix an autocorrection error for `Lint/EmptyConditionalBody` when some conditional branch is empty. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashTransformKeys` and `Style/HashTransformValues` when not using transformed block argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when using parentheses with pin operator except for variables. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ShadowingOuterLocalVariable` when conditional with if/elsif/else branches. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `AllowedPatterns` of `Lint/AmbiguousBlockAssociation` when using a method chain. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/IndentationWidth` when using aligned empty `else` in pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix possible wrong autocorrection in namespace on `Style/PerlBackrefs`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add more autocorrect support on `Style/EachForSimpleLoop`. ([a contributor][])
* [[ref]]([ref]): Add `as` to `AllowedNames` in default configuration for `Naming/MethodParameterName` cop. ([a contributor][])
* [[ref]]([ref]): Add autocorrect support to `Style/AccessModifierDeclarations`. ([a contributor][])
* [[ref]]([ref]): Add server mode status to `-V` option. ([a contributor][])

## 1.35.1 (2022-08-22)

### Bug fixes

* [[ref]]([ref]): Make `Style/SafeNavigation` aware of a redundant nil check. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/LiteralInInterpolation` when using `"#{nil}"`. ([a contributor][])
* [[ref]]([ref]): Fix an error when ERB pre-processing of the configuration file. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/NonAtomicFileOperation` when using `FileTest.exist?` as a condition for `elsif`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SoleNestedConditional` when using nested conditional and branch contains a comment. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/Next` when line break before condition. ([a contributor][])

## 1.35.0 (2022-08-12)

### New features

* [[ref]]([ref]): Add `Style/MagicCommentFormat` cop. ([a contributor][], [a contributor][])
* [[ref]]([ref]): New option (`consistent`) for `EnforcedShorthandSyntax` in `Style/HashSyntax` to avoid mixing shorthand and non-shorthand hash keys in ruby 3.1. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/ShadowingOuterLocalVariable` when the same variable name as a block variable is used in return value assignment of `if`. ([a contributor][])
* [[ref]]([ref]): Fix an error when .rubocop.yml is empty. ([a contributor][])
* [[ref]]([ref]): Fix numblock support to `Layout/BlockAlignment`, `Layout/BlockEndNewline`, `Layout/EmptyLinesAroundAccessModifier`, `Layout/EmptyLinesAroundBlockBody`, `Layout/IndentationWidth`, `Layout/LineLength`, `Layout/MultilineBlockLayout`, `Layout/SpaceBeforeBlockBraces`, `Lint/NextWithoutAccumulator`, `Lint/NonDeterministicRequireOrder`, `Lint/RedundantWithIndex`, `Lint/RedundantWithObject`, `Lint/UnreachableLoop`, `Lint/UselessAccessModifier`, `Lint/Void`, `Metrics/AbcSize`, `Metrics/CyclomaticComplexity`, `Style/CollectionMethods`, `Style/CombinableLoops`, `Style/EachWithObject`, `Style/For`, `Style/HashEachMethods`, `Style/InverseMethods`, `Style/MethodCalledOnDoEndBlock`, `Style/MultilineBlockChain`, `Style/Next`, `Style/ObjectThen`, `Style/Proc`, `Style/RedundantBegin`, `Style/RedundantSelf`, `Style/RedundantSortBy` and `Style/TopLevelMethodDefinition`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect autocomplete in `Style/RedundantParentheses` when a heredoc is used in an array. ([a contributor][])
* [[ref]]([ref]): Fix loading behavior on running without `bundle exec`. ([a contributor][])
* [[ref]]([ref]): Make `Style/ArgumentsForwarding` aware of anonymous block argument. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassMethodsDefinitions` for non-self receivers. ([a contributor][])

### Changes

* [[ref]]([ref]): Depend on rubocop-ast 1.20.1 for numblocks support in #macro?. ([a contributor][])

## 1.34.1 (2022-08-09)

### Bug fixes

* [[ref]]([ref]): Fix an error when running `rubocop` without `bundle exec`. ([a contributor][])

## 1.34.0 (2022-08-09)

### New features

* [[ref]]([ref]): Add new `InternalAffairs/SingleLineComparison` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Require RuboCop AST 1.20.0+ to fix a false positive for `Lint/OutOfRangeRegexpRef` when using fixed-encoding regopt. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ShadowingOuterLocalVariable` conditional statement and block variable. ([a contributor][])
* [[ref]]([ref]): `min` and `max` results in false positives for `Style/SymbolProc` similarly to `select` and `reject`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/DoubleNegation` when there is a hash or an array at return location of method. ([a contributor][])
* [[ref]]([ref]): Fix an obsolete option configuration values are duplicated when generating `.rubocop_todo.yml`. ([a contributor][])
* [[ref]]([ref]): Fix crash with `Layout/BlockEndNewline` heredoc detection. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Debugger` to be able to handle method chains correctly. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantParentheses` to be able to detect offenses and properly correct when the end parentheses and comma are on their own line. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SoleNestedConditional` to properly wrap `block` and `csend` nodes when necessary. ([a contributor][])
* [[ref]]([ref]): Mark autocorrection for `Lint/EmptyConditionalBody` as unsafe. ([a contributor][])
* [[ref]]([ref]): Restore `RuboCop::ConfigLoader.project_root` as deprecated. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `AllowedPatterns` to `Style/NumericLiterals`. ([a contributor][])
* [[ref]]([ref]): Allow `Style/TernaryParentheses` to take priority over `Style/RedundantParentheses` when parentheses are enforced. ([a contributor][])
* [[ref]]([ref]): Show tip for suggested extensions that are installed but not loaded in .rubocop.yml. ([a contributor][])
* [[ref]]([ref]): Support Bundler-like namespaced feature on require config. ([a contributor][])
* [[ref]]([ref]): Require Parser 3.1.2.1 or higher. ([a contributor][])

## 1.33.0 (2022-08-04)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/FirstArgumentIndentation` when specifying `EnforcedStyle: with_fixed_indentation` of `Layout/ArgumentAlignment` and `EnforcedStyle: consistent` of `Layout/FirstArgumentIndentation` and enabling `Layout/FirstMethodArgumentLineBreak`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/ClassAndModuleChildren` when using nested one-liner class. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashExcept` when using `reject` and calling `include?` method with symbol array and second block value. ([a contributor][])
* [[ref]]([ref]): Fix an autocorrect for `Style/RedundantSort` with logical operator. ([a contributor][])
* [[ref]]([ref]): Make server mode aware of `CacheRootDirectory` config option value, `RUBOCOP_CACHE_ROOT`, and `XDG_CACHE_HOME` environment variables. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantCondition` when branches contains arithmetic operation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SymbolProc` when using `Hash#reject`. ([a contributor][])
* [[ref]]([ref]): Make server mode aware of `--cache-root` command line option. ([a contributor][])
* [[ref]]([ref]): Fix an error when using `changed_parameters` in obsoletion.yml by external library. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassEqualityComparison` autocorrection within module. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/BlockEndNewline` when multiline block `}` is not on its own line and using heredoc argument. ([a contributor][])

### Changes

* [[ref]]([ref]): Don't hash shared libraries for cache key. ([a contributor][])
* [[ref]]([ref]): Add autocorrection to `Lint/EmptyConditionalBody`. ([a contributor][])
* [[ref]]([ref]): Deprecate `IgnoredMethods` option in favor of the `AllowedMethods` and `AllowedPatterns` options. ([a contributor][])

## 1.32.0 (2022-07-21)

### New features

* [[ref]]([ref]): Add new `Style/EmptyHeredoc` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/MultilineMethodParameterLineBreaks` cop. ([a contributor][])
* [[ref]]([ref]): Support `AllowComments` option for `Style/EmptyElse`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RequireRangeParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Break long method definitions when auto-correcting. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Make `Lint/DeprecatedClassMethods` aware of `ENV.clone` and `ENV.dup`. ([a contributor][])
* [[ref]]([ref]): Relax `Style/FetchEnvVar` to allow `ENV[]` in LHS of `||`. ([a contributor][])
* [[ref]]([ref]): Fix recursive deletion to suppression in `Lint/NonAtomicFileOperation`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/Semicolon` when using endless range before semicolon. ([a contributor][])
* [[ref]]([ref]): Fix a suggestions for safer conversions for `Lint/NonAtomicFileOperation`. ([a contributor][])
* [[ref]]([ref]): Fix the value of `Enabled` leaking between configurations. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow autocorrecting with -P/--parallel and make it the default. ([a contributor][])
* Add EnforcedStyle (leading/trailing) configuration to `Layout::LineContinuationLeadingSpace`. ([a contributor][])
* [[ref]]([ref]): Preserve multiline semantics on `Style/SymbolArray` and `Style/WordArray`. ([a contributor][])
* [[ref]]([ref]): Avoid buffering stdout when running in server mode. ([a contributor][])
* [[ref]]([ref]): Add autocorrect support for `Lint/SafeNavigationChain`. ([a contributor][])
* [[ref]]([ref]): Support safe navigation operator on `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Require RuboCop AST 1.9.1 or higher. ([a contributor][])

## 1.31.2 (2022-07-07)

### Bug fixes

* [[ref]]([ref]): Fix false negatives in `Style/DocumentationMethod` when a public method is defined after a private one. ([a contributor][])
* [[ref]]([ref]): Fix performance issue for `Layout/FirstHashElementIndentation` and `Layout/FirstArrayElementIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix an error when using `rubocop:auto_correct` deprecated custom rake task. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/NonAtomicFileOperation` when using complex conditional. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantParentheses` when parens around a receiver of a method call with an argument. ([a contributor][])
* [[ref]]([ref]): Fix merging of array parameters in either parent of default config. ([a contributor][])

## 1.31.1 (2022-06-29)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/LineContinuationSpacing` when using continuation keyword `\` after `__END__`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/LiteralAsCondition` when using a literal in `case-in` condition where the match variable is used in `in` are accepted as a pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/NonAtomicFileOperation` when using `FileTest.exist?` with `if` condition that has `else` branch. ([a contributor][])
* [[ref]]([ref]): Require JSON 2.3 or higher to fix an incompatible JSON API error. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashExcept` when using a non-literal collection receiver for `include?`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Layout/FirstHashElementIndentation`. ([a contributor][])
* [[ref]]([ref]): Recover 7x slow running `rubocop`. ([a contributor][])

## 1.31.0 (2022-06-27)

### New features

* [[ref]]([ref]): Add new global `ActiveSupportExtensionsEnabled` option. ([a contributor][])
* [[ref]]([ref]): Add specification_version and rubygems_version to `Gemspec/DeprecatedAttributeAssignment`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/NonAtomicFileOperation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/LineContinuationLeadingSpace` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/LineContinuationSpacing` cop. ([a contributor][])
* [[ref]]([ref]): Integrate rubocop-daemon to add server options. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ConstantOverwrittenInRescue` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Update `Style/EmptyMethod` to not correct if the correction would exceed the configuration for `Layout/LineLength`. ([a contributor][])
* [[ref]]([ref]): Enhance `Style/HashExcept` to support array inclusion checks. ([a contributor][])
* [[ref]]([ref]): Handle `ClobberingError` in `Style/NestedTernaryOperator` when there are multiple nested ternaries. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Layout/FirstHashElementIndentation` and `Layout/FirstArrayElementIndentation`. ([a contributor][])
* Fix `rubocop -V` not displaying the version information for rubocop-graphql, rubocop-md and rubocop-thread_safety. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/MultilineTernaryOperator` when the false branch is on a separate line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ParenthesesAsGroupedExpression` when using safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceInsideBlockBraces` for blocks with numbered arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BlockDelimiters` for blocks with numbered arguments. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/ConditionalAssignment` with `EnforcedStyle: assign_inside_condition` when op-assigning a variable inside a `resbody`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/FormatStringToken` false positive with formatted input and `template` style enforced, and add autocorrection. ([a contributor][])

### Changes

* [[ref]]([ref]): Change output timing of GitHubActionsFormatter. ([a contributor][])
* [[ref]]([ref]): Deprecate `rubocop:auto_correct` custom rake task and newly split `rubocop:autocorrect` and `rubocop:autocorrect-all` custom rake tasks. ([a contributor][])
* [[ref]]([ref]): Change RangeHelp#range_with_surrounding_space to allow passing the range as a positional argument. ([a contributor][])
* [[ref]]([ref]): Add ignore case for `Layout/EmptyLinesAroundAttributeAccessor` when there is a comment line on the next line. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** integrate `Gemspec/DateAssignment` into `Gemspec/DeprecatedAttributeAssignment`. ([a contributor][])
* [[ref]]([ref]): Restore `Lint/UselessElseWithoutRescue` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/GuardClause` a bit more lenient when the replacement would make the code more verbose. ([a contributor][])

## 1.30.1 (2022-06-06)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/StringConcatenation` when `Mode: conservative` and first operand is not string literal. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FetchEnvVar` in the body with assignment method. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `EnforcedStyle: with_first_argument` of `Layout/ArgumentAlignment` and `EnforcedColonStyle: separator` of `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix `--ignore-unrecognized-cops` option always showing empty warning even if there was no problem. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/AccessorMethodName` with type of the first argument is other than `arg`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SafeNavigation` when `TargetRubyVersion: 2.2` or lower. ([a contributor][])

### Changes

* [[ref]]([ref]): Update auto-gen-config's comment re auto-correct for `SafeAutoCorrect: false`. ([a contributor][])

## 1.30.0 (2022-05-26)

### New features

* [[ref]]([ref]): Add new `Gemspec/DeprecatedAttributeAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MapCompactWithConditionalBlock` cop. ([a contributor][])
* [[ref]]([ref]): Add command-line option `--ignore-unrecognized-cops` to ignore any unknown cops or departments in .rubocop.yml. ([a contributor][])
* [[ref]]([ref]): Add Sorbet's `typed` sigil as a magic comment. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Recover Ruby 2.1 code analysis using `TargetRubyVersion: 2.1`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Layout/IndentationWidth` to leave module/class body unchanged to avoid infinite autocorrect loop with `Layout/IndentationConsistency` when body trails after class/module definition. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/RedundantCondition` when the branches call the same method on different receivers. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/For` when using array with operator methods as collection. ([a contributor][])
* [[ref]]([ref]): Fix default Ruby version from 2.5 to 2.6. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/SymbolProc` when method has no arguments and `AllowMethodsWithArguments: true`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/RedundantBegin`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FetchEnvVar` in conditions. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `EnforcedStyle: with_first_argument` of `Layout/ArgumentAlignment` and `EnforcedColonStyle: separator` of `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Recover Ruby 2.4 code analysis using `TargetRubyVersion: 2.4`. ([a contributor][])
* [[ref]]([ref]): Recover Ruby 2.0 code analysis using `TargetRubyVersion: 2.0`. ([a contributor][])
* [[ref]]([ref]): Recover Ruby 2.2 code analysis using `TargetRubyVersion: 2.2`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/HashSyntax` to exclude files that violate it with `EnforceHashShorthandSyntax` when running `auto-gen-config`. ([a contributor][])
* [[ref]]([ref]): Fix infinite autocorrection loop in `Style/AccessorGrouping` when combining multiple of the same accessor. ([a contributor][])
* [[ref]]([ref]): Fix `LineBreakCorrector` so that it won't remove a semicolon in the class/module body. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SoleNestedConditional` when using `unless` and `&&` without parens in the outer condition and nested modifier condition. ([a contributor][])
* [[ref]]([ref]): Fix automatically appended path for `inherit_from` by `auto-gen-config` is incorrect if specified config file in a subdirectory as an option. ([a contributor][])
* [[ref]]([ref]): Recover Ruby 2.3 code analysis using `TargetRubyVersion: 2.3`. ([a contributor][])
* [[ref]]([ref]): Fix `--auto-gen-config` command option ignores specified config file by option. ([a contributor][])

### Changes

* [[ref]]([ref]): Change "auto-correct" to "autocorrect" in arguments, documentation, messages, comments, and specs. ([a contributor][])
* [[ref]]([ref]): Mark `Style/RedundantInterpolation` as unsafe autocorrection. ([a contributor][])
* [[ref]]([ref]): Markdown formatter: skip files with no offenses. ([a contributor][])

## 1.29.1 (2022-05-12)

### Bug fixes

* [[ref]]([ref]): Restore the specification to `TargetRubyVersion: 2.5`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FetchEnvVar` when using the same `ENV` var as `if` condition in the body. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NonDeterministicRequireOrder` aware of `require_relative`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/RedundantCondition` when there are parenthesized method calls in each branch. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RaiseArgs` when error type class constructor with keyword arguments and message argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Naming/InclusiveLanguage` string with invalid byte sequence in UTF-8. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/RedundantCondition` if argument for method in else branch is hash without braces. ([a contributor][])

## 1.29.0 (2022-05-06)

### New features

* [[ref]]([ref]): Add new `Gemspec/DependencyVersion` cop. ([a contributor][])
* [[ref]]([ref]): Add markdown formatter. ([a contributor][])
* [[ref]]([ref]): Add `AllowedPatterns` configuration option to `Naming/VariableNumber` and `Naming/VariableName`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EnvHome` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/DoubleNegation` when using `define_method` or `define_singleton_method`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FetchEnvVar` when calling a method with safe navigation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FetchEnvVar` when comparing with `ENV['TERM']`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/RaiseArgs` with `EnforcedStyle: compact` and exception object is assigned to a local variable. ([a contributor][])
* [[ref]]([ref]): Enhance `Style/RedundantCondition` by considering the case that variable assignments in each branch. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop on `Style/MultilineTernaryOperator` if using assignment method and condition/branch is multiline. ([a contributor][])
* [[ref]]([ref]): Fix validation for command-line options combination of `--display-only-fail-level-offenses` and `--auto-correct`. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Compatibility)** Drop support for Ruby 2.5 and JRuby 9.2 (CRuby 2.5 compatible). ([a contributor][])
* [[ref]]([ref]): Enhance the autocorrect for `Style/FetchEnvVar`. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Retire `Lint/UselessElseWithoutRescue` cop. ([a contributor][])

## 1.28.2 (2022-04-25)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/AmbiguousBlockAssociation` when using proc is used as a last argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeBrackets` when there is a dot before brackets. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BlockDelimiters` unexpectedly deletes block on moving comment if methods with block are chained. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SingleArgumentDig` when using dig with arguments forwarding. ([a contributor][])
* [[ref]]([ref]): Fix a false positive and a true negative for `Style/FetchEnvVar`. ([a contributor][])

## 1.28.1 (2022-04-21)

### Bug fixes

* [[ref]]([ref]): Fix crash on CodeLengthCalculator if method call is not parenthesized. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FetchEnvVar` when `ENV['key']` is a receiver of `||=`. ([a contributor][])

## 1.28.0 (2022-04-21)

### New features

* [[ref]]([ref]): Add `AllowComments` option to `Style/RedundantInitialize` is true by default. ([a contributor][])
* [[ref]]([ref]): Support autocorrection for `Style/RedundantInitialize`. ([a contributor][])
* [[ref]]([ref]): Add `Security/CompoundHash` cop. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Add `use_builtin_english_names` style to `Style/SpecialGlobalVars`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ObjectThen` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FetchEnvVar` cop. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/DuplicateRequire`. ([a contributor][])
* [[ref]]([ref]): Add command line options `--display-only-correctable` and `--display-only-safe-correctable`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an infinite loop at autocorrect for `Layout/CaseIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultilineTernaryOperator` when returning a multiline ternary operator expression with `break`, `next`, or method call. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for `Style/SoleNestedConditional` causes logical error when using a outer condition of method call by omitting parentheses for method arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantRegexpCharacterClass` when using regexp character class with a character class containing multiple unicode code-points. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/DoubleNegation` when inside returned conditional clauses with Ruby 2.7's pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SingleArgumentDig` when using multiple `dig` in a method chain. ([a contributor][])
* [[ref]]([ref]): Fix crash with trailing tabs in heredocs for `Layout/TrailingWhitespace`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for `Layout/MultilineMethodCallIndentation` breaks indentation for nesting of method calls. ([a contributor][])
* [[ref]]([ref]): Fix incorrect code length calculation for few more patterns of hash folding asked. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SpecialGlobalVars` when global variable as Perl name is used multiple times. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/EmptyConditionalBody` when missing second `elsif` body. ([a contributor][])
* [[ref]]([ref]): Fix code length calculation when kwargs written in single line. ([a contributor][])

### Changes

* [[ref]]([ref]): Deprecate `IgnoredPatterns` in favour of `AllowedPatterns`. ([a contributor][])
* [[ref]]([ref]): Add `AllowConsecutiveConditionals` option to `Style/GuardClause` and the option is false by default. ([a contributor][])
* [[ref]]([ref]): Mark `Style/RedundantInitialize` as unsafe. ([a contributor][])
* [[ref]]([ref]): Add `AllowComments` option to `Style/SymbolProc` and the option is false by default. ([a contributor][])

## 1.27.0 (2022-04-08)

### New features

* [[ref]]([ref]): Add new `Lint/RefinementImportMethods` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantInitialize` cop to check for unnecessary `initialize` methods. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/IncompatibleIoSelectWithFiberScheduler` when using `IO.select` with read (or write) argument and using return value. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RaiseArgs` when `raise` with `new` method without receiver. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ShadowingOuterLocalVariable` conditional statement and block variable. ([a contributor][])
* [[ref]]([ref]): Fix `--display-style-guide` so it works together with `--format offenses`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Naming/BlockForwarding` when the block argument is assigned. ([a contributor][])
* [[ref]]([ref]): Improve the handling of comments in `Lint/EmptyConditionalBody`, `Lint/EmptyInPattern` and `Lint/EmptyWhen` when `AllowComments` is set to `true`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UnusedMethodArgument` when using `raise NotImplementedError` with optional arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashSyntax` when `return` with one line `if` condition follows (without parentheses). ([a contributor][])
* [[ref]]([ref]): Fix false negative inside `do`..`end` for `Layout/RedundantLineBreak`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/FileWrite` when a splat argument is passed to `f.write`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/DoubleNegation` with `EnforcedStyle: allowed_in_returns` when inside returned conditional clauses. ([a contributor][])
* [[ref]]([ref]): Fix an incorrectly adds a disable statement for `Layout/SpaceInsideArrayLiteralBrackets` with `--disable-uncorrectable`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/LambdaWithoutLiteralBlock` when using lambda with a symbol proc. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `MaxChainLength` option to `Style/SafeNavigation` and the option is 2 by default. ([a contributor][])

## 1.26.1 (2022-03-22)

### Bug fixes

* [[ref]]([ref]): Fix error for auto-correction of `unless`/`else` nested inside each other. ([a contributor][])
* [[ref]]([ref]): Make `Style/SelectByRegexp` aware of `ENV` const. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/SymbolConversion` when using a quoted symbol key with hash rocket. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/MultilineMethodCallIndentation` when using `EnforcedStyle: indented` with indented assignment method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/LineLength` when long URIs in yardoc comments to have titles. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SoleNestedConditional` raises exception when inspecting `if ... end if ...`. ([a contributor][])

## 1.26.0 (2022-03-09)

### New features

* [[ref]]([ref]): Add new `Style/NestedFileDirname` cop. ([a contributor][])
* [[ref]]([ref]): Support `TargetRubyVersion 3.2` (experimental). ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/InheritException` when inheriting a standard lib exception class that is not a subclass of `StandardError`. ([a contributor][])
* [[ref]]([ref]): Make `Style/DefWithParentheses` aware of endless method definition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashSyntax` when local variable hash key and hash value are the same. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Security/YAMLLoad` when using Ruby 3.1+ (Psych 4). ([a contributor][])
* [[ref]]([ref]): `Lint/RedundantDirGlobSort` unset SafeAutoCorrect. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/StringConcatenation` when string concatenation with multiline heredoc text. ([a contributor][])
* [[ref]]([ref]): Fix an error when using regexp with non-encoding option. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessTimes` when using `1.times` with method chain. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Lint/InheritException` as unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Change `EnforcedStyle` from `runtime_error` to `standard_error` for `Lint/InheritException`. ([a contributor][])
* [[ref]]([ref]): Update auto-gen-config's auto-correction comments to be more clear. ([a contributor][])
* [[ref]]([ref]): Mark `Style/For` as unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Improve help string for `--fail-level` CLI option. ([a contributor][])

## 1.25.1 (2022-02-03)

### Bug fixes

* [[ref]]([ref]): Fix a false positive and negative for `Style/HashSyntax` when using hash value omission. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantBegin` when assigning nested `begin` blocks. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when setting `EnforcedStyle: omit_parentheses` and using hash value omission with modifier from. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/RescueEnsureAlignment` when using `.()` call with block. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/HashAlignment` when `EnforcedStyle: with_fixed_indentation` is specified for `Layout/ArgumentAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/HashSyntax` when `Hash[foo: foo]` or `{foo: foo}` is followed by a next expression. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SwapValues` when assigning receiver object at `def`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundExceptionHandlingKeywords` when `rescue` and `end` are on the same line. ([a contributor][])

## 1.25.0 (2022-01-18)

### New features

* [[ref]]([ref]): Support `EnforcedShorthandSyntax: either` option for `Style/HashSyntax`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `EnforcedStyle: explicit` of `Naming/BlockForwarding`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/CollectionCompact` when without receiver for bad methods. ([a contributor][])
* [[ref]]([ref]): Use `:ambiguous_regexp` to detect ambiguous Regexp in Ruby 3. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/TernaryParentheses` when using `in` keyword pattern matching as a ternary condition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when using hash value omission. ([a contributor][])
* [[ref]]([ref]): Improve ArgumentAlignment detection and correction for keyword arguments. ([a contributor][])
* [[ref]]([ref]): Fix cop generator for nested departments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashSyntax` when omitting the value. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/BlockForwarding` when using multiple proc arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/IncompatibleIoSelectWithFiberScheduler` when using `IO.select` with the first argument only. ([a contributor][])
* [[ref]]([ref]): Fix `Style/Sample` crash on beginless and endless range shuffle indexes. ([a contributor][])
* [[ref]]([ref]): Fix `Gemspec/RequiredRubyVersion` version matcher when Gem::Requirement.new is used and initialised with multiple requirements. ([a contributor][])

### Changes

* [[ref]]([ref]): Require Parser 3.1.0.0 or higher. ([a contributor][])

## 1.24.1 (2021-12-31)

### Bug fixes

* [[ref]]([ref]): Fix autocorrect `Style/MapToHash` with multiline code. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Gemspec/RequireMFA` when .gemspec file contains `metadata` keys assignments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ParenthesesAsGroupedExpression` and an incorrect autocorrect for the cop with `Style/TernaryParentheses` when using ternary expression as a first argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` when using hash value omission. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Naming/BlockForwarding` using explicit block forwarding without method definition parentheses. ([a contributor][])
* [[ref]]([ref]): Make `Style/MethodDefParentheses` aware of Ruby 3.1's anonymous block forwarding. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/FileWrite` when using heredoc argument. ([a contributor][])
* [[ref]]([ref]): Require rubocop-ast 1.15.1 to fix a false positive for `Style/CombinableLoops` when the same method with different arguments and safe navigation. ([a contributor][])

## 1.24.0 (2021-12-23)

### New features

* [[ref]]([ref]): Support Ruby 3.1's anonymous block forwarding syntax. ([a contributor][])
* [[ref]]([ref]): Support Ruby 3.1's hash value omission syntax for `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Add `AllowedNumbers` option to `Style/NumericLiterals`. ([a contributor][])
* [[ref]]([ref]): Add new `Naming/BlockForwarding` cop. ([a contributor][])
* [[ref]]([ref]): Add `EnforcedShorthandSyntax` option to `Style/HashSyntax` cop to support Ruby 3.1's hash value omission syntax by default. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MapToHash` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FileRead` cop. ([a contributor][])
* [[ref]]([ref]): Support Ruby 3.1's hash value omission syntax for `Layout/SpaceAfterColon`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FileWrite` cop. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's numbered parameter for `Metrics/BlockLength`, `Metrics/ClassLength`, `Metrics/MethodLength`, and `Metrics/ModuleLength` cops. ([a contributor][])
* [[ref]]([ref]): Add cli option `--show-docs-url` to print out documentation url for given cops. ([a contributor][])
* [[ref]]([ref]): Make `Style/CollectionCompact` aware of block pass argument. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SoleNestedConditional` when using nested `if` within `if foo = bar`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Bundler/DuplicatedGem` when a gem conditionally duplicated within multi-statement bodies. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Layout/DotPosition` and `Style/RedundantSelf` when auto-correction conflicts. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantRegexpCharacterClass` when regexp containing an unescaped `#`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfInsideElse` to be able to handle `if-then` nested inside an `else` without clobbering. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/DeprecatedOpenSSLConstant` when building digest using an algorithm string and nested digest constants. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/EmptyCaseCondition` when using `when ... then` in `case` in a method call. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `InternalAffairs/UndefinedConfig` to suppress a false wrong namespace warning. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashConversion` when using `Hash[a || b]`. ([a contributor][])
* [[ref]]([ref]): Fix the following incorrect auto-correct for `Style/MethodCallWithArgsParentheses` with `Layout/SpaceBeforeFirstArg`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantInterpolation` when using a method call without parentheses in string interpolation. ([a contributor][])

### Changes

* [[ref]]([ref]): Deprecate `RuboCop::Cop::EnforceSuperclass` module. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DeprecatedClassMethods` aware of `ENV.freeze`. ([a contributor][])
* [[ref]]([ref]): Mark `Lint/IncompatibleIoSelectWithFiberScheduler` as unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Add configuration parameter `AllowForAlignment` in `Layout/CommentIndentation`. ([a contributor][])

## 1.23.0 (2021-11-15)

### New features

* [[ref]]([ref]): Add new `Lint/UselessRuby2Keywords` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/OpenStructUse` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Gemspec/RequireMFA` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/FormatStringToken` to respect `IgnoredMethods` with nested structures. ([a contributor][])
* [[ref]]([ref]): Fix `last_column` value for `JSONFormatter`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/StringLiterals` when `EnforcedStyle: double_quotes` and using single quoted string with backslash. ([a contributor][])
* [[ref]]([ref]): Fix inherit_from_remote should follow remote includes path starting with `./`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/Documentation` when using a cbase class. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ParenthesesAroundCondition` when parentheses in multiple expressions separated by semicolon. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/AmbiguousRange` when a range is composed of all literals except basic literals. ([a contributor][])

### Changes

* [[ref]]([ref]): Update `Naming::FileName` to recognize `Struct`s as classes that satisfy the `ExpectMatchingDefinition` requirement. ([a contributor][])
* [[ref]]([ref]): Update `Naming/FileName` to make `CheckDefinitionPathHierarchy` roots configurable. ([a contributor][])
* [[ref]]([ref]): Change `AllowAdjacentOneLineDefs` config parameter of `Layout/EmptyLineBetweenDefs` to `true` by default . ([a contributor][])
* [[ref]]([ref]): Make `Lint/NumberConversion` aware of `to_r`. ([a contributor][])

## 1.22.3 (2021-10-27)

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/StringLiterals` when using some meta characters (e.g. `'\s'`, `'\z'`) with `EnforcedStyle: double_quotes`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/SelectByRegexp` when using `lvar =~ blockvar` in a block. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Layout/DotPosition` when the selector is on the same line as the closing bracket of the receiver. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Lint/DeprecatedConstants` aware of `Net::HTTPServerException`. ([a contributor][])

## 1.22.2 (2021-10-22)

### Bug fixes

* [[ref]]([ref]): Fix `Layout/DotPosition` false positives when the selector and receiver are on the same line. ([a contributor][])
* [[ref]]([ref]): Fix `Style/HashTransformKeys` and `Style/HashTransformValues` incorrect auto-correction when inside block body. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SelectByRegexp` when using `match?` without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundExceptionHandlingKeywords` when `begin` and `rescue` are on the same line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/AmbiguousRange` when using `self` in a range literal. ([a contributor][])
* [[ref]]([ref]): Fix an error when inspecting a directory named `*`. ([a contributor][])
* [[ref]]([ref]): Fix `Bundler/GemComment` where it would not detect an offense in some cases when `OnlyFor` is set to `restrictive_version_specifiers`. ([a contributor][])

### Changes

* [[ref]]([ref]): Updated `Gemspec/RequiredRubyVersion` handle being set to blank values. ([a contributor][])
* [[ref]]([ref]): Unmark `AutoCorrect: false` from `Security/JSONLoad`. ([a contributor][])
* [[ref]]([ref]): Explicit block arg is not counted for `Metrics/ParameterLists`. ([a contributor][])

## 1.22.1 (2021-10-04)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/RequireRelativeSelfPath` when using a variable as an argument of `require_relative`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Layout/DotPosition` when a heredoc receives a method on the same line as the start sigil in `trailing` style. ([a contributor][])
* [[ref]]([ref]): Fix `Style/QuotedSymbols` handling escaped characters incorrectly. ([a contributor][])
* [[ref]]([ref]): Update `Style/SelectByRegexp` to ignore cases where the receiver appears to be a hash. ([a contributor][])

## 1.22.0 (2021-09-29)

### New features

* [[ref]]([ref]): Add `Safety` section to documentation for all cops that are `Safe: false` or `SafeAutoCorrect: false`. ([a contributor][])
* [[ref]]([ref]): Reorganize output of `rubocop --help` for better clarity. ([a contributor][])
* [[ref]]([ref]): Add new `Style/NumberedParametersLimit` cop. ([a contributor][])
* [[ref]]([ref]): Changed cop `SpaceInsideParens` to include a `compact` style. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RequireRelativeSelfPath` cop. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/SelectByRegexp`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/NumberedParameters` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowHttpProtocol` option to `Bundler/InsecureProtocolSource`. ([a contributor][])
* [[ref]]([ref]): Add new `Security/IoMethods` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Update `Layout/DotPosition` to be able to handle heredocs. ([a contributor][])
* [[ref]]([ref]): Update `Style/MutableConstant` to not consider multiline uninterpolated strings as unfrozen in ruby 3.0. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/RedundantLineBreak` adding extra space within method chains. ([a contributor][])
* [[ref]]([ref]): Fix crash with `Style/RedundantSort` when the block doesn't only contain a single `send` node. ([a contributor][])
* [[ref]]([ref]): Fix `Style/WordArray` to exclude files in `--auto-gen-config` when `percent` style is given but brackets are required. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/ArgumentsForwarding` when using only kwrest arg. ([a contributor][])
* [[ref]]([ref]): Update`Style/RedundantFreeze` to stop considering `ENV` values as immutable. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/LineLength` reported length when ignoring directive comments. ([a contributor][])
* [[ref]]([ref]): Fix configuration loading to not raise an error for an obsolete ruby version that is subsequently overridden. ([a contributor][])
* [[ref]]([ref]): Update `Lint/AssignmentInCondition` to not consider assignments within blocks in conditions. ([a contributor][])
* [[ref]]([ref]): Fix causing a variable to be shadowed from outside the rescue block in the logic of `Naming/RescuedExceptionsVariableName`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/AmbiguousOperatorPrecedence` with `and`/`or` operators. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantSelf` for pattern matching. ([a contributor][])
* [[ref]]([ref]): Fix how `MinDigits` is calculated for `Style/NumericLiterals` when generating a configuration file. ([a contributor][])

### Changes

* [[ref]]([ref]): Update `Lint/BooleanSymbol` to be `SafeAutoCorrect: false` rather than `Safe: false`. ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantSort` to be unsafe, and revert the special case for `size` from [[ref]]([ref]). ([a contributor][])
* [[ref]]([ref]): Update `Lint/ElseLayout` to be able to handle an `else` with only a single line. ([a contributor][])

## 1.21.0 (2021-09-13)

### New features

* [[ref]]([ref]): Add new `Lint/AmbiguousOperatorPrecedence` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/IncompatibleIoSelectWithFiberScheduler` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/NumberConversion` when using nested number conversion methods. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceAroundOperators` when match operators between `<<` and `+=`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantSort` when using `size` method in the block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SingleLineBlockChain` when method call chained on a new line after a single line block with trailing dot. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ExplicitBlockArgument` corrector assuming any existing block argument was named `block`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MutableConstant` when using non-interpolated heredoc in Ruby 3.0. ([a contributor][])

### Changes

* [[ref]]([ref]): Disable `Style/AsciiComments` by default. ([a contributor][])
* [[ref]]([ref]): Improve the messaging for `Style/Documentation` to be more clear about what class/module needs documentation. ([a contributor][])
* [[ref]]([ref]): Update `Naming/InclusiveLanguage` to be disabled by default. ([a contributor][])
* [[ref]]([ref]): Mark `Style/AndOr` as unsafe auto-correction. ([a contributor][])

## 1.20.0 (2021-08-26)

### New features

* [[ref]]([ref]): Make `Lint/Debugger` aware of debug.rb. ([a contributor][])
* [[ref]]([ref]): Add a new cop that enforces which bundler gem file to use. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/BlockDelimiters` when there is a comment after the closing brace and using method chaining. ([a contributor][])
* [[ref]]([ref]): Updated `Style/CommentAnnotation` to be able to handle multiword keyword phrases. ([a contributor][])
* [[ref]]([ref]): Update `Style/BlockDelimiters` to add `begin`...`end` when converting a block containing `rescue` or `ensure` to braces. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashExcept` when comparing with hash value. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `RubyJard` debugger calls to `DebuggerMethods` of `Lint/Debugger`. ([a contributor][])
* [[ref]]([ref]): Interpolated string literals are no longer frozen since Ruby 3.0. ([a contributor][])
* [[ref]]([ref]): Recognize shareable_constant_value magic comment. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Mark `Style/StructInheritance` as unsafe auto-correction. ([a contributor][])

## 1.19.1 (2021-08-19)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Layout/RescueEnsureAlignment` when using zsuper with block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantSelfAssignmentBranch` when using instance variable, class variable, and global variable. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/DoubleNegation` when `!!` is used at return location and before `rescue` keyword. ([a contributor][])
* [[ref]]([ref]): Fix `Style/Encoding` to handle more situations properly. ([a contributor][])
* [[ref]]([ref]): Fix conflict between `Style/SoleNestedConditional` and `Style/NegatedIf`/`Style/NegatedUnless`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantSelfAssignmentBranch` when using multiline `if` / `else` conditional assignment. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantBegin` when using one-liner with semicolon. ([a contributor][])

## 1.19.0 (2021-08-12)

### New features

* [[ref]]([ref]): Add `Lint/AmbiguousRange` cop to check for ranges with ambiguous boundaries. ([a contributor][])
* [[ref]]([ref]): Parallel static analysis by default. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's pattern matching for `Style/ConditionalAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantSelfAssignmentBranch` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Indent hash values in `Layout/LineEndStringConcatenationIndentation`. ([a contributor][])
* [[ref]]([ref]): Make `Style/IdenticalConditionalBranches` able to handle ternary `if`s. ([a contributor][])
* [[ref]]([ref]): Avoid slow regexp matches in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Treat constant assignment like other assignment in `Layout/SpaceAroundOperators`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error and a false auto-correction behavior for `Layout/EndAlignment` when using a conditional statement in a method argument. ([a contributor][])
* [[ref]]([ref]): Prevent an infinite loop when a detected method has fewer arguments than expected. ([a contributor][])
* [[ref]]([ref]): Update `Layout/EmptyLineAfterGuardClause` to not register an offense if there is another expression following the guard clause on the same line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/IdenticalConditionalBranches` when assigning to a variable used in a condition. ([a contributor][])
* [[ref]]([ref]): Parentheses are always required for `Style/MethodDefParentheses` when a forwarding argument (`...`) is used. ([a contributor][])
* [[ref]]([ref]): Fix false negatives involving heredocs for `Layout/SpaceBeforeComma`, `Layout/SpaceBeforeComment`, `Layout/SpaceBeforeSemicolon` and `Layout/SpaceInsideParens`. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop error for `Layout/HashAlignment` when `EnforcedStyle: with_fixed_indentation` is specified for `Layout/ArgumentAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/AmbiguousRegexpLiteral` when using nested method arguments without parentheses. ([a contributor][])
* [[ref]]([ref]) [rubocop-rspec#1126]([ref]): Fix `inherit_mode` for deeply nested configuration defined in extensions' default configuration. ([a contributor][])
* [[ref]]([ref]): Add `WholeWord` configuration to `Naming/InclusiveLanguage`'s `FlaggedTerms` config. ([a contributor][])
* [[ref]]([ref]): Don't register an offense when sort method has arguments for `Style/RedundantSort` cop. ([a contributor][])
* [[ref]]([ref]): Add require English for special globals. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ExplicitBlockArgument` adding a second set of parentheses. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/RescueEnsureAlignment` when aligned `rescue` keyword and leading dot. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of lines in heredocs with only spaces in `Layout/TrailingWhitespace`. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Style/CommentedKeyword` as unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Make `Layout/LeadingCommentSpace` aware of `#:nodoc`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/IdenticalConditionalBranches` as unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Update `Style/WordArray` to register an offense in `percent` style if any values contain spaces. ([a contributor][])
* [[ref]]([ref]): Enable basic autocorrection for `Style/Semicolon`. ([a contributor][])

## 1.18.4 (2021-07-23)

### New features

* [[ref]]([ref]): Support Ruby 2.7's pattern matching for `Lint/DuplicateBranch` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/LineLength` when a heredoc is used as the first element of an array. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/HashTransformValues` when value is a hash literal for `_.to_h{...}`. ([a contributor][])
* [[ref]]([ref]): Improve error message for top level department used in configuration. ([a contributor][])
* [[ref]]([ref]): Fix GitHub Actions formatter when running in non-default directory. ([a contributor][])
* [[ref]]([ref]): Make better auto-corrections in `Style/DoubleCopDisableDirective`. ([a contributor][])
* [[ref]]([ref]): Fix handling of comments in `Layout/ClassStructure` auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SingleLineMethods` when method body is enclosed in parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error and a false auto-correction behavior for `Layout/EndAlignment` when using operator methods and `EnforcedStyleAlignWith: variable`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for setter calls in `Layout/FirstArgumentIndentation`. ([a contributor][])

## 1.18.3 (2021-07-06)

### Bug fixes

* [[ref]]([ref]): Fix `--auto-gen-config` bug for `Style/HashSyntax`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for single line concatenation in `Layout/LineEndStringConcatenationIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/UselessTimes` when using block argument for `1.times`. ([a contributor][])
* [[ref]]([ref]): Fix reference to file in configuration override warning. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/BlockDelimiters` when there is a comment after the closing brace. ([a contributor][])
* [[ref]]([ref]): Add inspection of `class <<` to `Layout/SpaceAroundOperators`. ([a contributor][])
* [[ref]]([ref]): This PR fixes an incorrect auto-correct for `Style/SingleLineMethods` when using `return`, `break`, or `next` for one line method body in Ruby 3.0. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/HashAlignment` when using aligned hash argument for `proc.()`. ([a contributor][])

## 1.18.2 (2021-07-02)

### Bug fixes

* [[ref]]([ref]): Handle multiline string literals in `Layout/LineEndStringConcatenationIndentation`. ([a contributor][])
* [[ref]]([ref]): Make colon after comment annotation configurable. ([a contributor][])

## 1.18.1 (2021-06-30)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/HashAlignment` when setting `EnforcedStyle: with_fixed_indentation` of `Layout/ArgumentAlignment` and using misaligned keyword arguments. ([a contributor][])

### Changes

* [[ref]]([ref]): Set `CheckStrings: false` and Remove `master` from `FlaggedTerms` for `Naming/InclusiveLanguage`. ([a contributor][])

## 1.18.0 (2021-06-29)

### New features

* [[ref]]([ref]): Add new `Naming/InclusiveLanguage` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Bundler/GemVersion` cop not respecting git tags. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/LineLength` when using heredoc as the first method argument and omitting parentheses. ([a contributor][])
* [[ref]]([ref]): Add cop `Layout/LineEndStringConcatenationIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RegexpLiteral` when using a regexp starts with a blank as a method argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/ClosingParenthesisIndentation` when using keyword arguments. ([a contributor][])
* [[ref]]([ref]): Fix indentation in `Style/ClassAndModuleChildren`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `aggressive` and `conservative` modes of operation for `Style/StringConcatenation` cop. ([a contributor][])

## 1.17.0 (2021-06-15)

### New features

* [[ref]]([ref]): Disable all cop department with directive comment. ([a contributor][])
* [[ref]]([ref]): Add basic auth support to download raw yml config from private repo. ([a contributor][])
* [[ref]]([ref]): Support one-line pattern matching syntax for `Layout/SpaceAroundKeyword` and `Layout/SpaceAroundOperators`. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's pattern matching for `Layout/IndentationWidth` cop. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's `in` pattern syntax for `Lint/LiteralAsCondition`. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's pattern matching for `Style/IdenticalConditionalBranches` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/RegexpLiteral` when using `%r` regexp literal with `EnforcedStyle: omit_parentheses` of `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix empty line after guard clause with `and return` and heredoc. ([a contributor][])
* [[ref]]([ref]): Fix error in `Layout/HashAlignment` with an empty hash literal. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/DotPosition` when using only dot line. ([a contributor][])

## 1.16.1 (2021-06-09)

### Bug fixes

* [[ref]]([ref]): Fix `Style/RedundantSelf` to allow conditional nodes to use `self` in the condition when a variable named is shadowed inside. ([a contributor][])
* [[ref]]([ref]): Fix `Style/QuotedSymbols` for hash-rocket hashes. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/HashAlignment` when setting `EnforcedStyle: with_fixed_indentation` of `Layout/ArgumentAlignment` and using misaligned keyword arguments. ([a contributor][])
* [[ref]]([ref]): Allow braced numeric blocks in `omit_parentheses` style of `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix missing `AllowComments` option for `Lint/EmptyInPattern`. ([a contributor][])

## 1.16.0 (2021-06-01)

### New features

* [[ref]]([ref]): Support guard `if` and `unless` syntax keywords of Ruby 2.7's pattern matching for `Layout/SpaceAroundKeyword`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/IdenticalConditionalBranches`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/InPatternThen` cop. ([a contributor][])
* [[ref]]([ref]): Adds `AllowedReceivers` option for `Style/HashEachMethods`. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's `in` pattern syntax for `Layout/CaseIndentation`. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's pattern matching syntax for `Layout/SpaceAroundKeyword`. ([a contributor][])
* [[ref]]([ref]): Add `Style/QuotedSymbols` to enforce consistency in quoted symbols. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/EmptyInPattern` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MultilineInPatternThen` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false directive comment range for `Lint/RedundantCopDisableDirective`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/TopLevelMethodDefinition` when defining a top-level method after a class definition. ([a contributor][])
* [[ref]]([ref]): Fix incorrect corrections for `Layout/HashAlignment` when a `kwsplat` node is on the same line as a `pair` node with table style. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/HashAlignment` when set `EnforcedStyle: with_fixed_indentation` of `ArgumentAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/ArgumentAlignment` with `Layout/FirstHashElementIndentation` when setting `EnforcedStyle: with_fixed_indentation`. ([a contributor][])

### Changes

* [[ref]]([ref]): Change `Lint/SymbolConversion` to only quote with double quotes, since `Style/QuotedSymbols` can now correct those to the correct quotes as per configuration. ([a contributor][])

## 1.15.0 (2021-05-17)

### New features

* [[ref]]([ref]): Add `Style/TopLevelMethodDefinition` cop. ([a contributor][])
* [[ref]]([ref]): Support summary report for `JUnitFormatter`. ([a contributor][])
* [[ref]]([ref]): Make `Layout/ArgumentAlignment` aware of kwargs. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix autocorrection for `Layout/LineLength` to not move the first argument of an unparenthesized `send` node to the next line, which changes behaviour. ([a contributor][])
* [[ref]]([ref]): Fix invalid line splitting by `Layout/LineLength` for `send` nodes with heredoc arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyLiteral` to not register offenses for `String.new` when `Style/FrozenStringLiteralComment` is enabled. ([a contributor][])
* [[ref]]([ref]): Change `AllowDSLWriters` to true by default for `Style/TrivialAccessors`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantBegin` when using multi-line `if` in `begin` block. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/IndentationWidth` when using `ensure` in `do` ... `end` block. ([a contributor][])
* [[ref]]([ref]): Fix a clobbering error for `Style/ClassAndModuleChildren` cop with compact style. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassAndModuleChildren` cop to preserve comments. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Lint/Void` cop with ranges. ([a contributor][])

### Changes

* [[ref]]([ref]): Update `Lint/EmptyBlock` to handle procs the same way as lambdas. ([a contributor][])
* [[ref]]([ref]): Update `Style/NilLambda` to handle procs as well. ([a contributor][])
* [[ref]]([ref]): The parallel flag will now be automatically ignored when combined with `--cache false`. Previously, an error was raised and execution stopped. ([a contributor][])

## 1.14.0 (2021-05-05)

### New features

* [[ref]]([ref]): New cop `Bundler/GemVersion` requires or forbids specifying gem versions. ([a contributor][])
* [[ref]]([ref]): Support `TargetRubyVersion 3.1` (experimental). ([a contributor][])
* [[ref]]([ref]): Add cop `Layout/SingleLineBlockChain`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): `Style/StringLiterals` doesn't autocorrect global variable interpolation. ([a contributor][])
* [[ref]]([ref]): Fix two autocorrection issues for `Style/NegatedIfElseCondition`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SingleLineMethods` when defining setter method. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/NumberConversion` when `:to_f` is one of multiple method arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ClassAndModuleChildren` false negative for `compact` style when a class/module is partially nested. ([a contributor][])
* [[ref]]([ref]): Prevent infinite loops during symlink traversal. ([a contributor][])
* [[ref]]([ref]): Update `VariableForce` to be able to handle `case-match` nodes. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfUnlessModifier` when variable assignment is used in the branch body of if modifier. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SoleNestedConditional` when using nested `if` within `unless foo == bar`. ([a contributor][])
* [[ref]]([ref]): `Style/StringLiterals` autocorrects `'\\'` into `"\\"`. ([a contributor][])
* [[ref]]([ref]): Support deprecated Socket.gethostbyaddr and Socket.gethostbyname. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for block local variables in `Lint/UnusedBlockArgument`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UnreachableLoop` when using conditional `next` in a loop. ([a contributor][])

## 1.13.0 (2021-04-20)

### New features

* [[ref]]([ref]): Add `Layout/RedundantLineBreak` cop. ([a contributor][])
* [[ref]]([ref]): Add configuration parameter `InspectBlocks` to `Layout/RedundantLineBreak`. ([a contributor][])
* [[ref]]([ref]): Support `IgnoredMethods` option for `Lint/AmbiguousBlockAssociation`. ([a contributor][])
* [[ref]]([ref]): Support `restrictive_version_specifiers` option in `Bundler/GemComment` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix problem with inherited `Include` parameters. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/IfUnlessModifier` when using a method with heredoc argument. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantBegin` when using modifier `if` single statement in `begin` block. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/StructInheritance` when extending instance of `Struct` without `do` ... `end` and class body is empty and single line definition. ([a contributor][])
* [[ref]]([ref]): Avoid warning about Ruby version mismatch. ([a contributor][])
* [[ref]]([ref]): Resolve symlinks when excluding directories. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/MethodCallWithArgsParentheses` with `omit_parentheses` style on an endless `defs` node. ([a contributor][])
* [[ref]]([ref]): Treat parens around array items the same for children and deeper descendants. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/StringChars` when using `split` without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/HashConversion` when `Hash[]` as a method argument without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SingleLineMethods` when single line method call without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/HashConversion` when using `zip` method without argument in `Hash[]`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `EnforcedStyle: require_parentheses` of `Style/MethodCallWithArgsParentheses` with `Style/RescueModifier`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add --no-parallel (-P/--parallel cannot be combined with --auto-correct). ([a contributor][])
* [[ref]]([ref]): **(Compatibility)** Drop support for Ruby 2.4. ([a contributor][])
* [[ref]]([ref]): The parallel flag will now be automatically ignored when combined with `--auto-correct`, `--auto-gen-config`, or `-F/--fail-fast`. Previously, an error was raised and execution stopped. ([a contributor][])

## 1.12.1 (2021-04-04)

### Bug fixes

* [[ref]]([ref]): Fix when highlights contain multibyte characters. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `EnforcedStyle: require_parentheses` of `Style/MethodCallWithArgsParentheses` with `EnforcedStyle: conditionals` of `Style/AndOr`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLineAfterGuardClause` when using guard clause is after `rubocop:enable` comment. ([a contributor][])
* [[ref]]([ref]): Allow parentheses for forwarded args in `Style/MethodCallWithArgsParentheses`'s `omit_parentheses` style to avoid endless range ambiguity. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/MultilineMethodCallIndentation` triggering on method calls that look like operators. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/LineLength` when over limit at right hand side of multiple assignment. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantBegin` removing comments on assignment statement correction. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/AmbiguousOperator` with `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SingleLineMethods` when using single line class method definition. ([a contributor][])
* [[ref]]([ref]): Fix an error and an incorrect auto-correct for `Style/MultilineMethodSignature` when line break after opening parenthesis. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/HashConversion` when using  multi-argument `Hash[]` as a method argument. ([a contributor][])

## 1.12.0 (2021-03-24)

### New features

* [[ref]]([ref]): Add new `Style/StringChars` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowParenthesesInStringInterpolation` configuration to `Style/MethodCallWithArgsParentheses` to allow parenthesized calls in string interpolation. ([a contributor][])
* [[ref]]([ref]): Allow excluding some constants from `Style/Documentation`. ([a contributor][])
* Add `AllowNil` option for `Lint/SuppressedException` to allow/disallow `rescue nil`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/ClassMethodsDefinitions` when defining class methods with `class << self` with comment only body. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/UnlessLogicalOperators` when using `||` operator and invoked method name includes "or" in the conditional branch. ([a contributor][])
* [[ref]]([ref]): Allow parentheses in operator methods calls for `Style/MethodCallWithArgsParentheses` `EnforcedStyle: omit_parentheses`. ([a contributor][])
* [[ref]]([ref]): Fixed `Style/BisectedAttrAccessor` autocorrection to handle multiple bisected attrs in the same macro. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/IndentationConsistency` when using access modifier at the top level. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop between `Layout/IndentationWidth` and `Layout/RescueEnsureAlignment` autocorrection. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/NumberConversion` when `to_i` method in symbol form. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/EvalWithLocation` when using `#instance_eval` with a string argument in parentheses. ([a contributor][])
* [[ref]]([ref]): Fix `Style/NegatedIfElseCondition` autocorrect to keep comments in correct branch. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantReturn` when using `return` with splat argument. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/StructInheritance` when extending instance of Struct without `do` ... `end` and class body is empty. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/AccessModifierDeclarations` when using `module_function` with symbol. ([a contributor][])
* [[ref]]([ref]): Fix an error when processing a directory is named `{}`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/CaseLikeIf` when using `include?` without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto-correct for `Style/ClassEqualityComparison` when comparing `Module#name` for equality. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SoleNestedConditional` when using nested modifier on value assigned in condition. ([a contributor][])
* [[ref]]([ref]): Fix RuboCop::MagicComment#valid_shareable_constant_value?. ([a contributor][])
* [[ref]]([ref]): Allow parentheses in yield arguments with `Style/MethodCallWithArgsParentheses` `EnforcedStyle: omit_parentheses` to fix invalid Ruby auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix inconsistency when dealing with URIs that are wrapped in single quotes vs double quotes. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantSelf` when a self receiver on an lvalue of mlhs arguments. ([a contributor][])
* [[ref]]([ref]): Update `Naming/RescuedExceptionsVariableName` to not register on inner rescues when nested. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Naming/MemoizedInstanceVariableName` as unsafe. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantBegin` aware of redundant `begin`/`end` blocks around memoization. ([a contributor][])
* [[ref]]([ref]): Disable suggested extensions when using the `--stdin` option. ([a contributor][])

## 1.11.0 (2021-03-01)

### New features

* [[ref]]([ref]): Add new `Style/UnlessLogicalOperators` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowMethodsWithArguments` option to `Style/SymbolProc`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultipleComparison` when comparing a variable with multiple items in `if` and `elsif` conditions. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/TrailingBodyOnMethodDefinition` when endless method definition body is after newline in opening parenthesis. ([a contributor][])
* [[ref]]([ref]): Fix `Style/HashConversion` when the correction needs to be wrapped in parens. ([a contributor][])
* [[ref]]([ref]): Make metrics length cops aware of multi-line kwargs. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/TrailingMethodEndStatement` when endless method definition signature and body are on different lines. ([a contributor][])
* [[ref]]([ref]): Return minimal known ruby version from gemspecs `required_ruby_version`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantBegin` when using body of `begin` is empty. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/FirstArgumentIndentation` for operator methods not called as operators. ([a contributor][], [a contributor][])

### Changes

* [[ref]]([ref]): Add `AllowSplatArgument` option to `Style/HashConversion` and the option is true by default. ([a contributor][])

## 1.10.0 (2021-02-15)

### New features

* [[ref]]([ref]): Add new `Style/HashConversion` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Gemspec/DateAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Add `IgnoreModules` configuration to `Style/ConstantVisibility` to not register offense for module definitions. ([a contributor][])
* [[ref]]([ref]): Add autocorrect for `Style/EvalWithLocation` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Update `Lint/Debugger` so that only specific receivers for debug methods lead to offenses. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeBrackets` when multiple spaces are inserted inside the left bracket. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/RedundantSplatExpansion` when expanding `Array.new` call on method argument. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto-correct for `Layout/FirstArgumentIndentation` when specifying `EnforcedStyle: with_fixed_indentation` of `Layout/ArgumentAlignment` and `EnforcedStyle: consistent` of `Layout/FirstArgumentIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ExplicitBlockArgument` when `yield` is inside block of `super`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/MultipleComparison` when using `&`, `|`, and `^` set operation operators in multiple comparison. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Lint/ElseLayout` when using multiple `elsif`s. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/HashConversion` when using hash argument `Hash[]`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/DeprecatedOpenSSLConstant` when using no argument algorithm. ([a contributor][])

### Changes

* [[ref]]([ref]): Improve documentation for `Style/EvalWithLocation` cop. ([a contributor][])

## 1.9.1 (2021-02-01)

### New features

* [[ref]]([ref]): Add `AllowedMethods` option to `Style/IfWithBooleanLiteralBranches` and set `nonzero?` as default value. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/DisableCopsWithinSourceCodeDirective` when using leading source comment. ([a contributor][])
* [[ref]]([ref]): Fix error on colorization for offenses with `Severity: info`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SoleNestedConditional` when using nested `unless` modifier with a single expression condition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/NilComparison` when using `x == nil` as a guard condition'. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/SymbolConversion` for implicit `to_sym` without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop error for `Layout/FirstParameterIndentation` when `EnforcedStyle: with_fixed_indentation` is specified for `Layout/ArgumentAlignment`. ([a contributor][])
* [[ref]]([ref]): Don't correct `Style/SingleLineMethods` using endless methods if the target ruby is < 3.0. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SymbolConversion` when hash keys that contain `":"`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/IfWithBooleanLiteralBranches` when using `elsif do_something?` with boolean literal branches. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeBrackets` when space is used in left bracket. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SymbolConversion` when hash keys that end with `=`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/DeprecatedConstants` when using `__ENCODING__`. ([a contributor][])
* [[ref]]([ref]): Fix `StyleGuideBaseURL` not functioning with nested departments. ([a contributor][])
* [[ref]]([ref]): Update `Metrics/ParameterLists` to be able to write `MaxOptionalParameters` in rubocop_todo.yml. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/EvalWithLocation` when using eval with block argument. ([a contributor][])

### Changes

* [[ref]]([ref]): Improve offense message when there is an allowed range of empty lines. ([a contributor][])
* [[ref]]([ref]): Mark `Style/IfWithBooleanLiteralBranches` as unsafe auto-correction. ([a contributor][])

## 1.9.0 (2021-01-28)

### New features

* [[ref]]([ref]): Add new `Style/IfWithBooleanLiteralBranches` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/TripleQuotes` cop. ([a contributor][])
* [[ref]]([ref]): Add pre-commit hook. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Support `IgnoredMethods` option for `Style/FormatStringToken`. ([a contributor][])
* [[ref]]([ref]): Added `info` Severity level to allow offenses to be listed but not return a non-zero error code. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/SymbolConversion` cop. ([a contributor][])
* [[ref]]([ref]): Add new cop `Lint/OrAssignmentToConstant`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/NumberedParameterAssignment` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SoleNestedConditional` when using method arguments without parentheses for outer condition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfInsideElse` when nested `if` branch code is empty. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for `Layout/LineLength` when the first argument to a send node is a overly long hash pair. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto-correct for `Style/NilComparison` when using `!x.nil?` and `EnforcedStyle: comparison`. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Style/EvalWithLocation` for `Kernel.eval` and when given improper arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/RescuedExceptionsVariableName` autocorrection when the rescue body returns the exception variable. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/RescuedExceptionsVariableName` autocorrection to not change variables if the exception variable has been reassigned. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `IncludeSemanticChanges: false` of `Style/NonNilCheck` with `EnforcedStyle: comparison` of `Style/NilComparison`. ([a contributor][])
* [[ref]]([ref]): Fix a suggestion message when not auto-correctable. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/ClassMethodsDefinitions` when defining class methods with `class << self` and there is no blank line between method definition and attribute accessor. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SoleNestedConditional` when using nested `unless` modifier multiple conditional. ([a contributor][])
* [[ref]]([ref]): Fix rubocop_todo link injection when YAML doc start sigil exists. ([a contributor][])
* [[ref]]([ref]): Fix errors being reported with `rubocop -V` with an invalid config. ([a contributor][])
* [[ref]]([ref]): Fix error in `Layout/ClassStructure` when initializer comes after private attribute macro. ([a contributor][])

### Changes

* [[ref]]([ref]): Change `Layout/ClassStructure` to detect inline modifiers. ([a contributor][])
* [[ref]]([ref]): Mark `Style/FloatDivision` as unsafe. ([a contributor][])
* [[ref]]([ref]): Make `Style/AsciiComments` allow copyright notice by default. ([a contributor][])
* [[ref]]([ref]): Added `AllowedCops` configuration to `Style/DisableCopsWithinSourceCodeDirective`. ([a contributor][])
* [[ref]]([ref]): Change `Layout/EmptyLineAfterMagicComment` to accept top-level `shareable_constant_values` directive. ([a contributor][])
* [[ref]]([ref]): Change `Lint/NumberConversion` to detect symbol form of conversion methods. ([a contributor][])

## 1.8.1 (2021-01-11)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/RedundantDirGlobSort` when using `collection.sort`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for `Style/ExplicitBlockArgument` when the `yield` arguments are not an exact match with the block arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/WhileUntilModifier` handling comments and assignment when correcting to modifier form. ([a contributor][])
* [[ref]]([ref]): Fix faulty calculation in UncommunicativeName. ([a contributor][])
* [[ref]]([ref]): Wrap in parens before replacing `unless` with `if` and `!`. ([a contributor][])
* [[ref]]([ref]): Fix duplicate extension cop versions when using `rubocop -V`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SingleLineMethods` autocorrection to endless method when the original code had parens. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/StringConcatenation` when concat string include double quotes and interpolation. ([a contributor][])

## 1.8.0 (2021-01-07)

### New features

* [[ref]]([ref]): Add new `Lint/DeprecatedConstants` cop. ([a contributor][])
* [[ref]]([ref]): Support asdf's .tool-versions file. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RedundantDirGlobSort` cop. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/EndlessMethod`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/LambdaWithoutLiteralBlock` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/RedundantCopDisableDirective` when there is a blank line before inline comment. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SoleNestedConditional` copying non-relevant comments during auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/FirstHashElementLineBreak` to apply to multi-line hashes with only a single element. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyLiteral` registering wrong offense when using a numbered block for Hash.new, i.e. `Hash.new { _1[_2] = [] }`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLineBetweenDefs` when using endless class method. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantReturn` when multiple return values have a parenthesized return value. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `EnforcedStyle: require_parentheses` of `Style/MethodCallWithArgsParentheses` with `Style/NestedParenthesizedCalls`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceBeforeBrackets` when using array literal method argument. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/IfInsideElse` when using a modifier `if` nested inside an `else` after `elsif`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RaiseArgs` with `EnforcedStyle: compact` when using exception instantiation argument. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Lint/NonDeterministicRequireOrder` not to register offense when using Ruby 3.0 or higher. ([a contributor][])
* [[ref]]([ref]): Support unicode-display_width v2. ([a contributor][])
* [[ref]]([ref]): Require Parser 3.0.0.0 or higher. ([a contributor][])
* [[ref]]([ref]): Add `AllowedIdentifiers` to `Naming/VariableName`. ([a contributor][])
* [[ref]]([ref]): Update `Style/SingleLineMethods` to correct to an endless method definition if they are allowed. ([a contributor][])
* [[ref]]([ref]): Mark `Style/MutableConstant` as unsafe. ([a contributor][])

## 1.7.0 (2020-12-25)

### New features

* [[ref]]([ref]): Support auto-correction for `Style/MultilineMethodSignature`. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantFreeze` and `Style/MutableConstant` cops aware of frozen regexp and range literals when using Ruby 3.0. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/AmbiguousAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HashExcept` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/SpaceBeforeBrackets` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/SymbolProc` registering wrong offense when using a symbol numbered block argument greater than 1, i.e. `[[1, 2]].map { _2.succ }`. ([a contributor][])
* [[ref]]([ref]): Fix error in `Metrics/ClassLength` when the class only contains comments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantFreeze` when using `Array#*`. ([a contributor][])
* [[ref]]([ref]): Add support for endless methods to `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/AmbiguousRegexpLiteral` when given a `match_with_lvasgn` node. ([a contributor][])
* [[ref]]([ref]): Add support for endless methods to `Style/SingleLineMethods`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/LambdaCall` ignoring further offenses after opposite style is detected. ([a contributor][])
* [[ref]]([ref]): Fix the error for `Style/KeywordParametersOrder` and make it aware of block keyword parameters. ([a contributor][])
* [[ref]]([ref]): Fix some ConfigurableEnforcedStyle cops to output `Exclude` file lists in `--auto-gen-config` runs. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/SymbolProc` when the block uses a variable from outside the block. ([a contributor][])
* [[ref]]([ref]): Fix extracted cop warning when the extension is loaded using `--require`. ([a contributor][])
* [[ref]]([ref]): When a cop defined in an extension is explicitly enabled, ensure that it remains enabled. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/HeredocArgumentClosingParenthesis` when there is an argument between a heredoc argument and the closing parentheses. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultilineWhenThen` when one line for multiple candidate values of `when` statement. ([a contributor][])
* [[ref]]([ref]): Fix calculation of cop department for nested departments. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EmptyLineBetweenDefs` error with endless method definitions. ([a contributor][])
* [[ref]]([ref]): Update `Style/MethodDefParentheses` to ignore endless method definitions since parentheses are always required. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/RedundantArgument` aware of `String#chomp` and `String#chomp!`. ([a contributor][])
* [[ref]]([ref]): Allow simple math for `Lint/BinaryOperatorWithIdenticalOperands` cop. ([a contributor][])
* [[ref]]([ref]): Add `IgnoredPatterns` configuration to `Lint/UnreachableLoop` to allow for block methods that share a name with an `Enumerable` method. ([a contributor][])
* [[ref]]([ref]): Allow extensions to disable cop obsoletions. ([a contributor][])
* [[ref]]([ref]): Update `Style/CollectionMethods` to be handle additional arguments and methods that accept a symbol instead of a block. ([a contributor][])
* [[ref]]([ref]): Allow `--only` and `--except` to be able to properly qualify cops added by require. ([a contributor][])
* [[ref]]([ref]): Update `Naming/MemoizedInstanceVariableName` to handle dynamically defined methods. ([a contributor][])
* [[ref]]([ref]): Add `AllowPercentLiteralArrayArgument` option for `Lint/RedundantSplatExpansion` to enable the option by default. ([a contributor][])
* [[ref]]([ref]): Use Array#bsearch instead of Array#include? to detect hidden files. ([a contributor][])
* [[ref]]([ref]): Suppress any config warnings for `rubocop -V`. ([a contributor][])
* [[ref]]([ref]): Add `IgnoreLiteralBranches` and `IgnoreConstantBranches` options to `Lint/DuplicateBranch`. ([a contributor][])

## 1.6.1 (2020-12-10)

### Bug fixes

* [[ref]]([ref]): Fix `ConfigObsoletion::ExtractedCop` raising errors for loaded features when bundler is not activated. ([a contributor][])

## 1.6.0 (2020-12-09)

### New features

* [[ref]]([ref]): Allow ConfigObsoletion to be extended by other RuboCop libraries. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/RedundantArgument`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/FloatDivision`. ([a contributor][])
* [[ref]]([ref]): Support auto-correct for `StyleSingleLineBlockParams`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Remove back-ref related code from `Style/SpecialGlobalVars`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/IfUnlessModifier` and `Style/SoleNestedConditional` when auto-correction conflicts for guard condition. ([a contributor][])
* [[ref]]([ref]): Handle send nodes with unparenthesized arguments in `Style/SoleNestedConditional`. ([a contributor][])
* [[ref]]([ref]): `Layout/EmptyLinesAroundAttributeAccessor` fails if the attr_accessor is the last line of the file. ([a contributor][])

### Changes

* [[ref]]([ref]): Add "did you mean" message when failing due to invalid cops in configuration. ([a contributor][])
* [[ref]]([ref]): Change `Style/StringConcatenation` to accept line-end concatenation between two strings so that `Style/LineEndConcatenation` can handle it instead. ([a contributor][])
* [[ref]]([ref]): Add `Style/PerlBackrefs` targets and change message more detailed. ([a contributor][])
* [[ref]]([ref]): Update formatters to output `[Correctable]` for correctable offenses. ([a contributor][])
* [[ref]]([ref]): Add obsoletion warnings for `Performance/*` and `Rails/*` which are in separate gems now. ([a contributor][])

## 1.5.2 (2020-12-04)

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SoleNestedConditional` when nested `||` operator modifier condition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/HeredocArgumentClosingParenthesis` when using subsequence closing parentheses in the same line. ([a contributor][])
* [[ref]]([ref]): Fix `SuggestExtensions` to not suggest extensions that are installed but not direct dependencies. ([a contributor][])
* [[ref]]([ref]): Fix `Style/StringConcatenation` autocorrect generating invalid ruby. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/MultilineMethodCallIndentation` when multiline method chain has expected indent width and the method is preceded by splat for `EnforcedStyle: indented_relative_to_receiver`. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Lint/ShadowingOuterLocalVariable` aware of `Ractor`. ([a contributor][])
* [[ref]]([ref]): Relax regexp_parser requirement. ([a contributor][])

## 1.5.1 (2020-12-02)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/InterpolationCheck` cop. ([a contributor][])
* [[ref]]([ref]): Fix issues with SuggestExtensions when bundler is not available, or when there is no gemfile. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundArguments` when multiline style argument for method call without selector. ([a contributor][])
* [[ref]]([ref]): Fix `AllowedIdentifiers` in `Naming/VariableNumber` to include variable assignments. ([a contributor][])

## 1.5.0 (2020-12-01)

### New features

* [[ref]]([ref]): Add new cop `Lint/UnexpectedBlockArity`. ([a contributor][])
* [[ref]]([ref]): `Metrics/ParameterLists` supports `MaxOptionalParameters` config parameter. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/SoleNestedConditional`. ([a contributor][])
* [[ref]]([ref]): `Metrics/AbcSize`: Add optional discount for repeated "attributes". ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fixes `IfWithSemicolon` autocorrection when `elsif` is present. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithoutArgsParentheses` when assigning to a default argument with the same name. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/FirstArgumentIndentation` when argument has expected indent width and the method is preceded by splat for `EnforcedStyle: consistent_relative_to_receiver`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/ClassAndModuleChildren` when namespace is defined as a class in the same file. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantCondition` when using operator method in `else`. ([a contributor][])
* [[ref]]([ref]): Fix [ref] use merged_config instead of config for pending new cop check. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/AndOr` when `or` precedes `and`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLinesAroundArguments` when blank line is inserted between method with arguments and receiver. ([a contributor][])

### Changes

* [[ref]]([ref]): Added tip message if any gems are loaded that have RuboCop extensions. ([a contributor][])
* [[ref]]([ref]): Preset some stdlib method names for `Naming/VariableNumber`. ([a contributor][])
* [[ref]]([ref]): Update `Style/SymbolProc` to be aware of numblocks. ([a contributor][])
* [[ref]]([ref]): Upgrade regexp_parser to 2.0. ([a contributor][])
* [[ref]]([ref]): Update `ConfigObsoletion` so that parameters can be deprecated but still accepted. ([a contributor][])
* [[ref]]([ref]): Update `Lint/UnmodifiedReduceAccumulator` to handle numblocks and more than 2 arguments. ([a contributor][])
* [[ref]]([ref]): Update `Metrics/BlockLength` and `Metrics/MethodLength` to use `IgnoredMethods` instead of `ExcludedMethods` in configuration. The previous key is retained for backwards compatibility. ([a contributor][])
* [[ref]]([ref]): Update `IgnoredMethods` so that every cop that uses it will accept both strings and regexes in the configuration. ([a contributor][])

## 1.4.2 (2020-11-25)

### Bug fixes

* [[ref]]([ref]): Fix `Style/RedundantArgument` cop raising offense for more than one argument. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/FormatString` when using sprintf with second argument that uses an operator. ([a contributor][])
* [[ref]]([ref]): Handle offenses inside heredocs for `-a --disable-uncorrectable`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UnmodifiedReduceAccumulator` error when the block does not have enough arguments. ([a contributor][])

### Changes

* [[ref]]([ref]): Have `Naming/VariableNumber` accept _1, _2, ... ([a contributor][])
* [[ref]]([ref]): Deprecate `EnforceSuperclass` module. ([a contributor][])

## 1.4.1 (2020-11-23)

### Bug fixes

* [[ref]]([ref]): Fix gemspec to include assets directory. ([a contributor][])

## 1.4.0 (2020-11-23)

### New features

* [[ref]]([ref]): Add new `Style/RedundantArgument` cop. ([a contributor][])
* [[ref]]([ref]): Add `EmptyLineBetweenMethodDefs`, `EmptyLineBetweenClassDefs` and `EmptyLineBetweenModuleDefs` config options for `Layout/EmptyLineBetweenDefs` cop. ([a contributor][])
* [[ref]]([ref]): Add `--stderr` to write all output to stderr except for the autocorrected source. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint::AmbiguousRegexpLiteral` when passing in a regexp to a method with no receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/SpaceAroundMethodCallOperator` when using `__ENCODING__`. ([a contributor][])
* [[ref]]([ref]): Handle assignment with `[]=` in `MultilineMethodCallIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix `MultilineMethodCallIndentation` indentation inside square brackets. ([a contributor][])
* [[ref]]([ref]): Improve how `Exclude` properties are generated by `--auto-gen-config`. ([a contributor][])

### Changes

* [[ref]]([ref]): Change `Style/Documentation` to not trigger offense with only macros. ([a contributor][])
* [[ref]]([ref]): Allow `ExcludedMethods` config of `Metrics/MethodLength` cop to contain regex. ([a contributor][])
* [[ref]]([ref]): Enable `Layout/LineLength`'s auto-correct by default. ([a contributor][])
* [[ref]]([ref]): Improve the gemspec to load only the necessary files without the git utility. ([a contributor][])
* [[ref]]([ref]): Update `Lint/UnmodifiedReduceAccumulator` to accept blocks which return in the form `accumulator[element]`. ([a contributor][])
* [[ref]]([ref]): `Lint/MissingSuper`: exclude `method_missing` and `respond_to_missing?`. ([a contributor][])
* [[ref]]([ref]): Allow specifying a pull request ID when calling `rake changelog:*`. ([a contributor][])

## 1.3.1 (2020-11-16)

### Bug fixes

* [[ref]]([ref]): Fix `required_ruby_version` issue when using `Gem::Requirement`. ([a contributor][])
* [[ref]]([ref]): Fix stack level too deep error if target directory contains `**`. ([a contributor][])
* [[ref]]([ref]): Limit `Layout/ClassStructure` constant order autocorrect to literal constants. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/DocumentDynamicEvalDefinition` when using eval-type method with interpolated string that is not heredoc without comment doc. ([a contributor][])
* [[ref]]([ref]): Have `Lint/ToEnumArguments` accept `__callee__`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/NegatedIfElseCondition` when `if` with `!!` condition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/VariableNumber` when using integer symbols. ([a contributor][])

### Changes

* [[ref]]([ref]): Have `cut_release` handle "config/default" and generate cops doc. ([a contributor][])
* [[ref]]([ref]): Allow `enums` method by default for `Lint/ConstantDefinitionInBlock`. ([a contributor][])
* [[ref]]([ref]): Only complain about `SafeYAML` if it causes issues. ([a contributor][])

## 1.3.0 (2020-11-12)

### New features

* [[ref]]([ref]): Read `required_ruby_version` from gemspec file if it exists. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/EmptyClass` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowedMethods` option to `Lint/ConstantDefinitionInBlock`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/IfInsideElse`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/StaticClass` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/NilLambda` cop to check for lambdas that always return nil. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/DuplicateBranch` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/IfUnlessModifier` and `Style/WhileUntilModifier` to prevent an offense if there are both first-line comment and code after `end` block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MultipleComparison` when comparing two sides of the disjunction is unrelated. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop when autocorrecting `Layout/TrailingWhitespace` + `Lint/LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/NegatedIfElseCondition` when using negated condition and `if` branch body is empty. ([a contributor][])
* [[ref]]([ref]): Mark `Style/InfiniteLoop` as unsafe. ([a contributor][])

### Changes

* [[ref]]([ref]): Update `Layout/LineLength` autocorrection to be able to handle method calls with long argument lists. ([a contributor][])
* [[ref]]([ref]): Update `Lint/EmptyBlock` to allow for empty lambdas. ([a contributor][])
* [[ref]]([ref]): Add `NOTE` to keywords of `Style/CommentAnnotation`. ([a contributor][])
* [[ref]]([ref]): Mark autocorrection for `Lint/Loop` as unsafe. ([a contributor][])
* [[ref]]([ref]): Update `Style/DocumentDynamicEvalDefinition` to detect comment blocks that document the evaluation. ([a contributor][])
* [[ref]]([ref]): Remove obsolete gem `SafeYAML` compatibility. ([a contributor][])
* [[ref]]([ref]): Mark unsafe for `Style/CollectionCompact`. ([a contributor][])
* [[ref]]([ref]): Allow `AllowedIdentifiers` to be specified for `Naming/VariableNumber`. ([a contributor][])

## 1.2.0 (2020-11-05)

### New features

* [[ref]]([ref]): Support auto-correction for `Naming/HeredocDelimiterCase`. ([a contributor][])
* [[ref]]([ref]): Add new `GitHubActionsFormatter` formatter. ([a contributor][])
* [[ref]]([ref]): Add new `AllowedCompactTypes` option for `Style/RaiseArgs`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/CollectionCompact` cop. ([a contributor][])
* [[ref]]([ref]): Add `--display-time` option for displaying elapsed time of `rubocop` command. ([a contributor][])
* [[ref]]([ref]): Add new `Style/NegatedIfElseCondition` cop. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/DoubleNegation`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/ElseLayout`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/UselessSetterCall`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Naming/BinaryOperatorParameterName`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix multibyte support in the regexp node handler that led `Style/RedundantRegexpEscape` to malfunction and corrupt a program in auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/ElseAlignment` for `rescue/else/ensure` inside `do/end` blocks with assignment. ([a contributor][])
* [[ref]]([ref]): Fix a false alarm for `# rubocop:disable Lint/EmptyBlock` inline comment with `Lint/RedundantCopDisableDirective`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/KeywordParametersOrder` when `kwoptarg` is before `kwarg` and argument parentheses omitted. ([a contributor][])
* [[ref]]([ref]): Fix a bug in how `Layout/SpaceAroundBlockParameters` handles block parameters with a trailing comma. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceInsideParens` to enforce no spaces in empty parens for all styles. ([a contributor][])

### Changes

* [[ref]]([ref]): Support `defined?`-based memoization for `Naming/MemoizedInstanceVariableName` cop. ([a contributor][])
* [[ref]]([ref]): Extend `Naming/VariableNumber` cop to handle method names and symbols. ([a contributor][])

## 1.1.0 (2020-10-29)

### New features

* [[ref]]([ref]): Add new `Lint/DuplicateRegexpCharacterClassElement` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/EmptyBlock` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SwapValues` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ArgumentsForwarding` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UnmodifiedReduceAccumulator` cop. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/MultipleComparison`. ([a contributor][])
* [[ref]]([ref]): Add `AllowMethodComparison` option for `Lint/MultipleComparison`. ([a contributor][])
* [[ref]]([ref]): Add `Regexp::Expression#loc` and `#expression` to replace `parsed_tree_expr_loc`. ([a contributor][])
* [[ref]]([ref]): Add rake tasks for alternative way to specify Changelog entries. ([a contributor][])
* [[ref]]([ref]): Add new `Style/DocumentDynamicEvalDefinition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ToEnumArguments` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Prevent `Lint/LiteralInInterpolation` from removing necessary interpolation in `%W[]` and `%I[]` literals. ([a contributor][])
* [[ref]]([ref]): Fix bad regexp recognition in `Lint/OutOfRangeRegexpRef` when there are multiple regexps. ([a contributor][])
* [[ref]]([ref]): Fix changelog task to build a correct changelog item when `Fix [ref]` is encountered. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for `Layout/TrailingWhitespace` in heredocs. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantRegexpCharacterClass` due to quantifier. ([a contributor][])
* [[ref]]([ref]): Fix rubocop comment directives handling of cops with multiple levels in department name. ([a contributor][])
* [[ref]]([ref]): Fix a false positives for `Bundler/DuplicatedGem` when a gem conditionally duplicated within `if-elsif` or `case-when` statements. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundAccessModifier` when the first line is a comment. ([a contributor][])
* [[ref]]([ref]): Fix autocorrection for `Style/RedundantRegexpCharacterClass` with %r. ([a contributor][])

### Changes

* [[ref]]([ref]): Remove Capybara's `save_screenshot` from `Lint/Debugger`. ([a contributor][])
* [[ref]]([ref]): Require RuboCop AST 1.0.1 or higher. ([a contributor][])
* [[ref]]([ref]): Accept comparisons of multiple method calls for `Style/MultipleComparison`. ([a contributor][])
* [[ref]]([ref]): Add `IgnoredMethods` and `IgnoredClasses` to `Lint/NumberConversion`. ([a contributor][])

## 1.0.0 (2020-10-21)

### New features

* [[ref]]([ref]): Add `MaxUnannotatedPlaceholdersAllowed` option to `Style/FormatStringToken` cop. ([a contributor][])
* [[ref]]([ref]): Handle redundant parentheses around an interpolated expression for `Style/RedundantParentheses` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Style/StringConcatenation` when correcting nested concatenatable parts. ([a contributor][])
* [[ref]]([ref]): Fix handling of comments in `Style/SafeNavigation` autocorrection. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/ClassStructure` when heredoc constant is defined after public method. ([a contributor][])
* [[ref]]([ref]): Cops can use new `after_<type>` callbacks (only for nodes that may have children nodes, like `:send` and unlike `:sym`). ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceAroundOperators` when upward alignment. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/RedundantSelf` cop with nested `self` access. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/TrailingWhitespace` auto-correction in heredoc. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Potentially breaking)** RuboCop assumes that Cop classes do not define new `on_<type>` methods at runtime (e.g. via `extend` in `initialize`). ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Enable all pending cops for RuboCop 1.0. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Change logic for cop department name computation. Cops inside deep namespaces (5 or more levels deep) now belong to departments with names that are calculated by joining module names starting from the third one with slashes as separators. For example, cop `RuboCop::Cop::Foo::Bar::Baz` now belongs to `Foo/Bar` department (previously it was `Bar`). ([a contributor][])
* [[ref]]([ref]): Default changed to disallow `Layout/TrailingWhitespace` in heredoc. ([a contributor][])
* [[ref]]([ref]): Make `Security/Open` aware of `URI.open`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Naming/BinaryOperatorParameterName` when defining `=~`. ([a contributor][])
* [[ref]]([ref]): Show extension cop versions when using `--verbose-version` option. ([a contributor][])

## [v0 CHANGELOG](https://code.example.com/rubocop/rubocop/blob/master/relnotes/CHANGELOG_v0.md)

[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://github.com/urbanautomaton.com
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor-]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://www.jaredbeck.com
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor-]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
