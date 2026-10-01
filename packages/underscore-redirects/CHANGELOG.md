# @astrojs/underscore-redirects

## 1.0.4

### Patch Changes

- [[ref]]([ref]) [`0891ac9`]([ref]) Thanks a contributor! - Fixes dynamic redirect routes to honour user-configured status codes instead of hardcoding 301. Previously, a redirect configured with `{ destination: '/new', status: 302 }` would be emitted as 301 in the `_redirects` file when the route was dynamic.

## 1.0.3

### Patch Changes

- [[ref]]([ref]) [`814406d`]([ref]) Thanks a contributor! - Fixes generated redirect files to respect Astro’s `trailingSlash` configuration, so redirect routes work with the expected URL format in built output instead of returning a 404 when accessed with a trailing slash.

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`3b8d473`]([ref]) Thanks a contributor! - Fixes an issue where redirects in `_redirects` file where not correctly created with trailing slashes.

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`e20474b`]([ref]) Thanks a contributor! - Fixes broken publish

## 1.0.0

### Major Changes

- [[ref]]([ref]) [`de82ef2`]([ref]) Thanks a contributor! - - The type `Redirects` has been renamed to `HostRoutes`.
  - `RouteDefinition.target` is now optional
  - `RouteDefinition.weight` is now optional
  - `Redirects.print` has been removed. Now you need to pass `Redirects` type to the `print` function

  ```diff
  - redirects.print()
  + import { printAsRedirects } from "@astrojs/underscore-redirects"
  + printAsRedirects(redirects)
  ```

### Minor Changes

- [[ref]]([ref]) [`de82ef2`]([ref]) Thanks a contributor! - Adds a new method called `createHostedRouteDefinition`, which returns a `HostRoute` type from a `IntegrationResolvedRoute`.

- [[ref]]([ref]) [`de82ef2`]([ref]) Thanks a contributor! - Adds a new method called `printAsRedirects` to print `HostRoutes` as redirects for the `_redirects` file.

## 0.6.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`3caa337`]([ref]) Thanks a contributor! - Updates how the output is determined in `createRedirectsFromAstroRoutes`. Since `v0.5.0`, the output would use the `buildOutput` property and `config.output` as a fallback. It no longer uses this fallback.

- [[ref]]([ref]) [`3caa337`]([ref]) Thanks a contributor! - Updates the input requirements of `createRedirectsFromAstroRoutes`:
  - `routeToDynamicTargetMap` keys are `IntegrationResolvedRoute` instead of `IntegrationRouteData` (obtained from the `astro:routes:resolved` hook)
  - There's a new `assets` property, that can be obtained from the `astro:build:done` hook

  ```js
  function myIntegration() {
    let routes;
    let buildOutput;
    let config;

    return {
      name: 'my-integration',
      hooks: {
        'astro:routes:resolved': (params) => {
          routes = params.routes;
        },
        'astro:config:done': (params) => {
          buildOutput = params.buildOutput;
          config = params.config;
        },
        'astro:build:done': (params) => {
          const redirects = createRedirectsFromAstroRoutes({
            config,
            buildOutput,
            routeToDynamicTargetMap: new Map(routes.map((route) => [route, ''])),
            dir: params.dir,
            assets: params.assets,
          });
        },
      },
    };
  }
  ```

## 0.5.1

### Patch Changes

- [[ref]]([ref]) [`7fdbd43`]([ref]) Thanks a contributor! - Fixes the type of `force`

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`524c855`]([ref]) Thanks a contributor! - Adds a new `buildOutput` property to the API `createRedirectsFromAstroRoutes`

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`3e70853`]([ref]) Thanks a contributor! - Updates the type from `RouteData` to `IntegrationRouteData`

## 0.4.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

## 0.4.0-alpha.0

### Minor Changes

- [[ref]]([ref]) [`3e70853`]([ref]) Thanks a contributor! - Updates the type from `RouteData` to `IntegrationRouteData`

## 0.3.4

### Patch Changes

- [[ref]]([ref]) [`7f956f0`]([ref]) Thanks a contributor! - Adds support for forced redirects

  Redirects can be forced by setting `force` to `true`:

  ```ts
  redirects.add({
    // ...
    force: true,
  });
  ```

  It will append a `!` after the status.

## 0.3.3

### Patch Changes

- [[ref]]([ref]) [`0ee7c9aac`]([ref]) Thanks a contributor! - Fixes a regression which used the wrong pattern for dynamic pages

## 0.3.2

### Patch Changes

- [[ref]]([ref]) [`6bc2153d0`]([ref]) Thanks a contributor! - Adds the base path as prefix for input paths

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

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`f21357b69`]([ref]) Thanks a contributor! - Refactor how the routes are passed.
