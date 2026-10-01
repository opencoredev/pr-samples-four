# @astrojs/internal-helpers

## 0.11.0

### Minor Changes

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Adds an `@astrojs/internal-helpers/mdx` entrypoint with the shared helpers the Markdown processor packages use to render `.mdx` files.

## 0.10.4

### Patch Changes

- [[ref]]([ref]) [`05763a0`]([ref]) Thanks a contributor! - Fixes base path stripping to respect path-segment boundaries. With a configured `base` such as `/docs`, a request like `/docs-archive/page` is no longer treated as being under the base, so routing and `context.url.pathname` now agree on the same pathname.

## 0.10.3

### Patch Changes

- [[ref]]([ref]) [`8c193f6`]([ref]) Thanks a contributor! - Fixes incremental build cache invalidation caused by Shiki mutating the `langAlias` config object when loading languages

## 0.10.2

### Patch Changes

- [[ref]]([ref]) [`c895b12`]([ref]) Thanks a contributor! - Updates dependency `js-yaml` to v4.3.0

## 0.10.1

### Patch Changes

- [[ref]]([ref]) [`eb6f97e`]([ref]) Thanks a contributor! - Fixes trailing-slash handling for request paths that begin with a backslash

  With `trailingSlash: 'always'`, the standalone Node server could append a trailing slash to a request path that begins with a backslash (for example `/\example.com/foo`) and echo that path back in the `Location` header of a `301` response. Because browsers resolve a leading `\` the same way as `/`, the resulting `Location` could point off-site.

  Such paths are now recognized as internal paths, matching the existing handling for paths that begin with `//`, so they are no longer rewritten with a trailing slash.

## 0.10.0

### Minor Changes

- [[ref]]([ref]) [`f732f3c`]([ref]) Thanks a contributor! - Adds `markdown`, `frontmatter`, and `shiki` helper modules, shared by Astro's content pipeline.

## 0.9.1

### Patch Changes

- [[ref]]([ref]) [`d365c97`]([ref]) Thanks a contributor! - Tightens `isRemotePath()` to reject control characters after a leading slash and fixes the dev image endpoint origin check

## 0.9.0

### Minor Changes

- [[ref]]([ref]) [`f3485c3`]([ref]) Thanks a contributor! - Hardens nested object and package metadata lookups to ignore prototype keys in content handling and project scaffolding

### Patch Changes

- [[ref]]([ref]) [`99464ed`]([ref]) Thanks a contributor! - Updates vite, picomatch, and unstorage to latest patch versions

## 0.8.0

### Minor Changes

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Added a new entry point called `/request`, which exposes utilities to work with the `Request` type:
  - `getFirstForwardedValue`: retrieves the first value of a multi-value header.
  - `isValidIpAddress`: checks whether a string contains only characters valid in IPv4/IPv6 addresses.
  - `getValidatedIpFromHeader`: extracts the first value from a header and validates it as an IP address.
  - `getClientIpAddress`: retrieves and validates the first IP from the `x-forwarded-for` header.

- [[ref]]([ref]) [`a164c77`]([ref]) Thanks a contributor! - Adds `normalizePathname()` utility function for normalizing URL pathnames to match the canonical form used by route generation.

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Adds a new `/cli` specifier and the utility `NPM_PACKAGE_NAME_REGEX`.

- [[ref]]([ref]) [`240c317`]([ref]) Thanks a contributor! - **BREAKING CHANGE**

  Removes `collapseDuplicateSlashes()`, `startsWithForwardSlash()`, `startsWithDotDotSlash()`, `startsWithDotSlash()` and `isAbsolutePath()` from the `/path` export

- [[ref]]([ref]) [`745e632`]([ref]) Thanks a contributor! - Adds the new utilities `MANY_LEADING_SLASHES` and `collapseDuplicateLeadingSlashes`.

### Patch Changes

- [[ref]]([ref]) [`4e7f3e8`]([ref]) Thanks a contributor! - Adds a fork of `createFilter` from `@rollup/pluginutils` without Node.js APIs.

- [[ref]]([ref]) [`cf6ea6b`]([ref]) Thanks a contributor! - Fixes glob matching of remote patterns matching more paths than intended in select situations

## 0.8.0-beta.3

### Minor Changes

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Added a new entry point called `/request`, which exposes utilities to work with the `Request` type:
  - `getFirstForwardedValue`: retrieves the first value of a multi-value header.
  - `isValidIpAddress`: checks whether a string contains only characters valid in IPv4/IPv6 addresses.
  - `getValidatedIpFromHeader`: extracts the first value from a header and validates it as an IP address.
  - `getClientIpAddress`: retrieves and validates the first IP from the `x-forwarded-for` header.

### Patch Changes

- [[ref]]([ref]) [`4e7f3e8`]([ref]) Thanks a contributor! - Adds a fork of `createFilter` from `@rollup/pluginutils` without Node.js APIs.

## 0.8.0-beta.2

### Minor Changes

- [[ref]]([ref]) [`745e632`]([ref]) Thanks a contributor! - Adds the new utilities `MANY_LEADING_SLASHES` and `collapseDuplicateLeadingSlashes`.

## 0.8.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`a164c77`]([ref]) Thanks a contributor! - Adds `normalizePathname()` utility function for normalizing URL pathnames to match the canonical form used by route generation.

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Adds a new `/cli` specifier and the utility `NPM_PACKAGE_NAME_REGEX`.

## 0.8.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`240c317`]([ref]) Thanks a contributor! - **BREAKING CHANGE**

  Removes `collapseDuplicateSlashes()`, `startsWithForwardSlash()`, `startsWithDotDotSlash()`, `startsWithDotSlash()` and `isAbsolutePath()` from the `/path` export

## 0.7.5

### Patch Changes

- [[ref]]([ref]) [`9e9c528`]([ref]) Thanks a contributor! - Changes the remote protocol checks for images to require explicit authorization in order to use data URIs.

  In order to allow data URIs for remote images, you will need to update your `astro.config.mjs` file to include the following configuration:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    images: {
      remotePatterns: [
        {
          protocol: 'data',
        },
      ],
    },
  });
  ```

- [[ref]]([ref]) [`0f75f6b`]([ref]) Thanks a contributor! - Fixes wildcard hostname pattern matching to correctly reject hostnames without dots

  Previously, hostnames like `localhost` or other single-part names would incorrectly match patterns like `*.example.com`. The wildcard matching logic has been corrected to ensure that only valid subdomains matching the pattern are accepted.

## 0.7.4

### Patch Changes

- [`b8ca69b`]([ref]) Thanks a contributor! - Refactor remote path detection

## 0.7.3

### Patch Changes

- [[ref]]([ref]) [`1e2499e`]([ref]) Thanks a contributor! - Handle backslash and encoded backslash in isRemotePath

## 0.7.2

### Patch Changes

- [`4d16de7`]([ref]) Thanks a contributor! - Improves the detection of remote paths in the `_image` endpoint. Now `href` parameters that start with `//` are considered remote paths.

## 0.7.1

### Patch Changes

- [`0567fb7`]([ref]) Thanks a contributor! - Adds `//` to list of internal path prefixes that do not have automated trailing slash handling

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`f4e8889`]([ref]) Thanks a contributor! - Adds `isInternalPath` helper

## 0.6.1

### Patch Changes

- [[ref]]([ref]) [`042d1de`]([ref]) Thanks a contributor! - Adds documentation to the assets utilities for remote service images.

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`1e11f5e`]([ref]) Thanks a contributor! - Adds remote URL filtering utilities

  This adds logic to filter remote URLs so that it can be used by both `astro` and `@astrojs/markdown-remark`.

## 0.5.1

### Patch Changes

- [[ref]]([ref]) [`b71bd10`]([ref]) Thanks a contributor! - Fixes a bug that meant that internal as well as trailing duplicate slashes were collapsed

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`5361755`]([ref]) Thanks a contributor! - Adds `collapseDuplicateTrailingSlashes` function

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`1dc8f5e`]([ref]) Thanks a contributor! - Fixes usage of `fileURLToPath()` to anticipate the changed signature of this method in Node 22.1.0

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`41064ce`]([ref]) Thanks a contributor! - Extracts fs helpers into shared internal-helpers module

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`20463a6c1e1271d8dc3cb0ab3419ee5c72abd218`]([ref]) Thanks a contributor! - Add `removeBase` function

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`1ea0a25b94125e4f6f2ac82b42f638e22d7bdffd`]([ref]) Thanks a contributor! - Adds the option to pass an object to `build.assetsPrefix`. This allows for the use of multiple CDN prefixes based on the target file type.

  When passing an object to `build.assetsPrefix`, you must also specify a `fallback` domain to be used for all other file types not specified.

  Specify a file extension as the key (e.g. 'js', 'png') and the URL serving your assets of that file type as the value:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    build: {
      assetsPrefix: {
        js: 'https://js.cdn.example.com',
        mjs: 'https://js.cdn.example.com', // if you have .mjs files, you must add a new entry like this
        png: 'https://images.cdn.example.com',
        fallback: 'https://generic.cdn.example.com',
      },
    },
  });
  ```

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- [[ref]]([ref]) [`2aa6d8ace`]([ref]) Thanks a contributor! - Trigger re-release to fix `collapseDuplicateSlashes` export

## 0.2.0-rc.2

### Minor Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 0.2.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`2aa6d8ace`]([ref]) Thanks a contributor! - Trigger re-release to fix `collapseDuplicateSlashes` export

## 0.2.0-beta.0

### Minor Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`6035bb35f`]([ref]) Thanks a contributor! - Add `collapseDuplicateSlashes` helper

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`2b7539952`]([ref]) Thanks a contributor! - Add `slash` path utility
