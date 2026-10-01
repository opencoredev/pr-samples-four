# @astrojs/telemetry

## 3.3.3

### Patch Changes

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Refactors internal WSL detection by removing the `is-wsl` dependency.

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Replaced `which-pm-runs` dependency with `package-manager-detector`

## 3.3.2

### Patch Changes

- [[ref]]([ref]) [`354e231`]([ref]) Thanks a contributor! - Refactors internal config logic to remove the `dlv` dependency in favor of native logic

## 3.3.1

### Patch Changes

- [[ref]]([ref]) [`e0b240e`]([ref]) Thanks a contributor! - Removed `debug` dependency

## 3.3.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

## 3.2.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

## 3.2.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`341ef6578`]([ref]) Thanks a contributor! - Track if the Astro CLI is running in a [`TTY`](nodejs.org/api/process.html#a-note-on-process-io) context.

  This information helps us better understand scripted use of Astro vs. direct terminal use of Astro CLI by a user, especially the `astro dev` command.

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- [[ref]]([ref]) [`21e0757ea`]([ref]) Thanks a contributor! - Removed an unnecessary dependency.

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`ed54d4644`]([ref]) Thanks a contributor! - Improve config info telemetry

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`0ce0720c7`]([ref]) Thanks a contributor! - Wrap `JSON.parse` in `try`/`catch`

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- [[ref]]([ref]) [`0c7b42dc6`]([ref]) Thanks a contributor! - Update telemetry notice

- [[ref]]([ref]) [`3e834293d`]([ref]) Thanks a contributor! - Add some polyfills for Stackblitz until they support Node 18. Running Astro on Node 16 is still not officially supported, however.

- [[ref]]([ref]) [`b675acb2a`]([ref]) Thanks a contributor! - Remove undici dependency

## 3.0.0-rc.4

### Patch Changes

- [[ref]]([ref]) [`0c7b42dc6`]([ref]) Thanks a contributor! - Update telemetry notice

## 3.0.0-rc.3

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 3.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`3e834293d`]([ref]) Thanks a contributor! - Add some polyfills for Stackblitz until they support Node 18. Running Astro on Node 16 is still not officially supported, however.

## 3.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`b675acb2a`]([ref]) Thanks a contributor! - Remove undici dependency

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`ac57b5549`]([ref]) Thanks a contributor! - Upgrade undici to v5.22.0

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`5aa6580f7`]([ref]) Thanks a contributor! - Update `undici` to v5.20.0

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

</details>

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`31f9c0bf0`]([ref]) Thanks a contributor! - Roll back supported Node engines

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`b48767985`]([ref]) Thanks a contributor! - Rollback supported `node@16` version. Minimum versions are now `node@14.20.0` or `node@16.14.0`.

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`c4f6fdf37`]([ref]) Thanks a contributor! - Remove unused dependencies

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`1cc5b7890`]([ref]) Thanks a contributor! - Update supported `node` versions. Minimum versions are now `node@14.20.0` or `node@16.16.0`.

## 0.2.5

### Patch Changes

- [[ref]]([ref]) [`eedb32c7`]([ref]) Thanks a contributor! - Detect package manager, improve types

## 0.2.4

### Patch Changes

- [[ref]]([ref]) [`e4b2dca1`]([ref]) Thanks a contributor! - Fix an issue where handled error output was piped to the user

## 0.2.3

### Patch Changes

- [[ref]]([ref]) [`8045c8ad`]([ref]) Thanks a contributor! - Update READMEs

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`dd176ca5`]([ref]) Thanks a contributor! - Add basic error reporting to astro telemetry

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`cabd9dcc`]([ref]) Thanks a contributor! - Fix issue where project id fallback was not getting hashed

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`ebd7e7ad`]([ref]) Thanks a contributor! - Update telemetry to support a more anonymized project id. `anonymousProjectId` is now hashed based on anonymous git data instead of your git remote URL.

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`9c8a7c0b`]([ref]) Thanks a contributor! - Fix telemetry crashing astro build/dev when using optional integrations

  Telemetry will now ignore falsy integration values but will gather a count of how many integrations out of the total are now optional integrations

* [[ref]]([ref]) [`9c8a7c0b`]([ref]) Thanks a contributor! - Add's optional integrations field to `@astrojs/telemetry`'s payload

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`8021998b`]([ref]) Thanks a contributor! - Update to telemetry to include AstroConfig keys used

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`6d5ef41b`]([ref]) Thanks a contributor! - fix "cannot exit astro" bug

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`f76038ac`]([ref]) Thanks a contributor! - Adds anonymous telemetry data to the cli
