# Change log

<!---
  Do NOT edit this CHANGELOG.md file by hand directly, as it is automatically updated.

  Please add an entry file to the https://code.example.com/rubocop/rubocop/blob/master/changelog/
  named `{change_type}_{change_description}.md` if the new code introduces user-observable changes.

  See https://code.example.com/rubocop/rubocop/blob/master/CONTRIBUTING.md#changelog-entry-format for details.
-->

See current entries: https://code.example.com/rubocop/rubocop/blob/master/CHANGELOG.md

## 0.93.1 (2020-10-12)

### Bug fixes

* [[ref]]([ref]): Fix incorrect autocorrection for `Style/TernaryParentheses` with `defined?`. ([a contributor][])
* [[ref]]([ref]): Rework `Lint/RedundantSafeNavigation` to be more safe. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/RedundantBegin` with a postfix `while` or `until`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantBegin` when using `begin` for or assignment and method call. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/AmbiguousRegexpLiteral` when using regexp without method calls in nested structure. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Metrics/ClassLength` when multiple assignments to constants. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantBegin` when using `begin` for method argument or part of conditions. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/ClassEqualityComparison` when comparing class name. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ClassLength` when overlapping constant assignments. ([a contributor][])

## 0.93.0 (2020-10-08)

### New features

* [[ref]]([ref]): Add new `Lint/HashCompareByIdentity` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ClassEqualityComparison` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RedundantSafeNavigation` cop. ([a contributor][])
* [[ref]]([ref]): Add notification about cache being used to debug mode. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantBegin` aware of `begin` without `rescue` or `ensure`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/NoReturnInBeginEndBlocks` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix multiple offense detection for `Style/RaiseArgs`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/BooleanSymbol` when used within `%i[...]`. ([a contributor][])
* [[ref]]([ref]): Fix multiple offense detection for `Style/For`. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceAroundEqualsInParameterDefault` only registered once in a line. ([a contributor][])
* [[ref]]([ref]): Correct multiple `Style/MethodDefParentheses` per file. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/ExplicitBlockArgument` when code is called outside of a method. ([a contributor][])
* [[ref]]([ref]): Fix undefined methods of pseudo location. ([a contributor][])
* [[ref]]([ref]): Detect regexp named captures in `Style/CaseLikeIf` cop. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/NestedTernaryOperator` when using a nested ternary operator expression with no parentheses on the outside. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ParenthesesAsGroupedExpression` when method argument parentheses are omitted and hash argument key is enclosed in parentheses. ([a contributor][])
* [[ref]]([ref]): Fix bad autocorrect of `Style/StringConcatenation` when string includes double quotes. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantCondition` when using assignment by hash key access. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/CombinableLoops` when using the same method with different arguments. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Lint/AmbiguousRegexpLiteral` when sending method to regexp literal receiver. ([a contributor][])
* [[ref]]([ref]): Save actual status to cache, except corrected. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/RedundantInterpolation` when using string interpolation for non-operator methods. ([a contributor][])
* [[ref]]([ref]): Example for `Lint/AmbiguousBlockAssociation` cop. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundAccessModifier` and `Style/AccessModifierDeclarations` when using only access modifier. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** `RegexpNode#parsed_tree` now processes regexps including interpolation (by blanking the interpolation before parsing, rather than skipping). ([a contributor][])
* [[ref]]([ref]): Improve `Style/RedundantRegexpCharacterClass` and `Style/RedundantRegexpEscape` by using `regexp_parser` gem. ([a contributor][])
* [[ref]]([ref]): Faster find of all files in `TargetFinder` class which improves initial startup speed. ([a contributor][])
* [[ref]]([ref]): Consider class length instead of block length for `Struct.new`. ([a contributor][])
* [[ref]]([ref]): Make `Gemspec/RequiredRubyVersion` cop aware of `Gem::Requirement`. ([a contributor][])

## 0.92.0 (2020-09-25)

### New features

* [[ref]]([ref]): Add command line option `--regenerate-todo`. ([a contributor][])
* [[ref]]([ref]): Add `AllowedMethods` option to `Style/OptionalBooleanParameter` cop. ([a contributor][])
* [[ref]]([ref]): Add autocorrection to `Style/DateTime`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/ArrayAlignment` with parallel assignment. ([a contributor][])

### Changes

* [[ref]]([ref]): Update TargetRubyVersion 2.8 to 3.0 (experimental). ([a contributor][])
* [[ref]]([ref]): Faster find of hidden files in `TargetFinder` class which improves rubocop initial startup speed. ([a contributor][])
* [[ref]]([ref]): Disable `Style/ArrayCoercion` cop by default. ([a contributor][])

## 0.91.1 (2020-09-23)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/IdentityComparison` when calling `object_id` method without receiver in LHS or RHS. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantReturn` when a rescue has an else clause. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/RescueEnsureAlignment` when `Layout/BeginEndAlignment` cop is not enabled status. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/VariableNumber` when naming multibyte character variable name. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessTimes` when there is a blank line in the method definition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashAsLastArrayItem` when the hash is in an implicit array. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/UselessTimes` when using empty block argument. ([a contributor][])
* [[ref]]([ref]): Fix some assignment counts for `Metrics/AbcSize`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultilineWhenThen` when line break for multiple candidate values of `when` statement. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RandomWithOffset` when using a range with non-integer bounds. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/EmptyLinesAroundAccessModifier` with `Layout/EmptyLinesAroundBlockBody` when using access modifier with block argument. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/RedundantCopEnableDirective` autocorrection to not leave orphaned empty `# rubocop:enable` comments. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/RedundantCopDisableDirective` autocorrection. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/CaseIndentation` not showing the cop name in output messages. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OneLineConditional` when using `if-then-elsif-then-end`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfUnlessModifier` to ignore cop disable comment directives when considering conversion to the modifier form. ([a contributor][])

### Changes

* [[ref]]([ref]): Exclude method `respond_to_missing?` from `OptionalBooleanParameter` cop. ([a contributor][])
* [[ref]]([ref]): `Style/SafeNavigation` marked as having unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Disable `Style/IpAddresses` by default in `Gemfile` and gemspec files. ([a contributor][])

## 0.91.0 (2020-09-15)

### New features

* New option `--cache-root` and support for the `RUBOCOP_CACHE_ROOT` environment variable. Both can be used to override the `AllCops: CacheRootDirectory` config, especially in a CI setting. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/BeginEndAlignment` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/IdentityComparison` cop. ([a contributor][])
* Add new `Lint/UselessTimes` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ConstantDefinitionInBlock` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Lint/DuplicateRequire` when same feature argument but different require method. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLineAfterMultilineCondition` when conditional is at the top level. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantSelfAssignment` when calling coercion methods. ([a contributor][])
* [[ref]]([ref]): Fix an offense creation for `Lint/EmptyFile`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UnreachableLoop` when conditional branch includes continue statement preceding break statement. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantParentheses` when parentheses are used like method argument parentheses. ([a contributor][])
* [[ref]]([ref]): Fix some false positives for `Style/HashTransformKeys` and `Style/HashTransformValues` when the receiver is an array. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/DefEndAlignment` when using refinements and `private def`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ClassAndModuleChildren` when using cbase class name. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SafeNavigation` when checking `foo&.empty?` in a conditional. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ClassAndModuleChildren` when using cbase module name. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Naming/BinaryOperatorParameterName` when naming multibyte character method name. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Bundler/DuplicatedGem` when gem is duplicated in condition. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/ExplicitBlockArgument` when using safe navigation method call. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/HashAsLastArrayItem` with `no_braces` for empty hash. ([a contributor][])
* [[ref]]([ref]): Fix a positive for `Style/HashTransformKeys` and `Style/HashTransformValues` when the `each_with_object` hash is used in the transformed key or value. ([a contributor][])
* [[ref]]([ref]): Mark `Style/GlobalStdStream` as unsafe autocorrection. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/SpaceInsideHashLiteralBraces` when a correct empty hash precedes the incorrect hash. ([a contributor][])
* [[ref]]([ref]): Make naming cops work with non-ascii characters. ([a contributor][])
* [[ref]]([ref]): Fix false negatives for `Lint/UselessMethodDefinition`. ([a contributor][])
* [[ref]]([ref]): Fix cache to avoid encoding exception. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/AmbiguousOperator` when using safe navigation operator with a unary operator. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultilineTernaryOperator` when returning a multiline ternary operator expression. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/CaseEquality` cop when the receiver is not a camel cased constant. ([a contributor][])
* [[ref]]([ref]): Fix the JSON parse error when specifying `--format=json` and `--stdin` options. ([a contributor][])

### Changes

* [[ref]]([ref]): Do not autocorrect `Style/StringConcatenation` when parts of the expression are too complex. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UselessMethodDefinition` to not register an offense when method definition includes optional arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/HashAsLastArrayItem` to not register an offense when all items in an array are hashes. ([a contributor][])
* [[ref]]([ref]): Add `in?` to AllowedMethods for `Lint/SafeNavigationChain` cop. ([a contributor][])
* [[ref]]([ref]): Fix the cache being reusable in CI by using crc32 to calculate file hashes rather than `mtime`, which changes each CI build. ([a contributor][])
* [[ref]]([ref]): Fix multiple autocorrection bugs with `Style/ClassMethodsDefinitions`. ([a contributor][])
* [[ref]]([ref]): Add helpful Infinite Loop error message. ([a contributor][])

## 0.90.0 (2020-09-01)

### New features

* [[ref]]([ref]): Add new `Style/RedundantSelfAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/EmptyLineAfterMultilineCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SoleNestedConditional` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/KeywordParametersOrder` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/CombinableLoops` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ClassMethodsDefinitions` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/DuplicateRequire` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UselessMethodDefinition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/EmptyFile` cop. ([a contributor][])
* Add new `Lint/TrailingCommaInAttributeDeclaration` cop. ([a contributor][])
* [[ref]]([ref]): Add `:restore_registry` context and `stub_cop_class` helper class. ([a contributor][])
* [[ref]]([ref]): Add `Cop.documentation_url`. ([a contributor][])
* [[ref]]([ref]):  Add `RegexpNode#each_capture` and `parsed_tree`. ([a contributor][])
* [[ref]]([ref]): Cops defining `on_send` can be optimized by defining the constant `RESTRICT_ON_SEND` with a list of acceptable method names. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Style/CaseLikeIf` when conditional contains comparison with a class. Mark `Style/CaseLikeIf` as not safe. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/EmptyLineBetweenDefs`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/BinaryOperatorWithIdenticalOperands` for binary operators used as unary operators. ([a contributor][])
* [[ref]]([ref]): Allow a trailing comment as a description comment for `Bundler/GemComment`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RescueModifier` to handle parentheses around rescue modifiers. ([a contributor][])
* [[ref]]([ref]): Prevent an incorrect auto-correction for `Style/CaseEquality` cop when comparing with `===` against a regular expression receiver. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EmptyLinesAroundClassBody`  and `Layout/EmptyLinesAroundModuleBody` to correctly handle an access modifier as a first child. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/ConstantResolution` cop reporting offense for `module` and `class` definitions. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MultilineWhenThen` cop to correctly handle cases with multiline body. ([a contributor][])
* [[ref]]([ref]): Fix `Style/OneLineConditional` cop to handle if/then/elsif/then/else/end cases. Add `AlwaysCorrectToMultiline` config option to this cop to always convert offenses to the multi-line form (false by default). ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix an error when auto-correcting encoding mismatch file. ([a contributor][])
* [[ref]]([ref]): Enable auto-correction for `Layout/{Def}EndAlignment`, `Lint/EmptyEnsure`, `Style/ClassAndModuleChildren`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantRegexpEscape` false positive for line continuations. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantRegexpCharacterClass` false positive for interpolated multi-line expressions. ([a contributor][])
* [[ref]]([ref]): Fix an error with the `Style/CaseLikeIf` cop where it does not properly handle overridden equality methods with no arguments. ([a contributor][])

### Changes

* [[ref]]([ref]): Pending cops warning now contains snippet that can be directly copied into `.rubocop.yml` as well as a notice about `NewCops: enable` config option. ([a contributor][])
* [[ref]]([ref]): Add numbers of correctable offenses to summary. ([a contributor][])
* [[ref]]([ref]): Clarify the ruby warning mentioned in the `Lint/ShadowingOuterLocalVariable` documentation. ([a contributor][])
* [[ref]]([ref]): Make `Style/HashTransformKeys` and `Style/HashTransformValues` aware of `to_h` with block. ([a contributor][])
* [[ref]]([ref]): Mark `Style/FrozenStringLiteralComment` as `Safe`, but with unsafe auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix usage of `to_enum(:scan, regexp)` to work on TruffleRuby. ([a contributor][])

## 0.89.1 (2020-08-10)

### Bug fixes

* [[ref]]([ref]): Fix false positives for `Lint/OutOfRangeRegexpRef` when a regexp is defined and matched in separate steps. ([a contributor][])
* [[ref]]([ref]): Handle regexps matched with `when`, `grep`, `gsub`, `gsub!`, `sub`, `sub!`, `[]`, `slice`, `slice!`, `scan`, `index`, `rindex`, `partition`, `rpartition`, `start_with?`, and `end_with?` in `Lint/OutOfRangeRegexpRef`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UriRegexp` when using `regexp` method without receiver. ([a contributor][])
* [[ref]]([ref]): Relax `Lint/BinaryOperatorWithIdenticalOperands` for mathematical operations. ([a contributor][])
* [[ref]]([ref]): Tweak callback list of `Lint/MissingSuper`. ([a contributor][])
* [[ref]]([ref]): Fix autocorrect for elements with newlines in `Style/SymbolArray` and `Style/WordArray`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashAsLastArrayItem` when there are duplicate hashes in the array. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfUnlessModifier` to add parentheses when converting if-end condition inside a parenthesized method argument list. ([a contributor][])

### Changes

* [[ref]]([ref]): Detect `<` and `>` as comparison operators in `Style/ConditionalAssignment` cop. ([a contributor][])

## 0.89.0 (2020-08-05)

### New features

* [[ref]]([ref]): Support autocorrect for `Style/CaseEquality` cop. ([a contributor][])
* [[ref]]([ref]): Enhance `Gemspec/RequiredRubyVersion` cop with check that `required_ruby_version` is specified. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/SelfAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/DuplicateRescueException` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/BinaryOperatorWithIdenticalOperands` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UnreachableLoop` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/OptionalBooleanParameter` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/FloatComparison` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/MissingSuper` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ExplicitBlockArgument` cop. ([a contributor][])
* [[ref]]([ref]): Support autocorrect for `Lint/Loop` cop. ([a contributor][])
* [[ref]]([ref]): Add `Config#for_badge` as an efficient way to get a cop's config merged with its department's. ([a contributor][])
* [[ref]]([ref]): Add new `Style/StringConcatenation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/TopLevelReturnWithArgument` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/GlobalStdStream` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SingleArgumentDig` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/EmptyConditionalBody` cop. ([a contributor][])
* [[ref]]([ref]):  Add new `Lint/OutOfRangeRegexpRef` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Allow parentheses in single-line inheritance with `Style/MethodCallWithArgsParentheses` `EnforcedStyle: omit_parentheses` to fix invalid Ruby auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix crash for `Layout/SpaceAroundMethodCallOperator` when using `Proc#call` shorthand syntax. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct in `Style/ConditionalAssignment` to preserve constant namespace. ([a contributor][])
* [[ref]]([ref]): Fix crash for `Style/CaseLikeIf` when checking against `equal?` and `match?` without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashAsLastArrayItem` when hash is not a last array item. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantCondition` when using `raise`, `rescue`, or `and` without argument parentheses in `else`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect character class detection for nested or POSIX bracket character classes in `Style/RedundantRegexpEscape`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `EnforcedStyle: hash_rockets` of `Style/HashSyntax` with `Layout/HashAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Style/EmptyMethod`. ([a contributor][])
* [[ref]]([ref]): Remove auto-correction for `Lint/EnsureReturn`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/ArrayCoercion` as not safe. ([a contributor][])
* [[ref]]([ref]): Improve `Style/AccessorGrouping`'s auto-correction to remove redundant blank lines. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MissingRespondToMissing` when defined method with inline access modifier. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/SelfAssignment` when using or-assignment for constant. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SingleArgumentDig` when without a receiver. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/IneffectiveAccessModifier` when there is `begin...end` before a method definition. ([a contributor][])
* [[ref]]([ref]): Fix line length calculation for `Style/IfUnlessModifier` to correctly take into account code before the if condition when considering conversation to a single-line form. ([a contributor][])
* [[ref]]([ref]): Fix line length calculation for `Style/IfUnlessModifier` to correctly take into account a comment on the first line when considering conversation to a single-line form. ([a contributor][])
* [[ref]]([ref]): Fix line length calculation for `Style/IfUnlessModifier` to correctly take into account code on the last line after the end keyword when considering conversion to a single-line form. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfUnlessModifier` to add parentheses when converting if-end condition inside an array or a hash to a single-line form. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/StructInheritance` when there is a comment before class declaration. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/FirstMethodArgumentLineBreak` when using kwargs in `super`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/NestedParenthesizedCalls` to include line continuations in whitespace for auto-correct. ([a contributor][])

### Changes

* [[ref]]([ref]): `Style/MethodMissingSuper` cop is removed in favor of new `Lint/MissingSuper` cop. ([a contributor][])
* [[ref]]([ref]): `Lint/UselessComparison` cop is removed in favor of new `Lint/BinaryOperatorWithIdenticalOperands` cop. ([a contributor][])
* [[ref]]([ref]): Set default max line length to 120 for `Style/MultilineMethodSignature`. ([a contributor][])
* [[ref]]([ref]): **potentially breaking**. Config#for_department now returns only the config specified for that department; the 'Enabled' attribute is no longer calculated. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Cop `Metrics/AbcSize` now counts ||=, &&=, multiple assignments, for, yield, iterating blocks. `&.` now count as conditions too (unless repeated on the same variable). Default bumped from 15 to 17. Consider using `rubocop -a --disable-uncorrectable` to ease transition. ([a contributor][])
* [[ref]]([ref]): Cop `Metrics/CyclomaticComplexity` not longer counts `&.` when repeated on the same variable. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Cop `Metrics/PerceivedComplexity` now counts `else` in `case` statements, `&.`, `||=`, `&&=` and blocks known to iterate. Default bumped from 7 to 8. Consider using `rubocop -a --disable-uncorrectable` to ease transition. ([a contributor][])
* [[ref]]([ref]): Cop `Lint/InterpolationCheck` marked as unsafe. ([a contributor][])
* [[ref]]([ref]): Remove `RuboCop::Cop::ParserDiagnostic` mixin module. ([a contributor][])

## 0.88.0 (2020-07-13)

### New features

* [[ref]]([ref]): Recognise require method passed as argument in `Lint/NonDeterministicRequireOrder` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantFileExtensionInRequire` cop. ([a contributor][])
* [[ref]]([ref]): Support autocorrect for `Lint/DisjunctiveAssignmentInConstructor` cop. ([a contributor][])
* [[ref]]([ref]): Internal profiling available with `bin/rubocop-profile` and rake tasks. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ArrayCoercion` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/DuplicateElsifCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/CaseLikeIf` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HashAsLastArrayItem` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HashLikeCase` cop. ([a contributor][])
* [[ref]]([ref]): Internal method `expect_offense` allows abbreviated offense messages. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLinesAroundAccessModifier` when `end` immediately after access modifier. ([a contributor][])
* [[ref]]([ref]): Fix crash for `Layout/MultilineArrayBraceLayout` when comment is present after last element. ([a contributor][])
* [[ref]]([ref]): Fix crash for `Layout/MultilineMethodCallBraceLayout` when comment is present before closing braces. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfUnlessModifier` bad precedence detection. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessorGrouping` to not register offense for accessor with comment. ([a contributor][])
* [[ref]]([ref]): Handle major version requirements in `Gemspec/RequiredRubyVersion`. ([a contributor][])
* [[ref]]([ref]): Fix crash for `Style/PercentLiteralDelimiters` when the source contains invalid characters. ([a contributor][])
* [[ref]]([ref]): Don't load `.rubocop.yml` files at all outside of the current project, unless they are personal configuration files and the project has no configuration. ([a contributor][])

### Changes

* [[ref]]([ref]): Rewrite `Layout/SpaceAroundMethodCallOperator` cop to make it faster. ([a contributor][])
* [[ref]]([ref]): Add `of` to `AllowedNames` of `MethodParameterName` cop. ([a contributor][])

## 0.87.1 (2020-07-07)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Layout/MultilineBlockLayout` where spaces for a new line where not considered. ([a contributor][])
* [[ref]]([ref]): Fix a command line option name from `--safe-autocorrect` to `--safe-auto-correct`, which is compatible with RuboCop 0.86 and lower. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/BisectedAttrAccessor` when accessors have different access modifiers. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Style/AccessorGrouping` when accessors have different access modifiers. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/BisectedAttrAccessor` when using `attr_reader` and `attr_writer` with splat arguments. ([a contributor][])
* [[ref]]([ref]): Don't load `.rubocop.yml` from personal folders to check for exclusions if given a custom configuration file. ([a contributor][])
* [[ref]]([ref]): Fix an error for `--auto-gen-config` when running a cop who do not support auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/DeprecatedOpenSSLConstant` auto-correction of `OpenSSL::Cipher` to use lower case, as some Linux-based systems do not accept upper cased cipher names. ([a contributor][])

## 0.87.0 (2020-07-06)

### New features

* [[ref]]([ref]): `Cop::Base` is the new recommended base class for cops. ([a contributor][])
* [[ref]]([ref]): Add new `Style/AccessorGrouping` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/BisectedAttrAccessor` cop. ([a contributor][])
* [[ref]]([ref]): Add new `AsciiConstants` option for `Naming/AsciiIdentifiers`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Permit to specify TargetRubyVersion 2.8 (experimental). ([a contributor][])
* [[ref]]([ref]): Add new `CountAsOne` option for code length related `Metric` cops. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/InterpolationCheck`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/IfUnlessModifierOfIfUnless`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/SafeNavigationWithEmpty`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix false positives for `Lint/ParenthesesAsGroupedExpression` in when using operators or chain functions. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantFetchBlock` when using with `Rails.cache`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/RedundantFetchBlock` when using `#fetch` with empty block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantRegexpCharacterClass` when using `[\b]`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantRegexpCharacterClass` when using a leading escaped `]`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantParentheses` with hash literal as first argument to `yield`. ([a contributor][])
* [[ref]]([ref]): Don't load `.rubocop.yml` from personal folders to check for exclusions if there's a project configuration. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** Extensive refactoring of internal classes `Team`, `Commissioner`, `Corrector`. `Cop::Cop#corrections` not completely compatible. See Upgrade Notes. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** `rubocop -a / --auto-correct` no longer run unsafe corrections; `rubocop -A / --auto-correct-all` run both safe and unsafe corrections. Options `--safe-autocorrect` is deprecated. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Order for gems names now disregards underscores and dashes unless `ConsiderPunctuation` setting is set to `true`. ([a contributor][])
* [[ref]]([ref]): `Style/ClassVars` cop now detects `class_variable_set`. ([a contributor][])
* [[ref]]([ref]): Detect top-level constants like `::Const` in various cops. ([a contributor][])

## 0.86.0 (2020-06-22)

### New features

* [[ref]]([ref]): Add new `Style/RedundantFetchBlock` cop. ([a contributor][])
* [[ref]]([ref]): Add auto-correct for `Style/StructInheritance`. ([a contributor][])
* [[ref]]([ref]): Let `expect_offense` templates add variable-length whitespace with `_{foo}`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/MultilineTernaryOperator`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/NestedTernaryOperator`. ([a contributor][])
* [[ref]]([ref]): Add `Lint/ConstantResolution` cop. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/RegexpAsCondition`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/RaiseException`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix the problem with `Naming/MethodName: EnforcedStyle: camelCase` and `_` or `i` variables. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Lint::FormatParameterMismatch` when argument contains formatting. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/RedundantRegexpEscape` with escaped delimiters. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/FormatParameterMismatch` when using named parameters with escaped `%`. ([a contributor][])
* [[ref]]([ref]): Fix "uninitialized constant DidYouMean::SpellChecker" exception. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantRegexpCharacterClass` when using interpolations. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLinesAroundAttributeAccessor` when using attribute accessors in `if` ... `else` branches. ([a contributor][])
* [[ref]]([ref]): Fix an infinite correction loop error for `Layout/MultilineBlockLayout` when missing newline before opening parenthesis `(` for block body. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/YodaCondition` when interpolation is used on the left hand side. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** Cop `Metrics/CyclomaticComplexity` now counts `&.`, `||=`, `&&=` and blocks known to iterate. Default bumped from 6 to 7. Consider using `rubocop -a --disable-uncorrectable` to ease transition. ([a contributor][])
* [[ref]]([ref]): Use UTC in RuboCop todo file generation. ([a contributor][])
* [[ref]]([ref]): Mark unsafe for `Lint/RaiseException`. ([a contributor][])

## 0.85.1 (2020-06-07)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/MixedRegexpCaptureTypes` cop when using a regular expression that cannot be processed by regexp_parser gem. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SuppressedException` when empty rescue block in `do` block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SuppressedException` when empty rescue block in defs. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop in `Layout/HeredocIndentation` auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix raising error in `Lint::FormatParameterMismatch` when it handles invalid format strings and add new offense. ([a contributor][])

## 0.85.0 (2020-06-01)

### New features

* [[ref]]([ref]): Add new `CheckDefinitionPathHierarchy` option for `Naming/FileName`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantRegexpCharacterClass` cop. ([a contributor][])
* [[ref]]([ref]): New option for `expect_offense` to help format offense templates. ([a contributor][])
* [[ref]]([ref]): Add new `Style/RedundantRegexpEscape` cop. ([a contributor][])
* [[ref]]([ref]): Add new option `OnlyFor` to the `Bundler/GemComment` cop. ([a contributor][])
* [[ref]]([ref]): Add new `AllowedNames` option for `Naming/ClassAndModuleCamelCase`. ([a contributor][])
* [[ref]]([ref]): New option `--display-only-failed` that can be used with `--format junit`. Speeds up test report processing for large codebases and helps address the sorts of concerns raised at [mikian/rubocop-junit-formatter [ref]]([ref]). ([a contributor][])
* [[ref]]([ref]): Add new `Lint/MixedRegexpCaptureTypes` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/SuppressedException` when empty rescue block in `def`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/DeprecatedOpenSSLConstant` when deprecated OpenSSL constant is used in a block. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/SuppressedException` when empty rescue with comment in `def`. ([a contributor][])
* [[ref]]([ref]): Fix resolving `inherit_gem` in remote configs. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/DeprecatedOpenSSLConstant` when using double quoted string argument. ([a contributor][])
* [[ref]]([ref]): Fix an issue where `--disable-uncorrectable` would not update uncorrected code with `rubocop:todo`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/DeprecatedOpenSSLConstant` when argument is a variable, method, or constant. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** Remove support for unindent/active_support/powerpack from `Layout/HeredocIndentation`, so it only recommends using squiggly heredoc. ([a contributor][])

## 0.84.0 (2020-05-21)

### New features

* [[ref]]([ref]): `NodePattern` and `AST` classes have been moved to the [`rubocop-ast` gem](https://github.com/rubocop/rubocop-ast). ([a contributor][])
* [[ref]]([ref]): Add new `Lint/DeprecatedOpenSSLConstant` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowAliasSyntax` and `AllowedMethods` options for `Layout/EmptyLinesAroundAttributeAccessor`. ([a contributor][])
* [[ref]]([ref]): New `rake` task "check_commit" will run `rspec` and `rubocop` on files touched by the last commit. Currently available when developing from the main repository only. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Lint/AmbiguousOperator` when a method with no arguments is used in advance. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ParenthesesAsGroupedExpression` when heredoc has a space between the same string as the method name and `(`. ([a contributor][])
* [[ref]]([ref]): `Style/SlicingWithRange` cop now supports any expression as its first index. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect autocorrect for `Style/HashSyntax` when using a return value uses `return`. ([a contributor][])
* [[ref]]([ref]): Fix a bug in `AllowComments` logic in `Lint/SuppressedException`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLinesAroundAttributeAccessor` when attribute method is method chained. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Migration/DepartmentName` when a disable comment contains an unexpected character for department name. ([a contributor][])
* [[ref]]([ref]): Make the config loader Bundler-aware. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** Change the max line length of `Layout/LineLength` to 120 by default. ([a contributor][])
* [[ref]]([ref]): Change enforced style to conditionals for `Style/AndOr`. ([a contributor][])
* [[ref]]([ref]): Add `EnforcedStyle` for `Style/DoubleNegation` cop and allow double negation in contexts that use boolean as a return value. ([a contributor][])

## 0.83.0 (2020-05-11)

### New features

* [[ref]]([ref]): Include `rakefile` file by default. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SlicingWithRange` cop. ([a contributor][])
* [[ref]]([ref]): Include `.simplecov` file by default. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/AmbiguousRegexpLiteral`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/UselessAccessModifier`. ([a contributor][])
* [[ref]]([ref]): Add ERB pre-processing for configuration files. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/AmbiguousOperator`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Style/IfWithSemicolon`. ([a contributor][])
* [[ref]]([ref]): Add `AllowComments` option to `Lint/EmptyWhen` cop. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/ParenthesesAsGroupedExpression`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Layout/ConditionPosition`. ([a contributor][])
* [[ref]]([ref]): Support auto-correction for `Lint/EnsureReturn`. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/EmptyLineAroundAttributeAccessor` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/FrozenStringLiteralComment` to accept frozen_string_literal anywhere in leading comment lines. ([a contributor][])
* [[ref]]([ref]): Fix `Style/CaseEquality` when `AllowOnConstant` is `true` and the method receiver is implicit. ([a contributor][])
* [[ref]]([ref]): Fix `--parallel` and `--ignore-parent-exclusion` combination. ([a contributor][])
* [[ref]]([ref]): Fix `--parallel` and `--force-default-config` combination. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MultilineWhenThen` when `then` required for a body of `when` is used. ([a contributor][])
* [[ref]]([ref]): Fix an error when running `rubocop --only` or `rubocop --except` options without cop name argument. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/HashTransformKeys` and `Style/HashTransformValues` cops when line break before `to_h` method. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/SpaceAroundOperators` with `Layout/ExtraSpacing` when using `ForceEqualSignAlignment: true`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfUnlessModifier` logic when tabs are used for indentation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ParenthesesAsGroupedExpression` when using an intended grouped parentheses. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/LiteralAsCondition` when using `true` literal in `while` and similar cases. ([a contributor][])
* [[ref]]([ref]): Fix a false message for `Style/GuardClause` when using `and` or `or` operators for guard clause in `then` or `else` branches. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/GuardClause` when assigning the result of a guard condition with `else`. ([a contributor][])

### Changes

* [[ref]]([ref]): Change `AllowInHeredoc` option of `Layout/TrailingWhitespace` to `true` by default. ([a contributor][])
* [[ref]]([ref]): Clarify alignment in `Layout/MultilineOperationIndentation`. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Inspect all files given on command line unless `--only-recognized-file-types` is given. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Enabling a cop overrides disabling its department. ([a contributor][])
* [[ref]]([ref]): Mark `Lint/BooleanSymbol` as unsafe. ([a contributor][])
* [[ref]]([ref]): Mark unsafe for `Style/OptionalArguments`. ([a contributor][])
* [[ref]]([ref]): Remove dependency on the `jaro_winkler` gem, instead depending on `did_you_mean`. This may be a breaking change for RuboCop libraries calling `NameSimilarity#find_similar_name`. ([a contributor][])

## 0.82.0 (2020-04-16)

### New features

* [[ref]]([ref]): Add support for tabs in indentation. ([a contributor][])
* [[ref]]([ref]): Corrector now accepts nodes in addition to ranges. ([a contributor][])
* [[ref]]([ref]): Corrector now has a `wrap` method. ([a contributor][])
* [[ref]]([ref]): Make it possible to enable/disable pending cops. ([a contributor][])
* [[ref]]([ref]): Make it to allow `Style/CaseEquality` when the receiver is a constant. ([a contributor][])
* [[ref]]([ref]): Add a new `Style/ExponentialNotation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/DisableCopsWithinSourceCodeDirective` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/SpaceAroundMethodCallOperator` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an auto-correction bug in `Lint/BooleanSymbol`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RaiseException` when raising Exception with explicit namespace. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UriRegexp` to register offense with array arguments. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/TrailingCommaInBlockArgs` when lambda literal (`->`) has multiple arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/RaiseException` when Exception without cbase specified under the namespace `Gem` by adding  `AllowedImplicitNamespaces` option. ([a contributor][])
* `Style/IfUnlessModifier` does not infinite-loop when auto-correcting long lines which use if/unless modifiers and have multiple statements separated by semicolons. ([a contributor][])
* [[ref]]([ref]): Use `ConfigLoader.default_configuration` for the default config. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** Renamed `Layout/Tab` cop to `Layout/IndentationStyle`. ([a contributor][])
* [[ref]]([ref]): **(Compatibility)** Drop support for Ruby 2.3. ([a contributor][])

## 0.81.0 (2020-04-01)

### New features

* [[ref]]([ref]): Add new `Lint/RaiseException` cop. ([a contributor][])
* [[ref]]([ref]): Prefer `include?` over `member?` in `Style/CollectionMethods`. ([a contributor][])
* [[ref]]([ref]): Support `with_fixed_indentation` option for `Layout/ArrayAlignment` cop. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's numbered parameter for `Style/RedundantSort`. ([a contributor][])
* [[ref]]([ref]): Make `Layout/EmptyLineAfterGuardClause` aware of case where `and` or `or` is used before keyword that break control (e.g. `and return`). ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's pattern match for `Layout/ElseAlignment` cop. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's numbered parameter for `Lint/SafeNavigationChain`. ([a contributor][])
* [[ref]]([ref]): Add `forbidden` option to `Style/ModuleFunction` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/StructNewOverride` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/TrailingCommaInBlockArgs` cop. ([a contributor][])
* [[ref]]([ref]): Add auto-correction for `Style/EndBlock` cop. ([a contributor][])
* [[ref]]([ref]): Add `IgnoreNotImplementedMethods` configuration to `Lint/UnusedMethodArgument`. ([a contributor][])
* [[ref]]([ref]): Add `AllowModifiersOnSymbols` configuration to `Style/AccessModifierDeclarations`. ([a contributor][])
* [[ref]]([ref]): Add auto-correction for `Lint/BooleanSymbol` cop. ([a contributor][])
* [[ref]]([ref]): Add `IgnoredMethods` configuration in `Metrics/AbcSize`, `Metrics/CyclomaticComplexity`, and `Metrics/PerceivedComplexity` cops. ([a contributor][])
* [[ref]]([ref]): Support Ruby 2.7's numbered parameter for `Style/Lambda`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OneLineConditional` when one of the branches contains `next` keyword. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Mark `Style/InverseMethods` auto-correct as incompatible with `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/Documentation` constant visibility declaration in namespace. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MultilineMethodCallIndentation` when using Ruby 2.7's numbered parameter. ([a contributor][])
* [[ref]]([ref]): Fix rubocop-junit-formatter incompatibility XML for JUnit formatter. ([a contributor][])
* [[ref]]([ref]): Skip array literals in `Style/HashTransformValues` and `Style/HashTransformKeys`. ([a contributor][])
* [[ref]]([ref]): Fix an error on auto-correction for `Layout/BlockEndNewline` when `}` of multiline block without processing is not on its own line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EndAlignment` when a non-whitespace is used before the `end` keyword. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/ErbNewArguments` cop when inspecting `ActionView::Template::Handlers::ERB.new`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Migrate/DepartmentName` cop when inspecting an unexpected disabled comment format. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OneLineConditional` when one of the branches contains a self keyword. ([a contributor][])
* [[ref]]([ref]): Fix crash for `Layout/MultilineMethodCallIndentation` with key access to hash. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/HashEachMethods` when receiver is implicit. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow unicode-display_width dependency version 1.7.0. ([a contributor][])
* [[ref]]([ref]): Change `AllowComments` option of `Lint/SuppressedException` to true by default. ([a contributor][])
* [[ref]]([ref]): `Naming/MethodName` now flags `attr_reader/attr_writer/attr_accessor/attr`. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Remove `Lint/EndInMethod` cop. ([a contributor][])

## 0.80.1 (2020-02-29)

### Bug fixes

* [[ref]]([ref]): Fix `Style/NestedParenthesizedCalls` cop for newline. ([a contributor][])
* [[ref]]([ref]): Fix correction of `Style/RedundantCondition` when the else branch contains a range. ([a contributor][])
* [[ref]]([ref]): Fix `Style/InverseMethods` autofix leaving parenthesis. ([a contributor][])
* [[ref]]([ref]): Suppress a pending cop warnings when pending cop's department is disabled. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/LineLength` cop when using lambda syntax that argument is not enclosed in parentheses. ([a contributor][])

### Changes

* [[ref]]([ref]): When warning about a pending cop, display the version with the cop added. ([a contributor][])

## 0.80.0 (2020-02-18)

### New features

* [[ref]]([ref]): NodePattern: Add `` ` `` for descendant search. ([a contributor][])
* [[ref]]([ref]): Add `AllowGemfileRubyComment` configuration on `Layout/LeadingCommentSpace`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HashTransformKeys` and `Style/HashTransformValues` cops. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Support auto-correct of legacy cop names for `Migration/DepartmentName`. ([a contributor][])
* [[ref]]([ref]): `Layout/LineLength` auto-correct now breaks up long lines with blocks. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HashEachMethods` cop for `Hash#each_key` and `Hash#each_value`. ([a contributor][])
* Add `BracesRequiredMethods` parameter to `Style/BlockDelimiters` to require braces for specific methods such as Sorbet's `sig`. ([a contributor][])
* [[ref]]([ref]): Add new `JUnitFormatter` formatter based on `rubocop-junit-formatter` gem. ([a contributor][])
* [[ref]]([ref]): Add `Steepfile` to default `Include` list. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix patterns with named wildcards in unions. ([a contributor][])
* [[ref]]([ref]): Fix logical operator edge case in `omit_parentheses` style of `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix to return correct info from multi-line regexp. ([a contributor][])
* [[ref]]([ref]): Fix an error when processing a regexp with a line break at the start of capture parenthesis. ([a contributor][])
* [[ref]]([ref]): Fix an `undefined method on_numblock` error when using Ruby 2.7's numbered parameters. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/SpaceBeforeFirstArg` when a vertical argument positions are aligned. ([a contributor][])
* [[ref]]([ref]): Fix a bug in `Style/MethodCallWithArgsParentheses` that made `--auto-gen-config` crash. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Style/TernaryParentheses` with `Style/RedundantParentheses` when using `EnforcedStyle: require_parentheses_when_complex`. ([a contributor][])
* [[ref]]([ref]): Make it possible to use EOL `rubocop:disable` comments on comment lines. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/OrAssignment` when using `elsif` branch. ([a contributor][])

### Changes

* [[ref]]([ref]): Remove `console` from `Lint/Debugger` to prevent false positives. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Remove `Style/BracesAroundHashParameters` cop. ([a contributor][])
* Add the method name to highlight area of `Layout/EmptyLineBetweenDefs` to help provide more context. ([a contributor][])
* [[ref]]([ref]): Allow `pp` to allowed names of `Naming/MethodParameterName` cop in default config. ([a contributor][])
* [[ref]]([ref]): Mark `Lint/UselessSetterCall` an "not safe" and improve documentation. ([a contributor][])
* [[ref]]([ref]): Enable `Migration/DepartmentName` cop by default. ([a contributor][])

## 0.79.0 (2020-01-06)

### New features

* [[ref]]([ref]): Recognize `console` and `binding.console` ([rails/web-console](https://github.com/rails/web-console)) calls in `Lint/Debuggers`. ([a contributor][])
* [[ref]]([ref]): Introduce new `pending` status for new cops. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Add `always_true` style to Style/FrozenStringLiteralComment. ([a contributor][], [a contributor][])

### Bug fixes

* [[ref]]([ref]): Prevent `Style/PercentLiteralDelimiters` from changing `%i` literals that contain escaped delimiters. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/SpaceBeforeBlockBraces` when using with `EnforcedStyle: line_count_based` of `Style/BlockDelimiters` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/YodaCondition` accept `__FILE__ == $0`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Gemspec/OrderedDependencies` when using a local variable in an argument of dependent gem. ([a contributor][])
* [[ref]]([ref]): Make `Style/NumericPredicate` aware of ignored methods when specifying ignored methods. ([a contributor][])
* [[ref]]([ref]): Fix `Style/FrozenStringLiteralComment` infinite loop when magic comments are newline-separated. ([a contributor][])
* [[ref]]([ref]): Ensure proper handling of Ruby 2.7 syntax. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Migration/DepartmentName` when a disable comment contains a plain comment. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultilineWhenThen` for when statement with then is an array or a hash. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/MultilineBlockLayout` removing trailing comma with single argument. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Migration/DepartmentName` when there is space around `:` (e.g. `# rubocop : disable`). ([a contributor][])

### Changes

* [[ref]]([ref]): `Style/FrozenStringLiteralComment` is now considered unsafe. ([a contributor][])

## 0.78.0 (2019-12-18)

### New features

* [[ref]]([ref]): Add new `Lint/NonDeterministicRequireOrder` cop. ([a contributor][])
* [[ref]]([ref]): Add `EnforcedStyleForExponentOperator` parameter to `Layout/SpaceAroundOperators` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Typo in `Style/TrivialAccessors`'s `AllowedMethods`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/TrailingCommaInArguments` when using an anonymous function with multiple line arguments with `EnforcedStyleForMultiline: consistent_comma`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/BlockDelimiters` cop and `Layout/SpaceBeforeBlockBraces` cop with `EnforcedStyle: no_space` when using multiline braces. ([a contributor][])
* [[ref]]([ref]): Fix the exit code to be `2` rather when `0` when the config file contains an unknown cop. ([a contributor][])
* [[ref]]([ref]): Fix abrupt error on auto-correcting with `--disable-uncorrectable`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/SpaceAroundOperators` when using a Rational literal with `/` (e.g. `2/3r`). ([a contributor][])
* [[ref]]([ref]): Make `Style/Attr` not flag offense for custom `attr` method. ([a contributor][])
* [[ref]]([ref]): Fix a corner case that made `Style/GuardClause` crash. ([a contributor][])

### Changes

* [[ref]]([ref]): Expose correctable status on offense and in formatters. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Move `LineLength` cop from `Metrics` department to `Layout` department. ([a contributor][])

## 0.77.0 (2019-11-27)

### Bug fixes

* [[ref]]([ref]): Fix `Style/RedundantReturn` to inspect conditional constructs that are preceded by other statements. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceInsideArrayLiteralBrackets` to correct empty lines. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAroundKeyword` allows `::` after `super`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantParentheses` when calling a method with safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Fix line length auto-correct for semicolons in string literals. ([a contributor][])
* [[ref]]([ref]): Fix a false-positive edge case (`n % 2 == 2`) for `Style/EvenOdd`. ([a contributor][])
* [[ref]]([ref]): Make `Style/IfUnlessModifier` respect all settings in `Metrics/LineLength`. ([a contributor][])

### Changes

* [[ref]]([ref]): **(Breaking)** Further standardisation of cop names. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Replace usages of the terms `Whitelist` and `Blacklist` with better alternatives. ([a contributor][])
* [[ref]]([ref]): Remove `SafeMode` module. ([a contributor][])

## 0.76.0 (2019-10-28)

### Bug fixes

* [[ref]]([ref]): Make `Style/FormatStringToken` ignore percent escapes (`%%`). ([a contributor][])
* [[ref]]([ref]): Fix assignment edge-cases in `Layout/MultilineAssignmentLayout`. ([a contributor][])
* [[ref]]([ref]): Make `Style/IfUnlessModifier` respect `rubocop:disable` comments for `Metrics/LineLength`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/SafeNavigation` when an object check followed by a method call with a comment at EOL. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/MultilineWhenThen` when the body of `when` branch starts with `then`. ([a contributor][])
* [[ref]]([ref]): Let `Performance/StartWith` and `Performance/EndWith` correct regexes that contain forward slashes. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `os` to allowed names of `Naming/UncommunicativeMethodParamName` cop in default config. ([a contributor][])
* [[ref]]([ref]): Add `merge` to list of non-mutating methods. ([a contributor][])
* [[ref]]([ref]): **(Breaking)** Rename `Unneeded*` cops to `Redundant*` (e.g., `Style/UnneededPercentQ` becomes `Style/RedundantPercentQ`). ([a contributor][])
* [[ref]]([ref]): Display assignments, branches, and conditions values with the offense. ([a contributor][])

## 0.75.1 (2019-10-14)

### Bug fixes

* [[ref]]([ref]): Support pacman formatter on Windows. ([a contributor][])
* [[ref]]([ref]): Make `Style/FormatStringToken` work inside hashes. ([a contributor][])
* [[ref]]([ref]): Fix an issue where passing a formatter might result in an error depending on what character it started with. ([a contributor][])
* [[ref]]([ref]): Fix extra comments being added to the correction of `Style/SafeNavigation`. ([a contributor][])
* [[ref]]([ref]): Fix heredoc edge cases in `Layout/EmptyLineAfterGuardClause`. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/IndentAssignment` when multiple assignment with line breaks on each line. ([a contributor][])

### Changes

* [[ref]]([ref]): `Style/FormatStringToken` now finds unannotated format sequences in `printf` arguments. ([a contributor][])
* [[ref]]([ref]): Set default `IgnoreCopDirectives` to `true` for `Metrics/LineLength`. ([a contributor][])

## 0.75.0 (2019-09-30)

### New features

* [[ref]]([ref]): Add new `Lint/SendWithMixinArgument` cop. ([a contributor][])
* [[ref]]([ref]): Show warning message if passed string to `Enabled`, `Safe`, `SafeAuto-Correct`, and `Auto-Correct` keys in .rubocop.yml. ([a contributor][])
* [[ref]]([ref]): Make it possible to set `StyleGuideBaseURL` per department. ([a contributor][])
* [[ref]]([ref]): Add check for calls to `remote_byebug` to `Lint/Debugger` cop. ([a contributor][])
* [[ref]]([ref]): Allow YAML aliases in `.rubocop.yml`. ([a contributor][])
* [[ref]]([ref]): Add new formatter `pacman`. ([a contributor][])
* [[ref]]([ref]): Support `IgnoredPatterns` option for `Naming/MethodName` cop. ([a contributor][])
* [[ref]]([ref]): Add todo as an alias to disable. `--disable-uncorrectable` will now disable cops using `rubocop:todo` instead of `rubocop:disable`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Support pacman formatter on Windows. ([a contributor][])
* [[ref]]([ref]): Fix an error of `Style/RedundantParentheses` on method calls where the first argument begins with a hash literal. ([a contributor][])
* [[ref]]([ref]): Make `Layout/SpaceInsideArrayLiteralBrackets` properly handle tab-indented arrays. ([a contributor][])
* [[ref]]([ref]): Prevent infinite loops by making `Layout/SpaceInsideStringInterpolation` skip over interpolations that start or end with a line break. ([a contributor][])
* [[ref]]([ref]): `Lint/FormatParameterMismatch` did not recognize named format sequences like `%.2<name>f` where the name appears after some modifiers. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/NumberConversion` when `#to_i` called without a receiver. ([a contributor][])
* [[ref]]([ref]), [[ref]]([ref]): Fix an interference between `Style/TrailingCommaIn*Literal` and `Layout/Multiline*BraceLayout` for arrays and hashes. ([a contributor][])
* [[ref]]([ref]): Make `Style/FrozenStringLiteralComment` match only true & false. ([a contributor][])
* [[ref]]([ref]): Handle inner conditional inside `else` in `Style/ConditionalAssignment`. ([a contributor][])
* [[ref]]([ref]): Allow block arguments on separate lines if line would be too long in `Layout/MultilineBlockLayout`. ([a contributor][])
* [[ref]]([ref]): Register `Style/BlockDelimiters` offense when block result is assigned to an attribute. ([a contributor][])
* [[ref]]([ref]): Don't leave any `Lint/UnneededCopEnableDirective` offenses undetected/uncorrected. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/AccessModifierDeclarations` when access modifier name is used for hash literal value. ([a contributor][])
* [[ref]]([ref]): Handle modifier `if`/`unless` correctly in `Lint/UselessAssignment`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SafeNavigation` cop for preserve comments inside if expression. ([a contributor][])
* [[ref]]([ref]): Avoid false positive for braces that are needed to preserve semantics in `Style/BracesAroundHashParameters`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantSelf` when receiver and multiple assigned lvalue have the same name. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantSelf` when a self receiver is used as a method argument. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/NestedModifier` when parentheses are required in method arguments. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/TernaryParentheses` when only the closing parenthesis is used in the last line of condition. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/IndentAssignment` with `Layout/IndentFirstArgument` when using multiple assignment. ([a contributor][])
* [[ref]]([ref]), [[ref]]([ref]): When correcting alignment, do not insert spaces into string literals. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OrAssignment` cop when `then` branch body is empty. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/SpaceInsideBlockBraces` and `Style/BlockDelimiters` when using multiline empty braces. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLinesAroundAccessModifier` and `UselessAccessModifier` when using method with the same name as access modifier around a method definition. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Style/StringHashKeys` as unsafe. ([a contributor][])
* [[ref]]([ref]): Make `Style/VariableName` aware argument names when invoking a method. ([a contributor][])
* [[ref]]([ref]): Make `Style/IfUnlessModifier` report and auto-correct modifier lines that are too long. ([a contributor][])
* [[ref]]([ref]): `Style/FrozenStringLiteralComment` no longer inserts an empty line after the comment. This is left to `Layout/EmptyLineAfterMagicComment`. ([a contributor][])
* [[ref]]([ref]): `Style/FormatStringToken` now detects format sequences with flags and modifiers. ([a contributor][])
* [[ref]]([ref]): Rename `IgnoredMethodPatterns` option to `IgnoredPatterns` option for `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Mark unsafe for `Style/YodaCondition`. ([a contributor][])

## 0.74.0 (2019-07-31)

### New features

* [[ref]]([ref]): Support auto-correct for `Lint/ErbNewArguments`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Make `Style/TrailingMethodEndStatement` work on more than the first `def`. ([a contributor][])
* [[ref]]([ref]): Support lower case drive letters on Windows. ([a contributor][])
* Fix the auto-correction of `Lint/UnneededSplatExpansion` when the splat expansion of `Array.new` with a block is assigned to a variable. ([a contributor][])
* [[ref]]([ref]): Fix an error of `Layout/SpaceInsideStringInterpolation` on interpolations with multiple statements. ([a contributor][])
* [[ref]]([ref]): Make `Metrics/LineLength` aware of shebang. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/IndentationWidth` when using `EnforcedStyle: outdent` of `Layout/AccessModifierIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix an error where `Style/ConditionalAssignment` would swallow a nested `if` condition. ([a contributor][])
* [[ref]]([ref]): Make `Style/ConstantVisibility` work on non-trivial class and module bodies. ([a contributor][])

### Changes

* [[ref]]([ref]): Improved `Layout/ExtraSpacing` cop to handle nested consecutive assignments. ([a contributor][])
* [[ref]]([ref]): Make it clear what's wrong in the message from `Style/GuardClause`. ([a contributor][])
* [[ref]]([ref]): Make cops detect string interpolations in more contexts: inside of backticks, regular expressions, and symbols. ([a contributor][])
* Deprecate the `SafeMode` option. Users will need to upgrade `rubocop-performance` to 1.5.0+ before the `SafeMode` module is removed. ([a contributor][])

## 0.73.0 (2019-07-16)

### New features

* Add `AllowDoxygenCommentStyle` configuration on `Layout/LeadingCommentSpace`. ([a contributor][])
* [[ref]]([ref]): Add `MultilineWhenThen` cop. ([a contributor][])
* [[ref]]([ref]): Add `--disable-uncorrectable` flag to generate `rubocop:disable` comments. ([a contributor][], [a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/RescueEnsureAlignment` when def line is preceded with `private_class_method`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MixinUsage` when using inside multiline block and `if` condition is after `include`. ([a contributor][])
* [[ref]]([ref]): Fix an error of `Layout/RescueEnsureAlignment` on assigned blocks. ([a contributor][])
* [[ref]]([ref]): Fix an error of `Layout/MultilineMethodCallIndentation` on method chains inside an argument. ([a contributor][])
* [[ref]]([ref]): Make `Layout/Tab` detect tabs between string literals. ([a contributor][])
* [[ref]]([ref]): Fix an infinite loop error for `Layout/SpaceInsideBlockBraces` when `EnforcedStyle: no_space` with `SpaceBeforeBlockParameters: false` are set in multiline block. ([a contributor][])
* [[ref]]([ref]): Fix a bug where `Layout/IndentHeredoc` would remove empty lines when auto-correcting heredocs. ([a contributor][])

### Changes

* [[ref]]([ref]): Sort analyzed file alphabetically. ([a contributor][])
* [[ref]]([ref]): Include inspected file location in auto-correction error. ([a contributor][])

## 0.72.0 (2019-06-25)

### New features

* [[ref]]([ref]): Add new `Gemspec/RubyVersionGlobalsUsage` cop. ([a contributor][])
* [[ref]]([ref]): Add `AllowIfModifier` option to `Style/IfInsideElse` cop. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/FloatDivision` that checks coercion. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/TernaryParentheses` cop to allow safe navigation operator without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct in `Style/TernaryParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/NumberConversion` when `#to_i` called on a variable on a hash. ([a contributor][])
* [[ref]]([ref]): Fix parentheses offence for numeric arguments with an operator in `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix cache with non UTF-8 offense message. ([a contributor][])
* [[ref]]([ref]): Fix `Style/WordArray` with `encoding: binary` magic comment and non-ASCII string. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Lint/DuplicatedKey` when using endless range. ([a contributor][])
* [[ref]]([ref]): Fix `Style/WordArray` to also consider words containing hyphens. ([a contributor][])
* [[ref]]([ref]): Handle implicit rescue correctly in `Naming/RescuedExceptionsVariableName`. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix an auto-correct error for `Style/ConditionalAssignment` when without `else` branch'. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SafeNavigation` when using `unless nil?` as a safeguarded'. ([a contributor][])
* [[ref]]([ref]): Skip auto-correct in `Style/FormatString` if second argument to `String#%` is a variable. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/SafeNavigation` when using `unless nil?` as a safeguarded'. ([a contributor][])

### Changes

* [[ref]]([ref]): Remove Rails cops. ([a contributor][])
* [[ref]]([ref]): Remove `rubocop -R/--rails` option. ([a contributor][])
* [[ref]]([ref]): Rename `EnforcedStyle: rails` to `EnabledStyle: indented_internal_methods` for `Layout/IndentationConsistency`. ([a contributor][])

## 0.71.0 (2019-05-30)

### New features

* [[ref]]([ref]): Permit to specify TargetRubyVersion 2.7. ([a contributor][])
* [[ref]]([ref]): Node patterns can now use `*`, `+` and `?` for repetitions. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Layout/AlignHash` when mixed Hash styles are used. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Naming/RescuedExceptionsVariableName` cop. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EmptyLinesAroundBlockBody` for multi-line method calls. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/MultilineMethodArgumentLineBreaks` when bracket hash assignment on multiple lines. ([a contributor][])
* Mark `Layout/HeredocArgumentClosingParenthesis` incompatible with `Style/TrailingCommaInArguments`. ([a contributor][])

### Changes

* [[ref]]([ref]): Warn for Rails Cops. ([a contributor][])
* [[ref]]([ref]): Warn for `rubocop -R/--rails` option. ([a contributor][])
* [[ref]]([ref]): Mark `Lint/PercentStringArray` as unsafe. ([a contributor][])

## 0.70.0 (2019-05-21)

### New features

* [[ref]]([ref]): `Layout/AlignHash` supports list of options. ([a contributor][])
* Add `IgnoreMethodPatterns` config option to `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Add `EnforcedStyle` to `Layout/EmptyLinesAroundAccessModifier`. ([a contributor][])
* [[ref]]([ref]): Add `AllowComments` option to ` Lint/HandleExceptions`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Respect DisabledByDefault for custom cops. ([a contributor][])
* [[ref]]([ref]): Prevent RDoc error when installing RuboCop 0.69.0 on Ubuntu. ([a contributor][])
* [[ref]]([ref]): Auto-Correction for `Lint/NumberConversion`. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark `Style/PreferredHashMethods` as unsafe. ([a contributor][])

## 0.69.0 (2019-05-13)

### New features

* Add support for subclassing using `Class.new` to `Lint/InheritException`. ([a contributor][])
* [[ref]]([ref]): Add new cop `Style/NegatedUnless` that checks for unless with negative condition. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Rails/TimeZone` auto-correct `Time.current` to `Time.zone.now`. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/TimeZone` to prefer `Time.zone.#{method}` over other acceptable corrections. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BlockDelimiters` with `braces_for_chaining` style false positive, when chaining using safe navigation. ([a contributor][])
* [[ref]]([ref]): Fix `.rubocop` file parsing. ([a contributor][])
* [[ref]]([ref]): Do not auto-correct `Lint/UnifiedInteger` if `TargetRubyVersion < 2.4`. ([a contributor][])
* [[ref]]([ref]): Prevent `Lint/NumberConversion` from reporting error with `Time`/`DateTime`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/StringHashKeys` to allow string as keys for hash arguments to gsub methods. ([a contributor][])
* [[ref]]([ref]): Fix a false positive with block methods in `Style/InverseMethods`. ([a contributor][])
* [[ref]]([ref]): Handle array spread for `change_column_default` in `Rails/ReversibleMigration` cop. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/EmptyLineAfterGuardClause` when guard clause is a ternary operator. ([a contributor][])
* Replace `Time.zone.current` with `Time.zone.today` on `Rails::Date` cop message. ([a contributor][])

### Changes

* [[ref]]([ref]): Drop support for Ruby 2.2. ([a contributor][])
* [[ref]]([ref]): Set default `EnforcedStyle` to `squiggly` option for `Layout/IndentHeredoc` and `auto_detection` option is removed. ([a contributor][])
* [[ref]]([ref]): Set default `EnforcedStyle` to `always` option for `Style/FrozenStringLiteralComment` and `when_needed` option is removed. ([a contributor][])
* [[ref]]([ref]): Allow `unicode/display_width` dependency version 1.6.0. ([a contributor][])

## 0.68.1 (2019-04-30)

### Bug fixes

* [[ref]]([ref]): Allowing for empty if blocks, preventing `Style/SafeNavigation` from crashing. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RedundantParentheses` when enclosed in parentheses at `while-post` or `until-post`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantFreeze` when freezing the result of `String#*`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of `Naming/RescuedExceptionsVariableName` to also rename all references to the variable. ([a contributor][])
* [[ref]]([ref]): Fix unknown default configuration for `Layout/IndentFirstParameter` cop. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MixinUsage` when using inside block and `if` condition is after `include`. ([a contributor][])
* [[ref]]([ref]): Prevent auto-correct conflict of `Style/Next` and `Style/SafeNavigation`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BlockDelimiters` to properly check if the node is chained when `braces_for_chaining` is set. ([a contributor][])


## 0.68.0 (2019-04-29)

### New features

* [[ref]]([ref]): Add `always_braces` to `Style/BlockDelimiter`. ([a contributor][])
* [[ref]]([ref]): Node patterns can now match children in any order using `<>`. ([a contributor][])
* [[ref]]([ref]): Add `--init` option for generate `.rubocop.yml` file in the current directory. ([a contributor][])
* Add new `Layout/HeredocArgumentClosingParenthesis` cop. ([a contributor][])
* [[ref]]([ref]): Add support for XDG config home for user-config. ([a contributor][], [a contributor][])
* Add initial auto-correction support to `Metrics/LineLength`. ([a contributor][])
* Add `Layout/IndentFirstParameter`. ([a contributor][])
* [[ref]]([ref]): Make `Layout/FirstMethodArgumentLineBreak` aware of calling using `super`. ([a contributor][])
* Add new `Lint/HeredocMethodCallPosition` cop. ([a contributor][])


### Bug fixes

* Do not annotate message with cop name in JSON output. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Rails/RedundantAllowNil` when with interpolations. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Rails/ActiveRecordOverride ` when no `parent_class` present. ([a contributor][])
* [[ref]]([ref]): Add missing absence validations to `Rails/Validation`. ([a contributor][])
* [[ref]]([ref]): Allow nil values to unset config defaults. ([a contributor][])
* [[ref]]([ref]): Allow `Rails/ReflectionClassName` to use string interpolation for `class_name`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `Style/HashSyntax` cop when a hash key is an interpolated string and EnforcedStyle is ruby19_no_mixed_keys. ([a contributor][])
* [[ref]]([ref]): Fix a bug where `Naming/RescuedExceptionsVariableName` would handle an only first rescue for multiple rescue groups. ([a contributor][])
* [[ref]]([ref]): Prevent auto-correct conflict of `Style/InverseMethods` and `Style/Not`. ([a contributor][])
* [[ref]]([ref]): `Layout/AccessModifierIndentation` should ignore access modifiers that apply to specific methods. ([a contributor][])
* [[ref]]([ref]): Prevent auto-correct conflict of `Lint/Lambda` and `Lint/UnusedBlockArgument`. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/SafeNavigation` when a modifier if is safe guarding a method call being passed to `break`, `fail`, `next`, `raise`, `return`, `throw`, and `yield`. ([a contributor][])
* [[ref]]([ref]): Fix Lint/LiteralInInterpolation auto-correction for single quotes. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/LiteralInInterpolation` if contains array percent literal. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/InverseMethods` when using `BasicObject#!`. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark Rails/TimeZone as unsafe. ([a contributor][])
* [[ref]]([ref]): Remove Performance cops. ([a contributor][])
* Add auto-correction to `Naming/RescuedExceptionsVariableName`. ([a contributor][])
* [[ref]]([ref]): Handle variables prefixed with `_` in `Naming/RescuedExceptionsVariableName` cop. ([a contributor][])
* [[ref]]([ref]): Bump Bundler dependency to >= 1.15.0. ([a contributor][])
* Add `--auto-gen-only-exclude` to the command outputted in `rubocop_todo.yml` if the option is specified. ([a contributor][])
* [[ref]]([ref]): Allow `Lint/UnderscorePrefixedVariableName` cop to be configured to allow use of block keyword args. ([a contributor][])
* [[ref]]([ref]): Revert adding psych >= 3.1 as runtime dependency. ([a contributor][])
* Rename `Layout/FirstParameterIndentation` to `Layout/IndentFirstArgument`. ([a contributor][])
* Extract method call argument alignment behavior from `Layout/AlignParameters` into `Layout/AlignArguments`. ([a contributor][])
* Rename `IndentArray` and `IndentHash` to `IndentFirstArrayElement` and `IndentFirstHashElement`. ([a contributor][])

## 0.67.2 (2019-04-05)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Rails/RedundantAllowNil` when not using both `allow_nil` and `allow_blank`. ([a contributor][])

## 0.67.1 (2019-04-04)

### Changes

* [[ref]]([ref]): Set default `PreferredName` to `e` for `Naming/RescuedExceptionsVariableName`. ([a contributor][])

## 0.67.0 (2019-04-04)

### New features

* [[ref]]([ref]): Add new multiline element line break cops. ([a contributor][])
* Add new cop `Rails/ActiveRecordOverride` that checks for overriding Active Record methods instead of using callbacks. ([a contributor][])
* Add new cop `Rails/RedundantAllowNil` that checks for cases when `allow_blank` makes `allow_nil` unnecessary in model validations. ([a contributor][])
* Add new `Naming/RescuedExceptionsVariableName` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Make `Naming/UncommunicativeMethodParamName` account for param names prefixed with underscores. ([a contributor][])
* [[ref]]([ref]): Fix an exception in `Rails/RedundantReceiverInWithOptions` when the body is empty. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction for `Style/BlockComments` when the file is missing a trailing blank line. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/ToJSON` when there are no `to_json` arguments. ([a contributor][])
* [[ref]]([ref]): Fix deactivated `StyleGuideBaseURL` for `Layout/ClassStructure`. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/LinkToBlank` auto-correct bug when using symbol for target. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Rails/LinkToBlank` when rel is a symbol value. ([a contributor][])
* Add `IncludedMacros` param to default rubocop config for `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for `Rails/Present` or `Rails/Blank` in an `unless else` context when `Style/UnlessElse` is enabled. ([a contributor][])

### Changes

* [[ref]]([ref]): Mark Rails/LexicallyScopedActionFilter as unsafe and document risks. ([a contributor][])
* [[ref]]([ref]): Warn for Performance Cops. ([a contributor][])
* [[ref]]([ref]): Move `LstripRstrip` from `Performance` to `Style` department and rename it to `Strip`. ([a contributor][])
* [[ref]]([ref]): Mention block form of `Struct.new` in ` Style/StructInheritance`. ([a contributor][])
* [[ref]]([ref]): Move `Performance/RedundantSortBy`, `Performance/UnneededSort` and `Performance/Sample` to the Style department. ([a contributor][])

## 0.66.0 (2019-03-18)

### New features

* [[ref]]([ref]): Add `AllowBracesOnProceduralOneLiners` option to fine-tune `Style/BlockDelimiter`'s semantic mode. ([a contributor][])
* [[ref]]([ref]): Add `AllowBeforeTrailingComments` option on `Layout/ExtraSpacing` cop. ([a contributor][])
* New cop `Lint/SafeNavigationWithEmpty` checks for `foo&.empty?` in conditionals. ([a contributor][])
* Add new `Style/ConstantVisibility` cop for enforcing visibility declarations of class and module constants. ([a contributor][])
* [[ref]]([ref]): Add `Lint/ToJSON` cop to enforce an argument when overriding `#to_json`. ([a contributor][])
* [[ref]]([ref]): Add auto-correction to `Rails/TimeZone`. ([a contributor][])
* [[ref]]([ref]): Node patterns now allow unlimited elements after `...`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix false offense for `Style/RedundantSelf` when the method is also defined on `Kernel`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Rails/LinkToBlank` when `_blank` is a symbol. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop for `Layout/IndentationWidth` and `Layout/IndentationConsistency` when bad modifier indentation before good method definition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/TrivialAccessors` when using trivial reader/writer methods at the top level. ([a contributor][])
* [[ref]]([ref]): Fix errors for `Style/ConditionalAssignment`, `Style/IdenticalConditionalBranches`, `Lint/ElseLayout`, and `Layout/IndentationWidth` with empty braces. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction for `Style/SymbolArray` with array contains interpolation when `EnforcedStyle` is `brackets`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for Layout/SpaceAroundBlockParameters on block parameter with parens. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop for `Layout/SpaceAroundBlockParameters` with `EnforcedStyleInsidePipes: :space`. ([a contributor][])
* [[ref]]([ref]): Fix error for `Style/NumericLiterals` on a literal that contains spaces. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction for `Style/Lambda` with no-space argument. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `Style/NumericLiterals` on numeric literal with exponent. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Rails/Validation` when method arguments are enclosed in parentheses. ([a contributor][])
* [[ref]]([ref]): Prevent false positive in `Naming/ConstantName` when assigning a frozen range. ([a contributor][])
* Fix the calculation of `Metrics/AbcSize`. Comparison methods and `else` branches add to the comparison count. ([a contributor][])
* [[ref]]([ref]): Allow `Rails/ReflectionClassName` to use symbol argument for `class_name`. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/ClassStructure` to allow grouping macros by their visibility. ([a contributor][])
* [[ref]]([ref]): Restrict `Ctrl-C` handling to RuboCop's loop and simplify it to a single phase. ([a contributor][])

### Changes

* Add `$stdout`/`$stderr` and `STDOUT`/`STDERR` method calls to `Rails/Output`. ([a contributor][])
* [[ref]]([ref]): Add `iterator?` to deprecated methods and prefer `block_given?` instead. ([a contributor][])
* [[ref]]([ref]): Remove `powerpack` dependency. ([a contributor][])
* [[ref]]([ref]): Exclude gemspec file by default for `Metrics/BlockLength` cop. ([a contributor][])
* [[ref]]([ref]): Allow unicode/display_width dependency version 1.5.0. ([a contributor][])
* Make `Style/RedundantFreeze` aware of methods that will produce frozen objects. ([a contributor][])
* [[ref]]([ref]): Avoid printing deprecation warnings about constants. ([a contributor][])
* [[ref]]([ref]): Avoid offense on `$stderr.puts` with no arguments. ([a contributor][])
* Replace md5 with sha1 for FIPS compliance. ([a contributor][])

## 0.65.0 (2019-02-19)

### New features

* [[ref]]([ref]): Add an experimental strict mode to `Style/MutableConstant` that will freeze all constants, rather than just literals. ([a contributor][])
* Add `IncludedMacros` to `Style/MethodCallWithArgsParentheses` to allow including specific macros when `IgnoreMacros` is true. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix false positives in keyword arguments for `Style/MethodCallWithArgsParentheses` `omit_parentheses`. ([a contributor][])
* [[ref]]([ref]): Fix false positives in range literals for `Style/MethodCallWithArgsParentheses` `omit_parentheses`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RaiseArgs` auto-correction breaking in contexts that require parentheses. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/OneLineConditional` from breaking on `retry` and `break` keywords. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/TrailingCommaInArgument` from breaking when a safe method call is chained on the offending method. ([a contributor][], [a contributor][])

### Changes

* [[ref]]([ref]): Drop support for Ruby 2.2.0 and 2.2.1. ([a contributor][])
* [[ref]]([ref]): Warn duplicated keys in `.rubocop.yml`. ([a contributor][])
* [[ref]]([ref]): Mark `Style/ModuleFunction` as `SafeAuto-Correct: false` and disable auto-correct by default. ([a contributor][])

## 0.64.0 (2019-02-10)

### New features

* [[ref]]([ref]): Add new `Rails/ReflectionClassName` cop. ([a contributor][])
* [[ref]]([ref]): Support `AllowParenthesesInCamelCaseMethod` option on `Style/MethodCallWithArgsParentheses` `omit_parentheses`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Layout/RescueEnsureAlignment` for non-local assignments. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `Style/EmptyLiteral` when `Hash.new` is passed as the first argument to `super`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/ClosingParenthesisIndentation` when first argument is multiline. ([a contributor][])
* [[ref]]([ref]): Support more complex argument patterns on `Rails/Validation` auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction for `Style/UnneededCondition` when conditional has the `unless` form. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/IndentationWidth` with `Layout/EndAlignment` set to start_of_line. ([a contributor][], [a contributor][], [a contributor][])
* [[ref]]([ref]): Fix `Naming/MemoizedInstanceVariableName` on method starts with underscore. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/OneLineConditional` when `then` branch has no body. ([a contributor][])
* [[ref]]([ref]): Fix `TrailingComma` regression where heredoc with commas caused false positives. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Rails/LinkToBlank` when `link_to` method arguments are enclosed in parentheses. ([a contributor][])
* [[ref]]([ref]): Fix detection of `:native` line ending for `Layout/EndOfLine` on JRuby. ([a contributor][])

### Changes

* [[ref]]([ref]): `Style/LineEndConcatenation` is now known to be unsafe for auto-correct. ([a contributor][])
* [[ref]]([ref]): Mark `Style/SymbolProc` as unsafe for auto-correct. ([a contributor][])
* [[ref]]([ref]): Make `Style/CommentedKeyword` allow the `:yields:` RDoc comment. ([a contributor][])
* [[ref]]([ref]): Make some cops aware of safe navigation operator. ([a contributor][])

## 0.63.1 (2019-01-22)

### Bug fixes

* [[ref]]([ref]): Fix `Lint/DisjunctiveAssignmentInConstructor` when it finds an empty constructor. ([a contributor][])
* Do not attempt to auto-correct mass assignment or optional assignment in `Rails/RelativeDateConstant`. ([a contributor][])
* Fix auto-correction of `Style/WordArray` and `Style/SymbolArray` when all elements are on separate lines and there is a trailing comment after the closing bracket. ([a contributor][])
* Fix an exception that occurs when auto-correcting `Layout/ClosingParenthesesIndentation` when there are no arguments. ([a contributor][])

## 0.63.0 (2019-01-16)

### New features

* [[ref]]([ref]): Add auto-correct support to `Rails/LinkToBlank`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/IgnoredSkipActionFilterOption` cop. ([a contributor][])
* [[ref]]([ref]): Allow `Style/YodaCondition` cop to be configured to enforce yoda conditions. ([a contributor][])
* [[ref]]([ref]): Add support to enforce disabled cops to be executed. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/BelongsTo` cop with auto-correct for Rails >= 5. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix handling of hashes in trailing comma. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/LinkToBlank` detection to allow `rel: 'noreferrer`. ([a contributor][])
* [[ref]]([ref]): Fix heredoc detection in trailing comma. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `Naming/ConstantName` cop when rhs is a conditional expression. ([a contributor][])
* [[ref]]([ref]): Fix a wrong line highlight in `Lint/ShadowedException` cop. ([a contributor][])
* [[ref]]([ref]): Prevent traversal error on infinite ranges. ([a contributor][])
* [[ref]]([ref]): Revert the "auto-exclusion of files ignored by git" feature. ([a contributor][])
* [[ref]]([ref]): Fix the determination of unsafe auto-correct in `Style/TernaryParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct issue in `Style/RegexpLiteral` cop when there is string interpolation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SafeNavigation` when a method call safeguarded with a negative check for the object. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/SafeNavigation` complaining about use of `to_d`. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/PredicateName` suggesting invalid rename. ([a contributor][])
* [[ref]]([ref]): Fix `Style/DocumentationMethod` cop to recognize documentation comments for `def` inline with `module_function`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `Style/EmptyLiteral` when `Hash.new` is passed as the first argument to `super`. ([a contributor][])

### Changes

* [[ref]]([ref]): Improve CLI usage message for --stdin option. ([a contributor][])
* [[ref]]([ref]): Specify `Performance/RangeInclude` as unsafe because `Range#include?` and `Range#cover?` are not equivalent. ([a contributor][])
* [[ref]]([ref]): Move `FlipFlop` cop from `Style` to `Lint` department because flip-flop is deprecated since Ruby 2.6.0. ([a contributor][])
* [[ref]]([ref]): Abandon making frozen string literals default for Ruby 3.0. ([a contributor][])

## 0.62.0 (2019-01-01)

### New features

* [[ref]]([ref]): New cop `Rails/LinkToBlank` checks for `link_to` calls with `target: '_blank'` and no `rel: 'noopener'`. ([a contributor][])
* [[ref]]([ref]): New cop `Lint/DisjunctiveAssignmentInConstructor` checks constructors for disjunctive assignments that should be plain assignments. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Consider file count, not offense count, for `--exclude-limit` in combination with `--auto-gen-only-exclude`. ([a contributor][])
* [[ref]]([ref]): Fix unexpected Style/HashSyntax consistency offence. ([a contributor][])
* [[ref]]([ref]): Add offense to use `in_time_zone` instead of deprecated `to_time_in_current_zone`. ([a contributor][])
* [[ref]]([ref]): Prevent Rails/Blank cop from adding offense when define the blank method. ([a contributor][])
* [[ref]]([ref]): Prevent Layout/RescueEnsureAlignment cop from breaking on block assignment when assignment is on a separate line. ([a contributor][])
* [[ref]]([ref]): Optimise `--auto-gen-config` when `Metrics/LineLength` cop is disabled. ([a contributor][])
* [[ref]]([ref]): Fix false negative for `Style/TrailingCommaInHashLiteral`/`Style/TrailingCommaInArrayLiteral` when there is a comment in the last line. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Layout/EmptyLinesAroundAccessModifier` when at the end of specifying a superclass is missing blank line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/TrailingCommaInArguments` when a line break before a method call and `EnforcedStyleForMultiline` is set to `consistent_comma`. ([a contributor][])
* [[ref]]([ref]): Make `Layout/AccessModifierIndentation` work for dynamic module or class definitions. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` `omit_parentheses` enforced style after safe navigation call. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` `omit_parentheses` enforced style while splatting the result of a method invocation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` `omit_parentheses` enforced style for calls with regexp slash literals argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` `omit_parentheses` enforced style for default argument value calls. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MethodCallWithArgsParentheses` `omit_parentheses` enforced style for argument calls with braced blocks. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Rails/OutputSafety` when the receiver is a non-interpolated string literal. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AccessModifierIndentation` not handling arbitrary blocks. ([a contributor][])
* [[ref]]([ref]): Fix the enforcing style from `extend self` into `module_function` when there are private methods. ([a contributor][])

### Changes

* [[ref]]([ref]): Exclude files ignored by `git`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct in Rails/Validation to not wrap hash options with braces in an extra set of braces. ([a contributor][])
* [[ref]]([ref]): Improved warning message for unrecognized cop parameters to include Supported parameters. ([a contributor][])

## 0.61.1 (2018-12-06)

### Bug fixes

* [[ref]]([ref]): Prevent Layout/RescueEnsureAlignment cop from breaking on assigned begin-end. ([a contributor][])

## 0.61.0 (2018-12-05)

### New features

* [[ref]]([ref]): Support inner slash correction on `Style/RegexpLiteral`. ([a contributor][])
* [[ref]]([ref]): Support brace correction on `Style/Lambda`. ([a contributor][])
* [[ref]]([ref]): Enforce no parentheses style in the `Style/MethodCallWithArgsParentheses` cop. ([a contributor][])
* New cop `Performance/OpenStruct` checks for `OpenStruct.new` calls. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix Ruby 2.5 `Layout/RescueEnsureAlignment` error on assigned blocks. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAssignment` when using a variable in a module name. ([a contributor][])
* [[ref]]([ref]): Handle the combination of `--auto-gen-config` and `--config FILE` correctly. ([a contributor][])
* [[ref]]([ref]): Make running `--auto-gen-config` in a subdirectory work. ([a contributor][])
* [[ref]]([ref]): Fix an `unknown keywords` error when using `Psych.safe_load` with Ruby 2.6.0-preview2. ([a contributor][])
* [[ref]]([ref]): Fix exit status code to be 130 when rubocop is interrupted. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/BracesAroundHashParameters` when the opening brace is before the first hash element at same line. ([a contributor][])
* [[ref]]([ref]): Treat `yield` and `super` like regular method calls in `Style/AlignHash`. ([a contributor][])
* [[ref]]([ref]): Don't suggest or make semantic changes to the code in `Style/InfiniteLoop`. ([a contributor][])
* [[ref]]([ref]): Handle single argument spanning multiple lines in `Style/TrailingCommaInArguments`. ([a contributor][])
* [[ref]]([ref]): Fix EmacsComment#encoding to match the `coding` variable. ([a contributor][])
* Don't show "unrecognized parameter" warning for `inherit_mode` parameter to individual cop configurations. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/IndentationWidth` when setting `EnforcedStyle: rails` of `Layout/IndentationConsistency` and method definition indented to access modifier in a singleton class. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/FormatParameterMismatch` when using (digit)$ flag. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Style/UnneededCondition` when `if` condition and `then` branch are the same and it has no `else` branch. ([a contributor][])
* Fix NoMethodError for `Style/FrozenStringLiteral` when a file contains only a shebang. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/EmptyCaseCondition` when used as an argument of a method. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Style/RaiseArgs` when an exception object is assigned to a local variable. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/UselessAccessModifier` when using `private_class_method`. ([a contributor][])
* [[ref]]([ref]): Fix a regression where `Performance/RedundantMerge` raises an error on a sole double splat argument passed to `merge!`. ([a contributor][])
* [[ref]]([ref]): Detect bad indentation in `if` nodes even if the first branch is empty. ([a contributor][])

### Changes

* [[ref]]([ref]): Auto-correct chunks of comment lines in `Layout/CommentIndentation` to avoid unnecessary iterations for `rubocop -a`. ([a contributor][])
* Fix `--auto-gen-config` when individual cops have regexp literal exclude paths. ([a contributor][])

## 0.60.0 (2018-10-26)

### New features

* [[ref]]([ref]): Add `--safe` and `--safe-auto-correct` options. ([a contributor][])
* [[ref]]([ref]): Add command line option `--auto-gen-only-exclude`. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Add `VersionAdded` meta data to config/default.yml when running `rake new_cop`. ([a contributor][])
* [[ref]]([ref]): Permit to specify TargetRubyVersion 2.6. ([a contributor][])
* [[ref]]([ref]): Add `Whitelist` config to `Rails/SkipsModelValidations` rule. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix an error for `Rails/ReversibleMigration` when using variable assignment. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/RedundantFreeze` and a false negative for `Style/MutableConstant` when assigning a regexp object to a constant. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/RedundantFreeze` when assigning a range object to a constant. ([a contributor][])
* [[ref]]([ref]): Fix false negatives in modifier cops when line length cop is disabled. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Rails/ReversibleMigration` when block argument is empty. ([a contributor][])
* [[ref]]([ref]): Fix "[Corrected]" message being displayed even when nothing has been corrected. ([a contributor][])
* [[ref]]([ref]): Allow use of a hyphen-separated frozen string literal in Emacs style magic comment. ([a contributor][])
* Fix and improve `LineLength` cop for tab-indented code. ([a contributor][])

### Changes

* [[ref]]([ref]): Enforce single spaces for `key` option in `Layout/AlignHash` cop. ([a contributor][])
* [[ref]]([ref]): Fix run of RuboCop when cache directory is not writable. ([a contributor][])

## 0.59.2 (2018-09-24)

### New features

* Update `Style/MethodCallWithoutArgsParentheses` to highlight the closing parentheses in addition to the opening parentheses. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Rails/HasManyOrHasOneDependent` when using associations of Active Resource. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix an auto-correct error for `Style/For` when setting `EnforcedStyle: each` and `for` dose not have `do` or semicolon. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/EmptyLineAfterGuardClause` when guard clause including heredoc. ([a contributor][])
* [[ref]]([ref]): Fix `AllowURI` option for `Metrics/LineLength` cop with disabled `Layout/Tab` cop. ([a contributor][])
* [[ref]]([ref]): Move checking of class- and module defining blocks from `Metrics/BlockLength` into the respective length cops. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ZeroLengthPredicate` false positives when inspecting `Tempfile`, `StringIO`, and `File::Stat` objects. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop for `Layout/EmptyLinesAroundAccessModifier` and `Layout/EmptyLinesAroundAccessModifier` when specifying a superclass that breaks the line. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/IfUnlessModifier` when using named capture. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/Semicolon` from breaking on single line if-then-else in assignment. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Rails/HasManyOrHasOneDependent` when an Active Record model does not have any relations. ([a contributor][])
* [[ref]]([ref]): Fix an auto-correct error for `Style/For` when setting `EnforcedStyle: each` with range provided to the `for` loop without a `do` keyword or semicolon and without enclosing parenthesis. ([a contributor][])
* [[ref]]([ref]): Fix an alignment source for `Layout/RescueEnsureAlignment` when using inline access modifier. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow exclusion of certain methods for `Metrics/MethodLength`. ([a contributor][])

## 0.59.1 (2018-09-15)

### Bug fixes

* [[ref]]([ref]): Fix undefined method 'method_name' for `Rails/FindEach`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Naming/FileName` when investigating gemspecs. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Naming/FileName` when investigating dotfiles. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyCaseCondition` auto-correction removes comment between `case` and first `when`. ([a contributor][])
* [[ref]]([ref]): Fix undefined method error for `Style/RedundantBegin` when calling `super` with a block. ([a contributor][])
* [[ref]]([ref]): Fix an error `Layout/EmptyLineAfterGuardClause` when guard clause is after heredoc including string interpolation. ([a contributor][])
* [[ref]]([ref]): Fix false negative in `Style/MultilineMethodSignature`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Layout/EmptyLineAfterGuardClause` cop when `if` condition is after heredoc. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Lint/UnreachableCode` detect `exit`, `exit!` and `abort`. ([a contributor][])
* [[ref]]([ref]): Exclude `#===` from `Naming/BinaryOperatorParameterName`. ([a contributor][])
* Add `+` to allowed file names of `Naming/FileName`. ([a contributor][])
* [[ref]]([ref]): Extract `PercentLiteralCorrector` class from `PercentLiteral` mixin. ([a contributor][])

## 0.59.0 (2018-09-09)

### New features

* [[ref]]([ref]): Add new `Bundler/GemComment` cop. ([a contributor][])
* [[ref]]([ref]): Add `IgnoredMethods` option to `Style/NumericPredicate` cop. ([a contributor][])
* [[ref]]([ref]): Add `--display-only-fail-level-offenses` to only output offenses at or above the fail level. ([a contributor][])
* Add auto-correct to `Style/For`. ([a contributor][])
* [[ref]]([ref]): Add `AllowImplicitReturn` option to `Rails/SaveBang` cop. ([a contributor][])
* [[ref]]([ref]): Add `comparison` style to `Style/NilComparison`. ([a contributor][])
* Add new `Style/MultilineMethodSignature` cop. ([a contributor][])
* [[ref]]([ref]): Add `Performance/ChainArrayAllocation` cop. ([a contributor][])
* [[ref]]([ref]): Add remote url in remote url download error message. ([a contributor][])
* [[ref]]([ref]): Make `Layout/EmptyLinesAroundClassBody` aware of specifying a superclass that breaks the line. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix indentation of multiline postfix conditionals. ([a contributor][])
* [[ref]]([ref]): Fix `Style/DateTime` not detecting `#to_datetime`. It can be configured to allow this. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Naming/FileName` when `Include` of `AllCops` is the default setting. ([a contributor][])
* [[ref]]([ref]): Fix false positive for unary operations in `Layout/MultilineOperationIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/ClosingParenthesisIndentation` when method arguments are empty with newlines. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Layout/AccessModifierIndentation` when using access modifiers with arguments within nested classes. ([a contributor][])
* [[ref]]([ref]): Fix `Style/IfUnlessModifier` cop for disabled `Layout/Tab` cop when there is no `IndentationWidth` config. ([a contributor][])
* [[ref]]([ref]): Fix `AllowURI` option of `Metrics/LineLength` cop for files with tabs indentation. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto-correct for `Style/UnneededCondition` when using operator method higher precedence than `||`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for assigning a block local variable in `Lint/ShadowedArgument`. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/MultilineHashBraceLayout` and `Layout/MultilineArrayBraceLayout` auto-correct syntax error when there is a comment on the last element. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BracesAroundHashParameters` auto-correct syntax error when there is a trailing comma. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantBegin` aware of stabby lambdas. ([a contributor][])
* [[ref]]([ref]): Ignore assignment methods in `Naming/PredicateName`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto-correct for `Style/EmptyCaseCondition` when using `return` in `when` clause and assigning the return value of `case`. ([a contributor][])
* [[ref]]([ref]): Ignore keyword arguments in `Rails/Delegate`. ([a contributor][])
* [[ref]]([ref]): Fix an auto-correct error for `Style/WordArray` when setting `EnforcedStyle: brackets` and using string interpolation in `%W` literal. ([a contributor][])
* [[ref]]([ref]): Fix infinite loop when auto-correcting `Lint/RescueEnsureAlignment` when `end` is misaligned. The alignment and message are now based on the beginning position rather than the `end` position. ([a contributor][])
* [[ref]]([ref]): Don't recommend `Date` usage in `Style/DateTime`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add scope methods to `Rails/FindEach` cop. Makes the cop also check for the following scopes: `eager_load`, `includes`, `joins`, `left_joins`, `left_outer_joins`, `preload`, `references`, and `unscoped`. ([a contributor][])
* [[ref]]([ref]): Allow `db` to allowed names of `Naming/UncommunicativeMethodParamName` cop in default config. ([a contributor][])
* Update the highlighting of `Lint/DuplicateMethods` to include the method name. ([a contributor][])
* [[ref]]([ref]): Return 0 when running `rubocop --auto-gen-conf` if the todo file is successfully created even if there are offenses. ([a contributor][])
* [[ref]]([ref]): Turn off auto-correct for `Rails/RelativeDateConstant` by default. ([a contributor][])
* [[ref]]([ref]): Change the path pattern (`*`) to match the hidden file. ([a contributor][])
* `Style/For` now highlights the entire statement rather than just the keyword. ([a contributor][])
* Disable `Performance/CaseWhenSplat` and its auto-correction by default. ([a contributor][])
* [[ref]]([ref]): Enable `Layout/EmptyLineAfterGuardClause` cop by default. ([a contributor][])
* [[ref]]([ref]): `Style/DateTime` has been moved to disabled by default. ([a contributor][])

## 0.58.2 (2018-07-23)

### New features

* [[ref]]([ref]): Support `{a,b}` file name globs in `Exclude` and `Include` config. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix a false positive for `Layout/IndentationWidth` when multiple modifiers are used in a block and a method call is made at end of the block. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/MemoizedInstanceVariableName` cop to allow methods to have leading underscores. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/ClassStructure` when there is a comment in the macro method to be auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/OrderedMagicComments` when using `{ encoding: Encoding::SJIS }` hash object after `frozen_string_literal` magic comment. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `ip` to allowed names of `Naming/UncommunicativeMethodParamName` cop in default config. ([a contributor][])

## 0.58.1 (2018-07-10)

### Bug fixes

* [[ref]]([ref]): Fix auto-correct `Style/MethodCallWithArgsParentheses` when arguments are method calls. ([a contributor][])
* Fix `Style/RedundantParentheses` with hash literal as first argument to `super`. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Gemspec/OrderedDependencies` when using method call to gem names in gemspec. ([a contributor][])
* [[ref]]([ref]): Make `Rails/BulkChangeTable` aware of variable table name. ([a contributor][])
* [[ref]]([ref]): Fix an error for `Layout/MultilineAssignmentLayout` cop when using multi-line block defines on separate lines. ([a contributor][])
* [[ref]]([ref]): Don't use the broken parser 2.5.1.1 version. ([a contributor][])

## 0.58.0 (2018-07-07)

### New features

* [[ref]]([ref]): Add new `Style/IpAddresses` cop. ([a contributor][])
* [[ref]]([ref]): Add configuration options to `Naming/MemoizedInstanceVariableName` cop to allow leading underscores. ([a contributor][])
* [[ref]]([ref]): Add `EnforcedStyleForLeadingUnderscores` to `Naming/MemoizedInstanceVariableName` cop to allow leading underscores. ([a contributor][])
* `Performance/Sample` will now register an offense when using `shuffle` followed by `at` or `slice`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Suppress errors when using ERB template in Rails/BulkChangeTable. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Layout/IndentationWidth` when multiple modifiers and def are on the same line. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Layout/ClosingHeredocIndentation` when heredoc content is outdented compared to the closing. ([a contributor][])
* Fix auto-correct support check for custom cops on --auto-gen-config. ([a contributor][])
* Fix exception that occurs when auto-correcting a modifier if statement in `Style/UnneededCondition`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/UnneededCondition` when using if_branch in `else` branch. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Lint/ShadowedArgument` when reassigning to splat variable. ([a contributor][])
* [[ref]]([ref]): Fix error on auto-correction when `Layout/LeadingBlankLines` is the first cop to act. ([a contributor][])
* [[ref]]([ref]): Make `Rails/BulkChangeTable` aware of string table name. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Style/MultipleComparison` when multiple comparison is not part of a conditional. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/RedundantWithObject` error on missing parameter to `each_with_object`. ([a contributor][])
* [[ref]]([ref]): Support string timestamps in `Rails/CreateTableWithTimestamps` cop. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/SymbolProc` when using  block with adding a comma after the sole argument. ([a contributor][])
* [[ref]]([ref]): Support `<<` as a kind of assignment operator in `Layout/EndAlignment`. ([a contributor][])
* [[ref]]([ref]): Prevent auto-correct error for `Performance/InefficientHashSearch` when a method by itself and `include?` method are method chaining. ([a contributor][])

### Changes

* [[ref]]([ref]): Remove `rake repl` task. ([a contributor][])
* [[ref]]([ref]): Drop support for MRI 2.1. ([a contributor][])
* [[ref]]([ref]): `Lint/UselessAccessModifier` now warns when `private_class_method` is used without arguments. ([a contributor][])
* [[ref]]([ref]): Exclude `refine` by default from `Metrics/BlockLength` cop. ([a contributor][])
* [[ref]]([ref]): Use `IndentationWidth` of `Layout/Tab` for other cops. ([a contributor][])

## 0.57.2 (2018-06-12)

### Bug fixes

* [[ref]]([ref]): Prevent `Layout/ClosingHeredocIndentation` from raising an error on `<<` heredocs. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/ClosingHeredocIndentation` from raising an error on heredocs containing only a newline. ([a contributor][])
* Prevent a crash in `Layout/IndentationConsistency` cop triggered by an empty expression string interpolation. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/MethodCallWithArgsParentheses` from raising an error in certain cases. ([a contributor][])

## 0.57.1 (2018-06-07)

### Bug fixes

* [[ref]]([ref]): Allow Performance/ReverseEach to apply to any receiver. ([a contributor][])
* [[ref]]([ref]): Fix erroneous warning for `inherit_mode` directive. ([a contributor][])
* [[ref]]([ref]): Fix false negative in `Layout/IndentationWidth` when an access modifier section has an invalid indentation body. ([a contributor][])
* [[ref]]([ref]): Even when a module has no public methods, `Layout/IndentationConsistency` should still register an offense for private methods. ([a contributor][])
* [[ref]]([ref]): Handle empty method body in `Rails/BulkChangeTable`. ([a contributor][])
* [[ref]]([ref]): Make `Style/UnneededCondition` cop accepts a case of condition and `if_branch` are same when using `elsif` branch. ([a contributor][])

## 0.57.0 (2018-06-06)

### New features

* [[ref]]([ref]): Add new `Rails/BulkChangeTable` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/AccessModifierDeclarations` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/UnneededCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/ClosingHeredocIndentation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `slashes` style to `Rails/FilePath` since Ruby accepts forward slashes even on Windows. ([a contributor][])
* New cop `Layout/LeadingBlankLines` checks for empty lines at the beginning of a file. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/SymbolArray` and `Style/WordArray` not working on arrays of size 1. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/AssertNot` to allow it to have failure message. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for `headers` or `env` keyword arguments in `Rails/HttpPositionalArguments`. ([a contributor][])
* Fix the indentation of auto-corrected closing squiggly heredocs. ([a contributor][])
* [[ref]]([ref]): Fix `Style/BracesAroundHashParameters` auto-correct going past the end of the file when the closing curly brace is on the last line of a file. ([a contributor-][])
* Fix a bug where `Style/FrozenStringLiteralComment` would be added to the second line if the first line is empty. ([a contributor][])
* [[ref]]([ref]): Make `Layout/SpaceInsideReferenceBrackets` aware of `no_space` when using nested reference brackets. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/MixinGrouping` when method named `include` accepts block. ([a contributor][])

### Changes

* [[ref]]([ref]): Add new `--fix-layout/-x` command line alias. ([a contributor][])
* [[ref]]([ref]): Remove `Lint/SplatKeywordArguments` cop. ([a contributor][])
* [[ref]]([ref]): Add `httpdate` to accepted `Rails/TimeZone` methods. ([a contributor][])
* [[ref]]([ref]): Add `xmlschema` to accepted `Rails/TimeZone` methods. ([a contributor][])
* [[ref]]([ref]): Move REPL command from `rake repl` task to `bin/console` command. ([a contributor][])
* [[ref]]([ref]): Let `inherit_mode` work for default configuration too. ([a contributor][])
* [[ref]]([ref]): Stop including string extensions from `unicode/display_width`. ([a contributor][])

## 0.56.0 (2018-05-14)

### New features

* [[ref]]([ref]): Add new `Performance/InefficientHashSearch` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/RefuteMethods` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/AssertNot` cop. ([a contributor][])
* [[ref]]([ref]): Allow more robust `Layout/ClosingParenthesisIndentation` detection including method chaining. ([a contributor][])
* [[ref]]([ref]): Add `consistent_relative_to_receiver` style option to `Layout/FirstParameterIndentation`. ([a contributor][])
* [[ref]]([ref]): Support `AR::Migration#up_only` for `Rails/ReversibleMigration` cop. ([a contributor][])
* [[ref]]([ref]): Don't show a stacktrace for invalid command-line params. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ErbNewArguments` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/SplatKeywordArguments` cop. ([a contributor][])
* [[ref]]([ref]): Remove hard-coded file patterns and use only `Include`, `Exclude` and the new `RubyInterpreters` parameters for file selection. ([a contributor][])

### Bug fixes

* Fix bug in `Style/EmptyMethod` which concatenated the method name and first argument if no method def parentheses are used. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/SaveBang` when using negated if. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/SafeNavigationChain` not detecting chained operators after block. ([a contributor][])
* Fix bug where `Lint/SafeNavigationConsistency` registers multiple offenses for the same method call. ([a contributor][])
* [[ref]]([ref]): Fix `Style/CommentAnnotation` reporting only the first of multiple consecutive offending lines. ([a contributor][])
* [[ref]]([ref]): Fix exception in `Lint/SafeNavigationConsistency` when there is code around the condition. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Rails/HasManyOrHasOneDependent` when using nested `with_options`. ([a contributor][])
* [[ref]]([ref]): `--stdin` always treats input as Ruby source irregardless of filename. ([a contributor][])
* Fix auto-correction for `Style/MethodCallWithArgsParentheses` adding extra parentheses if the method argument was already parenthesized. ([a contributor][])
* [[ref]]([ref]): Fix an issue where files with unknown extensions, listed in `AllCops/Include` were not inspected when passing the file name as an option. ([a contributor][])
* [[ref]]([ref]): Fix exception `Lint/PercentStringArray` and `Lint/PercentSymbolArray` when the inspected file is binary encoded. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for methods that `nil` responds to in `Lint/SafeNavigationConsistency`. ([a contributor][])
* [[ref]]([ref]): Fix an incorrect auto-correct for `Lint/LiteralInInterpolation` if contains numbers. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/CreateTableWithTimestamps` when using hash options. ([a contributor][])
* [[ref]]([ref]): Fix exception in `Lint/UnneededCopEnableDirective` for instruction '# rubocop:enable **all**'. ([a contributor][])
* Fix auto-correction of `Rails/HttpPositionalArguments` to use `session` instead of `header`. ([a contributor][])

### Changes

* Split `Style/MethodMissing` into two cops, `Style/MethodMissingSuper` and `Style/MissingRespondToMissing`. ([a contributor][])
* [[ref]]([ref]): Add `AllowInMultilineConditions` option to `Style/ParenthesesAroundCondition` cop. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceInsideReferenceBrackets` when assigning a reference bracket to a reference bracket. ([a contributor][])
* [[ref]]([ref]): Allow caching together with `--auto-correct`. ([a contributor][])
* Add `try!` to the list of whitelisted methods for `Lint/SafeNavigationChain` and `Style/SafeNavigation`. ([a contributor][])
* [[ref]]([ref]): Move `Style/EmptyLineAfterGuardClause` cop to `Layout` department. ([a contributor][])

## 0.55.0 (2018-04-16)

### New features

* [[ref]]([ref]): Add new `Performance/UnneededSort` cop. ([a contributor][])
* Add new `Lint/SafeNavigationConsistency` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Performance/RegexpMatch` cop not correcting negated match operator. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `:class_name` option in Rails/InverseOf cop. ([a contributor][])
* [[ref]]([ref]): Fix a regression for `Style/SymbolArray` and `Style/WordArray` for multiline Arrays. ([a contributor][])
* [[ref]]([ref]): Stop `Rails/InverseOf` cop allowing `inverse_of: nil` to opt-out. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/ShadowedArgument` false positive with shorthand assignments. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/HeredocDelimiterNaming` blacklist patterns. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `Performance/RegexpMatch` to produce code that safe guards against the receiver being `nil`. ([a contributor][])
* [[ref]]([ref]): Make `Rails/HttpStatus` ignoring hash order to fix false negative. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/EmptyLineAfterGuardClause` when guard clause is after heredoc. ([a contributor][])
* [[ref]]([ref]): Fix incorrect offense location for `Style/EmptyLineAfterGuardClause` when guard clause is after heredoc argument. ([a contributor][])
* [[ref]]([ref]): Fix `Style/UnpackFirst` false positive of `unpack('h*').take(1)`. ([a contributor][])
* [[ref]]([ref]): Update `Style/FrozenStringLiteralComment` auto-correction to insert a new line between the comment and the code. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/Void` not detecting void context in blocks with single expression. ([a contributor][])

### Changes

* [[ref]]([ref]): Add `String#delete_{prefix,suffix}` to Lint/Void cop. ([a contributor][])
* [[ref]]([ref]): Add `by`, `on`, `in` and `at` to allowed names of `Naming/UncommunicativeMethodParamName` cop in default config. ([a contributor][])
* [[ref]]([ref]): Add spaces as an `EnforcedStyle` option to `Layout/SpaceInsideParens`, allowing you to enforce spaces inside of parentheses. ([a contributor][])
* [[ref]]([ref]): Allow specifying module name in `Metrics/BlockLength`'s `ExcludedMethods` configuration option. ([a contributor][])
* [[ref]]([ref]): Add `IgnoredMethods` option to `Style/MethodCallWithoutArgsParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Add option to allow trailing whitespaces inside heredoc strings. ([a contributor][])
* [[ref]]([ref]): Make `Style/OptionHash` aware of implicit parameter passing to super. ([a contributor][])
* [[ref]]([ref]): When using --auto-gen-config, do not output offenses unless the --output-offenses flag is also passed. ([a contributor][])

## 0.54.0 (2018-03-21)

### New features

* [[ref]]([ref]): Add new `Rails/HttpStatus` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/UnpackFirst` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Teach `Performance/StartWith` and `EndWith` cops to look for `Regexp#match?`. ([a contributor][])
* [[ref]]([ref]): Fix message for `Naming/UncommunicativeXParamName` cops. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/ElseAlignment` for `rescue/else/ensure` inside `do/end` blocks. ([a contributor][])
* [[ref]]([ref]): Fix `Style/Documentation` `:nodoc:` for compact-style nested modules/classes. ([a contributor][])
* [[ref]]([ref]): Suggest valid memoized instance variable for predicate method. ([a contributor][])
* [[ref]]([ref]): Suggest valid memoized instance variable for bang method. ([a contributor][])
* [[ref]]([ref]): Fix `Bundler/OrderedGems` when a group includes duplicate gems. ([a contributor][])
* [[ref]]([ref]): Fix broken `--fail-fast`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/FormatStringToken` when using placeholder arguments in `format` method. ([a contributor][])
* [[ref]]([ref]): Fix NoMethodError when specified config file that does not exist. ([a contributor][])
* [[ref]]([ref]): Fix encoding method of RuboCop::MagicComment::SimpleComment. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Style/InverseMethods` when comparing constants with `<`, `>`, `<=`, or `>=`. If the code is being used to determine class hierarchy, the correction might not be accurate. ([a contributor][])
* [[ref]]([ref]): Disable `Style/TrivialAccessors` auto-correction for `def` with `private`. ([a contributor][])
* Fix bug where `Style/SafeNavigation` does not auto-correct all chained methods resulting in a `Lint/SafeNavigationChain` offense. ([a contributor][])
* [[ref]]([ref]): Allow empty kwrest args in `UncommunicativeName` cops. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `Layout/EmptyComment` when the empty comment appears on the same line as code. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/EmptyLineAfterGuardClause` when guard clause is before `rescue` or `ensure`. ([a contributor][])
* [[ref]]([ref]): Match Rails versions with multiple digits when reading the TargetRailsVersion from the bundler lock files. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/EmptyLineAfterGuardClause` when guard clause is before `else`. ([a contributor][])
* Fix false positive in `Naming/ConstantName` when using conditional assignment. ([a contributor][])

### Changes

* [[ref]]([ref]): Change `Naming/UncommunicativeMethodParamName` add `to` to allowed names in default config. ([a contributor][])
* [[ref]]([ref]): Warn about user configuration overriding other user configuration only with `--debug`. ([a contributor][])
* [[ref]]([ref]): Fix error for `Layout/SpaceInsideArrayLiteralBrackets` when contains an array literal as an argument after a heredoc is started. ([a contributor][])
* [[ref]]([ref]): Use `gems.locked` or `Gemfile.lock` to determine the best `TargetRubyVersion` when it is not specified in the config. ([a contributor][])
* [[ref]]([ref]): Allow exceptions to `Style/InlineComment` for inline comments which enable or disable rubocop cops. ([a contributor][])
* Add progress bar to offenses formatter. ([a contributor][])
* [[ref]]([ref]): Correct `IndentHeredoc` message for Ruby 2.3 when using `<<~` operator with invalid indentation. ([a contributor][])

## 0.53.0 (2018-03-05)

### New features

* [[ref]]([ref]): Add new `Naming/UncommunicativeBlockParamName` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Naming/UncommunicativeMethodParamName` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UnneededCopEnableDirective` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/BigDecimalNew` cop. ([a contributor][])
* Add new `Style/TrailingBodyOnClass` cop. ([a contributor][])
* Add new `Style/TrailingBodyOnModule` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/TrailingCommaInArrayLiteral` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/TrailingCommaInHashLiteral` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Security/Open` cop. ([a contributor][])
* Add `EnforcedStyleForEmptyBrackets` configuration to `Layout/SpaceInsideReferenceBrackets`. ([a contributor][])
* [[ref]]([ref]): Add auto-correction to `Style/ModuleFunction`. ([a contributor][])
* [[ref]]([ref]):  `--no-auto-gen-timestamp` CLI option suppresses the inclusion of the date and time it was generated in auto-generated config. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/EmptyComment` cop. ([a contributor][])
* [[ref]]([ref]): Add new configuration directive: `inherit_mode` for merging arrays. ([a contributor][])
* [[ref]]([ref]): Include `.axlsx` file by default. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/OrderedMagicComments` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ExpandPathArguments` cop. ([a contributor][])
* [[ref]]([ref]): Add `beginning_only` and `ending_only` style options to `Layout/EmptyLinesAroundClassBody` cop. ([a contributor][])
* [[ref]]([ref]): Include `.arb` file by default. ([a contributor][])
* [[ref]]([ref]): Use `gems.locked` or `Gemfile.lock` to determine the best `TargetRailsVersion` when it is not specified in the config. ([a contributor][])
* Add new `Naming/MemoizedInstanceVariableName` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyLineAfterGuardClause` cop. ([a contributor][])
* Add new `Rails/ActiveRecordAliases` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Lint/IndentationWidth` when `Lint/EndAlignment` is configured with `start_of_line`. ([a contributor][])
* [[ref]]([ref]): Fix erroneous downcase in `Performance/Casecmp` auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix offense detection in `Style/TrailingMethodEndStatement`. ([a contributor][])
* [[ref]]([ref]): Fix semicolon removal for `Style/TrailingBodyOnMethodDefinition` auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix `Metric/LineLength` false offenses for URLs in double quotes. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EmptyLinesAroundArguments` false positives for inline access modifiers. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/EmptyLinesAroundArguments` false positives for multiline heredoc arguments. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/Presence` false detection of receiver for locally defined `blank?` & `present?` methods. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Lint/NestedPercentLiteral` when percent characters are nested. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/InterpolationCheck` false positives on escaped interpolations. ([a contributor][])
* [[ref]]([ref]): Fix multiline indent for `Style/SymbolArray` and `Style/WordArray` auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/Delegate`'s false positive with a method call with arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/SafeNavigation` when safe guarding more comparison methods. ([a contributor][])
* [[ref]]([ref]): Auto-correcting `Style/SafeNavigation` will add safe navigation to all methods in a method chain. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Style/SafeNavigation` if there is an unsafe method used in a method chain. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantReturn` to trigger when begin-end, rescue, and ensure blocks present. ([a contributor][])
* [[ref]]([ref]): Make `Rails/InverseOf` accept `inverse_of: nil` to opt-out. ([a contributor][])
* [[ref]]([ref]): Improve `Rails/LexicallyScopedActionFilter`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Rails/FilePath` when using `Rails.root.join` in string interpolation of argument. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Rails/Presence` when using with `elsif`. ([a contributor][])
* [[ref]]([ref]): Fix exception when executing from a different drive on Windows. ([a contributor][])
* [[ref]]([ref]): Detect tabs other than indentation by `Layout/Tab`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive of `Style/FormatStringToken` with unrelated `format` call. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/CreateTableWithTimestamps` false positive when using `to_proc` syntax. ([a contributor][])
* [[ref]]([ref]): Improve `Lint/Void` to detect `Kernel#tap` as method that ignores the block's value. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantException` auto-correction does not keep parenthesization. ([a contributor][])
* [[ref]]([ref]): Return the instance based on the new type when calls `RuboCop::AST::Node#updated`. ([a contributor][])
* [[ref]]([ref]): Avoid behavior-changing corrections in `Style/SafeNavigation`. ([a contributor][])
* [[ref]]([ref]): Fix compilation error and ruby code generation when passing args to funcall and predicates. ([a contributor][])
* [[ref]]([ref]): Use binary file contents for cache key so changing EOL characters invalidates the cache. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Performance::RegexpMatch` when using `MatchData` before guard clause. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyElse` auto-correct for nested if and case statements. ([a contributor][])
* [[ref]]([ref]): Fix `end` alignment for variable assignment with line break after `=` in `Layout/EndAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/ColonMethodCall` when using Java package namespace. ([a contributor][])
* [[ref]]([ref]): Fix falsey offense for `Style/RedundantSelf` with pseudo variables. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `Layout/BlockEndNewline` when there is top level code outside of a class. ([a contributor][])
* [[ref]]([ref]): Fix the suggestion being used by `Lint/NumberConversion` to use base 10 with Integer. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EachWithObject` auto-correction leaves an empty line. ([a contributor][])
* Fix `Layout/EmptyLinesAroundAccessModifier` false-negative when next string after access modifier started with end. ([a contributor][])

### Changes

* [[ref]]([ref]): Remove `Performance/HashEachMethods` cop as it no longer provides a performance benefit. ([a contributor][])
* [[ref]]([ref]): Remove `Style/TrailingCommaInLiteral` in favor of two new cops. ([a contributor][])
* Rename `Lint/UnneededDisable` to `Lint/UnneededCopDisableDirective`. ([a contributor][])
* [[ref]]([ref]): Add `*.gemfile` to Bundler cop target. ([a contributor][])
* [[ref]]([ref]): Warn when user configuration overrides other user configuration. ([a contributor][])
* [[ref]]([ref]): Make `Style/StringHashKeys` to accepts environment variables. ([a contributor][])
* [[ref]]([ref]): Always exit 2 when specified configuration file does not exist. ([a contributor][])
* [[ref]]([ref]): Remove undefined `ActiveSupport::TimeZone#strftime` method from defined dangerous methods of `Rails/TimeZone` cop. ([a contributor][])
* [[ref]]([ref]): Move `Lint/EndAlignment`, `Lint/DefEndAlignment`, `Lint/BlockAlignment`, and `Lint/ConditionPosition` to the `Layout` namespace. ([a contributor][])
* [[ref]]([ref]): Change file path output by `Formatter::JSONFormatter` from relative path to smart path. ([a contributor][])
* `Style/SafeNavigation` will now register an offense for methods that `nil` responds to. ([a contributor][])
* [[ref]]([ref]): Exclude `.git/` by default. ([a contributor][])
* Tell Read the Docs to build downloadable docs. ([a contributor][])
* Change `Style/SafeNavigation` to no longer register an offense for method chains exceeding 2 methods. ([a contributor][])
* Remove auto-correction from `Lint/SafeNavigationChain`. ([a contributor][])
* Change the highlighting of `Lint/SafeNavigationChain` to highlight the entire method chain beyond the safe navigation portion. ([a contributor][])

## 0.52.1 (2017-12-27)

### Bug fixes

* [[ref]]([ref]): Fix an error for `Layout/AlignHash` when using a hash including only a keyword splat. ([a contributor][])
* [[ref]]([ref]): Make `Style/FormatStringToken` to allow regexp token. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Layout/EmptyLinesAroundArguments` operating on blocks. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Rails/HasManyOrHasOneDependent` when using `class_name` option. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EvalWithLocation` reporting bad line offset. ([a contributor][])
* [[ref]]([ref]): Handle overridden `Metrics/LineLength:Max` for `--auto-gen-config`. ([a contributor][])
* [[ref]]([ref]): Suppress false positives for `Rails/RedundantReceiverInWithOptions` when including another receiver in `with_options`. ([a contributor][])
* [[ref]]([ref]): Fix false positives in `Style/CommentedKeyword`. ([a contributor][])
* [[ref]]([ref]): Fix error when #present? or #blank? is used in if or unless modifier. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MixinUsage` when using inside class or module. ([a contributor][])
* [[ref]]([ref]): Fix `Layout/SpaceInsideReferenceBrackets` and `Layout/SpaceInsideArrayLiteralBrackets` configuration conflicts. ([a contributor][])
* [[ref]]([ref]): Fix `Style/AutoResourceCleanup` shouldn't flag `File.open(...).close`. ([a contributor][])
* [[ref]]([ref]): Fix deprecation check to use `loaded_path` in warning. ([a contributor][])
* [[ref]]([ref]): Fix a regression for `Rails/HasManyOrHasOneDependent` when using a option of `has_many` or `has_one` association. ([a contributor][])
* [[ref]]([ref]): False offences in :unannotated Style/FormatStringToken. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto-correction for `Rails/Presence` when the else block is multiline. ([a contributor][])
* [[ref]]([ref]): Improve inspection for `Rails/InverseOf` when including `through` or `polymorphic` options. ([a contributor][])
* [[ref]]([ref]): Fix issue where `--auto-gen-config` might fail on invalid YAML. ([a contributor][])
* [[ref]]([ref]): Fix `Style/HashSyntax` from stripping quotes off of symbols during auto-correction for ruby22+. ([a contributor][])
* [[ref]]([ref]): Fix a false positive of `Layout/RescueEnsureAlignment` in Ruby 2.5. ([a contributor][])
* [[ref]]([ref]): Fix false positives for `Rails/InverseOf` when using `with_options`. ([a contributor][])
* [[ref]]([ref]): Fix multiline indent for `Style/BracesAroundHashParameters` auto-correct. ([a contributor][])
* [[ref]]([ref]): Look for `.ruby-version` in parent directories. ([a contributor][])

### Changes

* [[ref]]([ref]): Display correction candidate if an incorrect cop name is given. ([a contributor][])
* [[ref]]([ref]): Remove `Style/ExtendSelf` cop. ([a contributor][])
* [[ref]]([ref]): Change `Layout/SpaceBeforeBlockBraces`'s `EnforcedStyleForEmptyBraces` from `no_space` to `space`. ([a contributor][])
* [[ref]]([ref]): Create `Corrector` classes and move all `autocorrect` methods out of mixin Modules. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/NumberConversion` cop. ([a contributor][])

## 0.52.0 (2017-12-12)

### New features

* [[ref]]([ref]): Allow to specify `TargetRubyVersion` 2.5. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/ClassStructure` cop that checks whether definitions in a class are in the configured order. This cop is disabled by default. ([a contributor][])
* New cop `Rails/InverseOf` checks for association arguments that require setting the `inverse_of` option manually. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/SpaceInsideReferenceBrackets` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Layout/SpaceInsideArrayLiteralBrackets` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/TrailingBodyOnMethodDefinition` cop. ([a contributor][])
* Add new `Style/TrailingMethodEndStatement` cop. ([a contributor][])
* [[ref]]([ref]): Add Layout/EmptyLinesAroundArguments cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/StringHashKeys` cop. ([a contributor][])
* [[ref]]([ref]): Add a quiet formatter. ([a contributor][])
* Add new `Style/RandomWithOffset` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ShadowedArgument` cop and remove argument shadowing detection from `Lint/UnusedBlockArgument` and `Lint/UnusedMethodArgument`. ([a contributor][])
* [[ref]]([ref]): Add a new `Lint/MissingCopEnableDirective` cop. ([a contributor][])
* Add new `Rails/EnvironmentComparison` cop. ([a contributor][])
* Add `AllowedChars` option to `Style/AsciiComments` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyBlockParameter` and `Style/EmptyLambdaParameter` cops. ([a contributor][])
* [[ref]]([ref]): Add new `Gemspec/RequiredRubyVersion` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Gemspec/RedundantAssignment` cop. ([a contributor][])
* Add `unannotated` option to `Style/FormatStringToken` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/CreateTableWithTimestamps` cop. ([a contributor][])
* Add new `Style/ColonMethodDefinition` cop. ([a contributor][])
* Add new `Style/ExtendSelf` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/RedundantReceiverInWithOptions` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/LexicallyScopedActionFilter` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EvalWithLocation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/Presence` cop. ([a contributor][])
* Allow auto-correction of ClassAndModuleChildren. ([a contributor][], [a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix incorrect detection and auto-correction of multiple extend/include/prepend. ([a contributor][])
* [[ref]]([ref]): Fix incorrect empty line detection for block arguments in `Layout/EmptyLinesAroundArguments`. ([a contributor][])
* [[ref]]([ref]): Fix incorrect indent level detection when first line of heredoc is blank. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/ConstantName` with constant names using non-ASCII capital letters with accents. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/BlockEndNewline` cop from introducing trailing whitespaces. ([a contributor][])
* [[ref]]([ref]): Concise error when config. file not found. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Performance/HashEachMethods` when unused argument(s) exists in other blocks. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction for `Performance/HashEachMethods`. ([a contributor][])
* [[ref]]([ref]): Fix Style/DateTime wrongly triggered on classes `...::DateTime`. ([a contributor][])
* [[ref]]([ref]): Fix behavior of `Lint/UnneededDisable`, which was returning offenses even after being disabled in a comment. ([a contributor][])
* [[ref]]([ref]): Add undeclared configuration option `EnforcedStyleForEmptyBraces` for `Layout/SpaceBeforeBlockBraces` cop. ([a contributor][])
* [[ref]]([ref]): Skip permission check when using stdin option. ([a contributor][])
* [[ref]]([ref]): Make `Rails/HasManyOrHasOneDependent` aware of multiple associations in `with_options`. ([a contributor][])
* [[ref]]([ref]): Fix an error in `Layout/MultilineOperationIndentation` when an operation spans multiple lines and contains a ternary expression. ([a contributor][])
* [[ref]]([ref]): Fix false offense detected by `Style/MixinUsage` cop. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyElse` auto-correction removes comments from branches. ([a contributor][])
* [[ref]]([ref]): Fix error with Layout/MultilineMethodCallIndentation cop and lambda.(...). ([a contributor][])
* [[ref]]([ref]): Prevent `Style/UnneededPercentQ` from breaking on strings that are concatenated with backslash. ([a contributor][])
* [[ref]]([ref]): Fix `Style/PercentLiteralDelimiters` incorrectly automatically modifies escaped percent literal delimiter. ([a contributor][])
* [[ref]]([ref]): Fix `Naming/ConstantName` false offense on assigning to a nonoffensive assignment. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct for `Style/HashSyntax` cop when hash is used as unspaced argument. ([a contributor][])
* [[ref]]([ref]): Improve accuracy of `Style/BracesAroundHashParameters` auto-correction. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `Style/MixinUsage` when `include` call is a method argument. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `Lint/UnneededSplatExpansion`, when `Array.new` resides in an array literal. ([a contributor][])
* [[ref]]([ref]): Prevent generating wrong code by Style/ColonMethodCall and Style/RedundantSelf. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/SafeNavigation` when safe guarding arithmetic operation or assignment. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/MinMax` from breaking on implicit receivers. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/SafeNavigation` when safe guarding comparisons. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct for `Style/RedundantParentheses` cop when unspaced ternary is present. ([a contributor][])
* [[ref]]([ref]): Fix a false negative for `Naming/ConstantName` cop when using frozen object assignment. ([a contributor][])
* Fix a false positive in `Style/SafeNavigation` when the right hand side is negated. ([a contributor][])
* [[ref]]([ref]): Fix `Bundler/OrderedGems` when gems are references from variables (ignores them in the sorting). ([a contributor][])

### Changes

* [[ref]]([ref]): Exclude lambdas and procs from `Metrics/ParameterLists`. ([a contributor][])
* [[ref]]([ref]):  Improve speed of RuboCop::PathUtil#smart_path. ([a contributor][])
* [[ref]]([ref]): Improve offense message of `Style/StderrPuts`. ([a contributor][])
* [[ref]]([ref]): Fix false offense for Style/CommentedKeyword. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RedundantWithIndex` cop aware of offset argument. ([a contributor][])
* [[ref]]([ref]): Handle dependencies to `Metrics/LineLength: Max` when generating `.rubocop_todo.yml`. ([a contributor][])
* [[ref]]([ref]): Make cop generator compliant with the repo's rubocop config. ([a contributor][])
* [[ref]]([ref]): Remove `SupportedStyles` from "Configuration parameters" in `.rubocop_todo.yml`. ([a contributor][])
* `Lint/RescueWithoutErrorClass` has been replaced by `Style/RescueStandardError`. ([a contributor][])
* [[ref]]([ref]): Remove `Layout/SpaceInsideBrackets` in favor of two new configurable cops. ([a contributor][])
* [[ref]]([ref]): Make offense locations of metrics cops to contain whole a method. ([a contributor][])
* [[ref]]([ref]): Add last_line and last_column into outputs of the JSON formatter. ([a contributor][])
* [[ref]]([ref]): Make metrics cops aware of `define_method`. ([a contributor][])
* [[ref]]([ref]): Make display cop names to enable by default. ([a contributor][])
* [[ref]]([ref]): Make `Layout/IndentHeredoc` aware of line length. ([a contributor][])
* [[ref]]([ref]): Make `--show-cops` option aware of `--force-default-config`. ([a contributor][])
* [[ref]]([ref]): Add configuration to `Lint/MissingCopEnableDirective` cop. ([a contributor][])
* [[ref]]([ref]): Do not fail if configuration contains `Lint/Syntax` cop with the same settings as the default. ([a contributor][])
* [[ref]]([ref]): Make Style/RedundantBegin aware of do-end block in Ruby 2.5. ([a contributor][])

## 0.51.0 (2017-10-18)

### New features

* [[ref]]([ref]): Add new `Rails/UnknownEnv` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UnneededRequireStatement` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/StderrPuts` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RedundantWithObject` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/CommentedKeyword` cop. ([a contributor][])
* Add `IndentationWidth` configuration for `Layout/Tab` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RegexpAsCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add `MethodDefinitionMacros` option to `Naming/PredicateName` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Gemspec/OrderedDependencies` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MixinUsage` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/DateTime` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/Void` check for nonmutating methods as well. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Make `Rails/Date` Correct false positive on `#to_time` for strings ending in UTC-"Z". ([a contributor][])
* [[ref]]([ref]): Make `Style/SafeNavigation` correctly exclude methods called without dot. ([a contributor][])
* [[ref]]([ref]): Make `Lint/RescueWithoutErrorClass` aware of modifier form `rescue`. ([a contributor][])
* [[ref]]([ref]): Make `Style/SafeNavigation` ignore negated continuations. ([a contributor][])
* [[ref]]([ref]): Prevent `Performance/HashEachMethods` from registering an offense when `#each` follows `#to_a`. ([a contributor][])
* [[ref]]([ref]): False positive on Lint/InterpolationCheck. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/HasManyOrHasOneDependent` cop from registering offense if `:through` option was specified. ([a contributor][])
* [[ref]]([ref]): Fix ReturnInVoidContext cop when `return` is in top scope. ([a contributor][])
* [[ref]]([ref]): Non utf-8 magic encoding comments are now respected. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/Blank` and `Rails/Present` from breaking when there is no explicit receiver. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/Blank` from breaking on send with an argument. ([a contributor][])
* [[ref]]([ref]): Make `Naming/HeredocDelimiterNaming` and `Naming/HeredocDelimiterCase` aware of more delimiter patterns. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UnusedMethodArgument` and `Lint/UnusedBlockArgument` aware of overriding assignments. ([a contributor][])
* [[ref]]([ref]): Prevent `Lint/BooleanSymbol` from truncating symbol's value in the message when offense is located in the new syntax hash. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/HasManyOrHasOneDependent` cop incorrectly flags `with_options` blocks. ([a contributor][])
* [[ref]]([ref]): Make `Rails/OutputSafety` aware of safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Make `Lint/ShadowedException` cop aware of same system error code. ([a contributor][])
* [[ref]]([ref]): Make `Style/TrailingUnderscoreVariable` work for nested assignments. ([a contributor][])
* [[ref]]([ref]): Fix `Style/StringLiterals` cop not registering an offense on single quoted strings containing an escaped single quote when configured to use double quotes. ([a contributor][])
* [[ref]]([ref]): `Lint/UnusedMethodArgument` respects `IgnoreEmptyMethods` setting by ignoring unused method arguments for singleton methods. ([a contributor][])
* [[ref]]([ref]): Document how to write a custom cop. ([a contributor][])

### Changes

* [[ref]]([ref]): The `Lint/InvalidCharacterLiteral` cop has been removed since it was never being actually triggered. ([a contributor][])
* [[ref]]([ref]): Analyzing code that needs to support MRI 1.9 is no longer supported. ([a contributor][])
* [[ref]]([ref]): `Severity` and other common parameters can be configured on department level. ([a contributor][])
* [[ref]]([ref]): Analyzing code that needs to support MRI 2.0 is no longer supported. ([a contributor][])
* [[ref]]([ref]): RuboCop no longer installs on MRI 2.0. ([a contributor][])
* [[ref]]([ref]): Download the inherited config files of a remote file from the same remote. ([a contributor][])
* [[ref]]([ref]): Make `Lint/LiteralInCondition` cop aware of `!` and `not`. ([a contributor][])
* [[ref]]([ref]): Rename `Lint/LiteralInCondition` to `Lint/LiteralAsCondition`. ([a contributor][])

## 0.50.0 (2017-09-14)

### New features

* [[ref]]([ref]): Add `EnforcedStyleForEmptyBraces` parameter to `Layout/SpaceBeforeBlockBraces` cop. ([a contributor][])
* [[ref]]([ref]): New cop `Style/RedundantConditional` checks for conditionals that return true/false. ([a contributor][])
* [[ref]]([ref]): Add new `TapFormatter`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HeredocDelimiters` cop(Note: This cop was renamed to `Naming/HeredocDelimiterNaming`). ([a contributor][])
* [[ref]]([ref]): New cop `Lint/ReturnInVoidContext` checks for the use of a return with a value in a context where it will be ignored. ([a contributor][])
* [[ref]]([ref]): Add auto-correct support to `Lint/ScriptPermission`. ([a contributor][])
* [[ref]]([ref]): Add configuration options to `Style/YodaCondition` to support checking all comparison operators or equality operators only. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/BooleanSymbol` cop. ([a contributor][])
* [[ref]]([ref]): Make `Rails/PluralizationGrammar` use singular methods for `-1` / `-1.0`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/HasManyOrHasOneDependent` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/Dir` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/HeredocDelimiterCase` cop(Note: This cop is renamed to `Naming/HeredocDelimiterCase`). ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RescueWithoutErrorClass` cop. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction for `Style/TrailingUnderscoreVariable`. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/UnfreezeString` cop. ([a contributor][])
* [[ref]]([ref]): Add `Whitelist` configuration option to `Style/NestedParenthesizedCalls` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/OrAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Make `rake new_cop` create parent directories if they do not already exist. ([a contributor][])
* [[ref]]([ref]): Make `Performance/HashEachMethod` inspect send nodes with any receiver. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ReturnNil` cop. ([a contributor][])
* [[ref]]([ref]): Add Metrics/MethodLength cop for `define_method`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UriEscapeUnescape` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/UriDefaultParser` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/UriRegexp` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MinMax` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Bundler/InsecureProtocolSource` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/RedundantWithIndex` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/InterpolationCheck` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/NestedPercentLiteral` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Use cached remote config on network failure. ([a contributor][])
* [[ref]]([ref]): Accept yoda condition which isn't commutative. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantConditional` cop work with elsif. ([a contributor][])
* [[ref]]([ref]): Modify `Style/ConditionalAssignment` auto-correction to work with unbracketed arrays. ([a contributor][])
* [[ref]]([ref]): Don't consider `<=>` a comparison method. ([a contributor][])
* [[ref]]([ref]): Fix typos in Rails/HttpPositionalArguments. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/FormatParameterMismatch` false positive if format string includes `%%5B` (CGI encoded left bracket). ([a contributor][])
* [[ref]]([ref]): Fix `Style/LambdaCall` to auto-correct `obj.call` to `obj.`. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/YodaCondition` from breaking `not LITERAL`. ([a contributor][])
* [[ref]]([ref]): Prevent bad auto-correct in `Style/Alias` for non-literal arguments. ([a contributor][])
* [[ref]]([ref]): Make `Style/AndOr` cop aware of comparison methods. ([a contributor][])
* [[ref]]([ref]): Fix false negative in `Lint/Void` with initialize and setter methods. ([a contributor][])
* [[ref]]([ref]): Register an offense in `Style/ConditionalAssignment` when the assignment line is the longest line, and it does not exceed the max line length. ([a contributor][])
* [[ref]]([ref]): Prevent bad auto-correct in `Style/EmptyElse` for nested `if`. ([a contributor][])
* [[ref]]([ref]): Handle 304 status for remote config files. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UnreachableCode` aware of `if` and `case`. ([a contributor][])
* [[ref]]([ref]): Include permissions in file cache. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Performance/RegexpMatch` for named captures. ([a contributor][])
* [[ref]]([ref]): Fix regexp for checking comment config of `rubocop:disable all` in `Lint/UnneededDisable`. ([a contributor][])
* [[ref]]([ref]): Make `Style/VariableName` aware of optarg, kwarg and other arguments. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/WordArray` and `Style/SymbolArray` from registering offenses where percent arrays don't work. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/EmptyLineBetweenDefs` from removing too many lines. ([a contributor][])
* [[ref]]([ref]): Make `Style/NumericPredicate` ignore numeric comparison of global variables. ([a contributor][])
* [[ref]]([ref]): Skip auto-correct for literals with trailing comment and chained method call in `Layout/Multiline*BraceLayout`. ([a contributor][])
* [[ref]]([ref]): Fix bug where `Style/SafeNavigation` does not register an offense when there are chained method calls. ([a contributor][])
* [[ref]]([ref]): Ignore safe navigation in `Rails/Delegate`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for void unary operators in `Lint/Void` cop. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Performance/RegexpMatch` cop for `=~` is in a class method. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Lint/FormatParameterMismatch` for format with "asterisk" (`*`) width and precision. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DefEndAlignment` aware of multiple modifiers. ([a contributor][])
* [[ref]]([ref]): Handle heredoc that contains empty lines only in `Layout/IndentHeredoc` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/Debugger` aware of `Kernel` and cbase. ([a contributor][])
* [[ref]]([ref]): Modify `Style/InverseMethods` to not register a separate offense for an inverse method nested inside of the block of an inverse method offense. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Rails/SaveBang` when `save/update_attribute` is used with a `case` statement. ([a contributor][])
* [[ref]]([ref]): Fix Style/MultilineMemoization from auto-correcting to invalid ruby. ([a contributor][])
* [[ref]]([ref]): Fix `rake new_cop` problem that doesn't add `require` line. ([a contributor][])
* [[ref]]([ref]): Fix `RaiseArgs` auto-correction issue for `raise` with 3 arguments. ([a contributor][])

### Changes

* [[ref]]([ref]): Improve the error message for `Lint/AssignmentInCondition`. ([a contributor][])
* [[ref]]([ref]): Add `node_modules` to default excludes. ([a contributor][])
* [[ref]]([ref]): Make `Style/Encoding` cop enabled by default. ([a contributor][])
* [[ref]]([ref]): Add option to `Rails/Delegate` for enforcing the prefixed method name case. ([a contributor][])
* [[ref]]([ref]): Make `Lint/Void` cop aware of `Enumerable#each` and `for`. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DuplicateMethods` aware of `alias` and `alias_method`. ([a contributor][])
* [[ref]]([ref]): Fix confusing message of `Performance/Caller` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/DuplicateMethods` aware of `attr_*` methods. ([a contributor][])
* [[ref]]([ref]): Mark `RuboCop::CLI#run` as a public API. ([a contributor][])
* [[ref]]([ref]): Make `Performance/Caller` aware of `caller_locations`. ([a contributor][])
* [[ref]]([ref]): Rename `Style/HeredocDelimiters` to `Style/HeredocDelimiterNaming`. ([a contributor][])
* [[ref]]([ref]): Enhance offense message for `Style/RedundantReturn` cop. ([a contributor][])
* [[ref]]([ref]): Move naming related cops into their own `Naming` department. ([a contributor][])
* [[ref]]([ref]): Make `Style/RedundantSelf` aware of arguments of a block. ([a contributor][])
* [[ref]]([ref]): Disable auto-correction for `Performance/TimesMap` by default. ([a contributor][])

## 0.49.1 (2017-05-29)

### Bug fixes

* [[ref]]([ref]): Handle properly safe navigation in `Style/YodaCondition`. ([a contributor][])
* [[ref]]([ref]): Handle properly literal comparisons in `Style/YodaCondition`. ([a contributor][])
* Handle properly class variables and global variables in `Style/YodaCondition`. ([a contributor][])
* [[ref]]([ref]): Fix the auto-correct of `Style/Next` when the `end` is misaligned. ([a contributor][])
* [[ref]]([ref]): Prevent `Performance/RegexpMatch` from blowing up on `match` without arguments. ([a contributor][])
* [[ref]]([ref]): Handle pseudo-assignments in `for` loops in `Style/ConditionalAssignment`. ([a contributor][])
* [[ref]]([ref]): Handle combination `AllCops: DisabledByDefault: true` and `Rails: Enabled: true`. ([a contributor][])
* [[ref]]([ref]): Fix missing space in message for `Style/MultipleComparison`. ([a contributor][])
* [[ref]]([ref]): Ensure `Style/EmptyMethod` honours indentation when auto-correcting. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/WordArray` from breaking on strings that aren't valid UTF-8. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/SpaceAroundBlockParameters` from breaking on lambda. ([a contributor][])

### Changes

* [[ref]]([ref]): Display 'Running parallel inspection' only with --debug. ([a contributor][])

## 0.49.0 (2017-05-24)

### New features

* [[ref]]([ref]): Add `--parallel` option for running RuboCop in multiple processes or threads. ([a contributor][])
* Add auto-correct support to `Style/MixinGrouping`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/ApplicationJob` and `Rails/ApplicationRecord` cops. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/Caller` cop. ([a contributor][])
* [[ref]]([ref]): Check slow hash accessing in `Array#sort` by `Performance/CompareWithBlock`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/FormatStringToken` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ScriptPermission` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/YodaCondition` cop. ([a contributor][])
* [[ref]]([ref]): Add public API `Cop.autocorrect_incompatible_with` for specifying other cops that should not auto-correct together. ([a contributor][])
* [[ref]]([ref]): Add auto-correct to `Style/FormatString`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MultipleComparison` cop. ([a contributor][])
* New `Lint/RescueType` cop. ([a contributor][])
* [[ref]]([ref]): Add `--ignore-parent-exclusion` flag to ignore AllCops/Exclude inheritance. ([a contributor][])

### Changes

* [[ref]]([ref]): Add new `MinSize` configuration to `Style/SymbolArray`, consistent with the same configuration in `Style/WordArray`. ([a contributor][])
* [[ref]]([ref]): Remove auto-correct support from Lint/Debugger. ([a contributor][])
* [[ref]]([ref]): Move all cops dealing with whitespace into a new department called `Layout`. ([a contributor][])
* [[ref]]([ref]): Update `Rails/OutputSafety` to disallow wrapping `raw` or `html_safe` with `safe_join`. ([a contributor][])
* [[ref]]([ref]): Store `rubocop_cache` in safer directories. ([a contributor][])
* [[ref]]([ref]): Use relative path for offense message in `Lint/DuplicateMethods`. ([a contributor][])
* [[ref]]([ref]): Include `.jb` file by default. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Require a space before first argument of a method call in `Style/SpaceBeforeFirstArg` cop. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Lint/AmbiguousBlockAssociation` cop for lambdas. ([a contributor][])
* [[ref]]([ref]): Add `Capfile` to the list of known Ruby filenames. ([a contributor][])
* [[ref]]([ref]): Handle `||=` in `Rails/RelativeDateConstant`. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/Blank` and `Rails/Present` from breaking when there is no explicit receiver. ([a contributor][])
* [[ref]]([ref]): Handle multiple assignment in `Rails/RelativeDateConstant`. ([a contributor][])
* [[ref]]([ref]): Improve a bit the Ruby code detection config. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyCaseCondition` auto-correct bug - when first `when` branch includes comma-delimited alternatives. ([a contributor][])
* [[ref]]([ref]): Handle end-of-line comments when auto-correcting Style/EmptyLinesAroundAccessModifier. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/MethodCallWithArgsParentheses` from blowing up on `yield`. ([a contributor][])
* [[ref]]([ref]): Handle multiline method call alignment for arguments to methods. ([a contributor][])
* [[ref]]([ref]): Allow enabling whole departments when `DisabledByDefault` is `true`. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/SaveBang` from blowing up when using the assigned variable in a hash. ([a contributor][])
* [[ref]]([ref]): Treat paths containing invalid byte sequences as non-matches. ([a contributor][])
* [[ref]]([ref]): Fix Rails/ReversibleMigration misdetection. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Security/Eval` cop for multiline string literal. ([a contributor][])
* [[ref]]([ref]): Fix false negative in `Security/Eval` cop for `Binding#eval`. ([a contributor][])
* [[ref]]([ref]): Prevent `Layout/SpaceInsidePercentLiteralDelimiters` from registering offenses on execute-strings. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/MethodName` from complaining about unary operator definitions. ([a contributor][])
* [[ref]]([ref]): Prevent `Performance/RedundantMerge` from blowing up on double splat arguments. ([a contributor][])
* [[ref]]([ref]): Fix the auto-correct of `Style/AndOr` when Enumerable accessors (`[]`) are used. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/InverseMethods` from registering an offense for methods that are double negated. ([a contributor][])
* [[ref]]([ref]): Prevent some cops from breaking on safe navigation operator. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/SkipsModelValidations` from registering an offense for `FileUtils.touch`. ([a contributor][])

## 0.48.1 (2017-04-03)

### Changes

* [[ref]]([ref]): Add a link to style guide for `Style/IndentationConsistency` cop. ([a contributor][])
* [[ref]]([ref]): Removed `-n` option. ([a contributor][])
* [[ref]]([ref]): Change `Style/PercentLiteralDelimiters` default configuration to match Style Guide update. ([a contributor][])
* [[ref]]([ref]): Improved copy of offense message in `Lint/AmbiguousBlockAssociation` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Prevent `Rails/Blank` from breaking when RHS of `or` is a naked falsiness check. ([a contributor][])
* [[ref]]([ref]): Make `Lint/AmbiguousBlockAssociation` aware of lambdas passed as arguments. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/Blank` from breaking when LHS of `or` is a naked falsiness check. ([a contributor][])
* [[ref]]([ref]): Fix false positives in `Style/MixinGrouping` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NestedMethodDefinition` aware of `#*_exec` class of methods. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/RedundantSelf` cop with parallel assignment. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto correction in `Style/SymbolArray` and `Style/WordArray` cop. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NestedMethodDefinition` aware of class shovel scope. ([a contributor][])
* [[ref]]([ref]): Make `Lint/AmbiguousBlockAssociation` aware of operator methods. ([a contributor][])
* [[ref]]([ref]): Make `Style/MethodCallWithArgsParentheses` not require parens on setter methods. ([a contributor][])
* [[ref]]([ref]): Show in `--help` output that `--stdin` takes a file name argument. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Rails/FilePath` cop with non string argument. ([a contributor][])
* [[ref]]([ref]): Make `Style/TernaryParentheses` unsafe auto-correct detector aware of literals and constants. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Lint/AmbiguousBlockAssociation` cop. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Rails/RelativeDate` for lambdas and procs. ([a contributor][])

## 0.48.0 (2017-03-26)

### New features

* [[ref]]([ref]): New `TargetRailsVersion` configuration parameter can be used to specify which version of Rails the inspected code is intended to run on. ([a contributor][])
* [[ref]]([ref]): Add `prefix` and `postfix` styles to `Style/NegatedIf`. ([a contributor][])
* [[ref]]([ref]): Add new configuration `NumberOfEmptyLines` for `Style/EmptyLineBetweenDefs`. ([a contributor][])
* [[ref]]([ref]): Add new configuration `Strict` for `Style/NumericLiteral` to make the change to this cop in 0.47.0 configurable. ([a contributor][])
* [[ref]]([ref]): Add new `AllCops/EnabledByDefault` option. ([a contributor][])
* [[ref]]([ref]): Add a new configuration, `IncludeActiveSupportAliases`, to `Performance/DoubleStartEndWith`. This configuration will check for ActiveSupport's `starts_with?` and `ends_with?`. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyLineAfterMagicComment` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/EndOfLine` configurable with `lf`, `crlf`, and `native` (default) styles. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MixinGrouping` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/RelativeDateConstant` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyLinesAroundBeginBody` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyLinesAroundExceptionHandlingKeywords` cop. ([a contributor][])
* [[ref]]([ref]): Make configurable `Style/MultilineMemoization` cop. ([a contributor][])
* [[ref]]([ref]): Add auto-correct `Lint/EmptyEnsure` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/IndentHeredoc` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/AmbiguousBlockAssociation` cop. ([a contributor][])
* Add new `Style/InverseMethods` cop. ([a contributor][])
* [[ref]]([ref]): Allow `default` key in the `Style/PercentLiteralDelimiters` cop config to set all preferred delimiters. ([a contributor][])
* Add `IgnoreMacros` option to `Style/MethodCallWithArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/ActiveSupportAliases` cop. ([a contributor][])
* Add new `Rails/Blank` cop. ([a contributor][])
* Add new `Rails/Present` cop. ([a contributor][])
* [[ref]]([ref]): Allow not treating comment lines as group separators in `Bundler/OrderedGems` cop. ([a contributor][])

### Changes

* [[ref]]([ref]): Rails/SaveBang should flag `update_attributes`. ([a contributor][])
* [[ref]]([ref]): `Style/EmptyLineBetweenDefs` doesn't allow more than one empty line between method definitions by default (see `NumberOfEmptyLines`). ([a contributor][])
* [[ref]]([ref]): Include all ruby files by default and exclude non-ruby files. ([a contributor][])
* [[ref]]([ref]): Mark `foo[:bar]` as not complex in `Style/TernaryParentheses` cop with `require_parentheses_when_complex` style. ([a contributor][])
* [[ref]]([ref]): Make configurable whitelist for `Lint/SafeNavigationChain` cop. ([a contributor][])
* [[ref]]([ref]): Allow keyword arguments in `Style/RaiseArgs` cop. ([a contributor][])
* Add auto-correct to `Performance/DoubleStartEndWith`. ([a contributor][])
* [[ref]]([ref]): Make `Rails/Date` cop to register an offence for a string without timezone. ([a contributor][])
* [[ref]]([ref]): Fixed `new_cop.rake` suggested path. ([a contributor][])
* [[ref]]([ref]): Add parameters count to offense message for `Metrics/ParameterLists` cop. ([a contributor][])
* [[ref]]([ref]): Allow `Marshal.load` if argument is a `Marshal.dump` in `Security/MarshalLoad` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/SymbolArray` cop to enable by default. ([a contributor][])
* [[ref]]([ref]): Change `Style/MultilineMethodCallIndentation` `indented_relative_to_receiver` to indent relative to the receiver and not relative to the caller. ([a contributor][])
* [[ref]]([ref]): Allow lines to be exempted from `IndentationWidth` by regex. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Skip `Rails/SkipsModelValidations` for methods that don't accept arguments. ([a contributor][])
* [[ref]]([ref]): Allow asciibetical sorting in `Bundler/OrderedGems`. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NonLocalExitFromIterator` aware of method definitions. ([a contributor][])
* [[ref]]([ref]): Allow uppercase and dashes in `MagicComment`. ([a contributor][])
* [[ref]]([ref]): Don't wrap "percent arrays" with extra brackets when auto-correcting `Style/MutableConstant`. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Performance/RegexpMatch` with `English` module. ([a contributor][])
* [[ref]]([ref]): Ignore `Errno::ENOENT` during cache cleanup from `File.mtime` too. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceInsideHashLiteralBraces` doesn't add and offence when checking an hash where a value is a left brace string (e.g. { k: '{' }). ([a contributor][])
* [[ref]]([ref]): Prevent `Style/WhileUntilModifier` from breaking on a multiline modifier. ([a contributor][])
* [[ref]]([ref]): Allow `Style/WordArray`'s `WordRegex` configuration value to be an instance of `String`. ([a contributor][])
* [[ref]]([ref]): Follow redirects for RemoteConfig. ([a contributor][])
* [[ref]]([ref]): Rails/FilePath Match nodes in a method call only once. ([a contributor][])
* [[ref]]([ref]): Fix regression on `Style/RedundantSelf` when assigning to same local variable. ([a contributor][])
* [[ref]]([ref]): Allow `find_zone` and `find_zone!` methods in `Rails/TimeZone`. ([a contributor][])
* [[ref]]([ref]): Clear a warning and prevent new warnings. ([a contributor][])
* [[ref]]([ref]): Register an offense in `Lint/ShadowedException` when an exception is shadowed and there is an implicit begin. ([a contributor][])
* [[ref]]([ref]): Lint/UnneededDisable of Metrics/LineLength that isn't unneeded. ([a contributor][])
* [[ref]]([ref]): Let `Include`/`Exclude` paths in all files beginning with `.rubocop` be relative to the configuration file's directory and not to the current directory. ([a contributor][])
* [[ref]]([ref]): Bugfix for `Style/EmptyLiteral` cop. ([a contributor][])
* [[ref]]([ref]): Fix false positives about double quotes in `Style/StringLiterals`, `Style/UnneededCapitalW` and `Style/UnneededPercentQ` cops. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto correction in `Style/SelfAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto correction in `Style/BracesAroundHashParameters` cop. ([a contributor][])
* [[ref]]([ref]): Fix incorrect auto correction in `Style/TernaryParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Fix `Security/JSONLoad`, `Security/MarshalLoad` and `Security/YAMLLoad` cops patterns not matching ::Const. ([a contributor][])
* [[ref]]([ref]): Handle combinations of `# rubocop:disable all` and `# rubocop:disable SomeCop`. ([a contributor][])
* [[ref]]([ref]): Fix auto correction bugs in `Style/SymbolArray` cop. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/CaseIndentation` cop from registering offenses on single-line case statements. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/IdenticalConditionalBranches` from registering offenses when a case statement has an empty when. ([a contributor][])
* [[ref]]([ref]): Fix a regression where `UselessAssignment` cop may not properly detect useless assignments when there's only a single conditional expression in the top level scope. ([a contributor][])
* [[ref]]([ref]): Fix a false negative in `UselessAssignment` cop with nested conditionals. ([a contributor][])

## 0.47.1 (2017-01-18)

### Bug fixes

* [[ref]]([ref]): Prevent a crash in `Performance/RegexpMatch` cop with module definition. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/AlignHash` from breaking on a keyword splat when using enforced `table` style. ([a contributor][])
* [[ref]]([ref]): Prevent `Rails/EnumUniqueness` from breaking on a non-literal hash value. ([a contributor][])
* [[ref]]([ref]): Fix department resolution for third party cops required through configuration. ([a contributor][])
* [[ref]]([ref]): `NodePattern` works for hyphenated node types. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/NegatedIf` from breaking on negated ternary. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `Lint/SafeNavigationChain` cop with `try` method. ([a contributor][])

## 0.47.0 (2017-01-16)

### New features

* [[ref]]([ref]): Add `Rails/FilePath` cop. ([a contributor][])
* [[ref]]([ref]): Add `Security/YAMLLoad` cop. ([a contributor][])
* [[ref]]([ref]): Add `Security/MarshalLoad` cop. ([a contributor][])
* [[ref]]([ref]): Add Auto-Correct for `Bundler/OrderedGems` cop. ([a contributor][])
* `Style/FrozenStringLiteralComment` now supports the style `never` that will remove the `frozen_string_literal` comment. ([a contributor][])
* [[ref]]([ref]): Add `Lint/MultipleCompare` cop. ([a contributor][])
* [[ref]]([ref]): Allow exclusion of certain methods for `Metrics/BlockLength`. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/SafeNavigationChain` cop. ([a contributor][])
* [[ref]]([ref]): Add `CountBlocks` boolean option to `Metrics/BlockNesting`. It allows blocks to be counted towards the nesting limit. ([a contributor][])
* [[ref]]([ref]): Add a configuration to `Style/ConditionalAssignment` to toggle offenses for ternary expressions. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/RegexpMatch` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/SkipsModelValidations` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MethodCallWithArgsParentheses` cop. ([a contributor][])
* Renamed `MethodCallParentheses` to `MethodCallWithoutArgsParentheses`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/ReversibleMigration` cop. ([a contributor][])
* [[ref]]([ref]): Detect `String#%` with hash literal. ([a contributor][])
* [[ref]]([ref]): Allow configuration of method calls that create methods for `Lint/UselessAccessModifier`. ([a contributor][])

### Changes

* [[ref]]([ref]): Rename `Lint/Eval` to `Security/Eval`. ([a contributor][])
* [[ref]]([ref]): Disable `Style/SingleLineBlockParams` by default. ([a contributor][])
* [[ref]]([ref]): Add a validation for supported styles other than EnforcedStyle. `AlignWith`, `IndentWhenRelativeTo` and `EnforcedMode` configurations are renamed. ([a contributor][])
* [[ref]]([ref]): Add check for `add_reference` method by `Rails/NotNullColumn` cop. ([a contributor][])
* [[ref]]([ref]): Update `Style/RedundantFreeze` message from `Freezing immutable objects is pointless.` to `Do not freeze immutable objects, as freezing them has no effect.`. ([a contributor][])
* [[ref]]([ref]): Change error message of `Bundler/OrderedGems` to mention `Alphabetize Gems`. ([a contributor][])
* [[ref]]([ref]): Ignore case when checking Gemfile order. ([a contributor][])
* Add missing examples in `Lint` cops documentation. ([a contributor][])
* Make `Style/EmptyMethod` cop aware of class methods. ([a contributor][])
* [[ref]]([ref]): Add check for void `defined?` and `self` by `Lint/Void` cop. ([a contributor][])
* Allow ignoring methods in `Style/BlockDelimiters` when using any style. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Avoid crash in `Rails/EnumUniqueness` cop. ([a contributor][])
* [[ref]]([ref]): Avoid crash in `Style/ConditionalAssignment` cop with masgn. ([a contributor][])
* [[ref]]([ref]): `Style/RedundantParentheses` Don't flag raised to a power negative numeric literals, since removing the parentheses would change the meaning of the expressions. ([a contributor][])
* [[ref]]([ref]): Register an offense in `Style/ConditionalAssignment` when the assignment spans multiple lines. ([a contributor][])
* [[ref]]([ref]): Avoid crash in `Style/HashSyntax` cop with an empty hash. ([a contributor][])
* [[ref]]([ref]): Maintain parentheses in `Rails/HttpPositionalArguments` when methods are defined with them. ([a contributor][])
* [[ref]]([ref]): Avoid crash `Style/ConditionalAssignment` cop with mass assign method. ([a contributor][])
* [[ref]]([ref]): Detect corner case of `Style/NumericLiterals`. ([a contributor][])
* [[ref]]([ref]): Prevent bad auto-correct in `Style/Next` when block has nested conditionals. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/Documentation` and `Style/DocumentationMethod` from mistaking RuboCop directives for class documentation. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/IdenticalConditionalBranches` cop when branches have same line at leading. ([a contributor][])
* Fix false negative in `Rails/HttpPositionalArguments` where offense would go undetected if one of the request parameter names matched one of the special keyword arguments. ([a contributor][])
* Fix false negative in `Rails/HttpPositionalArguments` where offense would go undetected if the `:format` keyword was used with other non-special keywords. ([a contributor][])
* [[ref]]([ref]): Enable cops if Enabled is not explicitly set to false. ([a contributor][])
* Fix `Lint/FormatParameterMismatch` for splatted last argument. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `RedundantParentheses` cop with multiple expression. ([a contributor][])
* [[ref]]([ref]): Avoid crash in `Rails/HttpPositionalArguments`. ([a contributor][])
* [[ref]]([ref]): Prevent `Lint/FormatParameterMismatch` from breaking when `#%` is passed an empty array. ([a contributor][])
* [[ref]]([ref]): Properly handle Emacs and Vim magic comments for `FrozenStringLiteralComment`. ([a contributor][])
* [[ref]]([ref]): Fix to remove accumulator return value by auto-correction in `Style/EachWithObject`. ([a contributor][])

## 0.46.0 (2016-11-30)

### New features

* [[ref]]([ref]): Add new `Bundler/DuplicatedGem` cop. ([a contributor][])
* [[ref]]([ref]): Add new configuration option `empty_lines_special` to `Style/EmptyLinesAroundClassBody` and `Style/EmptyLinesAroundModuleBody`. ([a contributor][])
* Add new `Style/EmptyMethod` cop. ([a contributor][])
* `Style/EmptyLiteral` will now auto-correct `Hash.new` when it is the first argument being passed to a method. The arguments will be wrapped with parenthesis. ([a contributor][])
* [[ref]]([ref]): Respect `DisabledByDefault` in parent configs. ([a contributor][])
* New cop `Rails/EnumUniqueness` checks for duplicate values defined in enum config. ([a contributor][])
* New cop `Rails/EnumUniqueness` checks for duplicate values defined in enum config hash. ([a contributor][])
* [[ref]]([ref]): Add new `require_parentheses_when_complex` style to `Style/TernaryParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Bundler/OrderedGems` cop. ([a contributor][])
* [[ref]]([ref]): Add new configuration option `IgnoredPatterns` to `Metrics/LineLength`. ([a contributor][])

### Changes

* The offense range for `Performance/FlatMap` now includes any parameters that are passed to `flatten`. ([a contributor][])
* [[ref]]([ref]): Update `Style/SpecialGlobalVars` messages with a reminder to `require 'English'`. ([a contributor][])
* Checks `binding.irb` call by `Lint/Debugger` cop. ([a contributor][])
* [[ref]]([ref]): Checks `min` and `max` call by `Performance/CompareWithBlock` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix the auto-correction of `Lint/UnneededSplatExpansion` when the splat expansion is inside of another array. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/VariableNumber` on variable names ending with an underscore. ([a contributor][])
* [[ref]]([ref]): Fix the fact that `Style/TernaryParentheses` cop claims to correct uncorrected offenses. ([a contributor][])
* [[ref]]([ref]): Fix `--auto-gen-config` behavior for `Style/VariableNumber`. ([a contributor][])
* Add `format` as an acceptable keyword argument for `Rails/HttpPositionalArguments`. ([a contributor][])
* [[ref]]([ref]): In `Style/NumericPredicate`, don't report `x != 0` or `x.nonzero?` as the expressions have different values. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for multiline braces with content in `Style/SpaceInsideBlockBraces`. ([a contributor][])
* [[ref]]([ref]): `Lint/NonLocalExitFromIterator` does not warn about `return` in a block which is passed to `Object#define_singleton_method`. ([a contributor][])

## 0.45.0 (2016-10-31)

### New features

* [[ref]]([ref]): Add auto-correction for `Lint/EmptyInterpolation`. ([a contributor][])
* Make `PercentLiteralDelimiters` enforce delimiters around `%I()` too. ([a contributor][])
* [[ref]]([ref]): Add check for repeated values in case conditionals. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/EmptyWhen` cop. ([a contributor][])
* [[ref]]([ref]): Add list of all cops to the manual (generated automatically from a rake task). ([a contributor][])
* [[ref]]([ref]): Add `--force-default-config` option. ([a contributor][])
* [[ref]]([ref]): Add new `MultilineIfModifier` cop to avoid usage of if/unless-modifiers on multiline statements. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SpaceInLambdaLiteral` cop to check for spaces in lambda literals. ([a contributor][])
* Add new `Lint/EmptyExpression` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Make `Style/RedundantSelf` cop to not register an offence for `self.()`. ([a contributor][])
* [[ref]]([ref]): Make the `Rails/TimeZone` only analyze functions which have "Time" in the receiver. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantReturn` cop for empty if body. ([a contributor][])
* [[ref]]([ref]): Improve detection of `raw` and `html_safe` methods in `Rails/OutputSafety`. ([a contributor][])
* Redundant return style now properly handles empty `when` blocks. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Metrics/MethodLength` and `Metrics/BlockLength`. ([a contributor][])
* [[ref]]([ref]): Fix some cops errors when condition is empty brace. ([a contributor][])
* [[ref]]([ref]): Fix bug regarding alignment inside `begin`..`end` block in `Style/MultilineMethodCallIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix generation incorrect documentation. ([a contributor][])
* [[ref]]([ref]): Fix Style/NonNilCheck crashing for ternary condition. ([a contributor][])
* [[ref]]([ref]): Add missing keywords for `Rails/HttpPositionalArguments`. ([a contributor][])
* [[ref]]([ref]): Avoid crash Rails/HttpPositionalArguments for lvar params when auto-correct. ([a contributor][])
* Fix bug in `Style/SafeNavigation` where there is a check for an object in an elsif statement with a method call on that object in the branch. ([a contributor][])
* [[ref]]([ref]): Fix false positive for Rails/SafeNavigation when without receiver. ([a contributor][])
* [[ref]]([ref]): Fix `Style/VariableNumber` registering an offense for variables with double digit numbers. ([a contributor][])
* [[ref]]([ref]): Check `rails` style indentation also inside blocks in `Style/IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Ignore raw and html_safe invocations when wrapped inside a safe_join. ([a contributor][])

### Changes

* [[ref]]([ref]): Change default args for `Style/SingleLineBlockParams`. This cop checks that `reduce` and `inject` use the variable names `a` and `e` for block arguments. These defaults are uncommunicative variable names and thus conflict with the ["Uncommunicative Variable Name" check in Reek](https://github.com/troessner/reek/blob/master/docs/Uncommunicative-Variable-Name.md). Default args changed to `acc` and `elem`. ([a contributor][])
* [[ref]]([ref]): Fix bug with empty case when nodes in `Style/RedundantReturn`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of if statements inside of unless else statements in `Style/ConditionalAssignment`. ([a contributor][])
* Bump default Ruby version to 2.1. ([a contributor][])

## 0.44.1 (2016-10-13)

### Bug fixes

* Remove a debug `require`. ([a contributor][])

## 0.44.0 (2016-10-13)

### New features

* [[ref]]([ref]): Add a configuration option `empty_lines_except_namespace` to `Style/EmptyLinesAroundClassBody` and `Style/EmptyLinesAroundModuleBody`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/HttpPositionalArguments` cop to check your Rails 5 test code for existence of positional args usage. ([a contributor][])
* [[ref]]([ref]): Add a configuration option, `ConvertCodeThatCanStartToReturnNil`, to `Style/SafeNavigation` to check for code that could start returning `nil` if safe navigation is used. ([a contributor][])
* Add a new `AllCops/StyleGuideBaseURL` setting that allows the use of relative paths and/or fragments within each cop's `StyleGuide` setting, to make forking of custom style guides easier. ([a contributor][])
* [[ref]]([ref]): Add new `Metric/BlockLength` cop to ensure blocks don't get too long. ([a contributor][])
* [[ref]]([ref]): Add support for configuring `Style/PreferredHashMethods` with either `short` or `verbose` style method names. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/DynamicFindBy` cop. ([a contributor][])
* [[ref]]([ref]): Add a configuration option, `IgnoreCopDirectives`, to `Metrics/LineLength` to stop cop directives (`# rubocop:disable Metrics/AbcSize`) from being counted when considering line length. ([a contributor][])
* Add new `Rails/DelegateAllowBlank` cop. ([a contributor][])
* Add new `Style/MultilineMemoization` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Make `Style/ExtraSpacing` cop register an offense for extra spaces present in single-line hash literals. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/TernaryParentheses` for a ternary with ranges. ([a contributor][])
* [[ref]]([ref]): Fix regression causing `Lint/AssignmentInCondition` false positive. ([a contributor][])
* [[ref]]([ref]): Make `Style/VariableNumber` cop not register an offense when valid normal case variable names have an integer after the first `_`. ([a contributor][])
* [[ref]]([ref]): Make `Style/VariableNumber` cop not register an offense when valid normal case variable names have an integer in the middle. ([a contributor][])
* [[ref]]([ref]): Make `Rails/SaveBang` cop not register an offense when return value of a non-bang method is returned by the parent method. ([a contributor][])
* [[ref]]([ref]): Fix `Style/GuardClause` to register offense for instance and singleton methods. ([a contributor][])
* [[ref]]([ref]): Detect incompatibilities with the external encoding to prevent bad auto-corrections in `Style/StringLiterals`. ([a contributor][])
* [[ref]]([ref]): Ensure `Lint/UnusedBlockArgument` doesn't make recommendations that would change arity for methods defined using `#define_method`. ([a contributor][])
* [[ref]]([ref]): Fix exception in `Performance/RedundantMerge` when inspecting a `#merge!` with implicit receiver. ([a contributor][])
* [[ref]]([ref]): Avoid auto-correction crash for single `when` in `Performance/CaseWhenSplat`. ([a contributor][])
* [[ref]]([ref]): Allow `self.a, self.b = b, a` in `Style/ParallelAssignment`. ([a contributor][])
* [[ref]]([ref]): Report offense for `unless x.nil?` in `Style/NonNilCheck` if `IncludeSemanticChanges` is `true`. ([a contributor][])
* [[ref]]([ref]): Avoid auto-correction crash for multiple elsifs in `Style/EmptyElse`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for a literal space (`\s`) in `Style/UnneededCapitalW`. ([a contributor][])
* [[ref]]([ref]): Fix SaveBang cop for multiple conditional. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RaiseArgs` not allowing compact raise with splatted args. ([a contributor][])
* [[ref]]([ref]): Fix safe navigation method call counting in `Metrics/AbcSize`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/RedundantParentheses` for indexing with literals. ([a contributor][])
* [[ref]]([ref]): Fix the auto-correct of `Performance/CaseWhenSplat` when trying to rearrange splat expanded variables to the end of a when condition. ([a contributor][])

### Changes

* [[ref]]([ref]): Change error message of `Lint/UnneededSplatExpansion` for array in method parameters. ([a contributor][])
* [[ref]]([ref]): Fix some issues with `Style/SafeNavigation`. Fix auto-correct of multiline if expressions, and do not register an offense for scenarios using `||` and ternary expression. ([a contributor][])
* [[ref]]([ref]): Change misleading message of `Style/EmptyLinesAroundAccessModifier`. ([a contributor][])
* [[ref]]([ref]): Turn off auto-correct for unsafe rules by default. ([a contributor][])
* [[ref]]([ref]): Turn off auto-correct for `Security/JSONLoad` by default. ([a contributor][])
* [[ref]]([ref]): `Style/RedundantReturn` looks for redundant `return` inside conditional branches. ([a contributor][])

## 0.43.0 (2016-09-19)

### New features

* [[ref]]([ref]): Add table of contents at the beginning of HTML formatted output. ([a contributor][])
* [[ref]]([ref]): Add new `Style/DocumentationMethod` cop. ([a contributor][])
* [[ref]]([ref]): Add `RequireForNonPublicMethods` configuration option to `Style/DocumentationMethod` cop. ([a contributor][])
* Add new `Rails/SafeNavigation` cop to convert `try!` to `&.`. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/NotNullColumn` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/VariableNumber` cop. ([a contributor][])
* Add new style `no_mixed_keys` to `Style/HashSyntax` to only check for hashes with mixed keys. ([a contributor][])
* Allow including multiple configuration files from a single gem. ([a contributor][])
* Add check for `persisted?` method call when using a create method in `Rails/SaveBang`. ([a contributor][])
* Add new `Style/SafeNavigation` cop to convert method calls safeguarded by a non `nil` check for the object to `&.`. ([a contributor][])
* Add new `Performance/SortWithBlock` cop to use `sort_by(&:foo)` instead of `sort { |a, b| a.foo <=> b.foo }`. ([a contributor][])
* [[ref]]([ref]): Add new `UnifiedInteger` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix the local variable reset issue with `Style/RedundantSelf` cop. ([a contributor][])
* [[ref]]([ref]): Fix bad auto-correct for `Style/AndOr` cop. ([a contributor][])
* [[ref]]([ref]): Fix bad auto-correct for `Style/Lambda` cop. ([a contributor][])
* [[ref]]([ref]): Fix bad auto-correct for `Performance/RedundantMatch` cop. ([a contributor][])
* [[ref]]([ref]): Prevent infinite loop in `Style/TernaryParentheses` cop when used together with `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): Remove faulty line length check from `Style/GuardClause` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/MutableConstant` cop aware of splat assignments. ([a contributor][])
* [[ref]]([ref]): Fix RuboCop crash with empty brackets in `Style/Next` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/MethodMissing` cop aware of class scope. ([a contributor][])
* [[ref]]([ref]): Fix error in `Lint/ShadowedException` cop if last rescue does not have parameter. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/TrailingUnderscoreVariable` cop. ([a contributor][])
* [[ref]]([ref]): Fix bug where `Lint/ShadowedException` would register an offense when rescuing different numbers of custom exceptions in multiple rescue groups. ([a contributor][])
* [[ref]]([ref]): Make `VariableForce` understand an empty RegExp literal as LHS to `=~`. ([a contributor][])
* [[ref]]([ref]): Fix clobbering `inherit_from` additions when not using Namespaces in the configs. ([a contributor][])
* [[ref]]([ref]): Fix bug for invalid bytes in UTF-8 in `Lint/PercentStringArray` cop. ([a contributor][])
* [[ref]]([ref]): Make `SpaceInsideBlockBraces` and `SpaceBeforeBlockBraces` not depend on `BlockDelimiters` configuration. ([a contributor][])
* Fix error in `Lint/ShadowedException` cop for higher number of rescue groups. ([a contributor][])
* [[ref]]([ref]): Don't crash on a multiline empty brace in `Style/MultilineMethodCallBraceLayout`. ([a contributor][])
* [[ref]]([ref]): Checks if .rubocop is a file before parsing. ([a contributor][])
* [[ref]]([ref]): Fix variable assignment check not working properly when a block is used in `Rails/SaveBang`. ([a contributor][])
* [[ref]]([ref]): Read file contents in binary mode so `Style/EndOfLine` works on Windows. ([a contributor][])
* [[ref]]([ref]): Prevent `Style/TernaryParentheses` cop from making unsafe corrections. ([a contributor][])
* [[ref]]([ref]): Fix false positives in `Style/InlineComment` cop. ([a contributor][])
* [[ref]]([ref]): Make OneLineConditional cop not register offense for empty else. ([a contributor][])
* [[ref]]([ref]): Fix false negatives in `Rails/NotNullColumn`. ([a contributor][])
* [[ref]]([ref]): Don't create MultilineMethodCallBraceLayout offenses for single-line method calls when receiver spans multiple lines. ([a contributor][])

### Changes

* [[ref]]([ref]): Exclude RSpec tests from inspection by `Style/NumericPredicate` cop. ([a contributor][])
* Rename `Lint/UselessArraySplat` to `Lint/UnneededSplatExpansion`, and add functionality to check for unnecessary expansion of other literals. ([a contributor][])
* No longer register an offense for splat expansion of an array literal in `Performance/CaseWhenSplat`. `Lint/UnneededSplatExpansion` now handles this behavior. ([a contributor][])
* `Lint/InheritException` restricts inheriting from standard library subclasses of `Exception`. ([a contributor][])
* No longer register an offense if the first line of code starts with `#\` in `Style/LeadingCommentSpace`. `config.ru` files consider such lines as options. ([a contributor][])
* [[ref]]([ref]): Remove `Performance/PushSplat` as it can produce code that is slower or even cause failure. ([a contributor][])

## 0.42.0 (2016-07-25)

### New features

* [[ref]]([ref]): Add auto-correction for `Style/EachWithObject`. ([a contributor][])
* Add new `Style/TernaryParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Add config for `UselessAccessModifier` so it can be made aware of ActiveSupport's `concerning` and `class_methods` methods. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/SaveBang` cop. ([a contributor][])
* Add new `Style/NumericPredicate` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix bad auto-correct for `Style/EachForSimpleLoop` cop. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of word and symbol arrays in `Style/ParallelAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Fix exception when inspecting an operator assignment with `Style/MethodCallParentheses` cop. ([a contributor][])
* [[ref]]([ref]): Fix error for blocks without arguments in `Style/SingleLineBlockParams` cop. ([a contributor][])
* [[ref]]([ref]): Make `Style/OpMethod` aware of the backtick method. ([a contributor][])
* Do not register an offense in `Lint/ShadowedException` when rescuing an exception built into Ruby before a custom exception. ([a contributor][])

### Changes

* [[ref]]([ref]): `Style/EmptyLiteral` no longer generates an offense for `String.new` when using frozen string literals. ([a contributor][])
* [[ref]]([ref]): Make `Lint/NextWithoutAccumulator` aware of nested enumeration. ([a contributor][])
* Extend `Style/MethodMissing` cop to check for the conditions in the style guide. ([a contributor][])
* [[ref]]([ref]): Drop support for MRI 1.9.3. ([a contributor][])
* Add support for MRI 2.4. ([a contributor][])
* [[ref]]([ref]): Highlight the closing brace in `Style/Multiline...BraceLayout` cops. ([a contributor][])
* Always register an offense when rescuing `Exception` before or along with any other exception in `Lint/ShadowedException`. ([a contributor][])

## 0.41.2 (2016-07-07)

### Bug fixes

* [[ref]]([ref]): Support 'ruby-' prefix in `.ruby-version`. ([a contributor][])
* [[ref]]([ref]): Make regexp for cop names less restrictive in CommentConfig lines. ([a contributor][])
* [[ref]]([ref]): Prefer `TargetRubyVersion` to `.ruby-version`. ([a contributor][])
* [[ref]]([ref]): Account for `rescue nil` in `Style/ShadowedException`. ([a contributor][])
* Modify the highlighting in `Style/ShadowedException` to be more useful. Highlight just `rescue` area. ([a contributor][])
* [[ref]]([ref]): Fix `Style/MethodCallParentheses` to work with multiple assignments. ([a contributor][])
* [[ref]]([ref]): Ensure whitespace after beginning of block in `Style/BlockDelimiters`. ([a contributor][])
* [[ref]]([ref]): Make sure `Lint/UnneededDisable` can do auto-correction. ([a contributor][])
* [[ref]]([ref]):  Fix `Lint/ShadowedException` to block arbitrary code execution. ([a contributor][])
* [[ref]]([ref]): Handle empty parentheses in `Performance/RedundantBlockCall` auto-correct. ([a contributor][])
* [[ref]]([ref]): Add escape character missing to LITERAL_REGEX. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct for `Style/RaiseArgs` when constructing exception without arguments. ([a contributor][])
* [[ref]]([ref]): Allow to use `Time.zone_default`. ([a contributor][])
* [[ref]]([ref]): Do not replace `%q()`s containing escaped non-backslashes. ([a contributor][])

### Changes

* [[ref]]([ref]): Improve highlighting for `Style/AsciiComments` cop. ([a contributor][])
* Improve highlighting for `Style/AsciiIdentifiers` cop. ([a contributor][])
* [[ref]]([ref]): Include --no-offense-counts in .rubocop_todo.yml. ([a contributor][])

## 0.41.1 (2016-06-26)

### Bug fixes

* [[ref]]([ref]): Fix `UniqBeforePluck` cop by solving difference of config name. ([a contributor][])

## 0.41.0 (2016-06-25)

### New features

* [[ref]]([ref]): Prefer `.ruby-version` to `TargetRubyVersion`. ([a contributor][])
* [[ref]]([ref]): Add `IndentationWidth` configuration parameter for `Style/AlignParameters` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/ImplicitRuntimeError` cop which advises the use of an explicit exception class when raising an error. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EachForSimpleLoop` cop which advises the use of `Integer#times` for simple loops which iterate a fixed number of times. ([a contributor][])
* [[ref]]([ref]): New `compact` style for `Style/SpaceInsideLiteralHashBraces`. ([a contributor][])
* [[ref]]([ref]): Add auto-correct for `Rails/Validation` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/OutputSafety` cop. ([a contributor][])
* [[ref]]([ref]): Add [Fastlane](https://fastlane.tools/)'s Fastfile to the default Includes. ([a contributor][])
* [[ref]]([ref]): Make `Style/ModuleFunction` configurable with `module_function` and `extend_self` styles. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/RequestReferrer` cop. ([a contributor][])
* [[ref]]([ref]): Add auto-correct for `Style/EachForSimpleLoop` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SpaceInsideArrayPercentLiteral` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/SpaceInsidePercentLiteralDelimiters` cop. ([a contributor][])
* [[ref]]([ref]): Expose files to support testings Cops using RSpec. ([a contributor][])
* [[ref]]([ref]): Allow arbitrary comments after cop names in CommentConfig lines (e.g. rubocop:enable). ([a contributor][])
* [[ref]]([ref]): Add new `Lint/PercentStringArray` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/PercentSymbolArray` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/NumericLiteralPrefix` cop. ([a contributor][])
* [[ref]]([ref]): Add configuration style `indented_relative_to_receiver` for `Style/MultilineMethodCallIndentation`. ([a contributor][])
* New cop `Lint/ShadowedException` checks for the order which exceptions are rescued to avoid rescuing a less specific exception before a more specific exception. ([a contributor][])
* [[ref]]([ref]): New cop `Lint/InheritException` checks for error classes inheriting from `Exception`, and instead suggests `RuntimeError` or `StandardError`. ([a contributor][])
* Add new `Performance/PushSplat` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Rails/Exit` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Style/MethodMissing` cop. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Symlink protection prevents use of caching in CI context. ([a contributor][])
* [[ref]]([ref]): `Style/StringLiterals` understands that a bare '#', not '#a contributor' or '#{interpolation}', does not require double quotes. ([a contributor][])
* [[ref]]([ref]): `Style/ExtraSpacing` does not attempt to align an equals sign in an argument list with one in an assignment statement. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineMethodCallBraceLayout` does not register offenses for single-line calls. ([a contributor][])
* [[ref]]([ref]): `Style/MutableConstant` does not infinite-loop when correcting an array with no brackets. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct for Style/MultilineArrayBraceLayout. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UnusedBlockArgument`'s `IgnoreEmptyBlocks` parameter from being removed from configuration. ([a contributor][])
* [[ref]]([ref]): Fix alignment `end` when auto-correcting `Style/EmptyElse`. ([a contributor][])
* [[ref]]([ref]): Fix `Lint/UselessAccessModifier` reporting useless access modifiers inside {Class,Module,Struct}.new blocks. ([a contributor][])
* [[ref]]([ref]): Fix `Rails/UniqBeforePluck` to ignore `uniq` with block. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAroundKeyword` allows `&.` method calls after `super` and `yield`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/ZeroLengthPredicate` to ignore `size` and `length` variables. ([a contributor][])
* [[ref]]([ref]): Fix `NegatedIf` and `NegatedWhile` to ignore double negations. ([a contributor][])
* [[ref]]([ref]): `Style/FrozenStringLiteralComment` works with file doesn't have any tokens. ([a contributor][])
* [[ref]]([ref]): Fix handling of `()` in `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/SpaceAfterNot` reporting on the `not` keyword. ([a contributor][])
* [[ref]]([ref]): `Style/Lambda` fix whitespacing when auto-correcting unparenthesized arguments. ([a contributor][])
* [[ref]]([ref]): Don't crash on strings that span multiple lines but only have one pair of delimiters in `Style/StringLiterals`. ([a contributor][])
* [[ref]]([ref]): Don't let `LineEndConcatenation` and `UnneededInterpolation` make changes to the same string during auto-correct. ([a contributor][])
* [[ref]]([ref]): Let `Style/BlockDelimiters` ignore blocks in *all* method arguments. ([a contributor][])
* Modify `Style/ParallelAssignment` to use implicit begins when parallel assignment uses a `rescue` modifier and is the only thing in the method. ([a contributor][])
* [[ref]]([ref]): Fix output of ellipses for multi-line offense ranges in HTML formatter. ([a contributor][])
* [[ref]]([ref]): Auto-correct modifier `while`/`until` and `begin`..`end` + `while`/`until` in `Style/InfiniteLoop`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/EmptyElse` registering wrong offenses and thus making RuboCop crash. ([a contributor][])
* [[ref]]([ref]): Ensure `Style/SpaceInsideBlockBraces` reports offenses for multi-line blocks. ([a contributor][])
* [[ref]]([ref]): Fix `Style/StringLiterals` to register offenses on non-ascii strings. ([a contributor][])
* [[ref]]([ref]): Fix `Style/StringLiterals` to register offenses on non-ascii strings. ([a contributor][])
* [[ref]]([ref]): Fix `RedundantBlockCall` to not report calls that pass block arguments, or where the block has been overridden. ([a contributor][])
* [[ref]]([ref]): Return can take many arguments. ([a contributor][])
* [[ref]]([ref]): Fix bug with --auto-gen-config and a file that does not exist. ([a contributor][])
* [[ref]]([ref]): Fix RuboCop crashing when config file contains utf-8 characters and external encoding is not utf-8. ([a contributor][])
* [[ref]]([ref]): Generate 'Exclude' list for the cops with configurable enforced style to `.rubocop_todo.yml` if different styles are used. ([a contributor][])
* [[ref]]([ref]): Make `Rails/UniqBeforePluck` more conservative. ([a contributor][])

### Changes

* [[ref]]([ref]): Make `Style/HashSyntax` configurable to not report hash rocket syntax for symbols ending with ? or ! when using ruby19 style. ([a contributor][])
* [[ref]]([ref]): Let `Style/ClosingParenthesisIndentation` follow `Style/AlignParameters` configuration for method calls. ([a contributor][])
* [[ref]]([ref]): Rename `Style/DeprecatedHashMethods` to `Style/PreferredHashMethods`. ([a contributor][])

## 0.40.0 (2016-05-09)

### New features

* [[ref]]([ref]): `Performance/CaseWhenSplat` can now identify multiple offenses in the same branch and offenses that do not occur as the first argument. ([a contributor][])
* [[ref]]([ref]): `Style/NestedParenthesizedCalls` cop can auto-correct. ([a contributor][])
* `Style/RaiseArgs` cop can auto-correct. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAfterColon` now checks optional keyword arguments. ([a contributor][])
* [[ref]]([ref]): Read command line options from `.rubocop` file and `RUBOCOP_OPTS` environment variable. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineArrayBraceLayout` enforced style is configurable and supports `symmetrical` and `new_line` options. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineHashBraceLayout` enforced style is configurable and supports `symmetrical` and `new_line` options. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineMethodCallBraceLayout` enforced style is configurable and supports `symmetrical` and `new_line` options. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineMethodDefinitionBraceLayout` enforced style is configurable and supports `symmetrical` and `new_line` options. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineArrayBraceLayout` enforced style supports `same_line` option. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineHashBraceLayout` enforced style supports `same_line` option. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineMethodCallBraceLayout` enforced style supports `same_line` option. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineMethodDefinitionBraceLayout` enforced style supports `same_line` option. ([a contributor][])
* [[ref]]([ref]): Add new `Style/EmptyCaseCondition` cop. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Add new `Lint/UselessArraySplat` cop. ([a contributor][])
* [[ref]]([ref]): `Style/Lambda` enforced style supports `literal` option. ([a contributor][])
* [[ref]]([ref]): `Style/Lambda` enforced style supports `lambda` option. ([a contributor][])
* [[ref]]([ref]): Allow `Style/Encoding` to enforce using no encoding comments. ([a contributor][])
* New cop `Rails/UniqBeforePluck` checks that `uniq` is used before `pluck`. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix `Style/ClassAndModuleChildren` for nested classes with explicit superclass. ([a contributor][])
* [[ref]]([ref]): Fix auto-correcting parentheses for predicate methods without space before args. ([a contributor][])
* [[ref]]([ref]): Fix encoding crash on HTML output. ([a contributor][])
* [[ref]]([ref]): `Style/AlignParameters` message was clarified for `with_fixed_indentation` style. ([a contributor][])
* [[ref]]([ref]): Ignore `UnusedBlockArgument` for keyword arguments. ([a contributor][])
* [[ref]]([ref]): Make comment indentation before `)` consistent with comment indentation before `}` or `]`. ([a contributor][])
* [[ref]]([ref]): Fix double reporting/correction of spaces after ternary operator colons (now only reported by `Style/SpaceAroundOperators`, and not `Style/SpaceAfterColon` too). ([a contributor][])
* [[ref]]([ref]): Register an offense for calling `merge!` on a method on a variable inside `each_with_object` in `Performance/RedundantMerge`. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Custom cop changes now bust the cache. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAfterNot` will now register an offense for a receiver that is wrapped in parentheses. ([a contributor][])
* [[ref]]([ref]): Accept `match` without a receiver in `Performance/EndWith`. ([a contributor][])
* [[ref]]([ref]): Accept `match` without a receiver in `Performance/StartWith`. ([a contributor][])
* [[ref]]([ref]): `Lint/NestedMethodDefinition` shouldn't flag methods defined on Structs. ([a contributor][])
* [[ref]]([ref]): Check whether a line is aligned with the following line if the preceding line is not an assignment. ([a contributor][])
* [[ref]]([ref]): Don't let `Lint/UnneededDisable` inspect files that are excluded for the cop. ([a contributor][])
* [[ref]]([ref]): Fix bug when the closing parenthesis is preceded by a newline in array and hash literals in `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UselessAccessModifier` detect conditionally defined methods and correctly handle dynamically defined methods and singleton class methods. ([a contributor][])
* [[ref]]([ref]): Don't add `Style/Alias` offenses for use of `alias` in `instance_eval` blocks, since object instances don't respond to `alias_method`. ([a contributor-][])
* [[ref]]([ref]): Custom cops now show up in --show-cops. ([a contributor][])
* [[ref]]([ref]): Ignore offenses that involve conflicting HEREDOCs in the `Style/Multiline*BraceLayout` cops. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for splat block args in `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Don't auto-correct `a + \` into `a + \\` in `Style/LineEndConcatenation`. ([a contributor][])
* [[ref]]([ref]): Report offenses for `RuntimeError.new(msg)` in `Style/RedundantException`. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAfterComma` now uses `Style/SpaceInsideHashLiteralBraces`'s setting. ([a contributor][])

### Changes

* [[ref]]([ref]): Removed deprecated path matching syntax. ([a contributor][])
* [[ref]]([ref]): Removed deprecation warnings for `rubocop-todo.yml`. ([a contributor][])
* [[ref]]([ref]): Add `define_method` to the default list of `IgnoredMethods` of `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAfterNot` highlights the entire expression instead of just the exclamation mark. ([a contributor][])
* [[ref]]([ref]): Enable `Style/MultilineArrayBraceLayout` and `Style/MultilineHashBraceLayout` with the `symmetrical` style by default. ([a contributor][])
* [[ref]]([ref]): Enable `Style/MultilineMethodCallBraceLayout` and `Style/MultilineMethodDefinitionBraceLayout` with the `symmetrical` style by default. ([a contributor][])
* [[ref]]([ref]): `Style/PredicateName` now ignores the `spec/` directory, since there is a strong convention for using `have_*` and `be_*` helper methods in RSpec. ([a contributor][])

## 0.39.0 (2016-03-27)

### New features

* `Performance/TimesMap` cop can auto-correct. ([a contributor][])
* `Style/ZeroLengthPredicate` cop can auto-correct. ([a contributor][])
* [[ref]]([ref]): `Style/ConditionalAssignment` is now configurable to enforce assignment inside of conditions or to enforce assignment to conditions. ([a contributor][])
* [[ref]]([ref]): `Performance/Detect` and `Performance/Count` have a new configuration `SafeMode` that is defaulted to `true`. These cops have known issues with `Rails` and other ORM frameworks. With this default configuration, these cops will not run if the `Rails` cops are enabled. ([a contributor][])
* `Style/IfUnlessModifierOfIfUnless` cop added. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): `Style/SpaceAroundKeyword` should allow `yield[n]` and `super[n]`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correcting cases in which precedence has changed in `Style/OneLineConditional`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correcting `if-then` in `Style/Next`. ([a contributor][])
* [[ref]]([ref]): `Style/RedundantParentheses` doesn't flag `-(1.method)` or `+(1.method)`, since removing the parentheses would change the meaning of these expressions. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineMethodCallIndentation` doesn't fail when inspecting unary ops which span multiple lines. ([a contributor][])
* [[ref]]([ref]): `Lint/LiteralInInterpolation` doesn't report offenses for iranges and eranges with non-literal endpoints. ([a contributor][])
* [[ref]]([ref]): `Lint/AssignmentInCondition` catches method assignments (like `obj.attr = val`) in a condition. ([a contributor][])
* [[ref]]([ref]): Second solution for possible encoding incompatibility when outputting an HTML report. ([a contributor][])
* [[ref]]([ref]): Fix auto-correcting of `===`, `<=`, and `>=` in `Style/ConditionalAssignment`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correcting of `"#{$!}"` in `Style/SpecialGlobalVars`. ([a contributor][])
* [[ref]]([ref]): Make configuration loading work if `SafeYAML.load` is private. ([a contributor][])

### Changes

* `require:` only does relative includes when it starts with a `.`. ([a contributor][])
* `Style/IfUnlessModifier` does not trigger if the body is another conditional. ([a contributor][])
* [[ref]]([ref]): `Performance/RedundantMerge` will now register an offense inside of `each_with_object`. ([a contributor][])

## 0.38.0 (2016-03-09)

### New features

* `Style/UnlessElse` cop can auto-correct. ([a contributor][])
* [[ref]]([ref]): Add a new public API method, `highlighted_area` to offense. This method returns the range of the highlighted portion of an offense. ([a contributor][])
* `Style/OneLineConditional` cop can auto-correct. ([a contributor][])
* [[ref]]([ref]): `Style/ZeroLengthPredicate` flags code like `array.length < 1`, `1 > array.length`, and so on. ([a contributor][])
* [[ref]]([ref]): `Lint/BlockAlignment` cop can be configured to be stricter. ([a contributor][])
* `Style/Not` is able to auto-correct in cases where parentheses must be added to preserve the meaning of an expression. ([a contributor][])
* `Style/Not` auto-corrects comparison expressions by removing `not` and using the opposite comparison. ([a contributor][])

### Bug fixes

* Add `require 'time'` to `remote_config.rb` to avoid "undefined method \`rfc2822'". ([a contributor][])
* Replace `Rake::TaskManager#last_comment` with `Rake::TaskManager#last_description` for Rake 11 compatibility. ([a contributor][])
* Fix false positive in `Style/TrailingCommaInArguments` & `Style/TrailingCommaInLiteral` cops with consistent_comma style. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Style/SpaceAroundKeyword` for `rescue(...`. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineOperationIndentation` treats operations inside blocks inside other operations correctly. ([a contributor][])
* [[ref]]([ref]): Change `require:` in config to be relative to the `.rubocop.yml` file itself. ([a contributor][])
* [[ref]]([ref]): Handle heredocs in `Style/MultilineLiteralBraceLayout` auto-correct. ([a contributor][])
* [[ref]]([ref]): Handle comments inside arrays in `Style/MultilineArrayBraceLayout` auto-correct. ([a contributor][])
* `Style/TrivialAccessors` allows predicate methods by default. ([a contributor][])
* [[ref]]([ref]): Offenses which occur in the body of a `when` clause with multiple arguments will not be missed. ([a contributor][])
* `Lint/UselessAccessModifier` recognizes method defs inside a `begin` block. ([a contributor][])
* [[ref]]([ref]): `Lint/UselessAccessModifier` recognizes method definitions which are passed as an argument to a method call. ([a contributor][])
* [[ref]]([ref]): `Style/RedundantParentheses` doesn't consider the parentheses in `(!receiver.method arg)` to be redundant, since they might change the meaning of an expression, depending on precedence. ([a contributor][])
* [[ref]]([ref]): `Performance/Casecmp` doesn't flag uses of `downcase`/`upcase` which are not redundant. ([a contributor][])
* [[ref]]([ref]): `Style/FileName` doesn't choke on empty files with spaces in their names. ([a contributor][])
* [[ref]]([ref]): When configured as `ConsistentQuotesInMultiline: true`, `Style/StringLiterals` doesn't error out when inspecting a heredoc with differing indentation across multiple lines. ([a contributor][])
* [[ref]]([ref]): `Style/ConditionalAssignment` behaves correctly when assignment statement uses a character which has a special meaning in a regex. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAroundKeyword` doesn't flag `!super.method`, `!yield.method`, and so on. ([a contributor][])
* [[ref]]([ref]): `Style/Encoding` can remove unneeded encoding comment when auto-correcting with `when_needed` style. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `Rails/Date` when `to_time` is chained with safe method. ([a contributor][])
* [[ref]]([ref]): `Lint/NestedMethodDefinition` allows methods defined inside `Class.new(S)` blocks. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct an unless with a comparison operator. ([a contributor][])
* [[ref]]([ref]): `Style/ClassAndModuleChildren` doesn't flag nested class definitions, where the outer class has an explicit superclass (because such definitions can't be converted to `compact` style). ([a contributor][])
* [[ref]]([ref]): Don't crash when offense messages are read back from cache with `ASCII-8BIT` encoding and output as HTML or JSON. ([a contributor][])
* [[ref]]([ref]): Don't crash when `ENV['HOME']` is undefined. ([a contributor][])
* [[ref]]([ref]): `Style/BlockDelimiters` does not flag blocks delimited by `{}` when a block call is the final value in a hash with implicit braces (one which is the last argument to an outer method call). ([a contributor][])

### Changes

* Update Rake to version 11. ([a contributor][])
* [[ref]]([ref]): Change the offense range for metrics cops to default to `expression` instead of `keyword` (the offense now spans the entire method, class, or module). ([a contributor][])
* [[ref]]([ref]): Change the caching of remote configs to live alongside the parent file. ([a contributor][])
* [[ref]]([ref]): When setting options for Rake task, nested arrays can be used in the `options`, `formatters`, and `requires` arrays. ([a contributor][])
* [[ref]]([ref]): Bump unicode-display_width dependency to >= 1.0.1. ([a contributor][])
* [[ref]]([ref]): `Style/SignalException` does not flag calls to `fail` if a custom method named `fail` is defined in the same file. ([a contributor][])
* [[ref]]([ref]): `Style/FileName` considers file names which contain a ? or ! character to still be "snake case". ([a contributor][])
* [[ref]]([ref]): When auto-correcting, `Lint/UnusedMethodArgument` removes unused block arguments rather than simply prefixing them with an underscore. ([a contributor][])

## 0.37.2 (2016-02-11)

### Bug fixes

* Fix auto-correction of array and hash literals in `Lint/LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Fix missing assets for html formatter. ([a contributor][])
* `Style/RedundantParentheses` catches offenses involving the 2nd argument to a method call without parentheses, if the 2nd argument is a hash. ([a contributor][])
* `Style/RedundantParentheses` catches offenses inside an array literal. ([a contributor][])
* `Style/RedundantParentheses` doesn't flag `method (:arg) {}`, since removing the parentheses would change the meaning of the expression. ([a contributor][])
* `Performance/Detect` doesn't flag code where `first` or `last` takes an argument, as it cannot be transformed to equivalent code using `detect`. ([a contributor][])
* `Style/SpaceAroundOperators` ignores aref assignments. ([a contributor][])
* `Style/RescueModifier` indents code correctly when auto-correcting. ([a contributor][])
* `Style/RedundantMerge` indents code correctly when auto-correcting, even if the corrected hash had multiple keys, and even if the corrected code was indented to start with. ([a contributor][])
* [[ref]]([ref]): `Performance/RedundantMerge` doesn't break code by auto-correcting a `#merge!` call which occurs at tail position in a block. ([a contributor][])

### Changes

* Handle auto-correction of nested interpolations in `Lint/LiteralInInterpolation`. ([a contributor][])
* RuboCop results cache uses different directory names when there are many (or long) CLI options, to avoid a very long path which could cause failures on some filesystems. ([a contributor][])

## 0.37.1 (2016-02-09)

### New features

* [[ref]]([ref]): `Rails/FindEach` cop works with `where.not`. ([a contributor][])
* `Style/MultilineBlockLayout` can correct offenses which involve argument destructuring. ([a contributor][])
* `Style/SpaceAroundKeyword` checks `super` nodes with no args. ([a contributor][])
* `Style/SpaceAroundKeyword` checks `defined?` nodes. ([a contributor][])
* [[ref]]([ref]): `Style/ConditionalAssignment` handles correcting the alignment of `end`. ([a contributor][])

### Bug fixes

* Fix auto-correction of `not` with parentheses in `Style/Not`. ([a contributor][])
* [[ref]]([ref]): RuboCop can inspect `super { ... }` and `super(arg) { ... }`. ([a contributor][])
* [[ref]]([ref]): `Performance/RedundantMerge` doesn't flag calls to `#update`, since many classes have methods by this name (not only `Hash`). ([a contributor][])
* [[ref]]([ref]): `Lint/DuplicateMethods` does not flag method definitions inside dynamic `Class.new` blocks. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAroundKeyword` doesn't flag `yield.method`. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAroundOperators` doesn't flag calls to `#[]`. ([a contributor][])
* [[ref]]([ref]): RuboCop doesn't crash when `AllCops` section in configuration file is empty (rather, it displays a warning as intended). ([a contributor][])
* [[ref]]([ref]): `Style/GuardClause` handles `elsif` clauses correctly. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineBlockLayout` doesn't cause an infinite loop by moving `end` onto the same line as the block args. ([a contributor][])
* [[ref]]([ref]): `Performance/RedundantMatch` doesn't flag calls to `#match` which take a block. ([a contributor][])
* [[ref]]([ref]): `Lint/NestedMethodDefinition` doesn't flag singleton defs which define a method on the value of a local variable. ([a contributor][])
* [[ref]]([ref]): `Style/TrailingUnderscoreVariable` shows recommended code in its offense message. ([a contributor][])
* [[ref]]([ref]): `Style/WordArray` doesn't attempt to inspect strings with invalid encoding, to avoid failing with an encoding error. ([a contributor][])

### Changes

* [[ref]]([ref]): Change the configuration option `when_needed` in `Style/FrozenStringLiteralComment` to add a `frozen_string_literal` comment to all files when the `TargetRubyVersion` is set to 2.3+. ([a contributor][])

## 0.37.0 (2016-02-04)

### New features

* [[ref]]([ref]): New cop `Style/ZeroLengthPredicate` checks for `object.size == 0` and variants, and suggests replacing them with an appropriate `empty?` predicate. ([a contributor][])
* [[ref]]([ref]): Floating headers in HTML output. ([a contributor][])
* Add new `Style/SpaceAroundKeyword` cop. ([a contributor][])
* [[ref]]([ref]): New cop `Style/MultilineHashBraceLayout` checks that the closing brace in a hash literal is symmetrical with respect to the opening brace and the hash elements. ([a contributor][])
* [[ref]]([ref]): New cop `Style/MultilineMethodDefinitionBraceLayout` checks that the closing brace in a method definition is symmetrical with respect to the opening brace and the method parameters. ([a contributor][])
* [[ref]]([ref]): `Performance/Casecmp` can register offenses when `str.downcase` or `str.upcase` are passed to an equality method. ([a contributor][])
* [[ref]]([ref]): New cop `Style/MultilineMethodCallBraceLayout` checks that the closing brace in a method call is symmetrical with respect to the opening brace and the method arguments. ([a contributor][])
* `Style/Semicolon` can auto-correct useless semicolons at the beginning of a line. ([a contributor][])

### Bug fixes

* [[ref]]([ref]): Fix NoMethodError in Style/GuardClause. ([a contributor][])
* [[ref]]([ref]): Also check for Hash#update alias in `Performance/RedundantMerge`. ([a contributor][])
* [[ref]]([ref]): Take frozen string literals into account in `Style/MutableConstant`. ([a contributor][])
* [[ref]]([ref]): Support assignment via `||=` in `Style/MutableConstant`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correcting assignment to a constant in `Style/ConditionalAssignment`. ([a contributor][])
* [[ref]]([ref]): Check for zero return value from `casecmp` in `Performance/casecmp`. ([a contributor][])
* [[ref]]([ref]): Allow `xstr` interpolations in `Lint/LiteralInInterpolation`. ([a contributor][])
* Report a violation when `freeze` is called on a frozen string literal in `Style/RedundantFreeze`. ([a contributor][])
* [[ref]]([ref]): Fix crashing on empty methods with block args in `Performance/RedundantBlockCall`. ([a contributor][])
* `Lint/DuplicateMethods` doesn't crash when `class_eval` is used with an implicit receiver. ([a contributor][])
* [[ref]]([ref]): Fix handling of unary operations in `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): `Style/Next` doesn't crash when auto-correcting modifier `if/unless`. ([a contributor][])
* [[ref]]([ref]): Make specs pass when running on Windows. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Performance/TimesMap` for calling `map` or `collect` on a variable named `times`. ([a contributor][])
* [[ref]]([ref]): Change `Performance/RedundantBlockCall` to respect parentheses usage. ([a contributor][])
* [[ref]]([ref]): Fix caching when using a different JSON gem such as Oj. ([a contributor][])
* [[ref]]([ref]): Change `Lint/NestedMethodDefinition` to respect `Class.new` and `Module.new`. ([a contributor][])
* [[ref]]([ref]): Do not consider assignments to the same variable as useless if later assignments are within a loop. ([a contributor][])
* [[ref]]([ref]): `Style/NestedModifier` adds parentheses around a condition when needed. ([a contributor][])
* [[ref]]([ref]): Fix bug when auto-correcting symbol literals in `Lint/LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): `Performance/Casecmp` can auto-correct case comparison to variables and method calls without error. ([a contributor][])
* [[ref]]([ref]): Fix handling of hash literal as the first argument in `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): Handle byte order mark in `Style/IndentationWidth`, `Style/ElseAlignment`, `Lint/EndAlignment`, and `Lint/DefEndAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix handling of fullwidth characters in some cops. ([a contributor][])
* [[ref]]([ref]): Fix alignment of operands that are part of an assignment in `Style/MultilineOperationIndentation`. ([a contributor][])
* [[ref]]([ref]): Use the config of a related cop whether it's enabled or not. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for constants wrapped in parentheses passed to `rescue` in `Style/RedundantParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix `Style/TrailingCommaInArguments` & `Style/TrailingCommaInLiteral` for inline single element arrays. ([a contributor][])
* [[ref]]([ref]): Allow parentheses after keyword `not` in `Style/MethodCallParentheses`. ([a contributor][])
* [[ref]]([ref]): Allow leading underscores in camel case variable names. ([a contributor][])

### Changes

* Remove `Style/SpaceAfterControlKeyword` and `Style/SpaceBeforeModifierKeyword` as the more generic `Style/SpaceAroundKeyword` handles the same cases. ([a contributor][])
* Handle comparisons with `!=` in `Performance/casecmp`. ([a contributor][])
* [[ref]]([ref]): Do not base `Style/FrozenStringLiteralComment` on the version of Ruby that is running. ([a contributor][])
* [[ref]]([ref]): Change the default style of `Style/SignalException` to `only_raise`. ([a contributor][])

## 0.36.0 (2016-01-14)

### New features

* [[ref]]([ref]): New cop `Lint/RandOne` checks for `rand(1)`, `Kernel.rand(1.0)` and similar calls. Such call are most likely a mistake because they always return `0`. ([a contributor][])
* [[ref]]([ref]): New cop `Performance/DoubleStartEndWith` checks for two `start_with?` (or `end_with?`) calls joined by `||` with the same receiver, like `str.start_with?('x') || str.start_with?('y')` and suggests using one call instead: `str.start_with?('x', 'y')`. ([a contributor][])
* [[ref]]([ref]): New cop `Performance/TimesMap` checks for `x.times.map{}` and suggests replacing them with `Array.new(x){}`. ([a contributor][])
* [[ref]]([ref]): New cop `Lint/NextWithoutAccumulator` finds bare `next` in `reduce`/`inject` blocks which assigns `nil` to the accumulator. ([a contributor][])
* [[ref]]([ref]): Add EnforcedStyle config parameter to IndentArray. ([a contributor][])
* [[ref]]([ref]): Add option `AllowHeredoc` to `Metrics/LineLength`. ([a contributor][])
* [[ref]]([ref]): New cop `Style/ConditionalAssignment` checks for assignment of the same variable in all branches of conditionals and replaces them with a single assignment to the return of the conditional. ([a contributor][])
* [[ref]]([ref]): New cop `Style/IndentAssignment` checks the indentation of the first line of the right-hand-side of a multi-line assignment. ([a contributor][])
* [[ref]]([ref]): Add `IgnoreExecutableScripts` option to `Style/FileName`. ([a contributor][])
* [[ref]]([ref]): New cop `Style/UnneededInterpolation` checks for strings that are just an interpolated expression. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineAssignmentLayout` cop checks for a newline after the assignment operator in a multi-line assignment. ([a contributor][])
* [[ref]]([ref]): `Lint/UselessAccessModifier` can catch more types of useless access modifiers. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/Casecmp` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/RangeInclude` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/RedundantSortBy` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/LstripRstrip` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/StartWith` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/EndWith` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/RedundantMerge` cop. ([a contributor][])
* `Lint/Debugger` cop can now auto-correct offenses. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/RedundantMatch` cop. ([a contributor][])
* [[ref]]([ref]): Add new `Performance/RedundantBlockCall` cop. ([a contributor][])
* [[ref]]([ref]): `Lint/UnneededDisable` can now auto-correct. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/ImplicitStringConcatenation` cop. ([a contributor][])
* Add new `Style/RedundantParentheses` cop. ([a contributor][])
* [[ref]]([ref]): `Style/SpecialGlobalVars` can be configured to use either `use_english_names` or `use_perl_names` styles. ([a contributor][])
* [[ref]]([ref]): New `Style/NestedParenthesizedCalls` cop checks for non-parenthesized method calls nested inside a parenthesized call, like `method1(method2 arg)`. ([a contributor][])
* [[ref]]([ref]): The `--stdin` and `--auto-correct` CLI options can be combined, and if you do so, corrected code is printed to stdout. ([a contributor][])
* `Style/ConditionalAssignment` works on conditionals with a common aref assignment (like `array[index] = val`) or attribute assignment (like `self.attribute = val`). ([a contributor][])
* [[ref]]([ref]): `Style/GuardClause` catches if..else nodes with one branch which terminates the execution of the current scope. ([a contributor][])
* New `Style/IdenticalConditionalBranches` flags `if..else` and `case..when..else` constructs with an identical line at the end of each branch. ([a contributor][])
* [[ref]]([ref]): Add new `Lint/FloatOutOfRange` cop which catches floating-point literals which are too large or too small for Ruby to represent. ([a contributor][])
* `Style/GuardClause` doesn't report offenses in places where correction would make a line too long. ([a contributor][])
* `Lint/DuplicateMethods` can find duplicate method definitions in many more circumstances, even across multiple files; however, it ignores definitions inside `if` or something which could be a DSL method. ([a contributor][])
* A warning is printed if an invalid `EnforcedStyle` is configured. ([a contributor][])
* [[ref]]([ref]): New `Lint/IneffectiveAccessModifier` checks for access modifiers which are erroneously applied to a singleton method, where they have no effect. ([a contributor][])
* [[ref]]([ref]): `Lint/BlockAlignment` aligns block end with splat operator when applied to a splatted method call. ([a contributor][])
* [[ref]]([ref]): Warn if `task.options = %w(--format ...)` is used when configuring `RuboCop::RakeTask`; this should be `task.formatters = ...` instead. ([a contributor][])
* [[ref]]([ref]): `--no-offense-counts` CLI option suppresses the inclusion of offense count lines in auto-generated config. ([a contributor][])
* [[ref]]([ref]): New `AllowForAlignment` config parameter for `Style/SingleSpaceBeforeFirstArg` allows the insertion of extra spaces before the first argument if it aligns it with something on the preceding or following line. ([a contributor][])
* [[ref]]([ref]): `Style/ExtraSpacing` has new `ForceEqualSignAlignment` config parameter which forces = signs on consecutive lines to be aligned, and it can auto-correct. ([a contributor][])
* `Lint/BlockAlignment` aligns block end with unary operators like ~, -, or ! when such operators are applied to the method call taking the block. ([a contributor][])
* [[ref]]([ref]): `Style/Alias` supports both `prefer_alias` and `prefer_alias_method` styles. ([a contributor][])
* [[ref]]([ref]): New `ExpectMatchingDefinition` config parameter for `Style/FileName` makes it check for a class or module definition in each file which corresponds to the file name and path. ([a contributor][])
* [[ref]]([ref]): Add a configuration to `Style/ConditionalAssignment` to check and correct conditionals that contain multiple assignments. ([a contributor][])
* [[ref]]([ref]): Allow `Style/ConditionalAssignment` to correct assignment in ternary operations. ([a contributor][])
* [[ref]]([ref]): Allow `Style/ConditionalAssignment` to correct comparable methods. ([a contributor][])
* [[ref]]([ref]): New cop `Style/MultilineMethodCallIndentation` takes over the responsibility for checking alignment of methods from the `Style/MultilineOperationIndentation` cop. ([a contributor][])
* [[ref]]([ref]): New cop `Style/MultilineArrayBraceLayout` checks that the closing brace in an array literal is symmetrical with respect to the opening brace and the array elements. ([a contributor][])
* [[ref]]([ref]): `Style/WordArray` has both `percent` and `brackets` (which enforces the use of bracketed arrays for strings) styles. ([a contributor][])
* `Style/SpaceAroundOperators` has `AllowForAlignment` config parameter which allows extra spaces on the left if they serve to align the operator with another. ([a contributor][])
* `Style/SymbolArray` has both `percent` and `brackets` (which enforces the user of bracketed arrays for symbols) styles. ([a contributor][])
* [[ref]]([ref]): Entire cop types (or "departments") can be disabled using in .rubocop.yml using config like `Style: Enabled: false`. ([a contributor][])
* [[ref]]([ref]): New `start_of_line` style for `Lint/EndAlignment` aligns a closing `end` keyword with the start of the line where the opening keyword appears. ([a contributor][])
* [[ref]]([ref]): New `Regex` config parameter for `Style/FileName` allows user to provide their own regex for validating file names. ([a contributor][])
* [[ref]]([ref]): New `DefaultFormatter` config parameter can be used to set formatter from within .rubocop.yml. ([a contributor][])
* [[ref]]([ref]): New `WorstOffendersFormatter` prints a list of files with offenses (and offense counts), showing the files with the most offenses first. ([a contributor][])
* New `IfInsideElse` cop catches `if..end` nodes which can be converted into an `elsif` instead, reducing the nesting level. ([a contributor][])
* [[ref]]([ref]): --color CLI option forces color output, even when not printing to a TTY. ([a contributor][])
* [[ref]]([ref]): New `ConsistentQuotesInMultiline` config param for `Style/StringLiterals` forces all literals which are concatenated using \ to use the same quote style. ([a contributor][])
* [[ref]]([ref]): `Style/AccessModifierIndentation`, `Style/CaseIndentation`, `Style/FirstParameterIndentation`, `Style/IndentArray`, `Style/IndentAssignment`, `Style/IndentHash`, `Style/MultilineMethodCallIndentation`, and `Style/MultilineOperationIndentation` all have a new `IndentationWidth` parameter which can be used to override the indentation width from `Style/IndentationWidth`. ([a contributor][])
* Add new `Performance/HashEachMethods` cop. ([a contributor][])
* New cop `Style/FrozenStringLiteralComment` will check for and add the comment `# frozen_string_literal: true` to the top of files. This will help with upgrading to Ruby 3.0. ([a contributor][])

### Bug Fixes

* [[ref]]([ref]): `Style/EmptyLiteral` auto-corrector respects `Style/StringLiterals:EnforcedStyle` config. ([a contributor][])
* [[ref]]([ref]): Make local inherited configuration override configuration loaded from gems. ([a contributor][])
* [[ref]]([ref]): Allow `%Q` for dynamic strings with double quotes inside them. ([a contributor][])
* [[ref]]([ref]): `Style/Next` does not remove comments when auto-correcting. ([a contributor][])
* `Style/Next` handles auto-correction of nested offenses. ([a contributor][])
* `Style/VariableInterpolation` now detects non-numeric regex back references. ([a contributor][])
* `ProgressFormatter` fully respects the `--no-color` switch. ([a contributor][])
* Replace `Time.zone.current` with `Time.current` on `Rails::TimeZone` cop message. ([a contributor][])
* [[ref]]([ref]): `Style/StabbyLambdaParentheses` does not treat method calls named `lambda` as lambdas. ([a contributor][])
* [[ref]]([ref]): Allow comments before an access modifier. ([a contributor][])
* [[ref]]([ref]): `Style/MethodName` doesn't choke on methods which are defined inside methods. ([a contributor][])
* [[ref]]([ref]): `Style/StabbyLambdaParentheses` only checks lambdas in the arrow form. ([a contributor][])
* [[ref]]([ref]): `Lint/NestedMethodDefinition` doesn't register offenses for method definitions inside an eval block (either `instance_eval`, `class_eval`, or `module_eval`). ([a contributor][])
* [[ref]]([ref]): `Style/ParallelAssignment` understands aref and attribute assignments, and doesn't warn if they can't be correctly rearranged into a series of single assignments. ([a contributor][])
* [[ref]]([ref]): `Style/AndOr` doesn't raise an exception when trying to auto-correct `!variable or ...`. ([a contributor][])
* [[ref]]([ref]): `Style/Tab` doesn't register errors for leading tabs which occur inside a string literal (including heredoc). ([a contributor][])
* [[ref]]([ref]): `Style/TrailingComma` incorrectly categorizes single-line hashes in methods calls. ([a contributor][])
* [[ref]]([ref]): `Style/AlignParameters` doesn't crash if it finds nested offenses. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceInsideHashLiteralBraces` doesn't mangle a hash literal which is not surrounded by curly braces, but has another hash literal which does as its first key. ([a contributor][])
* [[ref]]([ref]): `Style/Attr` differentiate between attr_accessor and attr_reader. ([a contributor][])
* `Style/ConditionalAssignment` doesn't crash if it finds a `case` with an empty branch. ([a contributor][])
* [[ref]]([ref]): `Lint/FormatParameterMismatch` understands `%{}` and `%<>` interpolations. ([a contributor][])
* [[ref]]([ref]): `Lint/ParenthesesAsGroupedExpression` ignores calls with multiple arguments, since they are not ambiguous. ([a contributor][])
* [[ref]]([ref]): Remove two vulnerabilities in cache handling. ([a contributor][])
* [[ref]]([ref]): `Lint/UselessAccessModifier` doesn't think that an access modifier applied to `attr_writer` is useless. ([a contributor][])
* [[ref]]([ref]): `Style/ConditionalAssignment` doesn't think that branches using `<<` and `[]=` should be combined. ([a contributor][])
* `CharacterLiteral` auto-corrector now properly corrects `?'`. ([a contributor][])
* [[ref]]([ref]): `Rails/FindEach` doesn't break code which uses `order(...).each`, `limit(...).each`, and so on. ([a contributor][])
* [[ref]]([ref]): `Rails/FindBy` doesn't auto-correct `where(...).first` to `find_by`, since the returned record is often different. ([a contributor][])
* [[ref]]([ref]): `EmacsFormatter` strips newlines out of error messages, if there are any. ([a contributor][])
* [[ref]]([ref]): `Style/RescueEnsureAlignment` works on `rescue` nested inside a `class` or `module` block. ([a contributor][])
* `Lint/BlockAlignment` does not refer to a block terminator as `end` when it is actually `}`. ([a contributor][])
* [[ref]]([ref]): `Lint/FormatParameterMismatch` understands format specifiers with multiple flags. ([a contributor][])
* [[ref]]([ref]): `Style/SpaceAroundOperators` doesn't eat newlines. ([a contributor][])
* [[ref]]([ref]): `Style/AndOr` auto-corrects in cases where parentheses must be added, even inside a nested begin node. ([a contributor][])
* [[ref]]([ref]): `Style/Next` adjusts indentation when auto-correcting, to avoid introducing new offenses. ([a contributor][])
* [[ref]]([ref]): `Style/TrivialAccessors` doesn't flag what appear to be trivial accessor method definitions, if they are nested inside a call to `instance_eval`. ([a contributor][])
* `Style/SymbolArray` doesn't flag arrays of symbols if a symbol contains a space character. ([a contributor][])
* `Style/SymbolArray` can auto-correct offenses. ([a contributor][])
* [[ref]]([ref]): Report when two `rubocop:disable` comments (not the single line kind) for a given cop appear in a file with no `rubocop:enable` in between. ([a contributor][])
* [[ref]]([ref]): `Style/Encoding` can auto-correct files with a blank first line. ([a contributor][])
* [[ref]]([ref]): `Style/SpecialGlobalVariables` generates auto-config correctly. ([a contributor][])
* [[ref]]([ref]): Let `Style/SpaceAroundOperators` leave spacing around `=>` to `Style/AlignHash`. ([a contributor][])
* [[ref]]([ref]): `Style/MethodCallParentheses` doesn't register warnings for `object.()` syntax, since it is handled by `Style/LambdaCall`. ([a contributor][])
* [[ref]]([ref]): `Performance/RedundantMerge` doesn't break code with a modifier `if` when auto-correcting. ([a contributor][])
* `Performance/RedundantMerge` doesn't break code with a modifier `while` or `until` when auto-correcting. ([a contributor][])
* [[ref]]([ref]): `variable` style for `Lint/EndAlignment` is working again. ([a contributor][])
* `Lint/EndAlignment` can auto-correct offenses on the RHS of an assignment to an instance variable, class variable, constant, and so on; previously, it only worked if the LHS was a local variable. ([a contributor][])
* [[ref]]([ref]): `Style/StringReplacement` doesn't break code when auto-correction involves a regex with embedded escapes (like /\n/). ([a contributor][])
* [[ref]]([ref]): `Style/AlignHash` doesn't move a key so far left that it goes onto the previous line (in an attempt to align). ([a contributor][])
* [[ref]]([ref]): `Style/SymbolProc` doesn't break code when auto-correcting a method call with a trailing comma in the argument list. ([a contributor][])
* [[ref]]([ref]): `Style/TrailingCommaInArguments` and `Style/TrailingCommaInLiteral` don't special-case single-item lists in a way which contradicts the documentation. ([a contributor][])
* Fix for remote config files to only load from on http and https URLs. ([a contributor][])
* [[ref]]([ref]): `Style/FileName` doesn't fail on empty files when `ExpectMatchingDefinition` is true. ([a contributor][])
* `Style/RedundantFreeze` registers offences for frozen dynamic symbols. ([a contributor][])
* [[ref]]([ref]): All cops which rely on the `AutoCorrectUnlessChangingAST` module can now auto-correct files which contain `__FILE__`. ([a contributor][])
* [[ref]]([ref]): `Style/ConditionalAssignment` can auto-correct `=~` within a ternary expression. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow non-snake-case file names (e.g. `some-random-script`) for Ruby scripts that have a shebang. ([a contributor][])
* [[ref]]([ref]): `Lint/UnneededDisable` now adds "unknown cop" to messages if cop names in `rubocop:disable` comments are unrecognized, or "did you mean ..." if they are misspelled names of existing cops. ([a contributor][])
* [[ref]]([ref]): `Style/Documentation` considers classes and modules which only define constants to be "namespaces", and doesn't flag them for lack of a documentation comment. ([a contributor][])
* [[ref]]([ref]): Explicitly inheriting configuration from the rubocop gem in .rubocop.yml is not allowed. ([a contributor][])
* [[ref]]([ref]): Output of --auto-gen-config shows content of default config parameters which are Arrays; this is especially useful for SupportedStyles. ([a contributor][])
* [[ref]]([ref]): When auto-correcting on Windows, line endings are not converted to "\r\n" in untouched portions of the source files; corrected portions may use "\n" rather than "\r\n". ([a contributor][])
* New `rake repl` task can be used for experimentation when working on RuboCop. ([a contributor][])
* `Lint/SpaceBeforeFirstArg` cop has been removed, since it just duplicates `Style/SingleSpaceBeforeFirstArg`. ([a contributor][])
* `Style/SingleSpaceBeforeFirstArg` cop has been renamed to `Style/SpaceBeforeFirstArg`, which more accurately reflects what it now does. ([a contributor][])
* `Style/UnneededPercentQ` reports `%q()` strings with what only appears to be an escape, but is not really (there are no escapes in `%q()` strings). ([a contributor][])
* `Performance/StringReplacement`, `Performance\StartWith`, and `Performance\EndWith` more accurately identify code which can be improved. ([a contributor][])
* The `MultiSpaceAllowedForOperators` config parameter for `Style/SpaceAroundOperators` has been removed, as it is made redundant by `AllowForAlignment`. If someone attempts to use it, config validation will fail with a helpful message. ([a contributor][])
* The `RunRailsCops` config parameter in .rubocop.yml is now obsolete. If someone attempts to use it, config validation will fail with a helpful message. ([a contributor][])
* If .rubocop.yml contains configuration for a custom cop, no warning regarding "unknown cop" will be printed. The custom cop must inherit from RuboCop::Cop::Cop, and must be loaded into memory for this to work. ([a contributor][])
* [[ref]]([ref]): If .rubocop.yml exists in the working directory when running --auto-gen-config, any `Exclude` config parameters in .rubocop.yml will be merged into the generated .rubocop_todo.yml. ([a contributor][])
* [[ref]]([ref]): Remove `Rails/DefaultScope` cop. ([a contributor][])
* [[ref]]([ref]): New `TargetRubyVersion` configuration parameter can be used to specify which version of the Ruby interpreter the inspected code is intended to run on. ([a contributor][])
* [[ref]]([ref]): `Style/GuardClause` does not warn about `if` nodes whose condition spans multiple lines. ([a contributor][])
* `Style/EmptyLinesAroundClassBody`, `Style/EmptyLinesAroundModuleBody`, and `Style/EmptyLinesAroundBlockBody` accept an empty body with no blank line, even if configured to `empty_lines` style. This is because the empty lines only serve to provide a break between the header, body, and footer, and are redundant if there is no body. ([a contributor][])
* [[ref]]([ref]): `Style/FirstMethodArgumentLineBreak` handles implicit hash arguments without braces; `Style/FirstHashElementLineBreak` still handles those with braces. ([a contributor][])
* `Style/TrailingComma` has been split into `Style/TrailingCommaInArguments` and `Style/TrailingCommaInLiteral`. ([a contributor][])
* RuboCop returns process exit code 2 if it fails due to bad configuration, bad CLI options, or an internal error. If it runs successfully but finds one or more offenses, it still exits with code 1, as was previously the case. This is helpful when invoking RuboCop programmatically, perhaps from a script. ([a contributor][])

## 0.35.1 (2015-11-10)

### Bug Fixes

* [[ref]]([ref]): Use `Process.uid` rather than `Etc.getlogin` for simplicity and compatibility. ([a contributor][])

## 0.35.0 (2015-11-07)

### New features

* [[ref]]([ref]): New config `ExtraDetails` supports addition of `Details` param to all cops to allow extra details on offense to be displayed. ([a contributor][])
* [[ref]]([ref]): New cop `Style/StabbyLambdaParentheses` will find and correct cases where a stabby lambda's parameters are not wrapped in parentheses. ([a contributor][])
* [[ref]]([ref]): `Style/TrailingUnderscoreVariable` will now register an offense for `*_`. ([a contributor][])
* [[ref]]([ref]): `Style/TrailingUnderscoreVariable` now has a configuration to remove named underscore variables (Defaulted to false). ([a contributor][])
* [[ref]]([ref]): New cop `Performance/FixedSize` will register an offense when calling `length`, `size`, or `count` on statically sized objected (strings, symbols, arrays, and hashes). ([a contributor][])
* New cop `Style/NestedModifier` checks for nested `if`, `unless`, `while` and `until` modifier statements. ([a contributor][])
* [[ref]]([ref]): Add a new `inherit_gem` configuration to inherit a config file from an installed gem [(originally requested in [ref])]([ref]). ([a contributor][])
* Allow `StyleGuide` parameters in local configuration for all cops, so users can add references to custom style guide documents. ([a contributor][])
* `UnusedMethodArgument` cop allows configuration to skip keyword arguments. ([a contributor][])
* [[ref]]([ref]): `Lint/Debugger` cop now checks for `Pry.rescue`. ([a contributor][])
* [[ref]]([ref]): New cop `Style/FirstArrayElementLineBreak` checks for a line break before the first element in a multi-line array. ([a contributor][])
* [[ref]]([ref]): New cop `Style/FirstHashElementLineBreak` checks for a line break before the first element in a multi-line hash. ([a contributor][])
* [[ref]]([ref]): New cop `Style/FirstMethodArgumentLineBreak` checks for a line break before the first argument in a multi-line method call. ([a contributor][])
* [[ref]]([ref]): New cop `Style/FirstMethodParameterLineBreak` checks for a line break before the first parameter in a multi-line method parameter definition. ([a contributor][])
* Add `Rails/PluralizationGrammar` cop, checks for incorrect grammar when using methods like `3.day.ago`, when you should write `3.days.ago`. ([a contributor][])
* [[ref]]([ref]): `Lint/Eval` cop does not warn about "security risk" when eval argument is a string literal without interpolations. ([a contributor][])
* [[ref]]([ref]): `Style/VariableName` cop checks naming style of method parameters. ([a contributor][])
* [[ref]]([ref]): New style `braces_for_chaining` for `Style/BlockDelimiters` cop enforces braces on a multi-line block if its return value is being chained with another method. ([a contributor][])
* `Lint/LiteralInCondition` warns if a symbol or dynamic symbol is used as a condition. ([a contributor][])
* [[ref]]([ref]): `Style/TrailingComma` doesn't add a trailing comma to a multiline method chain which is the only arg to a method call. ([a contributor][])
* `CircularArgumentReference` cop updated to lint for ordinal circular argument references on top of optional keyword arguments. ([a contributor][])
* Added ability to download shared rubocop config files from remote urls. ([a contributor][])
* [[ref]]([ref]): Add `IgnoreEmptyMethods` config parameter for `Lint/UnusedMethodArgument` and `IgnoreEmptyBlocks` config parameter for `Lint/UnusedBlockArgument` cops. ([a contributor][])
* [[ref]]([ref]): `Style/MethodDefParentheses` supports new 'require_no_parentheses_except_multiline' style. ([a contributor][])
* [[ref]]([ref]): `Style/AlignParameters` also checks parameter alignment for method definitions. ([a contributor][])
* [[ref]]([ref]): New `NameWhitelist` configuration parameter for `Style/PredicateName` can be used to suppress errors on known-good predicate names. ([a contributor][])
* `Style/Documentation` recognizes 'Constant = Class.new' as a class definition. ([a contributor][])
* [[ref]]([ref]): Add new 'align_braces' style for `Style/IndentHash`. ([a contributor][])
* `Style/Next` can auto-correct. ([a contributor][])

### Bug Fixes

* [[ref]]([ref]): Handle unary `+` in `ExtraSpacing` cop. ([a contributor][])
* [[ref]]([ref]): Copy default `Exclude` into `Exclude` lists in `.rubocop_todo.yml`. ([a contributor][])
* `Style/IfUnlessModifier` accepts blocks followed by a chained call. ([a contributor][])
* [[ref]]([ref]): Make relative `Exclude` paths in `$HOME/.rubocop_todo.yml` be relative to current directory. ([a contributor][])
* [[ref]]([ref]): Handle auto-correction of empty method when `AllowIfMethodIsEmpty` is `false` in `Style/SingleLineMethods`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for `Style/TrailingUnderscoreVariable` when the underscore variable is preceded by a splat variable. ([a contributor][])
* [[ref]]([ref]): Results should not be stored in the cache if affected by errors (crashes). ([a contributor][])
* [[ref]]([ref]): Avoid reporting space between hash literal keys and values in `Style/ExtraSpacing`. ([a contributor][])
* [[ref]]([ref]): Fix result cache being shared between ruby versions. ([a contributor][])
* [[ref]]([ref]): Fix `ConfigurableNaming#class_emitter_method?` error when handling singleton class methods. ([a contributor][])
* [[ref]]([ref]): Fix Performance/Detect auto-correct to handle rogue newlines. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Performance/StringReplacement` for regex with options. ([a contributor][])
* Fix `Style/UnneededPercentQ` condition for single-quoted literal containing interpolation-like string. ([a contributor][])
* [[ref]]([ref]): Handle `--only Lint/Syntax` and `--except Lint/Syntax` correctly. ([a contributor][])
* [[ref]]([ref]): Handle `case` as an argument correctly in `Lint/EndAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of lines with only whitespace in `Style/IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Performance/Size` for `count` with an argument. ([a contributor][])
* Handle a backslash at the end of a line in `Style/SpaceAroundOperators`. ([a contributor][])
* Don't warn about lack of "leading space" in a =begin/=end comment. ([a contributor][])
* [[ref]]([ref]): In `Lint/FormatParameterMismatch`, don't register an offense if either argument to % is not a literal. ([a contributor][])
* [[ref]]([ref]): `Style/Encoding` will now place the encoding comment on the second line if the first line is a shebang. ([a contributor][])
* `Style/InitialIndentation` cop doesn't error out when a line begins with an integer literal. ([a contributor][])
* [[ref]]([ref]): In `Style/DotPosition`, don't "correct" (and break) a method call which has a line comment (or blank line) between the dot and the selector. ([a contributor][])
* [[ref]]([ref]): `Lint/NonLocalExitFromIterator` does not warn about `return` in a block which is passed to `Module#define_method`. ([a contributor][])
* [[ref]]([ref]): Replace `Rainbow` reference with `Colorizable#yellow`. ([a contributor][])
* [[ref]]([ref]): Display warning if `Style/Copyright` is misconfigured. ([a contributor][])
* [[ref]]([ref]): In `Style/EachWithObject`, don't replace reduce with each_with_object if the accumulator parameter is assigned to in the block. ([a contributor][])
* [[ref]]([ref]): `Lint/UselessAssignment` doesn't erroneously identify assignments in identical if branches as useless. ([a contributor][])
* [[ref]]([ref]): `Style/IfUnlessModifier` cop parenthesizes auto-corrected code when necessary due to operator precedence, to avoid changing its meaning. ([a contributor][])
* [[ref]]([ref]): Make `Lint/UnneededDisable` work with `--auto-correct`. ([a contributor][])
* Default RuboCop cache dir moved to per-user folders. ([a contributor][])
* [[ref]]([ref]): `Style/MethodCallParentheses` doesn't fail on `obj.method ||= func()`. ([a contributor][])
* [[ref]]([ref]): When auto-correcting, `Style/ParallelAssignment` reorders assignment statements, if necessary, to avoid breaking code. ([a contributor][])
* `Style/MultilineOperationAlignment` does not try to align the receiver and selector of a method call if both are on the LHS of an assignment. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow any options with `--auto-gen-config`. ([a contributor][])

## 0.34.2 (2015-09-21)

### Bug Fixes

* [[ref]]([ref]): Fix false positive in `Lint/FormatParameterMismatch` for argument with splat operator. ([a contributor][])
* [[ref]]([ref]): Allow `Lint/FormatParameterMismatch` to be called using `Kernel.format` and `Kernel.sprintf`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense for `Lint/FormatParameterMismatch` when the format string is a variable. ([a contributor][])
* [[ref]]([ref]): `Lint/UnneededDisable` should not report non-`Lint` `rubocop:disable` comments when running `rubocop --lint`. ([a contributor][])
* [[ref]]([ref]): Allow space before values in hash literals in `Style/ExtraSpacing` to avoid correction conflict. ([a contributor][])
* [[ref]]([ref]): Read cache in binary format. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of `Performance/CaseWhenSplat` for percent arrays (`%w`, `%W`, `%i`, and `%I`). ([a contributor][])
* [[ref]]([ref]): Disregard annotation keywords in `Style/CommentAnnotation` if they don't start a comment. ([a contributor][])
* [[ref]]([ref]): Fix bug where `Style/RescueEnsureAlignment` will register an offense for `rescue` and `ensure` on the same line. ([a contributor][])
* [[ref]]([ref]): Refine the offense highlighting for `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Make `Exclude` in `.rubocop_todo.yml` work when running from a subdirectory. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow block-pass in `Style/AutoResourceCleanup`. ([a contributor][])
* [[ref]]([ref]): `Style/Documentation` will exclude test directories by default. ([a contributor][])
* [[ref]]([ref]): Disable `Style/StringMethods` by default. ([a contributor][])

## 0.34.1 (2015-09-09)

### Bug Fixes

* [[ref]]([ref]): Handle methods without parentheses in auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix `File name too long error` when `STDIN` option is provided. ([a contributor][])
* [[ref]]([ref]): Allow block arguments in `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Write to cache with binary encoding to avoid transcoding exceptions in some locales. ([a contributor][])
* [[ref]]([ref]): Fix loading config error when safe yaml is only partially loaded. ([a contributor][])
* [[ref]]([ref]): Allow an explicit receiver (except `Kernel`) in `Style/SignalException`. ([a contributor][])

## 0.34.0 (2015-09-05)

### New features

* [[ref]]([ref]): New cop `Performance/CaseWhenSplat` will identify and rearrange `case` `when` statements that contain a `when` condition with a splat. ([a contributor][])
* New cop `Lint/DuplicatedKey` checks for duplicated keys in hashes, which Ruby 2.2 warns against. ([a contributor][])
* [[ref]]([ref]): Add `SuspiciousParamNames` option to `Style/OptionHash`. ([a contributor][])
* [[ref]]([ref]): `Style/Next` supports more `Enumerable` methods. ([a contributor][])
* [[ref]]([ref]): Add `--list-target-files` option to CLI, which prints the files which will be inspected. ([a contributor][])
* New cop `Style/MutableConstant` checks for assignment of mutable objects to constants. ([a contributor][])
* New cop `Style/RedundantFreeze` checks for usages of `Object#freeze` on immutable objects. ([a contributor][])
* [[ref]]([ref]): New option `--cache` and configuration parameter `AllCops: UseCache` turn result caching on (default) or off. ([a contributor][])
* [[ref]]([ref]): New cop `Style/StringMethods` will check for preferred method `to_sym` over `intern`. ([a contributor][])

### Changes

* [[ref]]([ref]): Allow class emitter methods in `Style/MethodName`. ([a contributor][])
* [[ref]]([ref]): `Style/RescueModifier` can now auto-correct. ([a contributor][])
* [[ref]]([ref]): Allow alignment with a token on the nearest line with same indentation in `Style/ExtraSpacing`. ([a contributor][])
* `Lint/EndAlignment` handles the `case` keyword. ([a contributor][])
* [[ref]]([ref]): Add STDIN support. ([a contributor][])
* [[ref]]([ref]): Files that are excluded from a cop (e.g. using the `Exclude:` config option) are no longer being processed by that cop. ([a contributor][])
* `Rails/ActionFilter` now handles complete list of methods found in the Rails 4.2 [release notes](https://github.com/rails/rails/blob/4115a12da1409c753c747fd4bab6e612c0c6e51a/guides/source/4_2_release_notes.md#notable-changes-1). ([a contributor][])
* [[ref]]([ref]): Change the offense in `Style/Next` to highlight the condition instead of the iteration. ([a contributor][])
* `Style/EmptyLineBetweenDefs` now handles class methods as well. ([a contributor][])
* Improve handling of `super` in `Style/SymbolProc`. ([a contributor][])
* `Style/SymbolProc` is applied to methods receiving arguments. ([a contributor][])
* [[ref]]([ref]): Remove Rainbow monkey patching of String which conflicts with other gems like colorize. ([a contributor][])
* `Style/HashSyntax` is now a bit faster when checking Ruby 1.9 syntax hash keys. ([a contributor][])
* `Lint/DeprecatedClassMethods` is now a whole lot faster. ([a contributor][])
* `Lint/BlockAlignment`, `Style/IndentationWidth`, and `Style/MultilineOperationIndentation` are now quite a bit faster. ([a contributor][])

### Bug Fixes

* [[ref]]([ref]): Fix handing of dynamic widths `Lint/FormatParameterMismatch`. ([a contributor][])
* [[ref]]([ref]): Fix named params (using hash) `Lint/FormatParameterMismatch`. ([a contributor][])
* [[ref]]([ref]): Ignore `super` and `zsuper` nodes in `Style/SymbolProc`. ([a contributor][])
* [[ref]]([ref]): Fix a NPE in `Style/Alias`. ([a contributor][])
* [[ref]]([ref]): Fix a NPE in `Rails/TimeZone`. ([a contributor][])
* [[ref]]([ref]): Fix a NPE in `Rails/Date`. ([a contributor][])
* [[ref]]([ref]): Fix a warning that was thrown when enabling `Style/OptionHash`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of `Style/ParallelAssignment` for nested expressions. ([a contributor][])
* [[ref]]([ref]): Deal with byte order mark in `Style/InitialIndentation`. ([a contributor][])
* [[ref]]([ref]): Handle non-string tokens in `Style/ExtraSpacing`. ([a contributor][])
* [[ref]]([ref]): Handle empty interpolations in `Style/SpaceInsideStringInterpolation`. ([a contributor][])
* [[ref]]([ref]): Do not raise an error in `Style/RescueEnsureAlignment` and `Style/RescueModifier` when processing an excluded file. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Rails/Date` when `Date#to_time` is called with a time zone argument. ([a contributor][])
* Do not register a `Rails/TimeZone` offense when using Time.new safely. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Style/EmptyLineBetweenDefs` when there are only comments between method definitions. ([a contributor][])
* [[ref]]([ref]): `Performance/StringReplacement` can auto-correct replacements with backslash in them. ([a contributor][])
* [[ref]]([ref]): Fix bug in `RuboCop::ConfigLoader.load_file` when `safe_yaml` is required. ([a contributor][])
* [[ref]]([ref]): Configuration `EndAlignment: AlignWith: variable` only applies when the operands of `=` are on the same line. ([a contributor][])
* Fix bug in `Style/IndentationWidth` when `rescue` or `ensure` is preceded by an empty body. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Style/BlockDelimiters` when auto-correcting adjacent braces. ([a contributor][])
* [[ref]]([ref]): Make `rubocop` exit with error when there are only `Lint/UnneededDisable` offenses. ([a contributor][])
* Fix handling of empty parentheses when auto-correcting in `Style/SymbolProc`. ([a contributor][])

## 0.33.0 (2015-08-05)

### New features

* [[ref]]([ref]): New cop `Style/Send` checks for the use of `send` and instead encourages changing it to `BasicObject#__send__` or `Object#public_send` (disabled by default). ([a contributor][])
* [[ref]]([ref]): New cop `Lint/FormatParameterMismatch` checks for a mismatch between the number of fields expected in format/sprintf/% and what was passed to it. ([a contributor][])
* [[ref]]([ref]): Add `space` style for SpaceInsideStringInterpolation. ([a contributor][])
* [[ref]]([ref]): Allow any modifier before `def`, not only visibility modifiers. ([a contributor][])
* [[ref]]([ref]): `--auto-gen-config` now outputs an excluded files list for failed cops (up to a maximum of 15 files). ([a contributor][])
* [[ref]]([ref]): Introduced `--exclude-limit COUNT` to configure how many files `--auto-gen-config` will exclude. ([a contributor][], [a contributor][])
* [[ref]]([ref]): New configuration parameter `AllCops:DisabledByDefault` when set to `true` makes only cops found in user configuration enabled, which makes cop selection *opt-in*. ([a contributor][])
* New cop `Performance/StringReplacement` checks for usages of `gsub` that can be replaced with `tr` or `delete`. ([a contributor][])
* [[ref]]([ref]): New cop `Style/InitialIndentation` checks for indentation of the first non-blank non-comment line in a file. ([a contributor][])
* [[ref]]([ref]): New cop `Style/RescueEnsureAlignment` checks for bad alignment of `rescue` and `ensure` keywords. ([a contributor][])
* New cop `Style/OptionalArguments` checks for optional arguments that do not appear at the end of an argument list. ([a contributor][])
* New cop `Lint/CircularArgumentReference` checks for "circular argument references" in keyword arguments, which Ruby 2.2 warns against. ([a contributor][], [a contributor][])
* [[ref]]([ref]): New cop `Style/OptionHash` checks for option hashes and encourages changing them to keyword arguments (disabled by default). ([a contributor][])

### Changes

* [[ref]]([ref]): `Style/RescueModifier` uses token stream to identify offenses. ([a contributor][])
* Rename `Rails/Date` and `Rails/TimeZone` style names to "strict" and "flexible" and make "flexible" to be default. ([a contributor][])
* [[ref]]([ref]): `Style/ExtraSpacing` is now enabled by default and has a configuration parameter `AllowForAlignment` that is `true` by default, making it allow extra spacing if it's used for alignment purposes. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix `Style/TrivialAccessors` to support AllowPredicates: false. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Style/ParallelAssignment` when assigning from `Module::CONSTANT`. ([a contributor][])
* [[ref]]([ref]): Improve message for `Rails/TimeZone`. ([a contributor][])
* [[ref]]([ref]): Fix bugs in `Rails/Date` and `Rails/TimeZone` when using namespaced Time/Date. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Performance/Detect` when `select` is called on `Enumerable::Lazy`. ([a contributor][])
* [[ref]]([ref]): Fix bug occurring for auto-correction of a misaligned `end` in a file with only one method. ([a contributor][])
* Allow string interpolation segments inside single quoted string literals when double quotes are preferred. ([a contributor][])
* [[ref]]([ref]): Allow `Time.current` when style is "acceptable". ([a contributor][])
* [[ref]]([ref]): Fix bug where `Style/RedundantReturn` auto-corrects returning implicit hashes to invalid syntax. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Style/BlockDelimiters` when a `semantic` expression is used in an array or a range. ([a contributor][])
* [[ref]]([ref]): Allow parentheses in assignment to a variable with the same name as the method's in `Style/MethodCallParentheses`. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/IndentationWidth` when using `private_class_method def self.foo` syntax. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/FirstParameterIndentation` in case of nested offenses. ([a contributor][])
* [[ref]]([ref]): Don't check for trivial accessors in modules. ([a contributor][])
* Add proper punctuation to the end of offense messages, where it is missing. ([a contributor][])
* [[ref]]([ref]): Keep line breaks in place on WordArray auto-correct. ([a contributor][])
* [[ref]]([ref]): Properly correct `Style/PercentLiteralDelimiters` with escape characters in them. ([a contributor][])
* [[ref]]([ref]): Avoid auto-correction corruption in `IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Properly parse code in `Performance/Count` when calling `select..count` in a class that extends an enumerable. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Style/OneLineConditional` which should not raise an offense with an 'if/then/end' statement. ([a contributor][])

## 0.32.1 (2015-06-24)

### New features

* `Debugger` cop now checks catches methods called with arguments. ([a contributor][])

### Bugs fixed

* Make it possible to disable `Lint/UnneededDisable`. ([a contributor][])
* [[ref]]([ref]): Show name of `Lint/UnneededDisable` when `-D/--display-cop-names` is given. ([a contributor][])
* Do not show `Style/NonNilCheck` offenses as corrected when the source code is not modified. ([a contributor][])
* Fix auto-correct in `Style/RedundantReturn` when `return` has no arguments. ([a contributor][])
* [[ref]]([ref]): Fix false positive for `Style/TrailingComma` cop. ([a contributor][])
* [[ref]]([ref]): Avoid auto-correcting two alignment offenses in the same area at the same time. ([a contributor][])
* [[ref]]([ref]): Fix `RedundantBegin` auto-correct issue with comments by doing a smaller correction. ([a contributor][])
* [[ref]]([ref]): Don't count disabled offences if fail-level is auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix Date false positives on variables. ([a contributor][])

### Changes

* [[ref]]([ref]): Improve message for `FirstParameterIndentation`. ([a contributor][])
* [[ref]]([ref]): Allow `Lint/UnneededDisable` to be inline disabled. ([a contributor][])

## 0.32.0 (2015-06-06)

### New features

* Adjust behavior of `TrailingComma` cop to account for multi-line hashes nested within method calls. ([a contributor][])
* [[ref]]([ref]): Display an error and abort the program if input file can't be found. ([a contributor][])
* New cop `SpaceInsideStringInterpolation` checks for spaces within string interpolations. ([a contributor][])
* New cop `NestedMethodDefinition` checks for method definitions inside other methods. ([a contributor][])
* `LiteralInInterpolation` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): New cop `Lint/UnneededDisable` checks for `rubocop:disable` comments that can be removed. ([a contributor][])
* `EmptyElse` cop does auto-correction. ([a contributor][])
* Show reference links when displaying style guide links. ([a contributor][])
* `Debugger` cop now checks for the Capybara debug method `save_screenshot`. ([a contributor][])
* [[ref]]([ref]): `CaseIndentation` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): Do auto-correction one offense at a time (rather than one cop at a time) if there are tabs in the code. ([a contributor][])

### Changes

* Prefer `SpaceInsideBlockBraces` to `SpaceBeforeSemicolon` and `SpaceAfterSemicolon` to avoid an infinite loop when auto-correcting. ([a contributor][])
* [[ref]]([ref]): Move `ParallelAssignment` cop from Performance to Style. ([a contributor][])
* Add `getlocal` to acceptable methods of `Rails/TimeZone`. ([a contributor][])
* [[ref]]([ref]), [[ref]]([ref]): Change offense message for `ClassLength` and `ModuleLength` to match that of `MethodLength`. ([a contributor][])

### Bugs fixed

* Don't count required keyword args when specifying `CountKeywordArgs: false` for `ParameterLists`. ([a contributor][])
* [[ref]]([ref]): Avoid auto-correcting hash with trailing comma into invalid code in `BracesAroundHashParameters`. ([a contributor][])
* [[ref]]([ref]): Do not register an offense in `Performance/Count` when `select` is called with symbols or strings as the parameters. ([a contributor][])
* `Sample` rewritten to properly handle shuffle randomness source, first/last params and non-literal ranges. ([a contributor][])
* [[ref]]([ref]): Modify `ParallelAssignment` to properly auto-correct when the assignment is protected by a modifier statement. ([a contributor][])
* Configure `ParallelAssignment` to work with non-standard `IndentationWidths`. ([a contributor][])
* [[ref]]([ref]): Be careful about comments when auto-correcting in `BracesAroundHashParameters`. ([a contributor][])
* [[ref]]([ref]): Don't report that semicolon separated statements can be converted to modifier form in `IfUnlessModifier` (and don't auto-correct them). ([a contributor][])
* [[ref]]([ref]): Don't search the entire file system when a folder is named `,` (fix for jruby and rbx). ([a contributor][])
* [[ref]]([ref]): Don't warn for `return` from `lambda` block in `NonLocalExitFromIterator`. ([a contributor][])
* [[ref]]([ref]): Ignore sparse and trailing comments in `Style/Documentation`. ([a contributor][])
* [[ref]]([ref]): Handle properly `for` without body in `Style/Next`. ([a contributor][])
* [[ref]]([ref]): Do not auto correct comments that are missing a note. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/AlignHash` when correcting a hash with a splat in it. ([a contributor][])
* [[ref]]([ref]): Allow `Symbol#to_proc` blocks in Performance/Size. ([a contributor][])

## 0.31.0 (2015-05-05)

### New features

* `Rails/TimeZone` emits acceptable methods on a violation when `EnforcedStyle` is `:acceptable`. ([a contributor][])
* Recognize rackup file (config.ru) out of the box. ([a contributor][])
* [[ref]]([ref]): New cop `ModuleLength` checks for overly long module definitions. ([a contributor][])
* New cop `Performance/Count` to convert `Enumerable#select...size`, `Enumerable#reject...size`, `Enumerable#select...count`, `Enumerable#reject...count` `Enumerable#select...length`, and `Enumerable#reject...length` to `Enumerable#count`. ([a contributor][])
* `CommentAnnotation` cop does auto-correction. ([a contributor][])
* New cop `Style/TrailingUnderscoreVariable` to remove trailing underscore variables from mass assignment. ([a contributor][])
* [[ref]]([ref]): New cop `Performance/ParallelAssignment` to avoid usages of unnecessary parallel assignment. ([a contributor][])
* [[ref]]([ref]): `DefEndAlignment` and `EndAlignment` cops do auto-correction. ([a contributor][])
* `IndentationWidth` cop follows the `AlignWith` option of the `DefEndAlignment` cop. ([a contributor][])
* [[ref]]([ref]): New cop `EachWithObjectArgument` checks that `each_with_object` isn't called with an immutable object as argument. ([a contributor][])
* `ArrayJoin` cop does auto-correction. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix bug in `Sample` when calling `#shuffle` with something other than an element selector. ([a contributor][])
* [[ref]]([ref]): `DefEndAlignment` recognizes preceding `private_class_method` or `public_class_method` before `def`. ([a contributor][])
* [[ref]]([ref]): Correct the logic in `AlignHash` for when to ignore a key because it's not on its own line. ([a contributor][])
* [[ref]]([ref]): Fix bug in `Sample` and `FlatMap` that would cause them to report having been auto-corrected when they were not. ([a contributor][])
* [[ref]]([ref]): Fix bug in `UnusedMethodArgument` that would cause them to report having been auto-corrected when they were not. ([a contributor][])
* [[ref]]([ref]): Support only boolean values for `Auto-Correct` configuration parameter, and remove warning for unknown parameter. ([a contributor][])
* [[ref]]([ref]): Fix crash in `TrailingBlankLines` when a file ends with a block comment without final newline. ([a contributor][])
* [[ref]]([ref]): Fix bug where you cannot have nested arrays in the Rake task configuration. ([a contributor][])
* Fix bug in `MultilineTernaryOperator` where it will not register an offense when only the false branch is on a separate line. ([a contributor][])
* Fix crash in `MultilineBlockLayout` when using new lambda literal syntax without parentheses. ([a contributor][])
* [[ref]]([ref]): Fix bugs in `IfUnlessModifier` concerning comments and empty lines. ([a contributor][])
* Fix handling of trailing comma in `SpaceAroundBlockParameters` and `SpaceAfterComma`. ([a contributor][])

## 0.30.1 (2015-04-21)

### Bugs fixed

* [[ref]]([ref]): For assignments with line break after `=`, use `keyword` alignment in `EndAlignment` regardless of configured style. ([a contributor][])
* [[ref]]([ref]): Fix bug where `LiteralInInterpolation` registers an offense for interpolation of `__LINE__`. ([a contributor][])
* [[ref]]([ref]): Fix typo ('strptime' -> 'strftime') in `Rails/TimeZone`. ([a contributor][])
* [[ref]]([ref]): Fix offense message from Rails/TimeZone. ([a contributor][])
* [[ref]]([ref]): Add an explicit error message when config contains an empty section. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `PercentLiteralDelimiters` with no content. ([a contributor][])
* Fix handling of `while` and `until` with assignment in `IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Fix bug in `TrailingComma` that caused `,` in comment to count as a trailing comma. ([a contributor][])
* [[ref]]([ref]): Update 1.9 hash to stop triggering when the symbol is not valid in the 1.9 hash syntax. ([a contributor][])
* [[ref]]([ref]): Require a newer version of `parser` and use its corrected solution for comment association in `Style/Documentation`. ([a contributor][])
* [[ref]]([ref]): Fix bugs in `Sample` that did not account for array selectors with a range and passing random to shuffle. ([a contributor][])
* [[ref]]([ref]): Add more acceptable methods to `Rails/TimeZone` (`utc`, `localtime`, `to_i`, `iso8601` etc). ([a contributor][])
* [[ref]]([ref]): Do not register offenses on non-enumerable select/find_all by `Performance/Detect`. ([a contributor][])
* [[ref]]([ref]): Fix bug in `TrailingBlankLines` that caused a crash for files containing only newlines. ([a contributor][])

## 0.30.0 (2015-04-06)

### New features

* [[ref]]([ref]): Add `line_count_based` and `semantic` styles to the `BlockDelimiters` (formerly `Blocks`) cop. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Set `Offense#corrected?` to `true`, `false`, or `nil` when it was, wasn't, or can't be auto-corrected, respectively. ([a contributor][])
* [[ref]]([ref]): Add command-line switch `--display-style-guide`. ([a contributor][])
* [[ref]]([ref]): Add Rails TimeZone and Date cops. ([a contributor][])
* [[ref]]([ref]): Add ruby19_no_mixed_keys style to `HashStyle` cop. ([a contributor][])
* [[ref]]([ref]): Add `IgnoreClassMethods` option to `TrivialAccessors` cop. ([a contributor][])
* [[ref]]([ref]): The `Style/SpaceAroundOperators` cop now also detects extra spaces around operators. A list of operators that *may* be surrounded by multiple spaces is configurable. ([a contributor][])
* Add auto-correct to `Encoding` cop. ([a contributor][])
* [[ref]]([ref]): `TrailingComma` has a new style `consistent_comma`. ([a contributor][])
* [[ref]]([ref]): Add `empty`, `nil`, and `both` `SupportedStyles` to `EmptyElse` cop. Default is `both`. ([a contributor][])
* [[ref]]([ref]): Add new `MissingElse` cop. Default is to have this cop be disabled. ([a contributor][])
* [[ref]]([ref]): Add support for `# :nodoc` in `Documentation`. ([a contributor][])
* [[ref]]([ref]): Modify `HashSyntax` cop to allow the use of hash rockets for hashes that have symbol values when using ruby19 syntax. ([a contributor][])
* New cop `Style/SymbolLiteral` makes sure you're not using the string within symbol syntax unless it's needed. ([a contributor][])
* [[ref]]([ref]): Auto-Correct can be turned off on a specific cop via the configuration. ([a contributor][])
* New cop `Style/AutoResourceCleanup` suggests the use of block taking versions of methods that do resource cleanup. ([a contributor][])
* [[ref]]([ref]): `WhileUntilModifier` cop does auto-correction. ([a contributor][])
* New cop `Performance/ReverseEach` to convert `reverse.each` to `reverse_each`. ([a contributor][])
* [[ref]]([ref]): `IfUnlessModifier` cop does auto-correction. ([a contributor][])
* New cop `Performance/Detect` to detect usage of `select.first`, `select.last`, `find_all.first`, and `find_all.last` and convert them to use `detect` instead. ([a contributor][], [a contributor][])
* [[ref]]([ref]): New cop `NonLocalExitFromIterator` checks for misused `return` in block. ([a contributor][])
* New cop `Performance/Size` to convert calls to `count` on `Array` and `Hash` to `size`. ([a contributor][])
* New cop `Performance/Sample` to convert usages of `shuffle.first`, `shuffle.last`, and `shuffle[Fixnum]` to `sample`. ([a contributor][])
* New cop `Performance/FlatMap` to convert `Enumerable#map...Array#flatten` and `Enumerable#collect...Array#flatten` to `Enumerable#flat_map`. ([a contributor][])
* [[ref]]([ref]): New cop `ClosingParenthesisIndentation` checks the indentation of hanging closing parentheses. ([a contributor][])
* New Rails cop `FindBy` identifies usages of `where.first` and `where.take`. ([a contributor][])
* New Rails cop `FindEach` identifies usages of `all.each`. ([a contributor][])
* [[ref]]([ref]): `IndentationConsistency` is now configurable with the styles `normal` and `rails`. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix crash when reporting offenses of `MissingElse` cop. ([a contributor][])
* [[ref]]([ref]): Fix stack overflow with JRuby and Windows 8, during initial config validation. ([a contributor][])
* [[ref]]([ref]): Ignore methods with a `blockarg` in `TrivialAccessors`. ([a contributor][])
* [[ref]]([ref]): Always read the html output template using utf-8. ([a contributor][])
* [[ref]]([ref]): Ignore symbol keys like `:"string"` in `HashSyntax`. ([a contributor][])
* Handle explicit `begin` blocks in `Lint/Void`. ([a contributor][])
* Handle symbols in `Lint/Void`. ([a contributor][])
* [[ref]]([ref]): Fix bug with `--auto-gen-config` and `SpaceInsideBlockBraces`. ([a contributor][])
* Correct issues with whitespace around multi-line lambda arguments. ([a contributor][])
* [[ref]]([ref]): Fix handling of similar-looking blocks in `BlockAlignment`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct in `Lambda` when a new multi-line lambda is used as an argument. ([a contributor][])
* [[ref]]([ref]): Fix bug that would include hidden directories implicitly. ([a contributor][])
* [[ref]]([ref]): Fix bug in `LiteralInInterpolation` and `AssignmentInCondition`. ([a contributor][])
* [[ref]]([ref]): Handle trailing space in `LineEndConcatenation` auto-correct. ([a contributor][])
* [[ref]]([ref]): Escape offending code lines output by the HTML formatter in case they contain markup. ([a contributor][])
* [[ref]]([ref]): No inspection of text that follows `__END__`. ([a contributor][])
* Fix comment detection in `Style/Documentation`. ([a contributor][])
* [[ref]]([ref]): Fix handling of `binding` calls in `UnusedBlockArgument` and `UnusedMethodArgument`. ([a contributor][])

### Changes

* [[ref]]([ref]): `UnneededPercentX` renamed to `CommandLiteral`. The cop can be configured to enforce using either `%x` or backticks around command literals, or using `%x` around multi-line commands and backticks around single-line commands. The cop ignores heredoc commands. ([a contributor][])
* [[ref]]([ref]): Removed the `MaxSlashes` configuration option for `RegexpLiteral`. Instead, the cop can be configured to enforce using either `%r` or slashes around regular expressions, or using `%r` around multi-line regexes and slashes around single-line regexes. ([a contributor][])
* [[ref]]([ref]): The default exclusion of hidden directories has been optimized for speed. ([a contributor][])
* [[ref]]([ref]): `Style/TrivialAccessors` now requires matching names by default. ([a contributor][])

## 0.29.1 (2015-02-13)

### Bugs fixed

* [[ref]]([ref]): Use Parser functionality rather than regular expressions for matching comments in `FirstParameterIndentation`. ([a contributor][])
* [[ref]]([ref]): Raise the correct exception if the configuration file is malformed. ([a contributor][])
* [[ref]]([ref]): Skip `SpaceAroundBlockParameters` when lambda has no argument. ([a contributor][])
* [[ref]]([ref]): Handle exception assignments in `UselessSetterCall`. ([a contributor][])
* [[ref]]([ref]): Don't search the entire file system when a folder is named `,`. ([a contributor][])

## 0.29.0 (2015-02-05)

### New features

* [[ref]]([ref]): Add `--except` option for disabling cops on the command line. ([a contributor][])
* [[ref]]([ref]): Add auto-correct from `EvenOdd` cop. ([a contributor][])
* [[ref]]([ref]): `Debugger` cop now checks for the Capybara debug methods `save_and_open_page` and `save_and_open_screenshot`. ([a contributor][])
* [[ref]]([ref]): Implement auto-correction for Rails/ReadWriteAttribute cop. ([a contributor][])
* [[ref]]([ref]): Add `AllCops/DisplayCopNames` configuration option for showing cop names in reports, like `--display-cop-names`. ([a contributor][])
* [[ref]]([ref]): `Lambda` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): Support namespaces, e.g. `Lint`, in the arguments to `--only` and `--except`. ([a contributor][])
* [[ref]]([ref]): `SelfAssignment` cop does auto-correction. ([a contributor][])
* Add auto-correct to `RedundantException`. ([a contributor][])
* [[ref]]([ref]): New cop `StructInheritance` checks for inheritance from Struct.new. ([a contributor][])
* [[ref]]([ref]): New cop `DuplicateMethods` points out duplicate method name in class and module. ([a contributor][])
* [[ref]]([ref]): New cop `FirstParameterIndentation` checks the indentation of the first parameter in a method call. ([a contributor][])
* [[ref]]([ref]): New cop `SpaceAroundBlockParameters` checks the spacing inside and after block parameters pipes. ([a contributor][])

### Changes

* [[ref]]([ref]): Abort when auto-correct causes an infinite loop. ([a contributor][])
* Options `-e`/`--emacs` and `-s`/`--silent` are no longer recognized. Using them will now raise an error. ([a contributor][])
* [[ref]]([ref]): Let `--fail-level A` cause exit with error if all offenses are auto-corrected. ([a contributor][])
* [[ref]]([ref]): Add argument handling to `MultilineBlockLayout`. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix `PerlBackrefs` cop auto-corrections to not raise. ([a contributor][])
* [[ref]]([ref]): Fix bug where `Style/EmptyLinesAroundAccessModifier` interfered with `Style/EmptyLinesAroundBlockBody` when there is and access modifier at the beginning of a block. ([a contributor][])
* Handle element assignment in `Lint/AssignmentInCondition`. ([a contributor][])
* [[ref]]([ref]): Fix `EmptyLinesAroundAccessModifier` incorrectly finding a violation inside method calls with names identical to an access modifier. ([a contributor][])
* Fix bug concerning `Exclude` properties inherited from a higher directory level. ([a contributor][])
* [[ref]]([ref]): Fix crashing `--auto-correct --only IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Fix false negative for typical string formatting examples. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fail with a meaningful error if the configuration file is malformed. ([a contributor][])
* Fix bug where `auto_correct` Rake tasks does not take in the options specified in its parent task. ([a contributor][])
* [[ref]]([ref]): Handle comments within concatenated strings in `LineEndConcatenation`. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Make auto-correct `BracesAroundHashParameter` leave the correct number of spaces. ([a contributor][])
* [[ref]]([ref]): Don't print `[Corrected]` when auto-correction was avoided in `Style/Semicolon`. ([a contributor][])
* [[ref]]([ref]): Fix assignment-related auto-correction for `BlockAlignment`. ([a contributor][])
* [[ref]]([ref]): Exit with exit code 1 if there were errors ("crashing" cops). ([a contributor][])
* [[ref]]([ref]): Avoid auto-correcting `Hash.new` to `{}` when braces would be interpreted as a block. ([a contributor][])
* [[ref]]([ref]): Don't check parameters inside `[]` in `MultilineOperationIndentation`. ([a contributor][])
* [[ref]]([ref]): Ignore class methods in `Rails/Delegate`. ([a contributor][])
* [[ref]]([ref]): Fix `@example` warnings in Yard Doc documentation generation. ([a contributor][])
* [[ref]]([ref]): Fix bug in file inclusion when running from another directory. ([a contributor][])
* [[ref]]([ref]): Don't print `[Corrected]` when auto-correction was avoided in `TrivialAccessors`. ([a contributor][])
* [[ref]]([ref]): Allow `expand_path` on `inherit_from` in `.rubocop.yml`. ([a contributor][])
* [[ref]]([ref]): Check that class method names actually match the name of the containing class/module in `Style/ClassMethods`. ([a contributor][])

## 0.28.0 (2014-12-10)

### New features

* [[ref]]([ref]): New cop `ExtraSpacing` points out unnecessary spacing in files. ([a contributor][])
* New cop `EmptyLinesAroundBlockBody` provides same functionality as the EmptyLinesAround(Class|Method|Module)Body but for blocks. ([a contributor][])
* New cop `Style/EmptyElse` checks for empty `else`-clauses. ([a contributor][])
* [[ref]]([ref]): New `--only-guide-cops` and `AllCops/StyleGuideCopsOnly` options that will only enforce cops that link to a style guide. ([a contributor][])

### Changes

* [[ref]]([ref]): New style `context_dependent` for `Style/BracesAroundHashParameters` looks at preceding parameter to determine if braces should be used for final parameter. ([a contributor][])
* [[ref]]([ref]): Excluding directories on the top level is now done earlier, so that these file trees are not searched, thus saving time when inspecting projects with many excluded files. ([a contributor][])
* [[ref]]([ref]): When running with `--auto-correct`, only offenses *that cannot be corrected* will result in a non-zero exit code. ([a contributor][])
* [[ref]]([ref]): Allow sprockets directive comments (starting with `#=`) in `Style/LeadingCommentSpace`. ([a contributor][])

### Bugs fixed

* Fix `%W[]` auto corrected to `%w(]`. ([a contributor][])
* Fix Style/ElseAlignment Cop to find the right parent on def/rescue/else/ensure/end. ([a contributor][])
* [[ref]]([ref]): *(fix again)* `Style/StringLiterals` cop stays away from strings inside interpolated expressions. ([a contributor][])
* [[ref]]([ref]): Correct the logic used by `Style/Blocks` and other cops to determine if an auto-correction would alter the meaning of the code. ([a contributor][])
* [[ref]]([ref]): Handle the case in `MultilineOperationIndentation` where instances of both correct style and unrecognized (plain wrong) style are detected during an `--auto-gen-config` run. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct in `SymbolProc` when there are multiple offenses on the same line. ([a contributor][])
* [[ref]]([ref]): Handle parenthesis around the condition in `--auto-correct` for `NegatedWhile`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct of code like `#$1` in `PerlBackrefs`. ([a contributor][])
* Fix auto-correct of code like `#$:` in `SpecialGlobalVars`. ([a contributor][])
* [[ref]]([ref]): Allow leading underscore for unused parameters in `SingleLineBlockParams`. ([a contributor][])
* [[ref]]([ref]): Handle `elsif` + `else` in `ElseAlignment`. ([a contributor][])
* [[ref]]([ref]): Multiline string with both `<<` and `\` caught by `Style/LineEndConcatenation` cop. ([a contributor][])
* [[ref]]([ref]): Ignore procs in `SymbolProc`. ([a contributor][])
* [[ref]]([ref]): `Style/MultilineOperationIndentation` doesn't recognize assignment to array/hash element. ([a contributor][])

## 0.27.1 (2014-11-08)

### Changes

* [[ref]]([ref]): Remove auto-correct from `RescueException` cop. ([a contributor][])
* [[ref]]([ref]): `AllCops/Include` configuration parameters are only taken from the project `.rubocop.yml` and files it inherits from, not from `.rubocop.yml` files in subdirectories. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Handle lambda calls without a selector in `MultilineOperationIndentation`. ([a contributor][])
* [[ref]]([ref]): Files in hidden directories, i.e. ones beginning with dot, can now be selected through configuration, but are still not included by default. ([a contributor][])
* [[ref]]([ref]): String literals concatenated with backslashes are now handled correctly by `StringLiteralsInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Fix handling of `begin/rescue/else/end` in `ElseAlignment`. ([a contributor][])
* [[ref]]([ref]): Support empty elsif branches in `MultilineIfThen`. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Allow a newline in `SpaceInsideRangeLiteral`. ([a contributor][])

## 0.27.0 (2014-10-30)

### New features

* [[ref]]([ref]): New cop `ElseAlignment` checks alignment of `else` and `elsif` keywords. ([a contributor][])
* [[ref]]([ref]): New cop `MultilineOperationIndentation` checks indentation/alignment of binary operations if they span more than one line. ([a contributor][])
* [[ref]]([ref]): New cop `Metrics/AbcSize` checks the ABC metric, based on assignments, branches, and conditions. ([a contributor][], [a contributor][])
* [[ref]]([ref]): `WordArray` is now configurable with the `WordRegex` option. ([a contributor][])
* [[ref]]([ref]): New cop `Style/StringLiteralsInInterpolation` checks quotes inside interpolated expressions in strings. ([a contributor][])
* [[ref]]([ref]): `Style/IndentationWidth` is now configurable with the `Width` option. ([a contributor][])
* [[ref]]([ref]): Include `.opal` files by default. ([a contributor][])
* [[ref]]([ref]): Three new `Style` cops, `EmptyLinesAroundMethodBody` , `EmptyLinesAroundClassBody` , and `EmptyLinesAroundModuleBody` replace the `EmptyLinesAroundBody` cop. ([a contributor][])

### Changes

* [[ref]]([ref]): Disabled `Style/CollectionMethods` by default. ([a contributor][])

### Bugs fixed

* `AlignHash` no longer skips multiline hashes that contain some elements on the same line. ([a contributor][])
* [[ref]]([ref]): `BracesAroundHashParameters` no longer cleans up whitespace in auto-correct, as these extra corrections are likely to interfere with other cops' corrections. ([a contributor][])
* [[ref]]([ref]): Guard against `Blocks` cop introducing syntax errors in auto-correct. ([a contributor][])
* [[ref]]([ref]): To eliminate interference, auto-correction is now done by one cop at a time, with saving and re-parsing in between. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `FormatString`. ([a contributor][])
* [[ref]]([ref]): Make `--out` to create parent directories. ([a contributor][])
* Refine HTML formatter. ([a contributor][])
* [[ref]]([ref]): Handle specially Java primitive type references in `ColonMethodCall`. ([a contributor][])

## 0.26.1 (2014-09-18)

### Bugs fixed

* [[ref]]([ref]): Fix problem in `SpaceInsideParens` with detecting space inside parentheses used for grouping expressions. ([a contributor][])
* [[ref]]([ref]): Restrict URI schemes permitted by `LineLength` when `AllowURI` is enabled. ([a contributor][])
* [[ref]]([ref]): Handle `eql?` and `equal?` in `OpMethod`. ([a contributor][])
* [[ref]]([ref]): Fix crash in `Style/SymbolProc` cop when the block calls a method with no explicit receiver. ([a contributor][])

## 0.26.0 (2014-09-03)

### New features

* New formatter `HTMLFormatter` generates a html file with a list of files with offences in them. ([a contributor][])
* New cop `SpaceInsideRangeLiteral` checks for spaces around `..` and `...` in range literals. ([a contributor][])
* New cop `InfiniteLoop` checks for places where `Kernel#loop` should have been used. ([a contributor][])
* New cop `SymbolProc` checks for places where a symbol can be used as proc instead of a block. ([a contributor][])
* `UselessAssignment` cop now suggests a variable name for possible typos if there's a variable-ish identifier similar to the unused variable name in the same scope. ([a contributor][])
* `PredicateName` cop now has separate configurations for prefixes that denote predicate method names and predicate prefixes that should be removed. ([a contributor][])
* [[ref]]([ref]): `Tab` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `MultilineIfThen` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `DotPosition` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `SpaceBeforeFirstArg` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): Handle `module_function` in `Style/AccessModifierIndentation` and `Style/EmptyLinesAroundAccessModifier`. ([a contributor][])

### Changes

* [[ref]]([ref]): Use utf-8 as default encoding for inspected files. ([a contributor][])
* [[ref]]([ref]): `Style/Encoding` is no longer a no-op on Ruby 2.x. It's also disabled by default, as projects not supporting 1.9 don't need to run it. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Do not report `%W` literals with special escaped characters in `UnneededCapitalW`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `VariableName`. ([a contributor][])
* [[ref]]([ref]): Fix false negative in `UselessAssignment` when there's a reference for the variable in an exclusive branch. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of `RedundantBegin` cop deletes new line. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of indented expressions in `PercentLiteralDelimiters`. ([a contributor][])
* [[ref]]([ref]): `BracesAroundHashParameters` auto-correction removes whitespace around content inside braces. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `AndOr` when enforced style is `conditionals`. ([a contributor][])
* Handle post-conditional `while` and `until` in `AndOr` when enforced style is `conditionals`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `FormatString`. ([a contributor][])
* [[ref]]([ref]): Allow missing blank line for EmptyLinesAroundAccessModifier if next line closes a block. ([a contributor][])

## 0.25.0 (2014-08-15)

### New features

* [[ref]]([ref]): Allow AndOr cop to auto-correct by adding method call parenthesis. ([a contributor][])
* [[ref]]([ref]): Add EnforcedStyle option to cop `AndOr` to restrict it to conditionals. ([a contributor][])
* [[ref]]([ref]): New cop `PercentQLiterals` checks if use of `%Q` and `%q` matches configuration. ([a contributor][])
* [[ref]]([ref]): New cop `BarePercentLiterals` checks if usage of `%()` or `%Q()` matches configuration. ([a contributor][])
* [[ref]]([ref]): New cop `MultilineBlockLayout` checks if a multiline block has an expression on the same line as the start of the block. ([a contributor][])
* [[ref]]([ref]): `Style::EmptyLinesAroundAccessModifier` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): New cop `PerceivedComplexity` is similar to `CyclomaticComplexity`, but reports when methods have a high complexity for a human reader. ([a contributor][])
* `Debugger` cop now checks for `binding.pry_remote`. ([a contributor][])
* [[ref]]([ref]): Add `MinBodyLength` option to `Next` cop. ([a contributor][])
* [[ref]]([ref]): `TrailingComma` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): New cop `BlockEndNewline` checks if the end statement of a multiline block is on its own line. ([a contributor][])
* [[ref]]([ref]): `BlockAlignment` cop does auto-correction. ([a contributor][])

### Changes

* [[ref]]([ref]): New namespace `Metrics` created and some `Style` cops moved there. ([a contributor][])
* Drop support for Ruby 1.9.2 in accordance with [the end of the security maintenance extension](https://www.ruby-lang.org/en/news/01-07-2014/eol-for-1-8-7-and-1-9-2/). ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix `PercentLiteralDelimiters` auto-correct indentation error. ([a contributor][])
* [[ref]]([ref]): Fix false positive for new lambda syntax in `SpaceInsideBlockBraces`. ([a contributor][])
* [[ref]]([ref]): Fix error at anonymous keyword splat arguments in some variable cops. ([a contributor][])
* Fix false positive in `UnneededPercentQ` for `/%Q(something)/`. ([a contributor][])
* Fix `SpacesInsideBrackets` for `Hash#[]` calls with spaces after left bracket. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `UnneededPercentQ` for `%Q(\t")`. ([a contributor][])
* Fix false positive in `UnneededPercentQ` for heredoc strings with `%q`/`%Q`. ([a contributor][])
* [[ref]]([ref]): Don't destroy code in `AlignHash` auto-correct. ([a contributor][])
* [[ref]]([ref]): Don't report bad alignment for `end` or `}` in `BlockAlignment` if it doesn't begin its line. ([a contributor][])
* [[ref]]([ref]): Don't permanently change yamler as it can affect other apps. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `Output` cop. ([a contributor][])
* [[ref]]([ref]): Ignore block-pass in `TrailingComma`. ([a contributor][])
* [[ref]]([ref]): Compare without context in `Auto-CorrectUnlessChangingAST`. ([a contributor][])
* [[ref]]([ref]): Handle regexp and backtick literals in `VariableInterpolation`. ([a contributor][])

## 0.24.1 (2014-07-03)

### Bugs fixed

* [[ref]]([ref]): Fix `--auto-correct` crash in `AlignParameters`. ([a contributor][])
* [[ref]]([ref]): Fix `--auto-correct` crash in `IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Avoid suggesting underscore-prefixed name for unused keyword arguments and auto-correcting in that way. ([a contributor][])
* [[ref]]([ref]): Validate `--only` arguments later when all cop names are known. ([a contributor][])
* [[ref]]([ref]), [[ref]]([ref]): Fix crash in `LineLength` cop when `AllowURI` option is enabled. ([a contributor][])
* [[ref]]([ref]): Fix crash on empty body branches in a loop in `Next` cop. ([a contributor][])

## 0.24.0 (2014-06-25)

### New features

* [[ref]]([ref]): Support square bracket setters in `UselessSetterCall`. ([a contributor][])
* [[ref]]([ref]): `UnneededCapitalW` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): New cop `DefEndAlignment` takes over responsibility for checking alignment of method definition `end`s from `EndAlignment`, and is configurable. ([a contributor][])
* [[ref]]([ref]): New cop `ClassCheck` enforces consistent use of `is_a?` or `kind_of?`. ([a contributor][])
* [[ref]]([ref]): New cop `SpaceBeforeComma` detects spaces before a comma. ([a contributor][])
* [[ref]]([ref]): New cop `SpaceBeforeSemicolon` detects spaces before a semicolon. ([a contributor][])
* [[ref]]([ref]): New cop `UnneededPercentQ` checks for usage of the `%q`/`%Q` syntax when `''` or `""` would do. ([a contributor][])
* [[ref]]([ref]): Add `AllowURI` option (enabled by default) to `LineLength` cop. ([a contributor][])

### Changes

* Unused block local variables (`obj.each { |arg; this| }`) are now handled by `UnusedBlockArgument` cop instead of `UselessAssignment` cop. ([a contributor][])
* [[ref]]([ref]): Clarify in the message from `TrailingComma` that a trailing comma is never allowed for lists where some items share a line. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Handle `reduce/inject` with no arguments in `EachWithObject`. ([a contributor][])
* [[ref]]([ref]): Handle `while/until` with no body in `Next`. ([a contributor][])
* Fix a false positive in `UselessSetterCall` for setter call on a local variable that contains a non-local object. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction of floating-point numbers. ([a contributor][])
* [[ref]]([ref]): Fix checking of `begin`..`end` structures, blocks, and parenthesized expressions in `IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): More rigid conditions for when `attr` is considered an offense. ([a contributor][])
* [[ref]]([ref]): Fix handling of parameters spanning multiple lines in `TrailingComma`. ([a contributor][])
* [[ref]]([ref]): Fix handling of ternary op conditions in `ParenthesesAroundCondition`. ([a contributor][])
* [[ref]]([ref]): WordArray checks arrays with special characters. ([a contributor][])
* Fix a false positive against `return` in a loop in `Next` cop. ([a contributor][])
* [[ref]]([ref]): Support `rescue`/`else`/`ensure` bodies in `IndentationWidth`. ([a contributor][])
* Fix false positive for aligned list of values after `when` in `IndentationWidth`. ([a contributor][])

## 0.23.0 (2014-06-02)

### New features

* [[ref]]([ref]): `BlockComments` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `TrivialAccessors` cop auto-corrects class-level accessors. ([a contributor][])
* [[ref]]([ref]): New cop `InlineComment` checks for inline comments. ([a contributor][])
* [[ref]]([ref]): Add checking and auto-correction of right brackets in `IndentArray` and `IndentHash`. ([a contributor][])

### Changes

* [[ref]]([ref]): Add optional namespace prefix to cop names: `Style/LineLength` instead of `LineLength` in config files, `--only` argument, `--show-cops` output, and `# rubocop:disable`. ([a contributor][])
* [[ref]]([ref]): More strict limits on when to require trailing comma. ([a contributor][])
* Renamed `Rubocop` module to `RuboCop`. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix `--auto-gen-config` bug with `RegexpLiteral` where only the last file's results would be used. ([a contributor][])
* [[ref]]([ref]): Fix `EachWithObject` with modifier if as body. ([a contributor][])
* [[ref]]([ref]): Fix `EachWithObject` with single method call as body. ([a contributor][])
* Avoid the warning about ignoring syck YAML engine from JRuby. ([a contributor][])
* [[ref]]([ref]): Fix problem in `EndOfLine` with reading non-UTF-8 encoded files. ([a contributor][])
* [[ref]]([ref]): Fix `Next` to ignore super nodes. ([a contributor][])
* [[ref]]([ref]): Don't auto-correct indentation in scopes that contain block comments (`=begin`..`=end`). ([a contributor][])
* [[ref]]([ref]): Support setter calls in safe assignment in `ParenthesesAroundCondition`. ([a contributor][])
* [[ref]]([ref]): Correct handling of documentation vs annotation comment. ([a contributor][])
* [[ref]]([ref]): Never write invalid ruby to a file in auto-correct. ([a contributor][])
* [[ref]]([ref]): Don't change indentation of heredoc strings in auto-correct. ([a contributor][])
* [[ref]]([ref]): Handle conditions with modifier ops in them in `ParenthesesAroundCondition`. ([a contributor][])

## 0.22.0 (2014-05-20)

### New features

* [[ref]]([ref]): New cop `CommentIndentation` checks indentation of comments. ([a contributor][])
* Add new cop `EachWithObject` to prefer `each_with_object` over `inject` or `reduce`. ([a contributor][])
* [[ref]]([ref]): New Cop `Next` check for conditions at the end of an iteration and propose to use `next` instead. ([a contributor][])
* The `GuardClause` cop now also looks for unless and it is configurable how many lines the body of an if / unless needs to have to not be ignored. ([a contributor][])
* [[ref]]([ref]): New cop `UnneededPercentX` checks for `%x` when backquotes would do. ([a contributor][])
* Add auto-correct to `UnusedBlockArgument` and `UnusedMethodArgument` cops. ([a contributor][])
* [[ref]]([ref]): New cop `SpaceBeforeComment` checks for missing space between code and a comment on the same line. ([a contributor][])
* [[ref]]([ref]): New option `-F`/`--fail-fast` inspects files in modification time order and stop after the first file with offenses. ([a contributor][])
* Add optional `require` directive to `.rubocop.yml` to load custom ruby files. ([a contributor][])

### Changes

* `NonNilCheck` offense reporting and auto-correct are configurable to include semantic changes. ([a contributor][])
* The parameters `AllCops/Excludes` and `AllCops/Includes` with final `s` only give a warning and don't halt `rubocop` execution. ([a contributor][])
* The `GuardClause` cop is no longer ignoring a one-line body by default - see configuration. ([a contributor][])
* [[ref]]([ref]): Rename `rubocop-todo.yml` file to `.rubocop_todo.yml`. ([a contributor][])
* [[ref]]([ref]): Adjust default max line length to 80. ([a contributor][])

### Bugs fixed

* Allow assignment in `AlignParameters` cop. ([a contributor][])
* Fix `Void` and `SpaceAroundOperators` for short call syntax `lambda.()`. ([a contributor][])
* Fix `Delegate` for delegation with assignment or constant. ([a contributor][])
* [[ref]]([ref]): Avoid duplicate reporting when code moves around due to `--auto-correct`. ([a contributor][])
* [[ref]]([ref]): Handle strings like `__FILE__` in `LineEndConcatenation`. ([a contributor][])
* [[ref]]([ref]): Fix LineEndConcatenation to handle chained concatenations. ([a contributor][])
* [[ref]]([ref]): Fix auto-correct for `NegatedIf` when the condition has parentheses around it. ([a contributor][])
* Fix `AlignParameters` `with_fixed_indentation` for multi-line method calls. ([a contributor][])
* Fix problem that appears in some installations when reading empty YAML files. ([a contributor][])
* [[ref]]([ref]): A Cop will no longer auto-correct a file that's excluded through an `Exclude` setting in the cop's configuration. ([a contributor][])
* Fix paths in `Exclude` config section not being recognized on Windows. ([a contributor][])
* [[ref]]([ref]): Fix ClassAndModuleChildren for classes with a single method. ([a contributor][])

## 0.21.0 (2014-04-24)

### New features

* [[ref]]([ref]): New cop `UnneededCapitalW` checks for `%W` when interpolation not necessary and `%w` would do. ([a contributor][])
* [[ref]]([ref]): New cop `UnderscorePrefixedVariableName` checks for `_`-prefixed variables that are actually used. ([a contributor][])
* [[ref]]([ref]): New cop `UnusedMethodArgument` checks for unused method arguments. ([a contributor][])
* [[ref]]([ref]): New cop `UnusedBlockArgument` checks for unused block arguments. ([a contributor][])
* [[ref]]([ref]): `RedundantBegin` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `RescueException` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `TrivialAccessors` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): Add `AllowDSLWriters` options to `TrivialAccessors`. ([a contributor][])
* [[ref]]([ref]): Let the `Debugger` cop check for forgotten calls to byebug. ([a contributor][])
* [[ref]]([ref]): Configuration format deprecation warnings include the path to the problematic config file. ([a contributor][])
* [[ref]]([ref]): Add EnforcedStyle config option to TrailingBlankLines. ([a contributor][])
* Add `auto_correct` task to Rake integration. ([a contributor][])
* [[ref]]([ref]): The `--only` option can take a comma-separated list of cops. ([a contributor][])
* New Rails cop `Delegate` that checks for delegations that could be replaced by the `delegate` method. ([a contributor][])
* Add configuration to `Encoding` cop to only enforce encoding comment if there are non ASCII characters. ([a contributor][])

### Changes

* Removed `FinalNewline` cop as its check is now performed by `TrailingBlankLines`. ([a contributor][])
* [[ref]]([ref]): Pattern matching with `Dir#[]` for config parameters added. ([a contributor][])

### Bugs fixed

* Update description on `LineEndConcatenation` cop. ([a contributor][])
* [[ref]]([ref]): Fix regression in `IndentationWidth` handling method calls. ([a contributor][])
* [[ref]]([ref]): Fix `EndAlignment` not handling element assignment correctly. ([a contributor][])
* [[ref]]([ref]): Fix `IndentationWidth` not handling element assignment correctly. ([a contributor][])
* [[ref]]([ref]): Do not report `[Corrected]` in `--auto-correct` mode if correction wasn't done. ([a contributor][])
* [[ref]]([ref]): Fix bug when running RuboCop with `-c .rubocop.yml`. ([a contributor][])
* [[ref]]([ref]): Fix infinite correction in `IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): When `--lint` is used together with `--only`, all lint cops are run in addition to the given cops. ([a contributor][])
* [[ref]]([ref]): Fix handling of file paths for matching against `Exclude` property when `rubocop .` is called. ([a contributor][])
* [[ref]]([ref]): Support modifier (e.g., `private`) and `def` on the same line (Ruby >= 2.1) in `IndentationWidth`. ([a contributor][])
* [[ref]]([ref]): Fix `--auto-gen-config` logic for `RegexpLiteral`. ([a contributor][])
* [[ref]]([ref]): Do not report any offenses for the contents of an empty file. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `ConditionPosition` regarding statement modifiers. ([a contributor][])
* [[ref]]([ref]): Fix handling of strings nested in `dstr` nodes. ([a contributor][])

## 0.20.1 (2014-04-05)

### Bugs fixed

* [[ref]]([ref]): Fixed `UselessAccessModifier` not handling `attr_*` correctly. ([a contributor][])
* `NegatedIf` properly handles negated `unless` condition. ([a contributor][])
* `NegatedWhile` properly handles negated `until` condition. ([a contributor][])
* [[ref]]([ref]): Do not disable the `Syntax` cop in output from `--auto-gen-config`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction interference problem between `SpaceAfterComma` and other cops. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction bug in `NilComparison`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction bug in `NonNilCheck`. ([a contributor][])
* [[ref]]([ref]): Handle implicit receiver in `StringConversionInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Apply `ClassMethods` check only on `class`/`module` bodies. ([a contributor][])
* [[ref]]([ref]): Fix SpaceBeforeFirstArg cop for multiline argument and exclude assignments. ([a contributor][])
* [[ref]]([ref]): `Blocks` cop avoids auto-correction if it would introduce a semantic change. ([a contributor][])
* [[ref]]([ref]): Allow non-nil checks that are the final expressions of predicate method definitions in `NonNilCheck`. ([a contributor][])
* [[ref]]([ref]): Allow space + comment inside parentheses, braces, and square brackets. ([a contributor][])

## 0.20.0 (2014-04-02)

### New features

* New cop `GuardClause` checks for conditionals that can be replaced by guard clauses. ([a contributor][])
* New cop `EmptyInterpolation` checks for empty interpolation in double-quoted strings. ([a contributor][])
* [[ref]]([ref]): Make `LineEndConcatenation` cop `<<` aware. ([a contributor][])
* [[ref]]([ref]): New option `--fail-level` changes minimum severity for exit with error code. ([a contributor][])
* [[ref]]([ref]): New option `--force-exclusion` forces excluding files specified in the configuration `Exclude` even if they are explicitly passed as arguments. ([a contributor][])
* `VariableInterpolation` cop does auto-correction. ([a contributor][])
* `Not` cop does auto-correction. ([a contributor][])
* `ClassMethods` cop does auto-correction. ([a contributor][])
* `StringConversionInInterpolation` cop does auto-correction. ([a contributor][])
* `NilComparison` cop does auto-correction. ([a contributor][])
* `NonNilComparison` cop does auto-correction. ([a contributor][])
* `NegatedIf` cop does auto-correction. ([a contributor][])
* `NegatedWhile` cop does auto-correction. ([a contributor][])
* New lint cop `SpaceBeforeFirstArg` checks for space between the method name and the first argument in method calls without parentheses. ([a contributor][])
* New style cop `SingleSpaceBeforeFirstArg` checks that no more than one space is used between the method name and the first argument in method calls without parentheses. ([a contributor][])
* New formatter `disabled_lines` displays cops and line ranges disabled by inline comments. ([a contributor][])
* New cop `UselessAccessModifiers` checks for access modifiers that have no effect. ([a contributor][])

### Changes

* [[ref]]([ref]): `FileName` accepts multiple extensions. ([a contributor][])
* `AllCops/Excludes` and `AllCops/Includes` were renamed to `AllCops/Exclude` and `AllCops/Include` for consistency with standard cop params. ([a contributor][])
* Extract `NonNilCheck` cop from `NilComparison`. ([a contributor][])
* Renamed `FavorJoin` to `ArrayJoin`. ([a contributor][])
* Renamed `FavorUnlessOverNegatedIf` to `NegatedIf`. ([a contributor][])
* Renamed `FavorUntilOverNegatedWhile`to `NegatedWhile`. ([a contributor][])
* Renamed `HashMethods` to `DeprecatedHashMethods`. ([a contributor][])
* Renamed `ReadAttribute` to `ReadWriteAttribute` and extended it to check for uses of `write_attribute`. ([a contributor][])
* Add experimental support for Ruby 2.2 (development version) by falling back to Ruby 2.1 parser. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fixed `BlockNesting` not auto-generating correctly. ([a contributor][])
* [[ref]]([ref]): Fixed a NPE in `LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Fixed a NPE in `StringConversionInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Make sure `Include` and `Exclude` paths in a `.rubocop.yml` are interpreted as relative to the directory of that file. ([a contributor][])
* [[ref]]([ref]): Fixed a false positive in `LiteralInInterpolation`. ([a contributor][])
* [[ref]]([ref]): Handle properly multiple `rescue` clauses in `SignalException`. ([a contributor][])
* [[ref]]([ref]): Do a deep merge of hashes when overriding default configuration in a `.rubocop.yml` file. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `LineEndConcatenation` for `%` string literals. ([a contributor][])
* [[ref]]([ref]): Handle top-level constant resolution in `DeprecatedClassMethods` (e.g. `::File.exists?`). ([a contributor][])
* [[ref]]([ref]): Fixed rdoc error during gem installation. ([a contributor][])
* The `--only` option now enables the given cop in case it is disabled in configuration. ([a contributor][])
* Fix path resolution so that the default exclusion of `vendor` directories works. ([a contributor][])
* [[ref]]([ref]): Fixed hanging while auto correct for `SpaceAfterComma` and `SpaceInsideBrackets`. ([a contributor][])
* [[ref]]([ref]): Don't avoid auto-correction in `HashSyntax` when there is missing space around operator. ([a contributor][])
* Fixed handling of floats in `NumericLiterals`. ([a contributor][])
* [[ref]]([ref]): Let `--auto-gen-config` overwrite an existing `rubocop-todo.yml` file instead of asking the user to remove it. ([a contributor][])
* [[ref]]([ref]): Allow `_other` as well as `other` in `OpMethod`. ([a contributor][])

## 0.19.1 (2014-03-17)

### Bugs fixed

* [[ref]]([ref]): Fix --auto-gen-config for `NumericLiterals` so MinDigits is correct. ([a contributor][])
* [[ref]]([ref]): Fix --auto-gen-config for `RegexpLiteral` so we don't generate illegal values for `MaxSlashes`. ([a contributor][])
* Fix the name of the `Include` param in the default config of the Rails cops. ([a contributor][])
* [[ref]]([ref]): Blacklist `Rakefile`, `Gemfile` and `Capfile` by default in the `FileName` cop. ([a contributor][])
* [[ref]]([ref]): Handle `separator` style hashes in `IndentHash`. ([a contributor][])
* Fix a bug where multiple cli options that result in exit can be specified at once (e.g. `-vV`, `-v --show-cops`). ([a contributor][])
* [[ref]]([ref]): Fix a false positive for `LiteralInCondition` when the condition is non-primitive array. ([a contributor][])

## 0.19.0 (2014-03-13)

### New features

* New cop `FileName` makes sure that source files have snake_case names. ([a contributor][])
* New cop `DeprecatedClassMethods` checks for deprecated class methods. ([a contributor][])
* New cop `StringConversionInInterpolation` checks for redundant `Object#to_s` in string interpolation. ([a contributor][])
* New cop `LiteralInInterpolation` checks for interpolated string literals. ([a contributor][])
* New cop `SelfAssignment` checks for places where the self-assignment shorthand should have been used. ([a contributor][])
* New cop `DoubleNegation` checks for uses of `!!`. ([a contributor][])
* New cop `PercentLiteralDelimiters` enforces consistent usage of `%`-literal delimiters. ([a contributor][])
* New Rails cop `ActionFilter` enforces the use of `_filter` or `_action` action filter methods. ([a contributor][])
* New Rails cop `ScopeArgs` makes sure you invoke the `scope` method properly. ([a contributor][])
* Add `with_fixed_indentation` style to `AlignParameters` cop. ([a contributor][])
* Add `IgnoreLastArgumentHash` option to `AlignHash` cop. ([a contributor][])
* [[ref]]([ref]): `SingleLineMethods` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `Semicolon` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `EmptyLineBetweenDefs` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `IndentationWidth` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `IndentationConsistency` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): New formatter `fuubar` displays a progress bar and shows details of offenses as soon as they are detected. ([a contributor][])
* [[ref]]([ref]): New cop `IndentHash` checks the indentation of the first key in multi-line hash literals. ([a contributor][])
* [[ref]]([ref]): New cop `IndentArray` checks the indentation of the first element in multi-line array literals. ([a contributor][])
* [[ref]]([ref]): Now excludes files in `vendor/**` by default. ([a contributor][])
* [[ref]]([ref]): `IfUnlessModifier` and `WhileUntilModifier` supports `MaxLineLength`, which is independent of `LineLength` parameter `Max`. ([a contributor][])
* [[ref]]([ref]): New cop `ClassAndModuleChildren` checks the style of children definitions at classes and modules: nested / compact. ([a contributor][])

### Changes

* [[ref]]([ref]): Add printing total count when `rubocop --format offences`. ([a contributor][])
* Remove `Ignore` param from the Rails `Output` cop. The standard `Exclude/Include` should be used instead. ([a contributor][])
* Renamed `FavorSprintf` to `FormatString` and made it configurable. ([a contributor][])
* Renamed `Offence` to `Offense`. ([a contributor][])
* Use `offense` in all messages instead of `offence`. ([a contributor][])
* For indentation of `if`/`unless`/`while`/`until` bodies when the result is assigned to a variable, instead of supporting two styles simultaneously, `IndentationWidth` now supports one style of indentation at a time, specified by `EndAlignment`/`AlignWith`. ([a contributor][])
* Renamed `Style` param of `DotPosition` cop to `EnforcedStyle`. ([a contributor][])
* Add `length` value to locations of offense in JSON formatter. ([a contributor][])
* `SpaceAroundBlockBraces` cop replaced by `SpaceBeforeBlockBraces` and `SpaceInsideBlockBraces`. ([a contributor][])
* `SpaceAroundEqualsInParameterDefault` cop is now configurable with the `EnforcedStyle` option. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Fix auto-correction interference problem between `MethodDefParentheses` and other cops. ([a contributor][])
* [[ref]]([ref]): Fix handling of modifier keywords with required parentheses in `ParenthesesAroundCondition`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive with operator assignments in a loop (including `begin..rescue..end` with `retry`) in `UselessAssignment`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for heredocs with blank lines in them in `EmptyLines`. ([a contributor][])
* Auto-correction is now more robust and less likely to die because of `RangeError` or "clobbering". ([a contributor][])
* Offenses always reported in order of position in file, also during `--auto-correct` runs. ([a contributor][])
* Fix problem with `[Corrected]` tag sometimes missing in output from `--auto-correct` runs. ([a contributor][])
* Fix message from `EndAlignment` cop when `AlignWith` is `keyword`. ([a contributor][])
* Handle `case` conditions in `LiteralInCondition`. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `DotPosition` when enforced style is set to `trailing`. ([a contributor][])
* Handle properly dynamic strings in `LineEndConcatenation`. ([a contributor][])
* [[ref]]([ref]): Fix auto-correction interference problem between `BracesAroundHashParameters` and `SpaceInsideHashLiteralBraces`. ([a contributor][])
* Fix bug in auto-correction of alignment so that only space can be removed. ([a contributor][])
* Fix bug in `IndentationWidth` auto-correction so it doesn't correct things that `IndentationConsistency` should correct. ([a contributor][])
* [[ref]]([ref]): Fix bug in `RegexpLiteral` concerning `--auto-gen-config`. ([a contributor][])
* [[ref]]([ref]): Fix bug in `--show-cops` that made it print the default configuration rather than the current configuration. ([a contributor][])
* [[ref]]([ref]): Fix a bug where single line `rubocop:disable` comments with indentations were treated as multiline cop disabling comments. ([a contributor][])
* Fix a bug where `rubocop:disable` comments with a cop name including `all` (e.g. `MethodCallParentheses`) were disabling all cops. ([a contributor][])
* Fix a bug where string and regexp literals including `# rubocop:disable` were confused with real comments. ([a contributor][])
* [[ref]]([ref]): Fix bug in `PercentLiteralDelimiters` concerning auto-correct of regular expressions with interpolation. ([a contributor][])

## 0.18.1 (2014-02-02)

### Bugs fixed

* Remove double reporting in `EmptyLinesAroundBody` of empty line inside otherwise empty class/module/method that caused crash in auto-correct. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `LineEndConcatenation`. ([a contributor][])
* [[ref]]([ref]): Fix `Documentation` cop so that a comment followed by an empty line and then a class definition is not considered to be class documentation. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `ParenthesesAroundCondition` when the parentheses are actually required. ([a contributor][])
* [[ref]]([ref]): Fix problem with back-and-forth auto-correction in `AccessModifierIndentation`. ([a contributor][])
* [[ref]]([ref]): Fix false positive on `%w` arrays in `TrailingComma`. ([a contributor][])
* [[ref]]([ref]): Fix false positive in `AlignHash` for single line hashes. ([a contributor][])

## 0.18.0 (2014-01-30)

### New features

* [[ref]]([ref]): New cop `RequireParentheses` checks for method calls without parentheses together with a boolean operator indicating that a mistake about precedence may have been made. ([a contributor][])
* [[ref]]([ref]): `WordArray` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `Proc` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `AccessModifierIndentation` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): Rake task now supports `requires` and `options`. ([a contributor][])
* [[ref]]([ref]): New cop `EndLineConcatenation` checks for string literal concatenation with `+` at line end. ([a contributor][])

### Changes

* [[ref]]([ref]): Support Rainbow gem both 1.99.x and 2.x. ([a contributor][])
* [[ref]]([ref]): Relax `json` requirement to `>= 1.7.7`. ([a contributor][])
* [[ref]]([ref]): `Include/Exclude` supports relative globbing to some extent. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Handle heredocs in `TrailingComma`. ([a contributor][])
* Guide for contributors now points to correct issues page. ([a contributor][])

## 0.17.0 (2014-01-25)

### New features

* New cop `ConditionPosition` checks for misplaced conditions in expressions like `if/unless/when/until`. ([a contributor][])
* New cop `ElseLayout` checks for odd arrangement of code in the `else` branch of a conditional expression. ([a contributor][])
* [[ref]]([ref]): Support Ruby 1.9.2 until June 2014. ([a contributor][])
* [[ref]]([ref]): Improve `rubocop-todo.yml` with comments about offence count, configuration parameters, and auto-correction support. ([a contributor][])
* Add new command-line flag `-D/--display-cop-names` to trigger the display of cop names in offence messages. ([a contributor][])
* [[ref]]([ref]): `NumericLiterals` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): New cop `TrailingComma` checks for comma after the last item in a hash, array, or method call parameter list. ([a contributor][])

### Changes

* [[ref]]([ref]): Extracted a new cop `AmbiguousOperator` from `Syntax` cop. It checks for ambiguous operators in the first argument of a method invocation without parentheses. ([a contributor][])
* Extracted a new cop `AmbiguousRegexpLiteral` from `Syntax` cop. It checks for ambiguous regexp literals in the first argument of a method invocation without parentheses. ([a contributor][])
* Extracted a new cop `UselessElseWithoutRescue` from `Syntax` cop. It checks for useless `else` in `begin..end` without `rescue`. ([a contributor][])
* Extracted a new cop `InvalidCharacterLiteral` from `Syntax` cop. It checks for invalid character literals with a non-escaped whitespace character (e.g. `? `). ([a contributor][])
* Removed `Syntax` cop from the configuration. It no longer can be disabled and it reports only invalid syntax offences. ([a contributor][])
* [[ref]]([ref]): Output from `rubocop --show-cops` now looks like a YAML configuration file. The `--show-cops` option takes a comma separated list of cops as optional argument. ([a contributor][])
* New cop `IndentationConsistency` extracted from `IndentationWidth`, which has checked two kinds of offences until now. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Support Windows paths on command-line. ([a contributor][])
* [[ref]]([ref]): Disable terminal ANSI escape sequences when a formatter's output is not a TTY. ([a contributor][])
* [[ref]]([ref]): BracesAroundHashParameters auto-correction broken with trailing comma. ([a contributor][])
* [[ref]]([ref]): When `EndAlignment` has configuration `AlignWith: variable`, it now handles `@@a = if ...` and `a, b = if ...`. ([a contributor][])
* `SpaceAroundOperators` now reports an offence for `@@a=0`. ([a contributor][])
* [[ref]]([ref]): Fix error on operator assignments in top level scope in `UselessAssignment`. ([a contributor][])
* Fix a bug where some offences were discarded when any cop that has specific target file path (by `Include` or `Exclude` under each cop configuration) had run. ([a contributor][])
* [[ref]]([ref]): Accept colons denoting required keyword argument (a new feature in Ruby 2.1) without trailing space in `SpaceAfterColon`. ([a contributor][])
* The `--no-color` option works again. ([a contributor][])
* [[ref]]([ref]): Fixed a regression in the auto-correction logic of `MethodDefParentheses`. ([a contributor][])
* Inspected projects that lack a `.rubocop.yml` file, and therefore get their configuration from RuboCop's `config/default.yml`, no longer get configuration from RuboCop's `.rubocop.yml` and `rubocop-todo.yml`. ([a contributor][])
* [[ref]]([ref]): `EndAlignment` now handles for example `private def some_method`, which is allowed in Ruby 2.1. It requires `end` to be aligned with `private`, not `def`, in such cases. ([a contributor][])
* [[ref]]([ref]): Any new offences created by `--auto-correct` are now handled immediately and corrected when possible, so running `--auto-correct` once is enough. ([a contributor][])
* [[ref]]([ref]): Auto-correction conflict between `EmptyLinesAroundBody` and `TrailingWhitespace` resolved. ([a contributor][])
* `ParenthesesAroundCondition` no longer crashes on parentheses around the condition in a ternary if. ([a contributor][])
* [[ref]]([ref]): Fix a false positive in `StringLiterals`. ([a contributor][])

## 0.16.0 (2013-12-25)

### New features

* [[ref]]([ref]): `BracesAroundHashParameters` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `ParenthesesAroundCondition` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `EmptyLines` cop does auto-correction. ([a contributor][])
* New Rails cop `DefaultScope` ensures `default_scope` is called properly with a block argument. ([a contributor][])
* All cops now support the `Include` param, which specifies the files on which they should operate. ([a contributor][])
* All cops now support the `Exclude` param, which specifies the files on which they should not operate. ([a contributor][])
* [[ref]]([ref]): `IndentationWidth` cop now detects inconsistent indentation between lines that should have the same indentation. ([a contributor][])
* [[ref]]([ref]): `EmptyLinesAroundBody` cop does auto-correction. ([a contributor][])
* [[ref]]([ref]): `Alias` cop does auto-correction. ([a contributor][])
* Rake task now support setting formatters. ([a contributor][])
* [[ref]]([ref]): `CaseIndentation` cop is now configurable with parameters `IndentWhenRelativeTo` and `IndentOneStep`. ([a contributor][])
* [[ref]]([ref]): `For` cop is now configurable to enforce either `each` (default) or `for`. ([a contributor][])
* [[ref]]([ref]): `EndAlignment` cop is now configurable for alignment with `keyword` (default) or `variable`. ([a contributor][])
* Allow to overwrite the severity of a cop with the new `Severity` param. ([a contributor][])
* New cop `FlipFlop` checks for flip flops. ([a contributor][])
* [[ref]]([ref]): Introduced `MethodDefParentheses` to allow for requiring either parentheses or no parentheses in method definitions. Replaces `DefWithoutParentheses`. ([a contributor][])
* [[ref]]([ref]): Generation of parameter values (i.e., not only `Enabled: false`) in `rubocop-todo.yml` by the `--auto-gen-config` option is now supported for some cops. ([a contributor][])
* New cop `AccessorMethodName` checks accessor method names for non-idiomatic names like `get_attribute` and `set_attribute`. ([a contributor][])
* New cop `PredicateName` checks the names of predicate methods for non-idiomatic names like `is_something`, `has_something`, etc. ([a contributor][])
* Support Ruby 2.1 with Parser 2.1. ([a contributor][])

### Changes

* Removed `SymbolNames` as it was generating way too many false positives. ([a contributor][])
* Renamed `ReduceArguments` to `SingleLineBlockParams` and made it configurable. ([a contributor][])

### Bugs fixed

* Handle properly heredocs in `StringLiterals` cop. ([a contributor][])
* Fix `SpaceAroundOperators` to not report missing space around operator for `def self.method *args`. ([a contributor][])
* Properly handle `['AllCops']['Includes']` and `['AllCops']['Excludes']` when passing config via `-c`. ([a contributor][], [a contributor][])
* [[ref]]([ref]): Fix crash when loading an empty config file. ([a contributor][])
* Fix `DotPosition` cop with `trailing` style for method calls on same line. ([a contributor][])
* [[ref]]([ref]): Fix counting of slashes in complicated regexps in `RegexpLiteral` cop. ([a contributor][])
* [[ref]]([ref]): Fix bug in auto-correct that changes `each{ |x|` to `each d o |x|`. ([a contributor][])
* [[ref]]([ref]): Stop searching for configuration files above the work directory of the isolated environment when running specs. ([a contributor][])
* Fix error on implicit match conditionals (e.g. `if /pattern/; end`) in `MultilineIfThen`. ([a contributor][])
* [[ref]]([ref]): Handle properly method arguments in `RedundantSelf`. ([a contributor][])
* [[ref]]([ref]): Allow `self.Foo` in `RedundantSelf` cop. ([a contributor][])
* [[ref]]([ref]): Fix crash in `EndOfLine` that occurs when default encoding is `US_ASCII` and an inspected file has non-ascii characters. ([a contributor][])
* [[ref]]([ref]): Accept oneline while when condition has local variable assignment. ([a contributor][])
* Fix auto-correct for `MethodDefParentheses` when parentheses are required. ([a contributor][])

## 0.15.0 (2013-11-06)

### New features

* New cop `Output` checks for calls to print, puts, etc. in Rails. ([a contributor][])
* New cop `EmptyLinesAroundBody` checks for empty lines around the bodies of class, method and module definitions. ([a contributor][])
* `LeadingCommentSpace` cop does auto-correction. ([a contributor][])
* `SpaceAfterControlKeyword` cop does auto-correction. ([a contributor][])
* `SpaceAfterColon` cop does auto-correction. ([a contributor][])
* `SpaceAfterComma` cop does auto-correction. ([a contributor][])
* `SpaceAfterSemicolon` cop does auto-correction. ([a contributor][])
* `SpaceAfterMethodName` cop does auto-correction. ([a contributor][])
* `SpaceAroundBlockBraces` cop does auto-correction. ([a contributor][])
* `SpaceAroundEqualsInParameterDefault` cop does auto-correction. ([a contributor][])
* `SpaceAroundOperators` cop does auto-correction. ([a contributor][])
* `SpaceBeforeModifierKeyword` cop does auto-correction. ([a contributor][])
* `SpaceInsideHashLiteralBraces` cop does auto-correction. ([a contributor][])
* `SpaceInsideBrackets` cop does auto-correction. ([a contributor][])
* `SpaceInsideParens` cop does auto-correction. ([a contributor][])
* `TrailingWhitespace` cop does auto-correction. ([a contributor][])
* `TrailingBlankLines` cop does auto-correction. ([a contributor][])
* `FinalNewline` cop does auto-correction. ([a contributor][])
* New cop `CyclomaticComplexity` checks the cyclomatic complexity of methods against a configurable max value. ([a contributor][])
* [[ref]]([ref]): New parameter `EnforcedStyleForEmptyBraces` with values `space` and `no_space` (default) added to `SpaceAroundBlockBraces`. ([a contributor][])
* [[ref]]([ref]): New parameter `MinSize` added to `WordArray` to allow small string arrays, retaining the default (0). ([a contributor][])

### Changes

* [[ref]]([ref]): Configuration files for excluded files are no longer loaded. ([a contributor][])
* [[ref]]([ref]): The default rake task now runs RuboCop over itself!. ([a contributor][])
* Encoding errors are reported as fatal offences rather than printed with red text. ([a contributor][])
* `AccessControl` cop is now configurable with the `EnforcedStyle` option. ([a contributor][])
* Split `AccessControl` cop to `AccessModifierIndentation` and `EmptyLinesAroundAccessModifier`. ([a contributor][])
* [[ref]]([ref]): Add configuration parameter `EnforcedStyleForEmptyBraces` to `SpaceInsideHashLiteralBraces` cop, and change `EnforcedStyleIsWithSpaces` (values `true`, `false`) to `EnforcedStyle` (values `space`, `no_space`). ([a contributor][])
* Coverage builds linked from the README page are enabled again. ([a contributor][])

### Bugs fixed

* [[ref]]([ref]): Handle properly negative literals in `NumericLiterals` cop. ([a contributor][])
* [[ref]]([ref]): Register an offence when the last hash parameter has braces in `BracesAroundHashParameters` cop. ([a contributor][])
* `StringLiterals` cop no longer reports errors for character literals such as ?/. That should be done only by the `CharacterLiterals` cop. ([a contributor][])
* Made auto-correct much less likely to crash due to conflicting corrections ("clobbering"). ([a contributor][])
* [[ref]]([ref]): `$GLOBAL_VAR from English library` should no longer be inserted when auto-correcting short-form global variables like `$!`. ([a contributor][])
* [[ref]]([ref]): Methods that just assign a splat to an ivar are no longer considered trivial writers. ([a contributor][])
* [[ref]]([ref]): `MethodCallParentheses` should allow methods starting with uppercase letter. ([a contributor][])
* [[ref]]([ref]): Fix error on multiple-assignment with non-array right hand side in `UselessSetterCall`. ([a contributor][])
* [[ref]]([ref]): Output config validation warning to STDERR so that it won't be mixed up with formatter's output. ([a contributor][])
* [[ref]]([ref]): `EndOfLine` cop is operational again. ([a contributor][])
* [[ref]]([ref]): Fix error on implicit match conditionals (e.g. `if /pattern/; end`) in `FavorModifier`. ([a contributor][])
* [[ref]]([ref]): Don't require an empty line for access modifiers at the beginning of class/module body. ([a contributor][])
* [[ref]]([ref]): `RescueException` no longer crashes when the namespace of a rescued class is in a local variable. ([a contributor][])
* [[ref]]([ref]): Allow the use of `alias` in the body of an `instance_exec`. ([a contributor][])
* [[ref]]([ref]): Handle properly multi-line arrays with comments in them in `WordArray`. ([a contributor][])

## 0.14.1 (2013-10-10)

### New features

* [[ref]]([ref]): New cop `BracesAroundHashParameters` checks for braces in function calls with hash parameters. ([a contributor][])
* New cop `SpaceAfterNot` tracks redundant space after the `!` operator. ([a contributor][])

### Bugs fixed

* Fix bug concerning table and separator alignment of multi-line hash with multiple keys on the same line. ([a contributor][])
* [[ref]]([ref]): Fix a bug where `ClassLength` counted lines of inner classes/modules. ([a contributor][])
* [[ref]]([ref]): Fix a false positive for namespace class in `Documentation`. ([a contributor][])
* [[ref]]([ref]): Fix "Parser::Source::Range spans more than one line" bug in clang formatter. ([a contributor][])
* [[ref]]([ref]): `RaiseArgs` allows exception constructor calls with more than one 1 argument. ([a contributor][])

## 0.14.0 (2013-10-07)

### New features

* [[ref]]([ref]): New cop `MethodCalledOnDoEndBlock` keeps track of methods called on `do`...`end` blocks.
* [[ref]]([ref]): New configuration parameter `AllCops`/`RunRailsCops` can be set to `true` for a project, removing the need to give the `-R`/`--rails` option with every invocation of `rubocop`.
* [[ref]]([ref]): `simple`/`clang`/`progress`/`emacs` formatters now print `[Corrected]` along with offence message when the offence is automatically corrected.
* [[ref]]([ref]): `simple`/`clang`/`progress` formatters now print count of auto-corrected offences in the final summary.
* [[ref]]([ref]): `json` formatter now outputs `corrected` key with boolean value in offence objects whether the offence is automatically corrected.
* New cop `ClassLength` checks for overly long class definitions.
* New cop `Debugger` checks for forgotten calls to debugger or pry.
* New cop `RedundantException` checks for code like `raise RuntimeError, message`.
* [[ref]]([ref]): New cop `RaiseArgs` checks the args passed to `raise/fail`.

### Changes

* Cop `MethodAndVariableSnakeCase` replaced by `MethodName` and `VariableName`, both having the configuration parameter `EnforcedStyle` with values `snake_case` (default) and `camelCase`.
* [[ref]]([ref]): `HashSyntax` cop is now configurable and can enforce the use of the classic hash rockets syntax.
* [[ref]]([ref]): `StringLiterals` cop is now configurable and can enforce either single-quoted or double-quoted strings.
* [[ref]]([ref]): Added a config option to `RedundantReturn` to allow a `return` with multiple values.
* [[ref]]([ref]): Added a config option to `Semicolon` to allow the use of `;` as an expression separator.
* [[ref]]([ref]): `SignalException` cop is now configurable and can enforce the semantic rule or an exclusive use of `raise` or `fail`.
* `LambdaCall` is now configurable and enforce either `Proc#call` or `Proc#()`.
* [[ref]]([ref]): Added config option `EnforcedStyle` to `SpaceAroundBraces`.
* [[ref]]([ref]): Changed config option `NoSpaceBeforeBlockParameters` to `SpaceBeforeBlockParameters`.
* Support Parser 2.0.0 (non-beta).

### Bugs fixed

* [[ref]]([ref]): Fix alignment of the hash containing different key lengths in one line.
* [[ref]]([ref]): Fix corner case crash in `AlignHash` cop: single key/value pair when configuration is `table` for '=>' and `separator` for `:`.
* [[ref]]([ref]): Don't check non-decimal literals with `NumericLiterals`.
* [[ref]]([ref]): Fix auto-correction of parameters spanning more than one line in `AlignParameters` cop.
* [[ref]]([ref]): Support disabling `Syntax` offences with `warning` severity.
* Fix bug appearing when there were different values for the `AllCops`/`RunRailsCops` configuration parameter in different directories.
* [[ref]]([ref]): Fix bug causing crash in `AndOr` auto-correction.
* [[ref]]([ref]): Fix bug causing `AlignParameters` and `AlignArray` auto-correction to destroy code.
* [[ref]]([ref]): Fix bug causing `RedundantReturn` auto-correction to produce invalid code.
* [[ref]]([ref]): Handle `!=` expressions in `EvenOdd` cop.
* `SignalException` cop now finds `raise` calls anywhere, not only in `begin` sections.
* [[ref]]([ref]): Fix bug causing `Blocks` auto-correction to produce invalid code.

## 0.13.1 (2013-09-19)

### New features

* `HashSyntax` cop does auto-correction.
* [[ref]]([ref]): Allow calls to self to fix name clash with argument.
* Renamed `SpaceAroundBraces` to `SpaceAroundBlockBraces`.
* `SpaceAroundBlockBraces` now has a `NoSpaceBeforeBlockParameters` config option to enforce a style for blocks with parameters like `{|foo| puts }`.
* New cop `LambdaCall` tracks uses of the obscure `lambda.(...)` syntax.

### Bugs fixed

* Fix crash on empty input file in `FinalNewline`.
* [[ref]]([ref]): Fix crash on multiple-assignment and op-assignment in `UselessSetterCall`.
* [[ref]]([ref]): Fix crash in `UselessComparison` and `NilComparison`.

## 0.13.0 (2013-09-13)

### New features

* New configuration parameter `AllowAdjacentOneLineDefs` for `EmptyLineBetweenDefs`.
* New cop `MultilineBlockChain` keeps track of chained blocks spanning multiple lines.
* `RedundantSelf` cop does auto-correction.
* `AvoidPerlBackrefs` cop does auto-correction.
* `AvoidPerlisms` cop does auto-correction.
* `RedundantReturn` cop does auto-correction.
* `Blocks` cop does auto-correction.
* New cop `TrailingBlankLines` keeps track of extra blanks lines at the end of source file.
* New cop `AlignHash` keeps track of bad alignment in multi-line hash literals.
* New cop `AlignArray` keeps track of bad alignment in multi-line array literals.
* New cop `SpaceBeforeModifierKeyword` keeps track of missing space before a modifier keyword (`if`, `unless`, `while`, `until`).
* New cop `FinalNewline` keeps tracks of the required final newline in a source file.
* Highlighting corrected in `SpaceInsideHashLiteralBraces` and `SpaceAroundBraces` cops.

### Changes

* [[ref]]([ref]): `BlockAlignment` cop now allows `end` to be aligned with the start of the line containing `do`.
* `SymbolName` now has an `AllowDots` config option to allow symbols like `:'whatever.submit_button'`.
* [[ref]]([ref]): Extracted useless setter call tracking part of `UselessAssignment` cop to `UselessSetterCall`.
* [[ref]]([ref]): Merged `UnusedLocalVariable` cop into `UselessAssignment`.
* [[ref]]([ref]): The merged `UselessAssignment` cop now has advanced logic that tracks not only assignment at the end of the method but also every assignment in every scope.
* [[ref]]([ref]): Allow built-in JRuby global vars in `AvoidGlobalVars`.
* Added a config option `AllowedVariables` to `AvoidGlobalVars` to allow users to whitelist certain global variables.
* Renamed `AvoidGlobalVars` to `GlobalVars`.
* Renamed `AvoidPerlisms` to `SpecialGlobalVars`.
* Renamed `AvoidFor` to `For`.
* Renamed `AvoidClassVars` to `ClassVars`.
* Renamed `AvoidPerlBackrefs` to `PerlBackrefs`.
* `NumericLiterals` now accepts a config param `MinDigits` - the minimal number of digits in the integer portion of number for the cop to check it.

### Bugs fixed

* [[ref]]([ref]): Remove whitespaces between condition and `do` with `WhileUntilDo` auto-correction.
* Continue with file inspection after parser warnings. Give up only on syntax errors.
* Don't trigger the HashSyntax cop on digit-starting keys.
* Fix crashes while inspecting class definition subclassing another class stored in a local variable in `UselessAssignment` (formerly of `UnusedLocalVariable`) and `ShadowingOuterLocalVariable` (like `clazz = Array; class SomeClass < clazz; end`).
* [[ref]]([ref]): Do not warn if using destructuring in second `reduce` argument (`ReduceArguments`).

## 0.12.0 (2013-08-23)

### New features

* [[ref]]([ref]): Added formatter 'OffenceCount' which outputs a summary list of cops and their offence count.
* [[ref]]([ref]): Added `--show-cops` option to show available cops.
* New cop `NilComparison` keeps track of comparisons like `== nil`.
* New cop `EvenOdd` keeps track of occasions where `Fixnum#even?` or `Fixnum#odd?` should have been used (like `x % 2 == 0`).
* New cop `IndentationWidth` checks for files using indentation that is not two spaces.
* New cop `SpaceAfterMethodName` keeps track of method definitions with a space between the method name and the opening parenthesis.
* New cop `ParenthesesAsGroupedExpression` keeps track of method calls with a space before the opening parenthesis.
* New cop `HashMethods` keeps track of uses of deprecated `Hash` methods.
* New Rails cop `HasAndBelongsToMany` checks for uses of `has_and_belongs_to_many`.
* New Rails cop `ReadAttribute` tracks uses of `read_attribute`.
* `Attr` cop does auto-correction.
* `CollectionMethods` cop does auto-correction.
* `SignalException` cop does auto-correction.
* `EmptyLiteral` cop does auto-correction.
* `MethodCallParentheses` cop does auto-correction.
* `DefWithParentheses` cop does auto-correction.
* `DefWithoutParentheses` cop does auto-correction.

### Changes

* Dropped `-s`/`--silent` option. Now `progress`/`simple`/`clang` formatters always report summary and `emacs`/`files` formatters no longer report.
* Dropped the `LineContinuation` cop.

### Bugs fixed

* [[ref]]([ref]): Fix false positive for constant assignments when rhs is a method call with block in `ConstantName`.
* [[ref]]([ref]): Support classes and modules defined with `Class.new`/`Module.new` in `AccessControl`.
* Fix which ranges are highlighted in reports from IfUnlessModifier, WhileUntilModifier, and MethodAndVariableSnakeCase cop.
* [[ref]]([ref]): Accept setting attribute on method argument in `UselessAssignment`.

## 0.11.1 (2013-08-12)

### Changes

* [[ref]]([ref]): `ColonMethodCalls` now allows constructor methods (like `Nokogiri::HTML()` to be called with double colon.

### Bugs fixed

* [[ref]]([ref]): FavorUnlessOverNegatedIf triggered when using elsifs.
* [[ref]]([ref]): Fix `LeadingCommentSpace` offence reporting.
* Fixed `AsciiComments` offence reporting.
* Fixed `BlockComments` offence reporting.

## 0.11.0 (2013-08-09)

### New features

* [[ref]]([ref]): `TrivialAccessors` now ignores methods on user-configurable whitelist (such as `to_s` and `to_hash`).
* [[ref]]([ref]): New option `--auto-gen-config` outputs RuboCop configuration that disables all cops that detect any offences.
* The list of annotation keywords recognized by the `CommentAnnotation` cop is now configurable.
* Configuration file names are printed as they are loaded in `--debug` mode.
* Auto-correct support added in `AlignParameters` cop.
* New cop `UselessComparison` checks for comparisons of the same arguments.
* New cop `UselessAssignment` checks for useless assignments to local variables.
* New cop `SignalException` checks for proper usage of `fail` and `raise`.
* New cop `ModuleFunction` checks for usage of `extend self` in modules.

### Bugs fixed

* [[ref]]([ref]): Fixed error at post condition loop (`begin-end-while`, `begin-end-until`) in `UnusedLocalVariable` and `ShadowingOuterLocalVariable`.
* [[ref]]([ref]) and [[ref]]([ref]): Allow braces around multi-line blocks if `do`-`end` would change the meaning of the code.
* `RedundantSelf` now allows `self.` followed by any ruby keyword.
* [[ref]]([ref]): Fix bug in counting slashes in a regexp.
* [[ref]]([ref]): `DotPosition` cop handles correctly code like `l.(1)`.
* [[ref]]([ref]): `CommentAnnotation` cop allows keywords (e.g. Review, Optimize) if they just begin a sentence.
* [[ref]]([ref]): Fix bug concerning nested defs in `EmptyLineBetweenDefs` cop.
* [[ref]]([ref]): Allow assignment inside blocks in `AssignmentInCondition` cop.
* Fix bug in favor_modifier.rb regarding missed offences after else etc.
* [[ref]]([ref]): Retract support for multiline chaining of blocks (which fixed [[ref]]([ref])), thus rejecting issue 346.
* [[ref]]([ref]): Ignore symbols that are arguments to Module#private_constant in `SymbolName` cop.
* [[ref]]([ref]): Do auto-correct in `AndOr` cop only if it does not change the meaning of the code.
* [[ref]]([ref]): Don't display blank lines in the output of the clang formatter.
* [[ref]]([ref]): Refine `StringLiterals` string content check.

## 0.10.0 (2013-07-17)

### New features

* New cop `RedundantReturn` tracks redundant `return`s in method bodies.
* New cop `RedundantBegin` tracks redundant `begin` blocks in method definitions.
* New cop `RedundantSelf` tracks redundant uses of `self`.
* New cop `EmptyEnsure` tracks empty `ensure` blocks.
* New cop `CommentAnnotation` tracks formatting of annotation comments such as TODO.
* Added custom rake task.
* New formatter `FileListFormatter` outputs just a list of files with offences in them (related to [[ref]]([ref])).

### Changes

* `TrivialAccessors` now has an `ExactNameMatch` config option (related to [[ref]]([ref])).
* `TrivialAccessors` now has an `ExcludePredicates` config option (related to [[ref]]([ref])).
* Cops don't inherit from `Parser::AST::Rewriter` anymore. All 3rd party Cops should remove the call to `super` in their callbacks. If you implement your own processing you need to define the `#investigate` method instead of `#inspect`. Refer to the documentation of `Cop::Commissioner` and `Cop::Cop` classes for more information.
* `EndAlignment` cop split into `EndAlignment` and `BlockAlignment` cops.

### Bugs fixed

* [[ref]]([ref]): Work with absolute Excludes paths internally (2nd fix for this issue).
* `TrivialAccessors` now detects class attributes as well as instance attributes.
* [[ref]]([ref]): Fix end alignment of blocks in chained assignments.
* [[ref]]([ref]): Add `$SAFE` to the list of built-in global variables.
* [[ref]]([ref]): Override config parameters rather than merging them.
* [[ref]]([ref]): Fix false positive for `CharacterLiteral` (`%w(?)`).
* [[ref]]([ref]): Support method chains for block end alignment checks.
* [[ref]]([ref]): Support line breaks between variables on left hand side for block end alignment checks.
* [[ref]]([ref]): Allow safe assignment in `ParenthesesAroundCondition`.

### Misc

* Improved performance on Ruby 1.9 by about 20%.
* Improved overall performance by about 35%.

## 0.9.1 (2013-07-05)

### New features

* Added `-l/--lint` option to allow doing only linting with no style checks (similar to running `ruby -wc`).

### Changes

* Removed the `BlockAlignSchema` configuration option from `EndAlignment`. We now support only the default alignment schema - `StartOfAssignment`.
* Made the preferred collection methods in `CollectionMethods` configurable.
* Made the `DotPosition` cop configurable - now both `leading` and `trailing` styles are supported.

### Bugs fixed

* [[ref]]([ref]): Correct some special cases of block end alignment.
* [[ref]]([ref]): Fix a false positive in `LiteralInCondition`.
* [[ref]]([ref]): Ignore variables whose name start with `_` in `ShadowingOuterLocalVariable`.
* [[ref]]([ref]): Fix exception of `UnusedLocalVariable` and `ShadowingOuterLocalVariable` when inspecting keyword splat argument.
* [[ref]]([ref]): Correct nested postfix unless in `MultilineIfThen`.
* [[ref]]([ref]): Fix false offences for block expression that span on two lines in `EndAlignment`.
* [[ref]]([ref]): Fix exception of `UnusedLocalVariable` and `ShadowingOuterLocalVariable` when inspecting named captures.
* [[ref]]([ref]): Fix a case that `EnsureReturn` throws an exception when ensure has no body.

## 0.9.0 (2013-07-01)

### New features

* Introduced formatter feature, enables custom formatted output and multiple outputs.
* Added progress formatter and now it's the default. (`--format progress`).
* Added JSON formatter. (`--format json`).
* Added clang style formatter showing the offending source. code. (`--format clang`). The `clang` formatter marks a whole range rather than just the starting position, to indicate more clearly where the problem is.
* Added `-f`/`--format` option to specify formatter.
* Added `-o`/`--out` option to specify output file for each formatter.
* Added `-r/--require` option to inject external Ruby code into RuboCop.
* Added `-V/--verbose-version` option that displays Parser version and Ruby version as well.
* Added `-R/--rails` option that enables extra Rails-specific cops.
* Added support for auto-correction of some offences with `-a`/`--auto-correct`.
* New cop `CaseEquality` checks for explicit use of `===`.
* New cop `AssignmentInCondition` checks for assignment in conditions.
* New cop `EndAlignment` tracks misaligned `end` keywords.
* New cop `Void` tracks uses of literals/variables/operators in possibly void context.
* New cop `Documentation` checks for top level class/module doc comments.
* New cop `UnreachableCode` tracks unreachable code segments.
* New cop `MethodCallParentheses` tracks unwanted braces in method calls.
* New cop `UnusedLocalVariable` tracks unused local variables for each scope.
* New cop `ShadowingOuterLocalVariable` tracks use of the same name as outer local variables for block arguments or block local variables.
* New cop `WhileUntilDo` tracks uses of `do` with multi-line `while/until`.
* New cop `CharacterLiteral` tracks uses of character literals (`?x`).
* New cop `EndInMethod` tracks uses of `END` in method definitions.
* New cop `LiteralInCondition` tracks uses of literals in the conditions of `if/while/until`.
* New cop `BeginBlock` tracks uses of `BEGIN` blocks.
* New cop `EndBlock` tracks uses of `END` blocks.
* New cop `DotPosition` tracks the dot position in multi-line method calls.
* New cop `Attr` tracks uses of `Module#attr`.
* Add support for auto-correction of some offences with `-a`/`--auto-correct`.

### Changes

* Deprecated `-e`/`--emacs` option. (Use `--format emacs` instead).
* Made `progress` formatter the default.
* Most formatters (`progress`, `simple` and `clang`) now print relative file paths if the paths are under the current working directory.
* Migrate all cops to new namespaces. `RuboCop::Cop::Lint` is for cops that emit warnings. `RuboCop::Cop::Style` is for cops that do not belong in other namespaces.
* Merge `FavorPercentR` and `PercentR` into one cop called `RegexpLiteral`, and add configuration parameter `MaxSlashes`.
* Add `CountKeywordArgs` configuration option to `ParameterLists` cop.

### Bugs fixed

* [[ref]]([ref]): Fixed double quotes false positives.
* [[ref]]([ref]): Report syntax cop offences.
* Fix off-by-one error in favor_modifier.
* [[ref]]([ref]): Recognize a line with CR+LF as a blank line in AccessControl cop.
* [[ref]]([ref]): Handle multiple constant assignment in ConstantName cop.
* [[ref]]([ref]): Correct handling of unicode escapes within double quotes.
* Fix crashes in Blocks, CaseEquality, CaseIndentation, ClassAndModuleCamelCase, ClassMethods, CollectionMethods, and ColonMethodCall.
* [[ref]]([ref]): Do not check for space around operators called with method syntax.
* [[ref]]([ref]): Always allow line breaks inside hash literal braces.
* [[ref]]([ref]): Fixed a false positive in ParenthesesAroundCondition.
* [[ref]]([ref]): Get config parameter AllCops/Excludes from highest config file in path.
* [[ref]]([ref]): Let columns start at 1 instead of 0 in all output of column numbers.
* [[ref]]([ref]): Don't check non-regular files (like sockets, etc).
* Fix crashes in WordArray on arrays of character literals such as `[?\r, ?\n]`.
* Fix crashes in Documentation on empty modules.

## 0.8.3 (2013-06-18)

### Bug fixes

* Lock Parser dependency to version 2.0.0.beta5.

## 0.8.2 (2013-06-05)

### New features

* New cop `BlockNesting` checks for excessive block nesting.

### Bug fixes

* Correct calculation of whether a modifier version of a conditional statement will fit.
* Fix an error in `MultilineIfThen` cop that occurred in some special cases.
* [[ref]]([ref]): Fix a false positive for modifier if.

## 0.8.1 (2013-05-30)

### New features

* New cop `Proc` tracks uses of `Proc.new`.

### Changes

* Renamed `NewLambdaLiteral` to `Lambda`.
* Aligned the `Lambda` cop more closely to the style guide - it now allows the use of `lambda` for multi-line blocks.

### Bugs fixed

* [[ref]]([ref]): Fix a false positive for double quotes in regexp literals.
* [[ref]]([ref]): Fix a false positive for `initialize` method looking like a trivial writer.
* [[ref]]([ref]): Fixed a lot of modifier `if/unless/while/until` issues.
* [[ref]]([ref]): Make sure even disabled cops get their configuration set.
* [[ref]]([ref]): Fix SpaceInsideHashLiteralBraces to handle string interpolation right.

## 0.8.0 (2013-05-28)

### Changes

* Folded `ArrayLiteral` and `HashLiteral` into `EmptyLiteral` cop.
* The maximum number of params `ParameterLists` accepts in now configurable.
* Reworked `SymbolSnakeCase` into `SymbolName`, which has an option `AllowCamelCase` enabled by default.
* Migrated from `Ripper` to the portable [Parser](https://github.com/whitequark/parser).

### New features

* New cop `ConstantName` checks for constant which are not using `SCREAMING_SNAKE_CASE`.
* New cop `AccessControl` checks private/protected indentation and surrounding blank lines.
* New cop `Loop` checks for `begin/end/while(until)` and suggests the use of `Kernel#loop`.

## 0.7.2 (2013-05-13)

### Bugs fixed

* [[ref]]([ref]): 'Do not use semicolons to terminate expressions.' is not implemented correctly.
* `OpMethod` now handles definition of unary operators without crashing.
* `SymbolSnakeCase` now handles aliasing of operators without crashing.
* `RescueException` now handles the splat operator `*` in a `rescue` clause without crashing.
* [[ref]]([ref]): AvoidFor cop misses many violations.

## 0.7.1 (2013-05-11)

### Bugs fixed

* Added missing files to the gemspec.

## 0.7.0 (2013-05-11)

### New features

* Added ability to include or exclude files/directories through `.rubocop.yml`.
* Added option --only for running a single cop.
* Relax semicolon rule for one line methods, classes and modules.
* Configuration files, such as `.rubocop.yml`, can now include configuration from other files through the `inherit_from` directive. All configuration files implicitly inherit from `config/default.yml`.
* New cop `ClassMethods` checks for uses for class/module names in definitions of class/module methods.
* New cop `SingleLineMethods` checks for methods implemented on a single line.
* New cop `FavorJoin` checks for usages of `Array#*` with a string argument.
* New cop `BlockComments` tracks uses of block comments(`=begin/=end` comments).
* New cop `EmptyLines` tracks consecutive blank lines.
* New cop `WordArray` tracks arrays of words.
* [[ref]]([ref]): New cop `SpaceInsideHashLiteralBraces` checks for spaces inside hash literal braces - style is configurable.
* New cop `LineContinuation` tracks uses of the line continuation character (`\`).
* New cop `SymbolArray` tracks arrays of symbols.
* Print warnings for unrecognized names in configuration files.
* New cop `TrivialAccessors` tracks method definitions that could be automatically generated with `attr_*` methods.
* New cop `LeadingCommentSpace` checks for missing space after `#` in comments.
* New cop `ColonMethodCall` tracks uses of `::` for method calls.
* New cop `AvoidGlobalVars` tracks uses of non built-in global variables.
* New cop `SpaceAfterControlKeyword` tracks missing spaces after `if/elsif/case/when/until/unless/while`.
* New cop `Not` tracks uses of the `not` keyword.
* New cop `Eval` tracks uses of the `eval` function.

### Bugs fixed

* [[ref]]([ref]): `SpaceAroundEqualsInParameterDefault` doesn't work properly with empty string.
* Fix `BraceAfterPercent` for `%W`, `%i` and `%I` and added more tests.
* Fix a false positive in the `Alias` cop. `:alias` is no longer treated as keyword.
* `ArrayLiteral` now properly detects `Array.new`.
* `HashLiteral` now properly detects `Hash.new`.
* `VariableInterpolation` now detects regexp back references and doesn't crash.
* Don't generate pathnames like some/project//some.rb.
* [[ref]]([ref]): Don't print the unrecognized cop warning several times for the same `.rubocop.yml`.

### Misc

* Renamed `Indentation` cop to `CaseIndentation` to avoid confusion.
* Renamed `EmptyLines` cop to `EmptyLineBetweenDefs` to avoid confusion.

## 0.6.1 (2013-04-28)

### New features

* Split `AsciiIdentifiersAndComments` cop in two separate cops.

### Bugs fixed

* [[ref]]([ref]): Two cops crash when scanning code using `super`.
* [[ref]]([ref]): Issue with `whitespace?': undefined method`.
* [[ref]]([ref]): Build fails.
* [[ref]]([ref]): `OpMethod` cop doesn't work if method arg is not in braces.
* `SymbolSnakeCase` now tracks Ruby 1.9 hash labels as well as regular symbols.

### Misc

* [[ref]]([ref]): Abort gracefully when interrupted with Ctrl-C.
* No longer crashes on bugs within cops. Now problematic checks are skipped and a message is displayed.
* Replaced `Term::ANSIColor` with `Rainbow`.
* Add an option to disable colors in the output.
* Cop names are now displayed alongside messages when `-d/--debug` is passed.

## 0.6.0 (2013-04-23)

### New features

* New cop `ReduceArguments` tracks argument names in reduce calls.
* New cop `MethodLength` tracks number of LOC (lines of code) in methods.
* New cop `RescueModifier` tracks uses of `rescue` in modifier form.
* New cop `PercentLiterals` tracks uses of `%q`, `%Q`, `%s` and `%x`.
* New cop `BraceAfterPercent` tracks uses of % literals with delimiters other than ().
* Support for disabling cops locally in a file with rubocop:disable comments.
* New cop `EnsureReturn` tracks usages of `return` in `ensure` blocks.
* New cop `HandleExceptions` tracks suppressed exceptions.
* New cop `AsciiIdentifiersAndComments` tracks uses of non-ascii characters in identifiers and comments.
* New cop `RescueException` tracks uses of rescuing the `Exception` class.
* New cop `ArrayLiteral` tracks uses of Array.new.
* New cop `HashLiteral` tracks uses of Hash.new.
* New cop `OpMethod` tracks the argument name in operator methods.
* New cop `PercentR` tracks uses of %r literals with zero or one slash in the regexp.
* New cop `FavorPercentR` tracks uses of // literals with more than one slash in the regexp.

### Bugs fixed

* [[ref]]([ref]): Config files in ancestor directories are ignored if another exists in home directory.
* [[ref]]([ref]): Suggests to convert symbols `:==`, `:<=>` and the like to snake_case.
* [[ref]]([ref]): Does not crash on unreadable or unparsable files.
* [[ref]]([ref]): Support `alias` with bareword arguments.
* [[ref]]([ref]): Performance issue with Bundler.
* [[ref]]([ref]): Make it clear that some global variables require the use of the English library.
* [[ref]]([ref]): Ternary operator missing whitespace detection.

### Misc

* Dropped Jeweler for gem release management since it's no longer actively maintained.
* Handle pluralization properly in the final summary.

## 0.5.0 (2013-04-17)

### New features

* New cop `FavorSprintf` that checks for usages of `String#%`.
* New cop `Semicolon` that checks for usages of `;` as expression separator.
* New cop `VariableInterpolation` that checks for variable interpolation in double quoted strings.
* New cop `Alias` that checks for uses of the keyword `alias`.
* Automatically detect extensionless Ruby files with shebangs when search for Ruby source files in a directory.

### Bugs fixed

* [[ref]]([ref]): Interpolated variables not enclosed in braces are not noticed.
* [[ref]]([ref]): Received malformed format string ArgumentError from rubocop.

[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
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
