# create-astro

## 5.2.4

### Patch Changes

- [[ref]]([ref]) [`f88c875`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes `npm install` warnings on npm v11+ about esbuild's install scripts not being covered by `allowScripts`. Adds `ensureNpmScriptsAllowed()` to pre-approve esbuild in `package.json` before running `npm install`, matching the existing pnpm v11 compatibility fix.

## 5.2.3

### Patch Changes

- [[ref]]([ref]) [`08e8adb`]([ref]) Thanks a contributor! - Fixes `create-astro` silently writing template files to the wrong directory on Linux when the path contains non-ASCII characters.

## 5.2.2

### Patch Changes

- [[ref]]([ref]) [`ed6bea5`]([ref]) Thanks a contributor! - Fixes proxy support by respecting `HTTP_PROXY` and `HTTPS_PROXY` environment variables when downloading templates. On Node.js v22.21.0+ and v24.5.0+, `create-astro` now automatically enables the `--use-env-proxy` flag so that native `fetch()` routes requests through the configured proxy.

## 5.2.1

### Patch Changes

- [[ref]]([ref]) [`e37dfe2`]([ref]) Thanks a contributor! - Fixes dependency installation when creating Astro projects with pnpm 11+

## 5.2.0

### Minor Changes

- [[ref]]([ref]) [`d64b09b`]([ref]) Thanks a contributor! - Adds a `--no-ai` flag to allow users to opt out of creating `AGENTS.md` and `CLAUDE.md` files when running create astro

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`cbd6123`]([ref]) Thanks a contributor! - Adds a default `AGENTS.md` file to new projects with dev server instructions and documentation links. Also creates a `CLAUDE.md` symlink (with hard link fallback) pointing to `AGENTS.md`.

## 5.1.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`cbd6123`]([ref]) Thanks a contributor! - Adds a default `AGENTS.md` file to new projects with dev server instructions and documentation links. Also creates a `CLAUDE.md` symlink (with hard link fallback) pointing to `AGENTS.md`.

## 5.0.6

### Patch Changes

- [[ref]]([ref]) [`f3485c3`]([ref]) Thanks a contributor! - Hardens nested object and package metadata lookups to ignore prototype keys in content handling and project scaffolding

## 5.0.5

### Patch Changes

- [[ref]]([ref]) [`9a2113b`]([ref]) Thanks a contributor! - Fixes dependency installation failing on Windows when using Bun as the package manager

## 5.0.4

### Patch Changes

- [[ref]]([ref]) [`d241012`]([ref]) Thanks a contributor! - Fixes dependency installation failing on Windows when running `npm create astro@latest`. The previous fix for DEP0190 warnings incorrectly assumed `.cmd` shims could be spawned directly without a shell — on Windows, `.cmd` files require `cmd.exe` to execute. Package manager commands are now invoked via `cmd.exe /d /s /c` on Windows. Also fixes the `[object Object]` error message that appeared when installation failed, replacing it with the actual error.

## 5.0.3

### Patch Changes

- [[ref]]([ref]) [`8db1f62`]([ref]) Thanks a contributor! - Warn when `--yes` is used with a third-party template to clarify that dependency installation may run lifecycle scripts.

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`817afb6`]([ref]) Thanks a contributor! - Avoid spawning package manager commands with `shell: true` to prevent Node.js DEP0190 warnings during `create-astro` runs on newer Node versions.

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`9d87f77`]([ref]) Thanks a contributor! - Fixes a hang that could occur when the npm registry is slow or unresponsive by adding a 10 second timeout to the version check

- [[ref]]([ref]) [`d758b68`]([ref]) Thanks a contributor! - Errors when `--add` and `--no-install` flags are used together, as `--add` requires dependencies to be installed

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Fixes an issue where `--add` could accept any kind of string, leading to different errors. Now `--add` accepts only values of valid integrations and adapters.

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Fixes an issue where the `add` command could accept any arbitrary value, leading the possible command injections. Now `add` and `--add` accepts
  values that are only acceptable npmjs.org names.

## 5.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Fixes an issue where `--add` could accept any kind of string, leading to different errors. Now `--add` accepts only values of valid integrations and adapters.

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Fixes an issue where the `add` command could accept any arbitrary value, leading the possible command injections. Now `add` and `--add` accepts
  values that are only acceptable npmjs.org names.

## 5.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`9d87f77`]([ref]) Thanks a contributor! - Fixes a hang that could occur when the npm registry is slow or unresponsive by adding a 10 second timeout to the version check

- [[ref]]([ref]) [`d758b68`]([ref]) Thanks a contributor! - Errors when `--add` and `--no-install` flags are used together, as `--add` requires dependencies to be installed

## 5.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 5.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 5.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

## 4.13.2

### Patch Changes

- [[ref]]([ref]) [`3597371`]([ref]) Thanks a contributor! - Fixes a case where a deprecation warning would be shown on Node 24

## 4.13.1

### Patch Changes

- [[ref]]([ref]) [`89e9364`]([ref]) Thanks a contributor! - Prevents deprecation warnings in Node 24

## 4.13.0

### Minor Changes

- [[ref]]([ref]) [`270e009`]([ref]) Thanks a contributor! - Removes "Open in x" badges from the README of the official Astro templates when a new project is created

- [[ref]]([ref]) [`270e009`]([ref]) Thanks a contributor! - Adds support for marking sections in template READMEs to be removed when the `create astro` command is used to create a new project

  Theme authors can now use magic comments in template READMEs to mark sections that should not be included when a user runs `create-astro` with the `--template` flag to create a new project.

  This allows templates to have content that is visible when viewed in the source repo but not when the template is copied for use in a new project. This is useful for content that is appropriate for a theme's own repository, but will not be useful to someone using the theme, such as
  an "Open this repository in StackBlitz" badge where the URL is hardcoded .

  Use the magic comments `<!-- ASTRO:REMOVE:START -->` and `<!-- ASTRO:REMOVE:END -->` to indicate content to be excluded from your README during the `create astro` process.

  ```md
  <!-- ASTRO:REMOVE:START -->

  [![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/astro/tree/latest/examples/basics)

  <!-- ASTRO:REMOVE:END -->
  ```

  Note that these comments only remove content when new projects are created using `create astro`. When your theme template is forked, your README will be copied in its entirety.

## 4.12.1

### Patch Changes

- [[ref]]([ref]) [`485c2f0`]([ref]) Thanks a contributor! - Fixes an issue where installing Astro beta using `create-astro` displays the wrong Astro version in the installation messages.

## 4.12.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

## 4.11.4

### Patch Changes

- [[ref]]([ref]) [`659904b`]([ref]) Thanks a contributor! - Fixes an issue when installing dependencies with `pnpm`.

## 4.11.3

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 4.11.2

### Patch Changes

- [[ref]]([ref]) [`a9fd03f`]([ref]) Thanks a contributor! - Updates the wording for choosing the "minimal" starter template options

## 4.11.1

### Patch Changes

- [[ref]]([ref]) [`6012e06`]([ref]) Thanks a contributor! - Modify the template README file to reflect the correct package manager

## 4.11.0

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

- [[ref]]([ref]) [`9263e96`]([ref]) Thanks a contributor! - Reworks the experience of creating a new Astro project using the `create astro` CLI command.
  - Updates the list of templates to include Starlight and combines the "minimal" and "basics" templates into a new, refreshed "Basics" template to serve as the single, minimal Astro project starter.
  - Removes the TypeScript question. Astro is TypeScript-only, so this question was often misleading. The "Strict" preset is now the default, but it can still be changed manually in `tsconfig.json`.
  - `astro check` is no longer automatically added to the build script.
  - Added a new `--add` flag to install additional integrations after creating a project. For example, `pnpm create astro --add react` will create a new Astro project and install the React integration.

## 4.11.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

## 4.11.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`9263e96`]([ref]) Thanks a contributor! - Reworks the experience of creating a new Astro project using the `create astro` CLI command.
  - Updates the list of templates to include Starlight and combines the "minimal" and "basics" templates into a new, refreshed "Basics" template to serve as the single, minimal Astro project starter.
  - Removes the TypeScript question. Astro is TypeScript-only, so this question was often misleading. The "Strict" preset is now the default, but it can still be changed manually in `tsconfig.json`.
  - `astro check` is no longer automatically added to the build script.
  - Added a new `--add` flag to install additional integrations after creating a project. For example, `pnpm create astro --add react` will create a new Astro project and install the React integration.

## 4.10.0

### Minor Changes

- [[ref]]([ref]) [`9988dd6`]([ref]) Thanks a contributor! - Improves default template download speed by downloading from a branch containing the template only

- [[ref]]([ref]) [`49c4f64`]([ref]) Thanks a contributor! - Ensures new line at the end of the generated `package.json` and `tsconfig.json` files

## 4.9.2

### Patch Changes

- [[ref]]([ref]) [`2385d58`]([ref]) Thanks a contributor! - Uses `@bluwy/giget-core` instead of `giget` for smaller installation size when downloading the CLI

## 4.9.1

### Patch Changes

- [[ref]]([ref]) [`f47b347`]([ref]) Thanks a contributor! - Removes the `strip-ansi` dependency in favor of the native Node API

## 4.9.0

### Minor Changes

- [[ref]]([ref]) [`7d70ba3`]([ref]) Thanks a contributor! - Updates the default Astro config with `// a contributorcheck` if the TypeScript preset is `strict` or `strictest`

## 4.8.4

### Patch Changes

- [[ref]]([ref]) [`d12dcbf`]([ref]) Thanks a contributor! - Fixes initial git commit when initializing git

## 4.8.3

### Patch Changes

- [[ref]]([ref]) [`391324d`]([ref]) Thanks a contributor! - Reverts back to `arg` package for CLI argument parsing

## 4.8.2

### Patch Changes

- [[ref]]([ref]) [`849e4c6`]([ref]) Thanks a contributor! - Refactors internally to use `node:util` `parseArgs` instead of `arg`

## 4.8.1

### Patch Changes

- [[ref]]([ref]) [`d27cf6d`]([ref]) Thanks a contributor! - Logs underlying error when a template cannot be downloaded

## 4.8.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

## 4.7.5

### Patch Changes

- [[ref]]([ref]) [`2330f22d6cf8cd150c19ec40359aed4d6b43ddec`]([ref]) Thanks a contributor! - Fixes a case where a promise wasn't awaited, causing an issue in Deno.

## 4.7.4

### Patch Changes

- [[ref]]([ref]) [`2aec2cdc21f48f9b4f1dd82e2fd16fa3d653ccc5`]([ref]) Thanks a contributor! - Fixes an issue where TypeScript and `@astrojs/check` versions would occasionally print as `undefined`.

## 4.7.3

### Patch Changes

- [[ref]]([ref]) [`51b6ff7403c1223b1c399e88373075972c82c24c`]([ref]) Thanks a contributor! - Fixes an issue where `create astro`, `astro add` and `@astrojs/upgrade` would fail due to unexpected package manager CLI output.

## 4.7.2

### Patch Changes

- [[ref]]([ref]) [`fecba30a1abb7ca65dfb8f506dde77117fa447d1`]([ref]) Thanks a contributor! - Fixes `@astrojs/check` and `typescript` addition to `package.json` dependencies when the user has decided not to auto-install dependencies

## 4.7.1

### Patch Changes

- [[ref]]([ref]) [`651f45b4010ad9b8d9f61fdc748618e220fe5375`]([ref]) Thanks a contributor! - Improves seasonal message handling by automatically detecting the local date

## 4.7.0

### Minor Changes

- [[ref]]([ref]) [`607303be198931825dac9f3bc97867b4886feaf3`]([ref]) Thanks a contributor! - Improves the `create astro` CLI experience by asking all the questions upfront, then creating your new Astro project based on your responses.

## 4.6.0

### Minor Changes

- [[ref]]([ref]) [`35e4c17fe`]([ref]) Thanks a contributor! - feat: make Houston festive for the holiday season

## 4.5.2

### Patch Changes

- [[ref]]([ref]) [`6201bbe96`]([ref]) Thanks a contributor! - Stop clearing the console on start

## 4.5.2-beta.0

### Patch Changes

- [[ref]]([ref]) [`6201bbe96`]([ref]) Thanks a contributor! - Stop clearing the console on start

## 4.5.1

### Patch Changes

- [[ref]]([ref]) [`1e97708cd`]([ref]) Thanks a contributor! - Fixes an issue where a successful "Dependencies installed" message is displayed even when installing dependencies fails.

## 4.5.0

### Minor Changes

- [[ref]]([ref]) [`6169b6e56`]([ref]) Thanks a contributor! - Undo the halloween theme and restore `fancy` behaviour

### Patch Changes

- [[ref]]([ref]) [`71455c16c`]([ref]) Thanks a contributor! - Fixes TypeScript installation issue with yarn

## 4.4.1

### Patch Changes

- [[ref]]([ref]) [`b236d88ad`]([ref]) Thanks a contributor! - Ensure an existing template's `package.json` `scripts` are respected when modifying `build`.

## 4.4.0

### Minor Changes

- [[ref]]([ref]) [`ce807a2bf`]([ref]) Thanks a contributor! - Automatically installs the required dependencies to run the astro check command when the user indicates they plan to write TypeScript.

### Patch Changes

- [[ref]]([ref]) [`f2dd895d7`]([ref]) Thanks a contributor! - No longer attempts to delete the directory after a template download fails if the path is `.`, `./` or starts with `../`.

## 4.3.0

### Minor Changes

- [[ref]]([ref]) [`3baab3d93`]([ref]) Thanks a contributor! - feat: make Houston wear scary hats and say new things for spooky season

## 4.2.1

### Patch Changes

- [[ref]]([ref]) [`b64dd45c0`]([ref]) Thanks a contributor! - Fix `--yes` behaviour to prevent it overriding `--template`

## 4.2.0

### Minor Changes

- [[ref]]([ref]) [`1d5b3f079`]([ref]) Thanks a contributor! - Adds `--yes` and `dry-run` flags to project-name and the `yes` flag to template.

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`ed952b4ce`]([ref]) Thanks a contributor! - Improve startup performance by removing dependencies, lazily initializing async contextual values

## 4.0.2

### Patch Changes

- [[ref]]([ref]) [`b81ff8fce`]([ref]) Thanks a contributor! - trim project name of the user input

- [[ref]]([ref]) [`d2f2a11cd`]([ref]) Thanks a contributor! - Support detecting Bun when logging messages with package manager information.

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`4e88ffd81`]([ref]) Thanks a contributor! - Correctly remove new `.codesandbox` folder when copying template

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 4.0.0-rc.2

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 4.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`dff0f0f8d`]([ref]) Thanks a contributor! - Update 'dev' command for Bun users

- [[ref]]([ref]) [`e6e1de4f0`]([ref]) Thanks a contributor! - Verify internet connection and that `--template` exists before continuing

## 4.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 3.2.2

### Patch Changes

- [[ref]]([ref]) [`dff0f0f8d`]([ref]) Thanks a contributor! - Update 'dev' command for Bun users

- [[ref]]([ref]) [`e6e1de4f0`]([ref]) Thanks a contributor! - Verify internet connection and that `--template` exists before continuing

## 3.2.1

### Patch Changes

- [[ref]]([ref]) [`04755e846`]([ref]) Thanks a contributor! - Fix install step to avoid uncaught errors

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`44cf30a25`]([ref]) Thanks a contributor! - Reduce dependency installation size, swap `execa` for light `node:child_process` wrapper

## 3.1.13

### Patch Changes

- [[ref]]([ref]) [`8292c4131`]([ref]) Thanks a contributor! - Improve yarn berry support

## 3.1.12

### Patch Changes

- [[ref]]([ref]) [`315d58f27`]([ref]) Thanks a contributor! - Add support for more Starlight templates

## 3.1.11

### Patch Changes

- [[ref]]([ref]) [`89cd4b877`]([ref]) Thanks a contributor! - Handle error state for version number

## 3.1.10

### Patch Changes

- [[ref]]([ref]) [`2ca5bdde2`]([ref]) Thanks a contributor! - Update dependency installation grammar

## 3.1.9

### Patch Changes

- [[ref]]([ref]) [`9e2426f75`]([ref]) Thanks a contributor! - Default registry logic to fall back to NPM if registry command fails (sorry, Bun users!)

- [[ref]]([ref]) [`1170877b5`]([ref]) Thanks a contributor! - Update registry logic, improving edge cases (http support, redirects, registries ending with '/')

## 3.1.8

### Patch Changes

- [[ref]]([ref]) [`3f9f5c117`]([ref]) Thanks a contributor! - Fix registry failures using unexpected package managers when running create-astro

## 3.1.7

### Patch Changes

- [[ref]]([ref]) [`1430ffb47`]([ref]) Thanks a contributor! - Ensure create-astro respects package manager registry configuration

## 3.1.6

### Patch Changes

- [[ref]]([ref]) [`229affca4`]([ref]) Thanks a contributor! - Add `starlight` template alias

## 3.1.5

### Patch Changes

- [[ref]]([ref]) [`c5f1275e9`]([ref]) Thanks a contributor! - Fix create astro regression

## 3.1.4

### Patch Changes

- [[ref]]([ref]) [`8c14bffbd`]([ref]) Thanks a contributor! - Don't exit if dependencies fail to install

## 3.1.3

### Patch Changes

- [[ref]]([ref]) [`335602344`]([ref]) Thanks a contributor! - add validation for non-printable characters

## 3.1.2

### Patch Changes

- [[ref]]([ref]) [`4a3262060`]([ref]) Thanks a contributor! - Fix: Log an error when passing a `--template` that does not exist

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`a661907b4`]([ref]) Thanks a contributor! - wrap `projectDir` in quotes if it contains spaces

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 3.0.5

### Patch Changes

- [[ref]]([ref]) [`754c5ca9a`]([ref]) Thanks a contributor! - Respect original `package.json` indentation

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`c87c16cfa`]([ref]) Thanks a contributor! - Add missing flags to help command

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`7f61e8fe3`]([ref]) Thanks a contributor! - Prompt for git initialization last, so all configurations can get added to the initial commit

- [[ref]]([ref]) [`d0dbee872`]([ref]) Thanks a contributor! - `create-astro` help info add `--typescript` flag

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`0f5d122cd`]([ref]) Thanks a contributor! - Revert to giget 1.0.0 until upstream issue is fixed

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`066b4b4ef`]([ref]) Thanks a contributor! - Improve error handling during tasks that display a spinner

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`8d2187d8b`]([ref]) Thanks a contributor! - Redesigned `create-astro` experience

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`5c64324c0`]([ref]) Thanks a contributor! - Check for a preexisting .git directory and if found, skip trying to create a new one.

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`d0d7f6118`]([ref]) Thanks a contributor! - Fix typescript prompt handling

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

### Patch Changes

- [[ref]]([ref]) [`d8919b1a2`]([ref]) Thanks a contributor! - Support headless runs with `-y` / `--yes`

- [[ref]]([ref]) [`f27bb3d79`]([ref]) Thanks a contributor! - Improve error message for third-party template 404s

## 2.0.0-beta.1

<details>
<summary>See changes in 2.0.0-beta.1</summary>

### Patch Changes

- [[ref]]([ref]) [`d8919b1a2`]([ref]) Thanks a contributor! - Support headless runs with `-y` / `--yes`

- [[ref]]([ref]) [`f27bb3d79`]([ref]) Thanks a contributor! - Improve error message for third-party template 404s

</details>

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

</details>

## 1.2.4

### Patch Changes

- [[ref]]([ref]) [`2c2c65297`]([ref]) Thanks a contributor! - Upgrade giget to support env proxy config

- [[ref]]([ref]) [`61302ab7a`]([ref]) Thanks a contributor! - Skip Houston on Windows until we can debug the prompt issue

## 1.2.3

### Patch Changes

- [[ref]]([ref]) [`505abfd64`]([ref]) Thanks a contributor! - fix error when don't have template input

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`b211eadef`]([ref]) Thanks a contributor! - Fix bug with `setRawMode`. Respect `--skip-houston` in all cases.

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`d9be7e36b`]([ref]) Thanks a contributor! - Improve error messages when `create-astro` fails

- [[ref]]([ref]) [`641b6d7d5`]([ref]) Thanks a contributor! - Allow Windows users to pass `--fancy` to enable full unicode support

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`040837628`]([ref]) Thanks a contributor! - Introducing your new automated assistant: Houston! 🎉

  ```
  ╭─────╮  Houston:
  │ ◠ ◡ ◠  Initiating launch sequence... right... now!
  ╰─────╯
  ```

  Updates template and TypeScript prompts for clarity and friendliness.

  Migrates template copying from [`degit`](https://github.com/Rich-Harris/degit) (unmaintained) to [`giget`](https://github.com/unjs/giget) for stability.

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`7481ffda0`]([ref]) Thanks a contributor! - Always write chosen config to `tsconfig.json`.
  - Before: Only when `strict` & `strictest` was selected
  - After: Also when `base` is selected (via "Relaxed" or "I prefer not to use TypeScript")

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`c84d85ba4`]([ref]) Thanks a contributor! - Add support for running in cloned empty git repository

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`77ce6be30`]([ref]) Thanks a contributor! - Add tsconfig templates for users to extend from

## 1.0.1-next.0

### Patch Changes

- [[ref]]([ref]) [`77ce6be30`]([ref]) Thanks a contributor! - Add tsconfig templates for users to extend from

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.15.1

### Patch Changes

- [[ref]]([ref]) [`77c018e51`]([ref]) Thanks a contributor! - Fix relaxed and default TypeScript settings not working

## 0.15.0

### Minor Changes

- [[ref]]([ref]) [`d344f9e3e`]([ref]) Thanks a contributor! - Add a step to configure how strict TypeScript should be

## 0.14.3

### Patch Changes

- [[ref]]([ref]) [`cc10a5c8e`]([ref]) Thanks a contributor! - Added better error handling when cancelling operations, providing bad templates and when there's a degit cache issue

## 0.14.2

### Patch Changes

- [[ref]]([ref]) [`e6e216061`]([ref]) Thanks a contributor! - Fixes support for using templates from any GitHub repository

## 0.14.1

### Patch Changes

- [[ref]]([ref]) [`31f9c0bf0`]([ref]) Thanks a contributor! - Roll back supported Node engines

## 0.14.0

### Minor Changes

- [[ref]]([ref]) [`b48767985`]([ref]) Thanks a contributor! - Rollback supported `node@16` version. Minimum versions are now `node@14.20.0` or `node@16.14.0`.

## 0.13.0

### Minor Changes

- [[ref]]([ref]) [`1cc5b7890`]([ref]) Thanks a contributor! - Update supported `node` versions. Minimum versions are now `node@14.20.0` or `node@16.16.0`.

### Patch Changes

- [[ref]]([ref]) [`cb6a97383`]([ref]) Thanks a contributor! - Fix portfolio example JSX error

## 0.12.5

### Patch Changes

- [[ref]]([ref]) [`4fb08502`]([ref]) Thanks a contributor! - Small wording updates

## 0.12.4

### Patch Changes

- [[ref]]([ref]) [`507cd5c8`]([ref]) Thanks a contributor! - Chore: remove create-astro install step test

## 0.12.3

### Patch Changes

- [[ref]]([ref]) [`012f093e`]([ref]) Thanks a contributor! - Remove `astro add` step & tweak wording (PR [ref])

## 0.12.2

### Patch Changes

- [[ref]]([ref]) [`cf8015ea`]([ref]) Thanks a contributor! - Fix [[ref]]([ref]) default logger locale behavior.

## 0.12.1

### Patch Changes

- [[ref]]([ref]) [`1a5335ed`]([ref]) Thanks a contributor! - Update "next steps" with more informative text on each CLI command. Oh, and gradients. A lot more gradients.

## 0.12.0

### Minor Changes

- [[ref]]([ref]) [`c8f5fa35`]([ref]) Thanks a contributor! - Add "initialize git repository" step to simplify our next steps suggestion. We now give you a one-liner to easily paste in your terminal and start the dev server!

## 0.11.0

### Minor Changes

- [[ref]]([ref]) [`b7cd6958`]([ref]) Thanks a contributor! - Replace the component framework selector with a new "run astro add" option. This unlocks integrations beyond components during your create-astro setup, including TailwindCSS and Partytown. This also replaces our previous "starter" template with a simplified "Just the basics" option.

## 0.10.1

### Patch Changes

- [[ref]]([ref]) [`00fc1326`]([ref]) Thanks a contributor! - Simplify logging during welcome message and directory selection

## 0.10.0

### Minor Changes

- [[ref]]([ref]) [`38e5e9e9`]([ref]) Thanks a contributor! - Feat: add option to install dependencies during setup. This respects the package manager used to run create-astro (ex. "yarn create astro" vs "pnpm create astro@latest").

## 0.9.0

### Minor Changes

- [[ref]]([ref]) [`7c49194c`]([ref]) Thanks a contributor! - Add prompt to choose a directory, now defaulting to a separate "./my-astro-site" instead of "." (current directory)

## 0.8.0

### Minor Changes

- [[ref]]([ref]) [`1fdb63b5`]([ref]) Thanks a contributor! - Automatically add integration `peerDependencies` to scaffolded `package.json` files

## 0.8.0-next.0

### Minor Changes

- [[ref]]([ref]) [`1fdb63b5`]([ref]) Thanks a contributor! - Automatically add integration `peerDependencies` to scaffolded `package.json` files

## 0.7.1

### Patch Changes

- [[ref]]([ref]) [`fda857eb`]([ref]) Thanks a contributor! - Added an option to create-astro to use verbose logging which should help debug degit issues

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`45cea6ae`]([ref]) Thanks a contributor! - Officially drop support for Node v12. The minimum supported version is now Node v14.15+,

## 0.6.10

### Patch Changes

- [[ref]]([ref]) [`d5ebd9d1`]([ref]) Thanks a contributor! - Fix create-astro export map entry

## 0.6.9

### Patch Changes

- [[ref]]([ref]) [`c0f29bcf`]([ref]) Thanks a contributor! - Parse --renderers flag correctly when passed to the create-astro cli

## 0.6.8

### Patch Changes

- 3e1bdb1a: Add a helpful message for the "could not find commit hash for ..." error

## 0.6.7

## 0.6.7-next.1

### Patch Changes

- 6c66d483: Fix issue with v7.x+ versions of npm init, which changed default flag handling

## 0.6.7-next.0

### Patch Changes

- 6c66d483: Fix issue with v7.x+ versions of npm init, which changed default flag handling

## 0.6.6

### Patch Changes

- d5fdeefe: Changes create-astro to pull examples from the latest branch

## 0.6.5

### Patch Changes

- 025f5e3f: Fix to revert change pointing create-astro at the latest branch

## 0.6.4

### Patch Changes

- 28f00566: Updates create-astro to use the latest branch

## 0.6.3

### Patch Changes

- 0eeb2534: change rm to unlink for node 12 compatibility

## 0.6.2

### Patch Changes

- 11a6f884: Added a check to see if the renderers array is empty and only show the message about using the templates default renderers if it isn't

## 0.6.1

### Patch Changes

- 24dce41c: Adds a new template 'minimal' which does not include a framework

## 0.6.0

### Minor Changes

- cf4c97cf: forced degit template extraction in case of non empty installation directory

## 0.5.2

### Patch Changes

- 6c52c92: Add warning when encountering 'zlib: unexpected end of file' error

## 0.5.1

### Patch Changes

- a7e6666: compile javascript to target Node v12.x
- bd18e14: Add support for [Solid](https://www.solidjs.com/)
- d45431d: create-astro does not fail when removing subdirectories

## 0.5.1-next.1

### Patch Changes

- bd18e14: Add support for [Solid](https://www.solidjs.com/)

## 0.5.1-next.0

### Patch Changes

- a7e6666: compile javascript to target Node v12.x
- d45431d: create-astro does not fail when removing subdirectories

## 0.5.0

### Minor Changes

- 36e104b: Use new client: prefix for component examples

## 0.4.0

### Minor Changes

- 5d5d67c: Update `create-astro` to handle framework-specific logic based on user preference

## 0.3.5

### Patch Changes

- d8ceff5: Allows using an external repo as a template

  You can do this with the `--template` flag:

  ```bash
  npm init astro my-shopify --template cassidoo/shopify-react-astro
  ```

## 0.3.4

### Patch Changes

- b0e41ea: fix small output bugs

## 0.3.3

### Patch Changes

- f9f2da4: Add repository key to package.json for create-astro

## 0.3.2

### Patch Changes

- ab2972b: Update package.json engines for esm support

## 0.3.1

### Patch Changes

- d6a7349: fix issue with empty prompt

## 0.3.0

### Minor Changes

- 6bca7c8: Redesigned create-astro internals
- 6bca7c8: New UI
