---
id: changelog-rc
title: Changelog and Migration Guide - Pre 1.0.0
keywords: [changelog, release-notes, migration]
---

# Changelog and Migration Guide - Pre 1.0.0

#### RC16

##### Migration

- Notice that we removed the deprecated `warningThreshold` and `failThreshold`. Use `maxIssues` from now on instead.
- We updated KtLint integration to 0.33.0 which introduces four new rules. Make sure to enable them.

##### Changelog

- Use Codecov's recommended JaCoCo config - [[ref]]([ref])
- Write a post about how to use snapshot releases - [[ref]]([ref])
- Document how to include/exclude source files in the gradle plugin - [[ref]]([ref])
- Publish snapshots to jfrogs oss artifactory - [[ref]]([ref])
- Extract building runner - [[ref]]([ref])
- Move to JSR compilation for rule Specs - [[ref]]([ref])
- Remove deprecated threshold settings doc - [[ref]]([ref])
- Publish snapshots to jfrogs oss artifactory - [[ref]]([ref])
- Remove deprecated build failure threshold settings - [ref] - [[ref]]([ref])
- Print to console the count of weighted issues if above 0 - [[ref]]([ref])
- Extract building a runner from main method - [[ref]]([ref])
- Run all detekt tasks with project dependencies - [[ref]]([ref])
- Update doc for UnusedImports rule - [[ref]]([ref])
- Update Kotlin to 1.3.40 - [[ref]]([ref])
- Unable to use "exclude" in 1.0.0-RC15 with groovy dsl - [[ref]]([ref])
- Introduce lock-bot - [[ref]]([ref])
- Fix broken hasLocationStrings and similar broken assert - [[ref]]([ref])
- Rule improvement: False positive UnusedImport for componentN - [[ref]]([ref])
- Update doc (report extension section) - [[ref]]([ref])
- Disable colors on Windows OS - [[ref]]([ref])
- Add two more examples and one integrating site - [[ref]]([ref])
- Filter fake elements when processing ast nodes - Closes [ref] - [[ref]]([ref])
- Set ignoreFailures on all sourceset tasks - [[ref]]([ref])
- Gradle plugin: Pass arguments to detekt in a file - [[ref]]([ref])
- Gradle: Upgrade the ktlint version to 0.33.0 - [[ref]]([ref])
- Fixed bug reporting false positives with EmptyFunctionBlock - [[ref]]([ref])
- Fix reporting logic for UseRequire and UseCheckOrErrorSpec - [[ref]]([ref])
- Bogus NoTrailingSpaces findings in some files - [[ref]]([ref])
- Implement LibraryCodeMustSpecifyReturnType rule - [[ref]]([ref])
- Add RedundantElseInWhen rule - [[ref]]([ref])
- Wrap four new KtLint rules - [[ref]]([ref])

See all issues at: [RC16](https://code.example.com/detekt/detekt/milestone/45)

#### RC15 

##### Migration

- **Cli**: `filters` concept got deprecated and removed. Please use the new `excludes` and `includes` options.
  `excludes` works exactly like `filters` did except it takes now a comma separated list of [*globing patterns*](https://en.wikipedia.org/wiki/Glob_%28programming%29) instead of a *regular expressions*.
  For example `--filters .*/resources/.*` becomes `--excludes **/resources/**`. `includes` also accepts *globing patterns*.
  *Globing patterns* allow us to reuse some common logic of the `java.nio.file` package which for example handle Windows specific paths for us.
  This change also allows to be more fine granular with analyzing files: `--excludes **/generated/** --includes **/generated/this-needs-to-be-checked`.
  The following [how-to guide](/blog/2019/06/08/migrating-the-test-pattern) describes the migration process from the **test-pattern** functionality.
- **Gradle Plugin**: Including or excluding paths and files from detekt scanning is now done by setting `include` & `exclude` on the
  detekt task which aligns with how other static analysis tools handle filters. Any use of `filters` will be ignored. See custom [task examples for Groovy and Kotlin](/docs/gettingstarted/gradle#defining-custom-detekt-task).
  For details of syntax see https://docs.gradle.org/current/javadoc/org/gradle/api/tasks/util/PatternFilterable.html
- **Gradle Plugin**: Adds support for TXT report.
- **Cli/Gradle Plugin**: `autoCorrect` inside the yaml config was removed. Please use the `--auto-correct` cli flag or `autoCorrect` detekt extension property in the Gradle plugin.

##### Changelog

- Adding test for UselessCallOnNotNull and platform types - [[ref]]([ref]) 
- Fix MaxLineLength and suppressing issues with multiline strings - [[ref]]([ref]) 
- Update website for all breaking changes in RC15 - [[ref]]([ref]) 
- Fix TooManyFunctions report logic - [[ref]]([ref]) 
- Rework UnderscoresInNumericLiterals Rule - [[ref]]([ref]) 
- JaCoCo 0.8.4 - [[ref]]([ref]) 
- Add support for JSR test infrastructure for type resolved rules - [[ref]]([ref]) 
- Unify use of kotlin environment and make AST modification work again - [[ref]]([ref]) 
- Do not use relativePath as it is not set anymore and will crash the detekt run - [[ref]]([ref]) 
- Move autocorrect to cli - [[ref]]([ref]) 
- Replace test pattern concept with rule excludes - [[ref]]([ref]) 
- Refactor api tests to use test-api - [[ref]]([ref]) 
- Allow to configure exclusion and inclusion patterns for rule sets - [[ref]]([ref]) 
- Revert cross module coverage - [[ref]]([ref]) 
- Migrate to lazy searching of child nodes - [[ref]]([ref]) 
- Do not report when using shortcut 'return' on nullable types - [[ref]]([ref]) 
- Consider default functions inside interface for used private functions - [[ref]]([ref]) 
- Lazily add `detekt` task as a dependency of the `check` task - [[ref]]([ref]) 
- Detekt Gradle task is not executed upon check - [[ref]]([ref]) 
- Remove git commit message check - [[ref]]([ref]) 
- Remove additional space in EmptyClassBlock report msg - [[ref]]([ref]) 
- Whitelist provideDelegate operator in UnusedImports rule - [[ref]]([ref]) 
- Reports no duplicated findings in empty ruleset - [[ref]]([ref]) 
- Add support for JSR test infrastructure in style ruleset - [[ref]]([ref]) 
- Update to kotlin version 1.3.31 - [[ref]]([ref]) 
- Publish detekt-api docs to the detekt documentation site - [[ref]]([ref]) 
- False Positive on UnusedPrivateMember with interface's default method - [[ref]]([ref]) 
- Update dependencies - [[ref]]([ref]) 
- Improve handling of classpaths in Gradle plugin - [[ref]]([ref]) 
- False positive from UnusedImports on org.gradle.kotlin.dsl.provideDelegate - [[ref]]([ref]) 
- Provide meaningful config error message by tracking sub configurations - [[ref]]([ref]) 
- Replace cli filters parameter with incudes and excludes - [[ref]]([ref]) 
- Duplicated findings are being added to `Detektion.findings` - [[ref]]([ref]) 
- Don't trigger SpreadOperator rule when array copy not required - [[ref]]([ref]) 
- Add MissingWhenCase rule - [[ref]]([ref]) 
- Custom reports in gradle plugin - [[ref]]([ref]) 
- Gradle plugin: create task per source set (JVM) - [[ref]]([ref]) 
- Added auto correct information to finding - [[ref]]([ref]) 
- Add DataClassShouldBeImmutable rule - [[ref]]([ref]) 
- Using custom output inside Gradle plugin - [[ref]]([ref]) 
- Colorizes CLI output. - [[ref]]([ref]) 
- Using the Gradle Plugin analyzes files sequentially - [[ref]]([ref]) 
- Bump Spek version - [[ref]]([ref]) 
- Ignore void types in overridden function signatures. - [[ref]]([ref]) 
- Test case and fix for issue [ref] - [[ref]]([ref]) 
- ForbiddenImport matches on substring, not full class - [[ref]]([ref]) 
- Silence dokka - [[ref]]([ref]) 
- AssertJ housekeeping - [[ref]]([ref]) 
- Add rules to suggest usage of check(), require() and error(). - [[ref]]([ref]) 
- Allow configuration to ignore magic number in ranges. - [[ref]]([ref]) 
- Add support for JSR test infrastructure in naming ruleset - [[ref]]([ref]) 
- Add support for JSR test infrastructure in empty ruleset - [[ref]]([ref]) 
- Add support for JSR test infrastructure in complexity ruleset - [[ref]]([ref]) 
- Add support for JSR test infrastructure in bugs ruleset - [[ref]]([ref]) 
- Add detekt mention to readme - [[ref]]([ref]) 
- Add formatting issue to baseline - [[ref]]([ref]) 
- Update doc for fail-fast argument - [[ref]]([ref]) 
- Travis: Skip default install step - [[ref]]([ref]) 
- Fix the check for private top-level property naming - [[ref]]([ref]) 
- Allow to ignore local properties in magic number - Closes [ref] - [[ref]]([ref]) 
- Test on OpenJDK 12 - [[ref]]([ref]) 
- Update Gradle & dependencies - [[ref]]([ref]) 
- Simplify Java interop - [[ref]]([ref]) 
- Improve RC13 migration instructions in changelog - [[ref]]([ref]) 
- Enable local build cache for CI - [[ref]]([ref]) 
- ktlint 0.31.0 - [[ref]]([ref]) 
- Add code formatting instructions to CONTRIBUTING.md - [[ref]]([ref]) 
- Remove non popular watcher module - [[ref]]([ref]) 
- Add ignoreVariables to MagicNumber - [[ref]]([ref]) 
- Ignore local properties - [[ref]]([ref]) 
- Enable Kotlin's progressive compilation mode - [[ref]]([ref]) 
- Type and symbol resolving - [[ref]]([ref]) 
- Remove the timestamp from the baseline doc [ref] - [[ref]]([ref]) 
- Add newline at end of baseline files - [[ref]]([ref]) 
- Add a final newline in the baseline files - [[ref]]([ref]) 
- Configure build-scan plugin - [[ref]]([ref]) 
- [docs] Introduce guides in the news section - [[ref]]([ref]) 
- Repackage formatting to make it able to use the jar as --plugins jar for cli runs - [[ref]]([ref]) 
- Single statement in nullable apply calls - [[ref]]([ref]) 
- Update dependencies - [[ref]]([ref]) 
- Fix compliant/noncompliant code example in OptionalWhenBraces - [[ref]]([ref]) 
- Ensure IntelliJ is configured to use official Kotlin style - [[ref]]([ref]) 
- Fix deprecation warnings - [[ref]]([ref]) 
- Exit process with specific code when detekt finds code issues - [[ref]]([ref]) 
- Show friendlier error when wrong type used for a config parameter - [[ref]]([ref]) 
- Show message only when failFast in config is not null - [[ref]]([ref]) 
- Convert tasks to SourceTasks - [[ref]]([ref]) 
- Load dependencies over HTTPS - [[ref]]([ref]) 
- Exception thrown when running detekt with -p [detekt-format jar] - [[ref]]([ref]) 
- Ignore enums in ProtectedMemberInFinalClass rule - [ref] - [[ref]]([ref]) 
- Add "issues found" exit code - [[ref]]([ref]) 
- Project dependency to override detekt-cli in composite build does not run assemble automatically - [[ref]]([ref]) 
- Gradle plugin: create task per source set - [[ref]]([ref]) 

See all issues at: [RC15](https://code.example.com/detekt/detekt/milestone/44)

#### RC14

##### Changelog

- TooManyFunctions: Use existing functions to be more readable - [[ref]]([ref])
- Disable rules that ktlint disables by default - [[ref]]([ref])
- Add ignoreOverridden option for TooManyFunctions rule - [ref] - [[ref]]([ref])
- Do only consider calls and member accesses in UnnecessaryApply rule - [[ref]]([ref])
- Remove project cache dir workaround from tests - [[ref]]([ref])
- Add comment about baseline setup on readme - [[ref]]([ref])
- Test Gradle plugin on multiple Gradle versions - [[ref]]([ref])
- Update Default acceptableDecimalLength for UnderscoresInNumericLiterals - [[ref]]([ref])
- RC13 doesn't work on gradlew 4.9 - [[ref]]([ref])
- False Positive UnusedPrivateClass - [[ref]]([ref])
- False Positive UnnecessaryApply - [[ref]]([ref])
- Spek 2 - [[ref]]([ref])

See all issues at: [Upcoming](https://code.example.com/detekt/detekt/milestone/43)

#### RC13

##### Migration

- 'failFast' inside the yaml config was deprecated. Please use the `--fail-fast` cli flag or `failFast` detekt extension property in the Gradle plugin.
- The `--buildUponDefaultConfig` CLI flag or `buildUponDefaultConfig` detekt Gradle extension property allow to run detekt with the default config without duplicating it in your project. All users who use the default config and override some properties in a second config file are encouraged to migrate.
- `LongMethod` and `LargeClass` rules got refactored and now count source lines of code and not statements anymore. You may need to change your defaults.
- Files matching `.*/androidTest/.*` and `*Spek.kt` are now part of the `test-pattern` by default.

##### Changelog

- Support new flags in gradle plugin - [[ref]]([ref])
- Add UnderscoresInNumericLiterals Rule - [[ref]]([ref])
- Prepare RC13 - [[ref]]([ref])
- Use sensible defaults for not set properties - Closes [ref] - [[ref]]([ref])
- Update to Kotlin v1.3.21 - [[ref]]([ref])
- Gradle 5.2 - [[ref]]([ref])
- Custom Detekt Task fails with Gradle 5.2: No value has been specified for this provider - [[ref]]([ref])
- Treat androidTest directory and *Spek.kt files as test sources. - [[ref]]([ref])
- Exclude inline classes as they are a light form of data class - Closes  [ref] - [[ref]]([ref])
- Publish shadowed jars (-all) - [[ref]]([ref])
- Reimplement lines of code based rules (LargeClass & LongMethod) - [[ref]]([ref])
- Add test case for TooManyFunctons fix - [ref] - [[ref]]([ref])
- Fix false positives for UnnecessaryApply rule - Closes [ref] - [[ref]]([ref])
- Skip operator functions when searching for unused private members - [ref] - [[ref]]([ref])
- Do not report annotation classes as candidates for utility class - [ref] - [[ref]]([ref])
- Do not report unused import when alias is used by import from same package - [[ref]]([ref])
- Update Kotlin to 1.3.20 - [[ref]]([ref])
- Mention jcenter repository in getting started guides - [[ref]]([ref])
- Do not report main functions args parameter in objects - [[ref]]([ref])
- Update default package naming rule according to official style guide. Closes [ref] - [[ref]]([ref])
- UtilityClassWithPublicConstructor on annotation class - [[ref]]([ref])
- UnusedPrivateMember with main method - [[ref]]([ref])
- Ignore InstanceOfCheckForException by default for tests. - [[ref]]([ref])
- Respect a contributor in UnusedPrivateMember - [[ref]]([ref])
- Documentation - using Gradle 5.0, need jcenter() in top-level dependencies block, not just buildscript - [[ref]]([ref])
- Build upon default config for cli module - [[ref]]([ref])
- Better wording when default config isn't up to date. - [[ref]]([ref])
- UnusedPrivateClass does not consider when class is referenced via ::class.java - [[ref]]([ref])
- Slight tweak to lazy task configuration. - [[ref]]([ref])
- Reformat code base before 1.0 - [[ref]]([ref])
- Introduce script to find and compare differences between two releases - [[ref]]([ref])
- Add a section about how to integrate custom extensions into detekt - [[ref]]([ref])
- Run detekt on detekt-gradle-plugin - [[ref]]([ref])
- Add LabeledExpression ignore label option - [[ref]]([ref])
- Consider double colon references for class usages - Closes [ref] - [[ref]]([ref])
- False positive UnusedPrivateClass when using class references - [[ref]]([ref])
- Fix some issues reported by IntelliJ - [[ref]]([ref])
- Minor improvements to detekt-rules - [[ref]]([ref])
- False positive on UnusedImport when using 'as' and the same package - [[ref]]([ref])
- Build upon default config - Closes [ref] - [[ref]]([ref])
- Document api module for 1.0 - [[ref]]([ref])
- false positive EmptyDefaultConstructor for annotation - [[ref]]([ref])
- Update to Gradle v5 - [[ref]]([ref])
- False Positive UnnecessaryApply - [[ref]]([ref])
- LongMethod counts statements but not actual lines as its description says - [[ref]]([ref])
- Build upon the default configuration - [[ref]]([ref])

See all issues at: [RC13](https://code.example.com/detekt/detekt/milestone/3)

#### RC12

##### Changelog

- Actually print the exception message next to the stacktrace - [[ref]]([ref])
- Added support for JSR test infrastructure in documentation ruleset - [[ref]]([ref])
- Actually load the manifest to report detekt's version - [[ref]]([ref])
- fix typo - [[ref]]([ref])
- Drop JDK 9 & 10 from CI - [[ref]]([ref])
- Add EqualsOnSignatureLine - [[ref]]([ref])
- Do not add +1 complexity for nested functions inside functions - [[ref]]([ref])
- Do not report expect'ed annotation classes with an empty constructor … - [[ref]]([ref])
- Add more talks mentioning detekt - [[ref]]([ref])
- false positive EmptyDefaultConstructor for annotation - [[ref]]([ref])
- Mention published url change in the migration guide - [[ref]]([ref])
- Support multiple it refs in UnnecessaryLet ([ref]) - [[ref]]([ref])
- Allow multiple 'it' references in UnnecessaryLet - [[ref]]([ref])
- Fix link to contributing guideline in PR template - [[ref]]([ref])
- Updated groovydsl version doc - [[ref]]([ref])
- gradle plugin min gradle version - [[ref]]([ref])
- Hide dev flags in CLI - [[ref]]([ref])
- Filter wildcards for type references as they can be null - Closes [ref] - [[ref]]([ref])
- I can't please detekt and/or ktlint with the following - what's kotlin idiomatic approach - [[ref]]([ref])
- False positive UnusedPrivateClass in RC11 - [[ref]]([ref])
- UnusedPrivateClass check led to an exception - [[ref]]([ref])
- Added support for JSR test infrasture in performance ruleset - [[ref]]([ref])
- Added SwallowedException ignore type config - [[ref]]([ref])
- RC10 not published? - [[ref]]([ref])
- Allow to exclude labeled return statements - [ref] - [[ref]]([ref])
- Updated kotlin version to 1.3.10 - [[ref]]([ref])
- Don't publish Gradle plugin to Bintray - [[ref]]([ref])
- ComplexMethod false positive for returning anonymous inner class - [[ref]]([ref])

See all issues at: [RC12](https://code.example.com/detekt/detekt/milestone/41)

#### RC11

##### Migration

- The --input parameter is no longer required. If it is missing, the current working directory is used instead.

##### Changelog

- Update docs dependencies due to security issues - [[ref]]([ref])
- Fixes [ref] - false positive for UnusedImports - [[ref]]([ref])
- Update appveyor.yml to support jdk11 - [[ref]]([ref])
- Updated ObjectPropertyNaming privatePropertyPattern - fixes [ref] - [[ref]]([ref])
- ObjectPropertyNaming defaults do not match Kotlin style guide - [[ref]]([ref])
- Supports a contributor expr in extension functions - [[ref]]([ref])
- Added first prototype for compiling test snippets - [[ref]]([ref])
- Swallowed exception update - [[ref]]([ref])
- Removed todo without description - [[ref]]([ref])
- Added tests for excludeClassPattern in NamingRules - [[ref]]([ref])
- Ignores interfaces in NestedClassesVisibility - fixes [ref] - [[ref]]([ref])
- False positive for UnusedImports - [[ref]]([ref])
- Option to only build reports on failure - [[ref]]([ref])
- Update detekt-gradle-plugin version - [[ref]]([ref])
- Ignore TooGenericExceptionCaught by default for tests. - [[ref]]([ref])
- Update README with "detektPlugins" configuration. - [[ref]]([ref])
- Add license scan report and status - [[ref]]([ref])
- New Rule: UnusedPrivateClass - [[ref]]([ref])
- Use current working directory if --input parameter is not specified. - [[ref]]([ref])
- Set current directory as default input path - [[ref]]([ref])

See all issues at: [RC11](https://code.example.com/detekt/detekt/milestone/40)

#### RC10

##### Migration

The configurations in the Detekt Gradle Plugin have changed to align the Plugin further with other
static analysis plugins. Similar to FindBugs the Detekt Gradle Plugin now defines two configurations:
`detekt` and `detektPlugins`.
- `detekt` is now used to define detekt dependencies such as the `detekt-cli`.
- `detektPlugins` is used to define custom detekt RuleSets and rules such as the `detekt-formatting`
rules

To define custom detekt extensions or to add the `detekt-formatting` rules you will now have to
define them as:

```kotlin
dependencies {
    detektPlugins("io.gitlab.arturbosch.detekt:detekt-formatting:[version]")
    detektPlugins("your.custom.detekt.rules:rules:[version]")
}
```

The report id `plain` has been renamed to `txt`. If you were using `--report "plain:/tmp/plaintxt"` before it's now `--report "txt:/tmp/plaintxt"`.

The `--filters` argument no longer checks on the absolute path of files, but rather relative paths to the project root.


The published url changed slightly. So users using the old way of applying plugins need to change their gradle setup:
```
buildscript {
  repositories {
    jcenter()
    maven { url "https://plugins.gradle.org/m2/" }
  }
  dependencies {
    // https://mvnrepository.com/artifact/gradle.plugin.io.gitlab.arturbosch.detekt/detekt-gradle-plugin 
    // for version <= 1.0.0.RC9.2
    classpath "gradle.plugin.io.gitlab.arturbosch.detekt:detekt-gradle-plugin:[version]"
    // https://mvnrepository.com/artifact/io.gitlab.arturbosch.detekt/detekt-gradle-plugin?repo=gradle-plugins
    // for version >= 1.0.0-RC10
    classpath "io.gitlab.arturbosch.detekt:detekt-gradle-plugin:[version]"
  }
}

apply plugin: "io.gitlab.arturbosch.detekt"
```


##### Changelog

- Update regex for private properties in ObjectPropertyNaming to be on pare with intellij - [[ref]]([ref])
- Get rid of jdk classes - [[ref]]([ref])
- Clarification on Use Cases/Limitations - [[ref]]([ref])
- Drop kotlin-dsl plugin from detekt-gradle-plugin - [[ref]]([ref])
- Ask for Gradle version with bug reports - [[ref]]([ref])
- Upgrade to Kotlin 1.3.0 - [[ref]]([ref])
- Ignore FunctionMaxLength by default for tests. - [[ref]]([ref])
- Typealiases for RuleId and RuleSetId - [[ref]]([ref])
- Generate test coverage report and upload to Codecov - [[ref]]([ref])
- Drop FunctionMinLength & FunctionMaxLength - [[ref]]([ref])
- Fix a simple typo in TooManyFunctions rule's description text - [[ref]]([ref])
- [WIP] [POC] Config based aliases - [[ref]]([ref])
- Question: drop kotlin-dsl dependency from Gradle plugin? - [[ref]]([ref])
- Add test coverage report for detekt project - [[ref]]([ref])
- Add test case for reported false positive - [ref] - [[ref]]([ref])
- Depend on open jdk and include openjdk11 - [[ref]]([ref])
- Drop rules that ktlint implements - [[ref]]([ref])
- Readd missing `detekt-rules` dependency for cli to avoid NOP detekt run - [[ref]]([ref])
- Change the way we locate and filter Rules - [[ref]]([ref])
- Gradle plugin: print path reports in output - [[ref]]([ref])
- MagicNumber: Allow 300 by default. - [[ref]]([ref])
- Added tests for PropertyNaming rules - [[ref]]([ref])
- Updated MethodOverloading message - fixed [ref] - [[ref]]([ref])
- Show error messages for unused properties distinguish ([ref]) - [[ref]]([ref])
- No BuildFailure for create-baseline - [[ref]]([ref])
- Add rule for detecting arrays of primitive types in function parameters - [[ref]]([ref])
- Split UnnecessaryApply tests - [[ref]]([ref])
- Consider variable to be this prefixed - Closes [ref] - [[ref]]([ref])
- Remove duplicate configurations for reports. - [[ref]]([ref])
- Update ktlint - [[ref]]([ref])
- [Gradle] Don't fail the build if baseline file is missing - [[ref]]([ref])
- false positive unused import - [[ref]]([ref])
- Remove unused baseline - [[ref]]([ref])
- detektBaseline task returns failure on success - [[ref]]([ref])
- Fix formatting issues - [[ref]]([ref])
- Fix formatting issues - [[ref]]([ref])
- VarCouldBeVal false positive - [[ref]]([ref])
- Use PathFilter in TestPattern to make patterns OS independent - [[ref]]([ref])
- Run detekt-formatting plugin on detekt itself - [[ref]]([ref])
- Travis: oraclejdk10 > openjdk10 - [[ref]]([ref])
- Use detekt formatting plugin on detekt - [[ref]]([ref])
- Issue with Travis build on JDK 10 - [[ref]]([ref])
- Change --filters argument to only check relative paths - [[ref]]([ref])
- Add missing reports {} closure in docs - [[ref]]([ref])
- Removed `MaximumLineLength` - [[ref]]([ref])
- Fixed [ref] - MethodOverloading false positive - [[ref]]([ref])
- Improve err message for UnusedPrivateMember distinguish between property/param etc. - [[ref]]([ref])
- run travis build on windows and linux - [[ref]]([ref])
- AppVeyor: Disable Kotlin's incremental build support - [[ref]]([ref])
- AppVeyor: Disable Kotlin incremental compilation - [[ref]]([ref])
- MethodOverloading false positive if extension function for different receiver - [[ref]]([ref])
- [RFC] activateAll config flag - [[ref]]([ref])
- fix test-pattern to support windows path separator - [[ref]]([ref])
- Exclude external functions from unused parameter check. - [[ref]]([ref])
- AppVeyor: Timeout before deleting Gradle lock file - [[ref]]([ref])
- AppVeyor: w: The '-d' option with a directory destination is ignored because '-Xbuild-file' is specified - [[ref]]([ref])
- Add unnecessary apply rule - [[ref]]([ref])
- Suppress UNUSED_PARAMETER should work as well - [[ref]]([ref])
- false positive UnusedPrivateMember for external function - [[ref]]([ref])
- CliArgs Doc Change - [[ref]]([ref])
- MethodOverloading with wrong line - [[ref]]([ref])
- create one detekt task per sourceset - [[ref]]([ref])
- [WIP] AppVeyor: Save Gradle cache to the AppVeyor build cache - [[ref]]([ref])
- AppVeyor fails downloading dependencies - [[ref]]([ref])
- Unsafe cast is wrong - [[ref]]([ref])
- Allow for additional aliases to a contributor rules - [[ref]]([ref])
- UnnecessaryApply rule - [[ref]]([ref])
- Migrate JUnit tests to Spek - [[ref]]([ref])
- Filters apply to absolute paths not relative paths - [[ref]]([ref])
- fix gradle plugin link - [[ref]]([ref])
- fix gradle plugin link - [[ref]]([ref])
- Build: build detekt-cli before running detekt tasks - [[ref]]([ref])
- [gradle plugin] test code refactoring - [[ref]]([ref])
- Revert "Re-add additional empty check for report paths" - [[ref]]([ref])
- Add new style multi-option issue templates - [[ref]]([ref])
- clarify error message in verify documentation task - [[ref]]([ref])
- Documentation verification requires committing changes but that's not clear - [[ref]]([ref])
- Rule `Explicit it lambda parameter` - [[ref]]([ref])
- Do not detect parameter name violations in overridden function - [[ref]]([ref])
- Fatal error on the android project - Unable to find method 'org.gradle.api.tasks.TaskContainer.register - [[ref]]([ref])
- [gradle-plugin] use lazy evaluation of properties - [[ref]]([ref])
- Implement lazy configuration for Gradle plugin - [[ref]]([ref])
- Revert "Revert "Update dependencies"" - [[ref]]([ref])
- Revert "Update dependencies" - [[ref]]([ref])
- Change PathSensitivity to RELATIVE - [[ref]]([ref])
- Use new GitHub Issue Templates - [[ref]]([ref])
- remove gitlab CI config - [[ref]]([ref])
- explicitly give KtTestCompiler a filename ending in .kt - [[ref]]([ref])
- make OptionalUnit ignore functions in interfaces - [[ref]]([ref])
- update kotlin to v1.2.71 - [[ref]]([ref])
- Rename Plain reporting to Txt. - [[ref]]([ref])
- Allow importing just detekt-gradle-plugin into IDE - [[ref]]([ref])
- Update dependencies - [[ref]]([ref])
- Gradle Plugin: If tasks are configured eagerly configuration from DetektExtension isn't used - [[ref]]([ref])
- Fix build failing to compile on master - [[ref]]([ref])
- Master is broken - [[ref]]([ref])
- detekt should not use PathSensitivity.ABSOLUTE for Detekt task - [[ref]]([ref])
- Re-remove kotlin-reflect dependency - [[ref]]([ref])
- OptionalUnit triggers on a default method in an interface - [[ref]]([ref])
- FunctionParameterNaming false positive - [[ref]]([ref])
- Migrate all assertions to AssertJ - [[ref]]([ref])
- rename configurations of Gradle Plugin to detekt and detektPlugins - [[ref]]([ref])
- CI: Test on Java 10 - [[ref]]([ref])
- Gradle configuration not respecting configuration in RC9.2 - [[ref]]([ref])
- Choose single assertion library and test engine - [[ref]]([ref])
- ObjectPropertyNaming should to flag const properties that are not simple types - [[ref]]([ref])
- Architecture Compliance Rule - [[ref]]([ref])
- Fix typo on getting started docs pages - [[ref]]([ref])
- Detekt Gradle Plugin Configurations - [[ref]]([ref])
- Gradle Plugin Portal "latest" version incorrect - [[ref]]([ref])
- In Travis CI: "0 kotlin files were analyzed." - [[ref]]([ref])

See all issues at: [RC10](https://code.example.com/detekt/detekt/milestone/39)

#### RC9.2

##### Migration

Please update to this bug fix version of RC9 as it contains many essential and important fixes for the new gradle plugin.
Also take a look at the migration section of RC9 if you are < RC9.

##### Changelog

- Revert change to ignoreNamedArguments - Closes [ref] - [[ref]]([ref])
- Rename config and id of ConfigAware - [[ref]]([ref])
- Add test case for parameter annotations - Closes [ref] - [[ref]]([ref])
- use correct instance of valueOrDefault in FormattingRule - [[ref]]([ref])
- Make `config` property in `Rule` effectively private - [[ref]]([ref])
- Use correct accessor method for config in LazyRegex - [[ref]]([ref])
- print test outcome for debugging during the build - [[ref]]([ref])
- Fix Gradle Plugin Tests - [[ref]]([ref])
- Prevent overwriting of defaultDependency detekt-cli by additional detekt dependencies - [[ref]]([ref])
- Fix issue with wrong report name - [[ref]]([ref])
- Set group to Detekt task - [[ref]]([ref])
- Running RC9 gradlew detekt crashes with detekt-formatting included - [[ref]]([ref])
- The IntelliJ IDEA plugin does not define the settings from the Gradle - [[ref]]([ref])
- RC9 creates files called "C" with checkstyle tags inside - [[ref]]([ref])
- Sample / demo code? - [[ref]]([ref])
- Reimplement watch service - [[ref]]([ref])
- RC9 not working with gradle 4.4 - [[ref]]([ref])
- Fix issue when multiple input files are specified - [[ref]]([ref])
- Nested functions not reported by FunctionNaming - [[ref]]([ref])
- [ref]/Add tests for ObjectPropertyNaming for private val overrides - [[ref]]([ref])
- [ref]/Ignore naming of overridden functions and properties - [[ref]]([ref])
- Upload JUnit test results to AppVeyor - [[ref]]([ref])
- 1125/Allow spaces in CLI filters param - [[ref]]([ref])
- detektCheck starts failing - Was passed main parameter '--output' but no main parameter was defined in your arg class - [[ref]]([ref])
- Spaces around separators in CLI input filters break filters - [[ref]]([ref])
- HTML report created at the wrong place - [[ref]]([ref])
- ObjectPropertyNaming/privatePropertyPattern not loaded from configuration - [[ref]]([ref])
- Missing GitHub release & tag for RC9 - [[ref]]([ref])
- FunctionNaming should exclude overridden functions - [[ref]]([ref])
- Use plugin version as default detekt version - [[ref]]([ref])
- Remove hardcoded default version in Detekt Gradle Plugin - [[ref]]([ref])
- Documented version not available in gradle plugins - [[ref]]([ref])
- MagicNumber regression with RC9 in Annotation methods - [[ref]]([ref])
- IndexOutOfBoundsException when changing --output to --report with RC9 - [[ref]]([ref])
- Updated contributors list - [[ref]]([ref])
- update Gradle to v4.10.1 - [[ref]]([ref])
- Print stacktraces recursively - Closes [ref] - [[ref]]([ref])
- Detektor doesn't print stack trace causes which makes debugging difficult - [[ref]]([ref])
- Delete a bunch of files from the docs directory - [[ref]]([ref])
- use KtImportDirective instead of KtImportList for ForbiddenImport - [[ref]]([ref])
- Reference vcsreader repo via GrabResolver - Fixes [ref] - [[ref]]([ref])
- org.vcsreader:vcsreader:1.1.0 does not exist - [[ref]]([ref])

See all issues at: [RC9.2](https://code.example.com/detekt/detekt/milestone/38)

#### RC9

##### Migration

You need Gradle 4.9 or higher to migrate to RC9.

With RC9, which is the last major release candidate before 1.0.0, a new gradle plugin gets introduced.
The `detekt` extension configuration changes a bit and the concept of `profiles` was removed.
There is no `detektCheck` task anymore, just a `detekt` task which is incremental and is bound to the check task.
Now the `detekt` plugin must be applied to every project and just analyzes `Kotlin` files in the source set of this project.

An important change is that `detekt-gradle-plugin` does not pull the latest version which is found online but has a hardcoded version by default.
This can break your current setup if you have not specified a `version = "...""` property!
Furthermore this `version` property got now removed and the new `toolVersion` property is used to specify the underlying `detekt` tool version.
This was done to be inline with other static analysis tools.

Instead of writing
```gradle
detekt {
    defaultProfile { // or profile("main") {...}
        // properties
    }
}
```
we now write
```gradle
detekt {
    // properties
}
```

 If we want all our sub projects to get analyzed by detekt, something like
 ```gradle
 subprojects {
    detekt {
        // properties
    }
 }
 ```
can be applied to the root build file.

A full `detekt` configuration for multi-module gradle project could look like `detekt`'s own build file.
Attention(!) this must be translated to Groovy if you do not use the Kotlin DSL. See [this page for reference](/docs/gettingstarted/gradle).
```gradle
plugins {
	id("io.gitlab.arturbosch.detekt") version "[1.0.0.RC9]"
}
...
subprojects {
    ...
	apply {
		plugin("io.gitlab.arturbosch.detekt")
		...
	}

	val userHome = System.getProperty("user.home")

    detekt {
        debug = true
        toolVersion = usedDetektVersion
        config = files(
                project.rootDir.resolve("detekt-core/src/main/resources/default-detekt-config.yml"),
                project.rootDir.resolve("reports/failfast.yml")
        )
        filters = ".*/resources/.*,.*/build/.*"
        baseline = project.rootDir.resolve("reports/baseline.xml")

        reports {
            xml.enabled = true
            html {
                enabled = true
                destination = project.rootDir.resolve("reports/detekt.html")
            }
        }

        idea {
            path = "$userHome/.idea"
            codeStyleScheme = "$userHome/.idea/idea-code-style.xml"
            inspectionsProfile = "$userHome/.idea/inspect.xml"
            report = "project.projectDir/reports"
            mask = "*.kt"
        }
}
```

Make sure that all properties expecting a path expect a `FileCollection` or a `File` type now.
The `config` property now explicitly tells the user that `detekt` can consume multiple configuration yaml files (config = files(...)).

There is also a breaking change for the `detekt-cli` module which will attack custom gradle task and cli users.
The `output` and `reports` options are no longer. There is the new `--report` option which can be used multiple times to generate specific reports.
The report pattern now is `--report [report-id:path-to-store-report]`.
There are three provided output reports named: `plain`, `xml` and `html`. Custom reports can be added to leveraging the detekt extension mechanism as described on the [website](/docs/introduction/extensions).

##### Changes

- fix false positive in UnnecessaryParentheses - [[ref]]([ref])
- remove duplicated `detekt` in readme - [[ref]]([ref])
- use debug flag for printing outputs in Gradle plugin - [[ref]]([ref])
- update documentation to use new Detekt Gradle Plugin - [[ref]]([ref])
- remove img/ directory and link to docs images - [[ref]]([ref])
- Update "Features" section of the README.md and documentation - [[ref]]([ref])
- Allow to use kotlin.Any? - [ref] - [[ref]]([ref])
- UnnecessaryAbstractClass: Support exclusion via Annotations. - [[ref]]([ref])
- Auto deploy SNAPSHOT versions. - [[ref]]([ref])
- MaxLineLength: Ignore comments that end with a long url. - [[ref]]([ref])
- Move Issue template & Pull Request template into .github directory. - [[ref]]([ref])
- EqualsWithHashCodeExist false positives - [[ref]]([ref])
- Feature [ref] OptionalUnit - [[ref]]([ref])
- Replace Regex with LazyRegex in Rules - [[ref]]([ref])
- Invalid line value on TrailingWhitespace error with gradle - [[ref]]([ref])
- Lazy regex evaluation on Rules - [[ref]]([ref])
- Merge gradle plugin rework - [[ref]]([ref])
- Fixed typo line:35 from diffently to differently - [[ref]]([ref])
- Stuff RC8 - [[ref]]([ref])
- Fixed [ref] - ThrowingExceptionsWithoutMessageOrCause assert - [[ref]]([ref])
- re-add useJUnitPlatform - [[ref]]([ref])
- MaxLineLength should ignore link only comments by default - [[ref]]([ref])
- Detect MagicNumber ignoreHashCodeFunction on by default - [[ref]]([ref])
- MaxLineLength should ignore import statements by default - [[ref]]([ref])
- NoTabs Ignore in strings - [[ref]]([ref])
- ThrowingExceptionsWithoutMessageOrCause false positive - [[ref]]([ref])
- Unknown exception thrown when running detekt - [[ref]]([ref])
- Juggling between `CollapsibleIfStatements` and `ComplexCondition` - [[ref]]([ref])
- Make "ComplexMethod" rule also ignore "return when" if configured - [[ref]]([ref])
- Improvement [ref] MagicNumber - [[ref]]([ref])
- Improvement [ref] TooGenericExceptionCaught - [[ref]]([ref])
- Add ForbiddenVoid rule - [[ref]]([ref])
- Forbid usage of Void - [[ref]]([ref])
- DetektCheck only for git commiting files? - [[ref]]([ref])
- TooGenericExceptionCaught should not be reported if the name is ignored - [[ref]]([ref])
- False positive with MagicNumber on default value for parameters - [[ref]]([ref])
- ComplexMethod should treat "return when" as "single when" expression when ignoring - [[ref]]([ref])
- CLI description says only single config file supported - [[ref]]([ref])
- Reworked NoTabs rule - [[ref]]([ref])
- False positive: Unnecessary parentheses for functions with two function parameters - [[ref]]([ref])
- Fixed [ref] - Updated documentation for configuring detekt using kotlin-dsl - [[ref]]([ref])
- Fix [ref] UtilityClassWithPublicConstructor - [[ref]]([ref])
- Reworked UnconditionalJumpStatementInLoop - [[ref]]([ref])
- OptionalUnit - lone Unit statement - [[ref]]([ref])
- Add ParameterNaming rules for Constructors and Functions parameters - [[ref]]([ref])
- Cannot generate baseline file - [[ref]]([ref])
- detekt reports classes with only constructors as UtilityClassWithPublicConstructor - [[ref]]([ref])
- Fixed [ref] - Indentation and MaximumLineLength configuration paramet… - [[ref]]([ref])
- RC8 patch - Updated rule config option and description - [[ref]]([ref])
- Changing indentation settings is not effective - [[ref]]([ref])
- Fixes Gradle plugin badge version - [[ref]]([ref])
- Update LabeledExpression to support outer class refs - [[ref]]([ref])
- Removed FeatureEnvy test case - [[ref]]([ref])
- OptionalUnit update - [[ref]]([ref])
- Fix incorrect line number in TrailingWhitespace - [[ref]]([ref])
- Fix RuleProvider - [[ref]]([ref])
- Update kotlin version to 1.2.60 - [[ref]]([ref])
- TrailingWhitespace reports incorrect line number - [[ref]]([ref])
- Tests are not run when using the CLI - [[ref]]([ref])
- Fix [ref] - FunctionOnlyReturningConstant - [[ref]]([ref])
- FunctionOnlyReturningConstant false positive for interfaces with default implementations - [[ref]]([ref])
- Refactor ObjectPropertyNaming - [[ref]]([ref])
- InstanceOfCheckForException being too general - [[ref]]([ref])
- Add serialVersionUID to UnusedPrivateMember.allowedNames - [[ref]]([ref])
- Ignore tabs in raw strings (""") for NoTabs? - [[ref]]([ref])
- InstanceOfCheckForException being too general - [[ref]]([ref])
- How to run "autoCorrect" - [[ref]]([ref])
- Fix typo in KDoc of UnnecessaryAbstractClass - [[ref]]([ref])
- Windows 10 : getting error while configuring detekt plugin - [[ref]]([ref])
- Analyze issue [ref] - [[ref]]([ref])
- Mr/gradle classes - [[ref]]([ref])
- Change description of TopLevelPropertyNaming rule - [[ref]]([ref])
- 'super.visitNamedDeclaration()' is not invoked in the short-circuit case - [[ref]]([ref])
- Replace // with # in yaml code - [[ref]]([ref])
- Activate rules in failfast.yml part3 - [[ref]]([ref])
- UnnecessaryParentheses: Allow to use parenthesis when in math expression with mixed operators - [[ref]]([ref])
- 1.0.0-RC7-2 is not published to gradlePluginPortal() - [[ref]]([ref])

See all issues at: [RC9](https://code.example.com/detekt/detekt/milestone/36)

#### RC8

- Prepare rc8 - [[ref]]([ref])
- Feature 'aliases documentation' - [[ref]]([ref])
- Add another missing space - [[ref]]([ref])
- Add a missing space - [[ref]]([ref])
- Add prefix wildcard to SplitPattern - [[ref]]([ref])
- Specify both prefix and suffix wildcard for ForbiddenImport pattern - [[ref]]([ref])
- Flag empty nested functions - fixes [ref] - [[ref]]([ref])
- EmptyFunctionBlock should flag empty functions defined inside other functions - [[ref]]([ref])
- UnusedImports: Add test for inner classes in same package - [[ref]]([ref])
- Refactor ProfileStorage to be no singleton anymore - Fixes [ref] - [[ref]]([ref])
- Fix false positive lambda in constructor call - Fixes [ref] - [[ref]]([ref])
- Fix magic number report for named constructor calls - Fixes [ref] - [[ref]]([ref])
- magic number ignoreNamedArgument not working with inheriting abstract class - [[ref]]([ref])
- Fix to work on maven multi-module project - [[ref]]([ref])
- False positive UnnecessaryParentheses on constructors with lambdas - [[ref]]([ref])
- UnusedImports: Add detection of imports in same package - [[ref]]([ref])
- Document formatting rule set - Closes [ref] - [[ref]]([ref])
- Use ktlint for selfanalysis - [[ref]]([ref])
- Refactor UnusedImports rule - [[ref]]([ref])
- UnusedImports: False negative when importing class in same package - [[ref]]([ref])
- Update kotlin version to 1.2.51 - [[ref]]([ref])
- UnusedPrivateMember rule in abstract functions - [[ref]]([ref])
- Mention --run-rule option and get_analysis_projects script - [[ref]]([ref])
- Activate rules in failfast.yml part2 - [[ref]]([ref])
- detekt RC 7-3 checks the wrong Gradle module - [[ref]]([ref])
- Add `aliases` to rules' documentations - [[ref]]([ref])
- New rule: VarCouldBeVal - [[ref]]([ref])
- Fix ExpressionBodySyntax when multiline expression - [[ref]]([ref])
- ExpressionBodySyntax: false positive with includeLineWrapping in multiline expression - [[ref]]([ref])
- Activate rules in failfast.yml - [[ref]]([ref])
- UnusedPrivateMember: do not report unused parameters in abstract/open functions - [[ref]]([ref])
- UnusedPrivateMember: Incorrectly reports unused params in open/abstract functions - [[ref]]([ref])
- Use detekt 7-3 in self analysis - [[ref]]([ref])
- UnnecessaryParentheses false positive when using extension function with default parameter - [[ref]]([ref])
- Running ktlint formatting on every build - [[ref]]([ref])

See all issues at: [RC8](https://code.example.com/detekt/detekt/milestone/37)

#### RC7-3

- UnusedPrivateMember: detect top level declarations - [[ref]]([ref])
- Support suppression of single instances of MaxLineLength violations - [[ref]]([ref])
- Fix SerialVersionUIDInSerializableClass when value's less then zero [ref] - [[ref]]([ref])
- SerialVersionUIDInSerializableClass reports when const value less then true - [[ref]]([ref])
- Fixed [ref] - private properties naming report - [[ref]]([ref])
- Allow "All" in a contributor statements - [[ref]]([ref])
- TopLevelPropertyNaming description reports wrong regex with private properties - [[ref]]([ref])
- Migrate detekt-formatting/build.gradle to Kotlin DSL - [[ref]]([ref])
- Allow maxLines option for ExpressionBodySyntax - [[ref]]([ref])
- Updated kotlin compiler to version 1.2.50 - [[ref]]([ref])
- WildcardImport: Remove one force unwrap and reuse it from let function - [[ref]]([ref])
- Use native junitPlatform from gradle 4.6 - [[ref]]([ref])
- Fix [ref] ExpressionBodySyntax - [[ref]]([ref])
- Gradle native junitplatform in Detekt Gradle Plugin project - [[ref]]([ref])
- Prepare RC7-3 release - [[ref]]([ref])
- Rule: find unused private top level properties, constants or functions - [[ref]]([ref])
- Suppress undocumented classes in dokka - [[ref]]([ref])
- Do not crash on rule exceptions - [ref] [ref] - [[ref]]([ref])
- Provide signing config for bintray - [ref] - [[ref]]([ref])
- Exclude private functions for TooManyFunctions rule - [[ref]]([ref])
- Add a space between two words - [[ref]]([ref])
- MaybeConst tests - [[ref]]([ref])
- Respect string interpolation - Closes [ref] - [[ref]]([ref])

See all issues at: [RC7-3](https://code.example.com/detekt/detekt/milestone/35)

#### RC7-2

- Generate javadocJar for maven central publishing - [ref] - [[ref]]([ref])
- TooManyFunctions : Add option to ignore private functions - [[ref]]([ref])
- Fixed some IntelliJ inspection warnings in test cases - [[ref]]([ref])
- Fixed MayBeConst false negative when concatenating strings [ref] - [[ref]]([ref])
- Remove [ref] workaround - [[ref]]([ref])
- Fix divergent issues with UnsafeCasts rule on windows - Closes [ref] - [[ref]]([ref])
- Divergent behaviour for UnsafeCast rule on *nix & Windows - [[ref]]([ref])
- Build Gradle plugin using composite build - [[ref]]([ref])
- Extended documentation - [[ref]]([ref])
- Don't treat 'input' and 'output' parameters to Gradle as an InputDirectory/OutputDirectory - [[ref]]([ref])
- Build Gradle plugin using a composite build - [[ref]]([ref])
- CI: Test Windows build on Java 9 - [[ref]]([ref])
- CI: Improve Windows testing - [[ref]]([ref])
- Added missing message to CollapsibleIfStatements rule - [[ref]]([ref])
- Support more range expressions in ForEachOnRange rule - [[ref]]([ref])
- Support more range expressions in ForEachOnRange rule (downTo, step, until etc.) - [[ref]]([ref])
- Add rule for preferring to syntax for creating pairs - [[ref]]([ref])
- Upgrade to Gradle 4.7 - [[ref]]([ref])
- Style rule: Prefer to over Pair - [[ref]]([ref])
- Add style rule for mandatory braces for control flow statements - [[ref]]([ref])
- Applied allowedNames in UnusedPrivateMember to declarations - [[ref]]([ref])
- UnusedPrivateMember – allowedNames is not applied to properties - [[ref]]([ref])
- Updated StringLiteralDuplication to treat multiline string parts as 1 - [[ref]]([ref])
- Added support for special handling in RethrowCaughtException - [[ref]]([ref])
- RethrowCaughtException Usage - [[ref]]([ref])
- VariableNaming not working after 1.0.0.RC5-6 - [[ref]]([ref])
- StringLiteralDuplication - 3/3 - [toString] unclear error - [[ref]]([ref])
- Adjust terminal output in case there's only one file. - [[ref]]([ref])
- Updated MatchingDeclarationName with typealias - [[ref]]([ref])
- MatchingDeclarationName with typealias - [[ref]]([ref])
- Exclude ForEachOnRange in default config for test-pattern. - [[ref]]([ref])
- Make website/documentation link more prominent - [[ref]]([ref])
- Print link to html report in console on check fail - [[ref]]([ref])
- 0 kotlin files were analyzed while running on concourse - [[ref]]([ref])
- Link to documentation for new 'maxIssues' config property - [[ref]]([ref])
- `./gradlew detektBaseline` fails with "Creating a baseline.xml requires the --baseline parameter to specify a path." - [[ref]]([ref])
- Add "FunctionName" alias for suppressing "FunctionNaming" rule - [[ref]]([ref])
- CompositeConfig does not allow forcing the default value - [[ref]]([ref])
- False positive with OptionalAbstractKeyword - [[ref]]([ref])

See all issues at: [RC7-2](https://code.example.com/detekt/detekt/milestone/34)

#### RC7

- Add functionname alias - [[ref]]([ref])
- Make executor in detekt configurable - [ref] - [[ref]]([ref])
- Add missing ` character to exception ruleset docs - [[ref]]([ref])
- Updated kotlinVersion to 1.2.40 - [[ref]]([ref])
- Gradle plugin - can't run detektCheck with JDK 9 - [[ref]]([ref])
- Adjust top level property naming to be on pair with intellij - [ref] - [[ref]]([ref])
- Splitted positve and negative test cases - [[ref]]([ref])
- Spaces around colon - [[ref]]([ref])
- Corrected "Allowed Maximum" message - [[ref]]([ref])
- Ignored deprecated functions for TooManyFunctions rule - [[ref]]([ref])
- Allow top level properties to be named as constants - [[ref]]([ref])
- Migrate detekt-gradle-plugin/settings.gradle to Gradle DSL - [[ref]]([ref])
- Migrate detekt-gradle-plugin/settings.gradle to Kotlin DSL - [[ref]]([ref])
- Incorrect "Allowed Maximum" message - [[ref]]([ref])
- Detekt task always runs on the same module - [[ref]]([ref])
- Ignore deprecated functions for TooManyFunctions rule - [[ref]]([ref])
- Fixes [ref] - Fixes UselessPostfixExpression false positives - [[ref]]([ref])
- UselessPostfixExpression false positives - [[ref]]([ref])
- Additional cli options for printing AST's and running single rules - [[ref]]([ref])
- Implement detekt-formatting, a wrapper over ktlint - [[ref]]([ref])
- detekt-cli tests - [[ref]]([ref])
- Splitted test cases for NamingRulesSpec - [[ref]]([ref])
- Added option to exclude comments from MaxLineLength - [[ref]]([ref])
- Allow underscore as ignored exception name in EmptyCatchBlock - [[ref]]([ref])
- Implement script to download given analysis projects - [[ref]]([ref])
- Set up pipeline to test new detekt rules/features on selected kotlin projects - [[ref]]([ref])
- Add dependencies for gradle plugin (for custom rules) - [[ref]]([ref])
- Should ObjectPropertyNaming have a constantPattern? - [[ref]]([ref])
- VariableMinLength is in the wrong category - [[ref]]([ref])
- MatchingDeclarationName behavior results in false positives. - [[ref]]([ref])
- Fix false positives in unused private members - [[ref]]([ref])
- Use absolute paths in console output to make them clickable - [[ref]]([ref])
- [Console Output] Change all file paths from relative to absolute - [[ref]]([ref])
- False positive for UnnecessaryParentheses - [[ref]]([ref])
- Fixed [ref] - OptionalAbstractKeyword false positive - [[ref]]([ref])
- Added rule debt to documentation - [[ref]]([ref])
- Update mention of git commit hook in CONTRIBUTING.md - [[ref]]([ref])
- Do not write deprecated build fail properties to default config file - [[ref]]([ref])
- Fix debt reporting in console report - [[ref]]([ref])
- Update kotlin to v1.2.31 - [[ref]]([ref])
- Build depends on a full download of IntelliJ - [[ref]]([ref])
- Extract intellij plugin to its own repository - [[ref]]([ref])
- Updates Readme with corrected links to RuleSets documentation - [[ref]]([ref])
- Added threshold change to changelog - [[ref]]([ref])
- Threshold changed when updating from RC6-3 to RC6-4 - [[ref]]([ref])
- Migrate detekt/build.gradle to kotlin dsl - [[ref]]([ref])
- Migrate detekt-sample-extensions/build.gradle to kotlin dsl - [[ref]]([ref])
- Fixed [ref] - webpage documentation generator - [[ref]]([ref])
- NestedClassesVisibility doesn't detect violation for object - [[ref]]([ref])
- potential-bugs web page is broken - [[ref]]([ref])
- Commit hook - [[ref]]([ref])
- NestedClassesVisibility doesn't detect violation for "object" - [[ref]]([ref])
- UnusedPrivateMember false positives - [[ref]]([ref])
- deprecation message is printed even when warningThreshold and failThreshold are not used - [[ref]]([ref])
- Added naming ruleset to RC6-3 migration guide - [[ref]]([ref])
- 1.0.0.RC6-3 changelog migration block is incomplete - [[ref]]([ref])
- Add Novoda static analysis plugin to readme - [[ref]]([ref])
- Added filepath to console output when generating reports - [[ref]]([ref])
- Updated EmptyFunctionBlock rule - [[ref]]([ref])
- Updated debt report - [[ref]]([ref])
- When generating reports it would be nice if the path would be printed out as well - [[ref]]([ref])
- False negatives for EmptyFunctionBlock with overridden functions - [[ref]]([ref])
- Updated rule debt values - [[ref]]([ref])
- WIP: Detekt IntelliJ Plugin - [[ref]]([ref])

See all issues at: [RC7](https://code.example.com/detekt/detekt/milestone/32)

#### RC6-4

- NoSuchElementException when running from build.gradle.kts - [[ref]]([ref])
- No files analysed if path contains test - [[ref]]([ref])
- Does detekt include copy/paste detector ? - [[ref]]([ref])
- @Suppress("MaxLineLength") at file-level doesn't work - [[ref]]([ref])
- Update test dependencies and publish versions - [[ref]]([ref])
- Bitrise step to run detekt - [[ref]]([ref])
- Add no tabs rule - [[ref]]([ref])
- Added test case for EmptyCatchBlock rule - [[ref]]([ref])
- Add trailing whitespace rule - [[ref]]([ref])
- EmptyCatchBlock.allowedExceptionNameRegex doesn't seem to be useful - [[ref]]([ref])
- Incorrect behavior for EqualsAlwaysReturnsTrueOrFalse - [[ref]]([ref])
- Thresholds rework - [[ref]]([ref])
- Implemented EndOfSentenceFormat to support urls as last argument - [[ref]]([ref])
- Fixed report of unnecessary parentheses when assigning a lambda to a val - [[ref]]([ref])
- TopLevelPropertyNaming ease UPPER_CASE notation on vals - [[ref]]([ref])
- EndOfSentenceFormat does not work well with urls. - [[ref]]([ref])
- UnnecessaryParentheses false positive when copying with a function - [[ref]]([ref])
- Added excludeClassPattern for VariableNaming rule - [[ref]]([ref])
- Add class name exclusion or pattern exclusion for VariableNaming rule - [[ref]]([ref])
- update kotlin to v1.2.30 - [[ref]]([ref])
- update gradle to v4.6 - [[ref]]([ref])
- Remove useTabs from sample Maven config in README - [[ref]]([ref])
- Change exceptions property to throwable - [ref] - [[ref]]([ref])
- Overriding defaults throws java.util.ConcurrentModificationException - [[ref]]([ref])
- Rule: Unnecessary brackets - [[ref]]([ref])
- What do you think about making configuration type safe? - [[ref]]([ref])
- 0 kotlin files were analyzed Android Setup. - [[ref]]([ref])
- Space before curly brackets - [[ref]]([ref])
- Fix in yaml syntax - [[ref]]([ref])
- Added ignoreSingleWhenExpression config for ComplexMethod rule - [[ref]]([ref])
- Generate documentation inside website folder - [[ref]]([ref])
- Removed obsolete OptionalReturnKeyword rule - [[ref]]([ref])
- add task inputs/outputs to detektCheck task - [[ref]]([ref])
- define inputs/outputs for detekt-generator task - [[ref]]([ref])
- Fixes for .kts files - [[ref]]([ref])
- EqualsAlwaysReturnsTrueOrFalse for multiple returns - [[ref]]([ref])
- Getting EqualsAlwaysReturnsTrueOrFalse incorrectly (I think) - [[ref]]([ref])
- add messages to all CodeSmells - [[ref]]([ref])
- Added allowedExceptionNameRegex config for EmptyCatchBlock - [[ref]]([ref])
- Extend EmptyCatchBlock - [[ref]]([ref])
- Add MayBeConst rule - [[ref]]([ref])
- Simplify `SingleAssign` by using `lateinit` and add tests for it - [[ref]]([ref])
- Style rule: val constants can be declared as const - [[ref]]([ref])
- Allow aliases for rules to allow for suppression - [[ref]]([ref])
- More idiomatic build configuration - [[ref]]([ref])
- Ignored classes with supertype entries from UnnecessaryAbstractClass - [[ref]]([ref])
- Handle @Suppress("UNCHECKED_CAST") for UnsafeCast rule - [[ref]]([ref])
- The "detektCheck" Gradle task is never UP-TO-DATE - [[ref]]([ref])
- Fixed incorrect behavior of EmptyDefaultConstructor - [ref] - [[ref]]([ref])
- EmptyDefaultConstructor incorrect behavior - [[ref]]([ref])
- OptionalReturnKeyword incorrect behavior - [[ref]]([ref])
- Fix message for TooGenericExceptionCaught - [[ref]]([ref])
- Gradle plugin rework - new dsl - [[ref]]([ref])
- Corrected documentation in EnumNaming - [[ref]]([ref])
- EnumNaming should also allow digits - [[ref]]([ref])
- External dependency 'detekt-cli' not found when using Gradle plugin in submodule - [[ref]]([ref])
- Quickfixes API - [[ref]]([ref])

See all issues at: [RC6-4](https://code.example.com/detekt/detekt/milestone/33)


##### Migration

- changed threshold definition (`value >= threshold` instead of `value > threshold`)
- build failure threshold properties are now deprecated in favor of the new `maxIssues` property.
- `warningThreshold` and `failThreshold` will get removed in a later release, a deprecation warning is printed to the console.

```yaml
build:
  warningThreshold: 5 // deprecated
  failThreshold: 10 // deprecated
  maxIssues: 10
```

#### RC6-3

- Improve documentation of sample project - [ref] - [[ref]]([ref])
- Added tests for naming rules - [[ref]]([ref])
- Gradle Plugin: Expose a copy of `profiles` - [[ref]]([ref])
- update gradle to v4.5 - [[ref]]([ref])
- EmptyClassBlock should not be reported for objects deriving from superclasses - [[ref]]([ref])
- remove FeatureEnvy class - [[ref]]([ref])
- Tooling: Accessing the profiles defined by the user - [[ref]]([ref])
- make detekt-cli tests depend on updated documentation/config - [[ref]]([ref])
- KDocStyle MultiRule with EndOfSentenceFormat Rule - [[ref]]([ref])
- Add documentation for style rules - [[ref]]([ref])
- Add documentation for complexity rules - [[ref]]([ref])
- [Question] How to reference to a version of the plugin in the main project before it's even published? - [[ref]]([ref])
- Rule: KDoc's first sentence should have a proper end - [[ref]]([ref])
- Added documentation for naming rule set - [[ref]]([ref])
- update kotlin to v1.2.20 - [[ref]]([ref])
- Added `excludeAnnotatedClasses` to UseDataClass - [ref] - [[ref]]([ref])
- Consider adding `excludeAnnotatedClasses` to UseDataClass. - [[ref]]([ref])
- Fix compliant case for UntilInsteadOfRangeTo rule - [[ref]]([ref])
- Documentation generator truncates config descriptions - [[ref]]([ref])
- Documentation generator truncates some configuration descriptions - [[ref]]([ref])
- Introduce "naming" ruleset - [[ref]]([ref])
- Sort Rules in Config & Documentation alphabetically - [[ref]]([ref])
- Default configuration file should be sorted alphabetically - [[ref]]([ref])
- Fix MatchingDeclarationName false positives - [[ref]]([ref])
- MatchingDeclarationName has false positives - [[ref]]([ref])
- UtilityClassWithPublicConstructor reports classes with delegates - [[ref]]([ref])
- `ComplexMethod` rule question - [[ref]]([ref])
- generator: anchor tags are lower case; TOC links to CamelCase - [[ref]]([ref])

See all issues at: [RC6-3](https://code.example.com/detekt/detekt/milestone/31)

##### Migration

- ATTENTION!! The default configuration now uses an alphabetical order. We apologize for any inconveniences
this might cause.
- Introduced **naming** ruleset containing
  - Naming Rules (min/max length, naming regex rules, forbidden name)
  - `MatchingDeclarationName`
  - `MemberNameEqualsClassName`
- Fixed false positives in `UtilityClassWithPublicConstructor`, `MatchingDeclarationName` and `EmptyClassBlock`
- make sure to rerun your baseline (if you ignored some of these)!

#### RC6-2

- Updates two rules to detect violated range expressions outside of loops - [[ref]]([ref])
- Add UntilInsteadOfRangeTo rule - [[ref]]([ref])
- Implement MatchingDeclarationName rule - [[ref]]([ref])
- Consider adding ignoreOptionalParameters to LongParameterList - [[ref]]([ref])
- Fix false negative reporting of non-named argument - Fixes [ref] - [[ref]]([ref])
- Change LateInitUsage to LateinitUsage in failfast.yml - [[ref]]([ref])
- Rule: 'rangeTo' or the '..' call can be replaced with 'until' - [[ref]]([ref])
- Treat all compiler warnings as errors - [[ref]]([ref])
- Do not run EmptyFunctionBlock on open functions - [[ref]]([ref])
- EmptyFunctionBlock should not flag functions with open modifier - [[ref]]([ref])
- Do not run EmptyClassBlock on objects of anonymous classes - [[ref]]([ref])
- MatchingDeclarationName rule to match single declaration to file name - [[ref]]([ref])
- Rename *.yaml to *.yml so fixtures use expected line endings - [[ref]]([ref])
- Appveyor: Use default git config - [[ref]]([ref])
- `ignoreNamedArguments` breaks marking non-named magic number params - [[ref]]([ref])
- Run tests on Travis on Oracle JDK 8 & 9 - [[ref]]([ref])

See all issues at: [RC6-2](https://code.example.com/detekt/detekt/milestone/30)

##### Migration

- The new rule `MatchingDeclarationName` is active on default. If a file has only one top-level declaration then the
file name must match the declaration name according to the jetbrains and android style guides.

#### RC6-1

- Added factory function check to MemberNameEqualsClassName - [[ref]]([ref])
- detekt generator tests - rc6 - [[ref]]([ref])
- Rule examples improvement - [[ref]]([ref])
- Improved documentation for rule test cases - [[ref]]([ref])
- Apply compiler and baseline changes to work properly on java 9 - [[ref]]([ref])
- Test coverage rc6 - [[ref]]([ref])
- Implements [ref] - MagicNumber ignores default values in ctor properties - [[ref]]([ref])
- update gradle to v4.4.1 - [[ref]]([ref])
- Documentation for Exceptions RuleSet - [[ref]]([ref])
- Documentation for "emtpy" rules - [[ref]]([ref])
- Documentation for documentation rules - [[ref]]([ref])
- Change variable min & max length to match IntelliJ. - [[ref]]([ref])
- Remove "native filesystem" warning on Windows - [[ref]]([ref])
- Failed to initialize native filesystem for Windows - [[ref]]([ref])

See all issues at: [RC6-1](https://code.example.com/detekt/detekt/milestone/29)

##### Migration

- Running detekt under Java 9 should work again with newest Kotlin Version
- Ignores default values in constructor properties (MagicNumber) - [[ref]]([ref])

#### RC6

- Allow numbers in ClassNaming. - [[ref]]([ref])
- Renamed MethodNameEqualsClassName to support properties - [[ref]]([ref])
- Allow detekt to run on kts too. - [[ref]]([ref])
- Updated kotlin compiler version - [[ref]]([ref])
- Add TooManyFunctions to test-pattern exclude-rules by default. - [[ref]]([ref])
- Consider adding TooManyFunctions to the test-pattern exclude-rules - [[ref]]([ref])
- Added rule documentation to CONTRIBUTING.md - [[ref]]([ref])
- Merged CHANGELOG.md and MIGRATION_GUIDE.md - [[ref]]([ref])
- Do not depend on a specific project path in core classes - [ref] - [[ref]]([ref])
- Consider merging CHANGELOG.md and MIGRATION_GUIDE.md - [[ref]]([ref])
- remove migration module - [[ref]]([ref])
- Removed code-smell ruleset - [[ref]]([ref])
- Remove CodeSmell RuleSet - [[ref]]([ref])
- Remove migration module - [[ref]]([ref])
- Allow checks on Kotlin script files (.kts) - [[ref]]([ref])
- compliant and non-compliant code examples documentation - [[ref]]([ref])
- Error message agrees with require condition - [[ref]]([ref])
- False positive in ExceptionRaisedInUnexpectedLocation - [[ref]]([ref])
- Update dependencies - [[ref]]([ref])
- Checkout *.md, *.yml & *.html with LF line endings - [[ref]]([ref])
- Allow --input to handle multiple paths - [[ref]]([ref])
- update documentation after some merges to master - [[ref]]([ref])
- README: Remove copy of default-detekt-config.yml - [[ref]]([ref])
- HtmlOutputFormatTest tests assume Unix-style line endings - [[ref]]([ref])
- add gradle task to assert config and documentation are generated up-to-date - [[ref]]([ref])
- update CONTRIBUTING.md to take detekt-generator behavior into account - [[ref]]([ref])
- ReturnCount augmented to ignore specified function names - [[ref]]([ref])
- Add SpreadOperator to exclude-rules in test-pattern. - [[ref]]([ref])
- update gradle to v4.4 - [[ref]]([ref])
- DetektCli depends on kotlin-compiler-embeddable which pulls in older version of json-org-java - [[ref]]([ref])
- Turn off comments over private function/property - [ref] - [[ref]]([ref])
- removes active mark for StringLiteralDuplication - [[ref]]([ref])
- Replace default-detekt-config.yml with generated one - [[ref]]([ref])
- TooManyFunctions description could be improved - [[ref]]([ref])
- Automatically run detekt-generator on detekt-rules build task - [[ref]]([ref])
- Add documentation to generate default config - [[ref]]([ref])
- Add documentation in bugs rules - [[ref]]([ref])
- Remove InterruptedException from TooGenericExceptionCaught rule - [[ref]]([ref])
- InterruptedException is too generic - [[ref]]([ref])
- detekt-generator code examples - [[ref]]([ref])
- Add OutputReport implementation that generates an HTML report - [[ref]]([ref])
- Fix my blogpost title in the README :) - [[ref]]([ref])
- detekt-generator: content section - [[ref]]([ref])
- README: Update description of the 'output' parameter for the Gradle plugin - [[ref]]([ref])
- Output is a folder and not a file anymore - [[ref]]([ref])
- add detekt-generator module to generate documentation and default config - [[ref]]([ref])
- Add message to CodeSmell - [[ref]]([ref])
- Generate default-detekt-config.yml according to rules - [[ref]]([ref])

See all issues at: [RC6](https://code.example.com/detekt/detekt/milestone/23)

##### Migration

- We are now generating documentation for all rule sets. They are stored as
markdown files and will later be hosted on the official detekt website.
- rename `MethodNameEqualsClassName` to `MemberNameEqualsClassName` (rule checks also properties now)
- `CHANGELOG.md` and `MIGRATION.md` are now merged. The changelog now has also a migration subsection.
- Numbers are now allowed in class names (aligned to IntelliJ inspections) - `ClassNaming`-Rule
- If you are using the text or xml output option of detekt, consider also the new html output format.
- The `--input` cli property now supports multiple paths separated by a comma.
- `TooManyFunctions` and `SpreadOperator` rules are turned off for test files per default.

#### RC5-6

- update Kotlin to v1.1.61 - [[ref]]([ref])
- rules-test-rc5 - [[ref]]([ref])
- UnsafeCast: Fix in SpacingBetweenPackageImports, turn on rule, add present to baseline - [[ref]]([ref])
- Rework naming rules to match intellij inspections - [[ref]]([ref])
- 1.0.0-RC5-5 org.jetbrains.kotlin.psi.KtProperty cannot be cast to org.jetbrains.kotlin.psi.KtClassOrObject - [[ref]]([ref])
- housekeeping_rules - [[ref]]([ref])

See all issues at: [RC5-6](https://code.example.com/detekt/detekt/milestone/28)

##### Migration

- fixed a critical bug in `SpacingBetweenPackageImports`, please update if you use this rule.
- Aligned naming conventions rules to meet intellij inspections.
    - ConstantNaming got removed
    - TopLevelPropertyNaming and ObjectPropertyNaming was added
    - there are now configuration parameters for private properties

```yaml
  VariableNaming:
    active: true
    variablePattern: '[a-z][A-Za-z0-9]*'
    privateVariablePattern: '(_)?[a-z][A-Za-z0-9]*'
  ObjectPropertyNaming:
    active: true
    propertyPattern: '[A-Za-z][_A-Za-z0-9]*'
  TopLevelPropertyNaming:
    active: true
    constantPattern: '[A-Z][_A-Z0-9]*'
    propertyPattern: '[a-z][A-Za-z\d]*'
    privatePropertyPattern: '(_)?[a-z][A-Za-z0-9]*'
```

#### RC5-5

- Add --plugins option to gradle plugin - Fixes [ref] - [[ref]]([ref])
- Rewrite messages and issue description for TooManyFunctions rule - [ref] - [[ref]]([ref])
- Run built snapshot also on test sources - [[ref]]([ref])
- TooManyFunctions message can be misleading - [[ref]]([ref])
- Added UnnecessaryAbstractClass without body detection - [[ref]]([ref])
- UnnecessaryAbstractClass: misses class without body - [[ref]]([ref])
- Use newer extension syntax in example for Kotlin DSL and add in expli… - [[ref]]([ref])
- improve message of PackageDeclarationStyle - [[ref]]([ref])
- Update to Kotlin 1.1.60 - [[ref]]([ref])
- Using plugin rulesets in Android project - [[ref]]([ref])

See all issues at: [RC5-5](https://code.example.com/detekt/detekt/milestone/27)

##### Migration

- TooManyFunctions rule got a rework. Old property `threshold` was replaced with:
    - `thresholdInFiles: 10`
    - `thresholdInClasses: 10`
    - `thresholdInInterfaces: 10`
    - `thresholdInObjects: 10`
    - `thresholdInEnums: 10`

#### RC5-4

- Testcase refactoring - [ref] - [[ref]]([ref])
- Build improvements - [[ref]]([ref])
- Allow throwing exceptions in init blocks - closes [ref] - [[ref]]([ref])
- ExceptionRaisedInUnexpectedLocation in constructer - [[ref]]([ref])
- UnnecessaryAbstractClass takes primary constructor vals into account - [[ref]]([ref])
- UnnecessaryAbstractClass does not see member variables - [[ref]]([ref])

See all issues at: [RC5-4](https://code.example.com/detekt/detekt/milestone/26)

#### RC5-3

- MaxLineLengthRule line number reporting issue - [[ref]]([ref])
- Fixed [ref] - CollapsibleIf must not have a if-else child - [[ref]]([ref])
- Implemented [ref] - open function option FunctionOnlyReturningConstant - [[ref]]([ref])

See all issues at: [RC5-3](https://code.example.com/detekt/detekt/milestone/25)

#### RC5-2

- Enhancement [ref] - [[ref]]([ref])
- Test cases RC5 - [[ref]]([ref])
- Prepend project name to findings path - [ref] - [[ref]]([ref])
- Do not apply rule filters on main sources - [[ref]]([ref])
- WildcardImport should support regex exclusions - [[ref]]([ref])

See all issues at: [RC5-2](https://code.example.com/detekt/detekt/milestone/24)

##### Migration

- rule filters which are defined in the `test-pattern` were applied to main sources too, this is now fixed.

#### RC5

- Remove double check in condition - [[ref]]([ref])
- Update README for failFast option - [[ref]]([ref])
- Allow to suppress StringLiteralDuplication on class level - closes [ref] - [[ref]]([ref])
- Restrict Postfix operators to ++ and -- - closes [ref] - [[ref]]([ref])
- If formatting rule - [[ref]]([ref])
- README: update sample output from the tool - [[ref]]([ref])
- Remove stale rules from config files - [[ref]]([ref])
- Minor: Use toX instead of java.lang.x.parseX - [[ref]]([ref])
- Yml config test - [[ref]]([ref])
- don't report UselessPostfixExpressions on fields in return expressions - [[ref]]([ref])
- ignore "_" named variables for VariableNaming and VariableMinLength - [[ref]]([ref])
- VariableNaming and VariableMinLength: Exclude simple Underscore from Rule - [[ref]]([ref])
- Refactored all detekt-config tests - [[ref]]([ref])
- Fix for [ref] - [[ref]]([ref])
- Rule:NestedClassVisibility update - [[ref]]([ref])
- Added DetektYamlConfigTest - [[ref]]([ref])
- Redundant modifier rule - [[ref]]([ref])
- MethodNameEqualsClassName rule - [[ref]]([ref])
- reword detekt timing message and use measureTimeMillis - [[ref]]([ref])
- Processors test - [[ref]]([ref])
- Added static declaration count to ComplexInterface - [[ref]]([ref])
- Apply java-gradle-plugin to detekt-gradle-plugin - [[ref]]([ref])
- Test pattern - [ref] - [[ref]]([ref])
- correcly handle imports used in KDoc tags in UnusedImports rule - [[ref]]([ref])
- More false positive for unused imports - [[ref]]([ref])
- Enum constant parameter flagged for MagicNumber - [[ref]]([ref])
- remove default description of modifier order rule - [[ref]]([ref])
- update gradle to v4.2.1 - [[ref]]([ref])
- ModifierOrder has wrong description - [[ref]]([ref])
- update kotlin to v1.1.51 - [[ref]]([ref])
- Add AnnotationExcluder to be able to reuse exluding by annotation mechanism. - [[ref]]([ref])
- Nested class, interface or enum shouldn't be publicly visible - [[ref]]([ref])
- Nested class, interface or enum shouldn't be publicly visible - [[ref]]([ref])
- RuleProviderTest and cleanup of test-cases - [[ref]]([ref])
- Suppressing string duplication doesn't work - [[ref]]([ref])
- Complexity rules: ComplexInterface + MethodOverloading - [[ref]]([ref])
- Fixed [ref] - false-positive for UseDataClass rule - [[ref]]([ref])
- Config refactoring - [[ref]]([ref])
- FalsePositive for UseDataClass on enum and annotation classes - [[ref]]([ref])
- DataClassContainsFunctions - allow conversion function - [[ref]]([ref])
- Exception rules modification - [[ref]]([ref])
- Update FunctionNaming regex to work for sentences - [[ref]]([ref])
- Added SerialVersionUIDInSerializableClass rule - [[ref]]([ref])
- Update "MagicNumber" to not mark "Named Arguments" as code smells - [[ref]]([ref])
- Support idea tasks also for windows - closes [ref] - [[ref]]([ref])
- IDEA inspections does not work under Windows - [[ref]]([ref])
- Use the default-config.yml as default configuration - [[ref]]([ref])
- Get warning when rule is not defined - [[ref]]([ref])
- Remove formatting module - [[ref]]([ref])
- Add .editorconfig - [[ref]]([ref])
- Add a Gitter chat badge to README.md - [[ref]]([ref])
- Correct mccabe complexity calculation - closes [ref] - [[ref]]([ref])
- Update to Gradle 4.1 - [[ref]]([ref])
- Open gitter for easier interaction with users - [[ref]]([ref])
- Fixed [ref] in ProtectedMemberInFinalClass rule - [[ref]]([ref])
- False positive ProtectedMemberInFinalClass - [[ref]]([ref])
- Ignore sealed classes for UseDataClass rule check - [[ref]]([ref])
- Use case specific descriptions in UnnecessarySuperTypeDeclaration - [[ref]]([ref])
- Loop rules - [[ref]]([ref])
- Test improvement - [[ref]]([ref])
- Add additional FileProcessListener event - [[ref]]([ref])
- Unnecessary supertype declaration - [[ref]]([ref])
- Address some IntelliJ lint & Kotlin compiler warnings - [[ref]]([ref])
- Do not flag empty functions which are meant to be overridden - [[ref]]([ref])
- Deprecate formatting - [[ref]]([ref])
- Introduce config based way of skipping certain rules for test classes - [[ref]]([ref])

See all issues at: [RC5](https://code.example.com/detekt/detekt/milestone/22)

##### Migration

- Formatting rule set was removed. Use the `detektIdeaFormat` task, KtLint or wait for the official kotlin format
tool which will be released soon (Hadi mentioned it in a reply to a tweet somewhere).
- McCabe calculation was corrected and can now be slightly higher which can result in unexpected `ComplexMethod`
findings.
- Instead of using a pattern like `.*/test/.*` to filter test sources, you can now specify a `test-pattern` inside a
configuration. This allows to turn off specific rules or rule sets for test sources.

#### RC4-3 - Second bugfix release for RC4 with a bunch of new contributed rules!

- UndocumentedPublicClass: Fix enum support - [[ref]]([ref])
- add rule to forbid certain class names - [[ref]]([ref])
- Tests are not executed anymore but skipped! - [[ref]]([ref])
- Use failfast configuration in CI - [[ref]]([ref])
- Added break and continue to unreachable code rule - [[ref]]([ref])
- A few more exception rules - [[ref]]([ref])
- Added UnnecessaryAbstractClass rule - [[ref]]([ref])
- remove spaces in default-detekt-config.yml - [[ref]]([ref])
- Advanced exception rules - [[ref]]([ref])
- Added PackageDeclaration style rule - [[ref]]([ref])
- Implement Data class rule - [[ref]]([ref])
- Feature/data class rule - [[ref]]([ref])
- Extend naming ruleset - [[ref]]([ref])
- Data class rule - [[ref]]([ref])

See all issues at: [RC4-3](https://code.example.com/detekt/detekt/milestone/21)

#### RC4-2 - Bugfix release for RC4

- Bugfix FunctionMaxLength typo - [[ref]]([ref])
- Fixed protected member report in sealed class - [[ref]]([ref])
- Renamed UselessIncrement to UselessPostfixExp - [[ref]]([ref])
- Bugfix/variable max length const - [[ref]]([ref])
- UndocumentedPublicClass: Add searchInInnerObject configuration property. - [[ref]]([ref])
- fix link to default-detekt-config.yml in migration guide for RC4 - [[ref]]([ref])

See all issues at: [RC4-2](https://code.example.com/detekt/detekt/milestone/20)

#### RC4

- Do not use reflection for toString methods - closes [ref] - [[ref]]([ref])
- Detekt Gradle Plugin breaks the Gradle properties task - [[ref]]([ref])
- Decouple KtTreeCompiler from Detektor - [ref] - [[ref]]([ref])
- fix README to mention the renamed --plugins instead of --rules - [[ref]]([ref])
- Decouple KtTreeCompiler, KtCompiler from Detektor - [[ref]]([ref])
- Reimplement thrown-/catched exception rules - [ref] - [[ref]]([ref])
- Reimplement throw-/catch-exception-rules as MultiRules - [[ref]]([ref])
- remove unnecessary parentheses in the main codebase - [[ref]]([ref])
- Added packagePattern option to config - [[ref]]([ref])
- add rule to detect Unnecessary Parentheses - [[ref]]([ref])
- PackagePattern in naming conventions - [[ref]]([ref])
- align naming patterns for enum entries in rule + default config - [[ref]]([ref])
- allow suppressing `all` - [[ref]]([ref])
- Combine all empty block rules into one multi rule - [ref] - [[ref]]([ref])
- Refactored tests and increased coverage - [[ref]]([ref])
- Refactor Naming rules and add Variable/Function length rules - [[ref]]([ref])
- Added protected member in final class rule - [[ref]]([ref])
- [Poll] Do people care about separated EmptyXXXBlock, ThrowXXX and CatchXXX rules? - [[ref]]([ref])

See all issues at: [RC4](https://code.example.com/detekt/detekt/milestone/18)

##### Migration

- CatchXXX and ThrowXXX rules were reimplemented and combined into TooGenericExceptionCatched and
TooGenericExceptionThrown rules. Own exceptions can be added to the list.
- EmptyXXXBlock rules were reimplemented and can be turned off individually
- The rule NamingConventions was reimplemented and now every case is separately configurable and new cases were added

See [default-detekt-config.yml](https://code.example.com/detekt/detekt/blob/main/detekt-core/src/main/resources/default-detekt-config.yml)

#### RC3

- Do not consider empty returns as OptionalReturnKeyword - [[ref]]([ref])
- Added % to comment-source ratio output - [[ref]]([ref])
- Add rules property for multirule - [[ref]]([ref])
- Use function instead of method in descriptions and ids of CommentOver… - [[ref]]([ref])
- update kotlin to v1.1.4 - [[ref]]([ref])
- OptionalReturnKeyword: Fails with expressions - [[ref]]([ref])
- Treat comment as non-empty block body - [[ref]]([ref])
- Added StringLiteralDuplication rule - [[ref]]([ref])
- Added naming rule for packages - [[ref]]([ref])
- Update used detekt to RC2 - [[ref]]([ref])
- Equals() smells - [[ref]]([ref])

See all issues at: [RC3](https://code.example.com/detekt/detekt/milestone/17)

##### Migration

- MagicNumber rule has now different ignore properties

#### RC2

- Remove magic numbers and other detekt issues - [[ref]]([ref])
- Ignore based on checkstyle for MagicNumber - [[ref]]([ref])
- Revert implementation configuration in cli module - [[ref]]([ref])
- Run cli on ci - [[ref]]([ref])
- Variables/Properties declaring numbers shouldn't be flagged for MagicNumber - [[ref]]([ref])
- Added UnnecessaryConversionTemporary rule - [[ref]]([ref])
- More metrics - [[ref]]([ref])
- MagicNumber rule throw report for null initialized variable - [[ref]]([ref])
- Improve build setup - [[ref]]([ref])

See all issues at: [RC2](https://code.example.com/detekt/detekt/milestone/16)

##### Migration

- Make sure to upgrade! RC2 fixes a number of MagicNumber's issues and adds properties to make this rule more configurable.

#### RC1

- Allow to override the output name of output reports - [[ref]]([ref])
- Rewrite sample project featuring processors, reports and rule sets - [[ref]]([ref])
- Update detekt-sample-ruleset - [[ref]]([ref])
- Fix input flag for standalone gradle task in README - [[ref]]([ref])
- Added rule for safe cast to config.yml - [[ref]]([ref])
- LateInitUsage: One annotation match is enough to let the property be ignored. - [[ref]]([ref])
- Exclude extensions by id or priority - [[ref]]([ref])
- Plugins & Extensions - [[ref]]([ref])
- Rule: ModifierOrder - [[ref]]([ref])
- Added metrics for packages and kt files - [[ref]]([ref])
- Added metrics for classes, methods and fields - [[ref]]([ref])
- Fix --project mention in README. - [[ref]]([ref])
- Use newest detekt with failfast profile in CI - [[ref]]([ref])
- Added rule for safe cast instead of if-else-null - [[ref]]([ref])
- Terminal Output customization - [[ref]]([ref])
- Change Main.rules to something like 'jars' or 'plugins' - [[ref]]([ref])
- FileProcessListener's should be loaded through a ServiceLoader - [[ref]]([ref])

See all issues at: [RC1](https://code.example.com/detekt/detekt/milestone/15)

##### Migration

- Attention: new `MagicNumber` and `ReturnCount` rules can let your CI fail
- Sample project now reflects all possible custom extensions to detekt, see `extensions` section in README
- `--output` points to a directory now. This is due the fact that many output reports can be generated at once
- Each `OutputReport` specifies a file name and ending. The parameter `--output-name` can be used to override the
default provided file name of the `OutputReport`. Unnecessary output reports for your project can be turned off in
the configuration.

#### M13.2

- Always use the 'main' profile as default even if 'profile' parameter set but a profile with name 'main' exists - [[ref]]([ref])
- Fix DetektGenerateConfigTask to use --input instead of --project. - [[ref]]([ref])
- Run detekt on detekt [[ref]]([ref])
- Extend UndocumentedPublicClass with searchInNestedClass, searchInInnerClass & searchInInnerInterface properties. - [[ref]]([ref])

See all issues at: [M13.2](https://code.example.com/detekt/detekt/milestone/14)

#### M13.1

- LateinitUsage: Add ignoreOnClassesPattern property. - [[ref]]([ref])
- Implement ForbiddenComment Rule. - [[ref]]([ref])
- Add Excludes to WildcardImport rule reusing logic from LateinitUsage - [[ref]]([ref])
- Excluding specific imports from the WildcardImport rule - [[ref]]([ref])
- Anonymous classes should not be checked for documentation - [[ref]]([ref])
- Provide a test case for custom rule sets - [[ref]]([ref])
- Update detekt to 1.0.0.M13 and add usedDetektVersion to gradle.properties. - [[ref]]([ref])
- Change gradle task parametr 'rulesets' to 'ruleSets' - [[ref]]([ref])
- UndocumentedPublicClass for anonymous classes - [[ref]]([ref])
- rename dept to debt - [[ref]]([ref])
- LateInitUsage: Ignore this rule in tests - [[ref]]([ref])
- change cli parameter --project (-p) to --input (-i) - [[ref]]([ref])
- Meaning of Dept - [[ref]]([ref])
- Add new line to each kotlin file. - [[ref]]([ref])
- Fix unused import false positive in kdoc - closes#201 - [[ref]]([ref])
- False positive UnusedImports - [[ref]]([ref])
- Add Tests for WildcardImport and NamingConvention rules - [[ref]]([ref])
- Allow package matching via excludeAnnotatedProperties in LateinitUsage Rule. - [[ref]]([ref])
- UndocumentedPublicClass false positive with annotations - [[ref]]([ref])
- Rule TodoComment - [[ref]]([ref])
- Rule NewlineAtEndOfFile - [[ref]]([ref])
- Fail fast approach / configuration - [[ref]]([ref])
- Rule: SpreadOperator - [[ref]]([ref])
- Not providing a detekt-closure or profile should not crash the gradle-plugin but instead just use the default profile - [[ref]]([ref])

See all issues at: [M13.1](https://code.example.com/detekt/detekt/milestone/13)

##### Migration

- Misspelled class `Dept` was renamed to `Debt`, if you using custom rule sets, please rebuild it
- CLI parameter `--project` was renamed to `--input` to match the input parameter of the gradle plugin

#### M13

- Add missing unit test for Int.reached. - [[ref]]([ref])
- Add failFast option to the configuration. - [[ref]]([ref])
- Convert single line methods to Expression Bodys. - [[ref]]([ref])
- Fix issue when default config should from the resources by the cli - [[ref]]([ref])
- Rule: SpreadOperator - [[ref]]([ref])
- Update readme, contributors, changelog, migration guide for M13 - [[ref]]([ref])
- Rule: Expression with label - [[ref]]([ref])
- Rule: Report unsafe call on nullable types - [[ref]]([ref])
- Rule: Expression with label - [[ref]]([ref])
- Rule: Report unsafe call on nullable types - [[ref]]([ref])
- Fix off by one error in Int.reached regarding SmellThreshold. - [[ref]]([ref])
- Set the group to verification on all gradle tasks. - [[ref]]([ref])
- Fix a typo in CHANGELOG.md - [[ref]]([ref])
- Update kotlin version to 1.1.3-2 - closes [ref] - [[ref]]([ref])
- Added missed brackets to repository name in readme - [[ref]]([ref])
- Rule: Find usages of forEach on Ranges - [[ref]]([ref])
- Running formatting checks without formatting the code on CI - [[ref]]([ref])
- Remove lateinit usage in Main.kt - [[ref]]([ref])
- Rule: Report forEach usages on Ranges - [[ref]]([ref])
- More descriptions to for most rules - [[ref]]([ref])
- Always show the absolute number of code smells - [[ref]]([ref])
- Use the latest version in gradle-plugin as default - [[ref]]([ref])
- Turn off auto correction for sonar analysis - [[ref]]([ref])
- Fix AppVeyor badge in `README.md` - [[ref]]([ref])
- README: Fix various issues with variables in code examples - [[ref]]([ref])
- add descriptions to rules in style, empty, exceptions - [[ref]]([ref])
- Remove lateinit in project property in Main class - [[ref]]([ref])
- Should rule providers have their own package or live in the according package - [[ref]]([ref])
- Issue descriptions for each rule (also displayed in `Detekt way` - sonar plugin) - [[ref]]([ref])

See all issues at: [M13](https://code.example.com/detekt/detekt/milestone/12)

#### M12.1 & M12.2 & M12.3 & M12.4

- Convert Kotlin source code strings to Unix line endings - [[ref]]([ref])
- Simplify reading resource files - [[ref]]([ref])
- [WIP] Windows support - [[ref]]([ref])
- M12.1 fails with "URISyntaxException: Illegal character in authority at index 7" under windows - [[ref]]([ref])
- Rule to find `lateinit` usages - [[ref]]([ref])
- Wrong link format in Changelog - [[ref]]([ref])
- Setup appveyor for windows builds - [[ref]]([ref])
- Duplicate main profile - [[ref]]([ref])
- Referring to custom detekt.yml config results in InvalidPathExceptionon Windows - [[ref]]([ref])
- MaxLineLength should allow excluding import and package statements - [[ref]]([ref])
- Rule: Prohibit usage of `lateinit` - [[ref]]([ref])
- Use the latest version in gradle-plugin as default - [[ref]]([ref])
- False positive for EmptyFunctionBlock with overridden function - [[ref]]([ref])

See all issues at: [M12.2](https://code.example.com/detekt/detekt/milestone/9)

#### M12

- Suppress for TooManyFunctions is not considered in detekt - [[ref]]([ref])
- Update documentation and migration guide for M12 - [[ref]]([ref])
- NoDocOverPublicClass always reported for objects - [[ref]]([ref])
- Script to generate release notes from milestone - [[ref]]([ref])
- Encapsulate common fields of Rule and Finding in Issue class - [[ref]]([ref])
- Separate findings logic from rule logic - [[ref]]([ref])
- Add support for composable configurations - [[ref]]([ref])
- ClassCastException: java.lang.Integer cannot be cast to java.lang.String - [[ref]]([ref])
- Baseline does not work anymore as expected due to inner restructure for the new output formats - [[ref]]([ref])
- Prevent ClassCastExceptions in Configurations - [[ref]]([ref])
- Migrate away from load() method in tests - [[ref]]([ref])
- Support any common report file format - [[ref]]([ref])
- Not all return keywords are removed when using ExpressionBodySyntax quickfix - [[ref]]([ref])
- Rule: Max line length - [[ref]]([ref])
- Rule: SingleExpression statements with multiple return paths - [[ref]]([ref])
- Allow different naming conventions for tests - [[ref]]([ref])

See all issues at: [M12](https://code.example.com/detekt/detekt/milestone/8)

##### Migration

###### CLI

- No break just extra notification that you can pass now more than one configuration file within the `--config` and `--config-resource` parameters

This allows overriding certain configuration parameters in the base configuration (left-most config)

###### Gradle Plugin

- the detekt extension is now aware of `configuration profiles`
- non default or 'main' profile, needs to be specified like `gradle detektCheck -Ddetekt.profile=[profile-name]`

Instead of writing something like

```groovy
detekt {
    version = "1.0.0.M11"
    input = "$project.projectDir/src"
    filters = '.*/test/.*'
    config = "$project.projectDir/detekt-config.yml"
    output = "$project.projectDir/output.xml"
    idea {
        path = "$userHome/.idea"
        codeStyleScheme = "$userHome/.idea/idea-code-style.xml"
        inspectionsProfile = "$userHome/.idea/inspect.xml"
        mask = "*.kt,"
    }
}
```

you have to put a `profile`-closure around the parameters

```groovy
detekt {
    profile("main") {
        version = "1.0.0.M11"
        input = "$project.projectDir/src"
        filters = '.*/test/.*'
        config = "$project.projectDir/detekt-config.yml"
        output = "$project.projectDir/output.xml"
    }
    profile("test") {
        filters = ".*/src/main/kotlin/.*"
        config = "$project.projectDir/detekt-test-config.yml"
    }
    idea {
        path = "$userHome/.idea"
        codeStyleScheme = "$userHome/.idea/idea-code-style.xml"
        inspectionsProfile = "$userHome/.idea/inspect.xml"
        mask = "*.kt,"
    }
}
```

This allows you too configure `detekt-rules` specific for each module. Also allowing to have different configurations for production or test code.

###### Renamings

- `NoDocOverPublicClass` -> `UndocumentedPublicClass`
- `NoDocOverPublicMethod` -> `UndocumentedPublicFunction`

Rename this id's in your configuration

#### M11

- False positive SpacingAfterKeyword - [[ref]]([ref])
- Embedabble compiler - [[ref]]([ref])
- Support for Android? Failed to apply plugin [id 'com.android.application'] - [[ref]]([ref])
- Add gradle task to integrate idea formatting/inspection - [[ref]]([ref])
- Crash when detekt.yml is empty - [[ref]]([ref])
- Add Support For GSK - [[ref]]([ref])
- Decouple/Rewrite/Publish smell-baseline-format - [[ref]]([ref])
- Export Config with `--generate-config` - [[ref]]([ref])
- Support indentation formatting in different formats (X spaces, x spaces for tabs etc) - [[ref]]([ref])
- NestedBlockDepth: Elif-Structure counts as two - [[ref]]([ref])
- Generate default yaml configuration on cli flag - [[ref]]([ref])
- Support @Suppress("ALL") - [[ref]]([ref])
- [WIP] Formatting rework - [[ref]]([ref])
- Rule: Expression-syntax line breaks - [[ref]]([ref])
- Rule: Expression syntax - [[ref]]([ref])
- Allow Indentation check to handle "align when multiline" option - [[ref]]([ref])
- SpacingAroundCurlyBraces throw IndexOutOfFound when determinating Location.of(node) as LineAndColumn calculation is simple wrong (of Idea?) - [[ref]]([ref])


See all issues at: [M11](https://code.example.com/detekt/detekt/milestone/5)
See all issues at: [Formatting](https://code.example.com/detekt/detekt/milestone/6)

##### Migration

- `detekt` task was renamed to `detektCheck` (gradle-plugin)
- `empty` rule set was renamed to `empty-blocks` rule set

#### M10

- detekt-gradle-plugin - [[ref]]([ref])
- experimental migration module which can migrate imports- [[ref]]([ref])
- NamingConventionViolation is now aware about backticks - [contributed by Svyatoslav Chatchenko]([ref])
- cli and core module refactorings, jcenter publishing, travis ci
- gradle-plugin version is not configurable, task configurations should be in `afterEvaluate` - [[ref]](https://code.example.com/detekt/detekt/issues/41)
- Add Contributing Guide - [[ref]](https://code.example.com/detekt/detekt/issues/37)
- NamingConventionViolation is now aware about backticks “`” - [[ref]](https://code.example.com/detekt/detekt/issues/34)

See all issues at: [M10](https://code.example.com/detekt/detekt/milestone/4)
See all issues at: [M10.1](https://code.example.com/detekt/detekt/milestones/7)

##### Migration

- `code-smell` rule set was renamed to `complexity` rule set (config)

#### M9

- Support suppressing rules (a contributor, a contributor) - [[ref]]([ref])
- Allow easier navigation in README - [[ref]]([ref])

See all issues at: [M9](https://code.example.com/detekt/detekt/milestone/2)

#### M8, M8.1

##### feature

- Introduce complexity ruleset - [[ref]]([ref])
- Provide a new screenshot showing detekt in action [[ref]]([ref])
- Update Readme/Rulesets for changes in code-smell/complexity rulesets [[ref]]([ref])
- NamingConventionViolation should allow customization [[ref]]([ref])
<!-- - Implement FeatureEnvy rule - [[ref]]([ref])  -->

##### bugs fixed

- Prevent division by zero (thx a contributor)

See all issues at: [M8](https://code.example.com/detekt/detekt/milestone/1)

#### M7

##### defect

- Remove NoElseInWhenExpression rule [[ref]]([ref])

##### feature

- As an user I want to give more weight to some rule sets than to others - [[ref]]([ref])
- Integrate debug rule set provider into cli - [[ref]]([ref])

##### feedback

- [Test] Analyze Kotlin project (30.000+ KtFiles) - [[ref]]([ref])

##### improvement

- Consider other than BodyExpression expressions inside current rules - [[ref]]([ref])

##### release

- As an user I want to get more often releases to try out the new stuff - [[ref]]([ref])
- Update to kotlin 1.0.6 - [[ref]]([ref])
- Update to kotlin 1.1.1 - [[ref]]([ref])
- Get rid of hamkrest - [[ref]]([ref])

See all issues at: [M7](https://gitlab.com/arturbosch/detekt/milestones/7)

#### M6

##### New features

- allow to fail builds on code smell thresholds (configurable), see 'Configure build failure thresholds' in README
- suppress code smells which are false positives
- generate a baseline of code smells if your project is already old and has many smells, so only new
smells are shown in analysis (see 'Code Smell baseline and ignore list' in README)

##### Improvements

- move formatting to own rule set project as formatting works great on my kotlin projects but line/column calculation
from within PsiElements is wrong (!?)
- OptionalUnit and -Semicolon should be auto correctable and moved to formatting
- show progress while waiting for the analysis

See all issues at: https://gitlab.com/arturbosch/detekt/milestones/6

#### M5

- Threat variables in object declarations as constants too - [ref]
- Normalize file content prevents some exceptions inside Psi - [ref]
- Fix an "Underestimated text length" problem inside Psi - [ref]
- Filter top level members from LargeClass and EqualsWithHashCode rules, preventing NoSuchElementExceptions - [ref]

In this milestone the goal was to fully be able to analyze the Kotlin project.
All rule sets (except formatting) successfully run now. Formatting needs some fixes
as line and column values are sometimes not correctly determined by the AST.

One idea of mine is to threat formatting as an extern rule set and only allow auto correcting
the source code without an report to skip line/column problem.

More issues: https://gitlab.com/arturbosch/detekt/milestones/5

#### M4

- Rewrite UnusedImport-rule to fix deleting infix extension function imports - [ref]
- Cli flag: --parallel to compile all kotlin files in parallel, use when your project has more than 1000+ files,
 detection is always parallel - [ref]
- Cli flag: --format (--useTabs) to allow formatting of your source code without a detekt configuration file.
All formatting rules are turned off except indentation with spaces if --useTabs is used - [ref]

More issues: https://gitlab.com/arturbosch/detekt/milestones/4

#### M3

- exceptions rule set (Too generic Exceptions thrown/catched)
- potential bugs rule set (EqualsWithHashCode, DuplicateCaseInWhen, ExplicitGarbageCollectionCall, NoElseInWhen)
- Ported formatting rules of KtLint (Credits to Shyiko)

More issues: https://gitlab.com/arturbosch/detekt/milestones/3

#### M2

- yaml configuration of rules
- empty rule set (empty block statements)
- include detekt in your projects

More issues: https://gitlab.com/arturbosch/detekt/milestones/2

#### M1

- Command line interface
- RuleSetProvider plugin system
- code smell rule set
- style rule set

More issues: https://gitlab.com/arturbosch/detekt/milestones/1
