---
id: changelog
title: Changelog and Migration Guide
keywords: [changelog, release-notes, migration]
---

# Changelog and Migration Guide

#### 1.23.6 - 2024-03-23

This is a point release for Detekt `1.23.0`, where we added support for Kotlin `1.9.23` and fixed several bugs that
got reported by the community.

##### Changelog

-   Don't allow invalid Source Locations - [[ref]]([ref])
-   UnusedPrivateClass: don't report if private classes are used for type conversion - [[ref]]([ref])
-   RedundantSuspendModifier: do not report when the function has 'actual' modifier - [[ref]]([ref])
-   Update dependency gradle to v8.7 - [[ref]]([ref])
-   Update kotlin monorepo to v1.9.23 - [[ref]]([ref])
-   Update dependency gradle to v8.6 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v8.3.1 - [[ref]]([ref])

##### Contributors

We would like to thank the following contributors that made this release possible: a contributor, a contributor

#### 1.23.5 - 2024-01-31

This is a point release for Detekt `1.23.0`, where we added support for Kotlin `1.9.22` and fixed several bugs that
got reported by the community.

##### Notable Changes

-   Test Gradle plugin with AGP 8.2.0 - [[ref]]([ref])
-   chore(deps): update dependency gradle to v8.5 - [[ref]]([ref])
-   fix(deps): update kotlin monorepo to v1.9.22 - [[ref]]([ref])

##### Changelog

-   Report rule's default severity in sarif backport - [[ref]]([ref])
-   Add ignoreAnnotatedFunctions to TooManyFunctions - [[ref]]([ref])
-   Fix by checking the existence of label in previous statements - [[ref]]([ref])
-   Also check `USELESS_ELVIS` in `UnreachableCode` - [[ref]]([ref])
-   Fix by adding last method call to the set - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Opt in to ExperimentalCompilerApi in all compilations in compiler-plugin - [[ref]]([ref])

##### Contributors

We would like to thank the following contributors that made this release possible: a contributor, a contributor, a contributor, a contributor

#### 1.23.4 - 2023-11-26

This is a point release for Detekt `1.23.0`, where we added support for Kotlin `1.9.21` and fixed several bugs that
got reported by the community.

##### Notable Changes

-   fix(deps): update kotlin monorepo to v1.9.21 - [[ref]]([ref])
-   fix(deps): update kotlin monorepo to v1.9.20 - [[ref]]([ref])

##### Changelog

-   Update the ruleset regex to allow numbers - [[ref]]([ref])
-   Show deprecation message - [[ref]]([ref])
-   Add io.gitlab.arturbosch.detekt.generator.Main to the jar manifest - [[ref]]([ref])
-   Don't report FunctionNaming when the function's name equals to the return type's name with type arguments - [[ref]]([ref])
-   Fix issues related to kotlin-stdlib's Gradle module metadata in Kotlin 1.9.20 - [[ref]]([ref])
-   MethodSignature - Add the condition of receiver should be null - [[ref]]([ref])
-   Remove check for deprectated functions toUpperCase and toLowerCase - [[ref]]([ref])
-   Fixes false positive of trailing whitespaces in kdoc - [[ref]]([ref])

##### Dependency Updates

-   Update tested AGP version to 8.1.3 - [[ref]]([ref])
-   Switch to kctfork for Kotlin compilation testing - [[ref]]([ref])

##### Contributors

We would like to thank the following contributors that made this release possible: a contributor, a contributor, a contributor, a contributor, a contributor

#### 1.23.3 - 2023-10-31

This is a point release for Detekt `1.23.0`. The changelog is equivalent to `1.23.2`.

#### 1.23.2 - 2023-10-29

**Note: please use version 1.23.3 instead as Kotlin 1.9.10 support was added there**

This is a point release for Detekt `1.23.0`, where we added support for Kotlin `1.9.10` and fixed several bugs that
got reported by the community.

##### Changelog

-   Consider deprecated rules as inactive when running allRules [[ref]]([ref])
-   Fix inputstream leaking file descriptor in Gradle - [[ref]]([ref])
-   ForbiddenMethodCall - Handle sequence of overridden methods - [[ref]]([ref])
-   Function to return supported Kotlin version - [[ref]]([ref])
-   Fix false negative `IgnoredReturnValue` with scope functions - [[ref]]([ref])
-   UnconditionalJumpStatementInLoop: don't report a conditional break in a single body expression - [[ref]]([ref])
-   Fix reporting unused imports at file level - [[ref]]([ref])
-   OutdatedDocumentation - Detect param which private property documented as property - [[ref]]([ref])
-   NullableToStringCall: fix false negative in lambda - [[ref]]([ref])
-   Correctly set scheme for URIs in the SARIF report output - [[ref]]([ref])
-   SleepInsteadOfDelay - Find the parent for suspend check - [[ref]]([ref])

##### Dependency Updates

-   Update kotlin monorepo to v1.9.10 - [[ref]]([ref])
-   Update dependency gradle to v8.4 - [[ref]]([ref])
-   Update dependency gradle to v8.3 - [[ref]]([ref])
-   Update com.android.tools.build to 8.1.1 - [[ref]]([ref])
-   update dependency org.jetbrains.dokka to v1.9.10 - [[ref]]([ref])

##### Contributors

We would like to thank the following contributors that made this release possible: a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

#### 1.23.1 - 2023-07-30

This is a point release for Detekt `1.23.0`, where we added support for Kotlin `1.9.0` and fixed several bugs that
got reported by the community.

##### Notable Changes

-   Bumped Kotlin to v1.9.0 - [[ref]]([ref])
-   Bumped KtLint to v0.50.0 - [[ref]]([ref])
-   Updated CLI to reflect Java 20 support - [[ref]]([ref])

##### Changelog

-   Add missing jdkHome and languageVersion properties to DetektCreateBaselineTask - [[ref]]([ref])
-   Make InvalidRange aware of rangeUntil operator - [[ref]]([ref])
-   MaxChainedCallsOnSameLine: don't count class references as chained calls - [[ref]]([ref])
-   CanBeNonNullable: Fix false positive when property is defined after assignment - [[ref]]([ref])
-   Add `..<` and `rangeTo` in the `ForEachOnRange` rule - [[ref]]([ref])
-   Don't report `UseDataClass` if class contains non-property parameters - [[ref]]([ref])
-   Allow documenting public fun name when same private variable is present - [[ref]]([ref])
-   Find range call using recursion - [[ref]]([ref])
-   StringShouldBeRawString: Ignore `replaceIndent` and `prependIndent` - [[ref]]([ref])
-   UnusedPrivateProperty: Fix false postive by ignoring data classes - [[ref]]([ref])
-   PropertyUsedBeforeDeclaration: fix false positive in nested/inner class - [[ref]]([ref])

##### Dependency Updates

-   Update dependency gradle to v8.2.1 - [[ref]]([ref])
-   Switch to SLF4J 2.x - [[ref]]([ref])
-   Update kotlin monorepo to v1.8.22 - [[ref]]([ref])

##### Contributors

We would like to thank the following contributors that made this release possible: a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

[See all commit history here]([ref])

#### 1.23.0 - 2023-05-22

##### Notable Changes

- This is the first version of Detekt that ships with the `detekt-compiler-plugin`. The [Detekt Compiler plugin](/docs/next/gettingstarted/compilerplugin) is still experimental, but we're moving it closer to Detekt to make it easier to integrate. From now on the compiler plugin will follow the same versioning schema as Detekt. We invite you to try it and provide feedback till we stabilize it. You can read more about it in the [official documentation page](/docs/next/gettingstarted/compilerplugin) - [[ref]]([ref])
-   We added **25** new Rules to detekt
    -   `BracesOnIfStatements` - [[ref]]([ref])
    -   `BracesOnWhenStatements` - [[ref]]([ref])
    -   `CastNullableToNonNullableType` - [[ref]]([ref])
    -   `DoubleNegativeLambda` - [[ref]]([ref])
    -   `ForbiddenAnnotation` - [[ref]]([ref])
    -   `PropertyUsedBeforeDeclaration` - [[ref]]([ref])
    -   `StringShouldBeRawString` - [[ref]]([ref])
    -   `SuspendFunSwallowedCancellation` - [[ref]]([ref])
    -   `UnusedParameter` - [[ref]]([ref])
    -   `UnusedPrivateProperty` - [[ref]]([ref])
    -   `UseLet` - [[ref]]([ref])
    -   `UnnecessaryBracesAroundTrailingLambda` - [[ref]]([ref])
    -   Plus the bump to KtLint 0.49.1 added the following rules to the `detekt-formatting` ruleset:
        -   `ClassName` - [[ref]]([ref])
        -   `EnumWrapping` - [[ref]]([ref])
        -   `FunctionName` - [[ref]]([ref])
        -   `IfElseBracing` - [[ref]]([ref])
        -   `IfElseWrapping` - [[ref]]([ref])
        -   `MultilineExpressionWrapping` - [[ref]]([ref])
        -   `NoBlankLineInList` - [[ref]]([ref])
        -   `NoConsecutiveComments` - [[ref]]([ref])
        -   `NoEmptyFirstLineInClassBody` - [[ref]]([ref])
        -   `NoSingleLineBlockCommentRule` - [[ref]]([ref])
        -   `ParameterWrapping` - [[ref]]([ref])
        -   `PropertyName` - [[ref]]([ref])
        -   `PropertyWrapping` - [[ref]]([ref])
        -   `StringTemplateIndent` - [[ref]]([ref])
        -   `TryCatchFinallySpacing` - [[ref]]([ref])
-   Notable changes to existing rules:
    -   `UnnecessaryAbstractClass` now only runs with type resolution - [[ref]]([ref])
    -   `UnusedPrivateMember` has been refactored with some of its logic moved to `UnusedParameter` and `UnusedPrivateProperty` - [[ref]]([ref])
    -   Removed the `ignoreOverridden` config from `BooleanPropertyNaming`, `ConstructorParameterNaming`, `FunctionNaming`, `VariableNaming` and `FunctionParameterNaming` as not useful for those rules - [[ref]]([ref])
    -   Added `ignoredSubjectTypes` to rule `ElseCaseInsteadOfExhaustiveWhen` to specify types that should be ignored by the rule ([ref]) - [[ref]]([ref])
    -   Added `allowOperators` to rule `DataClassContainsFunctions` - [[ref]]([ref])
    -   `MandatoryBracesIfStatements` has been removed in favor of `BracesOnIfStatements` - [[ref]]([ref])
    -   Added `ignoreWhenContainingVariableDeclaration` to `UseIfInsteadOfWhen` to ignore captured variables - [[ref]]([ref])
    -   Several rules in the `detekt-formatting` ruleset now accepts an `indentSize` parameter (see the [full list here]([ref])).
    -   We followed the KtLint decisions on turning on some rules by default, so several rules in the `detekt-formatting` ruleset are now turned on by default (see the [full list here]([ref])).
-   We added support for Gradle's Worker API inside Detekt Gradle Plugin, for faster execution on bigger projects. - [[ref]]([ref])
-   We fixed the `includes`/`excludes` logic on the config file as they were overriding each other - [[ref]]([ref])
-   We fully removed support for Spek from `detekt-test-utils`. The recommended testing framework is JUnit - [[ref]]([ref])
-   The minimum supported Gradle version is now `v6.8.3` - [[ref]]([ref])
-   This version of detekt is built with Gradle `v8.1`, AGP `8.0.1`, Kotlin `1.8.21` and KtLint `0.49.1` (see [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]))
-   We now added a [Code of Conduct](https://code.example.com/detekt/detekt/blob/main/.github/CODE_OF_CONDUCT.md) to our repo. Please read it and follow it when interacting with our community on our channels.

##### Changelog

-   SerialVersionUIDInSerializableClass - Update the error location - [[ref]]([ref])
-   Reduce LoopWithTooManyJumpStatements finding scope - [[ref]]([ref])
-   Add alias for SuspendFunWithCoroutineScopeReceiver - [[ref]]([ref])
-   CastNullableToNonNullableType - Check the SimpleType instead of typeElement - [[ref]]([ref])
-   Update plugin com.gradle.enterprise to v3.13.1 - [[ref]]([ref])
-   CanBeNonNullable: Check parent condition for checking if nullability info is used or not - [[ref]]([ref])
-   Add configuration to add alternate trimming methods - [[ref]]([ref])
-   Check if property is documented at class header - [[ref]]([ref])
-   OutdatedDocumentation - Check if only public property is documented - [[ref]]([ref])
-   UnnecessaryLet: fix false positive in call chains - [[ref]]([ref])
-   Add `comments` with a list of regexes to `ForbiddenComment` - [[ref]]([ref])
-   Fix incomplete `requireRootInDeclaration` check in `InvalidPackageDeclaration` - [[ref]]([ref])
-   BracesOnWhenStatements: fix false positive for necessary braces - [[ref]]([ref])
-   Fix redundant ClassOrdering violations using maximum increasing section - [[ref]]([ref])
-   UseIsNullOrEmpty: fix false negative with chained call - [[ref]]([ref])
-   Create docs for Gradle Worker API - [[ref]]([ref])
-   Compile compiler plugin against kotlin-compiler-embeddable - [[ref]]([ref])
-   Update intro.mdx to use setFrom() on detekt config - [[ref]]([ref])
-   Use `detekt-versions.properties` instead of `versions.properties` - [[ref]]([ref])
-   Implement parentPath accessor in concrete config implementations - [[ref]]([ref])
-   Increase ALIASES_LIMIT to 100 for YamlConfig - [[ref]]([ref])
-   Fix elvis to +/- case in case UnnecessaryParentheses when precedence is unclear - [[ref]]([ref])
-   jdkHome as a contributor - [[ref]]([ref])
-   Fix broken POM file for detetk-compiler-plugin - [[ref]]([ref])
-   Fix broken publishToMavenLocal - [[ref]]([ref])
-   Add `allowOmitUnit` to rule `LibraryCodeMustSpecifyReturnType` - [[ref]]([ref])
-   Remove dependency that creates a cycle. - [[ref]]([ref])
-   Update dependency org.jetbrains:annotations to v24 - [[ref]]([ref])
-   Update github/codeql-action digest to 8c8d71d - [[ref]]([ref])
-   Add functions to ExitOutsideMain rule - [[ref]]([ref])
-   Update README.md - [[ref]]([ref])
-   Prevent import statements from counting as references for UnusedPrivateProperty - [[ref]]([ref])
-   Fix ExpressionBodySyntax not checking property getters/setters - [[ref]]([ref])
-   Improve correctness of UnusedPrivateProperty - [[ref]]([ref])
-   Fix documentation for deprecated 'reports' object (Issue [ref]) - [[ref]]([ref])
-   Print file path report as link file - [[ref]]([ref])
-   "detekt" or "Detekt" - [[ref]]([ref])
-   Update JSON schema URL - [[ref]]([ref])
-   Add support for local suppression inside formatting - [[ref]]([ref])
-   Fix checkExhaustiveness for formatting and third party rules - [[ref]]([ref])
-   Allow newline style for MaxChainedCallsOnSameLine - [[ref]]([ref])
-   Declare inputs and outputs to support incremental build for testPluginKotlinc - [[ref]]([ref])
-   Use code syntax for `Unit` for ImplicitUnitReturnType rule - [[ref]]([ref])
-   MatchingDeclarationName. KtFilesSpec also remove .common.kt suffix from kotlin files - [[ref]]([ref])
-   Fix double mutability issues with Gradle plugin's use of ConfigurableFileCollection - [[ref]]([ref])
-   MagicNumber - Make ignoreNamedArgument catch more complex expression - [[ref]]([ref])
-   Exclude super call when generating guard clauses - [[ref]]([ref])
-   Enable test retry for all our modules - [[ref]]([ref])
-   Stop configuring report merge tasks while configuring Detekt tasks - [[ref]]([ref])
-   FunctionMatcher support for fully qualified function names - [[ref]]([ref])
-   Boy Scout - [[ref]]([ref])
-   Simplify `TestConfig` usages - [[ref]]([ref])
-   Reduce configuration of UnusedPrivateMember's split rules - [[ref]]([ref])
-   Force SerialVerionUID to be private - [[ref]]([ref])
-   Exclude the KMP test folders for android - [[ref]]([ref])
-   Add aliases for PackageNaming and InvalidPackageDeclaration - [[ref]]([ref])
-   Forbid using Jupiter Kotlin assertions - [[ref]]([ref])
-   ModifierOrder: fix false positive with block comments - [[ref]]([ref])
-   Fixed ProtectedMemberInFinalClass rule reporting valid JVM finalize - [[ref]]([ref])
-   Remove unnecessary usage of BeforeAll in tests - [[ref]]([ref])
-   Run Kotlin compiler plugin CLI test as part of standard build - [[ref]]([ref])
-   Refactor to remove java.util.Array\* imports - [[ref]]([ref])
-   Replace java.util.Stack with Kotlin's ArrayDeque implementation - [[ref]]([ref])
-   Replace java.time.Duration with kotlin.time.Duration - [[ref]]([ref])
-   Add NixOS installation method to doc - [[ref]]([ref])
-   Remove & forbid usage of java.util.stream - [[ref]]([ref])
-   Use stdlib functions for file & path operations - [[ref]]([ref])
-   Enable UnnecessaryBackticks in detekt project - [[ref]]([ref])
-   Update docusaurus monorepo to v2.3.1 - [[ref]]([ref])
-   Resolve runtime classpaths consistently with compile classpaths - [[ref]]([ref])
-   Exclude new Kotlin Test directories in default config - [[ref]]([ref])
-   Fail when unexpected version of kotlin-compiler-embeddable is on runtime classpath - [[ref]]([ref])
-   Fix IgnoredReturnValue rule crash in parallel mode - [[ref]]([ref])
-   Use `name` that return name after backticks - [[ref]]([ref])
-   UnusedPrivateMember - Fix false positive in case of invoke operator - [[ref]]([ref])
-   Fix false positive for `CanBeNonNullable` rule - [[ref]]([ref])
-   IgnoredReturnValue: fix false negative when annotation is on the package - [[ref]]([ref])
-   Check Thread.sleep for block expression - [[ref]]([ref])
-   Fix false positive of in UnnecessaryParentheses - [[ref]]([ref])
-   Fix url and kotlin reference support in kdoc - [[ref]]([ref])
-   Add config for variable expression in when - [[ref]]([ref])
-   Enable NoSemicolons rule - [[ref]]([ref])
-   Use correct resolvable/consumable flags on detekt's configurations - [[ref]]([ref])
-   Prepare for Gradle 8 - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethod rule update - [[ref]]([ref])
-   Cast nullable to non nullable type - [[ref]]([ref])
-   Enable verbose mode for Codecov GH Action - [[ref]]([ref])
-   Fail build when issues found with JVM target compatibility of related compile tasks - [[ref]]([ref])
-   Don't silently use Kotlin compiler fallback strategy - [[ref]]([ref])
-   Documentation tweaks - [[ref]]([ref])
-   Have consistent compile-test-snippets between project and system property - [[ref]]([ref])
-   Exclude operator functions in function min/max length - [[ref]]([ref])
-   Broken link at EmptyFunctionBlock - [[ref]]([ref])
-   Update rule description for errorprone rules - [[ref]]([ref])
-   FunctionMaxLength false positive for overridden methods [ref] - [[ref]]([ref])
-   Report proper code position in `MaxLineLength` - [[ref]]([ref])
-   Allow access to nonpublic members of public types in java.base/java.lang package - [[ref]]([ref])
-   NonBooleanPropertyPrefixedWithIs: Allow AtomicBoolean - [[ref]]([ref])
-   Pass compilation output classes to detekt analysis classpath - [[ref]]([ref])
-   Fix KDocReferencesNonPublicProperty false positive - [[ref]]([ref])

##### Dependency Updates

-   Update dependency io.github.detekt.sarif4k:sarif4k to v0.4.0 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.7.1 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.7.0 - [[ref]]([ref])
-   Update com.android.tools.build - [[ref]]([ref])
-   Update JaCoCo to v0.8.10 - [[ref]]([ref])
-   Update plugin pluginPublishing to v1.2.0 - [[ref]]([ref])
-   Update ktlint to v0.48.1 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.4.0 - [[ref]]([ref])
-   JaCoCo 0.8.9 - [[ref]]([ref])
-   Update dependency com.github.tschuchortdev:kotlin-compile-testing to v1.5.0 - [[ref]]([ref])
-   Update dependency org.jetbrains.dokka to v1.8.10 - [[ref]]([ref])
-   Compile detekt-compiler-plugin against standard Kotlin compiler artifact - [[ref]]([ref])
-   Migrate to SnakeYAML Engine - [[ref]]([ref])
-   Update kotlin monorepo to v1.8.10 - [[ref]]([ref])
-   Update ktlint to v0.48.0 - [[ref]]([ref])
-   Migrate to Gradle Nexus Publish Plugin - [[ref]]([ref])
-   Update dependency io.github.detekt.sarif4k:sarif4k to v0.2.0 - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Inline Cases enum and inline other external test code into the test classes - [[ref]]([ref])
-   Update codecov/codecov-action digest to eaaf4be - [[ref]]([ref])
-   Remove unnecessary baselines - [[ref]]([ref])
-   Remove unused `dependenciesAsNames` - [[ref]]([ref])
-   Reduce eager POM task creation - [[ref]]([ref])
-   Improve our configuration of `ClassNaming` and `FunctionNaming` - [[ref]]([ref])
-   Comment text in the Issue/PR Template - [[ref]]([ref])
-   Fix typo: Github -> GitHub - [[ref]]([ref])
-   Review all Detekt and Detekt Gradle Plugin usages. - [[ref]]([ref])
-   Review all Detekt and Detekt Gradle Plugin usages. - [[ref]]([ref])
-   Add a test for catching undocumented public interfaces - [[ref]]([ref])
-   Execute tests in parallel - [[ref]]([ref])
-   Make GeneratorSpec use resources - [[ref]]([ref])
-   Cleanup detekt-formatting to use detekt's own assertThat function - [[ref]]([ref])
-   Stale any issue with support tag in one month - [[ref]]([ref])
-   Remove instances of double mutability - [[ref]]([ref])
-   Handle todo in LinesOfCode logic - [[ref]]([ref])
-   Boy scout - `detekt-generator` - [[ref]]([ref])
-   Tweak GHA configs a bit - [[ref]]([ref])
-   Create `generateWebsite` - [[ref]]([ref])
-   Remove dependency between check and jacocoMergedReport - [[ref]]([ref])
-   Sort deprecation properties - [[ref]]([ref])
-   Simplify generate documentation - [[ref]]([ref])
-   Remove unnecessary `@Suppress("ReturnCount")` - [[ref]]([ref])
-   Cleaner merging of Gradle blocks for functionalTests - [[ref]]([ref])
-   Replace trimMargin usages - [[ref]]([ref])
-   Disable PTS from local and enable it for PRs - [[ref]]([ref])
-   Activate MultilineRawStringIndentation on detekt - [[ref]]([ref])
-   Remove single-use `times` method, use stdlib's `repeat` instead. - [[ref]]([ref])
-   Remove redundant build config - [[ref]]([ref])
-   Migrate to AGP namespaces - [[ref]]([ref])
-   Fix typo - [[ref]]([ref])

##### Contributors

We would like to thank the following contributors that made this release possible: a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor

See all issues at: [1.23.0](https://code.example.com/detekt/detekt/milestone/88)

#### 1.22.0 - 2022-11-20

##### Notable Changes

-   We're introducing the [**Detekt Marketplace**](https://detekt.dev/marketplace), a place where you can add your own 3rd party extension such as rule, plugins, custom reporter, etc. - [[ref]]([ref])
-   Our website is now versioned. You can find the changes for each version using the dropdown menu on the top bar. Documentation for the upcoming version (next) [can be found here](https://detekt.dev/docs/next/intro).
-   We added **16** new Rules to detekt
    -   `AlsoCouldBeApply` - [[ref]]([ref])
    -   `MultilineRawStringIndentation` - [[ref]]([ref])
    -   `TrimMultilineRawString` - [[ref]]([ref])
    -   `UnnecessaryNotNullCheck` - [[ref]]([ref])
    -   `UnnecessaryPartOfBinaryExpression` - [[ref]]([ref])
    -   `UseSumOfInsteadOfFlatMapSize` - [[ref]]([ref])
    -   `FunctionReturnTypeSpacing` from KtLint - [[ref]]([ref])
    -   `FunctionSignature` from KtLint - [[ref]]([ref])
    -   `FunctionStartOfBodySpacing` from KtLint - [[ref]]([ref])
    -   `NullableTypeSpacing` from KtLint - [[ref]]([ref])
    -   `ParameterListSpacing` from KtLint - [[ref]]([ref])
    -   `SpacingBetweenFunctionNameAndOpeningParenthesis` from KtLint - [[ref]]([ref])
    -   `TrailingCommaOnCallSite` from KtLint - [[ref]]([ref])
    -   `TrailingCommaOnDeclarationSite` from KtLint - [[ref]]([ref])
    -   `TypeParameterListSpacing` from KtLint - [[ref]]([ref])
-   We added a new ruleset called `detekt-rules-ruleauthors` containing rules for Rule Authors to enforce best practices on detekt rules such as the new `ViolatesTypeResolutionRequirements` - [[ref]]([ref]) [[ref]]([ref])
-   We added a new ruleset called `detekt-rules-libraries` containing rules mostly useful for Library Authors - We moved the following rules inside `ForbiddenPublicDataClass`, `LibraryCodeMustSpecifyReturnType`, `LibraryEntitiesShouldNotBePublic` this new ruleset - See Migration below on how to migrate [[ref]]([ref])
-   We added support for JVM toolchain. This means that detekt will now respect the JDK toolchain you specify on your Gradle configuration. You will also be able to specify a custom JDK home with the `--jdk-home` CLI parameter - [[ref]]([ref])
-   Improvement for Type Resolution
    -   We will now skip rules annotated with `@RequiresTypeResolution` when without Type Resolution - [[ref]]([ref])
    -   We will warn users if they run rules requiring Type Resolution when Type Resolution is disabled, so they're not silently skipped - [[ref]]([ref])
-   Improvement for Config Management
    -   We added exhaustiveness check during config validation. You can enable it `checkExhaustiveness: true` in your config file. This is disabled by default. - [[ref]]([ref])
    -   We added support for generating custom configuration for rule authors - [[ref]]([ref])
-   Deprecations & Removals
    -   We deprecated the MultiRule class as it was overly complicated. The suggested approach is to just provide separated rules. - [[ref]]([ref])
    -   The `--fail-fast` CLI flag (and `failFast` Gradle property) has been removed. It was deprecated since 1.16.x - [[ref]]([ref])
    -   We **deprecated** the following rules `DuplicateCaseInWhenExpression`, `MissingWhenCase`, `RedundantElseInWhen` as the Kotlin Compiler is already reporting errors for those scenarios - [[ref]]([ref])
    -   We removed the `--print-ast` CLI flag as [PsiViewer](https://www.jetbrains.com/help/idea/psi-viewer.html) provides the same features - [[ref]]([ref])
-   Notable changes to existing rules
    -   `ArrayPrimitive` is now working only with Type Resolution - [[ref]]([ref])
    -   `WildcardImport` is now running also on tests by default - [[ref]]([ref])
    -   `ForbiddenImport` allows now to specify a reason for every forbidden import - [[ref]]([ref])
    -   `IgnoredReturnValue`: option `restrictToAnnotatedMethods` is now deprecated in favor of `restrictToConfig` - [[ref]]([ref])
-   This version of detekt is built with Gradle `v7.5.1`, AGP `7.3.1`, Kotlin `1.7.21` and KtLint `0.47.1` (see [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]))
-   The minimum supported Gradle version is now `v6.7.1` - [[ref]]([ref])

##### Migration

We deprecated a number of rules in this release.

You should update your config file as follows:

```diff
  potential-bugs:
    active: true
    ...
-   DuplicateCaseInWhenExpression:
-     active: true
    ...
-   MissingWhenCase:
-     active: true
-     allowElseExpression: true
    ...
-   RedundantElseInWhen:
-     active: true

  style:
    active: true
    ...
-   ForbiddenPublicDataClass:
-     active: true
-     excludes: ['**']
-     ignorePackages:
-       - '*.internal'
-       - '*.internal.*'
    ...
-   LibraryCodeMustSpecifyReturnType:
-     active: true
-     excludes: ['**']
    ...
-   LibraryEntitiesShouldNotBePublic:
-     active: true
-     excludes: ['**']
```

If you wish to use the `libraries` ruleset we introduced you should add the following to your config file:

```diff
+ libraries:
+   active: true
+   ForbiddenPublicDataClass:
+     active: false
+   LibraryEntitiesShouldNotBePublic:
+     active: false
+   LibraryCodeMustSpecifyReturnType:
+     active: true
```

and add the following to your `build.gradle` file:

```kotlin
detektPlugins("io.gitlab.arturbosch.detekt:detekt-rules-libraries:$version")
```

If you're using our KtLint wrapper (i.e. `detekt-formatting`) you should also update your config file as follows:

```diff
formatting:
  active: true
  ...
- TrailingComma:
-   active: false
-   autoCorrect: true
-   allowTrailingComma: false
-   allowTrailingCommaOnCallSite: false
  ...
+ TrailingCommaOnCallSite:
+   active: false
+   autoCorrect: true
+   useTrailingCommaOnCallSite: false
+ TrailingCommaOnDeclarationSite:
+   active: false
+   autoCorrect: true
+   useTrailingCommaOnDeclarationSite: false
```

##### Changelog

-   ReturnCount: correctly count assignment expressions with elvis return as guard clauses - [[ref]]([ref])
-   UnnecessaryPartOfBinaryExpression: fix false positive with pair creation - [[ref]]([ref])
-   False positive at `UnnecessaryPartOfBinaryExpression` - [[ref]]([ref])
-   Update documentation for TrailingComma rules - [[ref]]([ref])
-   `TrimMultilineRawString` false-positive on annotation parameters - [[ref]]([ref])
-   detekt 1.22.0-RC1 -> 1.22.0-RC2 breaks UnreachableCode - [[ref]]([ref])
-   detekt 1.22.0-RC1 -> 1.22.0-RC2 breaks ignoreAnnotated - [[ref]]([ref])
-   Fix issues introduced by [ref] - [[ref]]([ref])
-   MultilineLambdaItParameter: fix false positive for one-line statements with a lambda argument - [[ref]]([ref])
-   UseArrayLiteralsInAnnotations: fix false negative with primitive array factory calls - [[ref]]([ref])
-   TrimMultilineRawString: fix false positive when it's expected as constant - [[ref]]([ref])
-   Fix false negative `SafeCast` with no braces - [[ref]]([ref])
-   Update gradle/wrapper-validation-action digest to 55e685c - [[ref]]([ref])
-   Grant permission for type resolution Gradle job - [[ref]]([ref])
-   Fix ObjectPropertyNaming Rule false positive - [[ref]]([ref])
-   Fix LambdaParameterNaming rule false positive - [[ref]]([ref])
-   Fix ReturnCount false positive when excludeReturnFromLambda is enabled - [[ref]]([ref])
-   CognitiveComplexity: count else/else-if as one complexity - [[ref]]([ref])
-   Fix false positive MultilineRawStringIndentation with tab indentation - [[ref]]([ref])
-   Don't show the number of issues generating the BindingContext - [[ref]]([ref])
-   Make detekt less noisy - [[ref]]([ref])
-   New ruleauthors rule for Entity.from(x.nameIdentifier ?: x) -> Entity.atName(x) - [[ref]]([ref])
-   Separating ComplexMethod rule into CyclomaticComplexMethod and CognitiveComplexMethod - [[ref]]([ref])
-   Improve error reporting for CascadingCallWrapping - [[ref]]([ref])
-   TrimMultilineRawString: fix false positive with not a raw string - [[ref]]([ref])
-   BooleanPropertyNaming highlight only the name of the variable - [[ref]]([ref])
-   Deprecate `TrailingComma` as it's now split in two rules - [[ref]]([ref])
-   Remove unused constant - [[ref]]([ref])
-   Report if/else as issue location instead of block - [[ref]]([ref])
-   Remove some unnecessary suppressions - [[ref]]([ref])
-   Check FormattingRule is auto-correctable by information provided by ktlint - [[ref]]([ref])
-   Fix false negative MultilineLambdaItParameter on complex multiline single statement - [[ref]]([ref])
-   ObjectPropertyNaming: fix false positive with top level properties - [[ref]]([ref])
-   Remove usage of MPP targets function for JVM-only projects - [[ref]]([ref])
-   UnnecessaryNotNullCheck: fix false negative with smart casted arguments - [[ref]]([ref])
-   Add missing overlapping info & fix rules URLs - [[ref]]([ref])
-   AlsoCouldBeApply: fix false positive when all statements are not `it`-started expressions - [[ref]]([ref])
-   UnusedPrivateMember: fix false negative with named arguments - [[ref]]([ref])
-   Change requires type resolution rule warning to debug level to not spam the user console - [[ref]]([ref])
-   Report UseDataClass findings on class name - [[ref]]([ref])
-   Report LabeledExpression as the label instead of the whole expression - [[ref]]([ref])
-   Report CastToNullableType at the cast operator instead of the whole expression - [[ref]]([ref])
-   Convert previously known string property to list based on default value - [[ref]]([ref])
-   CastToNullableType: highlights too much - [[ref]]([ref])
-   UseDataClass flags the whole class body, not just the name - [[ref]]([ref])
-   CanBeNonNullable: explain why the rule does what it does. - [[ref]]([ref])
-   Differentiate between correctable and non-correctable KtLint rules - [[ref]]([ref])
-   ReturnCount 1.22.0 crashes on valid 1.21.0 config property excludedFunctions when using --all-rules cli flag - [[ref]]([ref])
-   LabeledExpression to highlight only label - [[ref]]([ref])
-   Use the correct source directory set on JVM - [[ref]]([ref])
-   Get Android variant compile classpath from compileConfiguration - [[ref]]([ref])
-   Use list config for `FunctionOnlyReturningConstant>excludedFunctions` - [[ref]]([ref])
-   MaxLineLength: raw typo and test cleanup - [[ref]]([ref])
-   EndOfSentenceFormat: fix HTML tag heuristic - [[ref]]([ref])
-   Fix EndOfSentenceFormat highlight - [[ref]]([ref])
-   Introduce configFile property on DetektGenerateTask - [[ref]]([ref])
-   Improve debug suggestion message - [[ref]]([ref])
-   Fat-Jar version of detekt-generator module - [[ref]]([ref])
-   Toolchains docs - [[ref]]([ref])
-   Adopt new AGP dsl - [[ref]]([ref])
-   NonBooleanPropertyPrefixedWithIs: Allow boolean functions - [[ref]]([ref])
-   Provide the current classpath inside `KotlinEnvironmentResolver` - [[ref]]([ref])
-   Fix false-positive on `NestedScopeFunctions` - [[ref]]([ref])
-   Use convention method to set task property defaults - [[ref]]([ref])
-   Update docusaurus monorepo to v2.1.0 - [[ref]]([ref])
-   detektVersionReplace.js plugin is not replacing all [detekt_version] tags on website - [[ref]]([ref])
-   Update ktlint rule doc links - [[ref]]([ref])
-   Remove redundant rule config for rules enabled by default - [[ref]]([ref])
-   UnusedPrivateMember: fix false positive with backtick parameters - [[ref]]([ref])
-   Improve MultilineRawStringIndentation - [[ref]]([ref])
-   UnnecessaryLet: fix false positive with with invoke operator calls - [[ref]]([ref])
-   Introduce baseline tooling api - [[ref]]([ref])
-   Allow secondary constructors to reference CoroutineDispatchers - [[ref]]([ref])
-   Update `UnnecessaryAbstractClass` issue description to be less verbose - [[ref]]([ref])
-   Update plugin com.gradle.common-custom-user-data-gradle-plugin to v1.8.0 - [[ref]]([ref])
-   Pin dependencies - [[ref]]([ref])
-   Remove rule from NamingRules multi rule - [[ref]]([ref])
-   Run all rules from EmptyBlocks multi rule individually - [[ref]]([ref])
-   Run all rules from KDocStyle multi rule individually - [[ref]]([ref])
-   Docs: GitHub - Add link to configure Sarif severity alert level - [[ref]]([ref])
-   Fix errors with `detektGenerateConfig` - [[ref]]([ref])
-   Forbid constructors with `ForbiddenMethodCall` - [[ref]]([ref])
-   Update github/codeql-action digest to 2ca79b6 - [[ref]]([ref])
-   Allow to ignore overloaded methods for the complex interface rule ([ref]) - [[ref]]([ref])
-   Add excludesRawStrings in MaxLineLength - [[ref]]([ref])
-   Enable Predictive Test Selection for local builds - [[ref]]([ref])
-   Update dependency org.kohsuke:github-api to v1.307 - [[ref]]([ref])
-   Update dependency com.github.ajalt:clikt to v2.8.0 - [[ref]]([ref])
-   Update docusaurus monorepo to v2.0.1 - [[ref]]([ref])
-   Run build-logic Kotlin compilation out of process on CI - [[ref]]([ref])
-   Add information about exhaustiveness check to documentation - [[ref]]([ref])
-   Use getter when determining whether custom config path is set in DetektGenerateConfigTask - [[ref]]([ref])
-   Limit Kotlin version warning suppression scope in build - [[ref]]([ref])
-   Re-enable warnings as errors for detekt-gradle-plugin - [[ref]]([ref])
-   Bundle slf4j-nop in detekt-formatting JAR - [[ref]]([ref])
-   Fix false negative for UseRequire when thrown in conditional block - [[ref]]([ref])
-   Allow parentheses for unclear precedence with range operator - [[ref]]([ref])
-   Mark apiDump task as incompatible with configuration cache - [[ref]]([ref])
-   Improve binding context management - [[ref]]([ref])
-   `RedundantExplicitType` add annotation `@RequiresFullAnalysis` - [[ref]]([ref])
-   Disable `ExitOutsideMain` if `contextBinding` is empty - [[ref]]([ref])
-   Use list config for `DataClassContainsFunctions>conversionFunctionPrefix` - [[ref]]([ref])
-   Support proper globbing in `ReturnCount` - [[ref]]([ref])
-   Improve finding message of ExplicitItLambdaParameter - [[ref]]([ref])
-   Update JamesIves/github-pages-deploy-action digest to 13046b6 - [[ref]]([ref])
-   UnusedUnaryOperator: fix false positive with var assignment and if expression - [[ref]]([ref])
-   Tag publishPlugins task as incompatible with configuration cache - [[ref]]([ref])
-   Make verifyGeneratorOutput task configuration cache compatible - [[ref]]([ref])
-   Remove obsolete FeatureInAlphaState opt in - [[ref]]([ref])
-   Remove explicit RequiresOptIn compiler flag - [[ref]]([ref])
-   Use Gradle's configuration cache by default - [[ref]]([ref])
-   Detect undocumented protected classes, properties, and functions - [[ref]]([ref])
-   ReturnCount.excludedFunctions should be a `List<String>` - [[ref]]([ref])
-   Make ForbiddenMethodCall to support property getters/setters and method references - [[ref]]([ref])
-   Refactor Gradle tasks to use Gradle's managed properties - [[ref]]([ref])
-   Add option to add a reason to `ForbiddenMethodCall` - [[ref]]([ref])
-   UnnecessaryParentheses: add options to allow in ambiguous cases - [[ref]]([ref])

##### Dependency Updates

-   Update dependency com.android.tools.build:gradle to v7.3.1 - [[ref]]([ref])
-   Update plugin com.gradle.enterprise to v3.11.2 - [[ref]]([ref])
-   Update dependency org.jetbrains.dokka to v1.7.20 - [[ref]]([ref])
-   Update dependency org.yaml:snakeyaml to v1.33 - [[ref]]([ref])
-   Update dependency org.spekframework.spek2:spek-dsl-jvm to v2.0.19 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.2.2 - [[ref]]([ref])
-   Update org.jetbrains.kotlinx - [[ref]]([ref])
-   Update dependency org.jetbrains.dokka to v1.7.10 - [[ref]]([ref])
-   Bump ktlint to version 0.46.1 - [[ref]]([ref])
-   AssertJ 3.23.1 - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Document and test edge cases for ForbiddenMethodCall function signatures - [[ref]]([ref])
-   Fix invalid syntaxes in test code - [[ref]]([ref])
-   Improve raw strings format - [[ref]]([ref])
-   Enable trim multiline raw string - [[ref]]([ref])
-   Remove old configurations - [[ref]]([ref])
-   Improve tests in UnnecessaryParenthesesSpec - [[ref]]([ref])
-   Remove multi rule FileParsingRule - [[ref]]([ref])
-   Remove unused dry run properties from baseline/config tasks - [[ref]]([ref])
-   remove SimpleGlob in favor of String.simplePatternToRegex() - [[ref]]([ref])
-   Remove unused property - [[ref]]([ref])
-   Assert end source locations - [[ref]]([ref])
-   Forbid usage of DiagnosticUtils.getLineAndColumnInPsiFile - [[ref]]([ref])
-   Configure 'ForbiddenImport' to use value and reason - [[ref]]([ref])
-   Enable Kotlin's new approach to incremental compilation - [[ref]]([ref])
-   Fix current indentation - [[ref]]([ref])

See all issues at: [1.22.0](https://code.example.com/detekt/detekt/milestone/87)

#### 1.21.0 - 2022-07-16

We're delighted to announce the next upcoming stable release of detekt: `1.21.0` 🎉
This release is coming with 6 new rules, new API and functionalities and several stability improvements.

We want to thank you very much [our Sponsors](https://github.com/sponsors/detekt) for the support in those last months. The work behind detekt is all happening on a voluntary basis, and we're more than grateful for all the support we get from the Open Source Ecosystem.

We're also excited to announce that we're now having an [Open Source Gradle Enterprise](https://ge.detekt.dev) instance. When building the detekt projects, you'll benefit from the Gradle Remote Cache that this instance is providing!

Finally, we want to take the opportunity to thank our contributors for testing, bug reporting and helping
us release this new version of detekt. You're more than welcome to join our community on the [#detekt](https://kotlinlang.slack.com/archives/C88E12QH4) channel on KotlinLang's Slack (you can [get an invite here](https://surveys.jetbrains.com/s3/kotlin-slack-sign-up)).

##### Notable Changes

-   We enabled ~30 new rules by default which we believe are now stable enough. - [[ref]]([ref])
-   We added **7** new Rules to detekt
    -   `NullableBooleanCheck` - [[ref]]([ref])
    -   `CouldBeSequence` - [[ref]]([ref])
    -   `UnnecessaryBackticks` - [[ref]]([ref])
    -   `ForbiddenSuppress` - [[ref]]([ref])
    -   `MaxChainedCallsOnSameLine` - [[ref]]([ref])
    -   `CascadingCallWrapping` - [[ref]]([ref])
    -   `NestedScopeFunctions` - [[ref]]([ref])
-   We added support for Markdown reports - [[ref]]([ref])
-   We now allow users and rule authors to specify a **reason** for every value in the config file - [[ref]]([ref]) Please note that this feature requires a rule to be extended to support it. If you're a rule author you can start using it right away in your rule. We're looking into using this feature in some first party rule starting from detekt `1.22.0`.
-   We now report as warnings the Strings in the config file that can be converted to be an array - [[ref]]([ref])
-   We added a dependency on **ConTester** to help us verify concurrency scenarios for detekt - [[ref]]([ref])
-   For contributors: we restructured our build setup to be use **Gradle composite build** - [[ref]]([ref])

##### Migration

We fixed a bug related to function with KDocs and how their location in the source code was calculated (see [[ref]]([ref]) and [[ref]]([ref])).

Because of this, some users might have to **recreate their baseline** as the location of such functions are not matched anymore against the baseline. You can do so by deleting your old baseline and invoking the `detektBaseline` task (or the corresponding task, based on your configuration).

##### Changelog

-   ReturnCount: Make configuration parameter more explicit - [[ref]]([ref])
-   Remove redundant null check - [[ref]]([ref])
-   Drop redundant Gradle workaround - [[ref]]([ref])
-   Update ktlint links from website to readme - [[ref]]([ref])
-   Improve extensions.doc format with admonitions - [[ref]]([ref])
-   Update docusaurus monorepo to v2.0.0-beta.22 - [[ref]]([ref])
-   Enable strict Kotlin DSL precompiled script plugins accessors generation - [[ref]]([ref])
-   MaxChainedCallsOnSameLine: don't count package references as chained calls - [[ref]]([ref])
-   Xml Report Merger now merges duplicate smells across input report files - [[ref]]([ref])
-   Add ending line and column to Location.kt - [[ref]]([ref])
-   Fix type resolution link in Contributing.md - [[ref]]([ref])
-   [ref] Fix MaxChainedCallsOnSameLine false positives - [[ref]]([ref])
-   Add endColumn/endLine to SARIF region - [[ref]]([ref])
-   Removed UnnecessaryAbstractClass if it inherits from a abstract class - [[ref]]([ref])
-   Only recommend using index accessors for Java classes that are known collections - [[ref]]([ref])
-   UnusedImports: fix false positive for unresolved imports - [[ref]]([ref])
-   Fix Signatures.kt:buildFunctionSignature - [[ref]]([ref])
-   Loading a specific resource from a module must use class from module - [[ref]]([ref])
-   Update github/codeql-action digest to 3f62b75 - [[ref]]([ref])
-   Show finding at declaration name instead of the whole declaration - [[ref]]([ref])
-   NamedArguments: don't count trailing lambda argument - [[ref]]([ref])
-   Address TextLocation for Wrapping - [[ref]]([ref])
-   Support markdown report in Gradle plugin - [[ref]]([ref])
-   Fix false-negative for CanBeNonNullable - [[ref]]([ref])
-   Give a better error message for --jvm-target - [[ref]]([ref])
-   Fix rule code samples to be valid Kotlin code - [[ref]]([ref])
-   Use plain ASCII output in standard reports - [[ref]]([ref])
-   UnnecessaryApply: fix false negative for assignment - [[ref]]([ref])
-   Support disabling config validation via tooling spec - [[ref]]([ref])
-   UnusedPrivateMember: highlight declaration name - [[ref]]([ref])
-   Provide a priority field for DetektProvider - [[ref]]([ref])
-   CastToNullableType: allow casting null keyword - [[ref]]([ref])
-   Update plugin com.gradle.common-custom-user-data-gradle-plugin to v1.7.2 - [[ref]]([ref])
-   Set strict dependency on tested Kotlin compiler version - [[ref]]([ref])
-   Simplify regular expressions - [[ref]]([ref])
-   Remove redundant character escape in RegExp - [[ref]]([ref])
-   Reformat Markdown files to comply with the spec - [[ref]]([ref])
-   UnnecessaryInnerClass: fix false negative with `this` references - [[ref]]([ref])
-   UselessCallOnNotNull: fix false positive for unresolved types - [[ref]]([ref])
-   Update MagicNumber rule to exclude .kts files - [[ref]]([ref])
-   CanBeNonNullable: fix false positives for parameterized types - [[ref]]([ref])
-   UnnecessaryInnerClass: fix false positives labeled expression to outer class - [[ref]]([ref])
-   UnnecessaryInnerClass: add test for safe qualified expressions - [[ref]]([ref])
-   Fix a confusing Regex in the Compose webpage - [[ref]]([ref])
-   Fix edit URLs for the website - [[ref]]([ref])
-   detektGenerateConfig adds the configuration of plugins - [[ref]]([ref])
-   Update dependency prism-react-renderer to v1.3.3 - [[ref]]([ref])
-   Search in all versions.properties, not just the first one [ref] - [[ref]]([ref])
-   Improve exception message - [[ref]]([ref])
-   Fix ValShouldBeVar false positive inside unknown type - [[ref]]([ref])
-   Add a recent conference talk link - [[ref]]([ref])
-   False positive for unused imports [ref] - [[ref]]([ref])
-   Revert "Display dynamic --jvm-target values when using --help flag ([ref])" - [[ref]]([ref])
-   UnnecessaryAbstractClass: report only the class name - [[ref]]([ref])
-   Fix wrong replacement suggestion for UnnecessaryFilter - [[ref]]([ref])
-   UseOrEmpty: fix false positive for indexing operator calls with type parameters - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethod: fix false positive for get operators with type parameters - [[ref]]([ref])
-   Add tests for [ref] - [[ref]]([ref])
-   Add documentation link for rules in html report - [[ref]]([ref])
-   Improve rule documentaion and smell message of NamedArguments - [[ref]]([ref])
-   Improve issue description and smell message of DestructuringDeclarationWithTooManyEntries - [[ref]]([ref])
-   NestedScopeFunctions - Add rule for nested scope functions - [[ref]]([ref])
-   Partially drop redundant usage of "dry run" in Gradle plugin tests - [[ref]]([ref])
-   Allow additionalJavaSourceRootPaths to be defined on a contributor - [[ref]]([ref])
-   Report KDoc comments that refer to non-public properties of a class - [[ref]]([ref])
-   Self-inspect the detekt-gradle-plugin - [[ref]]([ref])
-   Pass args to DetektInvoker as `List<String>` - [[ref]]([ref])
-   Cleanup Gradle Plugin Publications - [[ref]]([ref])
-   Break a dependency between `detekt-gradle-plugin` and `detekt-utils` - [[ref]]([ref])
-   Remove suspend lambda rule with CoroutineScope receiver due to not de… - [[ref]]([ref])
-   `VarCouldBeVal`: Add configuration flag `ignoreLateinitVar` - [[ref]]([ref])
-   UnnecessaryInnerClass: fix false positive with references to function type variables - [[ref]]([ref])
-   Fix false positive on VarCouldBeVal in generic classes - [[ref]]([ref])
-   OutdatedDocumentation: fix false positive with no primary constructor - [[ref]]([ref])
-   Android Gradle: add javac intermediates to classpath - [[ref]]([ref])
-   OptionalWhenBraces: fix false negative when the single statement has comments inside - [[ref]]([ref])
-   Document pre-commit hook for staged files - [[ref]]([ref])
-   Enable rules by default for `1.21` - [[ref]]([ref])

##### Dependency Updates

-   Update plugin binaryCompatibilityValidator to v0.12.0 - [[ref]]([ref])
-   Update dependency gradle to v7.5 - [[ref]]([ref])
-   Update plugin binaryCompatibilityValidator to v0.11.0 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.6.3 - [[ref]]([ref])
-   Update dependency org.jetbrains.dokka to v1.7.0 - [[ref]]([ref])
-   Update plugin binaryCompatibilityValidator to v0.10.1 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.6.2 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.2.1 - [[ref]]([ref])
-   Update plugin binaryCompatibilityValidator to v0.10.0 - [[ref]]([ref])
-   Update dependency io.mockk:mockk to v1.12.4 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.2.0 - [[ref]]([ref])
-   Add dependency-analysis plugin and implement some recommendations - [[ref]]([ref])
-   Add dependency on slf4j-nop to silence warning - [[ref]]([ref])
-   Update plugin dokka to v1.6.21 - [[ref]]([ref])
-   Update org.jetbrains.kotlin to v1.6.21 - [[ref]]([ref])
-   Update dependency com.github.breadmoirai:github-release to v2.3.7 - [[ref]]([ref])
-   Update plugin binaryCompatibilityValidator to v0.9.0 - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Fix `ComplexMethod` debt and refactor code - [[ref]]([ref])
-   Fix ReturnCount debt and refactor code - [[ref]]([ref])
-   Add test for ForbiddenMethodCall with getters - [[ref]]([ref])
-   Measure flakyness on Windows CI - [[ref]]([ref])
-   Declare nested test classes as non-static - [[ref]]([ref])
-   Remove deprecated usages in gradle-plugin test - [[ref]]([ref])
-   Remove reference to contributor list - [[ref]]([ref])
-   Add missing image - [[ref]]([ref])
-   Upgrade to GE enterprise 3.10 - [[ref]]([ref])
-   Fix broken snapshot publishing - [[ref]]([ref])
-   Remove pending Gradle version milestones from comments - [[ref]]([ref])
-   Add more tests for Annotation Suppressor - [[ref]]([ref])
-   fix: add test case that fails if environment is not properly set up - [[ref]]([ref])
-   Disable UnusedImports for the detekt project - [[ref]]([ref])
-   Remove Unnecesary a contributor - [[ref]]([ref])
-   Update the argsfile to unblock `runWithArgsFile` failing locally - [[ref]]([ref])

See all issues at: [1.21.0](https://code.example.com/detekt/detekt/milestone/86)

#### 1.20.0 - 2022-04-14

We're extremely excited to share with you all the next upcoming stable release of detekt: `1.20.0` 🎉
This release is coming with 16 new rules, new API and functionalities and several stability improvements.

First, much thanks to our sponsors ❤️ as we were able to buy a domain and move our website to [https://detekt.dev/](https://detekt.dev/).

As for the feature shipped, we work a lot on the Reporting side: we added a new type of reporting, improved the styling of the existing one and
generally reduced the unnecessary warnings of run with type resolution.

For rules like `ForbiddenMethod` where you can configure a signature of a method you want to use in your rule, we added a new syntax
that allows to reference generic methods & extension functions.

We update a lot of the libraries we depend on bringing detekt up to the ecosystem: KtLint 0.45.2, Kotlin 1.6.20 and Gradle 7.4.2 to name a few.

Finally, we also migrated all of our tests **from Spek to JUnit**. This was a huge effort that will hopefully make easier for contributors
to be involved with detekt.

As always, we want to take the opportunity to thank our contributors for testing, bug reporting and helping
us release this new version of detekt. You're more than welcome to join our community on the [#detekt](https://kotlinlang.slack.com/archives/C88E12QH4) channel on KotlinLang's Slack (you can [get an invite here](https://surveys.jetbrains.com/s3/kotlin-slack-sign-up)).

##### Notable Changes

-   With this detekt version, rule authors **can define the default configuration** for their custom rules. This default configuration will be merged together with the user configuration and can be overridden by the user if they wish. More on this here [[ref]]([ref]). The `formatting` ruleset provided by detekt is updated to use this new mechanism - [[ref]]([ref])
-   We've added **16 new rules**:
    -   UnnecessaryInnerClass - [[ref]]([ref])
    -   CanBeNonNullableProperty - [[ref]]([ref])
    -   NullCheckOnMutableProperty - [[ref]]([ref])
    -   SuspendFunWithCoroutineScopeReceiver - [[ref]]([ref])
    -   ElseCaseInsteadOfExhaustiveWhen - [[ref]]([ref])
    -   TrailingComma - From KtLint - [[ref]]([ref])
    -   UnnecessaryParenthesesBeforeTrailingLambda - From KtLint - [[ref]]([ref])
    -   BlockCommentInitialStarAlignment - From KtLint - [[ref]]([ref])
    -   CommentWrapping - From KtLint - [[ref]]([ref])
    -   DiscouragedCommentLocation - From KtLint - [[ref]]([ref])
    -   FunKeywordSpacing - From KtLint - [[ref]]([ref])
    -   FunctionTypeReferenceSpacing - From KtLint - [[ref]]([ref])
    -   KdocWrapping - From KtLint - [[ref]]([ref])
    -   ModifierListSpacing - From KtLint - [[ref]]([ref])
    -   TypeArgumentListSpacing - From KtLint - [[ref]]([ref])
    -   Wrapping - From KtLint - [[ref]]([ref])
-   We've made several improvements to the **console reporting**:
    -   The HTML report has now a better CSS styling - [[ref]]([ref])
    -   The default reporting format is now `LiteFindingsReport` (which is more compact reporting and similar to other tools in the ecosystem. [You can see an example here]([ref])) - [[ref]]([ref]).
    -   We've added issue details to findings on `FindingsReport` and `FileBasedFindingsReporter` - [[ref]]([ref])
    -   We suppressed several warnings reported when running with type resolution - [[ref]]([ref])
-   We fixed a **regression** introduced in `1.19.0` for users using `ignoreAnnotated` running **without type resolution** - [[ref]]([ref])
-   For rules like `ForbiddenMethod` where you can specify a method name in the config file, now we added support for:
    -   Matching functions with generics - [[ref]]([ref])
    -   Matching extension functions - [[ref]]([ref])
-   We've fixed a security vulnerability related to XML parsing - [[ref]]([ref])
-   We've changed the behavior of the baseline task. Now the baseline is always update, even if you fixed all the issues in your codebase - [[ref]]([ref])
-   We now enable the naming ruleset by default also on tests. Previously they were excluded - [[ref]]([ref])
-   This version of detekt is built with Gradle `v7.4.2`, AGP `7.1.3` and Kotlin `1.6.20` (see [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]))
-   This version of detekt is wrapping KtLint version `0.45.2` (see [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]))
-   For contributors: we migrated all our tests **from Spek to JUnit** due to better support and tooling [[ref]]([ref]).

##### Changelog

-   Display dynamic --jvm-target values when using --help flag - [[ref]]([ref])
-   CanBeNonNullable shouldn't consider abstract properties - [[ref]]([ref])
-   NonBooleanPropertyPrefixedWithIs: Allow boolean function reference - [[ref]]([ref])
-   [VarCouldBeVal] fix overrides false positives - [[ref]]([ref])
-   Add ignoreOverridden support for BooleanPropertyNaming rule - [[ref]]([ref])
-   Fix regression generating configuration - [[ref]]([ref])
-   Fix concurrency issue when creating PomModel ([ref]) - [[ref]]([ref])
-   UnnecessaryAbstractClass: fix false positive when the abstract class has properties in the primary constructor - [[ref]]([ref])
-   Properly set toolVersion on DetektExtension - [[ref]]([ref])
-   NamedArguments: Ignore when argument values are the same as the parameter name - [[ref]]([ref])
-   Parallel invocation of AnalysisFacade fails spuriously in 1.20.0-RC1 - [[ref]]([ref])
-   NoSuchElementException after updating to 1.20.0-RC1 - [[ref]]([ref])
-   Better error classification in Gradle Enterprise. - [[ref]]([ref])
-   Fix for missing /kotlin folder when running on Android projects - [[ref]]([ref])
-   Deprecate continuationIndentSize from the Indentation rule - [[ref]]([ref])
-   Fix performance issue for regexp in Reporting.kt - [[ref]]([ref])
-   Revert "trim values when parsing the baseline ([ref])" - [[ref]]([ref])
-   Fix AutoCorrection crashing with Missing extension point - [[ref]]([ref])
-   Make DoubleMutabilityForCollection configurable and set a DoubleMutability alias - [[ref]]([ref])
-   Fix `AnnotationExcluder` - [[ref]]([ref])
-   Fix false positive of UnnecessaryInnerClass - [[ref]]([ref])
-   [MaxLineLength] Fix signature in for blank characters in the Baseline - [[ref]]([ref])
-   Fix overridden function reporting for CanBeNonNullable rule - [[ref]]([ref])
-   Set the name of functions and paramenters between ` to improve the readability - [[ref]]([ref])
-   update InvalidPackageDeclaration to report if rootPackage is not present - [[ref]]([ref])
-   [VarCouldBeVal] Override vars will not be flagged if bindingContext is not set - [[ref]]([ref])
-   Document the overlapping rules from `formatting` - [[ref]]([ref])
-   Match functions signatures with lambdas on it - [[ref]]([ref])
-   Add option for OutdatedDocumentation to allow param in constructor pr… - [[ref]]([ref])
-   Ignore private operators when we don't have ContextBingding in UnusedPrivateMember - [[ref]]([ref])
-   Add documentation for `Suppressor`s - [[ref]]([ref])
-   [FunctionNaming] Don't allow the usage of ` in function names - [[ref]]([ref])
-   Add list of functions to skip in IgnoredReturnValue rule - [[ref]]([ref])
-   Extend CanBeNonNullable rule to check function params - [[ref]]([ref])
-   Extend VarCouldBeVal to include analysis of file- and class-level properties - [[ref]]([ref])
-   Formulate rule/sample-extensions descriptions consistently - [[ref]]([ref])
-   Fix false-positive on ExplicitCollectionElementAccessMethod - [[ref]]([ref])
-   Fixes false negatives in `UnnecessaryAbstractClass` - [[ref]]([ref])
-   Add first draft of a rule description style guide - [[ref]]([ref])
-   Forbid usage of java.lang.ClassLoader.getResourceAsStream - [[ref]]([ref])
-   Update Sponsor button to detekt's one - [[ref]]([ref])
-   [OptionalUnit] Allow a function to declare a Unit return type when it uses a generic function initializer - [[ref]]([ref])
-   Completely-empty abstract classes will now be flagged by UnnecessaryAbstractClass - [[ref]]([ref])
-   Fix false positive in RethrowCaughtException for try with more than one catch ([ref]) - [[ref]]([ref])
-   Testing and rule improvement for EmptyElseBlock - [[ref]]([ref])
-   UnusedPrivateMember should not report external classes/interfaces - [[ref]]([ref])
-   [UseDataClass] Do not report on `inner` classes - [[ref]]([ref])
-   Support jvmTarget 17 - [[ref]]([ref])
-   UnderscoresInNumericLiterals: Allow numbers with non standard groupings - [[ref]]([ref])
-   Introduce DefaultValue type - [[ref]]([ref])

##### Dependency Updates

-   Update plugin dokka to v1.6.20 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.1.3 - [[ref]]([ref])
-   JaCoCo 0.8.8 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.6.1 - [[ref]]([ref])
-   Update dependency gradle to v7.4.2 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-html-jvm to v0.7.5 - [[ref]]([ref])
-   Update dependency gradle to v7.4.1 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.1.2 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v7.1.1 - [[ref]]([ref])
-   Update plugin pluginPublishing to v0.20.0 - [[ref]]([ref])
-   Update JamesIves/github-pages-deploy-action action to v4.2.1 - [[ref]]([ref])
-   Update JamesIves/github-pages-deploy-action action to v4.1.9 - [[ref]]([ref])
-   Update plugin gradleVersions to v0.41.0 - [[ref]]([ref])
-   Revert "Update plugin pluginPublishing to v0.19.0 ([ref])" - [[ref]]([ref])
-   Update plugin pluginPublishing to v0.19.0 - [[ref]]([ref])
-   Update dependency io.mockk:mockk to v1.12.2 - [[ref]]([ref])
-   Shadow 7.1.2 - [[ref]]([ref])
-   Update plugin dokka to v1.6.10 - autoclosed - [[ref]]([ref])
-   Update dependency org.jetbrains.dokka:jekyll-plugin to v1.6.10 - [[ref]]([ref])
-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.6.0 - [[ref]]([ref])
-   Update dependency gradle to v7.3.3 - [[ref]]([ref])
-   Update dependency org.yaml:snakeyaml to v1.30 - [[ref]]([ref])
-   Update dependency gradle to v7.3.2 - [[ref]]([ref])
-   Update plugin shadow to v7.1.1 - [[ref]]([ref])
-   Update dependency gradle to v7.3.1 - [[ref]]([ref])
-   Update plugin dokka to v1.6.0 - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Add missing Test annotations - [[ref]]([ref])
-   Add failure message assertions to Gradle's "expect failure" tests - [[ref]]([ref])
-   Drop (most) Groovy DSL tests - [[ref]]([ref])
-   Check detekt-gradle-plugin functionalTest source when running detekt task - [[ref]]([ref])
-   Fix typo in AvoidReferentialEquality rule description - [[ref]]([ref])
-   Housekeep Gradle scripts - [[ref]]([ref])
-   Refactor config printer to improve testability - [[ref]]([ref])
-   avoid usage of java stream for parameterized tests - [[ref]]([ref])
-   split rule documentation printer to improve testability - [[ref]]([ref])
-   Make VERSION_CATALOGS stable - [[ref]]([ref])
-   Enable Gradle's configuration cache by default - [[ref]]([ref])
-   Migrate detekt-rules-performance tests to JUnit - [[ref]]([ref])
-   Migrate detekt-rules-complexity tests to JUnit - [[ref]]([ref])
-   Drop Groovy DSL testing in DetektTaskDslSpec - [[ref]]([ref])
-   Reuse `setReportOutputConventions` - [[ref]]([ref])
-   Code cleanups - [[ref]]([ref])
-   Fix MaxLineLength violation on detekt main inside IgnoredReturnValue rule - [[ref]]([ref])
-   Use Java 17 for all CI jobs - [[ref]]([ref])
-   Migrate tests in detekt-rules-errorprone to junit - [[ref]]([ref])
-   Drop unused dependencies - [[ref]]([ref])
-   Update JUnit dependencies - [[ref]]([ref])
-   Fixes test for LiteFindingsReport - [[ref]]([ref])
-   Remove outdated detekt suppression - [[ref]]([ref])
-   Add test cases to RedundantSuspendModifier rule - [[ref]]([ref])
-   Refactor MultilineLambdaItParameter rule - [[ref]]([ref])
-   Formulate rule/naming descriptions consistently - [[ref]]([ref])
-   Formulate rule/bugs descriptions consistently - [[ref]]([ref])
-   Formulate rule/complexity descriptions consistently - [[ref]]([ref])
-   Formulate rule/documentation descriptions consistently - [[ref]]([ref])
-   Formulate rule/coroutines descriptions consistently - [[ref]]([ref])
-   Formulate rule/style descriptions consistently - [[ref]]([ref])
-   Formulate rule/exceptions descriptions consistently - [[ref]]([ref])
-   Formulate rule/performance descriptions consistently - [[ref]]([ref])
-   Make MultiRuleCollector.kt consistent with the DoubleMutabilityForCollection rule - [[ref]]([ref])
-   Add test for nested SwallowedException - [[ref]]([ref])
-   Disable CI for Windows & JDK8 - [[ref]]([ref])
-   Improve test description in ForEachOnRangeSpec.kt - [[ref]]([ref])
-   Don't define classes on default package - [[ref]]([ref])
-   Config file in directory test - [[ref]]([ref])
-   Remove unnecessary map lambda in test code - [[ref]]([ref])
-   Improve `AnnotationExcluder` tests - [[ref]]([ref])
-   Enable UseAnyOrNoneInsteadOfFind - [[ref]]([ref])
-   Enable ForbiddenMethodCall - [[ref]]([ref])

See all issues at: [1.20.0](https://code.example.com/detekt/detekt/milestone/85)

#### 1.19.0 - 2021-11-29

Please welcome the next upcoming stable release of detekt: `1.19.0` 🎉
This release is coming with a lot of new features, new rules, evolution in the API and stability improvements.

Specifically, we've shipped some features that will allow you to better adapt detekt to run on codebases
that are using JetPack compose with features such as [`ignoreAnnotated` and `ignoreFunction`](/docs/introduction/suppressors).

As always, we want to take the opportunity to thank our contributors for testing, bug reporting and helping
us release this new version of detekt. You're more than welcome to join our community on the [#detekt](https://kotlinlang.slack.com/archives/C88E12QH4) channel on KotlinLang's Slack (you can [get an invite here](https://surveys.jetbrains.com/s3/kotlin-slack-sign-up)).

##### Notable Changes

-   We now offer an `ignoreAnnotated` configuration key that you can use on all your rules to suppress findings if inside an annotated block (e.g. `@Composable`) - [[ref]]([ref]) and [[ref]]([ref])
-   Similarly, we now offer also an `ignoreFunction` configuration key that you can use to suppress findings if inside a function with a given name - [[ref]]([ref])
-   Report configuration is changing in the Gradle plugin. The `reports` extension on the `detekt` extension has been
    deprecated. See the Migration section below for steps to migrate to the new recommended configuration - [[ref]]([ref])
-   The `ExplicitCollectionElementAccessMethod` rule is now a type-resolution only rule - [[ref]]([ref])
-   The `InvalidPackageDeclaration` rule has been split to create the `MissingPackageDeclaration` rule - [[ref]]([ref])
-   The `ForbiddenComment` rule now offers a `customMessage` configuration key - [[ref]]([ref])
-   We bumped ktlint and updated the default enabled rules to mirror what ktlint is doing - [[ref]]([ref])
-   Added a new `LambdaParameterNaming` rule, to enforce a naming convention of parameter inside lambdas - [[ref]]([ref])
-   Added a new `InjectDispatcher` rule, to check if dispatchers are injectable - [[ref]]([ref])
-   Added a new `ConsoleReport` format - [[ref]]([ref])
-   Gradle: We added the `--auto-correct` cmdline option to gradle tasks - [[ref]]([ref])
-   Gradle: We removed the `afterEvaluate` wrapper from the Android and KMM plugin - [[ref]]([ref]) and [[ref]]([ref])
-   We now test against Java 17 and stopped testing against Java 16 - [[ref]]([ref])
-   Remove library specific configurations like Jetpack Compose and Dagger from the default config - [[ref]]([ref])
-   Remove detekt-bom module - [[ref]]([ref])
-   Use reference in fallback property delegate - [[ref]]([ref])

##### Migration

Configuring reports in the Gradle plugin should be done at the task level instead of at the extension (or global) level.
The previous recommendation resulted in the report output for multiple tasks overwriting each other when multiple detekt
tasks were executed in the same Gradle run.

Before this release the recommended way to configure reports was using the `detekt` extension:

```kotlin
detekt {
    reports {
        xml {
            enabled = true
            destination = file("build/reports/detekt/detekt.xml")
        }
    }
}
```

This meant all detekt tasks would output the report to the same destination. From this detekt release you should enable
and disable reports for all tasks using the `withType` Gradle method:

```kotlin
// Kotlin DSL
tasks.withType<Detekt>().configureEach {
    reports {
        xml.required.set(true)
    }
}
```

```groovy
// Groovy DSL
tasks.withType(Detekt).configureEach {
    reports {
        xml.required.set(true)
    }
}
```

To customize the report output location configure the task individually:

```kotlin
tasks.detektMain {
    reports {
        xml {
            outputLocation.set(file("build/reports/detekt/customPath.xml"))
            required.set(true) // reports can also be enabled and disabled at the task level as needed
        }
    }
}
```

##### Changelog

-   trim values when parsing the baseline - [[ref]]([ref])
-   Fix [ref] by widening the scope to all JDKs - [[ref]]([ref])
-   Bugfix provided by [ref] needs wider scope - [[ref]]([ref])
-   Avoid false positives in MemberNameEqualsClassName - [[ref]]([ref])
-   Add two new config steps for Compose - [[ref]]([ref])
-   Set DetektJvm task source with SourceDirectorySet instead of file list - [[ref]]([ref])
-   Add documentation about how to configure Baseline task with type resolution - [[ref]]([ref])
-   Remove kotlin-gradle-plugin-api from runtime classpath - [[ref]]([ref])
-   Use appropriate annotations on source properties in Gradle tasks - [[ref]]([ref])
-   Replace usage of deprecated ConfigureUtil - [[ref]]([ref])
-   Fix test failure of ReportMergeSpec - [[ref]]([ref])
-   Revert "Remove afterEvaluate wrapper ([ref])" - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethodSpec: does not report methods that is called on implicit receiver - [[ref]]([ref])
-   UnusedPrivateMember: fix false positive with operator `in` - [[ref]]([ref])
-   Introduce UseAnyOrNoneInsteadOfFind rule - [[ref]]([ref])
-   OptionalWhenBraces: fix false negative for nested when - [[ref]]([ref])
-   Handle MultiRules in Suppressors - [[ref]]([ref])
-   Fix UselessCallOnNotNull rule - [[ref]]([ref])
-   Make detekt a bit less noisy when mixing java and kotlin files - [[ref]]([ref])
-   Workaround for JDK 8 instability when reading config - [[ref]]([ref])
-   Define FunctionSignature - [[ref]]([ref])
-   ForbiddenMethodCall: report overriding method calls - [[ref]]([ref])
-   ObjectLiteralToLambda: fix false positive when using Java interfaces with default methods - [[ref]]([ref])
-   Unit tests for TooGenericExceptionThrown - [[ref]]([ref])
-   Display correct --jvm-target values when using --help flag - [[ref]]([ref])
-   Improved `MaximumLineLength` documentation - [[ref]]([ref])
-   Report NewLineAtEndOfFile source location at end of file - [[ref]]([ref])
-   [ref] OutdatedDocumentation rule - [[ref]]([ref])
-   Don't report on platform types in NullableToStringCall - [[ref]]([ref])
-   Fix [ref]: Allow Bazel based tests to run with string test input - [[ref]]([ref])
-   Improve ForbiddenMethodCall documentation - [[ref]]([ref])
-   Report SwallowedException on catchParameter - [[ref]]([ref])
-   Enable binary compatibility validator for detekt-test and detekt-test-api - [[ref]]([ref])
-   Fix issues with Elvis operator in UnconditionalJumpStatementInLoop - [[ref]]([ref])
-   Improve documentation for naming rules - [[ref]]([ref])
-   Disable `UnsafeCallOnNullableType` on tests - [[ref]]([ref])
-   Remove annotations from LateinitUsage noncompliant block - [[ref]]([ref])
-   UnnecessaryAbstractClass: false positive when the abstract class has internal/protected abstract members - [[ref]]([ref])
-   Deprecate DefaultContext - [[ref]]([ref])
-   Fix confusing message when breaking the MultilineLambdaItParameter rule - [[ref]]([ref])
-   Remove deprecated KotlinExtension - [[ref]]([ref])
-   Add an alias for FunctionMinLength/FunctionMaxLength rules to be more descriptive - [[ref]]([ref])
-   fix report path, default path is reports/detekt/... - [[ref]]([ref])
-   Fix TextLocation of Indentation rule - [[ref]]([ref])
-   detekt-bom is going away after 1.18.0 - [[ref]]([ref])
-   UnderscoresInNumericLiterals acceptableDecimalLength is off by one - [[ref]]([ref])
-   Create rule set configurations in a safe way - [[ref]]([ref])
-   Remove UnnecessarySafeCall safeguard against ErrorType - [[ref]]([ref])

##### Dependency Updates

-   Update dependency org.jetbrains.kotlinx:kotlinx-coroutines-core to v1.5.2 - [[ref]]([ref])
-   Update dependency io.mockk:mockk to v1.12.1 - [[ref]]([ref])
-   Update dependency com.android.tools.build:gradle to v4.2.2 - [[ref]]([ref])
-   Gradle Publishing Plugin 0.17.0 - [[ref]]([ref])
-   Shadow 7.1.0 - [[ref]]([ref])
-   Dokka 1.5.31 - [[ref]]([ref])
-   Binary Compatibility Validator 0.8.0 - [[ref]]([ref])
-   Reflections 0.10.2 - [[ref]]([ref])
-   Upgrade to Gradle 7.3 - [[ref]]([ref])
-   Dokka 1.5.30 - [[ref]]([ref])
-   Kotlin 1.5.31 - [[ref]]([ref])
-   Update dependencies - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Simplify YamlConfig - [[ref]]([ref])
-   Move tests to the correct module - [[ref]]([ref])
-   Don't hide null issues - [[ref]]([ref])
-   Add functional test for type resolution for JVM - [[ref]]([ref])
-   Minor typo fix and code refactoring - [[ref]]([ref])
-   Improve Tests of UnnecesaryLet - [[ref]]([ref])
-   Fix typo in UnnecessaryLet - [[ref]]([ref])
-   Fix typo in Gradle lib definition - [[ref]]([ref])
-   Rename DoubleMutabilityInCollectionSpec to DoubleMutabilityForCollectionSpec - [[ref]]([ref])
-   Simplify conditional checks to improve coverage - [[ref]]([ref])
-   Refactor NoTabs to remove DetektVisitor - [[ref]]([ref])
-   Fix typos and grammar in rule descriptions - [[ref]]([ref])
-   Use Kotlin's ArrayDeque implementation - [[ref]]([ref])
-   Update Kotlin docs URL - [[ref]]([ref])
-   Report UntilInsteadOfRangeTo for 'rangeTo' calls - [[ref]]([ref])
-   Add tests for merging reports - [[ref]]([ref])
-   Setup Gradle functional tests - [[ref]]([ref])
-   GitHub Actions cache fixes - [[ref]]([ref])
-   Simplify where casts used unnecessarily - [[ref]]([ref])
-   Don't specify Gradle Enterprise Gradle Plugin version - [[ref]]([ref])
-   Fix baserule import in tests - [[ref]]([ref])
-   Run CLI sanity checks with Gradle - [[ref]]([ref])
-   Use Codecov GitHub Action to upload coverage - [[ref]]([ref])
-   Enable ParameterListWrapping rule on detekt codebase - [[ref]]([ref])
-   Add test cases for MagicNumber - [[ref]]([ref])
-   Fix FunctionParameterNamingSpec - [[ref]]([ref])
-   Address feedback on [ref] - [[ref]]([ref])
-   Don't skip tests that now pass - [[ref]]([ref])
-   Fixes for Kotlin 1.6.0-M1 - [[ref]]([ref])
-   Don't unnecessarily propogate opt-in requirement - [[ref]]([ref])
-   Drop junit-platform-launcher dependency - [[ref]]([ref])
-   Ensure detekt-tooling public API is stable - [[ref]]([ref])
-   Fix globing typo - [[ref]]([ref])
-   Rename and split ValidateConfig files - [[ref]]([ref])
-   Dynamic deprecation - [[ref]]([ref])
-   Fix indent issues with continuation indent - [[ref]]([ref])
-   Refactor so detekt-gradle-plugin can be added as an included build - [[ref]]([ref])
-   Migrate buildSrc to composite build - [[ref]]([ref])
-   Fix broken `applySelfAnalysisVersion` task - [[ref]]([ref])
-   Convert DetektJvmSpec to use ProjectBuilder - [[ref]]([ref])
-   Upscale JVM settings - [[ref]]([ref])
-   Gradle 7.2 - [[ref]]([ref])
-   Verify at compile time that issue id matches rule name - [[ref]]([ref])

See all issues at: [1.19.0](https://code.example.com/detekt/detekt/milestone/83)

#### 1.18.1 - 2021-08-30

This is a point release for detekt `1.18.0` containing bugfixes for problems that got discovered just after the release.

##### Notable Changes

-   MultiRule should pass correctly the BindingContext - [[ref]]([ref])
-   Allow active, excludes and includes in the rule-set configuration - [[ref]]([ref])
-   Remove Error from ThrowingExceptionsWithoutMessageOrCause because is a common name - [[ref]]([ref])
-   Fix issue IDs for ReferentialEquality and DoubleMutability - [[ref]]([ref])

See all issues at: [1.18.1](https://code.example.com/detekt/detekt/milestone/84)

#### 1.18.0 - 2021-08-12

We're more than excited to introduce you a next stable release of detekt: `1.18.0` 🎉
This release is coming with a lot of changes, new rules, evolution in the API and stability improvements.

We want to take the opportunity to thank our contributors for testing, bug reporting and helping
us release this new version of detekt.

##### Notable Changes

-   We've added two new rules: `AvoidReferentialEquality` and `BooleanPropertyNaming` (see [[ref]]([ref]) and [[ref]]([ref]))
-   This version of detekt ships with Kotlin `1.5.21`, and we're compiling with `apiVersion` set to `1.4` - [[ref]]([ref]) and [[ref]]([ref])
-   The minimum version of Gradle to use Detekt Gradle Plugin is now `6.1` - [[ref]]([ref])
-   This version of detekt has been tested against Java 16 - [[ref]]([ref])
-   We fixed a long-standing bug related to parallel execution ([ref]) - [[ref]]([ref]) and [[ref]]([ref])
-   We now use multi-line format for list options in the default detekt config file - [[ref]]([ref])
-   The rule `VarCouldBeVal` has been updated and now works only with type resolution to provide more precise findings - [[ref]]([ref])
-   We removed all the references to `Extensions.getRootArea` that is now deprecated from our codebase. This was affecting users with sporadic crashes. - [[ref]]([ref])
-   For _detekt_ rule authors: We created a Github Template that you can use to bootstrap your custom rule project: [detekt-custom-rule-template](https://github.com/detekt/detekt-custom-rule-template). You can use JitPack to host it and share your rule easily with other members of the community.
-   For _detekt_ rule authors: We finished the rework to use the annotations instead of kdoc tags in rules. Specifically configurations must be configured using `@Configuration` while auto-correction capability should be specified with the `@AutoCorrectable` annotation [[ref]]([ref]).

##### Migration

-   We renamed the `input` property inside the `detekt{}` extension of the Gradle plugin to `source`. The `input` property has been deprecated, and we invite you to migrate to the new property (see [[ref]]([ref]))

```
// BEFORE
detekt {
    input = files(...)
}

// AFTER
detekt {
    source = files(...)
}
```

-   For all rule authors: When accessing a config value within a rule, using `valueOrDefault` and `valueOrDefaultCommaSeparated` is no longer recommended. While both will remain part of the public api, they should be replaced by one of the config delegates (see [[ref]]([ref])). The key that is used to lookup the configured value is derived from the property name.

```kotlin
/* simple property */
// BEFORE
val ignoreDataClasses = valueOrDefault("ignoreDataClasses", true)
// AFTER
val ignoreDataClasses: Boolean by config(true)

/* transformed simple property */
// BEFORE
val ignoredName = valueOrDefault("ignoredName", "").trim()
// AFTER
val ignoredName: String by config("", String::trim)

/* transformed list property */
// BEFORE
val ignoreAnnotated = valueOrDefaultCommaSeparated("ignoreAnnotated", listOf("Inject", "Value"))
        .map(String::trim)
// AFTER
val ignoreAnnotated: List<String> by config(listOf("Inject", "Value")) { list ->
    list.map(String::trim)
}
```

-   For all rule authors: The types `ThresholdRule` and `LazyRegex` have been marked as deprecated and will be removed in a future release. Please migrate to config delegates.

```kotlin
/* ThresholdRule */
// BEFORE
class MyRule(config: Config, threshold: Int = 10) : ThresholdRule(config, threshold) {
    // ...
}
// AFTER
class MyRule(config: Config) : Rule(config) {
    private val threshold: Int by config(10)
    // ...
}

/* LazyRegex */
// BEFORE
private val allowedPattern: Regex by LazyRegex("allowedPatterns", "")
// AFTER
private val allowedPattern: Regex by config("", String::toRegex)
```

-   For custom rule authors: This will be the last version of detekt where we publish the `detekt-bom` artifact. This change should not affect anyone. If it affects you, [please let us know]([ref]).

##### Changelog

-   [KMP] Fix resolution of Android test classpaths - [[ref]]([ref])
-   Sort config lists - [[ref]]([ref])
-   Multiplatform tasks should not depend on check - [[ref]]([ref])
-   mark configWithFallback as unstable - [[ref]]([ref])
-   UseDataClass: fix false positive on value classes - [[ref]]([ref])
-   ImplicitUnitReturnType: don't report when expression body is 'Unit' - [[ref]]([ref])
-   Fix false positive with UnusedPrivateMember on parameter of a protected function - [[ref]]([ref])
-   ClassNaming: Don't treat Kotlin syntax ` as part of class name - [[ref]]([ref])
-   IgnoredReturnValue: fix false negative when annotation is on the class - [[ref]]([ref])
-   NoNameShadowing: fix false positive with nested lambda has implicit parameter - [[ref]]([ref])
-   UnusedPrivateMember - added handling of overloaded array get operator - [[ref]]([ref])
-   Publish bundled/Shadow JAR artifact to Maven repos - [[ref]]([ref])
-   EmptyDefaultConstructor false positive with expect and actual classes - [[ref]]([ref])
-   FunctionNaming - Allow factory function names - fix [ref] - [[ref]]([ref])
-   EndOfSentenceFormat - Fix [ref] by only calling super.visit once - [[ref]]([ref])
-   UndocumentedPublicFunction: don't report when nested class is inside not public class [[ref]]([ref])
-   Fail with a meaningful error message for invalid boolean - [[ref]]([ref])
-   UndocumentedPublicProperty and UndocumentedPublicFunction should include objects - [[ref]]([ref])
-   Fix exclusion pattern for InvalidPackageDeclaration - [[ref]]([ref])
-   Allow else when `{...}` in MandatoryBracesIfStatements rule - [[ref]]([ref])
-   Remove unnecessary constant declaration - [[ref]]([ref])
-   Check bindingContext only once in MemberNameEqualsClassName - [[ref]]([ref])
-   LongMethod: add 'ignoreAnnotated' configuration option - [[ref]]([ref])
-   Fix Deprecation rule message - [[ref]]([ref])
-   Improve LongParameterList rule by supporting ignoring annotated parameters - [[ref]]([ref])
-   OptionalUnit: fix false positive when function initializer is Nothing type - [[ref]]([ref])
-   UnnecessaryParentheses: fix false positive for delegated expressions - [[ref]]([ref])
-   Fix UnnecessaryLet false positive in inner lambdas - [[ref]]([ref])
-   Fix false positive for UnusedPrivateMember - Backtick identifiers - [[ref]]([ref])
-   Properly apply test excludes for comments - [[ref]]([ref])
-   Fix generation issues around (deprecated) list properties - [[ref]]([ref])
-   Update the implementation of ClassOrdering to handle false negatives - [[ref]]([ref])
-   [comments] Do not exclude tests globally - [[ref]]([ref])
-   UnnecessaryLet: report when implicit parameter isn't used - [[ref]]([ref])
-   NoNameShadowing: don't report when implicit 'it' parameter isn't used - [[ref]]([ref])
-   Fix ModifierOrder to support value class - [[ref]]([ref])
-   Remove inline value class to stay compatible with Kotlin 1.4 API - [[ref]]([ref])
-   [FunctionNaming] Revert annotations that are ignored by default - [[ref]]([ref])
-   Android: add javac intermediates to classpath - [[ref]](([ref])
-   Revert "Android: add javac intermediates to classpath ([ref])" - [[ref]](([ref])
-   Use annotations to configure rules in detekt-rules-exceptions - [[ref]]([ref])
-   Use a contributor in detekt-rules-style - [[ref]]([ref])
-   Use annotations to configure rules in custom-checks - [[ref]]([ref])
-   Use a contributor for rules-errorprone - [[ref]]([ref])
-   Use annotation to configure rules in rules-empty - [[ref]]([ref])
-   Use annotation to configure rules in rules-documentation - [[ref]]([ref])
-   Use annotations to configure rules in rules-naming - [[ref]]([ref])
-   Use annotations to configure rules in rules-complexity - [[ref]]([ref])
-   Move formatting rules to a contributor - [[ref]]([ref])

##### Dependency Updates

-   Bump Kotlin to 1.5.21 - [[ref]]([ref])
-   Revert "Bump Kotlin to v1.5.20" - [[ref]]([ref])
-   Bump Kotlin to v1.5.20 - [[ref]]([ref])
-   Kotlin 1.5.10 - [[ref]]([ref])
-   Update assertj to v3.20.2 - [[ref]]([ref])
-   Update snakeyaml to v1.29 - [[ref]]([ref])
-   Bump byte-buddy from 1.11.2 to 1.11.5 - [[ref]]([ref])
-   Bump byte-buddy from 1.11.1 to 1.11.2 - [[ref]]([ref])
-   Bump byte-buddy from 1.11.0 to 1.11.1 - [[ref]]([ref])
-   Update mockk to 1.12.0 - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Enable UnnecessaryLet rule for detekt code base - [[ref]]([ref])
-   enable PreferToOverPairSyntax rule for detekt code base - [[ref]]([ref])
-   Add IllegalArgumentException and IllegalStateException to ThrowingExceptionsWithoutMessageOrCause - [[ref]]([ref])
-   enable more potential-bugs rules for detekt code base - [[ref]]([ref])
-   enable more exception rules for detekt code base - [[ref]]([ref])
-   Enable UseOrEmpty for detekt code base - [[ref]]([ref])
-   enable those rules from the style rule set that have not violation or obvious fixes - [[ref]]([ref])
-   Enable more rules from naming rule set for detekt code base - [[ref]]([ref])
-   Enable UseEmptyCounterpart for detekt code base - [[ref]]([ref])
-   enable coroutine rules for detekt code base - [[ref]]([ref])
-   Remove "plugin" suffix from version catalog aliases - [[ref]]([ref])
-   Fix ClassCastException in test on java 11 openjdk9 - [[ref]]([ref])
-   Activate IgnoredReturnValue on detekt code base - [[ref]]([ref])
-   Add missing test in FunctionNaming - [[ref]]([ref])
-   Fix trunk compilation - [[ref]]([ref])
-   Reformat internal detekt.yml using multi line lists - [[ref]]([ref])
-   Increase memory available to gradle integration test daemon - [[ref]]([ref])
-   Avoid empty lines when running detekt with type resolution - [[ref]]([ref])
-   Fix java.lang.ClassCastException is reading default yaml config - [[ref]]([ref])
-   Refactor + rename util function inside MandatoryBracesIfStatement rule - [[ref]]([ref])
-   Rename Tests to Spec - [[ref]]([ref])
-   verify that no rule is configured with kdoc tags - [[ref]]([ref])
-   Setup FOSSA - [[ref]]([ref])
-   jvmTarget can't be null - [[ref]]([ref])
-   Add test for ruleset provider configuration - [[ref]]([ref])
-   Merge JaCoCo coverage reports the "right" way - [[ref]]([ref])
-   Update outdated Gradle plugin documentation regarding source files - [[ref]]([ref])
-   Make documentation more precise about how rules are enabled - [[ref]]([ref])
-   Rename MapGetWithNotNullAsserSpec to follow test convention - [[ref]]([ref])
-   Remove custom assertions that check kdoc of rules - [[ref]]([ref])
-   Avoid overlapping outputs - [[ref]]([ref])
-   Revert "Avoid overlapping outputs" - [[ref]]([ref])

See all issues at: [1.18.0](https://code.example.com/detekt/detekt/milestone/82)

#### 1.17.1 - 2021-05-19

##### Notable Changes

This is a patch release for detekt `1.17.0` including fixes that we considered worth a point release.

Specifically, we're reverting a change on our Gradle Plugin. The original change [[ref]]([ref]) resulted in several false positives when using rules with Type Resolution on Java/Kotlin mixed codebases.

Moreover we included a couple of false positive fixes for `NoNameShadowing` and `UnnecessaryLet`

##### Changelog

-   Revert "Noisy gradle ([ref])" - [[ref]]([ref])
-   NoNameShadowing: don't report when implicit 'it' parameter isn't used - [[ref]]([ref])
-   UnnecessaryLet: report when implicit parameter isn't used - [[ref]]([ref])

#### 1.17.0 - 2021-05-15

##### Notable Changes

-   We're introducing our new Project logo :). See [[ref]]([ref])
-   This release allows you to replace your `jcenter()` dependencies with `mavenCentral()` given that our dependency on `kotlinx.html` migrated to Maven Central - See [[ref]]([ref])
-   We now introduced the `src/test/java` and `src/test/kotlin` by default for the plain `detekt` Gradle task. If you use that task, you might notice rule reports in your test sourceset. See [[ref]]([ref])
-   We now default the baseline file to `detekt-baseline.xml` so you don't have to specify it manually. You can revert the previous behavior by setting the baseline to `null` - See [[ref]]([ref]) and [[ref]]([ref])
-   We enabled the SARIF output format by default - See [[ref]]([ref])
-   We're introducing annotations to provide metadata to rules, such as `@ActiveByDefault`, `@Configuration` and `@RequiresFullAnalysis` - See [[ref]]([ref]) [[ref]]([ref]) and [[ref]]([ref])

##### Changelog

-   Fix crash for DontDowncastCollectionTypes on Synthetic types - [[ref]]([ref])
-   We don't need to talk about jcenter anymore at our docs - [[ref]]([ref])
-   Skip publishing for detekt-cli shadowRuntimeElements variant - [[ref]]([ref])
-   Set the org.gradle.dependency.bundling attribute to external - [[ref]]([ref])
-   Support triple quoted strings in default value of config delegate - [[ref]]([ref])
-   Properly populate versions.properties - [[ref]]([ref])
-   We have a logo :) - [[ref]]([ref])
-   [UndocumentedPublicProperty] Allow inline comments for properties in primary constructor as documentation - [[ref]]([ref])
-   MultilineLambdaItParameter: don't report when lambda has no implicit parameter references - [[ref]]([ref])
-   Fix false positives for UnnecessaryFilter - [[ref]]([ref])
-   Add support for transformer function in config property delegate - [[ref]]([ref])
-   Add support for fallback property - [[ref]]([ref])
-   Ignore actual members in UnusedPrivateMember - [[ref]]([ref])
-   NamedArguments rule: fix false positive with trailing lambda - [[ref]]([ref])
-   Add DeprecatedBlockTag rule - [[ref]]([ref])
-   Noisy gradle - [[ref]]([ref])
-   Drop support to Gradle 5 - [[ref]]([ref])
-   Add MayBeConstant as alias for MayBeConst - [[ref]]([ref])
-   [ThrowingExceptionInMain] [ExitOutsideMainfix] fix for KtNamedFunction.isMainFunction() - [[ref]]([ref])
-   Fixing IllegalArgumentException in ForbiddenMethodCall rule for Intersection type parameters - [[ref]]([ref])
-   Replace getJetTypeFqName with fqNameOrNull extension - [[ref]]([ref])
-   New Rule: ObjectLiteralToLambda - [[ref]]([ref])
-   [MemberNameEqualsClassName] Support factory exemption for generic classes - [[ref]]([ref])
-   Refactor Analyzer so that RuleSetProvider.instance is only called once - [[ref]]([ref])
-   SarifOutputReportSpec: Correctly detect Windows root directory on local development machine - [[ref]]([ref])
-   Replace a contributor KDoc tag with a contributor - [[ref]]([ref])
-   Simplify code in RedundantSuspendModifier rule - [[ref]]([ref])
-   Revert "Refactor Analyzer so that RuleSetProvider.instance is only called once" - [[ref]]([ref])
-   fix error message -> buildUponDefaultConfig instead of buildOnDefaultConfig - [[ref]]([ref])
-   UnnecessaryApply: fix false positive when lambda has multiple member references - [[ref]]([ref])
-   Switch SARIF report off jackson - [[ref]]([ref])
-   Fix rules not appearing in the sarif output - [[ref]]([ref])
-   Refactor Analyzer so that RuleSetProvider.instance is only called once - [[ref]]([ref])
-   New Rule: DoubleMutabilityForCollection - [[ref]]([ref])
-   Adds a ForbiddenSingleExpressionSyntax rule - [[ref]]([ref])

##### Dependency Updates

-   Update to Gradle 7.0.1 - [[ref]]([ref])
-   Update Shadow plugin to 7.0.0 - [[ref]]([ref])
-   Upgrade to AGP 4.2.0 - [[ref]]([ref])
-   JaCoCo 0.8.7 - [[ref]]([ref])
-   Upgrade to GitHub-native Dependabot - [[ref]]([ref])
-   Upgrade to Gradle 7 - [[ref]]([ref])
-   Bump com.gradle.plugin-publish from 0.13.0 to 0.14.0 - [[ref]]([ref])
-   Bump kotlin-reflect from 1.4.0 to 1.4.32 - [[ref]]([ref])
-   Upgrade to ktlint 0.41.0 - [[ref]]([ref])
-   Update to Kotlin 1.4.32 - [[ref]]([ref])
-   Bump AGP from 4.1.2 to 4.1.3 - [[ref]]([ref])
-   Bump mockk from 1.10.6 to 1.11.0 - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Fix document - [[ref]]([ref])
-   Fix kdoc link on blog navigation - [[ref]]([ref])
-   Upload any heap dumps produced during CI build - [[ref]]([ref])
-   Always run warningsAsErrors on CI - [[ref]]([ref])
-   Clean ci - [[ref]]([ref])
-   Revert "Set the org.gradle.dependency.bundling attribute to external" - [[ref]]([ref])
-   Enable Gradle's type-safe project accessors - [[ref]]([ref])
-   Enable Gradle's version catalogs - [[ref]]([ref])
-   Ignore gradle plugin in codecov - [[ref]]([ref])
-   Update config file due to invalid argument - [[ref]]([ref])
-   Skip Multiplatform iOS tests if XCode is not configured - [[ref]]([ref])
-   Specify Java language level in module plugin - [[ref]]([ref])
-   Don't run unnecesary tasks - [[ref]]([ref])
-   Remove --stacktrace now that we have scan - [[ref]]([ref])
-   Drop JCenter usage from detekt's own build - [[ref]]([ref])
-   Publish build scans for all CI builds - [[ref]]([ref])
-   Remove deprecated kotlin-dsl Gradle config option - [[ref]]([ref])
-   Update to setup-java@v2 - [[ref]]([ref])
-   (Try to) improve CI build reliability - [[ref]]([ref])
-   Simplify UpdateVersionInFileTask - [[ref]]([ref])
-   Fix compilation issue in `:detekt-rules-style:compileTestKotlin` - [[ref]]([ref])
-   Fix detekt failure in CI - [[ref]]([ref])
-   Refactor UnusedPrivateMemberSpec - [[ref]]([ref])
-   Warnings as errors - [[ref]]([ref])
-   Skip ios tests if no ci - [[ref]]([ref])
-   Fix tests - [[ref]]([ref])
-   Include detekt-rules on CLI runtime classpath - [[ref]]([ref])
-   Improve tests from :detekt-gradle-plugin - [[ref]]([ref])
-   Improve generator test coverage - [[ref]]([ref])
-   Improve tests - [[ref]]([ref])
-   Apply more formatting rules to our code - [[ref]]([ref])
-   Add negative test case for `requiresFullAnalysis` - [[ref]]([ref])
-   Simplify Gradle config - [[ref]]([ref])
-   Decouple Gradle projects - [[ref]]([ref])
-   Add --stacktrace to help triage CI flakiness - [[ref]]([ref])
-   Fix CI failure for deploy-snapshot - [[ref]]([ref])
-   Improve Deprecation and Documentation for allRules - [[ref]]([ref])
-   Update files to support `main` branch in order to remove oppressive language - [[ref]]([ref])
-   Format test code for RedundantSuspendModifierSpec - [[ref]]([ref])
-   Gradle tweaks - [[ref]]([ref])
-   Support Gradle config cache in detekt's build - [[ref]]([ref])
-   Show information from a contributor in the website - [[ref]]([ref])
-   Update rule doc for SwallowedException config - [[ref]]([ref])
-   Markdown: Reintroduce double-backticks for inline code rendering - [[ref]]([ref])

See all issues at: [1.17.0](https://code.example.com/detekt/detekt/milestone/81)

#### 1.16.0 - 2021-03-10

##### Changelog

-   Bump jcommander from 1.78 to 1.81 - [[ref]]([ref])
-   Swallow exception fixes - [[ref]]([ref])
-   Merge SARIF reports - [[ref]]([ref])
-   Revert Update Kotlin to version 1.4.31 - [[ref]]([ref])
-   Fix not being able to override `insertFinalNewLine` - [[ref]]([ref])
-   Allow opt-out configuring detekt android and multiplatform - [[ref]]([ref])
-   Gradle Plugin tests should access also Maven Local - [[ref]]([ref])
-   Update Kotlin to version 1.4.31 - [[ref]]([ref])
-   Fix SARIF validation failure - [[ref]]([ref])
-   Remove off importing android util - [[ref]]([ref])
-   Adding support for full method signatures in ForbiddenMethodCall - [[ref]]([ref])
-   Add UnusedUnaryOperator rule - [[ref]]([ref])
-   New rule: disallow to cast to nullable type - [[ref]]([ref])
-   Merge XML report output - [[ref]]([ref])
-   Allow using regular expressions when defining license header templates - [[ref]]([ref])
-   Add UnreachableCatchBlock rule - [[ref]]([ref])
-   Add NoNameShadowing rule - [[ref]]([ref])
-   Fix false negative "UselessCallOnNotNull" with `list.isNullOrEmpty()` - [[ref]]([ref])
-   Add UseOrEmpty rule - [[ref]]([ref])
-   Add UseIsNullOrEmpty rule - [[ref]]([ref])
-   Add support to Kotlin Multiplatform Projects - [[ref]]([ref])
-   Fix false positives for MultilineLambdaItParameter.kt - [[ref]]([ref])
-   Dont generate baseline if empty - [[ref]]([ref])
-   Silence IndexOutOfBoundsException in getLineAndColumnInPsiFile() - [[ref]]([ref])
-   Add new ObjectExtendsThrowable rule - [[ref]]([ref])
-   Add allRules and deprecate failFast in gradle tasks - [[ref]]([ref])
-   Add two missing ktlint rules - [[ref]]([ref])
-   Don't fail if baseline doesn't exist in PlainDetekt - [[ref]]([ref])
-   Fix False Positive on `UnnecessarySafeCall` - [[ref]]([ref])
-   Fix false positive for `UnusedPrivateMember` with expect on objects - [[ref]]([ref])
-   Fix code samples for `UnnecessarySafeCall` - [[ref]]([ref])
-   New rule: DontDowncastCollectionTypes - [[ref]]([ref])
-   Fix documentation in UnnecessarySafeCall - [[ref]]([ref])
-   Bump gradle from 4.1.1 to 4.1.2 - [[ref]]([ref])
-   Introduce --max-issues flag for cli - [ref] - [[ref]]([ref])
-   Ignore actual functions in FunctionOnlyReturningConstant ([ref]) - [[ref]]([ref])
-   Fix hyperlink for elements of the type 'KtFile' - [[ref]]([ref])
-   Update gradle doc to show table of contents correctly - [[ref]]([ref])
-   Update cli doc to show table of contents correctly - [[ref]]([ref])
-   Fix EmptyConfig making all rules active in production - [[ref]]([ref])
-   Empty custom config enables rules disabled by default - [[ref]]([ref])
-   Add `setup-detekt` action to README - [[ref]]([ref])
-   GlobalClassLoaderCache: move call to getFiles out of synchronized block - [[ref]]([ref])
-   Check for === instead of == - [[ref]]([ref])
-   Filter existing files in classpath - [[ref]]([ref])
-   Suppress RedundantVisibilityModifierRule if explicit API mode enabled - [[ref]]([ref])
-   Add the final new line in the baseline again - [[ref]]([ref])
-   [Security] Bump nokogiri from 1.10.10 to 1.11.1 in /docs - [[ref]]([ref])
-   Remove trailing newline after ending IndentingXMLStreamWriter - [[ref]]([ref])
-   [Security] Bump nokogiri from 1.10.10 to 1.11.0 in /docs - [[ref]]([ref])
-   Add UnnecessaryFilter rule - [[ref]]([ref])
-   Reorganize docs for the configuration file - [[ref]]([ref])
-   Add new rule SleepInsteadOfDelay - [[ref]]([ref])
-   Update Android Gradle Plugin to 4.1.1 - [[ref]]([ref])
-   Support relative output paths - [[ref]]([ref])
-   Fix `runLastOnRoot` being empty in KtLintMultiRule - [[ref]]([ref])
-   Ensure binary-compatibility with previous versrions - [[ref]]([ref])
-   Fix reports not propagated to detekt task with type resolution - [[ref]]([ref])
-   Support configurable severity per ruleset/rule in XML and Sarif output - [[ref]]([ref])
-   Configure default excludes for InvalidPackageDeclaration - [[ref]]([ref])
-   Remove exceptions of Library rules - [[ref]]([ref])
-   Move the questions to discussions - [[ref]]([ref])
-   Magic number extension functions - [[ref]]([ref])
-   NamedArguments: fix false positive with varargs - [[ref]]([ref])
-   NamedArguments rule: false positive with varargs - [[ref]]([ref])
-   NamedArguments with java code false positive - [[ref]]([ref])
-   Upgrade ktlint to 0.40.0 - [[ref]]([ref])
-   False positive "Unconditional loop jump" - [[ref]]([ref])
-   ForbiddenComments don't report TODO: in KDoc - [[ref]]([ref])
-   Add MultilineLambdaItParameter rule - [[ref]]([ref])
-   Update Kotlin to 1.4.21 - [[ref]]([ref])
-   Introduce --all-rules flag - [[ref]]([ref])
-   Enable more rules by default - [[ref]]([ref])
-   Running multiple Detekt tasks concurrently may cause deadlock - [[ref]]([ref])
-   detektMain is noisy "Ignoring a file detekt cannot handle" - [[ref]]([ref])
-   Configure default excludes for InvalidPackageDeclaration - [[ref]]([ref])
-   Hyperlink to error inside Android studio - [[ref]]([ref])
-   Align cli flags and defaults with other analysis tools - [[ref]]([ref])

##### Housekeeping & Refactorings

-   SwallowedException: Slightly improve the documentation - [[ref]]([ref])
-   Fix Markdown rendering of multiple default values - [[ref]]([ref])
-   Move gradle testkit test back to test/ - [[ref]]([ref])
-   Add documentation on suppressing formatting rules - [[ref]]([ref])
-   Change DetektMultiplatform from unit test to gradle testkit integrati… - [[ref]]([ref])
-   Bump com.gradle.plugin-publish from 0.12.0 to 0.13.0 - [[ref]]([ref])
-   Refactor Gradle integration tests - [[ref]]([ref])
-   Refactor gradle integration test - [[ref]]([ref])
-   Prepare detekt 1.16.0-RC2 - [[ref]]([ref])
-   Bump mockk from 1.10.5 to 1.10.6 - [[ref]]([ref])
-   Upgrade to Gradle 6.8.2 - [[ref]]([ref])
-   Correct `maxIssues` documentation - [[ref]]([ref])
-   Bump junit-platform-launcher from 1.7.0 to 1.7.1 - [[ref]]([ref])
-   Don't use deprecated functions - [[ref]]([ref])
-   Bump github-pages from 210 to 211 in /docs - [[ref]]([ref])
-   Add documentation for SARIF, severity and relative path - [[ref]]([ref])
-   Refactor uploading SARIF to report without overriding the previous step - [[ref]]([ref])
-   Fix `githubRelease` skipping assets - [[ref]]([ref])
-   Prompt bug reporters to attach gradle scan - [[ref]]([ref])
-   Fix invalid link in detekt html report - [[ref]]([ref])
-   Prepare 1.16.0-rc1 release - [[ref]]([ref])
-   Add full qualified name in documentation - [[ref]]([ref])
-   Bump kotlinx-coroutines-core from 1.3.8 to 1.4.1 - [[ref]]([ref])
-   Fix deploy website on master - [[ref]]([ref])
-   Bump mockk from 1.10.4 to 1.10.5 - [[ref]]([ref])
-   Bump assertj-core from 3.18.1 to 3.19.0 - [[ref]]([ref])
-   Bump github-pages from 209 to 210 in /docs - [[ref]]([ref])
-   Update dangling URLs pointing to the old website - [[ref]]([ref])
-   Auto generate CLI options in docs - [[ref]]([ref])
-   Update documentations on snapshots - [[ref]]([ref])
-   Fix maven publish - [[ref]]([ref])
-   Fix build script to avoid jvm plugin applied - [[ref]]([ref])
-   Disable parallel test discovery; we already use Grade workers for max parallelism - [[ref]]([ref])
-   Use more fluent assertions - [[ref]]([ref])
-   Refactor orders of repositories - [[ref]]([ref])
-   Add a test for UndocumentedPublicClass and fun interfaces - [[ref]]([ref])
-   Refactor build.gradle.kts in detekt-gradle-plugin - [[ref]]([ref])
-   Gradle to 6.8 - [[ref]]([ref])
-   Integrate SARIF report with Github code scanning - [[ref]]([ref])
-   Refactor integration test for detekt-gradle-plugin - [[ref]]([ref])
-   Improve gradle plugin - [[ref]]([ref])
-   Remove checkNotNull - [[ref]]([ref])
-   Generate API validation for `detekt-psi-utils` - [[ref]]([ref])
-   recover binary compatibility with 1.15.0 - [[ref]]([ref])
-   Refactor tests in detekt-gradle-plugin - [[ref]]([ref])
-   Fix failing website deployment on master - [[ref]]([ref])
-   The output of updateVersion should not depend on the OS that executes it - [[ref]]([ref])
-   Reduce visibility - [[ref]]([ref])
-   Refactor XmlOutputFormatSpec - [[ref]]([ref])
-   Simplify our buildSrc - [[ref]]([ref])
-   Apply binary compatibility plugin to detekt - [[ref]]([ref])
-   Add KDoc for convoluted PathFilters.isIgnored - [[ref]]([ref])
-   Don't mix kotlin 1.3 and 1.4 - [[ref]]([ref])
-   Allow to overwrite in the task moveJarForIntegrationTest - [[ref]]([ref])
-   Remove unnecessary .trimIndent() - housekeeping - [[ref]]([ref])
-   Fix typo - [[ref]]([ref])
-   General housekeeping - [[ref]]([ref])
-   Inline UnconditionalJumpStatementInLoop case files - [[ref]]([ref])

See all issues at: [1.16.0](https://code.example.com/detekt/detekt/milestone/80)

#### 1.15.0 - 2020-12-18

##### Notable Changes

detekt 1.15.0 bundles Kotlin 1.4.10.  
You may experience some known issues when your project already uses 1.4.20

-   [[ref]]([ref]) and [[ref]]([ref]).

In addition to many rule improvements, there are also new ones:

-   RedundantHigherOrderMapUsage
-   UseIfEmptyOrIfBlank

We added documentation on how to configure [type resolution](/docs/gettingstarted/type-resolution).  
Only the rules marked with `Requires Type Resolution` (on the website documentation or `@requiresFullAnalysis` in code) are executed (see [here for example](/docs/rules/style#forbiddenmethodcall)).

detekt now supports [SARIF](https://sarifweb.azurewebsites.net/) as an output format. In the future you will be able to
upload this format to GitHub and see detekt issues right in your pull requests.

##### Migration

We removed implementations of the `Config` interface from the public api.  
It was first deprecated and then moved to `internal` package earlier this year.  
Rule authors can use `TestConfig(Map)` or `yamlConfig(String)` from `detekt-test` to test their rules.

-   Move internal config api to core module - [[ref]]([ref])

##### Changelog

-   NamedArguments: fix false positive with java method call - [[ref]]([ref])
-   Prepare 1.15.0 rc2 - [[ref]]([ref])
-   UnconditionalJumpStatementInLoop: don't report a return after a conditional jump - [[ref]]([ref])
-   Add MuseDev to the list of integrations - [[ref]]([ref])
-   Fix ForbiddenComment rule not checking for KDoc - [[ref]]([ref])
-   ForbiddenComments don't report TODO: in KDoc - [[ref]]([ref])
-   Add IntelliJ platform plugin template integration to readme - [[ref]]([ref])
-   Bundle new sarif output format by default - [[ref]]([ref])
-   Add a test for UnusedImports with annotations used as attributes [ref] - [[ref]]([ref])
-   Add documentation page on type resolution - [[ref]]([ref])
-   ThrowsCount rule: fix false positive with nested function - [[ref]]([ref])
-   False positive in ThrowsCount rule - [[ref]]([ref])
-   Refactor UnsafeCallOnNullableType rule - [[ref]]([ref])
-   Fix false negatives in UnreachableCode rule - [[ref]]([ref])
-   False negatives in UnreachableCode rule - [[ref]]([ref])
-   Refactor RedundantElseInWhen to use compiler warning - [[ref]]([ref])
-   NullableToStringCall: fix false negative with safe qualified expression - [[ref]]([ref])
-   False negative in NullableToStringCall - [[ref]]([ref])
-   NullableToStringCall: fix false negatives with qualified expression - [[ref]]([ref])
-   False negatives in NullableToStringCall - [[ref]]([ref])
-   Check for presence of null case in MissingWhenCase rule - [[ref]]([ref])
-   Throw error instead of logging as error in analysis phase - [[ref]]([ref])
-   Make kotlinc adapted rule comments internal - [[ref]]([ref])
-   MissingWhenCase false negative with nulls - [[ref]]([ref])
-   Check for static imports in unused imports rule - [[ref]]([ref])
-   Add allowElseExpression configuration for MissingWhenCase rule - [[ref]]([ref])
-   Add UseIfEmptyOrIfBlank rule - [[ref]]([ref])
-   Fix detektBaseline task filtering .java files - [[ref]]([ref])
-   Internal exception should fail the gradle task - [[ref]]([ref])
-   Add RedundantHigherOrderMapUsage rule - [[ref]]([ref])
-   Fix false negative in IgnoredReturnValue - [[ref]]([ref])
-   Fix false positive when `to` is used to create a pair within a function - [[ref]]([ref])
-   False Positive PreferToOverPairSyntax - [[ref]]([ref])
-   Suppress RedundantVisibilityModifierRule if explicit API mode enabled - [[ref]]([ref])
-   Hardcode default values - [[ref]]([ref])
-   False negative in IgnoredReturnValue - [[ref]]([ref])
-   Fix false positive in IgnoredReturnValue - [[ref]]([ref])
-   Duplicate deprecated KtLint methods - [[ref]]([ref])
-   Introduce NamedArguments rule - [[ref]]([ref])
-   Add JSON Schema documentation - [[ref]]([ref])
-   Fix MaxLineLengthSuppressed ignoring a contributor annotation on class - [[ref]]([ref])
-   Use the properties syntax in Gradle docs - [ref] - [[ref]]([ref])
-   Fix rule LibraryCodeMustSpecifyReturnType - [[ref]]([ref])
-   Update README to mention config auto-complete - [[ref]]([ref])
-   @Suppress("MaxLineLength") not working for simple block comment inside class - [[ref]]([ref])
-   Support sarif as a report type - [ref] - [[ref]]([ref])
-   UnusedImports false positive for enums in annotation attributes (with type resolution) - [[ref]]([ref])
-   Unable to generate detektMain baseline for UnsafeCallOnNullableType violations in Android (mixed Kotlin + Java) modules - [[ref]]([ref])
-   Suppress RedundantVisibilityModifierRule if explicit API mode enabled - [[ref]]([ref])
-   SARIF export support - [[ref]]([ref])
-   IgnoredReturnValue false positives - [[ref]]([ref])
-   Offset calculation in KtLint deprecated/made private - [[ref]]([ref])
-   Map `{ it }` must return an error - [[ref]]([ref])
-   Upload detekt-formatting plugin to Github releases next to precompiled cli binary - [[ref]]([ref])
-   Add a rule to flag places where `ifBlank` and `ifEmpty` can be used - [[ref]]([ref])
-   Remove hardcoded default values from rules - [[ref]]([ref])
-   Doc: type and symbol solving - [[ref]]([ref])
-   Suggestion: LongParameterList rule but on method call if named argument is not used - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Standardize "active" constant - [[ref]]([ref])
-   Update Spek to v2.0.15 - [[ref]]([ref])
-   Reformat code indentation in ReturnFromFinallySpec.kt - [[ref]]([ref])
-   Inline ReturnFromFinally report message text - [[ref]]([ref])
-   Simplify ReturnFromFinally check for finally expressions - [[ref]]([ref])
-   CI with Java 15 - [[ref]]([ref])
-   Enabled publishing of sha256 and sha512 signatures - [[ref]]([ref])
-   Remove default config entries in detekt.yml - [[ref]]([ref])
-   Fix grammar in configuration guide - [[ref]]([ref])
-   Exclude detekt:LargeClass rule in test sources - [[ref]]([ref])
-   Release 1.15.0 rc1 - [[ref]]([ref])
-   Remove unused format function in RuleExtensions - [[ref]]([ref])
-   Update spek to v2.0.14 - [[ref]]([ref])
-   Remove already activated rules from detekt.yml - [[ref]]([ref])
-   Fix broken website redirects - [[ref]]([ref])
-   Remove unused resources from the website - [[ref]]([ref])
-   Simplify EqualsOnSignatureLine rule - [[ref]]([ref])
-   Remove unnecessary suppression in main - [[ref]]([ref])
-   Simplify MissingWhenCase by removing an unnecessary alternative path - [[ref]]([ref])
-   Refactor HasPlatformType rule - [[ref]]([ref])
-   Remove Suppress annotation from ArrayPrimitive - [[ref]]([ref])
-   Refactor UselessCallOnNotNull rule - [[ref]]([ref])
-   Refactor MissingWhenCase - [[ref]]([ref])
-   Refactor NullableToStringCall - [[ref]]([ref])
-   Refactor RedundantElseInWhen - [[ref]]([ref])
-   Refactor PreferToOverPairSyntax - [[ref]]([ref])
-   Remove Suppress annotation from MagicNumber - [[ref]]([ref])
-   Remove Suppress annotation from UnusedImports - [[ref]]([ref])
-   Refactor FunctionNaming rule - [[ref]]([ref])
-   Setup the website publishing pipeline - [[ref]]([ref])
-   Improve code coverage for DefaultCliInvoker testing happy and error path - [[ref]]([ref])
-   Make kotlinc adapted rule comments internal - [[ref]]([ref])
-   Improve PreferToOverPairSyntax - [[ref]]([ref])
-   Simplify PreferToOverPairSyntax check - [[ref]]([ref])
-   Improves in IgnoredReturnValue - [[ref]]([ref])
-   Move KtFileContent to FileParsingRule - [[ref]]([ref])
-   Don't use deprecated onStart - [[ref]]([ref])

See all issues at: [1.15.0](https://code.example.com/detekt/detekt/milestone/79)

#### 1.14.2 - 2020-10-20

##### Changelog

-   Do not report vararg arguments which are just passed to a vararg parameter - [[ref]]([ref])
-   Simplify documentation - [[ref]]([ref])
-   Respect inspection aliases ClassName, PackageDirectoryMismatch, RedundantVisibilityModifier - [[ref]]([ref])
-   Change spek and assertj to compile only dependencies for detekt-test consumers - [[ref]]([ref])
-   False positive performance SpreadOperator in case of pass-through vararg - [[ref]]([ref])
-   ClassOrdering rule reports a list of errors - [[ref]]([ref])
-   ClassOrdering only reports first misorder, not all misorders - [[ref]]([ref])
-   UnusedPrivateMember: fix false positive with getValue/setValue operator functions - [[ref]]([ref])
-   ClassOrdering reports a message describing the misorder - [[ref]]([ref])
-   False positive UnusedPrivateMember for getValue, setValue operator functions - [[ref]]([ref])
-   Add aliases to class and package Naming rules - [[ref]]([ref])
-   Artifact detekt-test forces dependency constraining - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Fix two eager Regex creations in rules which may confuse users if this rules are inactive but evaluated - [[ref]]([ref])
-   Update Gradle to 6.7 - [[ref]]([ref])
-   Bump github-pages from 208 to 209 in /docs - [[ref]]([ref])

See all issues at: [1.14.2](https://code.example.com/detekt/detekt/milestone/78)

#### 1.14.1 - 2020-09-30

##### Changelog

-   Write recipe to compare user and default config - [ref] - [[ref]]([ref])
-   Improve description of AbsentOrWrongFileLicense rule - [[ref]]([ref])
-   Report Unit returned by method implementations in interfaces - [[ref]]([ref])
-   Change OptionalUnit to report Unit returned by method implementations in interfaces - [[ref]]([ref])
-   1.13.0 changes to detektGenerateConfig - [[ref]]([ref])
-   detekt 1.12.0 and org.springframework.boot 2.2.6.RELEASE clash - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Update mockk to 1.10.2 - [[ref]]([ref])
-   Refactoring: Use indices syntax in loop - [[ref]]([ref])
-   Specify type explicitly in DetektCreateBaselineTask - [[ref]]([ref])
-   Refactoring: Class member can have private visibility - [[ref]]([ref])
-   Fix kotlin-reflect problem for idea plugin - [[ref]]([ref])

See all issues at: [1.14.1](https://code.example.com/detekt/detekt/milestone/77)

#### 1.14.0 - 2020-09-26

##### Notable Changes

-   New standard rules: `ReplaceSafeCallChainWithRun`, `ClassOrdering`, `SuspendFunWithFlowReturnType`
-   New experimental KtLint rules: `AnnotationSpacing`, `ArgumentListWrapping`

##### Changelog

-   Add additional classpaths to KtTestCompiler - [[ref]]([ref])
-   New rule: SuspendFunWithFlowReturnType - [[ref]]([ref])
-   Fix formatting issues have no absolute path - [ref] - [[ref]]([ref])
-   Fix false positive (+= overload) in UnusedPrivateMember - [[ref]]([ref])
-   Update RedundantVisibilityModifierRule to find redundant internal modifiers - [[ref]]([ref])
-   New rule: ReplaceSafeCallChainWithRun - [[ref]]([ref])
-   New rule: ClassOrdering - [[ref]]([ref])
-   Use File.pathSeparator to split entries in classpath - [[ref]]([ref])
-   Wrap new KtLint rules - [[ref]]([ref])
-   Wrap KtLint AnnotationSpacingRule - [[ref]]([ref])
-   Wrap KtLint ArgumentListWrappingRule - [[ref]]([ref])
-   UnusedImports rule: fix false positives when type resolution is enabled - [[ref]]([ref])
-   Move SNAPSHOT from artifactory to sonatype - [[ref]]([ref])
-   Update KtLint to 0.39.0 - [[ref]]([ref])
-   UnusedImports: Lots of false positives - [[ref]]([ref])
-   Update dependency badge to maven central - [[ref]]([ref])
-   Simplify reporting message for IgnoredReturnValue - [[ref]]([ref])
-   Add ability to pass rootclasspaths to KtTestCompiler - [[ref]]([ref])
-   MagicNumber rule: don't check Character, Boolean and null - [[ref]]([ref])
-   KtLint formatting checks do not include full path in report - [[ref]]([ref])
-   IgnoredReturnValue should only report name of method/function called - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Update jacoco with Java 15 support - [[ref]]([ref])
-   Update project dependencies - [[ref]]([ref])
-   Enable parallel spek test discovery - [[ref]]([ref])
-   Update Gradle to 6.7-rc-2 - [[ref]]([ref])
-   Update spek framework to 2.0.13 - [[ref]]([ref])
-   Update kramdown dependency due to a vulnerability - [[ref]]([ref])
-   Add test asserting the report message - [[ref]]([ref])

See all issues at: [1.14.0](https://code.example.com/detekt/detekt/milestone/76)

#### 1.13.1 - 2020-09-13

##### Notable Changes

We now publish directly to maven central.
The 1.13.0 release got corrupted and should not be used.

#### 1.13.0 - 2020-09-07

##### Migration

-   This release drops several deprecations in `detekt-api`.

##### Changelog

-   Set modifier order based on Kotlin coding conventions - [[ref]]([ref])
-   FunctionNaming: allow anonymous functions - [[ref]]([ref])
-   FunctionNaming should ignore anonymous functions - [[ref]]([ref])
-   Fix ModifierOrder for false positive reported by ModifierOrder when using fun interfaces - [[ref]]([ref])
-   False positive reported by ModifierOrder when using fun interfaces - [[ref]]([ref])
-   Fix PreferToOverPairSyntax exception - [[ref]]([ref])
-   PreferToOverPairSyntax throws exceptions - [[ref]]([ref])
-   Remove deprecated entity and location members - [[ref]]([ref])
-   Respect configured config file when running the detektCreateConfig task - [[ref]]([ref])
-   Remove last years api deprecations - [[ref]]([ref])
-   UnusedImports rule: fix false negative when same name identifiers are imported and used - [[ref]]([ref])
-   ForbiddenMethodCall: report operator calls - [[ref]]([ref])
-   Improve documentation for Gradle repositories setup - [[ref]]([ref])
-   how to use the type resolution to make ForbiddenMethodCall to check bigdecimal.equals using bigdecimal == bigdecimal? - [[ref]]([ref])
-   Use lazy gradle APIs in docs - [[ref]]([ref])
-   Implement option to turn config property deprecation warnings as errors - [[ref]]([ref])
-   Fix RedundantSuspendModifier message - [[ref]]([ref])
-   Print filtered paths in debug mode for easier bug tracing - [[ref]]([ref])
-   Unused import not detected - [[ref]]([ref])
-   Include reports and formatting features to the system test - [[ref]]([ref])
-   detektGenerateConfig ignores detekt.config paramenter - [[ref]]([ref])
-   Treat config property deprecations as errors - [[ref]]([ref])
-   Print filtered paths in debug mode - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Remove confusing annotation for UnusedImports rule - [[ref]]([ref])
-   Remove obsolete signature workaround for formatting plugin - [[ref]]([ref])
-   Upgrade to new dokka - [[ref]]([ref])

See all issues at: [1.13.0](https://code.example.com/detekt/detekt/milestone/75)

#### 1.12.0 - 2020-08-25

##### Notable Changes

-   Kotlin 1.4 support
-   New rules: `UseCheckNotNull`, `UseRequireNotNull`, `NonBooleanPropertyPrefixedWithIs`
-   The Gradle plugin now requires at least Gradle 5.4. This aligns with Kotlin's Gradle plugin.
-   The Gradle plugin now supports configuration avoidance
-   The Gradle plugin now generates additional detekt tasks for Android projects
-   KtLint 0.38.1 support (via detekt-formatting)

##### Migration

-   `ArrayPrimitive` rule is more precise but requires type resolution now.
-   The deprecated `customReports` property of the Gradle plugin got removed.
-   Deprecated properties `xmlReportFile`, `htmlReportFile`, `txtReportFile` are now internal.

Note the default `gradle detekt` task does not run over test sources.
To include test sources following setup can be used:

```kt
detekt {
    // ...
    input = objects.fileCollection().from(
        "src/main/java",
        "src/test/java",
        "src/main/kotlin",
        "src/test/kotlin"
    )
}
```

This does not apply to `gradle detektTest`.
We encourage to also check test sources.  
We will include test sources by default in detekt `1.15.0` or later.

##### Changelog

-   Consolidate working for Type Resolution - [[ref]]([ref])
-   ArrayPrimitive rule: report variable/receiver types and factory methods - [[ref]]([ref])
-   Add requiresFullAnalysis annotation to UseCheckNotNull/UseRequireNotNull - [[ref]]([ref])
-   Update kotlinx.html dependencies - [[ref]]([ref])
-   Do not overwrite bintray publication - [[ref]]([ref])
-   Update Ktlint to 0.38.0 - [[ref]]([ref])
-   Add UseRequireNotNull/UseCheckNotNull rules - [[ref]]([ref])
-   Workaround config - [[ref]]([ref])
-   Replace `require(x != null)` with `requireNotNull(x)` - [[ref]]([ref])
-   Minor Gradle plugin cleanup - [[ref]]([ref])
-   detekt-gradle-plugin has two publishing configuration - [[ref]]([ref])
-   Introduce a contributor to KDoc for rules - [[ref]]([ref])
-   Fix support for Gradle configuration cache - [[ref]]([ref])
-   Fix false positive for UnnecessaryLet with disabled type resolution - [[ref]]([ref])
-   Deprecation: False positive with Kotlin 1.4.0 - [[ref]]([ref])
-   False positive in UnnecessaryLet - [[ref]]([ref])
-   Gradle plugin fixes - [[ref]]([ref])
-   Remove deprecated customReports detekt task property - [ref] - [[ref]]([ref])
-   Rename IsPropertyNaming to NonBooleanPropertyPrefixedWithIs? - [[ref]]([ref])
-   Add automatic detekt tasks for Android Plugins - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Update Gradle to 6.6.1 - [[ref]]([ref])
-   Run detekt with type resolution analysis on CI - [[ref]]([ref])
-   Run Gradle Android tests conditionally when sdk path is defined - [[ref]]([ref])
-   Fix documentation for NonBooleanPropertyPrefixedWithIs - [[ref]]([ref])
-   Run detekt on all test sources - [[ref]]([ref])
-   Do not publish test fixture; removing warning - [[ref]]([ref])
-   Implement custom rule to check spek test discovery performance issues - [[ref]]([ref])

See all issues at: [1.12.0](https://code.example.com/detekt/detekt/milestone/71)

#### 1.12.0-RC1 - 2020-08-20

##### Notable Changes

The Gradle plugin now requires at least Gradle 5.4. This aligns with Kotlin's Gradle plugin.

##### Changelog

-   Support Kotlin 1.4 - [[ref]]([ref])
-   1.10.0 to 1.11.0 | Could not find org.spekframework.spek2:spek-dsl-jvm - [[ref]]([ref])
-   Make a release built against Kotlin 1.4 - [[ref]]([ref])
-   Roll back to non snapshot spek version - [[ref]]([ref])

See all issues at: [1.12.0-RC1](https://code.example.com/detekt/detekt/milestone/73)

#### 1.11.2 - 2020-08-19

##### Changelog

-   Fix formatting regression where issues printed the whole filename - [[ref]]([ref])
-   Baseline adds file path instead package - [[ref]]([ref])

See all issues at: [1.11.2](https://code.example.com/detekt/detekt/milestone/74)

#### 1.11.1 - 2020-08-18

##### Changelog

-   Fix regression separating classpath entries - [ref] - [[ref]]([ref])
-   Show groovy and kotlin dsl in the same page - [[ref]]([ref])
-   Fix typo - [[ref]]([ref])
-   UnnecessaryLet: fix false positive when let is used for destructuring - [[ref]]([ref])
-   UnnecessaryLet false positive when let is used for destructuring - [[ref]]([ref])
-   Merge gradle groovy dsl and kotlin dsl documentation in the same page - [[ref]]([ref])
-   Run detekt as Kotlin Compiler Plugin - [[ref]]([ref])

See all issues at: [1.11.1](https://code.example.com/detekt/detekt/milestone/72)

#### 1.11.0 - 2020-08-13

##### Changelog

-   Fix false positive for UnnecessaryApply with disabled type resolution - [[ref]]([ref])
-   Add new rule: LibraryEntitiesCannotBePublic - [[ref]]([ref])
-   Suggest rule: Class cannot be public. - [[ref]]([ref])
-   False positive in UnnecessaryApply - [[ref]]([ref])
-   Add NullableToStringCall rule - [[ref]]([ref])
-   New rule: toString over a nullable value - [[ref]]([ref])
-   Introduce tooling-api - [[ref]]([ref])

See all issues at: [1.11.0](https://code.example.com/detekt/detekt/milestone/70)  
See all issues at: [1.11.0-RC2](https://code.example.com/detekt/detekt/milestone/68)  
See all issues at: [1.11.0-RC1](https://code.example.com/detekt/detekt/milestone/69)

#### 1.11.0-RC2 - 2020-08-09

##### Changelog

-   Actually print the invalid properties - [[ref]]([ref])
-   Update FindingsReport doc - [[ref]]([ref])
-   Document reports on homepage - [[ref]]([ref])
-   Set missing code languages in doc - [[ref]]([ref])
-   Fix sitemap.xml - [[ref]]([ref])
-   Flag listOfNotNull if all arguments are non-nullable - [[ref]]([ref])
-   Add LanguageVersionSettings and DataFlowValueFactory to BaseRule - [[ref]]([ref])
-   Generate release date to the changelog entries - [[ref]]([ref])
-   Add informative message to UselessCallOnNotNull report - [[ref]]([ref])
-   Flag listOfNotNull if all arguments are non-nullable - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Reduce test discovery for metrics module - [[ref]]([ref])
-   Reduce test discovery for rules-style module - [[ref]]([ref])
-   Reduce test discovery for rules-naming module - [[ref]]([ref])
-   Reduce test discovery for rules-exceptions module - [[ref]]([ref])
-   Reduce test discovery for rules-complexity module - [[ref]]([ref])
-   Reduce test discovery for formatting module - [[ref]]([ref])
-   Reduce test discovery for core module - [[ref]]([ref])
-   Reduce test discovery for cli module - [[ref]]([ref])
-   Reduce test discovery for api module - [[ref]]([ref])
-   Update kramdown to remedy CVE vulnerability - [[ref]]([ref])

See all issues at: [1.11.0-RC2](https://code.example.com/detekt/detekt/milestone/68)

#### 1.11.0-RC1 - 2020-08-02

##### Changelog

-   Add non-affirming test cases for UselessCallOnNotNull - [[ref]]([ref])
-   Add Github Action: Detekt All to readme - [[ref]]([ref])
-   Remove deprecated BuildFailureReport from doc - [[ref]]([ref])
-   Document Console Reports code - [[ref]]([ref])
-   Update docs in ProjectMetric class - [[ref]]([ref])
-   Document Output Reports code - [[ref]]([ref])
-   Document Output Reports on the home page - [[ref]]([ref])
-   Add doc to UseDataClass - [[ref]]([ref])
-   Generate output report config parts for config validation to know the properties - [[ref]]([ref])
-   Fix UseDataClass to accept classes that implement interfaces - [[ref]]([ref])
-   UseDataClass does not report for classes that implement interfaces - [[ref]]([ref])
-   Add bindingContext function to FileProcessListener - [ref] - [[ref]]([ref])
-   IgnoredReturnValue: Fix false positive on chained statements - [[ref]]([ref])
-   Setup local PGP signing of published artifacts - [[ref]]([ref])
-   error in output-reports config - [[ref]]([ref])
-   OptionalUnit: fix false positive with 'else if' - [[ref]]([ref])
-   OptionalUnit: don't report it if Unit is used as an expression - [[ref]]([ref])
-   Preserve original exception when loading an invalid config - [[ref]]([ref])
-   Sign artifacts and publish checksums - [[ref]]([ref])
-   Check string arguments with TR enabled - [[ref]]([ref])
-   Detekt Deployment is missing Gradle Module files - [[ref]]([ref])
-   Better Support for Guard Clauses in ThrowsCount Rule - [[ref]]([ref])
-   Make KtTestCompiler internal - [[ref]]([ref])
-   Don't mention the old performance impact - [[ref]]([ref])
-   Support for BindingContext in FileProcessListener - [[ref]]([ref])
-   Hide KtTestCompiler as internal - [[ref]]([ref])
-   Document Console and Output Reports - [[ref]]([ref])
-   Split rules module into a module per rule set - [[ref]]([ref])
-   Add new rule UseEmptyCounterpart - [[ref]]([ref])
-   Introduce tooling api module - [[ref]]([ref])
-   Extend docs on Processors - [[ref]]([ref])
-   Add a rule to flag places where `emptyList` (and similar) can be used - [[ref]]([ref])
-   Clarify / document processors and console reports in config - [[ref]]([ref])
-   Fix UnnecessaryLet false negatives - [[ref]]([ref])
-   UnnecessaryLet false negatives - [[ref]]([ref])
-   False positive in OptionalUnit rule - [[ref]]([ref])

##### Housekeeping & Refactorings

-   Test performance improvements - [[ref]]([ref])
-   Remove redundant guard clauses - [[ref]]([ref])
-   The tests are slow - [[ref]]([ref])
-   Drop dependency on detekt test utils for Gradle plugin - [[ref]]([ref])
-   Use KtFile.name instead of storing an absolute path key - [[ref]]([ref])
-   Fix testcase with early access jdk's - [[ref]]([ref])
-   Publish to Bintray using maven-publish - [[ref]]([ref])
-   Simplify internal parsing to KtFile's - [[ref]]([ref])
-   Mention bazel integration and a new blog article - [[ref]]([ref])
-   Mention bazel and github actions integration - [[ref]]([ref])
-   Cleanup code - [[ref]]([ref])
-   Make sure to always target JVM 8 bytecode - [[ref]]([ref])
-   Refactor - [[ref]]([ref])
-   Clear findings even if we are not going to visit the file - [[ref]]([ref])
-   Update Spek to 2.0.12 - [[ref]]([ref])
-   Speed up generateDocumentation - [[ref]]([ref])
-   Simplify pre-merge.yaml - [[ref]]([ref])

See all issues at: [1.11.0-RC1](https://code.example.com/detekt/detekt/milestone/69)

#### 1.10.0

##### Notable Changes

-   New rules: `IgnoredReturnValue`, `ImplictUnitReturnType`
-   The complexity report (console/html) now calculates the [cognitive complexity metric](https://www.sonarsource.com/docs/CognitiveComplexity.pdf) for your project.
-   Issues at functions and classes are now reported at the identifiers. This is especially helpful in the IntelliJ plugin.
-   Extension authors can now manipulate the findings with the new [ReportingExtension](https://code.example.com/detekt/detekt/blob/main/detekt-api/src/main/kotlin/io/gitlab/arturbosch/detekt/api/ReportingExtension.kt).
-   `detekt-formatting` was updated to use KtLint 0.37.2 which includes a lot of improvements and changes. Please see their [changelog]([ref]).
    -   New wrapper rules: `SpacingAroundDoubleColon`, `SpacingBetweenDeclarationsWithCommentsRule`, `SpacingBetweenDeclarationsWithAnnotationsRule`
    -   You can configure the [layoutPattern](https://github.com/pinterest/ktlint/blob/0.37.0/ktlint-ruleset-standard/src/main/kotlin/com/pinterest/ktlint/ruleset/standard/ImportOrderingRule.kt#L18) for `ImportOrdering` in detekt's configuration file.
    -   `Indentation` rule was replaced with a new [implementation]([ref]).
-   The `default-detekt-config` moved to `detekt-core/src/main/resources/default-detekt-config.yml`.
    Please update your links if you used it for references.

##### Migration

-   We fixed a regression in baseline signatures. This breaks baseline ids for reported issues at functions for some rules. You may need to regenerate the baseline file or manually change the ids. We are very sorry for this inconvenience.
-   KtLint replaced their default `Indentation` rule. Expect new formatting issues here!
-   We removed `HierachicalConfig` interface. It was deprecated in 1.7.0 and could lead to OOM errors when reusing `Config`
    embedding detekt.
    If you used `Config.parent.key` in your code, `Config.parentPath` is an alternative for this interface.
-   We are dropping the thin wrapper tasks over Intellij's `inspections.sh` and `format.sh`.
    They were broken for some time and in general sparingly used.
    There are alternative ways to run these scripts: https://www.jetbrains.com/help/idea/command-line-formatter.html or https://github.com/bentolor/idea-cli-inspector.
-   XML-tags in the baseline file now have more meaningful names:
    -   `Whitelist` -> `ManuallySuppressedIssues`
    -   `Blacklist` -> `CurrentIssues`
    -   Note: the old names will work until a new major release

##### Changelog

-   UnusedPrivateClass: fix false negative with import directives - [[ref]]([ref])
-   UnusedPrivateClass: false negative with import directives - [[ref]]([ref])
-   Publish detekt-bom module - [[ref]]([ref])
-   [Gradle] Configuration cache support - [[ref]]([ref])
-   UnusedPrivateClass: don't report imported classes - [[ref]]([ref])
-   False positive UnusedPrivateClass when importing private enum constants directly. - [[ref]]([ref])
-   Upgrade ktlint to version 0.37.2 - [[ref]]([ref])
-   LongMethod: disregard params in method definition - [[ref]]([ref])
-   LongMethod should not consider parameters while calculating the number of lines - [[ref]]([ref])
-   Local vars inside object literals can't be const - Closes [ref] - [[ref]]([ref])
-   MayBeConst should not report properties in local anonymous object declarations - [[ref]]([ref])
-   Fix false positive for UnusedPrivateClass on generics - [[ref]]([ref])
-   Report ComplexInterface issues at identifiers - [[ref]]([ref])
-   Construct signatures based on named declaration instead of just the identifier - [[ref]]([ref])
-   KtLint to 0.37.1 - [[ref]]([ref])
-   Implement new rule ImplictUnitReturnTypet - [[ref]]([ref])
-   Feature/restrict is properties - [[ref]]([ref])
-   Rename Blacklist and Whitelist to be self explanatory - [[ref]]([ref])
-   Remove deprecated HierarchicalConfig which could lead to OOM when reusing Config objects - [[ref]]([ref])
-   Support layout property for ImportOrdering rule - [[ref]]([ref])
-   Wrap three new experimental KtLint rules - [[ref]]([ref])
-   Upgrade to ktlint 0.37.0 - [[ref]]([ref])
-   Introduce reporting extensions - [[ref]]([ref])
-   Add default print methods to ForbiddenMethodCall - [[ref]]([ref])
-   Add the `ignoreAnnotated` array parameter to the FunctionNaming rule - [[ref]]([ref])
-   FunctionNaming: Needs "ignoreAnnotated" - [[ref]]([ref])
-   State that speeding the detekt task just applies to version < 1.7.0 - [[ref]]([ref])
-   Add cognitive complexity in complexity report - [[ref]]([ref])
-   add better documentation for the LongParameterList ignoreAnnotated - [[ref]]([ref])
-   IgnoreReturnValue: config options - [[ref]]([ref])
-   Use experimental indentation rule set instead of the unused from the standard rule set - [[ref]]([ref])
-   Remove idea integration - [[ref]]([ref])
-   Improve issue reporting/report at identifiers and package declarations - [ref] - [[ref]]([ref])
-   Feature request - limit number of lines for an issue to 1 - [[ref]]([ref])
-   New Rule: IgnoredReturnValue - [[ref]]([ref])
-   New rule: NoPrintStatement - [[ref]]([ref])
-   Add default values to SwallowedException rule - [[ref]]([ref])
-   [V1.6.0 -> V1.7.4] Error reading configuration file, java.util.zip.ZipException: invalid code lengths set. - [[ref]]([ref])
-   New rule: Warn on ignored return value - [[ref]]([ref])
-   File 'C\...\.idea' specified for property 'ideaExtension.path' is not a file. - [[ref]]([ref])
-   ktlint integration does not report most errors - [[ref]]([ref])
-   Non deterministic output. False positives on Indentation rule - [[ref]]([ref])

##### Housekeeping & Refactorings

-   use parallel build options - [[ref]]([ref])
-   Compile Test Snippets on Java 14 - [[ref]]([ref])
-   Cleanup MayBeConst tests - [[ref]]([ref])
-   Refactor compare_releases script to use clikt - [[ref]]([ref])
-   Simplify the Code Coverage workflow - [[ref]]([ref])
-   Run compile-test-snippets in a isolated job - [[ref]]([ref])
-   Run verifyGeneratorOutput in a isolated job - [[ref]]([ref])
-   Introduce BoM to manage our own dependencies - [[ref]]([ref])
-   Smarter Caching on Github Actions - [[ref]]([ref])
-   Fix config generation directory - [[ref]]([ref])
-   Disable Gradle daemon on CI - [[ref]]([ref])
-   Convert github-milestone-report.groovy to main.kts - [[ref]]([ref])
-   Prepare 1.10.0-RC1 release - [[ref]]([ref])
-   Fix memory leak with not closing processing settings - [[ref]]([ref])
-   Do not print passing tests on the console - [[ref]]([ref])
-   Run in parallel by default - [[ref]]([ref])
-   Remove core module dependency for detekt-test - [[ref]]([ref])
-   Unify extension debug printing - [[ref]]([ref])
-   Package editorconfig dependency into the jar for formatting module - [[ref]]([ref])
-   Update spek to 2.0.11 disabling timeouts - [[ref]]([ref])
-   Introduce additional changelog section filtering developing/refactoring noise for the users - [[ref]]([ref])
-   Move config validation from cli to core - [[ref]]([ref])
-   Improve the performance of tests which use type resolution - [[ref]]([ref])
-   Move reporting logic to core module - [[ref]]([ref])
-   Cleanup tests in ProtectedMemberInFinalClass - [[ref]]([ref])
-   Add referential equality test case in EqualsAlwaysReturnsTrueOrFalse - [[ref]]([ref])
-   Extract xml and html reports to own modules - [[ref]]([ref])
-   Separate console and output report loading - [[ref]]([ref])
-   Bump actions/cache to v2 - [[ref]]([ref])
-   Fix EqualsAlwaysReturnsTrueOrFalse doc - [[ref]]([ref])
-   Simplify core facade class - [[ref]]([ref])
-   Mark some well known cli functions as implicit unsupported api - [[ref]]([ref])
-   Move baseline feature to core module - [[ref]]([ref])
-   Make baseline entities internal - [[ref]]([ref])
-   Simplify baseline data structures - [[ref]]([ref])
-   Move baseline utils to the baseline package - [[ref]]([ref])
-   Bump github-pages from 204 to 206 in /docs - [[ref]]([ref])
-   Update gradle scan plugin - [[ref]]([ref])
-   Update test dependencies - [[ref]]([ref])
-   Move three core-related tests to core module - [[ref]]([ref])
-   Update to Gradle 6.4.1 - [[ref]]([ref])
-   Migrate to resource function of test-utils - [[ref]]([ref])
-   Remove own collectByType function as Kotlin's does not crash anymore - [[ref]]([ref])
-   Move processors to metrics module - [[ref]]([ref])
-   Create publish tasks lazily - [[ref]]([ref])
-   Faster documentation generation - [[ref]]([ref])
-   Modularize test module - [[ref]]([ref])
-   Introduce parser and psi module - [[ref]]([ref])
-   Clean up code by using builtin associateBy function - [[ref]]([ref])
-   [Security] Bump activesupport from 6.0.2.1 to 6.0.3.1 in /docs - [[ref]]([ref])
-   Correct formatting issues - [[ref]]([ref])
-   [Gradle plugin/rule authors]: Invalidate jars on modified date changes - [[ref]]([ref])

See all issues at: [1.10.0](https://code.example.com/detekt/detekt/milestone/67)

#### 1.9.1

##### Changelog

-   Add negative tests to UnreachableCode rule - [[ref]]([ref])
-   Inline test cases of CollapsibleIfStatements - [[ref]]([ref])
-   Inline unreachable code - [[ref]]([ref])
-   Fix wrong test cases for CollapsibleIfs rule - [[ref]]([ref])
-   Print loaded rule set classes on debug - [[ref]]([ref])
-   Fix wrong test cases for MandatoryBracesIfStatements - [[ref]]([ref])
-   Simplify LongParameterList tests - [[ref]]([ref])
-   Fix serialVersionUID false positive in UnderscoresInNumericLiteral - [[ref]]([ref])
-   False positive UnderscoresInNumericLiterals in Serializable - [[ref]]([ref])
-   Report a better message for LongParameterList - [[ref]]([ref])
-   Report a better message for LongParameterList - [[ref]]([ref])
-   Test against the newest Java version - [[ref]]([ref])

See all issues at: [1.9.1](https://code.example.com/detekt/detekt/milestone/66)

#### 1.9.0

##### Changelog

-   Extra documentation added to pitfalls section - [[ref]]([ref])
-   Use configuration avoidance for withType usages - [[ref]]([ref])
-   GuardClause also matches if-with-body that contains a return - [[ref]]([ref])
-   Simplify patterns - [[ref]]([ref])
-   Include Kotlin multiplatform test folders to default exclude config - [[ref]]([ref])
-   Remove duplicate MandatoryBracesLoops rule tests - [[ref]]([ref])
-   Remove print statement in MandatoryBracesLoops - [[ref]]([ref])
-   Remove $ as a valid char in class and method names - [[ref]]([ref])
-   Build detekt executable before publishing it - [ref] - [[ref]]([ref])
-   Add style rule for mandatory braces in for loop bodies - [[ref]]([ref])
-   Asset in release 1.8.0 is not up-to-date - [[ref]]([ref])
-   Rule: Mandatory braces for single-line for loop bodies - [[ref]]([ref])
-   Use task configuration avoidance for detekt plugin - [[ref]]([ref])
-   Add detekt GitHub action to readme - [[ref]]([ref])
-   Don't report unused private properties in expect class - [[ref]]([ref])
-   UnusedPrivateMember: don't report parameters in expect/actual functions - [[ref]]([ref])
-   UnusedPrivateMembers on expect class - [[ref]]([ref])
-   Include Kotlin multiplatform test folders to default exclude configuration - [[ref]]([ref])

See all issues at: [1.9.0](https://code.example.com/detekt/detekt/milestone/65)

#### 1.8.0

##### Notable Changes

-   Most rule properties now support yaml lists next to string's with comma-separated-entries.
-   Standalone `detekt` executable on GitHub release pages
-   New rules: `UnnecessaryNotNullOperator` and `UnnecessarySafeCall`

##### Migration

-   Formatting rules get reported now on the correct lines. The baseline file may need to be adjusted/regenerated.
-   Issues concerning classes and objects are now reported at the identifier. The baseline file may need to be adjusted/regenerated.

##### Changelog

-   Use yaml lists in our own configuration and tests - [[ref]]([ref])
-   Run code coverage as an own action - [[ref]]([ref])
-   Modularize build script by introducing buildSrc module - [[ref]]([ref])
-   \*>excludes allow yaml list - [[ref]]([ref])
-   Kotlin to 1.3.72 - [[ref]]([ref])
-   Set failfast to false for pre-merge - [[ref]]([ref])
-   Update documentation - [[ref]]([ref])
-   ThrowingExceptionsWithoutMessageOrCause>exceptions allow yaml list - [[ref]]([ref])
-   SwallowedException>ignoredExceptionTypes allow yaml list - [[ref]]([ref])
-   ForbiddenPublicDataClass>ignorePackages allow yaml list - [[ref]]([ref])
-   LabeledExpression>ignoredLabels allow yaml list - [[ref]]([ref])
-   ForbiddenMethodCall>methods allow yaml list - [[ref]]([ref])
-   Generate the cli as a stand alone executable - [[ref]]([ref])
-   Report class and object violations at the identifier - [[ref]]([ref])
-   Fix formatting line reporting - [[ref]]([ref])
-   Correct documentation/recommendation of EmptyCatchBlock rule - [[ref]]([ref])
-   Incorrect (or unclear) EmptyCatchBlock rule - [[ref]]([ref])
-   Use more lintAndCompile - [[ref]]([ref])
-   MagicNumber>ignoredNumbers allow yaml list - [[ref]]([ref])
-   Remove unnecesary symbolic link - [[ref]]([ref])
-   WildcardImport>excludeImports allow yaml list - [[ref]]([ref])
-   ForbiddenClassName>forbiddenName allow yaml list - [[ref]]([ref])
-   Fix false positives in UndocumentedPublicProperty - [[ref]]([ref])
-   Fix false positive in UndocumentedPublicClass - [[ref]]([ref])
-   *>*Annotated\* allow yaml lists - [[ref]]([ref])
-   ForbiddenComment>values allow yaml list - [[ref]]([ref])
-   ExceptionRaisedInUnexpectedLocation>methodNames allow yaml list - [[ref]]([ref])
-   ComplexMethod>nestingFunctions allow yaml list - [[ref]]([ref])
-   UndocumentedPublicClass false positive for inner types - [[ref]]([ref])
-   New Rule: UnnecessaryNotNullOperator - [[ref]]([ref])
-   New Rule: UnnecessarySafeCall - [[ref]]([ref])
-   New Rule: UnnecessarySafeCall - [[ref]]([ref])
-   Add ignoreAnnotated option to LongParameterList - [[ref]]([ref])
-   Rule configuration request: Ignore based on annotations - [[ref]]([ref])
-   codecov test coverage report doesn't work correctly - [[ref]]([ref])
-   Support yaml lists in the configuration values - [[ref]]([ref])
-   Baseline ignoring MaxLineLength: on 1.0.1 - [[ref]]([ref])
-   Formatting rules are reported at wrong line (e.g. MaximumLineLength) - [[ref]]([ref])

See all issues at: [1.8.0](https://code.example.com/detekt/detekt/milestone/63)

#### 1.7.4

##### Notable Changes

The last Gradle plugin version was referencing 1.7.2 instead of 1.7.3.
This was fixed and specifying the `toolVersion` is not necessary anymore.

```kotlin
detekt {
    toolversion = "1.7.3"
}
```

##### Changelog

-   Revert warning: jcenter is missing ([ref]) - [[ref]]([ref])
-   Add additional task input for plugin version task - [[ref]]([ref])
-   jcenter() requirement - [[ref]]([ref])

See all issues at: [1.7.4](https://code.example.com/detekt/detekt/milestone/64)

#### 1.7.3

##### Changelog

-   OptionalWhenBraces: fix false positive with lambda which has no arrow - [[ref]]([ref])
-   OptionalWhenBraces: false positive with lambda which has no arrow - [[ref]]([ref])
-   valueOrDefaultCommaSeparated throws a ClassCastException - [[ref]]([ref])
-   1.6.0 -> 1.7.2: java.lang.String cannot be cast to java.util.List - [[ref]]([ref])
-   Display actual and threshold values for several metric rules - [[ref]]([ref])
-   Return the actual values for complexity rules - [[ref]]([ref])
-   UseCheckOrError/UseRequire: fix false positive with a non-String argument - [[ref]]([ref])
-   InstanceOfCheckForException: do not report when catch blocks do not check for the subtype of an exception - [[ref]]([ref])
-   Include statistics for our custom detekt tasks - [[ref]]([ref])
-   Remove unnecesary parentheses - [[ref]]([ref])
-   Fix console output indentation - [[ref]]([ref])
-   Console output is not indented correctly - [[ref]]([ref])
-   Check jcenter repository present in Gradle plugin - [[ref]]([ref])
-   Adding detekt to a project from scratch, detektGenerateConfig is broken - [[ref]]([ref])
-   Validate Wrapper only on push to master - [[ref]]([ref])
-   Cleanup Gradle Folders - [[ref]]([ref])
-   Require CI to pass to run codecov - [[ref]]([ref])
-   Export bintray key to publish snapshots - [[ref]]([ref])
-   Activate UseErrorOrCheck rule - [[ref]]([ref])
-   Refactor build file to sections - [[ref]]([ref])
-   False positive: UseCheckOrError - [[ref]]([ref])
-   InstanceOfCheckForException should be ignored for catch blocks that is more than an if expression - [[ref]]([ref])

See all issues at: [1.7.3](https://code.example.com/detekt/detekt/milestone/62)

#### 1.7.2

##### Changelog

-   Remove ignore:AppVeyor from codecov config - [[ref]]([ref])
-   Use kotlin-stdlib-jdk8 to reduce dependency conflicts - [ref] - [[ref]]([ref])
-   Update Gradle plugin-publish to 0.11.0 - [[ref]]([ref])
-   Delete created temp dir automatically on JVM exit - [[ref]]([ref])
-   Delete created temp file automatically on JVM exit - [[ref]]([ref])
-   Refactor MemberNameEqualsClassNameSpec tests - [[ref]]([ref])
-   Fix UnnecessaryAbstractClass false-positive - [[ref]]([ref])
-   Update GroovyDSL doc to mention input - [[ref]]([ref])
-   Update KotlinDSL doc to mention input - [[ref]]([ref])
-   Fix report for documented data classes property - [[ref]]([ref])
-   UndocumentedPublicProperty reported for documented data classes property - [[ref]]([ref])
-   detekt using Gradle documentation out of date - [[ref]]([ref])
-   1.7.1 does not depend on Kotlin 1.3.71 - [[ref]]([ref])
-   UnnecessaryAbstractClass false positive for abstractproperties - [[ref]]([ref])
-   Do not fail the build on config property warnings/deprecations - [ref] - [[ref]]([ref])
-   regression 1.7.1, threshhold does not exist - [[ref]]([ref])
-   Setup GitHub Actions - [[ref]]([ref])

See all issues at: [1.7.2](https://code.example.com/detekt/detekt/milestone/61)

#### 1.7.1

##### Changelog

-   UnnecessaryAbstractClass: fix false positive when abstract class has abstract inherited members - [[ref]]([ref])
-   UnusedPrivateMember: report unused overloaded operators - [[ref]]([ref])
-   Fix build compile error resulted from merging two conflicting PRs - [[ref]]([ref])
-   Update Kotlin to 1.3.71 - [[ref]]([ref])
-   Remove duplicated test task setup for gradle plugin - [[ref]]([ref])
-   Add LicenceHeaderExtension test to verify resource path loading is supported - [[ref]]([ref])
-   Ensure filesystems are created so paths can be gotten - [[ref]]([ref])
-   FileSystemNotFoundException in detekt 1.7.0 when using --config-resource - [[ref]]([ref])
-   MemberNameEqualsClassName: fix false negative when function has no explicit return type - [[ref]]([ref])
-   Use the system-dependent line separator in NotificationReport - [[ref]]([ref])
-   Remove default print stream - [[ref]]([ref])
-   Don't use System.out in the ProgressListeners - [[ref]]([ref])
-   Make the gradle plugin a sub project again - [[ref]]([ref])
-   Move test factory outside the main code - [[ref]]([ref])
-   Single runner - [[ref]]([ref])
-   ProcessingSettings - [[ref]]([ref])
-   Don't use println :detekt-generator - [[ref]]([ref])
-   Simplify tests with StringPrintStream - [[ref]]([ref])
-   Improve tests - [[ref]]([ref])
-   Use PrinterStream in AstPrinter - [[ref]]([ref])
-   Errors running detekt in the detekt project - [[ref]]([ref])
-   Unify yml strings - [[ref]]([ref])
-   Use yml arrays to list the ForbiddenImports - [[ref]]([ref])
-   Add date, detekt-version + link to HtmlReport - [[ref]]([ref])
-   Refactor FindingsReport + FileBasedFindingsReport - [[ref]]([ref])
-   The detekt HTML report should include date, version number, website link (Feature Request) - [[ref]]([ref])
-   Added validation of constructors to LongParameterList - [[ref]]([ref])
-   UnusedPrivateMember doesn't report the correct warning count - [[ref]]([ref])
-   UnusedPrivateMember should consider overloaded operators - [[ref]]([ref])
-   False positive on rule UnnecessaryAbstractClass - [[ref]]([ref])
-   MemberNameEqualsClassName ignores functions which return a single expression - [[ref]]([ref])

See all issues at: [1.7.1](https://code.example.com/detekt/detekt/milestone/60)

#### 1.7.0

##### Notable Changes

-   The Gradle plugin should be on par with the CLI performance-wise
-   Good to know: detekt CLI always supported argument files (`java -jar detekt-cli.jar @argsfile`)
-   New CLI `--version` flag
-   New Rule `AbsentOrWrongFileLicense` and other rule improvements

##### Changelog

-   Update Travis to use the newest xcode11.3 image - [[ref]]([ref])
-   Synchronize use of root extension point - [[ref]]([ref])
-   Extend ComplexInterface to support exclusion of private member/functions - [[ref]]([ref])
-   Minor refactors around --create-baseline - [[ref]]([ref])
-   Check primary ctor in UndocumentedPublicProperty - [[ref]]([ref])
-   Unify yaml strings - [[ref]]([ref])
-   Running detektBaseline generates too general exceptions, disabling rules - [[ref]]([ref])
-   UndocumentedPublicProperty doesn't check primary constructor - [[ref]]([ref])
-   Remove default implementations of toString() - [[ref]]([ref])
-   Remove tags from core documentation sites - [[ref]]([ref])
-   Validate boolean config values - Closes [ref] - [[ref]]([ref])
-   Add test for BaselineHandler - [[ref]]([ref])
-   Refactor BaselineFormatSpec.kt - [[ref]]([ref])
-   Add tests for BaselineFacade - [[ref]]([ref])
-   Fix toString() output for Whitelist class - [[ref]]([ref])
-   Remove unused functions in XmlExtensions.kt - [[ref]]([ref])
-   Add test cases for invalid yaml config - [[ref]]([ref])
-   Add edge test cases for ComplexityReportGenerator - [[ref]]([ref])
-   Simplify anonymous detektion object creation - [[ref]]([ref])
-   Update trim logic in Debt:toString() - [[ref]]([ref])
-   Refactor FindingsReport + FileBasedFindingsReport - [[ref]]([ref])
-   Rename tests with \_Test prefix to \_Spec - [[ref]]([ref])
-   Refactor HtmlOutputReport - [[ref]]([ref])
-   Simplify UnnecessaryApplySpec test cases - [[ref]]([ref])
-   Link code samples package for extension guide - [[ref]]([ref])
-   ComplexInterface - should it also count private methods? - [[ref]]([ref])
-   Update AppVeyor branch conf to comply with Travis - [[ref]]([ref])
-   Add PsiViewer plugin to Contributing guide - [[ref]]([ref])
-   UnnecessaryApply: fix false positive when it's used as an expression - [[ref]]([ref])
-   Add detekt-hint to integrations - [[ref]]([ref])
-   SwallowedException: fix false negative when using variables - [[ref]]([ref])
-   UnnecessaryApply false positive cases - [[ref]]([ref])
-   Prepare 1.7.0-beta2 release - [[ref]]([ref])
-   Parallel invocation of DetektFacade fails spuriously - [[ref]]([ref])
-   Deprecate BaseRule and state that it will be make sealed - [ref] - [[ref]]([ref])
-   Add License rule - [[ref]]([ref])
-   Skip all guard clauses at function start for ReturnCount - Closes [ref] - [[ref]]([ref])
-   Fail if `--baseline` file not found - [[ref]]([ref])
-   Add tests for YamlConfig - [[ref]]([ref])
-   Choose a minimum codecov patch coverage ratio - [[ref]]([ref])
-   Include ruleset-suppression feature doc - [[ref]]([ref])
-   Add Groovy DSL example for jvmTarget to homepage - [[ref]]([ref])
-   Add groovy dsl example for jvmTarget - Closes [ref] - [[ref]]([ref])
-   Deprecate hierarchical config - [[ref]]([ref])
-   Deprecate implementations of Config - [[ref]]([ref])
-   Remove YAML Extension Requirement - [[ref]]([ref])
-   Update Spek version to 2.0.10 - [[ref]]([ref])
-   file does not end with .yml! - [[ref]]([ref])
-   Disable autoCorrect property for all rules if global flag is set to false - [[ref]]([ref])
-   Release 1.7.0 beta - [[ref]]([ref])
-   Stop using kotlin-reflect - [[ref]]([ref])
-   Stop compiling with experimental flag - [[ref]]([ref])
-   Only post a code coverage patch status to PRs - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethod: Don't report on nullable collection - [[ref]]([ref])
-   Discourage new Case files - [[ref]]([ref])
-   Use argsfiles for CI - [[ref]]([ref])
-   Update to Kotlin v1.3.70 - [[ref]]([ref])
-   Fix typo in VersionPrinter test - [[ref]]([ref])
-   Add documentation for cli --version flag - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethod: Do not report map?.get("foo") - [[ref]]([ref])
-   Update Gradle to 6.2.1 - [[ref]]([ref])
-   Do not report conditional elvis continue statements - Closes#2388 - [[ref]]([ref])
-   False positive: UnconditionalJumpStatementInLoop with elvis operator ?: - [[ref]]([ref])
-   Refactor getting the detekt version for readability - [[ref]]([ref])
-   Create less objects and sets when creating findings id map - [[ref]]([ref])
-   Add --version to cli - [[ref]]([ref])
-   Add `--version` CLI option - [[ref]]([ref])
-   Add test cases for cli/runners package - [[ref]]([ref])
-   Sort and run correctable rules first - [ref] - [[ref]]([ref])
-   Should fail if `--baseline` file does not found? - [[ref]]([ref])
-   Deprecate rule set methods which expose implementation details of detekt-core - [[ref]]([ref])
-   Deprecate api's exposing detekt-core implementation details - [[ref]]([ref])
-   ReturnCount excludeGuardClauses not working - [[ref]]([ref])
-   Mixing autocorrectable and non correctable rules results in obsolete issue locations for reports - [[ref]]([ref])
-   Allow Detekt CLI to take an args file. - [[ref]]([ref])
-   Homepage doesn't show Jekyll tags correctly - [[ref]]([ref])
-   Call detekt reflectively - [[ref]]([ref])
-   Copyright header rule for Kotlin files - [ref] - [[ref]]([ref])
-   SwallowedException false negative - [[ref]]([ref])
-   Invalid boolean config values are evaluated silently to false - [[ref]]([ref])
-   Detekt Gradle Plugin is much slower than the jar - [[ref]]([ref])
-   Cases files are super rigorous to work with - [[ref]]([ref])

See all issues at: [1.7.0](https://code.example.com/detekt/detekt/milestone/59)

#### 1.6.0

##### Migration

Rule set authors do not need to exclude their rule set from config validation anymore.
This will be done by default now.

If you need to include further config property checks, give the new `ConfigValidator` api a try.

##### Changelog

-   Check-in ConfigValidator documentation - [[ref]]([ref])
-   Remove obsolete PathFilter class - [[ref]]([ref])
-   Reference coroutines doc for homepage - [[ref]]([ref])
-   [Documentation Request] Coroutine Ruleset - [[ref]]([ref])
-   Extend AnnotationExcluder to catch fully qualified annotations - [[ref]]([ref])
-   UnnecessaryAbstractClass excludeAnnotatedClasses not working - [[ref]]([ref])
-   Replace LinkedList with ArrayDeque - [[ref]]([ref])
-   Fix detection of CRLF line endings - [[ref]]([ref])
-   Introduce new ConfigValidator extensions - [ref] - [[ref]]([ref])
-   Include options to better meet requirements for utility files - [[ref]]([ref])
-   Don't normalize file content twice - [[ref]]([ref])
-   Remove unused code in rules/Case.kt - [[ref]]([ref])
-   Add blog post about speeding up a detekt task - [[ref]]([ref])
-   Add tests for setting KtLint's config - [[ref]]([ref])
-   add details into internal validation - [[ref]]([ref])
-   Minor change in the HTML report: Remove extra space when you copy the file path - [[ref]]([ref])
-   detekt does not always inject the required EDITOR_CONFIG_USER_DATA_KEY for ktlint - [[ref]]([ref])
-   Remove duplicate tests for TooManyFunctions rule - [[ref]]([ref])
-   Add EmptyTryBlock rule - [[ref]]([ref])
-   Use requireNotNull for arguments checking - [[ref]]([ref])
-   Refactor and add tests to Ast- and ElementPrinter - [[ref]]([ref])
-   Add test case for disabled reports - [[ref]]([ref])
-   Refactor ReportPath:load() - [[ref]]([ref])
-   Add test case for FileProcessorLocator - [[ref]]([ref])
-   Add test cases for Kt(Tree)Compiler - [[ref]]([ref])
-   Add equality test cases for PathFiler - [[ref]]([ref])
-   Add local function test case for MethodOverloading rule - [[ref]]([ref])
-   Add anonymous object expression test case for MethodOverloading rule - [[ref]]([ref])
-   Validate Gradle Wrapper - [[ref]]([ref])
-   Use more consistent metrics in HtmlReport - [[ref]]([ref])
-   Fix ClassCastException in ExplicitCollectionElementAccessMethod - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethod crashes - [[ref]]([ref])
-   use same behaviour for valueOrNull as for valueOrDefault - [[ref]]([ref])
-   FailFastConfig.valueOrNull should return specified value for active and maxIssues - [[ref]]([ref])
-   Bugfix: MagicNumber with ignoreNamedArgument and a negative value - [[ref]]([ref])
-   More consistent reports - [[ref]]([ref])
-   Change MatchingDeclarationName to handle utility files - [[ref]]([ref])
-   False-positive MagicNumber issue reported when using negative numbers - [[ref]]([ref])

See all issues at: [1.6.0](https://code.example.com/detekt/detekt/milestone/57)

#### 1.5.1

-   Update intro page to deprecate input property - [[ref]]([ref])
-   Update codecov run settings to after_n_builds=4 - [[ref]]([ref])
-   Update GroovyDSL doc to deprecate input property - [[ref]]([ref])
-   Update KotlinDSL doc to deprecate input property - [[ref]]([ref])
-   Fix ExplicitCollectionElementAccessMethod crash - [[ref]]([ref])
-   ExplicitCollectionElementAccessMethod crashes - [[ref]]([ref])

See all issues at: [1.5.1](https://code.example.com/detekt/detekt/milestone/58)

#### 1.5.0

##### Notable Changes

-   detekt is now _silent_ by default. It only prints something if issues are found.
    Remove the following excludes if you want the old behavior back.

```yaml
console-reports:
    active: true
    exclude:
        - "ProjectStatisticsReport"
        - "ComplexityReport"
        - "NotificationReport"
```

-   detekt now fails the build if any issue is found. Change the `maxIssues` property to 10 for the old threshold.

```yaml
build:
    maxIssues: 0
```

-   The `HTML` report now prints the issue count per rule and rule set.
-   New rules: `ExplicitCollectionElementAccessMethod` and `ForbiddenMethod`

##### Changelog

-   add new mention to README.md - [[ref]]([ref])
-   Sort html report - [[ref]]([ref])
-   Number format in some report - [[ref]]([ref])
-   Show the finding count in the html report - [[ref]]([ref])
-   Keep the order of the issues in the html report - [[ref]]([ref])
-   Show issue count in the html report - [[ref]]([ref])
-   Fixing the Documentation not properly calling the superclass - [[ref]]([ref])
-   Do you have to call super in custom rules? - [[ref]]([ref])
-   Measure performance of various stages when using --debug - [[ref]]([ref])
-   Remove printing the whole config for --debug - [[ref]]([ref])
-   Introduce DefaultRuleSetProvider interface marking detekt-rules providers as default - [[ref]]([ref])
-   Simplify test dependency setup in build files - [[ref]]([ref])
-   Fix class loader memory leaks when loading services - [[ref]]([ref])
-   Always dispose Kotlin environment fixing memory leak in error cases - [[ref]]([ref])
-   Sanitize gradle build scripts and suppress unstable api usages - [[ref]]([ref])
-   Update website ruby dependencies fixing potential security vulnerability - [[ref]]([ref])
-   Fix regression not considering baseline file when calculating build failure threshold - [[ref]]([ref])
-   Turn detekt silent by default - [[ref]]([ref])
-   Remove redundant build failure message - [ref] - [[ref]]([ref])
-   Build failed with... is printed twice in the cli - [[ref]]([ref])
-   Update config:maxIssues value to 0 - [[ref]]([ref])
-   Don't flag inherited visibility in NestedClassesVisibility - [[ref]]([ref])
-   Simplify argument parsing logic, remove any exitProcess() calls from buildRunner - [[ref]]([ref])
-   Modify default behavior to not output unless errors are found. Adding a verbose flag which will have legacy behavior - [[ref]]([ref])
-   Test some edge cases in detekt-api - [[ref]]([ref])
-   Add a new line at the end of the txt report - [[ref]]([ref])
-   Implement ExplicitCollectionElementAccessMethod rule - [[ref]]([ref])
-   ForbiddenMethod Rule - [[ref]]([ref])
-   NestedClassesVisibility(False negative): Nested class doesn't inherit visibility from parent - [[ref]]([ref])

See all issues at: [1.5.0](https://code.example.com/detekt/detekt/milestone/56)

#### 1.4.0

##### Notable Changes

New rule set `coroutines` with two specialized rules was added.  
As always new rules must be activated by the user until they get stable.

```yaml
coroutines:
    active: true
    GlobalCoroutineUsage:
        active: false
    RedundantSuspendModifier:
        active: false
```

Wrapped `KtLint` was updated to `0.36.0` introducing two rules

-   EnumEntryNameCase
-   NoEmptyFirstLineInMethodBlock

##### Migration

The properties `ignoreOverriddenFunction` and `ignoreOverriddenFunctions` of some rules got deprecated and unified to a new property `ignoreOverridden`.

##### Changelog

-   Refactor BuildFailure code - [[ref]]([ref])
-   Fix nested methods bug in MethodOverloading rule - [[ref]]([ref])
-   ThrowingExceptionInMain rule should consider main() function with no parameters - [[ref]]([ref])
-   MethodOverloading bug with nested overloaded methods - [[ref]]([ref])
-   Reduce complexity in FindingsReport - [[ref]]([ref])
-   Add RedundantSuspendModifier rule - [[ref]]([ref])
-   New ktlint rules - [[ref]]([ref])
-   Inline MethodOverloading case file - [[ref]]([ref])
-   ThrowingExceptionInMain: fix [ref] and add tests - [[ref]]([ref])
-   Add disposing Kotlin environment. - [[ref]]([ref])
-   OOM on multiple invocations - [[ref]]([ref])
-   Improve doc for UnusedPrivateMember - [[ref]]([ref])
-   Don't resolve dependencies during project configuration - [[ref]]([ref])
-   Revert "Introduce Pull Request Labeler" - [[ref]]([ref])
-   Fix [ref] equals() func detection - [[ref]]([ref])
-   Fix git commit-hook label and code snippet doc - [[ref]]([ref])
-   WrongEqualsTypeParameter does not ignore multi-parameter equals methods - [[ref]]([ref])
-   Introduce Pull Request Labeler - [[ref]]([ref])
-   Gradle plugin: Build upon default detekt config - [[ref]]([ref])
-   Apply ktlint formatting plugin to Gradle plugin - [[ref]]([ref])
-   Bump dependencies - [[ref]]([ref])
-   Run shadowJar & installShadowDist task with everything else - [[ref]]([ref])
-   Travis: Use consistent Java vendor - [[ref]]([ref])
-   "Property is misspelled or does not exist" error for new rules in default rulesets - [[ref]]([ref])
-   MethodOverloading false positive if every entry of an enum implement a method. - [[ref]]([ref])
-   Add Git detekt pre-commit hook doc - [[ref]]([ref])
-   Remove exclude workaround for new build property - [[ref]]([ref])
-   Add GlobalCoroutineUsage rule + coroutines ruleset - [[ref]]([ref])
-   Add rule [RedundantSuspend] to detect redundant suspend modifiers - [[ref]]([ref])
-   Deprecate ignoreOverriddenFunction/s in favor of ignoreOverridden - [[ref]]([ref])

See all issues at: [1.4.0](https://code.example.com/detekt/detekt/milestone/55)

#### 1.3.1

-   Remove old unused documentation - [[ref]]([ref])
-   Show code snippet erros in html reports - [[ref]]([ref])
-   Use compileAndLint in UnusedPrivateClassSpec - [[ref]]([ref])
-   Fix false positive in UnusedPrivateClass - [[ref]]([ref])
-   Update readme promoting new properties of the gradle plugin - [[ref]]([ref])
-   Rename default const containing _ACCEPTED_ - [[ref]]([ref])
-   Mistake From LongParameterList.kt - [[ref]]([ref])
-   Exclude yet unknown new build property - [[ref]]([ref])
-   Add comment regarding type resolution to README - [[ref]]([ref])
-   Type resolution doc - [[ref]]([ref])
-   Correct indentation for Groovy DSL doc - [[ref]]([ref])
-   Use shorthand syntax for assertThat() - [[ref]]([ref])
-   Refactor MagicNumber to use commaSeparatedPatterns - [[ref]]([ref])
-   Attach FILE_PATH_USER_DATA_KEY user data on FormattingRules ([ref]) - [[ref]]([ref])
-   Handle invalid config exit code in gradle plugin - [[ref]]([ref])
-   Add tests showing how to exclude custom config properties in plugins - [[ref]]([ref])
-   Fix suppression of KtLint rules on file level - [ref] - [[ref]]([ref])
-   Mention needed kotlinx.html library from jcenter - [ref] - [[ref]]([ref])
-   UnusedPrivateClass has false positive behavior for deserialized items - [[ref]]([ref])
-   Use JDK 11 (LTS) + 13 for AppVeyor builds - [[ref]]([ref])
-   Document how to create a common baseline file for multi module gradle projects - [[ref]]([ref])
-   DetektAll with baseline fails with error - [[ref]]([ref])
-   ForbiddenMethod Rule - [[ref]]([ref])
-   Do not report auto-corrected formatting issues - [[ref]]([ref])

See all issues at: [1.3.1](https://code.example.com/detekt/detekt/milestone/54)

#### 1.3.0

##### Notable changes

-   Minimal Gradle version increased to 5.0
-   New rules:
    -   `UnnecessaryAnnotationUseSiteTargetRule`
    -   `MapGetWithNotNullAssertionOperator`

##### Changelog

-   Add printers to the command line runner - [[ref]]([ref])
-   Fix documentation of UseArrayLiteralsInAnnotations - [[ref]]([ref])
-   Inline resolving severity label for XML reports - [[ref]]([ref])
-   Extract common jvm target value, add jvmTarget into documentation. Cl… - [[ref]]([ref])
-   Fix Detekt Gradle task cache restoration issue ([ref]) - [[ref]]([ref])
-   Fix exception when running ArrayPrimitive on star-projected arrays - [[ref]]([ref])
-   Gradle cache restoration issue - [[ref]]([ref])
-   Add MacOS JDK13 build job to TravisCI - [[ref]]([ref])
-   Running `ArrayPrimitive` rule on `Array` causes detekt to throw exception - [[ref]]([ref])
-   Update Spek to v2.0.9 - [[ref]]([ref])
-   Create Rule: MapGetWithNotNullAssertionOperator - [[ref]]([ref])
-   EqualsAlwaysReturnsTrueOrFalse fails hard on `override fun equals(other:Any) = ...` - [[ref]]([ref])
-   Prepare 1.3.0 release - [[ref]]([ref])
-   UnsafeCast: update documentation to match new behavior - [[ref]]([ref])
-   Add jvmTarget change into documentation - [[ref]]([ref])
-   Create UnnecessaryAnnotationUseSiteTargetRule - [[ref]]([ref])
-   Gradle 6 - [[ref]]([ref])
-   Gradle 6 planning - [[ref]]([ref])

See all issues at: [1.3.0](https://code.example.com/detekt/detekt/milestone/51)

#### 1.2.2

##### Notable Changes

-   1.2.1 introduced breaking changes for users of Gradle < 5. This was reverted.
-   1.3.0 will drop support for Gradle < 5.
-   Fixed a regression in the html report.

##### Changelog

-   regression updating 1.2.0 to 1.2.1, unknown property 'filters' for object of type DetektExtension - [[ref]]([ref])
-   StringIndexOutOfBoundsException when generating HTML report - [[ref]]([ref])
-   Restore KotlinExtension - [[ref]]([ref])
-   1.2.1 breaks the build with: unresolved reference: detekt - [[ref]]([ref])
-   Updated to correct classpath documentation for Android projects. - [[ref]]([ref])
-   Update to Kotlin v1.3.61 - [[ref]]([ref])
-   Document how to exclude detekt from the check task - [ref] - [[ref]]([ref])
-   Use JDK 11 (LTS) + 13 for Travis builds - [[ref]]([ref])
-   Don't compile test snippets (bindingContext) - [[ref]]([ref])
-   StringIndexOutOfBoundsException: String index out of range: 8 when generating HTML report after update to 1.2.0 - [[ref]]([ref])

See all issues at: [1.2.2](https://code.example.com/detekt/detekt/milestone/53)

#### 1.2.1

##### Notable changes

-   Supports Kotlin 1.3.60
-   Fixed a regression in configuration validation logic when using `build>weights>[RuleSet|Rule]` properties.
-   Some rules got improvements (see changelog)

##### Changelog

-   Exception analyzing file - [[ref]]([ref])
-   Simplify ConstructorParameterNaming:ignoreOverridden check - [[ref]]([ref])
-   Test common config sections pass through config validation - [[ref]]([ref])
-   Kotlin 1.3.60 with fix for "Unable to load JNA library" warning - [[ref]]([ref])
-   Unexpected nested config for 'build>weights'. - [[ref]]([ref])
-   Remove redundant Javadoc - [[ref]]([ref])
-   Lazy init KotlinScriptEnginePool - [[ref]]([ref])
-   Add tests for MagicNumber:ignoreLocalVariableDeclaration - [[ref]]([ref])
-   Fix NPE for EqualsAlwaysReturnsTrueOrFalse - [[ref]]([ref])
-   Add MagicNumber:ignoreLocalVariableDeclaration config - [[ref]]([ref])
-   Fix MagicNumber:ignoreConstantDeclaration doc - [[ref]]([ref])
-   Return non-nullable string in DebtSumming class - [[ref]]([ref])
-   Refactor TrailingWhitespace test - [[ref]]([ref])
-   Use inline code snippets instead of case files - [[ref]]([ref])
-   UnusedImports: False positive if referenced in @throws/@exception/@sample - [[ref]]([ref])
-   Don't compile test snippets - [[ref]]([ref])
-   MemberNameEqualsClassName should ignore overridden property names too - [[ref]]([ref])
-   EqualsAlwaysReturnsTrueOrFalse crashes on certain input - [[ref]]([ref])
-   UnusedImports: False positive if referenced only in @throws/@exception clause - [[ref]]([ref])
-   Add config flag ignoreOverridden to ConstructorParameterNaming - [[ref]]([ref])
-   compileAndLint is 2.5 times slower than lint - [[ref]]([ref])
-   Improve naming tests - [[ref]]([ref])

See all issues at: [1.2.1](https://code.example.com/detekt/detekt/milestone/52)

#### 1.2.0

##### Notable changes

-   The HTML report now includes the complexity metrics and previews of the code locations.
-   Suppression by rule set id is now supported `@Suppress("detekt.[RuleSetId].[RuleId]")`
-   `parallel=true` and `--parallel` now effect both the compilation and analysis phase.
-   Users of Gradle's `--parallel` flag are encouraged to turn off the parallelism of detekt. Or turn it on otherwise.
-   detekt internally does not use the `ForkJoinPool.commonPool()` anymore. When embedding detekt feel free to pass your own `ExecutionService` to the `ProcessingSettings`.

##### Migration

-   Some reported positions of rules have changed, see issues starting with "Improve text location: ".
    This may lead to some unexpected changes in the baseline file.
-   The rule `ComplexMethod` got refactored and counts the cyclomatic complexity according to https://www.ndepend.com/docs/code-metrics#CC.
    This change lead to increasing the threshold to 15 (was ten).

##### Changelog

-   Update to Kotlin v1.3.60 - [[ref]]([ref])
-   UnusedPrivateClass: Fix false positive with private annotations - [[ref]]([ref])
-   Refactor ComplexMethod - [[ref]]([ref])
-   Fix NestedBlockDepth false negative - [[ref]]([ref])
-   NestedBlockDepth false negative - [[ref]]([ref])
-   Deprecate Location.locationString - [[ref]]([ref])
-   Add license badge to README - [[ref]]([ref])
-   Deploy SNAPSHOTs automatically - [[ref]]([ref])
-   Fix TrailingWhitespace reported position - [[ref]]([ref])
-   Activate more rules by default - [ref] - [[ref]]([ref])
-   Report InvalidRange for empty until range - [[ref]]([ref])
-   Deprecate properties on Entity - Closes [ref] - [[ref]]([ref])
-   Add complexity report to html output - [[ref]]([ref])
-   Use constants for config keys in tests - [[ref]]([ref])
-   Mention location adjustment in rules for 1.2.0 - [[ref]]([ref])
-   Improve text location: TooManyFunctions - [[ref]]([ref])
-   Improve text location: OptionalAbstractKeyword - [[ref]]([ref])
-   Improve text location: NestedBlockDepth - [[ref]]([ref])
-   Improve text location: MatchingDeclarationName - [[ref]]([ref])
-   Improve text location: LongMethod - [[ref]]([ref])
-   Improve text location: LargeClass - [[ref]]([ref])
-   Improve text location: ComplexMethod - [[ref]]([ref])
-   Improve text location: EmptyClassBlock - [[ref]]([ref])
-   Replace spek test hasSize(0) with isEmpty() - [[ref]]([ref])
-   Remove MacOS JDK11 CI run as discussed in [ref] - [[ref]]([ref])
-   Introduces mocking library 'mockk' - [[ref]]([ref])
-   Improve text location: InvalidPackageDeclaration - [[ref]]([ref])
-   Improve text location: MandatoryBracesIfStatements - [[ref]]([ref])
-   Improve text location: ClassNaming - [[ref]]([ref])
-   potential-bugs InvalidRange does not work in all cases - [[ref]]([ref])
-   Don't checkBuildFailureThreshold if we are creating the baseline - [[ref]]([ref])
-   gradle detektBaseline task fails - [[ref]]([ref])
-   Fix [ref] - [[ref]]([ref])
-   Update dependencies - [[ref]]([ref])
-   Dokka fix - [[ref]]([ref])
-   Simplify and refactor RuleProviderTest - [[ref]]([ref])
-   Simplify MultiRuleCollector test cases - [[ref]]([ref])
-   Dont check WrongEqualsTypeParameter if the function is topLevel - [[ref]]([ref])
-   Fix false positive at EmptyIfBlock - [[ref]]([ref])
-   Support guard clause exclusion for ThrowsCount rule - [[ref]]([ref])
-   Add ImplicitDefaultLocale rule - [[ref]]([ref])
-   Use double backtick for the in-line code - [[ref]]([ref])
-   EqualsAlwaysReturnsTrueOrFalse: The original exception message was: java.util.NoSuchElementException: Array is empty. - [[ref]]([ref])
-   Ignore sealed classes for utility class having public constructor rule - [[ref]]([ref])
-   Better handling for the Suppresion of errors - [[ref]]([ref])
-   Fix description of NoLineBreakBeforeAssignment - [[ref]]([ref])
-   Copy paste error in message in NoLineBreakBeforeAssignment.kt - [[ref]]([ref])
-   UtilityClassWithPublicConstructor should not be reported for sealed classes - [[ref]]([ref])
-   Validate yaml configurations by comparing their structure - [ref] - [[ref]]([ref])
-   Allow the user to collapse the rules in the html report - [[ref]]([ref])
-   Allow detekt findings to be suppessed with rule set id - Closes [ref] - [[ref]]([ref])
-   Upgrade Spek to v2.0.8 - [[ref]]([ref])
-   Reimplement parallelism internal logic - [[ref]]([ref])
-   Findings assertions - [[ref]]([ref])
-   Fix EnumNaming textLocation - [[ref]]([ref])
-   Add snippet code in html report - [[ref]]([ref])
-   Change reported element in 2 documentation rules - [[ref]]([ref])
-   Enable more rules in failfast - [[ref]]([ref])
-   Add UndocumentedPublicProperty rule - closes [ref] - [[ref]]([ref])
-   Calculate MCC (McCabe Complexity) accordingly - [[ref]]([ref])
-   UseDataClass conflicts with DataClassShouldBeImmutable - [[ref]]([ref])
-   Redesign "parallel" flag/property - [[ref]]([ref])
-   SNAPSHOT process feedback - [[ref]]([ref])
-   Initial MCC change - [[ref]]([ref])
-   @Suppress("Detekt.ruleset") feature - [[ref]]([ref])
-   Validate Configuration file before using it - [[ref]]([ref])

See all issues at: [1.2.0](https://code.example.com/detekt/detekt/milestone/49)

#### 1.1.1

##### Changelog

-   Improved test case for resolved [ref] (TrailingWhitespace and multiline string) - [[ref]]([ref])
-   Set defaults for boolean property when writing custom detekt tasks - [[ref]]([ref])
-   Generate PluginVersion.kt with newline at end - [[ref]]([ref])
-   Remove unnecessary logs from RuleProviderTest - [[ref]]([ref])
-   Use inline code snippets instead of case files - [[ref]]([ref])
-   Use config parameter for UseIfInsteadOfWhen rule - [[ref]]([ref])
-   Use inline code snippets instead of case files - [[ref]]([ref])
-   Don't flag trailing whitespaces in multiline strings - [[ref]]([ref])

See all issues at: [1.1.1](https://code.example.com/detekt/detekt/milestone/50)

#### 1.1.0

##### Changelog

-   Clarify threshold pararameter meaning in docs - [[ref]]([ref])
-   Introduce ignoreLabeled config for ReturnFromFinally - [[ref]]([ref])
-   Ignore FunctionOnlyReturningConstant for allowed annotations - [[ref]]([ref])
-   Allow regex configuration support for Forbidden Import rule - [[ref]]([ref])
-   Refactor and simplify RuleCollectorSpec - [[ref]]([ref])
-   Use inline code snippets instead of case files - [[ref]]([ref])
-   Improve UnusedPrivateMember when it's related with parameters - [[ref]]([ref])
-   Fix SpacingBetweenPackageAndImports issue for scripts without packages - [[ref]]([ref])
-   Remove ConditionalPathVisitor - [[ref]]([ref])
-   Extend UseDataClass with the allowVars configuration property - [[ref]]([ref])
-   HasPlatformType rule - [[ref]]([ref])
-   Bogus SpacingBetweenPackageAndImports violation for KTS without package - [[ref]]([ref])
-   Gradle deprecations - [[ref]]([ref])
-   UnnecessaryParentheses should be ignored for bit operations - [[ref]]([ref])
-   Prepare 1.1.0 release - [[ref]]([ref])
-   Deprecate debug in IDEA tasks - [[ref]]([ref])
-   Refactoring: use more readable functions - [[ref]]([ref])
-   Don't fail on master when test coverage decreases - [[ref]]([ref])
-   Detect deprecations - [[ref]]([ref])
-   Fix typos - [[ref]]([ref])
-   Report PreferToOverPairSyntax only for kotlin.Pair - [[ref]]([ref])
-   Fix TimeoutCancellationException - downgrade Spek - [[ref]]([ref])
-   Update dependencies - [[ref]]([ref])
-   Add RedundantExplicitType rule - [[ref]]([ref])
-   Remove unused KtAnnotated util functions - [[ref]]([ref])
-   Simplify detekt rules - [[ref]]([ref])
-   Fix shared variable in detekt-extension rules - [[ref]]([ref])
-   Make samples more idiomatic - [[ref]]([ref])
-   Update detekt extensions doc - [[ref]]([ref])
-   Clarify `WildcardImport` rule configuration - [[ref]]([ref])
-   Add configuration to allow patterns for forbidden comment - [[ref]]([ref])
-   Only report UnsafeCallOnNullableType on actual nullable types - [[ref]]([ref])
-   Minimise usage of Kotlin reflection - [[ref]]([ref])
-   Refactor KotlinCoreEnvironment test setup - [[ref]]([ref])
-   Trust Kotlin compiler to identify unsafe casts - [[ref]]([ref])
-   Replace tabs with spaces in rule KDoc - [[ref]]([ref])
-   Make all Gradle tasks cacheable - [[ref]]([ref])
-   Indentation for compliant and non-compliant code examples is missing - [[ref]]([ref])
-   Don't build twice when PR created from branch - [[ref]]([ref])
-   Print rendered report if it's null or blank - [[ref]]([ref])
-   Silence report if containing no findings - [[ref]]([ref])
-   Group console violation reports by file - [[ref]]([ref])
-   Update Kotlin to v1.3.50 - [[ref]]([ref])
-   Gradle 5.6 - [[ref]]([ref])
-   Implement rule to suggest array literal instead of arrayOf-expression in annotations - [[ref]]([ref])
-   Make UnsafeCast less aggressive - [[ref]]([ref])
-   Consider publishing artifacts to mavenCentral instead of jCenter - [[ref]]([ref])
-   false positive unnecessary parentheses in conjunction with lambdas - [[ref]]([ref])
-   False positives on UnsafeCast on AppVeyor (Windows?) only - [[ref]]([ref])
-   PreferToOverPairSyntax false positive - [[ref]]([ref])
-   Rule ForbiddenComment - regexp support - [[ref]]([ref])
-   UnsafeCallOnNullableType should not be reported for platform types - [[ref]]([ref])
-   Exclusion patterns in detekt-config - [[ref]]([ref])
-   Rule: OptionalTypeDeclaration - [[ref]]([ref])
-   Check if it is feasible to integrate ktlint as a rule set - [[ref]]([ref])

See all issues at: [1.1.0](https://code.example.com/detekt/detekt/milestone/19)

#### 1.0.1

##### Notable changes

-   detekt runs can be completely silent on absence of findings](/blog/2019/08/14/custom-console-reports)
-   All detekt's dependencies are now on MavenCentral. Bogus "_could not find JCommander dependency_" should be gone.

##### Changelog

-   Migrate SafeCast test cases to JSR223 - [[ref]]([ref])
-   Remove unused case entries - [[ref]]([ref])
-   Migrate ComplexInterface test cases to JSR223 - [[ref]]([ref])
-   Remove pluginrepository from maventask.md - [[ref]]([ref])
-   Update maven-task --excludes arg - [[ref]]([ref])
-   Improve grammar on 1.0 release post - [[ref]]([ref])
-   Write guide on how to make detekt silent - [[ref]]([ref])
-   Use notifications instead of println - [[ref]]([ref])
-   JCommander 1.78 - [[ref]]([ref])
-   Fix typo in spelling of --auto-correct flag - [[ref]]([ref])
-   Update dependency versions - [[ref]]([ref])
-   Tidy the build files - [[ref]]([ref])
-   Downgrade to jcommander v1.72 - [[ref]]([ref])
-   Update docs to mention test-pattern deprecation - [[ref]]([ref])
-   Quiet mode or ability to disable all output in Gradle - [[ref]]([ref])

See all issues at: [1.0.1](https://code.example.com/detekt/detekt/milestone/47)

#### 1.0.0

##### Migration

-   Gradle Plugin: removed report consolidation. It was flawed and some users were stuck with RC14. It will be replaced in a further version.
-   Gradle Plugin: `autoCorrect` property is now allowed on the detekt extension. No need to create a new task anymore.
-   Formatting: updated to KtLint 0.34.2 which removed the two rules `NoItParamInMultilineLambda` and `SpacingAroundUnaryOperators`.

##### Changelog

-   Gradle plugin: Set default path for "config" parameter - [[ref]]([ref])
-   Don't use provider value that may not have been set - [[ref]]([ref])
-   Remove raw URLs from README - [[ref]]([ref])
-   Add missing autoCorrect declarations - [[ref]]([ref])
-   Docs: Missing autoCorrect option for various rules - [[ref]]([ref])
-   Update to KtLint 0.34.2 - [[ref]]([ref])
-   Add auto correct flag to detekt extension - [[ref]]([ref])
-   Gradle plugin: Fix visibility of internal properties - [[ref]]([ref])
-   Check classes and functions documented for api module - [[ref]]([ref])
-   Provide default value for ignoreFailures - [[ref]]([ref])
-   Update detekt-api documentation - [[ref]]([ref])
-   Document meanings of rule severity levels - [[ref]]([ref])
-   Remove unused code - [[ref]]([ref])
-   Fix UseDataClass false positive (delegation) - [[ref]]([ref])
-   Add ignore pattern to SwallowedException - [[ref]]([ref])
-   Prevent adding author tags in code - [[ref]]([ref])
-   Remove xml report consolidation. - [[ref]]([ref])
-   Update Complex Method doc - closes [ref] - [[ref]]([ref])
-   Implement dry-run option for detekt gradle tasks. - [[ref]]([ref])
-   Fix missing report file issue. - [[ref]]([ref])
-   Not running formatting autocorrect - [[ref]]([ref])
-   Check if file exists before considering it for report merges - [[ref]]([ref])
-   Preset ignoreFailures property with false as it is also used by Gradle - [[ref]]([ref])
-   Rearrange badges, add codefactor - [[ref]]([ref])
-   Update Kotlin to 1.3.41 - [[ref]]([ref])
-   Update EmptyClassBlock to skip classes with comments in the body - [[ref]]([ref])
-   EmptyClassBlock should consider comment as "body" (via option?) - [[ref]]([ref])
-   Remove obsolete NoWildcardImports autoCorrect param - [[ref]]([ref])
-   Kotlin language version handling - [[ref]]([ref])
-   Fix cli execution doc - [[ref]]([ref])
-   Add naming test for ForbiddenVoid rule - [[ref]]([ref])
-   ForbiddenVoid: New option 'ignoreUsageInGenerics' - [[ref]]([ref])
-   Default Gradle config path should be config/detekt/config.yml - [[ref]]([ref])

See all issues at: [1.0.0](https://code.example.com/detekt/detekt/milestone/46)
