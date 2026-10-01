# @astrojs/upgrade

## 0.7.5

### Patch Changes

- [[ref]]([ref]) [`504333c`]([ref]) Thanks a contributor! - Refactors internal version handling to use a smaller, ESM-native dependency

## 0.7.4

### Patch Changes

- [[ref]]([ref]) [`3ea55ce`]([ref]) Thanks a contributor! - Supports the `devEngines` field in package.json when detecting the package manager for install commands

## 0.7.3

### Patch Changes

- [[ref]]([ref]) [`675d11d`]([ref]) Thanks a contributor! - Fixes `@astrojs/upgrade` showing a generic error when pnpm's `minimumReleaseAge` policy blocks installation. The error message now explains that pnpm's policy blocked the update and suggests running the install command manually.

## 0.7.2

### Patch Changes

- [[ref]]([ref]) [`3fcdaf1`]([ref]) Thanks a contributor! - Improves how `@astrojs/upgrade` spawns package manager commands so it uses the same Windows command resolution as `create-astro`

## 0.7.1

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 0.7.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 0.7.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 0.7.0-alpha.0

### Minor Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

## 0.6.2

### Patch Changes

- [[ref]]([ref]) [`2002512`]([ref]) Thanks a contributor! - Retry installation with `--legacy-peer-deps` if npm has peer dep error

## 0.6.1

### Patch Changes

- [[ref]]([ref]) [`89e9364`]([ref]) Thanks a contributor! - Prevents deprecation warnings in Node 24

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

## 0.5.2

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 0.5.1

### Patch Changes

- [[ref]]([ref]) [`6d1c63f`]([ref]) Thanks a contributor! - Uses `package-manager-detector` to detect the package manager used in the project

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`5e7646e`]([ref]) Thanks a contributor! - Adds the ability to identify `bun` as the preferred package manager.

## 0.4.3

### Patch Changes

- [[ref]]([ref]) [`1f9571b`]([ref]) Thanks a contributor! - Updates displayed data to show both source and target versions

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`f6c4214`]([ref]) Thanks a contributor! - Fixes a bug that caused registry URLs that specify a port to be incorrectly detected as offline.

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`19b3ac0`]([ref]) Thanks a contributor! - Fixes an issue where running `upgrade` in a directory without `astro` installed shows a false success message

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- [[ref]]([ref]) [`b139390`]([ref]) Thanks a contributor! - Fixes an issue where `@astrojs/upgrade` announces integration updates for already up to date packages

## 0.4.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

## 0.3.4

### Patch Changes

- [[ref]]([ref]) [`f47b347`]([ref]) Thanks a contributor! - Removes the `strip-ansi` dependency in favor of the native Node API

## 0.3.3

### Patch Changes

- [[ref]]([ref]) [`391324d`]([ref]) Thanks a contributor! - Reverts back to `arg` package for CLI argument parsing

## 0.3.2

### Patch Changes

- [[ref]]([ref]) [`849e4c6`]([ref]) Thanks a contributor! - Refactors internally to use `node:util` `parseArgs` instead of `arg`

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`aaf0635`]([ref]) Thanks a contributor! - Fixes @astrojs/upgrade not using the package manager that was used to install the project to install dependencies

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

## 0.2.3

### Patch Changes

- [[ref]]([ref]) [`51b6ff7403c1223b1c399e88373075972c82c24c`]([ref]) Thanks a contributor! - Fixes an issue where `create astro`, `astro add` and `@astrojs/upgrade` would fail due to unexpected package manager CLI output.

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`67e06f9db1b0492ccfb4b053762dc91d69a53ecb`]([ref]) Thanks a contributor! - Updates the command used for installing packages with pnpm and yarn

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`d1c91add0`]([ref]) Thanks a contributor! - Improves dependency handling by ignoring packages that don't use a semver version

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`000e8f465`]([ref]) Thanks a contributor! - Initial release!

  `@astrojs/upgrade` is an automated command-line tool for upgrading Astro and your official Astro integrations together.

  Inside of your existing `astro` project, run the following command to install the `latest` version of your integrations.

  **With NPM:**

  ```bash
  npx @astrojs/upgrade
  ```

  **With Yarn:**

  ```bash
  yarn dlx @astrojs/upgrade
  ```

  **With PNPM:**

  ```bash
  pnpm dlx @astrojs/upgrade
  ```

## 0.1.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`000e8f465`]([ref]) Thanks a contributor! - Initial release!

  `@astrojs/upgrade` is an automated command-line tool for upgrading Astro and your official Astro integrations together.

  Inside of your existing `astro` project, run the following command to install the `latest` version of your integrations.

  **With NPM:**

  ```bash
  npx @astrojs/upgrade
  ```

  **With Yarn:**

  ```bash
  yarn dlx @astrojs/upgrade
  ```

  **With PNPM:**

  ```bash
  pnpm dlx @astrojs/upgrade
  ```

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`54e57fe9d`]([ref]) Thanks a contributor! - Fix unhandled error when running `@astrojs/upgrade beta` outside of a monorepo

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`5a3875018`]([ref]) Thanks a contributor! - Initial release!

  `@astrojs/upgrade` is an automated command-line tool for upgrading Astro and your official Astro integrations together.

  Inside of your existing `astro` project, run the following command to install the `latest` version of your integrations.

  **With NPM:**

  ```bash
  npx @astrojs/upgrade
  ```

  **With Yarn:**

  ```bash
  yarn dlx @astrojs/upgrade
  ```

  **With PNPM:**

  ```bash
  pnpm dlx @astrojs/upgrade
  ```
