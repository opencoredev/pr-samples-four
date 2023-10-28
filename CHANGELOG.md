# Change Log


## [1.6.1] - 2023-08-21

### Fixed

- Update the minimum required version of `requests` ([[ref]]([ref])).


## [1.6.0] - 2023-08-20

### Added

- **Add support for repositories that do not provide a supported hash algorithm** ([[ref]]([ref])).
- **Add full support for duplicate dependencies with overlapping markers** ([[ref]]([ref])).
- **Improve performance of `poetry lock` for certain edge cases** ([[ref]]([ref])).
- Improve performance of `poetry install` ([[ref]]([ref])).
- `poetry check` validates that specified `readme` files do exist ([[ref]]([ref])).
- Add a downgrading note when updating to an older version ([[ref]]([ref])).
- Add support for `vox` in the `xonsh` shell ([[ref]]([ref])).
- Add support for `pre-commit` hooks for projects where the pyproject.toml file is located in a subfolder ([[ref]]([ref])).
- Add support for the `git+http://` scheme ([[ref]]([ref])).

### Changed

- **Drop support for Python 3.7** ([[ref]]([ref])).
- Move `poetry lock --check` to `poetry check --lock` and deprecate the former ([[ref]]([ref])).
- Change future warning that PyPI will only be disabled automatically if there are no primary sources ([[ref]]([ref])).

### Fixed

- Fix an issue where `build-system.requires` were not respected for projects with build scripts ([[ref]]([ref])).
- Fix an issue where the encoding was not handled correctly when calling a subprocess ([[ref]]([ref])).
- Fix an issue where `poetry show --top-level` did not show top level dependencies with extras ([[ref]]([ref])).
- Fix an issue where `poetry init` handled projects with `src` layout incorrectly ([[ref]]([ref])).
- Fix an issue where Poetry wrote `.pth` files with the wrong encoding ([[ref]]([ref])).
- Fix an issue where `poetry install` did not respect the source if the same version of a package has been locked from different sources ([[ref]]([ref])).

### Docs

- Document **official Poetry badge** ([[ref]]([ref])).
- Update configuration folder path for macOS ([[ref]]([ref])).
- Add a warning about pip ignoring lock files ([[ref]]([ref])).
- Clarify the use of the `virtualenvs.in-project` setting. ([[ref]]([ref])).
- Change `pre-commit` YAML style to be consistent with pre-commit's own examples ([[ref]]([ref])).
- Fix command for listing installed plugins ([[ref]]([ref])).
- Mention the `nox-poetry` package ([[ref]]([ref])).
- Add an example with a PyPI source in the pyproject.toml file ([[ref]]([ref])).
- Use `reference` instead of deprecated `callable` in the scripts example ([[ref]]([ref])).

### poetry-core ([`1.7.0`]([ref]))

- Improve performance of marker handling ([[ref]]([ref])).
- Allow `|` as a value separator in markers with the operators `in` and `not in` ([[ref]]([ref])).
- Put pretty name (instead of normalized name) in metadata ([[ref]]([ref])).
- Update list of supported licenses ([[ref]]([ref])).
- Fix an issue where PEP 508 dependency specifications with names starting with a digit could not be parsed ([[ref]]([ref])).
- Fix an issue where Poetry considered an unrelated `.gitignore` file resulting in an empty wheel ([[ref]]([ref])).

### poetry-plugin-export ([`^1.5.0`]([ref]))

- Fix an issue where markers for dependencies required by an extra were not generated correctly ([[ref]]([ref])).


## [1.5.1] - 2023-05-29

### Added

- Improve dependency resolution performance in cases with a lot of backtracking ([[ref]]([ref])).

### Changed

- Disable wheel content validation during installation ([[ref]]([ref])).

### Fixed

- Fix an issue where partially downloaded wheels were cached ([[ref]]([ref])).
- Fix an issue where `poetry run` did no longer execute relative-path scripts ([[ref]]([ref])).
- Fix an issue where dependencies were not installed in `in-project` environments ([[ref]]([ref])).
- Fix an issue where no solution was found for a transitive dependency on a pre-release of a package ([[ref]]([ref])).
- Fix an issue where cached repository packages were incorrectly parsed, leading to its dependencies being ignored ([[ref]]([ref])).
- Fix an issue where an explicit source was ignored so that a direct origin dependency was used instead ([[ref]]([ref])).
- Fix an issue where the installation of big wheels consumed a lot of memory ([[ref]]([ref])).

### Docs

- Add information about multiple constraints dependencies with direct origin and version dependencies ([[ref]]([ref])).

### poetry-core ([`1.6.1`]([ref]))

- Fix an endless recursion in marker handling ([[ref]]([ref])).
- Fix an issue where the wheel tag was not built correctly under certain circumstances ([[ref]]([ref])).

### poetry-plugin-export ([`^1.4.0`]([ref]))

- Fix an issue where `--extra-index-url` and `--trusted-host` was not generated for sources with priority `explicit` ([[ref]]([ref])).


## [1.5.0] - 2023-05-19

### Added

- **Introduce the new source priorities `explicit` and `supplemental`** ([[ref]]([ref]),
[[ref]]([ref])).
- **Introduce the option to configure the priority of the implicit PyPI source** ([[ref]]([ref])).
- Add handling for corrupt cache files ([[ref]]([ref])).
- Improve caching of URL and git dependencies ([[ref]]([ref]),
[[ref]]([ref])).
- Add option to skip installing directory dependencies ([[ref]]([ref]),
[[ref]]([ref])).
- Add `--executable` option to `poetry env info` ([[ref]]([ref])).
- Add `--top-level` option to `poetry show` ([[ref]]([ref])).
- Add `--lock` option to `poetry remove` ([[ref]]([ref])).
- Add experimental `POETRY_REQUESTS_TIMEOUT` option ([[ref]]([ref])).
- Improve performance of wheel inspection by avoiding unnecessary file copy operations ([[ref]]([ref])).

### Changed

- **Remove the old deprecated installer and the corresponding setting `experimental.new-installer`** ([[ref]]([ref])).
- **Introduce `priority` key for sources and deprecate flags `default` and `secondary`** ([[ref]]([ref])).
- Deprecate `poetry run <entry point>` if the entry point was not previously installed via `poetry install` ([[ref]]([ref])).
- Only write the lock file if the installation succeeds ([[ref]]([ref])).
- Do not write the unused package category into the lock file ([[ref]]([ref])).

### Fixed

- Fix an issue where Poetry's internal pyproject.toml continually grows larger with empty lines ([[ref]]([ref])).
- Fix an issue where Poetry crashes due to corrupt cache files ([[ref]]([ref])).
- Fix an issue where the `Retry-After` in HTTP responses was not respected and retries were handled inconsistently ([[ref]]([ref])).
- Fix an issue where Poetry silently ignored invalid groups ([[ref]]([ref])).
- Fix an issue where Poetry does not find a compatible Python version if not given explicitly ([[ref]]([ref])).
- Fix an issue where the `direct_url.json` of an editable install from a git dependency was invalid ([[ref]]([ref])).
- Fix an issue where error messages from build backends were not decoded correctly ([[ref]]([ref])).
- Fix an infinite loop when adding certain dependencies ([[ref]]([ref])).
- Fix an issue where pre-commit hooks skip pyproject.toml files in subdirectories ([[ref]]([ref])).
- Fix an issue where pre-commit hooks do not use the expected Python version ([[ref]]([ref])).
- Fix an issue where an unclear error message is printed if the project name is the same as one of its dependencies ([[ref]]([ref])).
- Fix an issue where `poetry install` returns a zero exit status even though the build script failed ([[ref]]([ref])).
- Fix an issue where an existing `.venv` was not used if `in-project` was not set ([[ref]]([ref])).
- Fix an issue where multiple extras passed to `poetry add` were not parsed correctly ([[ref]]([ref])).
- Fix an issue where `poetry shell` did not send a newline to `fish` ([[ref]]([ref])).
- Fix an issue where `poetry update --lock` printed operations that were not executed ([[ref]]([ref])).
- Fix an issue where `poetry add --lock` did perform a full update of all dependencies ([[ref]]([ref])).
- Fix an issue where `poetry shell` did not work with `nushell` ([[ref]]([ref])).
- Fix an issue where subprocess calls failed on Python 3.7 ([[ref]]([ref])).
- Fix an issue where keyring was called even though the password was stored in an environment variable ([[ref]]([ref])).

### Docs

- Add information about what to use instead of `--dev` ([[ref]]([ref])).
- Promote semantic versioning less aggressively ([[ref]]([ref])).
- Explain Poetry's own versioning scheme in the FAQ ([[ref]]([ref])).
- Update documentation for configuration with environment variables ([[ref]]([ref])).
- Add details how to disable the virtualenv prompt ([[ref]]([ref])).
- Improve documentation on whether to commit `poetry.lock` ([[ref]]([ref])).
- Improve documentation of `virtualenv.create` ([[ref]]([ref])).

### poetry-core ([`1.6.0`]([ref]))

- Improve error message for invalid markers ([[ref]]([ref])).
- Increase robustness when deleting temporary directories on Windows ([[ref]]([ref])).
- Replace `tomlkit` with `tomli`, which changes the interface of some _internal_ classes ([[ref]]([ref])).
- Deprecate `Package.category` ([[ref]]([ref])).
- Fix a performance regression in marker handling ([[ref]]([ref])).
- Fix an issue where wildcard version constraints were not handled correctly ([[ref]]([ref])).
- Fix an issue where `poetry build` created duplicate Python classifiers if they were specified manually ([[ref]]([ref])).
- Fix an issue where local versions where not handled correctly ([[ref]]([ref])).


## [1.4.2] - 2023-04-02

### Changed

- When trying to install wheels with invalid `RECORD` files, Poetry does not fail anymore but only prints a warning.
  This mitigates an unintended change introduced in Poetry 1.4.1 ([[ref]]([ref])).

### Fixed

- Fix an issue where relative git submodule urls were not parsed correctly ([[ref]]([ref])).
- Fix an issue where Poetry could freeze when building a project with a build script if it generated enough output to fill the OS pipe buffer ([[ref]]([ref])).


## [1.4.1] - 2023-03-19

### Fixed

- Fix an issue where `poetry install` did not respect the requirements for building editable dependencies ([[ref]]([ref])).
- Fix an issue where `poetry init` crashed due to bad input when adding packages interactively ([[ref]]([ref])).
- Fix an issue where `poetry install` ignored the `subdirectory` argument of git dependencies ([[ref]]([ref])).
- Fix an issue where installing packages with `no-binary` could result in a false hash mismatch ([[ref]]([ref])).
- Fix an issue where the hash of sdists was neither validated nor written to the `direct_url.json` during installation ([[ref]]([ref])).
- Fix an issue where `poetry install --sync` attempted to remove itself ([[ref]]([ref])).
- Fix an issue where wheels with non-normalized `dist-info` directory names could not be installed ([[ref]]([ref])).
- Fix an issue where `poetry install --compile` compiled with optimization level 1 ([[ref]]([ref])).

### Docs

- Clarify the behavior of the `--extras` option ([[ref]]([ref])).
- Expand the FAQ on reasons for slow dependency resolution ([[ref]]([ref])).


### poetry-core ([`1.5.2`]([ref]))

- Fix an issue where wheels built on Windows could contain duplicate entries in the RECORD file ([[ref]]([ref])).


## [1.4.0] - 2023-02-27

### Added

- **Add a modern installer (`installer.modern-installation`) for faster installation of packages and independence from pip** ([[ref]]([ref])).
- Add support for `Private ::` trove classifiers ([[ref]]([ref])).
- Add the version of poetry in the `@generated` comment at the beginning of the lock file ([[ref]]([ref])).
- Add support for `virtualenvs.prefer-active-python` when running `poetry new` and `poetry init` ([[ref]]([ref])).

### Changed

- **Deprecate the old installer, i.e. setting `experimental.new-installer` to `false`** ([[ref]]([ref])).
- Remove unused `platform` field from cached package info and bump the cache version ([[ref]]([ref])).
- Extra dependencies of the root project are now sorted in the lock file ([[ref]]([ref])).
- Remove upper boundary for `importlib-metadata` dependency ([[ref]]([ref])).
- Validate path dependencies during use instead of during construction ([[ref]]([ref])).
- Remove the deprecated `repository` modules ([[ref]]([ref])).

### Fixed

- Fix an issue where an unconditional dependency of an extra was not installed in specific environments ([[ref]]([ref])).
- Fix an issue where a pre-release of a dependency was chosen even if a stable release fulfilled the constraint ([[ref]]([ref]), [[ref]]([ref])).
- Fix an issue where HTTP redirects were not handled correctly during publishing ([[ref]]([ref])).
- Fix an issue where `poetry check` did not handle the `-C, --directory` option correctly ([[ref]]([ref])).
- Fix an issue where the subdirectory information of a git dependency was not written to the lock file ([[ref]]([ref])).
- Fix an issue where the wrong Python version was selected when creating an virtual environment ([[ref]]([ref])).
- Fix an issue where packages that should be kept were uninstalled when calling `poetry install --sync` ([[ref]]([ref])).
- Fix an issue where an incorrect value was set for `sys.argv[0]` when running installed scripts ([[ref]]([ref])).
- Fix an issue where hashes in `direct_url.json` files were not written according to the specification ([[ref]]([ref])).
- Fix an issue where poetry commands failed due to special characters in the path of the project or virtual environment ([[ref]]([ref])).
- Fix an issue where poetry crashed with a `JSONDecodeError` when running a Python script that produced certain warnings ([[ref]]([ref])).

### Docs

- Add advice on how to maintain a poetry plugin ([[ref]]([ref])).
- Update tox examples to comply with the latest tox release ([[ref]]([ref])).
- Mention that the `poetry export` can export `constraints.txt` files ([[ref]]([ref])).
- Add clarifications for moving configuration files ([[ref]]([ref])).
- Mention the different types of exact version specifications ([[ref]]([ref])).

### poetry-core ([`1.5.1`]([ref]))

- Improve marker handling ([[ref]]([ref]),
[[ref]]([ref]),
[[ref]]([ref]),
[[ref]]([ref]),
[[ref]]([ref])).
- Validate whether dependencies referenced in `extras` are defined in the main dependency group ([[ref]]([ref])).
- Poetry no longer generates a `setup.py` file in sdists by default ([[ref]]([ref])).
- Fix an issue where trailing newlines were allowed in `tool.poetry.description` ([[ref]]([ref])).
- Fix an issue where the name of the data folder in wheels was not normalized ([[ref]]([ref])).
- Fix an issue where the order of entries in the RECORD file was not deterministic ([[ref]]([ref])).
- Fix an issue where zero padding was not correctly handled in version comparisons ([[ref]]([ref])).
- Fix an issue where sdist builds did not support multiple READMEs ([[ref]]([ref])).

### poetry-plugin-export ([`^1.3.0`]([ref]))

- Fix an issue where the export failed if there was a circular dependency on the root package ([[ref]]([ref])).


## [1.3.2] - 2023-01-10

### Fixed

- Fix a performance regression when locking dependencies from PyPI ([[ref]]([ref])).
- Fix an issue where passing a relative path via `-C, --directory` fails ([[ref]]([ref])).

### Docs

- Update docs to reflect the removal of the deprecated `get-poetry.py` installer from the repository ([[ref]]([ref])).
- Add clarifications for `virtualenvs.path` settings ([[ref]]([ref])).


## [1.3.1] - 2022-12-12

### Fixed

- Fix an issue where an explicit dependency on `lockfile` was missing, resulting in a broken Poetry in rare circumstances ([7169]([ref])).


## [1.3.0] - 2022-12-09

### Added

- Mark the lock file with an `@generated` comment as used by common tooling ([[ref]]([ref])).
- `poetry check` validates trove classifiers and warns for deprecations ([[ref]]([ref])).
- Introduce a top level `-C, --directory` option to set the working path ([[ref]]([ref])).

### Changed

- **New lock file format (version 2.0)** ([[ref]]([ref])).
- Path dependency metadata is unconditionally re-locked ([[ref]]([ref])).
- URL dependency hashes are locked ([[ref]]([ref])).
- `poetry update` and `poetry lock` should now resolve dependencies more similarly ([[ref]]([ref])).
- `poetry publish` will report more useful errors when a file does not exist ([[ref]]([ref])).
- `poetry add` will check for duplicate entries using canonical names ([[ref]]([ref])).
- Wheels are preferred to source distributions when gathering metadata ([[ref]]([ref])).
- Git dependencies of extras are only fetched if the extra is requested ([[ref]]([ref])).
- Invoke `pip` with `--no-input` to prevent hanging without feedback ([[ref]]([ref]), [[ref]]([ref])).
- Invoke `pip` with `--isolated` to prevent the influence of user configuration ([[ref]]([ref])).
- Interrogate environments with Python in isolated (`-I`) mode ([[ref]]([ref])).
- Raise an informative error when multiple version constraints overlap and are incompatible ([[ref]]([ref])).

### Fixed

- **Fix an issue where concurrent instances of Poetry would corrupt the artifact cache** ([[ref]]([ref])).
- **Fix an issue where Poetry can hang after being interrupted due to stale locking in cache** ([[ref]]([ref])).
- Fix an issue where the output of commands executed with `--dry-run` contained duplicate entries ([[ref]]([ref])).
- Fix an issue where `requests`'s pool size did not match the number of installer workers ([[ref]]([ref])).
- Fix an issue where `poetry show --outdated` failed with a runtime error related to direct origin dependencies ([[ref]]([ref])).
- Fix an issue where only the last command of an `ApplicationPlugin` is registered ([[ref]]([ref])).
- Fix an issue where git dependencies were fetched unnecessarily when running `poetry lock --no-update` ([[ref]]([ref])).
- Fix an issue where stdout was polluted with messages that should go to stderr ([[ref]]([ref])).
- Fix an issue with `poetry shell` activation and zsh ([[ref]]([ref])).
- Fix an issue where a url dependencies were shown as outdated ([[ref]]([ref])).
- Fix an issue where the `source` field of a dependency with extras was ignored ([[ref]]([ref])).
- Fix an issue where a package from the wrong source was installed for a multiple-constraints dependency with different sources ([[ref]]([ref])).
- Fix an issue where dependencies from different sources where merged during dependency resolution ([[ref]]([ref])).
- Fix an issue where `experimental.system-git-client` could not be used via environment variable ([[ref]]([ref])).
- Fix an issue where Poetry fails with an `AssertionError` due to `distribution.files` being `None` ([[ref]]([ref])).
- Fix an issue where `poetry env info` did not respect `virtualenvs.prefer-active-python` ([[ref]]([ref])).
- Fix an issue where `poetry env list` does not list the in-project environment ([[ref]]([ref])).
- Fix an issue where `poetry env remove` removed the wrong environment ([[ref]]([ref])).
- Fix an issue where the return code of a script was not relayed as exit code ([[ref]]([ref])).
- Fix an issue where the solver could silently swallow `ValueError` ([[ref]]([ref])).

### Docs

- Improve documentation of package sources ([[ref]]([ref])).
- Correct the default cache path on Windows ([[ref]]([ref])).

### poetry-core ([`1.4.0`]([ref]))

- The PEP 517 `metadata_directory` is now respected as an input to the `build_wheel` hook ([[ref]]([ref])).
- `ParseConstraintError` is now raised on version and constraint parsing errors, and includes information on the package that caused the error ([[ref]]([ref])).
- Fix an issue where invalid PEP 508 requirements were generated due to a missing space before semicolons ([[ref]]([ref])).
- Fix an issue where relative paths were encoded into package requirements, instead of a file:// URL as required by PEP 508 ([[ref]]([ref])).

### poetry-plugin-export ([`^1.2.0`]([ref]))

- Ensure compatibility with Poetry 1.3.0. No functional changes.

### cleo ([`^2.0.0`]([ref]))

- Fix an issue where shell completions had syntax errors ([[ref]]([ref])).
- Fix an issue where not reading all the output of a command resulted in a "Broken pipe" error ([[ref]]([ref])).
- Fix an issue where errors were not shown in non-verbose mode ([[ref]]([ref])).


## [1.2.2] - 2022-10-10

### Added

- Add forward compatibility for lock file format 2.0, which will be used by Poetry 1.3 ([[ref]]([ref])).

### Changed

- Allow `poetry lock` to re-generate the lock file when invalid or incompatible ([[ref]]([ref])).

### Fixed

- Fix an issue where the deprecated JSON API was used to query PyPI for available versions of a package ([[ref]]([ref])).
- Fix an issue where versions were escaped wrongly when building the wheel name ([[ref]]([ref])).
- Fix an issue where the installation of dependencies failed if pip is a dependency and is updated in parallel to other dependencies ([[ref]]([ref])).
- Fix an issue where the names of extras were not normalized according to PEP 685 ([[ref]]([ref])).
- Fix an issue where sdist names were not normalized ([[ref]]([ref])).
- Fix an issue where invalid constraints, which are ignored, were only reported in a debug message instead of a warning ([[ref]]([ref])).
- Fix an issue where `poetry shell` was broken in git bash on Windows ([[ref]]([ref])).

### Docs

- Rework the README and contribution docs ([[ref]]([ref])).
- Fix for inconsistent docs for multiple-constraint dependencies ([[ref]]([ref])).
- Rephrase plugin configuration ([[ref]]([ref])).
- Add a note about publishable repositories to `publish` ([[ref]]([ref])).
- Fix the path for lazy-loaded bash completion ([[ref]]([ref])).
- Fix a reference to the invalid option `--require` ([[ref]]([ref])).
- Add a PowerShell one-liner to the basic usage section ([[ref]]([ref])).
- Fix the minimum poetry version in the example for plugins ([[ref]]([ref])).

### poetry-core ([`1.3.2`]([ref]))

- Add `3.11` to the list of available Python versions ([[ref]]([ref])).
- Fix an issue where caret constraints of pre-releases with a major version of 0 resulted in an empty version range ([[ref]]([ref])).

### poetry-plugin-export ([`^1.1.2`]([ref]))

- Add support for exporting `constraints.txt` files ([[ref]]([ref])).
- Fix an issue where a relative path passed via `-o` was not interpreted relative to the current working directory ([[ref]]([ref])).


## [1.2.1] - 2022-09-16

### Changed

- Bump `poetry-core` to [`1.2.0`]([ref]).
- Bump `poetry-plugin-export` to [`^1.0.7`]([ref]).

### Fixed

- Fix an issue where `poetry cache clear` did not respect the `-n/--no-interaction` flag ([[ref]]([ref])).
- Fix an issue where `poetry lock --no-update` updated dependencies from non-PyPI package sources ([[ref]]([ref])).
- Fix a `poetry install` performance regression by falling back to internal pip ([[ref]]([ref])).
- Fix an issue where a virtual environment was created unnecessarily when running `poetry export` ([[ref]]([ref])).
- Fix an issue where `poetry lock --no-update` added duplicate hashes to the lock file ([[ref]]([ref])).
- Fix an issue where `poetry install` fails because of missing hashes for `url` dependencies ([[ref]]([ref])).
- Fix an issue where Poetry was not able to update pip in Windows virtual environments ([[ref]]([ref])).
- Fix an issue where Poetry was not able to install releases that contained less common link types ([[ref]]([ref])).
- Fix a `poetry lock` performance regression when checking non-PyPI sources for yanked versions ([[ref]]([ref])).
- Fix an issue where `--no-cache` was not respected when running `poetry install` ([[ref]]([ref])).
- Fix an issue where deprecation warnings for `--dev` were missing ([[ref]]([ref])).
- Fix an issue where Git dependencies failed to clone when `insteadOf` was used in `.gitconfig` using the Dulwich Git client ([[ref]]([ref])).
- Fix an issue where no cache entry is found when calling `poetry cache clear` with a non-normalized package name ([[ref]]([ref])).
- Fix an invalid virtualenv constraint on Poetry ([[ref]]([ref])).
- Fix outdated build system requirements for Poetry ([[ref]]([ref])).

### Docs

- Add missing path segment to paths used by install.python-poetry.org ([[ref]]([ref])).
- Add recommendations about how to install Poetry in a CI environment ([[ref]]([ref])).
- Fix examples for `--with` and `--without` ([[ref]]([ref])).
- Update configuration folder path for macOS ([[ref]]([ref])).
- Improve the description of the `virtualenv.create` option ([[ref]]([ref])).
- Clarify that `poetry install` removes dependencies of non-installed extras ([[ref]]([ref])).
- Add a note about `pre-commit autoupdate` and Poetry's hooks ([[ref]]([ref])).


## [1.2.0] - 2022-08-31

### Docs

- Added note about how to add a git dependency with a subdirectory ([[ref]]([ref]))
- Fixed several style issues in the docs ([[ref]]([ref]))
- Fixed outdated info about `--only` parameter ([[ref]]([ref]))


## [1.2.0rc2] - 2022-08-26

### Fixed

- Fixed an issue where virtual environments were created unnecessarily when running `poetry self` commands ([[ref]]([ref]))
- Ensure that packages' `pretty_name` are written to the lock file ([[ref]]([ref]))

### Improvements

- Improved the consistency of `Pool().remove_repository()` to make it easier to write poetry plugins ([[ref]]([ref]))

### Docs

- Removed mentions of Python 2.7 from docs ([[ref]]([ref]))
- Added note about the difference between groups and extras ([[ref]]([ref]))


## [1.2.0rc1] - 2022-08-22

### Added

- Added support for subdirectories in git dependencies ([[ref]]([ref]))
- Added support for yanked releases and files (PEP-592) ([[ref]]([ref]))
- Virtual environments can now be created even with empty project names ([[ref]]([ref]))
- Added support for `nushell` in `poetry shell` ([[ref]]([ref]))

### Changed

- Poetry now falls back to gather metadata for dependencies via pep517 if parsing `pyproject.toml` fails ([[ref]]([ref]))
- Replaced Poetry's helper method `canonicalize_name()` with `packaging.utils.canonicalize_name()` ([[ref]]([ref]))
- Removed code for the `export` command, which is now provided via plugin ([[ref]]([ref]))
- Extras and extras dependencies are now sorted in the lock file ([[ref]]([ref]))
- Removed deprecated (1.2-only) CLI options ([[ref]]([ref]))

### Fixed

- Fixed an issue where symlinks in the lock file were not resolved ([[ref]]([ref]))
- Fixed a `tomlkit` regression resulting in inconsistent line endings ([[ref]]([ref]))
- Fixed an issue where the `POETRY_PYPI_TOKEN_PYPI` environment variable wasn't respected ([[ref]]([ref]))
- Fixed an issue where neither Python nor a managed venv can be found, when using Python from MS Store ([[ref]]([ref]))
- Improved error message of `poetry publish` in the event of an upload error ([[ref]]([ref]))
- Fixed an issue where `poetry lock` fails without output ([[ref]]([ref]))
- Fixed an issue where Windows drive mappings break virtual environment names ([[ref]]([ref]))
- `tomlkit` versions with memory leak are now avoided ([[ref]]([ref]))
- Fixed an infinite loop in the solver ([[ref]]([ref]))
- Fixed an issue where latest version was used instead of locked one for vcs dependencies with extras ([[ref]]([ref]))

### Docs

- Document use of the `subdirectory` parameter ([[ref]]([ref]))
- Document suggested `tox` config for different use cases ([[ref]]([ref]))


## [1.1.15] - 2022-08-22

### Changed

- Poetry now fallback to gather metadata for dependencies via pep517 if parsing pyproject.toml fail ([[ref]]([ref]))
- Extras and extras dependencies are now sorted in lock file ([[ref]]([ref]))


## [1.2.0b3] - 2022-07-13

**Important**: This release fixes a critical issue that prevented hashes from being retrieved when locking dependencies,
due to a breaking change on PyPI JSON API (see [[ref]]([ref])
and [the upstream change]([ref]) for more details).

After upgrading, you have to clear Poetry cache manually to get that feature working correctly again:

```bash
$ poetry cache clear pypi --all
```

### Added

- Added `--only-root` to `poetry install` to install a project without its
  dependencies ([[ref]]([ref]))

### Changed

- Improved user experience of `poetry init` ([[ref]]([ref]))
- Added default timeout for all HTTP requests, to avoid hanging
  requests ([[ref]]([ref]))
- Updated `poetry init` to better specify how to skip adding
  dependencies ([[ref]]([ref]))
- Updated Poetry repository names to avoid clashes with user-defined
  repositories ([[ref]]([ref]))

### Fixed

- Fixed an issue where extras where not handled if they did not match the case-sensitive name of the
  packages ([[ref]]([ref]))
- Fixed configuration of `experimental.system-git-client` option
  through `poetry config` ([[ref]]([ref]))
- Fixed uninstallation of git dependencies on Windows ([[ref]]([ref]))
- Fixed an issue where `~` was not correctly expanded
  in `virtualenvs.path` ([[ref]]([ref]))
- Fixed an issue where installing/locking dependencies would hang when setting an incorrect git
  repository ([[ref]]([ref]))
- Fixed an issue in `poetry publish` when keyring was not properly
  configured ([[ref]]([ref]))
- Fixed duplicated line output in console ([[ref]]([ref]))
- Fixed an issue where the same wheels where downloaded multiple times during
  installation ([[ref]]([ref]))
- Fixed an issue where dependencies hashes could not be retrieved when locking due to a breaking change on PyPI JSON
  API ([[ref]]([ref]))
- Fixed an issue where a dependency with non-requested extras could not be installed if it is requested with extras by
  another dependency ([[ref]]([ref]))
- Updated git backend to correctly read local/global git config when using dulwich as a git
  backend ([[ref]]([ref]))
- Fixed an issue where optional dependencies where not correctly exported when defining
  groups ([[ref]]([ref]))

### Docs

- Fixed configuration instructions for repositories
  specification ([[ref]]([ref]))
- Added a link to dependency specification
  from `pyproject.toml` ([[ref]]([ref]))
- Improved `zsh` autocompletion instructions ([[ref]]([ref]))
- Improved installation and update documentations ([[ref]]([ref]))
- Improved exact requirements documentation ([[ref]]([ref]))
- Added documentation for `@` operator ([[ref]]([ref]))
- Improved autocompletion documentation ([[ref]]([ref]))
- Improved `scripts` definition documentation ([[ref]]([ref]))


## [1.1.14] - 2022-07-08

### Fixed

- Fixed an issue where dependencies hashes could not be retrieved when locking due to a breaking change on PyPI JSON API ([[ref]]([ref]))


## [1.2.0b2] - 2022-06-07

### Added

- Added support for multiple-constraint direct origin dependencies with the same
  version ([[ref]]([ref]))
- Added support disabling TLS verification for custom package sources via `poetry config certificates.<repository>.cert false` ([[ref]]([ref])
- Added new configuration (`virtualenvs.prompt`) to customize the prompt of the Poetry-managed virtual environment ([[ref]]([ref]))
- Added progress indicator to `download_file` (used when downloading dists) ([[ref]]([ref]))
- Added `--dry-run` to `poetry version` command ([[ref]]([ref]))
- Added `--why` to `poetry show` ([[ref]]([ref]))
- Added support for single page (html) repositories ([[ref]]([ref]))
- Added support for PEP 508 strings when adding
  dependencies via `poetry add` command ([[ref]]([ref]))
- Added `--no-cache` as a global option ([[ref]]([ref]))
- Added cert retrieval for HTTP requests made by Poetry ([[ref]]([ref]))
- Added `--skip-existing` to `poetry publish` ([[ref]]([ref]))
- Added `--all-extras` to `poetry install` ([[ref]]([ref]))
- Added new `poetry self` sub-commands to manage plugins and/or system environment packages, eg: keyring backends ([[ref]]([ref]))
- Added new configuration (`installer.no-binary`) to allow selection of non-binary distributions when installing a dependency ([[ref]]([ref]))

### Changed

- `poetry plugin` commands are now deprecated in favor of the more generic `poetry self`
  commands ([[ref]]([ref]))
- When creating new projects, Poetry no longer restricts README extensions to `md` and `rst` ([[ref]]([ref]))
- Changed the provider to allow fallback to installed packages ([[ref]]([ref]))
- Solver now correctly handles and prefers direct reference constraints (vcs, file etc.) over public version identifiers ([[ref]]([ref]))
- Changed the build script behavior to create an ephemeral build environment when a build script is
  specified ([[ref]]([ref]))
- Improved performance when determining PEP 517 metadata from sources ([[ref]]([ref]))
- Project package sources no longer need to be redefined as global repositories when configuring credentials ([[ref]]([ref]))
- Replaced external git command use with dulwich, in order to force the legacy behaviour set `experimental.system-git-client` configuration to `true` ([[ref]]([ref]))
- Improved http request handling for sources and multiple paths on same netloc ([[ref]]([ref]))
- Made `no-pip` and `no-setuptools` configuration explicit ([[ref]]([ref]))
- Improved application logging, use of `-vv` now provides more debug information ([[ref]]([ref]))
- Renamed implicit group `default` to `main` ([[ref]]([ref]))
- Replaced in-tree implementation of `poetry export`
  with `poetry-plugin-export` ([[ref]]([ref]))
- Changed the password manager behavior to use a `"null"` keyring when
  disabled ([[ref]]([ref]))
- Incremental improvement of Solver performance ([[ref]]([ref]))
- Newly created virtual environments on macOS now are excluded from Time Machine backups ([[ref]]([ref]))
- Poetry no longer raises an exception when a package is not found on PyPI ([[ref]]([ref]))
- Update `packaging` dependency to use major version 21, this change forces Poetry to drop support for managing Python 2.7 environments ([[ref]]([ref]))

### Fixed

- Fixed `poetry update --dry-run` to not modify `poetry.lock` ([[ref]]([ref]), [[ref]]([ref]), [[ref]]([ref]))
- Fixed [[ref]]([ref]) where export fails to resolve dependencies with more than one
  path ([[ref]]([ref]))
- Fixed an issue where the environment variables `POETRY_CONFIG_DIR` and `POETRY_CACHE_DIR` were not being respected ([[ref]]([ref]))
- Fixed [[ref]]([ref]) and [[ref]]([ref]) by handling invalid distributions
  gracefully ([[ref]]([ref]))
- Fixed an issue where the provider ignored subdirectory when merging and improve subdirectory support for vcs
  deps ([[ref]]([ref]))
- Fixed an issue where users could not select an empty choice when selecting
  dependencies ([[ref]]([ref]))
- Fixed an issue where `poetry init -n` crashes in a root directory ([[ref]]([ref]))
- Fixed an issue where Solver errors arise due to wheels having different Python
  constraints ([[ref]]([ref]))
- Fixed an issue where editable path dependencies using `setuptools` could not be correctly installed ([[ref]]([ref]))
- Fixed flicker when displaying executor operations ([[ref]]([ref]))
- Fixed an issue where the `poetry lock --no-update` only sorted by name and not by name and
  version ([[ref]]([ref]))
- Fixed an issue where the Solver fails when a dependency has multiple constrained dependency definitions for the same
  package ([[ref]]([ref]))
- Fixed an issue where dependency resolution takes a while because Poetry checks all possible combinations
  even markers are mutually exclusive ([[ref]]([ref]))
- Fixed incorrect version selector constraint ([[ref]]([ref]))
- Fixed an issue where `poetry lock --no-update` dropped
  packages ([[ref]]([ref]))
- Fixed an issue where packages were incorrectly grouped when
  exporting ([[ref]]([ref]))
- Fixed an issue where lockfile always updates when using private
  sources ([[ref]]([ref]))
- Fixed an issue where the solver did not account for selected package features ([[ref]]([ref]))
- Fixed an issue with console script execution of editable dependencies on Windows ([[ref]]([ref]))
- Fixed an issue where editable builder did not write PEP-610 metadata ([[ref]]([ref]))
- Fixed an issue where Poetry 1.1 lock files were incorrectly identified as not fresh ([[ref]]([ref]))

### Docs

- Updated plugin management commands ([[ref]]([ref]))
- Added the `--readme` flag to documentation ([[ref]]([ref]))
- Added example for multiple maintainers ([[ref]]([ref]))
- Updated documentation for issues [[ref]]([ref]), [[ref]]([ref]), [[ref]]([ref]), [[ref]]([ref]) and [[ref]]([ref]) ([[ref]]([ref]))
- Added `poetry.toml` note in configuration ([[ref]]([ref]))
- Add documentation for `poetry about`, `poetry help`, `poetrylist`, and the `--full-path` and `--all` options
  documentation ([[ref]]([ref]))
- Added more clarification to the `--why` flag ([[ref]]([ref]))
- Updated documentation to refer to PowerShell for Windows, including
  instructions ([[ref]]([ref]), [[ref]]([ref]))
- Added PEP 508 name requirement ([[ref]]([ref]))
- Added example for each section of pyproject.toml ([[ref]]([ref]))
- Added documentation for `--local` to fix issue [[ref]]([ref]) ([[ref]]([ref]))
- Added troubleshooting documentation for using proper quotation with
  ZSH ([[ref]]([ref]))
- Added information on git and basic http auth ([[ref]]([ref]))
- Removed ambiguity about PEP 440 and semver ([[ref]]([ref]))
- Removed Pipenv comparison ([[ref]]([ref]))
- Improved dependency group related documentation ([[ref]]([ref]))
- Added documentation for default directories used by Poetry ([[ref]]([ref]))
- Added warning about credentials preserved in shell history ([[ref]]([ref]))
- Improved documentation of the `readme` option, including multiple files and additional formats ([[ref]]([ref]))
- Improved contributing documentation ([[ref]]([ref]))
- Remove all references to `--dev-only` option ([[ref]]([ref]))


## [1.2.0b1] - 2022-03-17

### Fixed

- Fixed an issue where the system environment couldn't be detected ([[ref]]([ref])).
- Fixed another issue where the system environment couldn't be detected ([[ref]]([ref])).
- Replace deprecated requests parameter in uploader ([[ref]]([ref])).
- Fix an issue where venv are detected as broken when using MSys2 on windows ([[ref]]([ref])).
- Fixed an issue where the cache breaks on windows ([[ref]]([ref])).
- Fixed an issue where a whitespace before a semicolon was missing on `poetry export` ([[ref]]([ref])).
- Fixed an issue where markers were not correctly assigned to nested dependencies ([[ref]]([ref])).
- Recognize one digit version in wheel filenames ([[ref]]([ref])).
- Fixed an issue when `locale` is unset ([[ref]]([ref])).
- Fixed an issue where the fallback to another interpreter didn't work ([[ref]]([ref])).
- Merge any marker constraints into constraints with specific markers ([[ref]]([ref])).
- Normalize path before hashing so that the generated venv name is independent of case on Windows ([[ref]]([ref])).
- Fixed an issue where a dependency wasn't upgrade by using `@latest` on `poetry update` ([[ref]]([ref])).
- Fixed an issue where conda envs in windows are always reported as broken([[ref]]([ref])).
- Fixed an issue where Poetry doesn't find its own venv on `poetry self update` ([[ref]]([ref])).
- Fix misuse of pretty_constraint ([[ref]]([ref])).
- Fixed an issue where the reported python version used for venv creation wasn't correct ([[ref]]([ref])).
- Fixed an issue where the searched package wasn't display in the interactive dialog of `poetry init` ([[ref]]([ref])).
- Fixed an issue where Poetry raises an exception on `poetry show` when no lock files exists ([[ref]]([ref])).
- Fixed an issue where Poetry crashes when optional `vcs_info.requested_version` in `direct_url.json` wasn't included ([[ref]]([ref])).
- Fixed an issue where dependencies with extras were updated despite using `--no-update` ([[ref]]([ref])).
- Fixed various places where poetry writes messages to stdout instead of stderr ([[ref]]([ref]), [[ref]]([ref])).
- Ensured that when complete packages are created dependency inherits source and resolved refs from package ([[ref]]([ref])).
- Ensured that when complete packages are created dependency inherits subdirectory from package if supported ([[ref]]([ref])).
- Fixed an issue where `POETRY_EXPERIMENTAL_NEW_INSTALLER` needs to be set to an empty string to disable it ([[ref]]([ref])).

### Added

- `poetry show <package>` now also shows which packages depend on it ([[ref]]([ref])).
- The info dialog by `poetry about` now contains version information about installed poetry and poetry-core ([[ref]]([ref])).
- Print error message when `poetry publish` fails ([[ref]]([ref])).
- Added in info output to `poetry lock --check` ([[ref]]([ref])).
- Added new argument `--all` for `poetry env remove` to delete all venv of a project at once ([[ref]]([ref])).
- Added new argument `--without-urls` for `poetry export` to exclude source repository urls from the exported file ([[ref]]([ref])).
- Added a new `installer.max-workers` property to the configuration ([[ref]]([ref])).
- Added experimental option `virtualenvs.prefer-active-python` to detect current activated python ([[ref]]([ref])).
- Added better windows shell support ([[ref]]([ref])).

### Changed

- Drop python3.6 support ([[ref]]([ref])).
- Exit with callable return code in generated script ([[ref]]([ref])).
- Internal use of the `pep517` high level interfaces for package metadata inspections have been replaced with the `build` package. ([[ref]]([ref])).
- Poetry now raises an error if the python version in the project environment is no longer compatible with the project ([[ref]]([ref])).


## [1.1.13] - 2022-02-09

### Fixed

- Fixed an issue where envs in MSYS2 always reported as broken ([[ref]]([ref]))
- Fixed an issue where conda envs in windows are always reported as broken([[ref]]([ref]))
- Fixed an issue where Poetry doesn't find its own venv on `poetry self update` ([[ref]]([ref]))


## [1.1.12] - 2021-11-27

### Fixed

- Fixed broken caches on Windows due to `Path` starting with a slash ([[ref]]([ref]))
- Fixed `JSONDecodeError` when installing packages by updating `cachecontrol` version ([[ref]]([ref]))
- Fixed dropped markers in dependency walk ([[ref]]([ref]))


## [1.1.11] - 2021-10-04

### Fixed

- Fixed errors when installing packages on Python 3.10. ([[ref]]([ref]))
- Fixed an issue where the wrong `git` executable could be used on Windows. ([[ref]]([ref]))
- Fixed an issue where the Python 3.10 classifier was not automatically added. ([[ref]]([ref]))


## [1.1.10] - 2021-09-21

### Fixed

-   Fixed an issue where non-sha256 hashes were not checked. ([[ref]]([ref]))


## [1.1.9] - 2021-09-18

### Fixed

-   Fixed a security issue where file hashes were not checked prior to installation. ([[ref]]([ref]), [[ref]]([ref]), [[ref]]([ref]))
-   Fixed the detection of the system environment when the setting `virtualenvs.create` is deactivated. ([[ref]]([ref]))
-   Fixed an issue where unsafe parameters could be passed to `git` commands. ([[ref]]([ref]))
-   Fixed an issue where the wrong `git` executable could be used on Windows. ([[ref]]([ref]))


## [1.1.8] - 2021-08-19

### Fixed

-   Fixed an error with repository prioritization when specifying secondary repositories. ([[ref]]([ref]))
-   Fixed the detection of the system environment when the setting `virtualenvs.create` is deactivated. ([[ref]]([ref]), [[ref]]([ref]))
-   Fixed the evaluation of relative path dependencies. ([[ref]]([ref]))
-   Fixed environment detection for Python 3.10 environments. ([[ref]]([ref]))
-   Fixed an error in the evaluation of `in/not in` markers ([[ref]]([ref]))


## [1.2.0a2] - 2021-08-01

### Added

- Poetry now supports dependency groups. ([[ref]]([ref]))
- The `install` command now supports a `--sync` option to synchronize the environment with the lock file. ([[ref]]([ref]))

### Changed

- Improved the way credentials are retrieved to better support keyring backends. ([[ref]]([ref]))
- The `--remove-untracked` option of the `install` command is now deprecated in favor of the new `--sync` option. ([[ref]]([ref]))
- The user experience when installing dependency groups has been improved. ([[ref]]([ref]))

### Fixed

- Fixed performance issues when resolving dependencies. ([[ref]]([ref]))
- Fixed an issue where transitive dependencies of directory or VCS dependencies were not installed or otherwise removed. ([[ref]]([ref]))
- Fixed the behavior of the `init` command in non-interactive mode. ([[ref]]([ref]))
- Fixed the detection of the system environment when the setting `virtualenvs.create` is deactivated. ([[ref]]([ref]))
- Fixed the display of possible solutions for some common errors. ([[ref]]([ref]))


## [1.1.7] - 2021-06-25

Note: Lock files might need to be regenerated for the first fix below to take effect.\
You can use `poetry lock` to do so without the `--no-update` option.

### Changed

-   This release is compatible with the `install-poetry.py` installation script to ease the migration path from `1.1` releases to `1.2` releases. ([[ref]]([ref]))

### Fixed

-   Fixed an issue where transitive dependencies of directory or VCS dependencies were not installed or otherwise removed. ([[ref]]([ref]))
-   Fixed an issue where the combination of the `--tree` and `--no-dev` options for the show command was still displaying development dependencies. ([[ref]]([ref]))


## [1.2.0a1] - 2021-05-21

This release is the first testing release of the upcoming 1.2.0 version.

It **drops** support for Python 2.7 and 3.5.

### Added

- Poetry now supports a plugin system to alter or expand Poetry's functionality. ([[ref]]([ref]))
- Poetry now supports [PEP 610](https://www.python.org/dev/peps/pep-0610/). ([[ref]]([ref]))
- Several configuration options to better control the way virtual environments are created are now available. ([[ref]]([ref]), [[ref]]([ref])).
- The `new` command now supports namespace packages. ([[ref]]([ref]))
- The `add` command now supports the `--editable` option to add packages in editable mode. ([[ref]]([ref]))

### Changed

- Python 2.7 and 3.5 are no longer supported. ([[ref]]([ref]))
- The usage of the `get-poetry.py` script is now deprecated and is replaced by the `install-poetry.py` script. ([[ref]]([ref]))
- Directory dependencies are now in non-develop mode by default. ([poetry-core#98]([ref]))
- Improved support for PEP 440 specific versions that do not abide by semantic versioning. ([poetry-core#140]([ref]))
- Improved the CLI experience and performance by migrating to the latest version of Cleo. ([[ref]]([ref]))
- Packages previously considered as unsafe (`pip`, `setuptools`, `wheels` and `distribute`) can now be managed as any other package. ([[ref]]([ref]))
- The `new` command now defaults to the Markdown format for README files. ([[ref]]([ref]))

### Fixed

- Fixed an error where command line options were not taken into account when using the `run` command. ([[ref]]([ref]))
- Fixed an error in the way custom repositories were resolved. ([[ref]]([ref]))


## [1.1.6] - 2021-04-14

### Fixed
-   Fixed export format for path dependencies. ([[ref]]([ref]))
-   Fixed errors caused by environment modification when executing some commands. ([[ref]]([ref]))
-   Fixed handling of wheel files with single-digit versions. ([[ref]]([ref]))
-   Fixed an error when handling single-digit Python markers. ([poetry-core#156]([ref]))
-   Fixed dependency markers not being properly copied when changing the constraint leading to resolution errors. ([poetry-core#163]([ref]))
-   Fixed an error where VCS dependencies were always updated. ([[ref]]([ref]))
-   Fixed an error where the incorrect version of a package was locked when using environment markers. ([[ref]]([ref]))


## [1.1.5] - 2021-03-04

### Fixed
- Fixed an error in the export command when no lock file existed and a verbose flag was passed to the command. ([ref])
- Fixed an error where the pyproject.toml was not reverted when using the add command. ([ref])
- Fixed errors when using non-HTTPS indices. ([ref])
- Fixed errors when handling simple indices redirection. ([ref])
- Fixed errors when trying to handle newer wheels by using the latest version of poetry-core and packaging. ([ref])
- Fixed an error when using some versions of poetry-core due to an incorrect import. ([ref])


## [1.1.4] - 2020-10-23

### Added

- Added `installer.parallel` boolean flag (defaults to `true`) configuration to enable/disable parallel execution of operations when using the new installer. ([[ref]]([ref]))

### Changed

- When using system environments as an unprivileged user, user site and bin directories are created if they do not already exist. ([[ref]]([ref]))

### Fixed

- Fixed editable installation of poetry projects when using system environments. ([[ref]]([ref]))
- Fixed locking of nested extra activations. If you were affected by this issue, you will need to regenerate the lock file using `poetry lock --no-update`.  ([[ref]]([ref]))
- Fixed prioritisation of non-default custom package sources. ([[ref]]([ref]))
- Fixed detection of installed editable packages when non-poetry managed `.pth` file exists. ([[ref]]([ref]))
- Fixed scripts generated by editable builder to use valid import statements. ([[ref]]([ref]))
- Fixed recursion error when locked dependencies contain cyclic dependencies. ([[ref]]([ref]))
- Fixed propagation of editable flag for VCS dependencies. ([[ref]]([ref]))


## [1.1.3] - 2020-10-14

### Changed

- Python version support deprecation warning is now written to `stderr`. ([[ref]]([ref]))

### Fixed

- Fixed `KeyError` when `PATH` is not defined in environment variables. ([[ref]]([ref]))
- Fixed error when using `config` command in a directory with an existing `pyproject.toml` without any Poetry configuration. ([[ref]]([ref]))
- Fixed incorrect inspection of package requirements when same dependency is specified multiple times with unique markers. ([[ref]]([ref]))
- Fixed `show` command to use already resolved package metadata. ([[ref]]([ref]))
- Fixed multiple issues with `export` command output when using `requirements.txt` format. ([[ref]]([ref]))


## [1.1.2] - 2020-10-06

### Changed
- Dependency installation of editable packages and all uninstall operations are now performed serially within their corresponding priority groups. ([[ref]]([ref]))
- Improved package metadata inspection of nested poetry projects within project path dependencies. ([[ref]]([ref]))

### Fixed

- Fixed export of `requirements.txt` when project dependency contains git dependencies. ([[ref]]([ref]))


## [1.1.1] - 2020-10-05

### Added

- Added `--no-update` option to `lock` command. ([[ref]]([ref]))

### Fixed

- Fixed resolution of packages with missing required extras. ([[ref]]([ref]))
- Fixed export of `requirements.txt` dependencies to include development dependencies. ([[ref]]([ref]))
- Fixed incorrect selection of unsupported binary distribution formats when selecting a package artifact to install. ([[ref]]([ref]))
- Fixed incorrect use of system executable when building package distributions via `build` command. ([[ref]]([ref]))
- Fixed errors in `init` command  when specifying `--dependency` in non-interactive mode when a `pyproject.toml` file already exists. ([[ref]]([ref]))
- Fixed incorrect selection of configured source url when a publish repository url configuration with the same name already exists. ([[ref]]([ref]))
- Fixed dependency resolution issues when the same package is specified in multiple dependency extras. ([[ref]]([ref]))


## [1.1.0] - 2020-10-01

### Changed

- The `init` command will now use existing `pyproject.toml` if possible ([[ref]]([ref])).
- Error messages when metadata information retrieval fails have been improved  ([[ref]]([ref])).

### Fixed

- Fixed parsing of version constraint for `rc` prereleases ([[ref]]([ref])).
- Fixed how some metadata information are extracted from `setup.cfg` files ([[ref]]([ref])).
- Fixed return codes returned by the executor ([[ref]]([ref])).
- Fixed whitespaces not being accepted for the list of extras when adding packages ([[ref]]([ref])).
- Fixed repositories specified in the `pyproject.toml` file not being taken into account for authentication when downloading packages ([[ref]]([ref])).
- Fixed permission errors when installing the root project if the `site-packages` directory is not writeable ([[ref]]([ref])).
- Fixed environment marker propagation when exporting to the `requirements.txt` format  ([[ref]]([ref])).
- Fixed errors when paths in run command contained spaces ([[ref]]([ref])).


## [1.1.0rc1] - 2020-09-25

### Changed

- The `virtualenvs.in-project` setting will now always be honored, if set explicitly, regardless of the presence of a `.venv` directory ([[ref]]([ref])).
- Adding packages already present in the `pyproject.toml` file will no longer raise an error ([[ref]]([ref])).
- Errors when authenticating against custom repositories will now be logged ([[ref]]([ref])).

### Fixed

- Fixed an error on Python 3.5 when resolving URL dependencies ([[ref]]([ref])).
- Fixed the `dependency` option of the `init` command being ignored ([[ref]]([ref])).
- Fixed the `show` command displaying erroneous information following the changes in the lock file format ([[ref]]([ref])).
- Fixed dependency resolution errors due to invalid python constraints propagation ([[ref]]([ref])).


## [1.1.0b4] - 2020-09-23

### Changed

- When running under Python 2.7 on Windows, install command will be limited to one worker to mitigate threading issue ([[ref]]([ref])).


## [1.1.0b3] - 2020-09-18

### Changed

- Improved the error reporting when HTTP error are encountered for legacy repositories ([[ref]]([ref])).
- When displaying the name of packages retrieved from remote repositories, the original name will now be used ([[ref]]([ref])).
- Failed package downloads will now be retried on connection errors ([[ref]]([ref])).
- Path dependencies will now be installed as editable only when `develop` option is set to `true` ([[ref]]([ref])).

### Fixed

- Fixed the detection of the type of installed packages ([[ref]]([ref])).
- Fixed deadlocks when installing packages on systems not supporting non-ascii characters ([[ref]]([ref])).
- Fixed handling of wildcard constraints for packages with prereleases only ([[ref]]([ref])).
- Fixed dependencies of some packages not being discovered by ensuring we use the PEP-516 backend if specified  ([[ref]]([ref])).
- Fixed recursion errors when retrieving extras ([[ref]]([ref])).
- Fixed `PyPI` always being displayed when publishing even for custom repositories ([[ref]]([ref])).
- Fixed handling of packages extras when resolving dependencies ([[ref]]([ref])).


## [1.1.0b2] - 2020-07-24

### Changed

- Added support for build scripts without the `setup.py` file generation in the editable builder ([[ref]]([ref])).

### Fixed

- Fixed an error occurring when using older lock files ([[ref]]([ref])).


## [1.1.0b1] - 2020-07-24

### Changed

- Virtual environments will now exclusively be built with `virtualenv` ([[ref]]([ref])).
- Support for Python 2.7 and 3.5 is now officially deprecated and a warning message will be displayed ([[ref]]([ref])).
- Improved metadata inspection of packages by using the PEP-517 build system ([[ref]]([ref])).

### Fixed

- Fixed parallel tasks not being cancelled when the installation is interrupted or has failed ([[ref]]([ref])).
- Fixed an error where the editable builder would not expose all packages ([[ref]]([ref])).
- Fixed an error for Python 2.7 when a file could not be downloaded in the installer ([[ref]]([ref])).
- Fixed the lock file `content-hash` value not being updated when using the `add` and `remove` commands ([[ref]]([ref])).
- Fixed incorrect resolution errors being raised for packages with python requirements ([[ref]]([ref])).
- Fixed an error causing the build log messages to no longer be displayed ([[ref]]([ref])).


## [1.0.10] - 2020-07-21

### Changed

- The lock files are now versioned to ease transitions for lock file format changes, with warnings being displayed on incompatibility detection ([[ref]]([ref])).
- The `init` and `new` commands will now provide hints on invalid given licenses ([[ref]]([ref])).

### Fixed

- Fixed error messages when the authors specified in the `pyproject.toml` file are invalid ([[ref]]([ref])).
- Fixed empty `.venv` directories being deleted ([[ref]]([ref])).
- Fixed the `shell` command for `tcsh` shells ([[ref]]([ref])).
- Fixed errors when installing directory or file dependencies in some cases ([[ref]]([ref])).


## [1.1.0a3] - 2020-07-10

### Added

- New installer which provides a faster and better experience ([[ref]]([ref])).

### Fixed

- Fixed resolution error when handling duplicate dependencies with environment markers ([[ref]]([ref])).
- Fixed erroneous resolution errors when resolving packages to install ([[ref]]([ref])).
- Fixed errors when detecting installed editable packages ([[ref]]([ref])).


## [1.1.0a2] - 2020-06-26

Note that lock files generated with this release are not compatible with previous releases of Poetry.

### Added

- The `install` command now supports a `--remove-untracked` option to ensure only packages from the lock file are present in the environment ([[ref]]([ref])).
- Some errors will now be provided with possible solutions and links to the documentation ([[ref]]([ref])).

### Changed

- Editable installations of Poetry projects have been improved and are now faster ([[ref]]([ref])).
- Improved the accuracy of the dependency resolver in case of dependencies with environment markers ([[ref]]([ref]))
- Environment markers of dependencies are no longer stored in the lock file ([[ref]]([ref])).
- Improved the way connection errors are handled when publishing ([[ref]]([ref])).

### Fixed

- Fixed errors when handling duplicate dependencies with environment markers ([[ref]]([ref])).
- Fixed the detection of installed packages ([[ref]]([ref])).


## [1.1.0a1] - 2020-03-27

This release **must** be downloaded via the `get-poetry.py` script and not via the `self update` command.

### Added

- Added a new `--dry-run` option to the `publish` command ([[ref]]([ref])).

### Changed

- The core features of Poetry have been extracted in to a separate library: `poetry-core` ([[ref]]([ref])).
- The build backend is no longer `poetry.masonry.api` but `poetry.core.masonry.api` which requires `poetry-core>=1.0.0a5` ([[ref]]([ref])).
- The exceptions are now beautifully displayed in the terminal with various level of details depending on the verbosity ([2230]([ref])).


## [1.0.9] - 2020-06-09

### Fixed

- Fixed an issue where packages from custom indices where continuously updated ([[ref]]([ref])).
- Fixed errors in the way Python environment markers were parsed and generated ([[ref]]([ref])).


## [1.0.8] - 2020-06-05

### Fixed

- Fixed a possible error when installing the root package ([[ref]]([ref])).
- Fixed an error where directory and VCS dependencies were not installed ([[ref]]([ref])).


## [1.0.7] - 2020-06-05

### Fixed

- Fixed an error when trying to execute some packages `setup.py` file ([[ref]]([ref])).


## [1.0.6] - 2020-06-05

### Changed

- The `self update` command has been updated in order to handle future releases of Poetry ([[ref]]([ref])).

### Fixed

- Fixed an error were a new line was not written when displaying the virtual environment's path with `env info` ([[ref]]([ref])).
- Fixed a misleading error message when the `packages` property was empty ([[ref]]([ref])).
- Fixed shell detection by using environment variables ([[ref]]([ref])).
- Fixed the removal of VCS dependencies ([[ref]]([ref])).
- Fixed generated wheel ABI tags for Python 3.8 ([[ref]]([ref])).
- Fixed a regression when building stub-only packages ([[ref]]([ref])).
- Fixed errors when parsing PEP-440 constraints with whitespace ([[ref]]([ref])).
- Fixed PEP 508 representation of VCS dependencies ([[ref]]([ref])).
- Fixed errors when source distributions were read-only ([[ref]]([ref])).
- Fixed dependency resolution errors and inconsistencies with directory, file and VCS dependencies ([[ref]]([ref])).
- Fixed custom repositories information not being properly locked ([[ref]]([ref])).


## [1.0.5] - 2020-02-29

### Fixed

- Fixed an error when building distributions if the `git` executable was not found ([[ref]]([ref])).
- Fixed various errors when reading Poetry's TOML files by upgrading [tomlkit](https://github.com/sdispater/tomlkit).


## [1.0.4] - 2020-02-28

### Fixed

- Fixed the PyPI URL used when installing packages ([[ref]]([ref])).
- Fixed errors when the author's name contains special characters ([[ref]]([ref])).
- Fixed VCS excluded files detection when building wheels ([[ref]]([ref])).
- Fixed packages detection when building sdists ([[ref]]([ref])).
- Fixed the local `.venv` virtual environment not being displayed in `env list` ([[ref]]([ref])).
- Fixed incompatibilities with the most recent versions of `virtualenv` ([[ref]]([ref])).
- Fixed Poetry's own vendor dependencies being retrieved when updating dependencies ([[ref]]([ref])).
- Fixed encoding of credentials in URLs ([[ref]]([ref])).
- Fixed url constraints not being accepted in multi-constraints dependencies ([[ref]]([ref])).
- Fixed an error where credentials specified via environment variables were not retrieved ([[ref]]([ref])).
- Fixed an error where git dependencies referencing tags were not locked to the corresponding commit ([[ref]]([ref])).
- Fixed an error when parsing packages `setup.py` files ([[ref]]([ref])).
- Fixed an error when parsing some git URLs ([[ref]]([ref])).


## [1.0.3] - 2020-01-31

### Fixed

- Fixed an error which caused the configuration environment variables (like `POETRY_HTTP_BASIC_XXX_PASSWORD`) to not be used ([[ref]]([ref])).
- Fixed an error where the `--help` option was not working ([[ref]]([ref])).
- Fixed an error where packages from private indices were not decompressed properly ([[ref]]([ref])).
- Fixed an error where the version of some PEP-508-formatted wheel dependencies was not properly retrieved ([[ref]]([ref])).
- Fixed internal regexps to avoid potential catastrophic backtracking errors ([[ref]]([ref])).
- Fixed performance issues when custom indices were defined in the `pyproject.toml` file ([[ref]]([ref])).
- Fixed the `get_requires_for_build_wheel()` function of `masonry.api` which wasn't returning the proper result ([[ref]]([ref])).


## [1.0.2] - 2020-01-10

### Fixed

- Reverted a previous fix ([[ref]]([ref])) which was causing errors for projects with file and/or directory dependencies ([[ref]]([ref])).


## [1.0.1] - 2020-01-10

### Fixed

- Fixed an error in `env use` where the wrong Python executable was being used to check compatibility ([[ref]]([ref])).
- Fixed an error where VCS dependencies were not properly categorized as development dependencies ([[ref]]([ref])).
- Fixed an error where some shells would no longer be usable after using the `shell` command ([[ref]]([ref])).
- Fixed an error where explicitly included files where not included in wheel distributions ([[ref]]([ref])).
- Fixed an error where some Git dependencies url were not properly parsed ([[ref]]([ref])).
- Fixed an error in the `env` commands on Windows if the path to the executable contained a space ([[ref]]([ref])).
- Fixed several errors and UX issues caused by `keyring` on some systems ([[ref]]([ref])).
- Fixed errors when trying to detect installed packages ([[ref]]([ref])).
- Fixed an error when packaging projects where Python packages were not properly detected ([[ref]]([ref])).
- Fixed an error where local file dependencies were exported as editable when using the `export` command ([[ref]]([ref])).
- Fixed the way environment markers are propagated and evaluated when resolving dependencies ([[ref]]([ref]), [[ref]]([ref])).
- Fixed an error in the PEP-508 compliant representation of directory and file dependencies ([[ref]]([ref])).
- Fixed an error where invalid virtual environments would be silently used. They will not be recreated and a warning will be displayed ([[ref]]([ref])).
- Fixed an error where dependencies were not properly detected when reading the `setup.py` file in some cases ([[ref]]([ref])).


## [1.0.0] - 2019-12-12

### Added

- Added an `export` command to export the lock file to other formats (only `requirements.txt` is currently supported).
- Added a `env info` command to get basic information about the current environment.
- Added a `env use` command to control the Python version used by the project.
- Added a `env list` command to list the virtualenvs associated with the current project.
- Added a `env remove` command to delete virtualenvs associated with the current project.
- Added support for `POETRY_HOME` declaration within `get-poetry.py`.
- Added support for declaring a specific source for dependencies.
- Added support for disabling PyPI and making another repository the default one.
- Added support for declaring private repositories as secondary.
- Added the ability to specify packages on a per-format basis.
- Added support for custom urls in metadata.
- Full environment markers are now supported for dependencies via the `markers` property.
- Added the ability to specify git dependencies directly in `add`, it no longer requires the `--git` option.
- Added the ability to specify path dependencies directly in `add`, it no longer requires the `--path` option.
- Added support for url dependencies ([[ref]]([ref])).
- Publishing to PyPI using [API tokens](https://pypi.org/help/#apitoken) is now supported ([[ref]]([ref])).
- Licenses can now be identified by their full name.
- Added support for custom certificate authority and client certificates for private repositories.
- Poetry can now detect and use Conda environments.

### Changed

- Slightly changed the lock file, making it potentially incompatible with previous Poetry versions.
- The `cache:clear` command has been renamed to `cache clear`.
- The `debug:info` command has been renamed to `debug info`.
- The `debug:resolve` command has been renamed to `debug resolve`.
- The `self:update` command has been renamed to `self update`.
- Changed the way virtualenvs are stored (names now depend on the project's path).
- The `--git` option of the `add` command has been removed.
- The `--path` option of the `add` command has been removed.
- The `add` command will now automatically select the latest prerelease if only prereleases are available.
- The `add` command can now update a dependencies if an explicit constraint is given ([[ref]]([ref])).
- Removed the `--develop` option from the `install` command.
- Improved UX when searching for packages in the `init` command.
- The `shell` command has been improved.
- The `poetry run` command now uses `os.execvp()` rather than spawning a new subprocess.
- Specifying dependencies with `allows-prereleases` in the `pyproject.toml` file is deprecated for consistency with the `add` command. Use `allow-prereleases` instead.
- Improved the error message when the lock file is invalid.
- Whenever Poetry needs to use the "system" Python, it will now call `sys.executable` instead of the `python` command.
- Improved the error message displayed on conflicting Python requirements ([[ref]]([ref])).
- Improved the `site-packages` directory detection ([[ref]]([ref])).

### Fixed

- Fixed transitive extra dependencies being removed when updating a specific dependency.
- The `pyproject.toml` configuration is now properly validated.
- Fixed installing Poetry-based packages breaking with `pip`.
- Fixed packages with empty markers being added to the lock file.
- Fixed invalid lock file generation in some cases.
- Fixed local version identifier handling in wheel file names.
- Fixed packages with invalid metadata triggering an error instead of being skipped.
- Fixed the generation of invalid lock files in some cases.
- Git dependencies are now properly locked to a specific revision when specifying a branch or a tag.
- Fixed the behavior of the `~=` operator.
- Fixed dependency resolution for conditional development dependencies.
- Fixed generated dependency constraints when they contain inequality operators.
- The `run` command now properly handles the `--` separator.
- Fixed some issues with `path` dependencies being seen as `git` dependencies.
- Fixed various issues with the way `extra` markers in dependencies were handled.
- Fixed the option conflicts in the `run` command.
- Fixed wrong latest version being displayed when executing `show -l`.
- Fixed `TooManyRedirects` errors being raised when resolving dependencies.
- Fixed custom indices dependencies being constantly updated.
- Fixed the behavior of the `--install` option of the debug resolve command.
- Fixed an error in `show` when using the `-o/--outdated` option.
- Fixed PEP 508 url dependency handling.
- Fixed excluded files via the `exclude` being included in distributions.
- Fixed  an error in `env use` if the `virtualenvs.in-project` setting is activated ([[ref]]([ref]))
- Fixed handling of `empty` and `any` markers in unions of markers ([[ref]]([ref])).


## [0.12.17] - 2019-07-03

### Fixed

- Fixed dependency resolution with circular dependencies.
- Fixed encoding errors when reading files on Windows. (Thanks to a contributor)
- Fixed unclear errors when executing commands in virtual environments. (Thanks to a contributor)
- Fixed handling of `.venv` when it's not a directory. (Thanks to a contributor)


## [0.12.16] - 2019-05-17

### Fixed

- Fixed packages with no hashes retrieval for legacy repositories.
- Fixed multiple constraints for dev dependencies.
- Fixed dependency resolution failing on badly formed package versions instead of skipping.
- Fixed permissions of built wheels.


## [0.12.15] - 2019-05-03

### Fixed

- Fixed an `AttributeError` in the editable builder.
- Fixed resolution of packages with only Python 3 wheels and sdist when resolving for legacy repositories.
- Fixed non-sha256 hashes retrieval for legacy repositories.


## [0.12.14] - 2019-04-26

### Fixed

- Fixed root package installation for pure Python packages.


## [0.12.13] - 2019-04-26

### Fixed

- Fixed root package installation with `pip>=19.0`.
- Fixed packages not being removed after using the `remove` command.


## [0.12.12] - 2019-04-11

### Fixed

- Fix lock idempotency.
- Fix markers evaluation for `python_version` with precision < 3.
- Fix permissions of the `dist-info` files.
- Fix `prepare_metadata_for_build_wheel()` missing in the build backend.
- Fix metadata inconsistency between wheels and sdists.
- Fix parsing of `platform_release` markers.
- Fix metadata information when the project has git dependencies.
- Fix error reporting when publishing fails.
- Fix retrieval of `extras_require` in some `setup.py` files. (Thanks to a contributor)
- Fix wheel compression when building. (Thanks to a contributor)
- Improve retrieval of information for packages with two python specific wheels.
- Fix request authentication when credentials are included in URLs. (Thanks to a contributor)


## [0.12.11] - 2019-01-13

### Fixed

- Fixed the way packages information are retrieved for legacy repositories.
- Fixed an error when adding packages with invalid versions.
- Fixed an error when resolving directory dependencies with no sub dependencies.
- Fixed an error when locking packages with no description.
- Fixed path resolution for transitive file dependencies.
- Fixed multiple constraints handling for the root package.
- Fixed exclude functionality on case sensitive systems.


## [0.12.10] - 2018-11-22

### Fixed

- Fixed `run` not executing scripts.
- Fixed environment detection.
- Fixed handling of authentication for legacy repositories.


## [0.12.9] - 2018-11-19

### Fixed

- Fixed executables from outside the virtualenv not being accessible.
- Fixed a possible error when building distributions with the `exclude` option.
- Fixed the `run` command for namespaced packages.
- Fixed errors for virtualenvs with spaces in their path.
- Fixed prerelease versions being selected with the `add` command.


## [0.12.8] - 2018-11-13

### Fixed

- Fixed permission errors when adding/removing git dependencies on Windows.
- Fixed `Pool` not raising an exception when no package could be found.
- Fixed reading `bz2` source distribution.
- Fixed handling of arbitrary equals in `InstalledRepository`.


## [0.12.7] - 2018-11-08

### Fixed

- Fixed reading of some `setup.py` files.
- Fixed a `KeyError` when getting information for packages which require reading setup files.
- Fixed the building of wheels with C extensions and an `src` layout.
- Fixed extras being selected when resolving dependencies even when not required.
- Fixed performance issues when packaging projects if a lot of files were excluded.
- Fixed installation of files.
- Fixed extras not being retrieved for legacy repositories.
- Fixed invalid transitive constraints raising an error for legacy repositories.


## [0.12.6] - 2018-11-05

### Changed

- Poetry will now try to read, without executing, setup files (`setup.py` and/or `setup.cfg`) if the `egg_info` command fails when resolving dependencies.

### Fixed

- Fixed installation of directory dependencies.
- Fixed handling of dependencies with a `not in` marker operator.
- Fixed support for VCS dependencies.
- Fixed the `exclude` property not being respected if no VCS was available.


## [0.12.5] - 2018-10-26

### Fixed

- Fixed installation of Poetry git dependencies with a build system.
- Fixed possible errors when resolving dependencies for specific packages.
- Fixed handling of Python versions compatibility.
- Fixed the dependency resolver picking up unnecessary dependencies due to not using the `python_full_version` marker.
- Fixed the `Python-Requires` metadata being invalid for single Python versions.


## [0.12.4] - 2018-10-21

### Fixed

- Fixed possible error on some combinations of markers.
- Fixed venv detection so that it only uses `VIRTUAL_ENV` to detect activated virtualenvs.


## [0.12.3] - 2018-10-18

### Fixed

- Fixed the `--no-dev` option in `install` not working properly.
- Fixed prereleases being selected even if another constraint conflicted with them.
- Fixed an error when installing current package in development mode if the generated `setup.py` had special characters.
- Fixed an error in `install` for applications not following a known structure.
- Fixed an error when trying to retrieve the current environment.
- Fixed `debug:info` not showing the current project's virtualenv.


## [0.12.2] - 2018-10-17

### Fixed

- Fixed an error when installing from private repositories.
- Fixed an error when trying to move the lock file on Python 2.7.


## [0.12.1] - 2018-10-17

### Fixed

- Fixed an error when license is unspecified.


## [0.12.0] - 2018-10-17

### Added

- Added a brand new installer.
- Added support for multi-constraints dependencies.
- Added a cache version system.
- Added a `--lock` option to `update` to only update the lock file without executing operations. (Thanks to a contributor)
- Added support for the `Project-URL` metadata.
- Added support for optional scripts.
- Added a `--no-dev` option to `show`. (Thanks to a contributor)

### Changed

- Improved virtualenv detection and management.
- Wildcard `python` dependencies are now equivalent to `~2.7 || ^3.4`.
- Changed behavior of the resolver for conditional dependencies.
- The `install` command will now install the current project in editable mode.
- The `develop` command is now deprecated in favor of `install`.
- Improved the `check` command.
- Empty passwords are now supported when publishing.

### Fixed

- Fixed a memory leak in the resolver.
- Fixed a recursion error on duplicate dependencies with only different extras.
- Fixed handling of extras.
- Fixed duplicate entries in both sdist and wheel.
- Fixed excluded files appearing in the `package_data` of the generated `setup.py`.
- Fixed transitive directory dependencies installation.
- Fixed file permissions for configuration and authentication files.
- Fixed an error in `cache:clear` for Python 2.7.
- Fixed publishing for the first time with a prerelease.


## [0.11.5] - 2018-09-04

### Fixed

- Fixed a recursion error with circular dependencies.
- Fixed the `config` command setting incorrect values for paths.
- Fixed an `OSError` on Python >= 3.5 for `git` dependencies with recursive symlinks.
- Fixed the possible deletion of system paths by `cache:clear`.
- Fixed a performance issue when parsing the lock file by upgrading `tomlkit`.


## [0.11.4] - 2018-07-30

### Fixed

- Fixed wrong wheel being selected when resolving dependencies.
- Fixed an error when publishing.
- Fixed an error when building wheels with the `packages` property set.
- Fixed single value display in `config` command.


## [0.11.3] - 2018-07-26

### Changed

- Poetry now only uses [TOML Kit](https://github.com/sdispater/tomlkit) for TOML files manipulation.
- Improved dependency resolution debug information.

### Fixed

- Fixed missing dependency information for some packages.
- Fixed handling of single versions when packaging.
- Fixed dependency information retrieval from `.zip` and `.bz2` archives.
- Fixed searching for and installing packages from private repositories with authentication. (Thanks to a contributor)
- Fixed a potential error when checking the `pyproject.toml` validity. (Thanks to a contributor)
- Fixed the lock file not tracking the `extras` information from `pyproject.toml`. (Thanks to a contributor)
- Fixed missing trailing slash in the Simple API urls for private repositories. (Thanks to a contributor)


## [0.11.2] - 2018-07-03

### Fixed

- Fixed missing dependencies when resolving in some cases.
- Fixed path dependencies not working in `dev-dependencies`.
- Fixed license validation in `init`. (Thanks to a contributor)


## [0.11.1] - 2018-06-29

### Fixed

- Fixed an error when locking dependencies on Python 2.7.


## [0.11.0] - 2018-06-28

### Added

- Added support for `packages`, `include` and `exclude` properties.
- Added a new `shell` command. (Thanks to a contributor)
- Added license validation in `init` command.

### Changed

- Changed the dependency installation order, deepest dependencies are now installed first.
- Improved solver error messages.
- `poetry` now always reads/writes the `pyproject.toml` file with the `utf-8` encoding.
- `config --list` now lists all available settings.
- `init` no longer adds `pytest` to development dependencies.

### Fixed

- Fixed handling of duplicate dependencies with different constraints.
- Fixed system requirements in lock file for sub dependencies.
- Fixed detection of new prereleases.
- Fixed unsafe packages being locked.
- Fixed versions detection in custom repositories.
- Fixed package finding with multiple custom repositories.
- Fixed handling of root incompatibilities.
- Fixed an error where packages from custom repositories would not be found.
- Fixed wildcard Python requirement being wrongly set in distributions metadata.
- Fixed installation of packages from a custom repository.
- Fixed `remove` command's case sensitivity. (Thanks to a contributor)
- Fixed detection of `.egg-info` directory for non-poetry projects. (Thanks to a contributor)
- Fixed only-wheel builds. (Thanks to a contributor)
- Fixed key and array order in lock file to avoid having differences when relocking.
- Fixed errors when `git` could not be found.


## [0.10.3] - 2018-06-04

### Fixed

- Fixed `self:update` command on Windows.
- Fixed `self:update` not picking up new versions.
- Fixed a `RuntimeError` on Python 3.7.
- Fixed bad version number being picked with private repositories.
- Fixed handling of duplicate dependencies with same constraint.
- Fixed installation from custom repositories.
- Fixed setting an explicit version in `version` command.
- Fixed parsing of wildcards version constraints.


## [0.10.2] - 2018-05-31

### Fixed

- Fixed handling of `in` environment markers with commas.
- Fixed a `UnicodeDecodeError` when an error occurs in venv.
- Fixed Python requirements not properly set when resolving dependencies.
- Fixed terminal coloring being activated even if not supported.
- Fixed wrong executable being picked up on Windows in `poetry run`.
- Fixed error when listing distribution links for private repositories.
- Fixed handling of PEP 440 `~=` version constraint.


## [0.10.1] - 2018-05-28

### Fixed

- Fixed packages not found for prerelease version constraints when resolving dependencies.
- Fixed `init` and `add` commands.


## [0.10.0] - 2018-05-28

### Added

- Added a new, more efficient dependency resolver.
- Added a new `init` command to generate a `pyproject.toml` file in existing projects.
- Added a new setting `settings.virtualenvs.in-project` to make `poetry` create the project's virtualenv inside the project's directory.
- Added the `--extras` and `--python` options to `debug:resolve` to help debug dependency resolution.
- Added a `--src` option to `new` command to create an `src` layout.
- Added support for specifying the `platform` for dependencies.
- Added the `--python` option to the `add` command.
- Added the `--platform` option to the `add` command.
- Added a `--develop` option to the install command to install path dependencies in development/editable mode.
- Added a `develop` command to install the current project in development mode.

### Changed

- Improved the `show` command to make it easier to check if packages are properly installed.
- The `script` command has been deprecated, use `run` instead.
- The `publish` command no longer build packages by default. Use `--build` to retrieve the previous behavior.
- Improved support for private repositories.
- Expanded version constraints now keep the original version's precision.
- The lock file hash no longer uses the project's name and version.
- The `LICENSE` file, or similar, is now automatically added to the built packages.

### Fixed

- Fixed the dependency resolver selecting incompatible packages.
- Fixed override of dependency with dependency with extras in `dev-dependencies`.


## [0.9.1] - 2018-05-18

### Fixed

- Fixed handling of package names with dots. (Thanks to [bertjwregeer](https://code.example.com/contributor))
- Fixed path dependencies being resolved from the current path instead of the `pyproject.toml` file. (Thanks to [radix](https://code.example.com/contributor))


## [0.9.0] - 2018-05-07

### Added

- Added the `cache:clear` command.
- Added support for `git` dependencies in the `add` command.
- Added support for `path` dependencies in the `add` command.
- Added support for extras in the `add` command.
- Added support for directory dependencies.
- Added support for `src/` layout for packages.
- Added automatic detection of `.venv` virtualenvs.

### Changed

- Drastically improved dependency resolution speed.
- Dependency resolution caches now use sha256 hashes.
- Changed CLI error style.
- Improved debugging of dependency resolution.
- Poetry now attempts to find `pyproject.toml` not only in the directory it was
invoked in, but in all its parents up to the root. This allows to run Poetry
commands in project subdirectories.
- Made the email address for authors optional.

### Fixed

- Fixed handling of extras when resolving dependencies.
- Fixed `self:update` command for some installation.
- Fixed handling of extras when building projects.
- Fixed handling of wildcard dependencies wen packaging/publishing.
- Fixed an error when adding a new packages with prereleases in lock file.
- Fixed packages name normalization.


## [0.8.6] - 2018-04-30

### Fixed

- Fixed config files not being created.


## [0.8.5] - 2018-04-19

### Fixed

- Fixed a bug in dependency resolution which led to installation errors.
- Fixed a bug where malformed sdists would lead to dependency resolution failing.


## [0.8.4] - 2018-04-18

### Fixed

- Fixed a bug where dependencies constraints in lock were too strict.
- Fixed unicode error in `search` command for Python 2.7.
- Fixed error with git dependencies.


## [0.8.3] - 2018-04-16

### Fixed

- Fixed platform verification which led to missing packages.
- Fixed duplicates in `pyproject.lock`.


## [0.8.2] - 2018-04-14

### Fixed

- Fixed `add` command picking up prereleases by default.
- Fixed dependendency resolution on Windows when unpacking distributions.
- Fixed dependency resolution with post releases.
- Fixed dependencies being installed even if not necessary for current system.


## [0.8.1] - 2018-04-13

### Fixed

- Fixed resolution with bad (empty) releases.
- Fixed `version` for prereleases.
- Fixed `search` not working outside of a project.
- Fixed `self:update` not working outside of a project.


## [0.8.0] - 2018-04-13

### Added

- Added support for Python 2.7.
- Added a fallback mechanism for missing dependencies.
- Added the `search` command.
- Added support for local files as dependencies.
- Added the `self:update` command.

### Changes

- Improved dependency resolution time by using cache control.

### Fixed

- Fixed `install_requires` and `extras` in generated sdist.
- Fixed dependency resolution crash with malformed dependencies.
- Fixed errors when `license` metadata is not set.
- Fixed missing information in lock file.


## [0.7.1] - 2018-04-05

### Fixed

- Fixed dependency resolution for custom repositories.


## [0.7.0] - 2018-04-04

### Added

- Added compatibility with Python 3.4 and 3.5.
- Added the `version` command to automatically bump the package's version.
- Added a standalone installer to install `poetry` isolated.
- Added support for classifiers in `pyproject.toml`.
- Added the `script` command.

### Changed

- Improved dependency resolution to avoid unnecessary operations.
- Improved dependency resolution speed.
- Improved CLI reactivity by deferring imports.
- License classifier is not automatically added to classifiers.

### Fixed

- Fixed handling of markers with the `in` operator.
- Fixed `update` not properly adding new packages to the lock file.
- Fixed solver adding uninstall operations for non-installed packages.
- Fixed `new` command creating invalid `pyproject.toml` files.


## [0.6.5] - 2018-03-22

### Fixed

- Fixed handling of extras in wheels metadata.


## [0.6.4] - 2018-03-21

### Added

- Added a `debug:info` command to get information about current environment.

### Fixed

- Fixed Python version retrieval inside virtualenvs.
- Fixed optional dependencies being set as required in sdist.
- Fixed `--optional` option in the `add` command not being used.


## [0.6.3] - 2018-03-20

### Fixed

- Fixed built wheels not getting information from the virtualenv.
- Fixed building wheel with conditional extensions.
- Fixed missing files in built wheel with extensions.
- Fixed call to venv binaries on windows.
- Fixed subdependencies representation in lock file.


## [0.6.2] - 2018-03-19

### Changed

- Changed how wildcard constraints are handled.

### Fixed

- Fixed errors with pip 9.0.2.


## [0.6.1] - 2018-02-18

### Fixed

- Fixed wheel entry points being written on a single line.
- Fixed wheel metadata (Tag and Root-Is-Purelib).


## [0.6.0] - 2018-03-16

### Added

- Added support for virtualenv autogeneration (Python 3.6+ only).
- Added the `run` command to execute commands inside the created virtualenvs.
- Added the `debug:resolve` command to debug dependency resolution.
- Added `pyproject.toml` file validation.
- Added support for Markdown readme files.

### Fixed

- Fixed color displayed in `show` command for semver-compatible updates.
- Fixed Python requirements in publishing metadata.
- Fixed `update` command reinstalling every dependency.


## [0.5.0] - 2018-03-14

### Added

- Added experimental support for package with C extensions.

### Changed

- Added hashes check when installing packages.

### Fixed

- Fixed handling of post releases.
- Fixed python restricted dependencies not being checked against virtualenv version.
- Fixed python/platform constraint not being picked up for subdependencies.
- Fixed skipped packages appearing as installing.
- Fixed platform specification not being used when resolving dependencies.


## [0.4.2] - 2018-03-10

### Fixed

- Fixed TypeError when `requires_dist` is null on PyPI.


## [0.4.1] - 2018-03-08

### Fixed

- Fixed missing entry point


## [0.4.0] - 2018-03-08

### Added

- Added packaging support (sdist and pure-python wheel).
- Added the `build` command.
- Added support for extras definition.
- Added support for dependencies extras specification.
- Added the `config` command.
- Added the `publish` command.

### Changed

- Dependencies system constraints are now respected when installing packages.
- Complied with PEP 440

### Fixed

- Fixed `show` command for VCS dependencies.
- Fixed handling of releases with bad markers in PyPiRepository.


## [0.3.0] - 2018-03-05

### Added

- Added `show` command.
- Added the `--dry-run` option to the `add` command.

### Changed

- Changed the `poetry.toml` file for the new, standardized `pyproject.toml`.
- Dependencies of each package is now stored in the lock file.
- Improved TOML file management.
- Dependency resolver now respects the root package python version requirements.

### Fixed

- Fixed the `add` command for packages with dots in their names.


## [0.2.0] - 2018-03-01

### Added

- Added `remove` command.
- Added basic support for VCS (git) dependencies.
- Added support for private repositories.

### Changed

- Changed `poetry.lock` format.

### Fixed

- Fixed dependencies solving that would lead to dependencies not being written to lock.


## [0.1.0] - 2018-02-28

Initial release



[Unreleased]: [ref]
[1.6.1]: [ref]
[1.6.0]: [ref]
[1.5.1]: [ref]
[1.5.0]: [ref]
[1.4.2]: [ref]
[1.4.1]: [ref]
[1.4.0]: [ref]
[1.3.2]: [ref]
[1.3.1]: [ref]
[1.3.0]: [ref]
[1.2.2]: [ref]
[1.2.1]: [ref]
[1.2.0]: [ref]
[1.2.0rc2]: [ref]
[1.2.0rc1]: [ref]
[1.2.0b3]: [ref]
[1.2.0b2]: [ref]
[1.2.0b1]: [ref]
[1.2.0a2]: [ref]
[1.2.0a1]: [ref]
[1.1.14]: [ref]
[1.1.13]: [ref]
[1.1.12]: [ref]
[1.1.11]: [ref]
[1.1.10]: [ref]
[1.1.9]: [ref]
[1.1.8]: [ref]
[1.1.7]: [ref]
[1.1.6]: [ref]
[1.1.5]: [ref]
[1.1.4]: [ref]
[1.1.3]: [ref]
[1.1.2]: [ref]
[1.1.1]: [ref]
[1.1.0]: [ref]
[1.1.0rc1]: [ref]
[1.1.0b4]: [ref]
[1.1.0b3]: [ref]
[1.1.0b2]: [ref]
[1.1.0b1]: [ref]
[1.1.0a3]: [ref]
[1.1.0a2]: [ref]
[1.1.0a1]: [ref]
[1.0.10]: [ref]
[1.0.9]: [ref]
[1.0.8]: [ref]
[1.0.7]: [ref]
[1.0.6]: [ref]
[1.0.5]: [ref]
[1.0.4]: [ref]
[1.0.3]: [ref]
[1.0.2]: [ref]
[1.0.1]: [ref]
[1.0.0]: [ref]
[0.12.17]: [ref]
[0.12.16]: [ref]
[0.12.15]: [ref]
[0.12.14]: [ref]
[0.12.13]: [ref]
[0.12.12]: [ref]
[0.12.11]: [ref]
[0.12.10]: [ref]
[0.12.9]: [ref]
[0.12.8]: [ref]
[0.12.7]: [ref]
[0.12.6]: [ref]
[0.12.5]: [ref]
[0.12.4]: [ref]
[0.12.3]: [ref]
[0.12.2]: [ref]
[0.12.1]: [ref]
[0.12.0]: [ref]
[0.11.5]: [ref]
[0.11.4]: [ref]
[0.11.3]: [ref]
[0.11.2]: [ref]
[0.11.1]: [ref]
[0.11.0]: [ref]
[0.10.3]: [ref]
[0.10.2]: [ref]
[0.10.1]: [ref]
[0.10.0]: [ref]
[0.9.1]: [ref]
[0.9.0]: [ref]
[0.8.6]: [ref]
[0.8.5]: [ref]
[0.8.4]: [ref]
[0.8.3]: [ref]
[0.8.2]: [ref]
[0.8.1]: [ref]
[0.8.0]: [ref]
[0.7.1]: [ref]
[0.7.0]: [ref]
[0.6.5]: [ref]
[0.6.4]: [ref]
[0.6.3]: [ref]
[0.6.2]: [ref]
[0.6.1]: [ref]
[0.6.0]: [ref]
[0.5.0]: [ref]
[0.4.2]: [ref]
[0.4.1]: [ref]
[0.4.0]: [ref]
[0.3.0]: [ref]
[0.2.0]: [ref]
[0.1.0]: [ref]
