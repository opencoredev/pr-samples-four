# @astrojs/markdoc

## 2.0.9

### Patch Changes

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0

## 2.0.8

### Patch Changes

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4

## 2.0.7

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3

## 2.0.6

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2

## 2.0.5

### Patch Changes

- [[ref]]([ref]) [`3b93a1a`]([ref]) Thanks a contributor! - Fixes custom `transform` functions being dropped when a tag or node also specifies a custom `render` component. User-written transforms are now always preserved; only Markdoc's built-in transforms are removed so the custom component wins.

- [[ref]]([ref]) [`fc3fb2b`]([ref]) Thanks a contributor! - Fixes custom `transform` functions being incorrectly dropped for tags and nodes whose names require bracket access (e.g. `side-note`). The check that detects whether a transform respects a custom `render` component now recognizes bracket notation, optional chaining and whitespace, not only dot notation.

## 2.0.4

### Patch Changes

- [[ref]]([ref]) [`6180c8e`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates dependency htmlparser2 to v12

## 2.0.3

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`973ea49`]([ref]) Thanks a contributor! - Fixes a crash when rendering shiki-highlighted code blocks inside list items

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 2.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 2.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 1.0.6

### Patch Changes

- [[ref]]([ref]) [`f732f3c`]([ref]) Thanks a contributor! - Removes `@astrojs/markdown-remark` from `@astrojs/markdoc`'s dependencies in favour of Astro's internal markdown utilities now that Astro's Markdown support is processor agnostic.

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0

## 1.0.5

### Patch Changes

- [[ref]]([ref]) [`9256345`]([ref]) Thanks a contributor! - Updates internal type usage from `@astrojs/prism`.

- Updated dependencies [[`d365c97`]([ref]), [`9256345`]([ref]), [`9256345`]([ref])]:
  - @astrojs/internal-helpers@0.9.1
  - @astrojs/markdown-remark@7.1.2
  - @astrojs/prism@4.0.2

## 1.0.4

### Patch Changes

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0
  - @astrojs/markdown-remark@7.1.1

## 1.0.3

### Patch Changes

- Updated dependencies [[`10a1a5a`]([ref])]:
  - @astrojs/markdown-remark@7.1.0

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

- Updated dependencies [[`d3c7de9`]([ref])]:
  - @astrojs/prism@4.0.1
  - @astrojs/markdown-remark@7.0.1

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

## 1.0.0

### Minor Changes

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Uses Astro's new `emitClientAsset` API for image emission in content collections

- [[ref]]([ref]) [`be1b9bf`]([ref]) Thanks a contributor! - Updates internal image processing to be compatible with Astro 6. This change is internal-only and does not affect the public API.

  The integration now uses Astro's new `emitImageMetadata()` function instead of the removed `emitESMImage()` function for processing images referenced in Markdoc content during build time. This ensures continued compatibility with Astro's asset processing pipeline while maintaining the same behavior for users.

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- [[ref]]([ref]) [`f47c071`]([ref]) Thanks a contributor! - Fixes an issue where the package wasn't correctly published

- [[ref]]([ref]) [`6e8da44`]([ref]) Thanks a contributor! - Fixes custom attributes on Markdoc's built-in `{% table %}` tag causing "Invalid attribute" validation errors.

  In Markdoc, `table` exists as both a tag (`{% table %}`) and a node (the inner table structure). When users defined custom attributes on either `nodes.table` or `tags.table`, the attributes weren't synced to the counterpart, causing validation to fail on whichever side was missing the declaration.

  The fix automatically syncs custom attribute declarations between tags and nodes that share the same name, so users can define attributes on either side and have them work correctly.

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- [[ref]]([ref]) [`75931c2`]([ref]) Thanks a contributor! - Fixes an issue where spreading a built-in Markdoc node config (e.g., `...Markdoc.nodes.fence`) and specifying a custom `render` component would not work because the built-in `transform()` function was overriding the custom component. Now, `render` wins over `transform` when both are specified.

- Updated dependencies [[`bbb5811`]([ref]), [`bbb5811`]([ref]), [`4ebc1e3`]([ref]), [`cb99214`]([ref]), [`80f0225`]([ref]), [`727b0a2`]([ref]), [`11efb05`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`1fa4177`]([ref]), [`7c55f80`]([ref]), [`cf6ea6b`]([ref]), [`e131261`]([ref]), [`6f19ecc`]([ref]), [`f94d3c5`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/markdown-remark@7.0.0
  - @astrojs/prism@4.0.0
  - @astrojs/internal-helpers@0.8.0

## 1.0.0-beta.15

### Patch Changes

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3
  - @astrojs/markdown-remark@7.0.0-beta.11

## 1.0.0-beta.14

### Patch Changes

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2
  - @astrojs/markdown-remark@7.0.0-beta.10

## 1.0.0-beta.13

### Patch Changes

- Updated dependencies [[`6f19ecc`]([ref]), [`f94d3c5`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.9

## 1.0.0-beta.12

### Patch Changes

- Updated dependencies [[`1fa4177`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.8

## 1.0.0-beta.11

### Patch Changes

- Updated dependencies [[`84d6efd`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.7

## 1.0.0-beta.10

### Patch Changes

- [[ref]]([ref]) [`6e8da44`]([ref]) Thanks a contributor! - Fixes custom attributes on Markdoc's built-in `{% table %}` tag causing "Invalid attribute" validation errors.

  In Markdoc, `table` exists as both a tag (`{% table %}`) and a node (the inner table structure). When users defined custom attributes on either `nodes.table` or `tags.table`, the attributes weren't synced to the counterpart, causing validation to fail on whichever side was missing the declaration.

  The fix automatically syncs custom attribute declarations between tags and nodes that share the same name, so users can define attributes on either side and have them work correctly.

## 1.0.0-beta.9

### Minor Changes

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Uses Astro's new `emitClientAsset` API for image emission in content collections

### Patch Changes

- Updated dependencies [[`a164c77`]([ref]), [`a18d727`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.1
  - @astrojs/markdown-remark@7.0.0-beta.6

## 1.0.0-beta.8

### Patch Changes

- Updated dependencies [[`80f0225`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.5

## 1.0.0-beta.7

### Patch Changes

- [[ref]]([ref]) [`75931c2`]([ref]) Thanks a contributor! - Fixes an issue where spreading a built-in Markdoc node config (e.g., `...Markdoc.nodes.fence`) and specifying a custom `render` component would not work because the built-in `transform()` function was overriding the custom component. Now, `render` wins over `transform` when both are specified.

- Updated dependencies [[`240c317`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.0
  - @astrojs/markdown-remark@7.0.0-beta.4

## 1.0.0-beta.6

### Patch Changes

- Updated dependencies [[`7c55f80`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.3

## 1.0.0-beta.5

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- Updated dependencies [[`cb99214`]([ref]), [`11efb05`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.2
  - @astrojs/prism@4.0.0-beta.2

## 1.0.0-beta.4

### Patch Changes

- Updated dependencies [[`bbb5811`]([ref]), [`bbb5811`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.1
  - @astrojs/prism@4.0.0-beta.1

## 1.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`f47c071`]([ref]) Thanks a contributor! - Fixes an issue where the package wasn't correctly published

## 1.0.0-beta.0

### Minor Changes

- [[ref]]([ref]) [`be1b9bf`]([ref]) Thanks a contributor! - Updates internal image processing to be compatible with Astro 6. This change is internal-only and does not affect the public API.

  The integration now uses Astro's new `emitImageMetadata()` function instead of the removed `emitESMImage()` function for processing images referenced in Markdoc content during build time. This ensures continued compatibility with Astro's asset processing pipeline while maintaining the same behavior for users.

## 1.0.0-alpha.0

### Minor Changes

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0
  - @astrojs/markdown-remark@7.0.0-alpha.0
  - @astrojs/prism@4.0.0-alpha.0

## 0.15.10

### Patch Changes

- Updated dependencies [[`d8305f8`]([ref])]:
  - @astrojs/markdown-remark@6.3.10

## 0.15.9

### Patch Changes

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5
  - @astrojs/markdown-remark@6.3.9

## 0.15.8

### Patch Changes

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4
  - @astrojs/markdown-remark@6.3.8

## 0.15.7

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3
  - @astrojs/markdown-remark@6.3.7

## 0.15.6

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 0.15.5

### Patch Changes

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2
  - @astrojs/markdown-remark@6.3.6

## 0.15.4

### Patch Changes

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1
  - @astrojs/markdown-remark@6.3.5

## 0.15.3

### Patch Changes

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0
  - @astrojs/markdown-remark@6.3.4

## 0.15.2

### Patch Changes

- [[ref]]([ref]) [`211968c`]([ref]) Thanks a contributor! - Recognize a custom default image node component

## 0.15.1

### Patch Changes

- Updated dependencies [[`6bd5f75`]([ref])]:
  - @astrojs/markdown-remark@6.3.3

## 0.15.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

### Patch Changes

- Updated dependencies [[`3c3b492`]([ref])]:
  - @astrojs/prism@3.3.0
  - @astrojs/markdown-remark@6.3.2

## 0.14.2

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 0.14.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 0.14.0

### Minor Changes

- [[ref]]([ref]) [`406501a`]([ref]) Thanks a contributor! - The SVG import feature introduced behind a flag in [v5.0.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#500) is no longer experimental and is available for general use.

  This feature allows you to import SVG files directly into your Astro project as components and inline them into your HTML.

  To use this feature, import an SVG file in your Astro project, passing any common SVG attributes to the imported component.

  ```astro
  ---
  import Logo from './path/to/svg/file.svg';
  ---

  <Logo <Logo width={64} height={64} fill="currentColor" />
  ```

  If you have been waiting for stabilization before using the SVG Components feature, you can now do so.

  If you were previously using this feature, please remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro'

  export default defineConfig({
  -  experimental: {
  -    svg: true,
  -  }
  })
  ```

  Additionally, a few features that were available during the experimental stage were removed in a previous release. Please see [the v5.6.0 changelog](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#560) for details if you have not yet already updated your project code for the experimental feature accordingly.

  Please see the [SVG Components guide in docs](https://docs.astro.build/en/guides/images/#svg-components) for more about this feature.

## 0.13.4

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

## 0.13.3

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 0.13.2

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

## 0.13.1

### Patch Changes

- Updated dependencies [[`91c9503`]([ref])]:
  - @astrojs/markdown-remark@6.3.1

## 0.13.0

### Minor Changes

- [[ref]]([ref]) [`cb886dc`]([ref]) Thanks a contributor! - Adds support for a new `experimental.headingIdCompat` flag

  By default, Astro removes a trailing `-` from the end of IDs it generates for headings ending with
  special characters. This differs from the behavior of common Markdown processors.

  You can now disable this behavior with a new configuration flag:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      headingIdCompat: true,
    },
  });
  ```

  This can be useful when heading IDs and anchor links need to behave consistently across your site
  and other platforms such as GitHub and npm.

  If you are [using the `rehypeHeadingIds` plugin directly](https://docs.astro.build/en/guides/markdown-content/#heading-ids-and-plugins), you can also pass this new option:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import { rehypeHeadingIds } from '@astrojs/markdown-remark';
  import { otherPluginThatReliesOnHeadingIDs } from 'some/plugin/source';

  export default defineConfig({
    markdown: {
      rehypePlugins: [
        [rehypeHeadingIds, { experimentalHeadingIdCompat: true }],
        otherPluginThatReliesOnHeadingIDs,
      ],
    },
  });
  ```

### Patch Changes

- Updated dependencies [[`cb886dc`]([ref]), [`a3327ff`]([ref])]:
  - @astrojs/markdown-remark@6.3.0

## 0.12.11

### Patch Changes

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1
  - @astrojs/markdown-remark@6.2.1

## 0.12.10

### Patch Changes

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

- Updated dependencies [[`1e11f5e`]([ref]), [`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0
  - @astrojs/markdown-remark@6.2.0

## 0.12.9

### Patch Changes

- Updated dependencies [[`b71bd10`]([ref])]:
  - @astrojs/internal-helpers@0.5.1

## 0.12.8

### Patch Changes

- Updated dependencies [[`5361755`]([ref]), [`db252e0`]([ref])]:
  - @astrojs/internal-helpers@0.5.0
  - @astrojs/markdown-remark@6.1.0

## 0.12.7

### Patch Changes

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

## 0.12.6

### Patch Changes

- [[ref]]([ref]) [`3d89e62`]([ref]) Thanks a contributor! - Upgrades the `esbuild` version to match `vite`

- [[ref]]([ref]) [`0ef1613`]([ref]) Thanks a contributor! - Fixes rendering components when the `nodes.document.render` Markdoc config is set to `null`

- Updated dependencies [[`3d89e62`]([ref])]:
  - @astrojs/markdown-remark@6.0.2

## 0.12.5

### Patch Changes

- [[ref]]([ref]) [`a20a4d7`]([ref]) Thanks a contributor! - Fixes rendering code blocks within if tags

## 0.12.4

### Patch Changes

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 0.12.3

### Patch Changes

- [[ref]]([ref]) [`495f46b`]([ref]) Thanks a contributor! - Fixes a bug where the experimental feature `experimental.svg` was incorrectly used when generating ESM images

## 0.12.2

### Patch Changes

- Updated dependencies [[`f13417b`]([ref]), [`87231b1`]([ref]), [`a71e9b9`]([ref])]:
  - @astrojs/markdown-remark@6.0.1

## 0.12.1

### Patch Changes

- [[ref]]([ref]) [`4f2fd0a`]([ref]) Thanks a contributor! - Fixes compatibility with Astro 5

## 0.12.0

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- [[ref]]([ref]) [`560ef15`]([ref]) Thanks a contributor! - Uses latest version of `@astrojs/markdown-remark` with updated Shiki APIs

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

- [[ref]]([ref]) [`fa07002`]([ref]) Thanks a contributor! - Correctly renders boolean HTML attributes

- Updated dependencies [[`3ab3b4e`]([ref]), [`5608338`]([ref]), [`827093e`]([ref]), [`560ef15`]([ref]), [`83a2a64`]([ref]), [`3ab3b4e`]([ref]), [`a19530e`]([ref]), [`1dc8f5e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0
  - @astrojs/prism@3.2.0
  - @astrojs/internal-helpers@0.4.2

## 0.12.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- Updated dependencies [[`827093e`]([ref])]:
  - @astrojs/prism@3.2.0-beta.0
  - @astrojs/markdown-remark@6.0.0-beta.3

## 0.11.5-beta.1

### Patch Changes

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

- Updated dependencies [[`a19530e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-beta.2

## 0.11.5-beta.0

### Patch Changes

- Updated dependencies [[`5608338`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-beta.1

## 1.0.0-beta.0

### Patch Changes

- [[ref]]([ref]) [`560ef15`]([ref]) Thanks a contributor! - Uses latest version of `@astrojs/markdown-remark` with updated Shiki APIs

- Updated dependencies [[`3ab3b4e`]([ref]), [`560ef15`]([ref]), [`3ab3b4e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-alpha.1

## 1.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`b6fbdaa`]([ref]), [`89bab1e`]([ref]), [`d74617c`]([ref]), [`83a2a64`]([ref]), [`e90f559`]([ref]), [`2df49a6`]([ref]), [`8a53517`]([ref])]:
  - astro@5.0.0-alpha.0
  - @astrojs/markdown-remark@6.0.0-alpha.0

## 0.11.5

### Patch Changes

- Updated dependencies [[`710a1a1`]([ref])]:
  - @astrojs/markdown-remark@5.3.0

## 0.11.4

### Patch Changes

- [[ref]]([ref]) [`ed7bbd9`]([ref]) Thanks a contributor! - Fixes an issue preventing to use Astro components as Markdoc tags and nodes when configured using the `extends` property.

## 0.11.3

### Patch Changes

- Updated dependencies [[`49b5145`]([ref])]:
  - @astrojs/markdown-remark@5.2.0

## 0.11.2

### Patch Changes

- [[ref]]([ref]) [`eb303e1`]([ref]) Thanks a contributor! - Adds support for markdown-it's typographer option

## 0.11.1

### Patch Changes

- Updated dependencies [[`b6afe6a`]([ref]), [`41064ce`]([ref])]:
  - @astrojs/markdown-remark@5.1.1
  - @astrojs/internal-helpers@0.4.1

## 0.11.0

### Minor Changes

- [[ref]]([ref]) [`8d5f3e8`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates `@markdoc/markdoc` to v0.4

### Patch Changes

- [[ref]]([ref]) [`8d5f3e8`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates `esbuild` dependency to v0.20. This should not affect projects in most cases.

## 0.10.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

### Patch Changes

- Updated dependencies [[`ccafa8d230f65c9302421a0ce0a0adc5824bfd55`]([ref]), [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref])]:
  - @astrojs/markdown-remark@5.1.0
  - @astrojs/prism@3.1.0

## 0.9.5

### Patch Changes

- [[ref]]([ref]) [`90cfade88c2b9a34d8a5fe711ce329732d690409`]([ref]) Thanks a contributor! - Add automatic resolution for Markdoc partials. This allows you to render other Markdoc files inside of a given entry. Reference files using the `partial` tag with a `file` attribute for the relative file path:

  ```md
  <!--src/content/blog/post.mdoc-->

  {% partial file="my-partials/_diagram.mdoc" /%}

  <!--src/content/blog/my-partials/_diagram.mdoc-->

  ## Diagram

  This partial will render inside of `post.mdoc.`

  ![Diagram](./diagram.png)
  ```

## 0.9.4

### Patch Changes

- [[ref]]([ref]) [`da2fb875fc58b65a21d37a3d29f570fa20b5219c`]([ref]) Thanks a contributor! - Moves `@astrojs/markdown-remark` as a dependency

- Updated dependencies [[`2cf116f80cb5e421ab5cc5eb4a654e7b78c1b8de`]([ref]), [`374efcdff9625ca43309d89e3b9cfc9174351512`]([ref])]:
  - @astrojs/markdown-remark@5.0.0

## 0.9.3

### Patch Changes

- Updated dependencies [[`20463a6c1e1271d8dc3cb0ab3419ee5c72abd218`]([ref])]:
  - @astrojs/internal-helpers@0.4.0

## 0.9.2

### Patch Changes

- Updated dependencies [[`1ea0a25b94125e4f6f2ac82b42f638e22d7bdffd`]([ref])]:
  - @astrojs/internal-helpers@0.3.0

## 0.9.1

### Patch Changes

- [[ref]]([ref]) [`a548a3a99c2835c19662fc38636f92b2bda26614`]([ref]) Thanks a contributor! - Fixes original images sometimes being kept / deleted when they shouldn't in both MDX and Markdoc

## 0.9.0

### Minor Changes

- [[ref]]([ref]) [`14ce8a6ebfc9daf951d2dca54737d857c229667c`]([ref]) Thanks a contributor! - Adds support for using a custom tag (component) for optimized images

  Starting from this version, when a tag called `image` is used, its `src` attribute will automatically be resolved if it's a local image. Astro will pass the result `ImageMetadata` object to the underlying component as the `src` prop. For non-local images (i.e. images using URLs or absolute paths), Astro will continue to pass the `src` as a string.

  ```ts
  // markdoc.config.mjs
  import { component, defineMarkdocConfig, nodes } from '@astrojs/markdoc/config';

  export default defineMarkdocConfig({
    tags: {
      image: {
        attributes: nodes.image.attributes,
        render: component('./src/components/MarkdocImage.astro'),
      },
    },
  });
  ```

  ```astro
  ---
  // src/components/MarkdocImage.astro
  import { Image } from 'astro:assets';

  interface Props {
    src: ImageMetadata | string;
    alt: string;
    width: number;
    height: number;
  }

  const { src, alt, width, height } = Astro.props;
  ---

  <Image {src} {alt} {width} {height} />
  ```

  ```mdoc
  {% image src="./astro-logo.png" alt="Astro Logo" width="100" height="100" %}
  ```

## 0.8.3

### Patch Changes

- [[ref]]([ref]) [`e9a72d9a91a3741566866bcaab11172cb0dc7d31`]([ref]) Thanks a contributor! - Removes unnecessary `shikiji` dependency

## 0.8.2

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 0.8.1

### Patch Changes

- [[ref]]([ref]) [`e83b5095f`]([ref]) Thanks a contributor! - Upgrades vite to latest

## 0.8.0

### Minor Changes

- [[ref]]([ref]) [`3cbd8ea75`]([ref]) Thanks a contributor! - Removes internal `propagators` handling for Astro 3

## 1.0.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`3cbd8ea75`]([ref]) Thanks a contributor! - Removes internal `propagators` handling for Astro 3

## 1.0.0-beta.0

### Patch Changes

- Updated dependencies [[`abf601233`]([ref]), [`6201bbe96`]([ref]), [`cdabf6ef0`]([ref]), [`1c48ed286`]([ref]), [`37697a2c5`]([ref]), [`bd0c2e9ae`]([ref]), [`0fe3a7ed5`]([ref]), [`710be505c`]([ref]), [`153a5abb9`]([ref])]:
  - astro@4.0.0-beta.0

## 0.7.2

### Patch Changes

- [[ref]]([ref]) [`4537ecf0d`]([ref]) Thanks a contributor! - Uses new `createShikiHighlighter` API from `@astrojs/markdown-remark` to avoid code duplication

## 0.7.1

### Patch Changes

- [[ref]]([ref]) [`01c801108`]([ref]) Thanks a contributor! - Fix build process on markdoc integration when root folder contains spaces

- [[ref]]([ref]) [`35cd810f0`]([ref]) Thanks a contributor! - Upgrades Zod to 3.22.4

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`73b8d60f8`]([ref]) Thanks a contributor! - Added ignoreIndentation as a markdoc integration option to enable better readability of source code.

### Patch Changes

- Updated dependencies [[`26b77b8fe`]([ref])]:
  - astro@3.3.4

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`c4270e476`]([ref]) Thanks a contributor! - Updates the internal `shiki` syntax highlighter to `shikiji`, an ESM-focused alternative that simplifies bundling and maintenance.

  There are no new options and no changes to how you author code blocks and syntax highlighting.

  **Potentially breaking change:** While this refactor should be transparent for most projects, the transition to `shikiji` now produces a smaller HTML markup by attaching a fallback `color` style to the `pre` or `code` element, instead of to the line `span` directly. For example:

  Before:

  ```html
  <code class="astro-code" style="background-color: #24292e">
    <pre>
      <span class="line" style="color: #e1e4e8">my code</span>
    </pre>
  </code>
  ```

  After:

  ```html
  <code class="astro-code" style="background-color: #24292e; color: #e1e4e8">
    <pre>
      <span class="line">my code<span>
    </pre>
  </code>
  ```

  This does not affect the colors as the `span` will inherit the `color` from the parent, but if you're relying on a specific HTML markup, please check your site carefully after upgrading to verify the styles.

### Patch Changes

- Updated dependencies [[`2993055be`]([ref]), [`c4270e476`]([ref]), [`bd5aa1cd3`]([ref]), [`f369fa250`]([ref]), [`391729686`]([ref]), [`f999365b8`]([ref]), [`b2ae9ee0c`]([ref]), [`0abff97fe`]([ref]), [`3bef32f81`]([ref])]:
  - astro@3.3.0

## 0.5.2

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - @astrojs/internal-helpers@0.2.1
  - astro@3.2.3

## 0.5.1

### Patch Changes

- [[ref]]([ref]) [`4c2bec681`]([ref]) Thanks a contributor! - Fixes View transition styles being missing when component used multiple times

- Updated dependencies [[`455af3235`]([ref]), [`4c2bec681`]([ref])]:
  - astro@3.2.2

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

### Patch Changes

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`2aa6d8ace`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - @astrojs/prism@3.0.0
  - astro@3.0.0
  - @astrojs/internal-helpers@0.2.0

## 0.5.0-rc.1

### Minor Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

### Patch Changes

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5
  - @astrojs/prism@3.0.0-rc.1
  - @astrojs/internal-helpers@0.2.0-rc.2

## 1.0.0-beta.1

### Patch Changes

- Updated dependencies [[`2aa6d8ace`]([ref])]:
  - @astrojs/internal-helpers@0.2.0-beta.1
  - astro@3.0.0-beta.2

## 1.0.0-beta.0

### Minor Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - @astrojs/prism@3.0.0-beta.0
  - astro@3.0.0-beta.0
  - @astrojs/internal-helpers@0.2.0-beta.0

## 0.4.4

### Patch Changes

- [[ref]]([ref]) [`7461e82c8`]([ref]) Thanks a contributor! - Adds an "allowHTML" Markdoc integration option.

  When enabled, all HTML in Markdoc files will be processed, including HTML elements within Markdoc tags and nodes.

  Enable this feature in the `markdoc` integration configuration:

  ```js
  // astro.config.mjs
  export default defineConfig({
    integrations: [markdoc({ allowHTML: true })],
  });
  ```

- Updated dependencies [[`0f677c009`]([ref]), [`188eeddd4`]([ref])]:
  - astro@2.9.3

## 0.4.3

### Patch Changes

- [[ref]]([ref]) [`4f6b5ae2b`]([ref]) Thanks a contributor! - Fix Markdoc integration not being able to import `emitESMImage` from Astro

- Updated dependencies [[`72bbfac97`]([ref]), [`d401866f9`]([ref]), [`4f6b5ae2b`]([ref]), [`06c255716`]([ref])]:
  - astro@2.8.5

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`c135633bf`]([ref]) Thanks a contributor! - Add a documentation link to the configuration error hint for those migration pre-v0.4.0 config to the latest version.

- [[ref]]([ref]) [`8df6a423c`]([ref]) Thanks a contributor! - Fix hyphens in Markdoc tag names causing build failures

- Updated dependencies [[`904921cbe`]([ref]), [`3669e2d27`]([ref]), [`831dfd151`]([ref])]:
  - astro@2.8.1

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`30d04db98`]([ref]) Thanks a contributor! - Handle internal access change

- Updated dependencies [[`9e5fafa2b`]([ref]), [`9e5fafa2b`]([ref]), [`9e5fafa2b`]([ref]), [`6e9c29579`]([ref]), [`9e5fafa2b`]([ref]), [`9e5fafa2b`]([ref])]:
  - astro@2.8.0

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`fb7af5511`]([ref]) Thanks a contributor! - Updates the Markdoc config object for rendering Astro components as tags or nodes. Rather than importing components directly, Astro includes a new `component()` function to specify your component path. This unlocks using Astro components from npm packages and `.ts` files.

  ### Migration

  Update all component imports to instead import the new `component()` function and use it to render your Astro components:

  ```diff
  // markdoc.config.mjs
  import {
    defineMarkdocConfig,
  + component,
  } from '@astrojs/markdoc/config';
  - import Aside from './src/components/Aside.astro';

  export default defineMarkdocConfig({
    tags: {
      aside: {
        render: Aside,
  +     render: component('./src/components/Aside.astro'),
      }
    }
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`f6feff7a2`]([ref]) Thanks a contributor! - Restart the dev server whenever your markdoc config changes.

- Updated dependencies [[`6dfd7081b`]([ref]), [`83016795e`]([ref]), [`d3247851f`]([ref]), [`a3928016c`]([ref]), [`2726098bc`]([ref]), [`f4fea3b02`]([ref])]:
  - astro@2.7.2

## 0.3.3

### Patch Changes

- [[ref]]([ref]) [`a30f2f3de`]([ref]) Thanks a contributor! - Fix cloudflare build errors for a bad "./config" entrypoint and "node:crypto" getting included unexpectedly.

- [[ref]]([ref]) [`491c2db42`]([ref]) Thanks a contributor! - Improve error message for unsupported Zod transforms from the content config.

- Updated dependencies [[`491c2db42`]([ref]), [`0a8d178c9`]([ref])]:
  - astro@2.6.3

## 0.3.2

### Patch Changes

- [[ref]]([ref]) [`a11b62ee1`]([ref]) Thanks a contributor! - Fix Markdoc type errors for `render` and `defineMarkdocConfig()` when using a TypeScript Markdoc config file.

- [[ref]]([ref]) [`2a4bb23b2`]([ref]) Thanks a contributor! - Fix missing styles and scripts for components when using `document: { render: null }` in the Markdoc config.

- Updated dependencies [[`8034edd9e`]([ref])]:
  - astro@2.6.1

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`563293c5d`]([ref]) Thanks a contributor! - Allow HTML comments `<!--like this-->` in Markdoc files.

- [[ref]]([ref]) [`339529fc8`]([ref]) Thanks a contributor! - Bring back improved style and script handling across content collection files. This addresses bugs found in a previous release to `@astrojs/markdoc`.

- Updated dependencies [[`6e27f2f6d`]([ref]), [`96ae37eb0`]([ref]), [`fea306936`]([ref]), [`5156c4f90`]([ref]), [`9e7366567`]([ref]), [`339529fc8`]([ref])]:
  - astro@2.5.7

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`bef3a75db`]([ref]) Thanks a contributor! - Remove the auto-generated `$entry` variable for Markdoc entries. To access frontmatter as a variable, you can pass `entry.data` as a prop where you render your content:

  ```astro
  ---
  import { getEntry } from 'astro:content';

  const entry = await getEntry('docs', 'why-markdoc');
  const { Content } = await entry.render();
  ---

  <Content frontmatter={entry.data} />
  ```

### Patch Changes

- [[ref]]([ref]) [`1efaef6be`]([ref]) Thanks a contributor! - Add support for syntax highlighting with Shiki. Apply to your Markdoc config using the `extends` property:

  ```js
  // markdoc.config.mjs
  import { defineMarkdocConfig } from '@astrojs/markdoc/config';
  import shiki from '@astrojs/markdoc/shiki';

  export default defineMarkdocConfig({
    extends: [shiki({/** Shiki config options */})],
  });
  ```

  Learn more in the [`@astrojs/markdoc` README.](https://docs.astro.build/en/guides/integrations-guide/markdoc/#syntax-highlighting)

- [[ref]]([ref]) [`16b836411`]([ref]) Thanks a contributor! - Add a built-in extension for syntax highlighting with Prism. Apply to your Markdoc config using the `extends` property:

  ```js
  // markdoc.config.mjs
  import { defineMarkdocConfig } from '@astrojs/markdoc/config';
  import prism from '@astrojs/markdoc/prism';

  export default defineMarkdocConfig({
    extends: [prism()],
  });
  ```

  Learn more in the [`@astrojs/markdoc` README.](https://docs.astro.build/en/guides/integrations-guide/markdoc/#syntax-highlighting)

- Updated dependencies [[`8b041bf57`]([ref]), [`6c7df28ab`]([ref]), [`ee2aca80a`]([ref]), [`7851f9258`]([ref]), [`bef3a75db`]([ref]), [`52af9ad18`]([ref]), [`f5063d0a0`]([ref]), [`cf621340b`]([ref]), [`2bda7fb0b`]([ref]), [`af3c5a2e2`]([ref]), [`f2f18b440`]([ref])]:
  - astro@2.5.6

## 0.2.3

### Patch Changes

- [[ref]]([ref]) [`57e65d247`]([ref]) Thanks a contributor! - Fix: revert Markdoc asset bleed changes. Production build issues were discovered that deserve a different fix.

- Updated dependencies [[`904131aec`]([ref]), [`57e65d247`]([ref])]:
  - astro@2.5.5

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`f558a9e20`]([ref]) Thanks a contributor! - Improve style and script handling across content collection files. This addresses style bleed present in `@astrojs/markdoc` v0.1.0

- Updated dependencies [[`f558a9e20`]([ref]), [`b41963b77`]([ref])]:
  - astro@2.5.3

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`a9e1cd7e5`]([ref]) Thanks a contributor! - Fix inconsistent Markdoc heading IDs for documents with the same headings.

- Updated dependencies [[`72f686a68`]([ref]), [`319a0a7a0`]([ref]), [`852d59a8d`]([ref]), [`530fb9ebe`]([ref]), [`3257dd289`]([ref])]:
  - astro@2.5.1

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`c6d7ebefd`]([ref]) Thanks a contributor! - Content collections now support data formats including JSON and YAML. You can also create relationships, or references, between collections to pull information from one collection entry into another. Learn more on our [updated Content Collections docs](https://docs.astro.build/en/guides/content-collections/).

- [[ref]]([ref]) [`fb84622af`]([ref]) Thanks a contributor! - Generate heading `id`s and populate the `headings` property for all Markdoc files

### Patch Changes

- [[ref]]([ref]) [`6b4fcde37`]([ref]) Thanks a contributor! - Fix: add `headings` to Markdoc `render()` return type.

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref])]:
  - astro@2.5.0

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`3a9f72c7f`]([ref]) Thanks a contributor! - Improve Markdoc validation errors with full message and file preview.

- Updated dependencies [[`48395c815`]([ref]), [`630f8c8ef`]([ref])]:
  - astro@2.4.4

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`49514e4ce`]([ref]) Thanks a contributor! - Upgrade shiki to v0.14.1. This updates the shiki theme colors and adds the theme name to the `pre` tag, e.g. `<pre class="astro-code github-dark">`.

- Updated dependencies [[`818252acd`]([ref]), [`80e3d4d3d`]([ref]), [`3326492b9`]([ref]), [`cac4a321e`]([ref]), [`831b67cdb`]([ref]), [`49514e4ce`]([ref]), [`0883fd487`]([ref])]:
  - astro@2.4.0

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`73fcc7627`]([ref]) Thanks a contributor! - Fix: when using `render: null` in your config, content is now rendered without a wrapper element.

- Updated dependencies [[`489dd8d69`]([ref]), [`a1a4f45b5`]([ref]), [`a1108e037`]([ref]), [`8b88e4cf1`]([ref]), [`d54cbe413`]([ref]), [`4c347ab51`]([ref]), [`ff0430786`]([ref]), [`2f2e572e9`]([ref]), [`7116c021a`]([ref])]:
  - astro@2.2.0

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`7c439868a`]([ref]) Thanks a contributor! - Simplify Markdoc configuration with a new `markdoc.config.mjs` file. This lets you import Astro components directly to render as Markdoc tags and nodes, without the need for the previous `components` property. This new configuration also unlocks passing variables to your Markdoc from the `Content` component ([see the new docs](https://docs.astro.build/en/guides/integrations-guide/markdoc/#pass-markdoc-variables)).

  ## Migration

  Move any existing Markdoc config from your `astro.config` to a new `markdoc.config.mjs` file at the root of your project. This should be applied as a default export, with the optional `defineMarkdocConfig()` helper for autocomplete in your editor.

  This example configures an `aside` Markdoc tag. Note that components should be imported and applied to the `render` attribute _directly,_ instead of passing the name as a string:

  ```js
  // markdoc.config.mjs
  import { defineMarkdocConfig } from '@astrojs/markdoc/config';
  import Aside from './src/components/Aside.astro';

  export default defineMarkdocConfig({
    tags: {
      aside: {
        render: Aside,
      },
    },
  });
  ```

  You should also remove the `components` prop from your `Content` components. Since components are imported into your config directly, this is no longer needed.

  ```diff
  ---
  - import Aside from '../components/Aside.astro';
  import { getEntryBySlug } from 'astro:content';

  const entry = await getEntryBySlug('docs', 'why-markdoc');
  const { Content } = await entry.render();
  ---

  <Content
  - components={{ Aside }}
  />
  ```

### Patch Changes

- Updated dependencies [[`1f783e320`]([ref]), [`2e92e9aa9`]([ref]), [`adecda7d6`]([ref]), [`386336441`]([ref]), [`7c439868a`]([ref]), [`25cd3e574`]([ref]), [`4bf87c64f`]([ref]), [`fc0ed9c53`]([ref])]:
  - astro@2.1.8

## 0.0.5

### Patch Changes

- [[ref]]([ref]) [`cfcf2e2ff`]([ref]) Thanks a contributor! - Support automatic image optimization for Markdoc images when using `experimental.assets`. You can [follow our Assets guide](https://docs.astro.build/en/guides/assets/#enabling-assets-in-your-project) to enable this feature in your project. Then, start using relative or aliased image sources in your Markdoc files for automatic optimization:

  ```md
  <!--Relative paths-->

  ![The Milky Way Galaxy](../assets/galaxy.jpg)

  <!--Or configured aliases-->

  ![Houston smiling and looking cute](~/assets/houston-smiling.jpg)
  ```

- Updated dependencies [[`b7194103e`]([ref]), [`cfcf2e2ff`]([ref]), [`45da39a86`]([ref]), [`7daef9a29`]([ref])]:
  - astro@2.1.7

## 0.0.4

### Patch Changes

- [[ref]]([ref]) [`f42f47dc6`]([ref]) Thanks a contributor! - Allow access to content collection entry information (including parsed frontmatter and the entry slug) from your Markdoc using the `$entry` variable:

  ```mdx
  ---
  title: Hello Markdoc!
  ---

  # {% $entry.data.title %}
  ```

- [[ref]]([ref]) [`86273b588`]([ref]) Thanks a contributor! - Fix: Update Markdoc renderer internals to remove unneeded dependencies

- [[ref]]([ref]) [`b37b86540`]([ref]) Thanks a contributor! - Fix README instructions for installing Markdoc manually.

## 0.0.3

### Patch Changes

- [[ref]]([ref]) [`392ba3e4d`]([ref]) Thanks a contributor! - Fix integration return type

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

## 0.0.1

### Patch Changes

- [[ref]]([ref]) [`fec583909`]([ref]) Thanks a contributor! - Introduce the (experimental) `@astrojs/markdoc` integration. This unlocks Markdoc inside your Content Collections, bringing support for Astro and UI components in your content. This also improves Astro core internals to make Content Collections extensible to more file types in the future.

  You can install this integration using the `astro add` command:

  ```
  astro add markdoc
  ```

  [Read the `@astrojs/markdoc` documentation](https://docs.astro.build/en/guides/integrations-guide/markdoc/) for usage instructions, and browse the [new `with-markdoc` starter](https://astro.new/with-markdoc) to try for yourself.
