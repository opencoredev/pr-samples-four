# Changelog

## Version 2.3: Precompilation Support

This version adds a pre-compiled mode to CLI11, which allows you to precompile
the library, saving time on incremental rebuilds, making CLI11 more competitive
on compile time with classic compiled CLI libraries. The header-only mode is
still default, and is not yet distributed via binaries.

- Add `CLI11_PRECOMPILED` as an option. [[ref]][]
- Bugfix: Include `<functional>` in `FormatterFwd` [[ref]][]
- Bugfix: Add missing `Macros.hpp` to `Error.hpp` [[ref]][]
- Bugfix: Fix subcommand callback trigger [[ref]][]
- Bugfix: Variable rename to avoid warning [[ref]][]
- Bugfix: `split_program_name` single file name error [[ref]][]
- Bugfix: Better support for min/max overrides on MSVC [[ref]][]
- Bugfix: Support MSVC 2022 [[ref]][]
- Bugfix: Support negated flag in config file [[ref]][]
- Bugfix: Better errors for some confusing config file situations [[ref]][]
- Backend: Restore coverage testing (lost with Travis CI) [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 2.3.1: Missing implementation

A function implementation was missing after the pre-compile move, missed due to
the fact we lost 100% after losing coverage checking. We are working on filling
out 100% coverage again to ensure this doesn't happen again!

- Bugfix: `App::get_option_group` implementation missing [[ref]][]
- Bugfix: Fix spacing when setting an empty footer [[ref]][]
- Bugfix: Address Klocwork static analysis checking issues [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 2.3.2: Minor maintenance

This version provides a few fixes collected over the last three months before
adding features for 2.4.

- Bugfix: Consistently use ADL for `lexical_cast`, making it easier to extend
  for custom template types [[ref]][]
- Bugfix: Tweak the parsing of files for flags with `disable_flag_override`
  [[ref]][]
- Bugfix: Handle out of bounds long long [[ref]][]
- Bugfix: Spacing of `make_description` min option output [[ref]][]
- Bugfix: Print last parsed subcommand's help message [[ref]][]
- Bugfix: Avoid floating point warning in GCC 12 [[ref]][]
- Bugfix: Fix a few gcc warnings [[ref]][]
- Backend: Max CMake tested 3.22 -> 3.24 [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 2.2: Option and Configuration Flexibility

New features include support for output of an empty vector, a summing option
policy that can be applied more broadly, and an option to validate optional
arguments to discriminate from positional arguments. A new validator to check
for files on a default path is included to allow one or more default paths for
configuration files or other file arguments. A number of bug fixes and code
cleanup for various build configurations. Clean up of some error outputs and
extension of existing capability to new types or situations.

There is a possible minor breaking change in behavior of certain types which
wrapped an integer, such as `std::atomic<int>` or `std::optional<int>` when used
in a flag. The default behavior is now as a single argument value vs. summing
all the arguments. The default summing behavior is now restricted to pure
integral types, int64_t, int, uint32_t, etc. Use the new `sum` multi option
policy to revert to the older behavior. The summing behavior on wrapper types
was not originally intended.

- Add `MultiOptionPolicy::Sum` and refactor the `add_flag` to fix a bug when
  using `std::optional<bool>` as type. [[ref]][]
- Add support for an empty vector result in TOML and as a default string.
  [[ref]][]
- Add `.validate_optional_arguments()` to support discriminating positional
  arguments from vector option arguments. [[ref]][]
- Add `CLI::FileOnDefaultPath` to check for files on a specified default path.
  [[ref]][]
- Change default value display in help messages from `=XXXX` to `[XXXXX]` to
  make it clearer. [[ref]][]
- Modify the Range Validator to support additional types and clean up the error
  output. [[ref]][]
- Bugfix: The trigger on parse modifier did not work on positional argument.s
  [[ref]][]
- Bugfix: The single header file generation was missing custom namespace
  generation. [[ref]][]
- Bugfix: Clean up File Error handling in the argument processing. [[ref]][]
- Bugfix: Fix a stack overflow error if nameless commands had fallthrough.
  [[ref]][]
- Bugfix: A subcommand callback could be executed multiple times if it was a
  member of an option group. [[ref]][]
- Bugfix: Fix an issue with vectors of multi argument types where partial
  argument sets did not result in an error. [[ref]][]
- Bugfix: Fix an issue with type the template matching on C++20 and add some CI
  builds for C++20. [[ref]][]
- Bugfix: Fix typo in C++20 detection on MSVC. [[ref]][]
- Bugfix: An issue where the detection of RTTI being disabled on certain MSVC
  platforms did not disable the use of dynamic cast calls. [[ref]][]
- Bugfix: Resolve strict-overflow warning on some GCC compilers. [[ref]][]
- Backend: Add additional tests concerning the use of aliases for option groups
  in config files. [[ref]][]
- Build: Add support for testing in meson and cleanup symbolic link generation.
  [[ref]][], [[ref]][]
- Build: Support building in WebAssembly. [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 2.1: Names and callbacks

The name restrictions for options and subcommands are now much looser, allowing
a wider variety of characters than before, even spaces can be used (use quotes
to include a space in most shells). The default configuration parser was
improved, allowing your configuration to sit in a larger file. And option
callbacks have a few new settings, allowing them to be run even if the option is
not passed, or every time the option is parsed.

- Option/subcommand name restrictions have been relaxed. Most characters are now
  allowed. [[ref]][]
- The config parser can accept streams, specify a specific section, and inline
  comment characters are supported [[ref]][]
- `force_callback` & `trigger_on_parse` added, allowing a callback to always run
  on parse even if not present or every time the option is parsed [[ref]][]
- Bugfix(cmake): Only add `CONFIGURE_DEPENDS` if CLI11 is the main project
  [[ref]][]
- Bugfix(cmake): Ensure the cmake/pkg-config files install to a arch independent
  path [[ref]][]
- Bugfix: The single header file generation was missing the include guard.
  [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 2.1.1: Quick Windows fix

- A collision with `min`/`max` macros on Windows has been fixed. [[ref]][]
- Tests pass with Boost again [[ref]][]
- Running the pre-commit hooks in development no longer requires docker for
  clang-format [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 2.1.2: Better subproject builds

- Use `main` for the main branch of the repository [[ref]][]
- Bugfix(cmake): Enforce at least C++11 when using CMake target [[ref]][]
- Build: Don't run doxygen and CTest includes if a submodule [[ref]][]
- Build: Avoid a warning on CMake 3.22 [[ref]][]
- Build: Support compiling the tests with an external copy of Catch2 [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 2.0: Simplification

This version focuses on cleaning up deprecated functionality, and some minor
default changes. The config processing is TOML compliant now. Atomics and
complex numbers are directly supported, along with other container improvements.
A new version flag option has finally been added. Subcommands are significantly
improved with new features and bugfixes for corner cases. This release contains
a lot of backend cleanup, including a complete overhaul of the testing system
and single file generation system.

- Built-in config format is TOML compliant now [[ref]][]
  - Support multiline TOML [[ref]][]
  - Support for configurable quotes [[ref]][]
  - Support short/positional options in config mode [[ref]][]
- More powerful containers, support for `%%` separator [[ref]][]
- Support atomic types [[ref]][] and complex types natively [[ref]][]
- Add a type validator `CLI::TypeValidator<TYPE>` [[ref]][]
- Add a version flag easily [[ref]][], with help message [[ref]][]
- Support `->silent()` on subcommands. [[ref]][]
- Add alias section to help for subcommands [[ref]][]
- Allow quotes to specify a program name [[ref]][]
- Backend: redesigned MakeSingleFiles to have a higher level of manual control,
  to support future features. [[ref]][]
- Backend: moved testing from GTest to Catch2 [[ref]][]
- Bugfix: avoid duplicated and missed calls to the final callback [[ref]][]
- Bugfix: support embedded newlines in more places [[ref]][]
- Bugfix: avoid listing helpall as a required flag [[ref]][]
- Bugfix: avoid a clash with WINDOWS define [[ref]][]
- Bugfix: the help flag didn't get processed when a config file was required
  [[ref]][]
- Bugfix: fix description of non-configurable subcommands in config [[ref]][]
- Build: support pkg-config [[ref]][]

> ### Converting from CLI11 1.9
>
> - Removed deprecated set commands, use validators instead. [[ref]][]
> - The final "defaulted" bool has been removed, use `->capture_default_str()`
>   instead. Use `app.option_defaults()->always_capture_default()` to set this
>   for all future options. [[ref]][]
> - Use `add_option` on a complex number instead of `add_complex`, which has
>   been removed.

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 1.9: Config files and cleanup

Config file handling was revamped to fix common issues, and now supports reading
[TOML](https://github.com/toml-lang/toml).

Adding options is significantly more powerful with support for things like
`std::tuple` and `std::array`, including with transforms. Several new
configuration options were added to facilitate a wider variety of apps. GCC 4.7
is no longer supported.

- Config files refactored, supports TOML (may become default output in 2.0)
  [[ref]][]
- Added two template parameter form of `add_option`, allowing `std::optional` to
  be supported without a special import [[ref]][]
- `string_view` now supported in reasonable places [[ref]][], [[ref]][]
- `immediate_callback`, `final_callback`, and `parse_complete_callback` added to
  support controlling the App callback order [[ref]][], [[ref]][]
- Multiple positional arguments maintain order if `positionals_at_end` is set.
  [[ref]][]
- Pair/tuple/array now supported, and validators indexed to specific components
  in the objects [[ref]][], [[ref]][]
- Footer callbacks supported [[ref]][]
- Subcommands now support needs (including nameless subcommands) [[ref]][]
- More flexible type size, more useful `add_complex` [[ref]][], [[ref]][]
- Added new validators `CLI::NonNegativeNumber` and `CLI::PositiveNumber`
  [[ref]][]
- Transform now supports arrays [[ref]][]
- Option groups can be hidden [[ref]][]
- Add `CLI::deprecate_option` and `CLI::retire_option` functions [[ref]][]
- More flexible and safer Option `default_val` [[ref]][]
- Backend: Cleaner type traits [[ref]][]
- Backend: File checking updates [[ref]][]
- Backend: Using pre-commit to format, checked in GitHub Actions [[ref]][]
- Backend: Clang-tidy checked again, CMake option now `CL11_CLANG_TIDY` [[ref]][]
- Backend: Warning cleanup, more checks from klocwork [[ref]][], Effective C++
  [[ref]][], clang-tidy [[ref]][], CUDA NVCC [[ref]][], cross compile [[ref]][],
  sign conversion [[ref]][], and cpplint [[ref]][]
- Docs: CLI11 Tutorial now hosted in the same repository [[ref]][], [[ref]][],
  [[ref]][]
- Bugfix: Fixed undefined behavior in `checked_multiply` [[ref]][]
- Bugfix: `->check()` was adding the name to the wrong validator [[ref]][]
- Bugfix: Resetting config option works properly [[ref]][]
- Bugfix: Hidden flags were showing up in error printout [[ref]][]
- Bugfix: Enum conversion no longer broken if stream operator added [[ref]][]
- Build: The meson build system supported [[ref]][]
- Build: GCC 4.7 is no longer supported, due mostly to GoogleTest. GCC 4.8+ is
  now required. [[ref]][]
- Build: Restructured significant portions of CMake build system [[ref]][]

> ### Converting from CLI11 1.8
>
> - Some deprecated methods dropped
>   - `add_set*` should be replaced with `->check`/`->transform` and
>     `CLI::IsMember` since 1.8
>   - `get_defaultval` was replaced by `get_default_str` in 1.8
> - The true/false 4th argument to `add_option` is expected to be removed in
>   2.0, use `->capture_default_str()` since 1.8

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 1.9.1: Backporting fixes

This is a patch version that backports fixes from the development of 2.0.

- Support relative inclusion [[ref]][]
- Fix cases where spaces in paths could break CMake support [[ref]][]
- Fix an issue with string conversion [[ref]][]
- Cross-compiling improvement for Conan.io [[ref]][]
- Fix option group default propagation [[ref]][]
- Fix for C++20 [[ref]][]
- Support compiling with RTTI off [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 1.8: Transformers, default strings, and flags

Set handling has been completely replaced by a new backend that works as a
Validator or Transformer. This provides a single interface instead of the 16
different functions in App. It also allows ordered collections to be used,
custom functions for filtering, and better help and error messages. You can also
use a collection of pairs (like `std::map`) to transform the match into an
output. Also new are inverted flags, which can cancel or reduce the count of
flags, and can also support general flag types. A new `add_option_fn` lets you
more easily program CLI11 options with the types you choose. Vector options now
support a custom separator. Apps can now be composed with unnamed subcommand
support. The final bool "defaults" flag when creating options has been replaced
by `->capture_default_str()` (ending an old limitation in construction made this
possible); the old method is still available but may be removed in future
versions.

- Replaced default help capture: `.add_option("name", value, "", True)` becomes
  `.add_option("name", value)->capture_default_str()` [[ref]][]
- Added `.always_capture_default()` [[ref]][]
- New `CLI::IsMember` validator replaces set validation [[ref]][]
- `IsMember` also supports container of pairs, transform allows modification of
  result [[ref]][]
- Added new Transformers, `CLI::AsNumberWithUnit` and `CLI::AsSizeValue`
  [[ref]][]
- Much more powerful flags with different values [[ref]][], general types
  [[ref]][]
- `add_option` now supports bool due to unified bool handling [[ref]][]
- Support for composable unnamed subcommands [[ref]][]
- Reparsing is better supported with `.remaining_for_passthrough()` [[ref]][]
- Custom vector separator using `->delimiter(char)` [[ref]][], [[ref]][], [[ref]][]
- Validators added for IP4 addresses and positive numbers [[ref]][] and numbers
  [[ref]][]
- Minimum required Boost for optional Optionals has been corrected to 1.61
  [[ref]][]
- Positionals can stop options from being parsed with `app.positionals_at_end()`
  [[ref]][]
- Added `validate_positionals` [[ref]][]
- Positional parsing is much more powerful [[ref]][], duplicates supported
  [[ref]][]
- Validators can be negated with `!` [[ref]][], and now handle tname functions
  [[ref]][]
- Better enum support and streaming helper [[ref]][] and [[ref]][]
- Cleanup for shadow warnings [[ref]][]
- Better alignment on multiline descriptions [[ref]][]
- Better support for aarch64 [[ref]][]
- Respect `BUILD_TESTING` only if CLI11 is the main project; otherwise,
  `CLI11_TESTING` must be used [[ref]][]
- Drop auto-detection of experimental optional and boost::optional; must be
  enabled explicitly (too fragile) [[ref]][] [[ref]][]

> ### Converting from CLI11 1.7
>
> - `.add_option(..., true)` should be replaced by
>   `.add_option(...)->capture_default_str()` or
>   `app.option_defaults()->always_capture_default()` can be used
> - `app.add_set("--name", value, {"choice1", "choice2"})` should become
>   `app.add_option("--name", value)->check(CLI::IsMember({"choice1", "choice2"}))`
> - The `_ignore_case` version of this can be replaced by adding
>   `CLI::ignore_case` to the argument list in `IsMember`
> - The `_ignore_underscore` version of this can be replaced by adding
>   `CLI::ignore_underscore` to the argument list in `IsMember`
> - The `_ignore_case_underscore` version of this can be replaced by adding both
>   functions listed above to the argument list in `IsMember`
> - If you want an exact match to the original choice after one of the modifier
>   functions matches, use `->transform` instead of `->check`
> - The `_mutable` versions of this can be replaced by passing a pointer or
>   shared pointer into `IsMember`
> - An error with sets now produces a `ValidationError` instead of a
>   `ConversionError`

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 1.7: Parse breakup

The parsing procedure now maps much more sensibly to complex, nested subcommand
structures. Each phase of the parsing happens on all subcommands before moving
on with the next phase of the parse. This allows several features, like required
environment variables, to work properly even through subcommand boundaries.
Passing the same subcommand multiple times is better supported. Several new
features were added as well, including Windows style option support, parsing
strings directly, and ignoring underscores in names. Adding a set that you plan
to change later must now be done with `add_mutable_set`.

- Support Windows style options with `->allow_windows_style_options`. [[ref]][]
  On by default on Windows. [[ref]][]
- Added `parse(string)` to split up and parse a command-line style string
  directly. [[ref]][]
- Added `ignore_underscore` and related functions, to ignore underscores when
  matching names. [[ref]][]
- The default INI Config will now add quotes to strings with spaces [[ref]][]
- The default message now will mention the help-all flag also if present
  [[ref]][]
- Added `->description` to set Option descriptions [[ref]][]
- Mutating sets (introduced in Version 1.6) now have a clear add method,
  `add_mutable_set*`, since the set reference should not expire [[ref]][]
- Subcommands now track how many times they were parsed in a parsing process.
  `count()` with no arguments will return the number of times a subcommand was
  encountered. [[ref]][]
- Parsing is now done in phases: `shortcurcuits`, `ini`, `env`, `callbacks`, and
  `requirements`; all subcommands complete a phase before moving on. [[ref]][]
- Calling parse multiple times is now officially supported without `clear`
  (automatic). [[ref]][]
- Dropped the mostly undocumented `short_circuit` property, as help flag parsing
  is a bit more complex, and the default callback behavior of options now works
  properly. [[ref]][]
- Use the standard `BUILD_TESTING` over `CLI11_TESTING` if defined [[ref]][]
- Cleanup warnings [[ref]][]
- Remove deprecated names: `set_footer`, `set_name`, `set_callback`, and
  `set_type_name`. Use without the `set_` instead. [[ref]][]

> ### Converting from CLI11 1.6
>
> - `->short_circuit()` is no longer needed, just remove it if you were using
>   it - raising an exception will happen in the proper place now without it.
> - `->add_set*` becomes `->add_mutable_set*` if you were using the editable set
>   feature
> - `footer`, `name`, `callback`, and `type_name` must be used instead of the
>   `set_*` versions (deprecated previously).

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 1.7.1: Quick patch

This version provides a quick patch for a (correct) warning from GCC 8 for the
windows options code.

- Fix for Windows style option parsing [[ref]][]
- Improve `add_subcommand` when throwing an exception [[ref]][]
- Better metadata for Conan package [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 1.6: Formatting help

Added a new formatting system [[ref]][]. You can now set the formatter on Apps.
This has also simplified the internals of Apps and Options a bit by separating
most formatting code.

- Added `CLI::Formatter` and `formatter` slot for apps, inherited.
- `FormatterBase` is the minimum required.
- `FormatterLambda` provides for the easy addition of an arbitrary function.
- Added `help_all` support (not added by default).

Changes to the help system (most normal users will not notice this):

- Renamed `single_name` to `get_name(false, false)` (the default).
- The old `get_name()` is now `get_name(false, true)`.
- The old `get_pname()` is now `get_name(true, false)`.
- Removed `help_*` functions.
- Protected function `_has_help_positional` removed.
- `format_help` can now be chained.
- Added getters for the missing parts of options (help no longer uses any
  private parts).
- Help flags now use new `short_circuit` property to simplify parsing. [[ref]][]

New for Config file reading and writing [[ref]][]:

- Overridable, bidirectional Config.
- ConfigINI provided and used by default.
- Renamed ini to config in many places.
- Has `config_formatter()` and `get_config_formatter()`.
- Dropped prefix argument from `config_to_str`.
- Added `ConfigItem`.
- Added an example of a custom config format using [nlohmann/json][]. [[ref]][]

Validators are now much more powerful [[ref]][], all built in validators upgraded
to the new form:

- A subclass of `CLI::Validator` is now also accepted.
- They now can set the type name to things like `PATH` and `INT in [1-4]`.
- Validators can be combined with `&` and `|`.
- Old form simple validators are still accepted.

Other changes:

- Fixing `parse(args)`'s `args` setting and ordering after parse. [[ref]][]
- Replaced `set_custom_option` with `type_name` and `type_size` instead of
  `set_custom_option`. Methods return `this`. [[ref]][]
- Dropped `set_` on Option's `type_name`, `default_str`, and `default_val`.
  [[ref]][]
- Removed `set_` from App's `failure_message`, `footer`, `callback`, and `name`.
  [[ref]][]
- Fixed support `N<-1` for `type_size`. [[ref]][]
- Added `->each()` to make adding custom callbacks easier. [[ref]][]
- Allow empty options `add_option("-n",{})` to be edited later with `each`
  [[ref]][]
- Added filter argument to `get_subcommands`, `get_options`; use empty filter
  `{}` to avoid filtering.
- Added `get_groups()` to get groups.
- Better support for manual options with `get_option`, `set_results`, and
  `empty`. [[ref]][]
- `lname` and `sname` have getters, added `const get_parent`. [[ref]][]
- Using `add_set` will now capture L-values for sets, allowing further
  modification. [[ref]][]
- Dropped duplicate way to run `get_type_name` (`get_typeval`).
- Removed `requires` in favor of `needs` (deprecated in last version). [[ref]][]
- Const added to argv. [[ref]][]

Backend and testing changes:

- Internally, `type_name` is now a lambda function; for sets, this reads the set
  live. [[ref]][]
- Cleaner tests without `app.reset()` (and `reset` is now `clear`). [[ref]][]
- Better CMake policy handling. [[ref]][]
- Includes are properly sorted. [[ref]][]
- Testing (only) now uses submodules. [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[nlohmann/json]: https://github.com/nlohmann/json

### Version 1.6.1: Platform fixes

This version provides a few fixes for special cases, such as mixing with
`Windows.h` and better defaults for systems like Hunter. The one new feature is
the ability to produce "branded" single file output for providing custom
namespaces or custom macro names.

- Added fix and test for including Windows.h [[ref]][]
- No longer build single file by default if main project, supports systems stuck
  on Python 2.6 [[ref]][], [[ref]][]
- Branding support for single file output [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 1.6.2: Help-all

This version fixes some formatting bugs with help-all. It also adds fixes for
several warnings, including an experimental optional error on Clang 7. Several
smaller fixes.

- Fixed help-all formatting [[ref]][]
  - Printing help-all on nested command now fixed (App)
  - Missing space after help-all restored (Default formatter)
  - More detail printed on help all (Default formatter)
  - Help-all subcommands get indented with inner blank lines removed (Default
    formatter)
  - `detail::find_and_replace` added to utilities
- Fixed CMake install as subproject with `CLI11_INSTALL` flag. [[ref]][]
- Fixed warning about local variable hiding class member with MSVC [[ref]][]
- Fixed compile error with default settings on Clang 7 and libc++ [[ref]][]
- Fixed special case of `--help` on subcommands (general fix planned for 1.7)
  [[ref]][]
- Removing an option with links [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 1.5: Optionals

This version introduced support for optionals, along with clarification and
examples of custom conversion overloads. Enums now have been dropped from the
automatic conversion system, allowing explicit protection for out-of-range ints
(or a completely custom conversion). This version has some internal cleanup and
improved support for the newest compilers. Several bugs were fixed, as well.

Note: This is the final release with `requires`, please switch to `needs`.

- Fix unlimited short options eating two values before checking for positionals
  when no space present [[ref]][]
- Symmetric exclude text when excluding options, exclude can be called multiple
  times [[ref]][]
- Support for `std::optional`, `std::experimental::optional`, and
  `boost::optional` added if `__has_include` is supported [[ref]][]
- All macros/CMake variables now start with `CLI11_` instead of just `CLI_`
  [[ref]][]
- The internal stream was not being cleared before use in some cases. Fixed.
  [[ref]][]
- Using an enum now requires explicit conversion overload [[ref]][]
- The separator `--` now is removed when it ends unlimited arguments [[ref]][]

Other, non-user facing changes:

- Added `Macros.hpp` with better C++ mode discovery [[ref]][]
- Deprecated macros added for all platforms
- C++17 is now tested on supported platforms [[ref]][]
- Informational printout now added to CTest [[ref]][]
- Better single file generation [[ref]][]
- Added support for GTest on MSVC 2017 (but not in C++17 mode, will need next
  version of GTest)
- Types now have a specific size, separate from the expected number - cleaner
  and more powerful internally [[ref]][]
- Examples now run as part of testing [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 1.5.1: Access

This patch release adds better access to the App programmatically, to assist
with writing custom converters to other formats. It also improves the help
output, and uses a new feature in CLI11 1.5 to fix an old "quirk" in the way
unlimited options and positionals interact.

- Make mixing unlimited positionals and options more intuitive [[ref]][]
- Add missing getters `get_options` and `get_description` to App [[ref]][]
- The app name now can be set, and will override the auto name if present
  [[ref]][]
- Add `(REQUIRED)` for required options [[ref]][]
- Print simple name for Needs/Excludes [[ref]][]
- Use Needs instead of Requires in help print [[ref]][]
- Groups now are listed in the original definition order [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

### Version 1.5.2: LICENSE in single header mode

This is a quick patch release that makes LICENSE part of the single header file,
making it easier to include. Minor cleanup from codacy. No significant code
changes from 1.5.1.

### Version 1.5.3: Compiler compatibility

This version fixes older AppleClang compilers by removing the optimization for
casting. The minimum version of Boost Optional supported has been clarified to
be 1.58. CUDA 7.0 NVCC is now supported.

### Version 1.5.4: Optionals

This version fixes the optional search in the single file version; some macros
were not yet defined when it did the search. You can define the
`CLI11_*_OPTIONAL` macros to 0 if needed to eliminate the search.

## Version 1.4: More feedback

This version adds lots of smaller fixes and additions after the refactor in
version 1.3. More ways to download and use CLI11 in CMake have been added. INI
files have improved support.

- Lexical cast is now more strict than before [[ref]][] and fails on overflow
  [[ref]][]
- Added `get_parent()` to access the parent from a subcommand
- Added `ExistingPath` validator [[ref]][]
- `app.allow_ini_extras()` added to allow extras in INI files [[ref]][]
- Multiline INI comments now supported
- Descriptions can now be written with `config_to_str` [[ref]][]
- Double printing of error message fixed [[ref]][]
- Renamed `requires` to `needs` to avoid C++20 keyword [[ref]][], [[ref]][]
- MakeSingleHeader now works if outside of git [[ref]][]
- Adding install support for CMake [[ref]][], improved support for `find_package`
  [[ref]][], [[ref]][]
- Added support for Conan.io [[ref]][]

[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

## Version 1.3: Refactor

This version focused on refactoring several key systems to ensure correct
behavior in the interaction of different settings. Most caveats about features
only working on the main App have been addressed, and extra arguments have been
reworked. Inheritance of defaults makes configuring CLI11 much easier without
having to subclass. Policies add new ways to handle multiple arguments to match
your favorite CLI programs. Error messages and help messages are better and more
flexible. Several bugs and odd behaviors in the parser have been fixed.

- Added a version macro, `CLI11_VERSION`, along with `*_MAJOR`, `*_MINOR`, and
  `*_PATCH`, for programmatic access to the version.
- Reworked the way defaults are set and inherited; explicit control given to
  user with `->option_defaults()`
  [[ref]]([ref])
- Hidden options now are based on an empty group name, instead of special
  "hidden" keyword [[ref]]([ref])
- `parse` no longer returns (so `CLI11_PARSE` is always usable)
  [[ref]]([ref])
- Added `remaining()` and `remaining_size()`
  [[ref]]([ref])
- `allow_extras` and `prefix_command` are now valid on subcommands
  [[ref]]([ref])
- Added `take_last` to only take last value passed
  [[ref]]([ref])
- Added `multi_option_policy` and shortcuts to provide more control than just a
  take last policy [[ref]]([ref])
- More detailed error messages in a few cases
  [[ref]]([ref])
- Footers can be added to help [[ref]]([ref])
- Help flags are easier to customize
  [[ref]]([ref])
- Subcommand now support groups [[ref]]([ref])
- `CLI::RuntimeError` added, for easy exit with error codes
  [[ref]]([ref])
- The clang-format script is now no longer "hidden"
  [[ref]]([ref])
- The order is now preserved for subcommands (list and callbacks)
  [[ref]]([ref])
- Tests now run individually, utilizing CMake 3.10 additions if possible
  [[ref]]([ref])
- Failure messages are now customizable, with a shorter default
  [[ref]]([ref])
- Some improvements to error codes
  [[ref]]([ref])
- `require_subcommand` now offers a two-argument form and negative values on the
  one-argument form are more useful
  [[ref]]([ref])
- Subcommands no longer match after the max required number is obtained
  [[ref]]([ref])
- Unlimited options no longer prioritize over remaining/unlimited positionals
  [[ref]]([ref])
- Added `->transform` which modifies the string parsed
  [[ref]]([ref])
- Changed of API in validators to `void(std::string &)` (const for users),
  throwing providing nicer errors
  [[ref]]([ref])
- Added `CLI::ArgumentMismatch` [[ref]]([ref])
  and fixed missing failure if one arg expected
  [[ref]]([ref])
- Support for minimum unlimited expected arguments
  [[ref]]([ref])
- Single internal arg parse function
  [[ref]]([ref])
- Allow options to be disabled from INI file, rename `add_config` to
  `set_config` [[ref]]([ref])

> ### Converting from CLI11 1.2
>
> - `app.parse` no longer returns a vector. Instead, use `app.remaining(true)`.
> - `"hidden"` is no longer a special group name, instead use `""`
> - Validators API has changed to return an error string; use `.empty()` to get
>   the old bool back
> - Use `.set_help_flag` instead of accessing the help pointer directly
>   (discouraged, but not removed yet)
> - `add_config` has been renamed to `set_config`
> - Errors thrown in some cases are slightly more specific

## Version 1.2: Stability

This release focuses on making CLI11 behave properly in corner cases, and with
config files on the command line. This includes fixes for a variety of reported
issues. A few features were added to make life easier, as well; such as a new
flag callback and a macro for the parse command.

- Added functional form of flag
  [[ref]]([ref]), automatic on C++14
- Fixed Config file search if passed on command line
  [[ref]]([ref])
- Added `CLI11_PARSE(app, argc, argv)` macro for simple parse commands (does not
  support returning arg)
- The name string can now contain spaces around commas
  [[ref]]([ref])
- `set_default_str` now only sets string, and `set_default_val` will evaluate
  the default string given [[ref]]([ref])
- Required positionals now take priority over subcommands
  [[ref]]([ref])
- Extra requirements enforced by Travis

## Version 1.1: Feedback

This release incorporates feedback from the release announcement. The examples
are slowly being expanded, some corner cases improved, and some new
functionality for tricky parsing situations.

- Added simple support for enumerations, allow non-printable objects
  [[ref]]([ref])
- Added `app.parse_order()` with original parse order
  ([[ref]]([ref]),
  [[ref]]([ref]))
- Added `prefix_command()`, which is like `allow_extras` but instantly stops and
  returns. ([[ref]]([ref]),
  [[ref]]([ref]))
- Removed Windows warning ([[ref]]([ref]),
  [[ref]]([ref]))
- Some improvements to CMake, detect Python and no dependencies on Python 2
  (like Python 3) ([[ref]]([ref]),
  [[ref]]([ref]))

## Version 1.0: Official release

This is the first stable release for CLI11. Future releases will try to remain
backward compatible and will follow semantic versioning if possible. There were
a few small changes since version 0.9:

- Cleanup using `clang-tidy` and `clang-format`
- Small improvements to Timers, easier to subclass Error
- Move to 3-Clause BSD license

## Version 0.9: Polish

This release focused on cleaning up the most exotic compiler warnings, fixing a
few oddities of the config parser, and added a more natural method to check
subcommands.

- Better CMake named target (CLI11)
- More warnings added, fixed
- Ini output now includes `=false` when `default_also` is true
- Ini no longer lists the help pointer
- Added test for inclusion in multiple files and linking, fixed issues (rarely
  needed for CLI, but nice for tools)
- Support for complex numbers
- Subcommands now test true/false directly or with `->parsed()`, cleaner parse

## Version 0.8: CLIUtils

This release moved the repository to the CLIUtils main organization.

- Moved to CLIUtils on GitHub
- Fixed docs build and a few links

## Version 0.7: Code coverage 100%

Lots of small bugs fixed when adding code coverage, better in edge cases. Much
more powerful ini support.

- Allow comments in ini files (lines starting with `;`)
- Ini files support flags, vectors, subcommands
- Added CodeCov code coverage reports
- Lots of small bugfixes related to adding tests to increase coverage to 100%
- Error handling now uses scoped enum in errors
- Reparsing rules changed a little to accommodate Ini files. Callbacks are now
  called when parsing INI, and reset any time results are added.
- Adding extra utilities in full version only, `Timer` (not needed for parsing,
  but useful for general CLI applications).
- Better support for custom `add_options` like functions.

## Version 0.6: Cleanup

Lots of cleanup and docs additions made it into this release. Parsing is simpler
and more robust; fall through option added and works as expected; much more
consistent variable names internally.

- Simplified parsing to use `vector<string>` only
- Fixed fallthrough, made it optional as well (default: off): `.fallthrough()`.
- Added string versions of `->requires()` and `->excludes()` for consistency.
- Renamed protected members for internal consistency, grouped docs.
- Added the ability to add a number to `.require_subcommand()`.

## Version 0.5: Windows support

- Allow `Hidden` options.
- Throw `OptionAlreadyAdded` errors for matching subcommands or options, with
  ignore-case included, tests
- `->ignore_case()` added to subcommands, options, and `add_set_ignore_case`.
  Subcommands inherit setting from parent App on creation.
- Subcommands now can be "chained", that is, left over arguments can now include
  subcommands that then get parsed. Subcommands are now a list
  (`get_subcommands`). Added `got_subcommand(App_or_name)` to check for
  subcommands.
- Added `.allow_extras()` to disable error on failure. Parse returns a vector of
  leftover options. Renamed error to `ExtrasError`, and now triggers on extra
  options too.
- Added `require_subcommand` to `App`, to simplify forcing subcommands. Do
  **not** do `add_subcommand()->require_subcommand`, since that is the
  subcommand, not the main `App`.
- Added printout of ini file text given parsed options, skips flags.
- Support for quotes and spaces in ini files
- Fixes to allow support for Windows (added Appveyor) (Uses `-`, not `/` syntax)

## Version 0.4: Ini support

- Updates to help print
- Removed `run`, please use `parse` unless you subclass and add it
- Supports ini files mixed with command line, tested
- Added Range for further Plumbum compatibility
- Added function to print out ini file

## Version 0.3: Plumbum compatibility

- Added `->requires`, `->excludes`, and `->envname` from
  [Plumbum](http://plumbum.readthedocs.io/en/latest/)
- Supports `->mandatory` from Plumbum
- More tests for help strings, improvements in formatting
- Support type and set syntax in positionals help strings
- Added help groups, with `->group("name")` syntax
- Added initial support for ini file reading with `add_config` option.
- Supports GCC 4.7 again
- Clang 3.5 now required for tests due to googlemock usage, 3.4 should still
  work otherwise
- Changes `setup` for an explicit help bool in constructor/`add_subcommand`

## Version 0.2: Leaner and meaner

- Moved to simpler syntax, where `Option` pointers are returned and operated on
- Removed `make_` style options
- Simplified Validators, now only requires `->check(function)`
- Removed Combiners
- Fixed pointers to Options, stored in `unique_ptr` now
- Added `Option_p` and `App_p`, mostly for internal use
- Startup sequence, including help flag, can be modified by subclasses

## Version 0.1: First release

First release before major cleanup. Still has make syntax and combiners; very
clever syntax but not the best or most commonly expected way to work.
