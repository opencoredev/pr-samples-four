# @astrojs/prism

## 4.0.2

### Patch Changes

- [[ref]]([ref]) [`9256345`]([ref]) Thanks a contributor! - Fixes an issue where the `<Prism />` component failed to work in Cloudflare Workers.

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 4.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 4.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 4.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

## 3.3.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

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

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 3.0.0-rc.1

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 2.1.2

### Patch Changes

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

</details>

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`a558cf317`]([ref]) Thanks a contributor! - Update URLs in package.json

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`1f0dd31d9`]([ref]) Thanks a contributor! - Fix `<Prism />` component indentation

  Prefer `class="language-plaintext"` to `class="language-undefined"`

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`64432bcb8`]([ref]) Thanks a contributor! - Refactor `@astrojs/mdx` and `@astrojs/markdown-remark` to use `@astrojs/prism` instead of duplicating the code

## 0.6.1

### Patch Changes

- [[ref]]([ref]) [`31f9c0bf0`]([ref]) Thanks a contributor! - Roll back supported Node engines

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`b48767985`]([ref]) Thanks a contributor! - Rollback supported `node@16` version. Minimum versions are now `node@14.20.0` or `node@16.14.0`.

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`1cc5b7890`]([ref]) Thanks a contributor! - Update supported `node` versions. Minimum versions are now `node@14.20.0` or `node@16.16.0`.

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`2db97f10`]([ref]) Thanks a contributor! - Move the built-in `Prism` component from `astro/components` to `@astrojs/prism/component`.

## 0.4.1-next.0

### Patch Changes

- [[ref]]([ref]) [`2db97f10`]([ref]) Thanks a contributor! - Move the built-in `Prism` component from `astro/components` to `@astrojs/prism/component`.

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`45cea6ae`]([ref]) Thanks a contributor! - Officially drop support for Node v12. The minimum supported version is now Node v14.15+,

## 0.3.0

### Patch Changes

- e6aaeff5: - Adds compatibility to work with Astro 0.21.
  - New typings added for the primary export.

## 0.3.0-next.0

### Minor Changes

- d84bfe71: Adds typings for the main entrypoint

## 0.2.2

### Patch Changes

- f9f2da4: Add repository key to all package.json

## 0.2.1

### Patch Changes

- ab2972b: Update package.json engines for esm support

## 0.0.2

### Patch Changes

- d924fcb: Fix issue with Prism component missing dependency
