# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

<!-- markdownlint-disable MD024 -->
<!-- markdownlint-disable MD004 -->

## [9.3.0] (2022-05-28)

### Added

- `.summary()` for a short summary to use instead of description when listing subcommands in help ([[ref]])
- `Option.implies()` to set other option values when the option is specified ([[ref]])
- updated Chinese README with 9.x changes ([[ref]])

### Fixed

- TypeScript: add `string[]` to `.options()` default value parameter type for use with variadic options ([[ref]])

### Deprecated

- multi-character short option flag (e.g. `-ws`) ([[ref]])

## [9.2.0] (2022-04-15)

### Added

- conditional export of 'types' for upcoming TypeScript module resolution ([[ref]])
- example file showing two ways to add global options to subcommands ([[ref]])

### Fixed

- detect option conflicts in parent commands of called subcommand ([[ref]])

### Changed

- replace deprecated `String.prototype.substr` ([[ref]])

## [9.1.0] (2022-03-19)

### Added

- Option `.conflicts()` to set conflicting options which can not be specified together ([[ref]])
- (developer) CodeQL configuration for GitHub Actions ([[ref]])

## [9.0.0] (2022-01-28)

### Added

- simpler ECMAScript import ([[ref]])
- Option.preset() allows specifying value/arg for option when used without option-argument (especially optional, but also boolean option) ([[ref]])
- `.executableDir()` for custom search for subcommands ([[ref]])
- throw with helpful message if pass `Option` to `.option()` or `.requiredOption()` ([[ref]])
- .`error()` for generating errors from client code just like Commander generated errors, with support for  `.configureOutput()`, `.exitOverride()`, and `.showHelpAfterError()` ([[ref]])
- `.optsWithGlobals()` to return merged local and global options ([[ref]])

### Changed

- *Breaking:* Commander 9 requires Node.js v12.20.0 or higher
- update package-lock.json to lockfile@2 format ([[ref]])
- `showSuggestionAfterError` is now on by default ([[ref]])
- *Breaking:* default value specified for boolean option now always used as default value (see .preset() to match some previous behaviours) ([[ref]])
- default value for boolean option only shown in help if true/false ([[ref]])
- use command name as prefix for subcommand stand-alone executable name (with fallback to script name for backwards compatibility) ([[ref]])
- allow absolute path with `executableFile` ([[ref]])
- removed restriction that nested subcommands must specify `executableFile` ([[ref]])
- TypeScript: allow passing readonly string array to `.choices()` [([ref])]
- TypeScript: allow passing readonly string array to `.parse()`, `.parseAsync()`, `.aliases()` [([ref])]

### Fixed

- option with optional argument not supplied on command line now works when option already has a value, whether from default value or from previous arguments ([[ref]])

### Removed

- *Breaking:* removed internal fallback to `require.main.filename` when script not known from arguments passed to `.parse()` (can supply details using `.name()`, and `.executableDir()` or `executableFile`) ([[ref]])


## [9.0.0-1] (2022-01-15)

(Released in 9.0.0)

## [9.0.0-0] (2021-12-22)

(Released in 9.0.0)

## [8.3.0] (2021-10-22)

### Added

- `.getOptionValueSource()` and `.setOptionValueWithSource()`, where expected values for source are one of 'default', 'env', 'config', 'cli' ([[ref]])

### Deprecated

- `.command('*')`, use default command instead ([[ref]])
- `on('command:*')`, use `.showSuggestionAfterError()` instead ([[ref]])

## [8.2.0] (2021-09-10)

### Added

- `.showSuggestionAfterError()` to show suggestions after unknown command or unknown option ([[ref]])
- add `Option` support for values from environment variables using `.env()` ([[ref]])

### Changed

- show error for unknown global option before subcommand (rather than just help) ([[ref]])

### Removed

- TypeScript declaration of unimplemented `Option` method `argumentRejected`

## [8.1.0] (2021-07-27)

### Added

- `.copyInheritedSettings()` ([[ref]])
- update Chinese translations of documentation for Commander v8 ([[ref]])
- `Argument` methods for `.argRequired()` and `.argOptional()` ([[ref]])

## [8.0.0] (2021-06-25)

### Added

- `.argument(name, description)` for adding command-arguments ([[ref]])
  - supports default value for optional command-arguments ([[ref]])
  - supports custom processing function ([[ref]])
- `.createArgument()` factory method ([[ref]])
- `.addArgument()` ([[ref]])
- `Argument` supports `.choices()` ([[ref]])
- `.showHelpAfterError()` to display full help or a custom message after an error ([[ref]])
- `.hook()` with support for `'preAction'` and `'postAction'` callbacks ([[ref]])
- client typing of `.opts()` return type using TypeScript generics ([[ref]])
- the number of command-arguments is checked for programs without an action handler ([[ref]])
- `.getOptionValue()` and `.setOptionValue()` ([[ref]])

### Changed

- refactor and simplify TypeScript declarations (with no default export) ([[ref]])
- `.parseAsync()` is now declared as `async` ([[ref]])
- *Breaking:* `Help` method `.visibleArguments()` returns array of `Argument` ([[ref]])
- *Breaking:* Commander 8 requires Node.js 12 or higher ([[ref]])
- *Breaking:* `CommanderError` code `commander.invalidOptionArgument` renamed `commander.invalidArgument` ([[ref]])
- *Breaking:* TypeScript declaration for `.addTextHelp()` callback no longer allows result of `undefined`, now just `string` ([[ref]])
- refactor `index.tab` into a file per class ([[ref]])
- remove help suggestion from "unknown command" error message (see `.showHelpAfteError()`) ([[ref]])
- `Command` property `.arg` initialised to empty array (was previously undefined) ([[ref]])
- update dependencies

### Deprecated

- second parameter of `cmd.description(desc, argDescriptions)` for adding argument descriptions ([[ref]])
  - (use new `.argument(name, description)` instead)
- `InvalidOptionArgumentError` (replaced by `InvalidArgumentError`) ([[ref]])

### Removed

- *Breaking:* TypeScript declaration for default export of global `Command` object ([[ref]])
  - (still available as named `program` export)

### Migration Tips

If you have a simple program without an action handler, you will now get an error if
there are missing command-arguments.

```js
program
  .option('-d, --debug')
  .arguments('<file>');
program.parse();
```

```sh
$ node trivial.js 
error: missing required argument 'file'
```

If you want to show the help in this situation, you could check the arguments before parsing:

```js
if (process.argv.length === 2)
  program.help();
program.parse();
```

Or, you might choose to show the help after any user error:

```js
program.showHelpAfterError();
```

## [8.0.0-2] (2021-06-06)

(Released in 8.0.0)

## [8.0.0-1] (2021-05-30)

(Released in 8.0.0)

## [8.0.0-0] (2021-05-23)

(Released in 8.0.0)

## [7.2.0] (2021-03-22)

### Added

- TypeScript typing for `parent` property on `Command` ([[ref]])
- TypeScript typing for `.attributeName()` on `Option` ([[ref]])
- support information in package ([[ref]])

### Changed

- improvements to error messages, README, and tests
- update dependencies

## [7.1.0] (2021-02-15)

### Added

- support for named imports from ECMAScript modules ([[ref]])
- add `.cjs` to list of expected script file extensions ([[ref]])
- allow using option choices and variadic together ([[ref]])

### Fixed

- replace use of deprecated `process.mainModule` ([[ref]])
- regression for legacy `command('*')` and call when command line includes options ([[ref]])
- regression for `on('command:*', ...)` and call when command line includes unknown options ([[ref]])
- display best error for combination of unknown command and unknown option (i.e. unknown command) ([[ref]])

### Changed

- make TypeScript typings tests stricter ([[ref]])
- improvements to README and tests

## [7.0.0] (2021-01-15)

### Added

- `.enablePositionalOptions()` to let program and subcommand reuse same option ([[ref]])
- `.passThroughOptions()` to pass options through to other programs without needing `--` ([[ref]])
- `.allowExcessArguments(false)` to show an error message if there are too many command-arguments on command line for the action handler ([[ref]])
- `.configureOutput()` to modify use of stdout and stderr or customise display of errors ([[ref]])
- use `.addHelpText()` to add text before or after the built-in help, for just current command or also for all subcommands ([[ref]])
- enhance Option class ([[ref]])
  - allow hiding options from help
  - allow restricting option arguments to a list of choices
  - allow setting how default value is shown in help
- `.createOption()` to support subclassing of automatically created options (like `.createCommand()`) ([[ref]])
- refactor the code generating the help into a separate public Help class ([[ref]])
  - support sorting subcommands and options in help
  - support specifying wrap width (columns)
  - allow subclassing Help class
  - allow configuring Help class without subclassing

### Changed

- *Breaking:* options are stored safely by default, not as properties on the command ([[ref]])
    - this especially affects accessing options on program, use `program.opts()`
    - revert behaviour with `.storeOptionsAsProperties()`
- *Breaking:* action handlers are passed options and command separately ([[ref]])
- deprecated callback parameter to `.help()` and `.outputHelp()` (removed from README) ([[ref]])
- *Breaking:* errors now displayed using `process.stderr.write()` instead of `console.error()`
- deprecate `.on('--help')` (removed from README) ([[ref]])
- initialise the command description to empty string (previously undefined) ([[ref]])
- document and annotate deprecated routines ([[ref]])

### Fixed

- wrapping bugs in help ([[ref]])
  - first line of command description was wrapping two characters early
  - pad width calculation was not including help option and help command
  - pad width calculation was including hidden options and commands
- improve backwards compatibility for custom command event listeners ([[ref]])
  
### Deleted

- *Breaking:* `.passCommandToAction()` ([[ref]])
    - no longer needed as action handler is passed options and command
- *Breaking:* "extra arguments" parameter to action handler ([[ref]])
    - if being used to detect excess arguments, there is now an error available by setting `.allowExcessArguments(false)`

### Migration Tips

The biggest change is the parsed option values. Previously the options were stored by default as properties on the command object, and now the options are stored separately.

If you wish to restore the old behaviour and get running quickly you can call `.storeOptionsAsProperties()`.
To allow you to move to the new code patterns incrementally, the action handler will be passed the command _twice_,
to match the new "options" and "command" parameters (see below).

**program options**

Use the `.opts()` method to access the options. This is available on any command but is used most with the program.

```js
program.option('-d, --debug');
program.parse();
// Old code before Commander 7
if (program.debug) console.log(`Program name is ${program.name()}`);
```

```js
// New code
const options = program.opts();
if (options.debug) console.log(`Program name is ${program.name()}`);
```

**action handler**

The action handler gets passed a parameter for each command-argument you declared. Previously by default the next parameter was the command object with the options as properties. Now the next two parameters are instead the options and the command. If you
only accessed the options there may be no code changes required.

```js
program
  .command('compress <filename>')
  .option('-t, --trace')
  // Old code before Commander 7
  .action((filename, cmd) => {
    if (cmd.trace) console.log(`Command name is ${cmd.name()}`);
  });
```

```js
  // New code
  .action((filename, options, command) => {
    if (options.trace) console.log(`Command name is ${command.name()}`);
  });
```

If you already set `.storeOptionsAsProperties(false)` you may still need to adjust your code.

```js
program
  .command('compress <filename>')
  .storeOptionsAsProperties(false)
  .option('-t, --trace')
  // Old code before Commander 7
  .action((filename, command) => {
    if (command.opts().trace) console.log(`Command name is ${command.name()}`);
  });
```

```js
   // New code
   .action((filename, options, command) => {
      if (command.opts().trace) console.log(`Command name is ${command.name()}`);
   });
```

## [7.0.0-2] (2020-12-14)

(Released in 7.0.0)

## [7.0.0-1] (2020-11-21)

(Released in 7.0.0)

## [7.0.0-0] (2020-10-25)

(Released in 7.0.0)

## [6.2.1] (2020-12-13)

### Fixed

- some tests failed if directory path included a space ([1390])

## [6.2.0] (2020-10-25)

### Added

- added 'tsx' file extension for stand-alone executable subcommands ([[ref]])
- documented second parameter to `.description()` to describe command arguments ([[ref]])
- documentation of special cases with options taking varying numbers of option-arguments ([[ref]])
- documentation for terminology ([[ref]])
  
### Fixed

- add missing TypeScript definition for `.addHelpCommand()' ([[ref]])
- removed blank line after "Arguments:" in help, to match "Options:" and "Commands:" ([[ref]])

### Changed

- update dependencies

## [6.1.0] (2020-08-28)

### Added

- include URL to relevant section of README for error for potential conflict between Command properties and option values ([[ref]])
- `.combineFlagAndOptionalValue(false)` to ease upgrade path from older versions of Commander ([[ref]])
- allow disabling the built-in help option using `.helpOption(false)` ([[ref]])
- allow just some arguments in `argumentDescription` to `.description()` ([[ref]])

### Changed

- tidy async test and remove lint override ([[ref]])

### Fixed

- executable subcommand launching when script path not known ([[ref]])

## [6.0.0] (2020-07-21)

### Added

- add support for variadic options ([[ref]])
- allow options to be added with just a short flag ([[ref]])
  - *Breaking* the option property has same case as flag. e.g. flag `-n` accessed as `opts().n` (previously uppercase)
- *Breaking* throw an error if there might be a clash between option name and a Command property, with advice on how to resolve ([[ref]])

### Fixed

- Options which contain -no- in the middle of the option flag should not be treated as negatable. ([[ref]])

## [6.0.0-0] (2020-06-20)

(Released in 6.0.0)

## [5.1.0] (2020-04-25)

### Added

- support for multiple command aliases, the first of which is shown in the auto-generated help ([[ref]], [[ref]])
- configuration support in `addCommand()` for `hidden` and `isDefault` ([[ref]])

### Fixed

- omit masked help flags from the displayed help ([[ref]], [[ref]])
- remove old short help flag when change help flags using `helpOption` ([[ref]])

### Changed

- remove use of `arguments` to improve auto-generated help in editors ([[ref]])
- rename `.command()` configuration `noHelp` to `hidden` (but not remove old support) ([[ref]])
- improvements to documentation
- update dependencies
- update tested versions of node
- eliminate lint errors in TypeScript ([[ref]])

## [5.0.0] (2020-03-14)

### Added

* support for nested commands with action-handlers ([[ref]] [[ref]] [[ref]])
* `.addCommand()` for adding a separately configured command ([[ref]] [[ref]])
* allow a non-executable to be set as the default command ([[ref]] [[ref]])
* implicit help command when there are subcommands (previously only if executables) ([[ref]])
* customise implicit help command with `.addHelpCommand()` ([[ref]])
* display error message for unknown subcommand, by default ([[ref]] [[ref]] [[ref]])
* display help for missing subcommand, by default ([[ref]] [[ref]])
* combined short options as single argument may include boolean flags and value flag and value (e.g. `-a -b -p 80` can be written as `-abp80`) ([[ref]])
* `.parseOption()` includes short flag and long flag expansions ([[ref]])
* `.helpInformation()` returns help text as a string, previously a private routine ([[ref]])
* `.parse()` implicitly uses `process.argv` if arguments not specified ([[ref]])
* optionally specify where `.parse()` arguments "from", if not following node conventions ([[ref]] [[ref]])
* suggest help option along with unknown command error ([[ref]])
* TypeScript definition for `commands` property of `Command` ([[ref]])
* export `program` property ([[ref]])
* `createCommand` factory method to simplify subclassing ([[ref]])

### Fixed

* preserve argument order in subcommands ([[ref]] [[ref]] [[ref]])
* do not emit `command:*` for executable subcommands ([[ref]] [[ref]])
* action handler called whether or not there are non-option arguments ([[ref]] [[ref]])
* combining option short flag and value in single argument now works for subcommands ([[ref]])
* only add implicit help command when it will not conflict with other uses of argument ([[ref]] [[ref]])
* implicit help command works with command aliases ([[ref]] [[ref]])
* options are validated whether or not there is an action handler ([[ref]])

### Changed

* *Breaking* `.args` contains command arguments with just recognised options removed ([[ref]] [[ref]])
* *Breaking* display error if required argument for command is missing ([[ref]] [[ref]])
* tighten TypeScript definition of custom option processing function passed to `.option()` ([[ref]])
* *Breaking* `.allowUnknownOption()` ([[ref]] [[ref]])
  * unknown options included in arguments passed to command action handler
  * unknown options included in `.args`
* only recognised option short flags and long flags are expanded (e.g. `-ab` or `--foo=bar`) ([[ref]])
* *Breaking* `.parseOptions()` ([[ref]])
  * `args` in returned result renamed `operands` and does not include anything after first unknown option
  * `unknown` in returned result has arguments after first unknown option including operands, not just options and values
* *Breaking* `.on('command:*', callback)` and other command events passed (changed) results from `.parseOptions`, i.e. operands and unknown  ([[ref]])
* refactor Option from prototype to class ([[ref]])
* refactor Command from prototype to class ([[ref]])
* changes to error handling ([[ref]])
  * throw for author error, not just display message
  * preflight for variadic error
  * add tips to missing subcommand executable
* TypeScript fluent return types changed to be more subclass friendly, return `this` rather than `Command` ([[ref]])
* `.parseAsync` returns `Promise<this>` to be consistent with `.parse()` ([[ref]])
* update dependencies

### Removed

* removed EventEmitter from TypeScript definition for Command, eliminating implicit peer dependency on `@types/node` ([[ref]])
* removed private function `normalize` (the functionality has been integrated into `parseOptions`) ([[ref]])
* `parseExpectedArgs` is now private ([[ref]])

### Migration Tips

If you use `.on('command:*')` or more complicated tests to detect an unrecognised subcommand, you may be able to delete the code and rely on the default behaviour.

If you use `program.args` or more complicated tests to detect a missing subcommand, you may be able to delete the code and rely on the default behaviour.

If you use `.command('*')` to add a default command, you may be be able to switch to `isDefault:true` with a named command.

If you want to continue combining short options with optional values as though they were boolean flags, set `combineFlagAndOptionalValue(false)`
to expand `-fb` to `-f -b` rather than `-f b`.

## [5.0.0-4] (2020-03-03)

(Released in 5.0.0)

## [5.0.0-3] (2020-02-20)

(Released in 5.0.0)

## [5.0.0-2] (2020-02-10)

(Released in 5.0.0)

## [5.0.0-1] (2020-02-08)

(Released in 5.0.0)

## [5.0.0-0] (2020-02-02)

(Released in 5.0.0)

## [4.1.1] (2020-02-02)

### Fixed

* TypeScript definition for `.action()` should include Promise for async ([[ref]])

## [4.1.0] (2020-01-06)

### Added

* two routines to change how option values are handled, and eliminate name clashes with command properties ([[ref]] [[ref]])
  * see storeOptionsAsProperties and passCommandToAction in README
* `.parseAsync` to use instead of `.parse` if supply async action handlers ([[ref]] [[ref]])

### Fixed

* Remove trailing blanks from wrapped help text ([[ref]])

### Changed

* update dependencies
* extend security coverage for Commander 2.x to 2020-02-03
* improvements to README
* improvements to TypeScript definition documentation
* move old versions out of main CHANGELOG
* removed explicit use of `ts-node` in tests

## [4.0.1] (2019-11-12)

### Fixed

* display help when requested, even if there are missing required options ([[ref]])

## [4.0.0] (2019-11-02)

### Added

* automatically wrap and indent help descriptions for options and commands ([[ref]])
* `.exitOverride()` allows override of calls to `process.exit` for additional error handling and to keep program running ([[ref]])
* support for declaring required options with `.requiredOptions()` ([[ref]])
* GitHub Actions support ([[ref]])
* translation links in README

### Changed

* dev: switch tests from Sinon+Should to Jest with major rewrite of tests ([[ref]])
* call default subcommand even when there are unknown options ([[ref]])
* *Breaking* Commander is only officially supported on Node 8 and above, and requires Node 6 ([[ref]])

### Fixed

* *Breaking* keep command object out of program.args when action handler called ([[ref]])
  * also, action handler now passed array of unknown arguments
* complain about unknown options when program argument supplied and action handler ([[ref]])
  * this changes parameters to `command:*` event to include unknown arguments
* removed deprecated `customFds` option from call to `child_process.spawn` ([[ref]])
* rework TypeScript declarations to bring all types into imported namespace ([[ref]])

### Migration Tips

#### Testing for no arguments

If you were previously using code like:

```js
if (!program.args.length) ...
```

a partial replacement is:

```js
if (program.rawArgs.length < 3) ...
```

## [4.0.0-1] Prerelease (2019-10-08)

(Released in 4.0.0)

## [4.0.0-0] Prerelease (2019-10-01)

(Released in 4.0.0)

## [3.0.2] (2019-09-27)

<!-- markdownlint-disable MD024 -->

### Fixed

* Improve tracking of executable subcommands.

### Changed

* update development dependencies

## [3.0.1] (2019-08-30)

### Added

* .name and .usage to README ([[ref]])
* Table of Contents to README ([[ref]])
* TypeScript definition for `executableFile` in CommandOptions ([[ref]])

### Changed

* consistently use `const` rather than `var` in README ([[ref]])

### Fixed

* help for sub commands with custom executableFile ([[ref]])

## [3.0.0] / 2019-08-08

* Add option to specify executable file name ([[ref]])
  * e.g. `.command('clone', 'clone description', { executableFile: 'myClone' })`
* Change docs for `.command` to contrast action handler vs git-style executable. ([[ref]] [[ref]])
* **Breaking** Change TypeScript to use overloaded function for `.command`. ([[ref]] [[ref]])
* Change to use straight quotes around strings in error messages (like 'this' instead of `this') ([[ref]])
* Add TypeScript "reference types" for node ([[ref]])
* Add support for hyphen as an option argument in subcommands ([[ref]])
* Add support for a short option flag and its value to be concatenated for action handler subcommands ([[ref]])
  * e.g. `-p 80` can also be supplied as `-p80`
* Add executable arguments to spawn in win32, for git-style executables ([[ref]])
  * e.g. `node --harmony myCommand.js clone`
* Add parent command as prefix of subcommand in help ([[ref]])
* Add optional custom description to `.version` ([[ref]])
  * e.g. `program.version('0.0.1', '-v, --vers', 'output the current version')`
* Add `.helpOption(flags, description)` routine to customise help flags and description ([[ref]])
  * e.g. `.helpOption('-e, --HELP', 'read more information')`
* Fix behavior of --no-* options ([[ref]])
  * can now define both `--foo` and `--no-foo`
  * **Breaking** custom event listeners: `--no-foo` on cli now emits `option:no-foo` (previously `option:foo`)
  * **Breaking** default value: defining `--no-foo` after defining `--foo` leaves the default value unchanged (previously set it to false)
  * allow boolean default value, such as from environment ([[ref]])
* Increment inspector port for spawned subcommands ([[ref]])
  * e.g. `node --inspect myCommand.js clone`

### Migration Tips

The custom event for a negated option like `--no-foo` is `option:no-foo` (previously `option:foo`).

```js
program
  .option('--no-foo')
  .on('option:no-foo', () => {
    console.log('removing foo');
  });
```

When using TypeScript, adding a command does not allow an explicit `undefined` for an unwanted executable description (e.g
for a command with an action handler).

```js
program
  .command('action1', undefined, { noHelp: true }) // No longer valid
  .command('action2', { noHelp: true }) // Correct
```

## 3.0.0-0 Prerelease / 2019-07-28

(Released as 3.0.0)

## [2.20.1] (2019-09-29)

### Fixed

* Improve tracking of executable subcommands.

### Changed

* update development dependencies

## 2.20.0 / 2019-04-02

* fix: resolve symbolic links completely when hunting for subcommands ([ref])
* Update index.d.ts ([ref])
* Update Readme.md ([ref])
* Remove --save option as it isn't required anymore ([ref])
* Add link to the license file ([ref])
* Added example of receiving args from options ([ref])
* Added missing semicolon ([ref])
* Add extension to .eslintrc ([ref])

## 2.19.0 / 2018-10-02

* Removed newline after Options and Commands headers ([ref])
* Bugfix - Error output ([ref])
* Fix to change default value to string ([ref])

## 2.18.0 / 2018-09-07

* Standardize help output ([ref])
* chmod 644 travis.yml ([ref])
* add support for execute typescript subcommand via ts-node ([ref])

## 2.17.1 / 2018-08-07

* Fix bug in command emit ([ref])

## 2.17.0 / 2018-08-03

* fixed newline output after help information ([ref])
* Fix to emit the action even without command ([ref])
* npm update ([ref])

## 2.16.0 / 2018-06-29

* Remove Makefile and `test/run` ([ref])
* Make 'npm test' run on Windows ([ref])
* Add badge to display install size ([ref])
* chore: cache node_modules ([ref])
* chore: remove Node.js 4 (EOL), add Node.js 10 ([ref])
* fixed typo in readme ([ref])
* Fix types ([ref])
* Update eslint to resolve vulnerabilities in lodash ([ref])
* updated readme with custom event listeners. ([ref])
* fix tests ([ref])

## 2.15.0 / 2018-03-07

* Update downloads badge to point to graph of downloads over time instead of duplicating link to npm
* Arguments description

## 2.14.1 / 2018-02-07

* Fix typing of help function

## 2.14.0 / 2018-02-05

* only register the option:version event once
* Fixes issue [ref]: Passing empty string for option on command is set to undefined
* enable eqeqeq rule
* resolves [ref] add linter configuration to project
* resolves [ref] respect custom name for version option
* document how to override the version flag
* document using options per command

## 2.13.0 / 2018-01-09

* Do not print default for --no-
* remove trailing spaces in command help
* Update CI's Node.js to LTS and latest version
* typedefs: Command and Option types added to commander namespace

## 2.12.2 / 2017-11-28

* fix: typings are not shipped

## 2.12.1 / 2017-11-23

* Move @types/node to dev dependency

## 2.12.0 / 2017-11-22

* add attributeName() method to Option objects
* Documentation updated for options with --no prefix
* typings: `outputHelp` takes a string as the first parameter
* typings: use overloads
* feat(typings): update to match js api
* Print default value in option help
* Fix translation error
* Fail when using same command and alias ([ref])
* feat(typings): add help callback
* fix bug when description is add after command with options ([ref])
* Format js code
* Rename History.md to CHANGELOG.md ([ref])
* feat(typings): add typings to support TypeScript ([ref])
* use current node

## 2.11.0 / 2017-07-03

* Fix help section order and padding ([ref])
* feature: support for signals to subcommands ([ref])
* Fixed [ref], --help should not display first ([ref])
* Fix translation errors. ([ref])
* Add package-lock.json
* Remove engines
* Upgrade package version
* Prefix events to prevent conflicts between commands and options ([ref])
* Removing dependency on graceful-readlink
* Support setting name in #name function and make it chainable
* Add .vscode directory to .gitignore (Visual Studio Code metadata)
* Updated link to ruby commander in readme files

## 2.10.0 / 2017-06-19

* Update .travis.yml. drop support for older node.js versions.
* Fix require arguments in README.md
* On SemVer you do not start from 0.0.1
* Add missing semi colon in readme
* Add save param to npm install
* node v6 travis test
* Update Readme_zh-CN.md
* Allow literal '--' to be passed-through as an argument
* Test subcommand alias help
* link build badge to master branch
* Support the alias of Git style sub-command
* added keyword commander for better search result on npm
* Fix Sub-Subcommands
* test node.js stable
* Fixes TypeError when a command has an option called `--description`
* Update README.md to make it beginner friendly and elaborate on the difference between angled and square brackets.
* Add chinese Readme file

## 2.9.0 / 2015-10-13

* Add option `isDefault` to set default subcommand [ref] a contributor-
* Add callback to allow filtering or post-processing of help text [ref] a contributor
* Fix `undefined` text in help information close [ref] [ref] a contributor

## 2.8.1 / 2015-04-22

* Back out `support multiline description` Close [ref] [ref]

## 2.8.0 / 2015-04-07

* Add `process.execArg` support, execution args like `--harmony` will be passed to sub-commands [ref] a contributor a contributor
* Fix bug in Git-style sub-commands [ref] a contributor
* Allow commands to be hidden from help [ref] a contributor
* When git-style sub-commands are in use, yet none are called, display help [ref] a contributor
* Add ability to specify arguments syntax for top-level command [ref] a contributor
* Support multiline descriptions [ref] a contributor

## 2.7.1 / 2015-03-11

* Revert [ref] (fix collisions when option and first arg have same name) which causes a bug in [ref].

## 2.7.0 / 2015-03-09

* Fix git-style bug when installed globally. Close [ref] [ref] a contributor
* Fix collisions when option and first arg have same name. Close [ref] [ref] a contributor
* Add support for camelCase on `opts()`. Close [ref]  a contributor
* Add node.js 0.12 and io.js to travis.yml
* Allow RegEx options. [ref] a contributor
* Fixes exit code when sub-command failing.  Close [ref] [ref] a contributor
* git-style `bin` files in $PATH make sense. Close [ref] [ref]  a contributor

## 2.6.0 / 2014-12-30

* added `Command#allowUnknownOption` method. Close [ref] [ref] a contributor a contributor
* Add application description to the help msg. Close [ref] a contributor

## 2.5.1 / 2014-12-15

* fixed two bugs incurred by variadic arguments. Close [ref] a contributor [ref] a contributor

## 2.5.0 / 2014-10-24

* add support for variadic arguments. Closes [ref] a contributor

## 2.4.0 / 2014-10-17

* fixed a bug on executing the coercion function of subcommands option. Closes [ref]
* added `Command.prototype.name` to retrieve command name. Closes [ref] [ref] a contributor
* added `Command.prototype.opts` to retrieve all the options as a simple object of key-value pairs. Closes [ref] a contributor
* fixed a bug on subcommand name. Closes [ref] a contributor
* fixed function normalize doesn’t honor option terminator. Closes [ref] a contributor

## 2.3.0 / 2014-07-16

* add command alias'. Closes PR [ref]
* fix: Typos. Closes [ref]
* fix: Unused fs module. Closes [ref]

## 2.2.0 / 2014-03-29

* add passing of previous option value
* fix: support subcommands on windows. Closes [ref]
* Now the defaultValue passed as the second argument of the coercion function.

## 2.1.0 / 2013-11-21

* add: allow cflag style option params, unit test, fixes [ref]

## 2.0.0 / 2013-07-18

* remove input methods (.prompt, .confirm, etc)

## 0.6.1 / 2012-06-01

* Added: append (yes or no) on confirmation
* Added: allow node.js v0.7.x

## 0.6.0 / 2012-04-10

* Added `.prompt(obj, callback)` support. Closes [ref]
* Added default support to .choose(). Closes [ref]
* Fixed the choice example

## 0.5.1 / 2011-12-20

* Fixed `password()` for recent nodes. Closes [ref]

## 0.5.0 / 2011-12-04

* Added sub-command option support [itay]

## 0.4.3 / 2011-12-04

* Fixed custom help ordering. Closes [ref]

## 0.4.2 / 2011-11-24

* Added travis support
* Fixed: line-buffered input automatically trimmed. Closes [ref]

## 0.4.1 / 2011-11-18

* Removed listening for "close" on --help

## 0.4.0 / 2011-11-15

* Added support for `--`. Closes [ref]

## 0.3.3 / 2011-11-14

* Fixed: wait for close event when writing help info [Jerry Hamlet]

## 0.3.2 / 2011-11-01

* Fixed long flag definitions with values [felixge]

## 0.3.1 / 2011-10-31

* Changed `--version` short flag to `-V` from `-v`
* Changed `.version()` so it's configurable [felixge]

## 0.3.0 / 2011-10-31

* Added support for long flags only. Closes [ref]

## 0.2.1 / 2011-10-24

* "node": ">= 0.4.x < 0.7.0". Closes [ref]

## 0.2.0 / 2011-09-26

* Allow for defaults that are not just boolean. Default peassignment only occurs for --no-*, optional, and required arguments. [Jim Isaacs]

## 0.1.0 / 2011-08-24

* Added support for custom `--help` output

## 0.0.5 / 2011-08-18

* Changed: when the user enters nothing prompt for password again
* Fixed issue with passwords beginning with numbers [NuckChorris]

## 0.0.4 / 2011-08-15

* Fixed `Commander#args`

## 0.0.3 / 2011-08-15

* Added default option value support

## 0.0.2 / 2011-08-15

* Added mask support to `Command#password(str[, mask], fn)`
* Added `Command#password(str, fn)`

## 0.0.1 / 2010-01-03

* Initial release

<!-- markdown reference links -->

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
[[ref]]: [ref]

<!-- Referenced in 5.x -->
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

<!-- Referenced in 4.x -->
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

<!-- Referenced in 3.x -->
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

[Unreleased]: [ref]
[9.3.0]: [ref]
[9.2.0]: [ref]
[9.1.0]: [ref]
[9.0.0]: [ref]
[9.0.0-1]: [ref]
[9.0.0-0]: [ref]
[8.3.0]: [ref]
[8.2.0]: [ref]
[8.1.0]: [ref]
[8.0.0]: [ref]
[8.0.0-2]: [ref]
[8.0.0-1]: [ref]
[8.0.0-0]: [ref]
[7.2.0]: [ref]
[7.1.0]: [ref]
[7.0.0]: [ref]
[7.0.0-2]: [ref]
[7.0.0-1]: [ref]
[7.0.0-0]: [ref]
[6.2.1]: [ref]
[6.2.0]: [ref]
[6.1.0]: [ref]
[6.0.0]: [ref]
[6.0.0-0]: [ref]
[5.1.0]: [ref]
[5.0.0]: [ref]
[5.0.0-4]: [ref]
[5.0.0-3]: [ref]
[5.0.0-2]: [ref]
[5.0.0-1]: [ref]
[5.0.0-0]: [ref]
[4.1.1]: [ref]
[4.1.0]: [ref]
[4.0.1]: [ref]
[4.0.0]: [ref]
[4.0.0-1]: [ref]
[4.0.0-0]: [ref]
[3.0.2]: [ref]
[3.0.1]: [ref]
[3.0.0]: [ref]
[2.20.1]: [ref]
