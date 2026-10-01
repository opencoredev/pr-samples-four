# @astrojs/alpinejs

## 1.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 1.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 1.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 0.5.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 0.5.0-alpha.0

### Minor Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

## 0.4.9

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 0.4.8

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 0.4.7

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 0.4.6

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

## 0.4.5

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 0.4.4

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

## 0.4.3

### Patch Changes

- [[ref]]([ref]) [`820eee3`]([ref]) Thanks a contributor! - Fixes an issue with user scripts running after `Alpine.start()`

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`1153331cbbaa66a88645d15c6e949432210d4acc`]([ref]) Thanks a contributor! - Allows extending Alpine using the new `entrypoint` configuration

  You can extend Alpine by setting the `entrypoint` option to a root-relative import specifier (for example, `entrypoint: "/src/entrypoint"`).

  The default export of this file should be a function that accepts an Alpine instance prior to starting, allowing the use of custom directives, plugins and other customizations for advanced use cases.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import alpine from '@astrojs/alpinejs';

  export default defineConfig({
    // ...
    integrations: [alpine({ entrypoint: '/src/entrypoint' })],
  });
  ```

  ```js
  // src/entrypoint.ts
  import type { Alpine } from 'alpinejs'

  export default (Alpine: Alpine) => {
      Alpine.directive('foo', el => {
          el.textContent = 'bar';
      })
  }
  ```

## 0.3.2

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 0.3.0-rc.1

### Minor Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 0.3.0-beta.0

### Minor Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`1c7eef308`]([ref]) Thanks a contributor! - Update READMEs for consistency

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`63cd9d89e`]([ref]) Thanks a contributor! - Update homepage link

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`17e217856`]([ref]) Thanks a contributor! - add renderer category to alpinejs package keywords

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`7310e8a17`]([ref]) Thanks a contributor! - Add new official Alpine.js integration
