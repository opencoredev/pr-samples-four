# Cobra Changelog

## v1.1.3

* **Fix:** release-branch.cobra1.1 only: Revert "Deprecate Go < 1.14" to maintain backward compatibility

## v1.1.2

### Notable Changes

* Bump license year to 2021 in golden files ([ref]) a contributor
* Enhance PowerShell completion with custom comp ([ref]) a contributor
* Update gopkg.in/yaml.v2 to v2.4.0: The previous breaking change in yaml.v2 v2.3.0 has been reverted, see [ref]
* Documentation readability improvements ([ref] etc.) a contributor etc.
* Use golangci-lint: Repair warnings and errors resulting from linting ([ref]) a contributor

## v1.1.1

* **Fix:** yaml.v2 2.3.0 contained a unintended breaking change. This release reverts to yaml.v2 v2.2.8 which has recent critical CVE fixes, but does not have the breaking changes. See [ref] for context.
* **Fix:** correct internal formatting for go-md2man v2 (which caused man page generation to be broken). See [ref] for context.

## v1.1.0

### Notable Changes

* Extend Go completions and revamp zsh comp ([ref])
* Fix man page doc generation - no auto generated tag when `cmd.DisableAutoGenTag = true` ([ref]) a contributor
* Add completion for help command ([ref])
* Complete subcommands when TraverseChildren is set ([ref])
* Fix stderr printing functions ([ref])
* fix: fish output redirection ([ref])

## v1.0.0

Announcing v1.0.0 of Cobra. 🎉

### Notable Changes
* Fish completion (including support for Go custom completion) a contributor
* API (urgent): Rename BashCompDirectives to ShellCompDirectives a contributor
* Remove/replace SetOutput on Command - deprecated a contributor
* add support for autolabel stale PR a contributor
* Add Labeler Actions a contributor
* Custom completions coded in Go (instead of Bash) a contributor
* Partial Revert of [ref] a contributor
* Add Makefile to project a contributor
* Correct documentation for InOrStdin a contributor
* Apply formatting to templates a contributor
* Revert change so help is printed on stdout again a contributor
* Update md2man to v2.0.0 a contributor
* update viper to v1.4.0 a contributor
* Update cmd/root.go example in README.md a contributor
