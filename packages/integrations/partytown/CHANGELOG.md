# @astrojs/partytown

## 2.1.8

### Patch Changes

- [[ref]]([ref]) [`b1f9088`]([ref]) Thanks a contributor! - Updates `@qwik.dev/partytown` from 0.13.2 to 0.14.4, bringing fixes for analytics event forwarding and iframe loading, support for Google Tag Manager's Tag Assistant preview, and automatic execution of scripts added after client-side navigation.

## 2.1.7

### Patch Changes

- [[ref]]([ref]) [`7fe40bc`]([ref]) Thanks a contributor! - Updates `@qwik.dev/partytown` to 0.13.2

## 2.1.6

### Patch Changes

- [[ref]]([ref]) [`846f27f`]([ref]) Thanks a contributor! - Fixes file descriptor leaks from read streams that were not destroyed on client disconnect or read errors

## 2.1.5

### Patch Changes

- [[ref]]([ref]) [`e20474b`]([ref]) Thanks a contributor! - Fixes broken publish

## 2.1.4

### Patch Changes

- [[ref]]([ref]) [`5c0e0ea`]([ref]) Thanks a contributor! - Adds support for `config.lib`, which allows changing the destination of the files:

  ```diff
  export default defineConfig({
  	integrations: [partytown({
  		config: {
  +			lib: '/assets/lib/~partytown/';
  		}
  	})]
  })
  ```

## 2.1.3

### Patch Changes

- [[ref]]([ref]) [`1fab2f2`]([ref]) Thanks a contributor! - Updates the partytown dependency to the new npm org name and latest version.

## 2.1.2

### Patch Changes

- [[ref]]([ref]) [`f1df1b3`]([ref]) Thanks a contributor! - Prevent Partytown integration from inserting a 'null' string into the body

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`416c4ac`]([ref]) Thanks a contributor! - Prevent Partytown from crashing when View Transitions are enabled

  When View Transitions are turned on, Partytown executes on every transition.
  It's not meant to be like that, and therefore it breaks the integration completely.
  Starting from now, Partytown will be executed only once.

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`8d5f3e8`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates the `@builder.io/partytown` dependency to v0.10. This should not affect projects in most cases.

## 2.0.4

### Patch Changes

- [[ref]]([ref]) [`cdf8ce06271b8b5e474186a3cd6d7925c423a4a6`]([ref]) Thanks a contributor! - Fixes an issue where Partytown scripts didn't execute after view transition

## 2.0.3

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`e21fef7da`]([ref]) Thanks a contributor! - Adds the ability to override the `lib` option in `astro.config.mjs`

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- [[ref]]([ref]) [`f277ba8b7`]([ref]) Thanks a contributor! - Expose types for TypeScript users

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 2.0.0-rc.1

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 2.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 1.2.3

### Patch Changes

- [[ref]]([ref]) [`59d8c50b8`]([ref]) Thanks a contributor! - fix typescript type for partytown options

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`ad5c75447`]([ref]) Thanks a contributor! - Fixed a code example that was wrongly closed

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`aff53c109`]([ref]) Thanks a contributor! - Expose more partytown config properties

## 1.1.1

### Patch Changes

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 1.0.3

### Patch Changes

- [[ref]]([ref]) [`77ae7a597`]([ref]) Thanks a contributor! - fix trailing slash with base path

- [[ref]]([ref]) [`813073add`]([ref]) Thanks a contributor! - Bumps `@builder.io/partytown` version in partytown integration to fix deprecation warning in pagespeed insights

## 1.0.3-beta.1

<details>
<summary>See changes in 1.0.3-beta.1</summary>

### Patch Changes

- [[ref]]([ref]) [`77ae7a597`]([ref]) Thanks a contributor! - fix trailing slash with base path

</details>

## 1.0.3-beta.0

<details>
<summary>See changes in 1.0.3-beta.0</summary>

### Patch Changes

- [[ref]]([ref]) [`813073add`]([ref]) Thanks a contributor! - Bumps `@builder.io/partytown` version in partytown integration to fix deprecation warning in pagespeed insights

</details>

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`4266869f4`]([ref]) Thanks a contributor! - fix partytown when base path specified

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`50a397c4b`]([ref]) Thanks a contributor! - Update @builder.io/partytown dependency

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.1.9

### Patch Changes

- [[ref]]([ref]) [`ef9c4152b`]([ref]) Thanks a contributor! - [READMEs] removed "experimental" from astro add instructions

## 0.1.8

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.1.7

### Patch Changes

- [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

## 0.1.6

### Patch Changes

- [[ref]]([ref]) [`8045c8ad`]([ref]) Thanks a contributor! - Update READMEs

## 0.1.5

### Patch Changes

- [[ref]]([ref]) [`b36ecb71`]([ref]) Thanks a contributor! - Include partytown scripts in SSR manifest

## 0.1.4

### Patch Changes

- [[ref]]([ref]) [`78e962f7`]([ref]) Thanks a contributor! - Fix partytown script generation to get astro base config option

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`31b0bc87`]([ref]) Thanks a contributor! - Add config options for integration

## 0.1.2

### Patch Changes

- [`815d62f1`]([ref]) Thanks a contributor! - no changes.

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`8bd49c95`]([ref]) Thanks a contributor! - Updated integrations' `astro:build:done` hook: now it matches the client dist when using SSR

## 0.1.1-beta.0

### Patch Changes

- [[ref]]([ref]) [`8bd49c95`]([ref]) Thanks a contributor! - Updated integrations' `astro:build:done` hook: now it matches the client dist when using SSR

## 0.1.0

### Minor Changes

- [`e425f896`]([ref]) Thanks a contributor! - Update config options to respect [RFC0019](https://github.com/withastro/rfcs/blob/main/proposals/0019-config-finalization.md)

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`6b004363`]([ref]) Thanks a contributor! - Add README across Astro built-in integrations

* [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site

## 0.0.2-next.0

### Patch Changes

- [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site
