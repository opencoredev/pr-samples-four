# @astrojs/mdx

## 8.0.2

### Patch Changes

- [[ref]]([ref]) [`f4444eb`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes an incompatibility where `@astrojs/mdx` v8 could be installed with `astro` versions that bundle an older `@astrojs/markdown-satteri` lacking MDX support. Also improves the error message when the processor is too old to suggest updating `astro` itself.
- Updated dependencies [[`3fd16ee`]([ref]), [`8358d59`]([ref])]:
  - @astrojs/markdown-satteri@0.4.2

## 8.0.1

### Patch Changes

- Updated dependencies [[`a548223`]([ref])]:
  - @astrojs/markdown-satteri@0.4.1

## 8.0.0

### Major Changes

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Moves MDX file processing to the Markdown processors.

  '@astrojs/mdx' is still required to add MDX support to your project. However, it now delegates the MDX files processing to Markdown processors.

  #### What should I do?

  If you haven't explicitly installed a Markdown processor, you don't need to do anything.

  Otherwise, ensure that your configured Markdown processor uses the following version:
  - `@astrojs/markdown-satteri` 0.4.0 or later if you use `satteri()`
  - `@astrojs/markdown-remark` 7.3.0 or later if you use `unified()`

### Patch Changes

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Fixes `.mdx` files still using `markdown.processor` when `extendMarkdownConfig` is `false`. They now use a clean default processor instead; pass `mdx({ processor })` to choose one explicitly.

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Adds a warning when the deprecated `remarkPlugins`, `rehypePlugins`, `recmaPlugins` and `remarkRehype` options are ignored because your Markdown processor does not run them. They still apply when your processor is `unified()`, and were previously dropped silently otherwise.

- Updated dependencies [[`f8e9458`]([ref]), [`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0
  - @astrojs/markdown-satteri@0.4.0

## 7.0.8

### Patch Changes

- [[ref]]([ref]) [`660991c`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes build errors showing wrong file location, missing line:col, and misleading hints when a plugin error (e.g. from MDX) is wrapped by Vite's build error

- [[ref]]([ref]) [`0762a83`]([ref]) Thanks a contributor! - Fixes Sätteri processor option types to accept all plugin entries supported by Sätteri v0.10.3.

## 7.0.7

### Patch Changes

- [[ref]]([ref]) [`bc171af`]([ref]) Thanks a contributor! - Updates Sätteri processor to v0.10.3. See [its changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md#0103--2026-08-19) for details on bugs fixed and features added.

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4
  - @astrojs/markdown-remark@7.2.4

## 7.0.6

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3
  - @astrojs/markdown-remark@7.2.3

## 7.0.5

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2
  - @astrojs/markdown-remark@7.2.2

## 7.0.4

### Patch Changes

- [[ref]]([ref]) [`41a00dd`]([ref]) Thanks a contributor! - Fixes a bug where the integration was emitting React-cased attribute names.

## 7.0.3

### Patch Changes

- [[ref]]([ref]) [`64b0d66`]([ref]) Thanks a contributor! - Fixes custom `pre` components not applying to syntax-highlighted code blocks when using the Sätteri Markdown processor with MDX.

## 7.0.2

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1
  - @astrojs/markdown-remark@7.2.1

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Minor Changes

- [[ref]]([ref]) [`4585fe5`]([ref]) Thanks a contributor! - Replaces the import entrypoint of `getContainerRenderer()`

  A new `container-renderer` entrypoint exporting `getContainerRenderer()` has been added to the following integrations: React, Preact, Svelte, SolidJS, Vue, and MDX. This prevents bundlers from trying to bundle unrelated exports from the package root when only the Container API is used.

  If you are using the Container API, update your import statements to use the new entrypoint. The following example updates the `getContainerRenderer()` import for React:

  ```diff
  - import { getContainerRenderer } from '@astrojs/react';
  + import { getContainerRenderer } from '@astrojs/react/container-renderer';
  ```

  Importing `getContainerRenderer()` from the package root still works, but is now deprecated and logs a warning.

- [[ref]]([ref]) [`ff7b718`]([ref]) Thanks a contributor! - Adds support for [modifying frontmatter programmatically](https://docs.astro.build/en/guides/markdown-content/#modifying-frontmatter-programmatically) with the default Markdown processor.

  A Sätteri plugin can now read and mutate `ctx.data.astro.frontmatter`, and Astro uses the result as the page's frontmatter, in both Markdown and MDX.

### Patch Changes

- [[ref]]([ref]) [`7e7ab87`]([ref]) Thanks a contributor! - Updates `satteri` to `0.9.0`. See the [Sätteri changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md) for details.

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 7.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`7e7ab87`]([ref]) Thanks a contributor! - Updates `satteri` to `0.9.0`. See the [Sätteri changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md) for details.

## 7.0.0-beta.3

### Minor Changes

- [[ref]]([ref]) [`4585fe5`]([ref]) Thanks a contributor! - Replaces the import entrypoint of `getContainerRenderer()`

  A new `container-renderer` entrypoint exporting `getContainerRenderer()` has been added to the following integrations: React, Preact, Svelte, SolidJS, Vue, and MDX. This prevents bundlers from trying to bundle unrelated exports from the package root when only the Container API is used.

  If you are using the Container API, update your import statements to use the new entrypoint. The following example updates the `getContainerRenderer()` import for React:

  ```diff
  - import { getContainerRenderer } from '@astrojs/react';
  + import { getContainerRenderer } from '@astrojs/react/container-renderer';
  ```

  Importing `getContainerRenderer()` from the package root still works, but is now deprecated and logs a warning.

## 7.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 6.0.0-alpha.1

### Patch Changes

- [[ref]]([ref]) [`4a31f90`]([ref]) Thanks a contributor! - Adds support for Prism syntax highlighting to the Sätteri Markdown and MDX processors. Setting `markdown.syntaxHighlight` to `'prism'` now highlights your code blocks with Prism.

  ```js
  // astro.config.mjs
  import { satteri } from '@astrojs/markdown-satteri';

  export default defineConfig({
    markdown: {
      processor: satteri(),
      syntaxHighlight: 'prism',
    },
  });
  ```

- Updated dependencies [[`4a31f90`]([ref])]:
  - @astrojs/markdown-satteri@0.3.0-alpha.0

## 6.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 6.0.3

### Patch Changes

- [[ref]]([ref]) [`4a31f90`]([ref]) Thanks a contributor! - Adds support for Prism syntax highlighting to the Sätteri Markdown and MDX processors. Setting `markdown.syntaxHighlight` to `'prism'` now highlights your code blocks with Prism.

  ```js
  // astro.config.mjs
  import { satteri } from '@astrojs/markdown-satteri';

  export default defineConfig({
    markdown: {
      processor: satteri(),
      syntaxHighlight: 'prism',
    },
  });
  ```

## 6.0.2

### Patch Changes

- [[ref]]([ref]) [`9a93d68`]([ref]) Thanks a contributor! - Updates Sätteri processor to v0.8.0. See [its changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md#080--2026-06-03) for details on bugs fixed and features added.

- Updated dependencies [[`9a93d68`]([ref])]:
  - @astrojs/markdown-satteri@0.2.2

## 6.0.1

### Patch Changes

- Updated dependencies [[`eeb064c`]([ref])]:
  - @astrojs/markdown-satteri@0.2.1

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`f732f3c`]([ref]) Thanks a contributor! - Adds a new `markdown.processor` configuration option, allowing you to choose an alternative Markdown processor.

  Websites with many Markdown/MDX files tend to be slow to build because the unified ecosystem (e.g., remark, rehype) is slow to process. This feature introduces the ability to replace this part of the build pipeline with another processor.

  The default processor is `unified()`. This means that existing configurations remain unchanged and your remark/rehype plugins continue to work.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import { unified } from '@astrojs/markdown-remark';
  import remarkToc from 'remark-toc';

  export default defineConfig({
    markdown: {
      processor: unified({
        remarkPlugins: [remarkToc],
      }),
    },
  });
  ```

  In addition to this new configuration option, Astro provides a new alternative processor based on Rust: [Sätteri](https://satteri.bruits.org/). You can choose to use it now by installing `@astrojs/markdown-satteri`, importing the `satteri()` processor, and adapting your existing configuration:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import { satteri } from '@astrojs/markdown-satteri';

  export default defineConfig({
    markdown: {
      processor: satteri({
        features: { directive: true },
      }),
    },
  });
  ```

  This processor does not support the remark and rehype plugins. This means you may need to convert them to [MDAST or HAST plugins](https://satteri.bruits.org/docs/plugins/) to retain your current functionality.

  The existing top-level `markdown.remarkPlugins`, `markdown.rehypePlugins`, `markdown.remarkRehype`, `markdown.gfm`, and `markdown.smartypants` options still work, but are now deprecated and will be removed in a future major update. The matching `remarkPlugins`, `rehypePlugins`, and `remarkRehype` options on the MDX integration are also deprecated for the same reason. To anticipate their removal, move them onto `unified({...})` (or your preferred plugin processor) :

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import remarkToc from 'remark-toc';
  import rehypeSlug from 'rehype-slug';
  + import { unified } from '@astrojs/markdown-remark';

  export default defineConfig({
    markdown: {
  +    processor: unified({
  +      remarkPlugins: [remarkToc],
  +      rehypePlugins: [rehypeSlug],
  +      remarkRehype: true,
  +      gfm: true,
  +      smartypants: true,
  +    }),
  -    remarkPlugins: [remarkToc],
  -    rehypePlugins: [rehypeSlug],
  -    remarkRehype: true,
  -    gfm: true,
  -    smartypants: true,
    },
  });
  ```

  For more information on enabling and using this feature in your project, see our [Markdown guide](https://docs.astro.build/en/guides/markdown-content/). To give feedback on this new Rust processor, see the [Native Markdown / MDX parsing and processing RFC]([ref]).

### Minor Changes

- [[ref]]([ref]) [`f732f3c`]([ref]) Thanks a contributor! - Adds support for using [`@astrojs/markdown-satteri`](https://www.npmjs.com/package/@astrojs/markdown-satteri) to parse `.mdx` files.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import mdx from '@astrojs/mdx';
  import { satteri } from '@astrojs/markdown-satteri';

  export default defineConfig({
    markdown: {
      processor: satteri({
        features: { directive: true },
      }),
    },
    integrations: [mdx()],
  });
  ```

  Note that the [`recmaPlugins` option](https://docs.astro.build/en/guides/integrations-guide/mdx/#recmaplugins) is not supported when using Sätteri as your MDX processor. If you would like to use Sätteri for Markdown files, but still use Unified for MDX, you can pass a different Markdown processor to the MDX integration:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import mdx from '@astrojs/mdx';
  import { satteri } from '@astrojs/markdown-satteri';
  import { unified } from '@astrojs/markdown-remark';
  import myPlugin from './my-recma-plugin.js';

  export default defineConfig({
    markdown: {
      processor: satteri({
        features: { directive: true },
      }),
    },
    integrations: [
      mdx({
        recmaPlugins: [myPlugin],
        processor: unified(),
      }),
    ],
  });
  ```

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref]), [`f732f3c`]([ref]), [`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0
  - @astrojs/markdown-remark@7.2.0
  - @astrojs/markdown-satteri@0.2.0

## 5.0.6

### Patch Changes

- [[ref]]([ref]) [`49e10e3`]([ref]) Thanks a contributor! - Fixes an issue where the `smartypants` option was ignored.

## 5.0.5

### Patch Changes

- Updated dependencies [[`9256345`]([ref])]:
  - @astrojs/markdown-remark@7.1.2

## 5.0.4

### Patch Changes

- Updated dependencies [[`f3485c3`]([ref])]:
  - @astrojs/markdown-remark@7.1.1

## 5.0.3

### Patch Changes

- Updated dependencies [[`10a1a5a`]([ref])]:
  - @astrojs/markdown-remark@7.1.0

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

- Updated dependencies []:
  - @astrojs/markdown-remark@7.0.1

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`36fc0e0`]([ref]) Thanks a contributor! - Fixes edge cases where an `export const components = {...}` declaration would fail to be detected with the `optimize` option enabled

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- Updated dependencies [[`bbb5811`]([ref]), [`cb99214`]([ref]), [`80f0225`]([ref]), [`727b0a2`]([ref]), [`1fa4177`]([ref]), [`7c55f80`]([ref]), [`6f19ecc`]([ref]), [`f94d3c5`]([ref])]:
  - @astrojs/markdown-remark@7.0.0

## 5.0.0-beta.12

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@7.0.0-beta.11

## 5.0.0-beta.11

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@7.0.0-beta.10

## 5.0.0-beta.10

### Patch Changes

- Updated dependencies [[`6f19ecc`]([ref]), [`f94d3c5`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.9

## 5.0.0-beta.9

### Patch Changes

- Updated dependencies [[`1fa4177`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.8

## 5.0.0-beta.8

### Major Changes

- [[ref]]([ref]) [`84d6efd`]([ref]) Thanks a contributor! - Changes how styles applied to code blocks are emitted to support CSP - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-how-shiki-code-block-styles-are-emitted))

### Patch Changes

- Updated dependencies [[`84d6efd`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.7

## 5.0.0-beta.7

### Patch Changes

- [[ref]]([ref]) [`36fc0e0`]([ref]) Thanks a contributor! - Fixes edge cases where an `export const components = {...}` declaration would fail to be detected with the `optimize` option enabled

## 5.0.0-beta.6

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@7.0.0-beta.6

## 5.0.0-beta.5

### Patch Changes

- Updated dependencies [[`80f0225`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.5

## 5.0.0-beta.4

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@7.0.0-beta.4

## 5.0.0-beta.3

### Patch Changes

- Updated dependencies [[`7c55f80`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.3

## 5.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- Updated dependencies [[`cb99214`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.2

## 5.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- Updated dependencies [[`bbb5811`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.1

## 5.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0
  - @astrojs/markdown-remark@7.0.0-alpha.0

## 4.3.13

### Patch Changes

- Updated dependencies [[`d8305f8`]([ref])]:
  - @astrojs/markdown-remark@6.3.10

## 4.3.12

### Patch Changes

- [[ref]]([ref]) [`e1dd377`]([ref]) Thanks a contributor! - Removes `picocolors` as dependency in favor of the fork `piccolore`.

## 4.3.11

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.9

## 4.3.10

### Patch Changes

- [[ref]]([ref]) [`3d55c5d`]([ref]) Thanks a contributor! - Adds support for client hydration in `getContainerRenderer()`

  The `getContainerRenderer()` function is exported by Astro framework integrations to simplify the process of rendering framework components when using the experimental Container API inside a Vite or Vitest environment. This update adds the client hydration entrypoint to the returned object, enabling client-side interactivity for components rendered using this function. Previously this required users to manually call `container.addClientRenderer()` with the appropriate client renderer entrypoint.

  See [the `container-with-vitest` demo](https://code.example.com/withastro/astro/blob/main/examples/container-with-vitest/test/ReactWrapper.test.ts) for a usage example, and [the Container API documentation](https://docs.astro.build/en/reference/container-reference/#renderers-option) for more information on using framework components with the experimental Container API.

## 4.3.9

### Patch Changes

- [[ref]]([ref]) [`e3175d9`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 4.3.8

### Patch Changes

- [[ref]]([ref]) [`3e887ec`]([ref]) Thanks a contributor! - Adds TypeScript support for the `components` prop on MDX `Content` component when using `await render()`. Developers now get proper IntelliSense and type checking when passing custom components to override default MDX element rendering.

- [[ref]]([ref]) [`7b45c65`]([ref]) Thanks a contributor! - Reduces terminal text styling dependency size by switching from `kleur` to `picocolors`

## 4.3.7

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.8

## 4.3.6

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.7

## 4.3.5

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 4.3.4

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.6

## 4.3.3

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.5

## 4.3.2

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.4

## 4.3.1

### Patch Changes

- Updated dependencies [[`6bd5f75`]([ref])]:
  - @astrojs/markdown-remark@6.3.3

## 4.3.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.3.2

## 4.2.6

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 4.2.5

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 4.2.4

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

## 4.2.3

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 4.2.2

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

## 4.2.1

### Patch Changes

- [[ref]]([ref]) [`91c9503`]([ref]) Thanks a contributor! - Upgrade to shiki v3

- Updated dependencies [[`91c9503`]([ref])]:
  - @astrojs/markdown-remark@6.3.1

## 4.2.0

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

## 4.1.1

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.2.1

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`1e11f5e`]([ref]) Thanks a contributor! - Adds the ability to process and optimize remote images in Markdown syntax in MDX files.

  Previously, Astro only allowed local images to be optimized when included using `![]()` syntax. Astro's image service could only display remote images without any processing.

  Now, Astro's image service can also optimize remote images written in standard Markdown syntax. This allows you to enjoy the benefits of Astro's image processing when your images are stored externally, for example in a CMS or digital asset manager.

  No additional configuration is required to use this feature! Any existing remote images written in Markdown will now automatically be optimized. To opt-out of this processing, write your images in Markdown using the JSX `<img/>` tag instead. Note that images located in your `public/` folder are still never processed.

### Patch Changes

- Updated dependencies [[`1e11f5e`]([ref])]:
  - @astrojs/markdown-remark@6.2.0

## 4.0.8

### Patch Changes

- Updated dependencies [[`db252e0`]([ref])]:
  - @astrojs/markdown-remark@6.1.0

## 4.0.7

### Patch Changes

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

## 4.0.6

### Patch Changes

- Updated dependencies [[`3d89e62`]([ref])]:
  - @astrojs/markdown-remark@6.0.2

## 4.0.5

### Patch Changes

- [[ref]]([ref]) [`3a267f3`]([ref]) Thanks a contributor! - Reverts [ref] which caused a regression for rendering inline MDX components and MDX files from content collections

## 4.0.4

### Patch Changes

- [[ref]]([ref]) [`aeb7e1a`]([ref]) Thanks a contributor! - Fixes a bug that caused Image component to be imported on MDX pages that did not include images

- [[ref]]([ref]) [`9a3b48c`]([ref]) Thanks a contributor! - Makes internal `check()` function a no-op to allow faster component renders and prevent React 19 component warnings

## 4.0.3

### Patch Changes

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 4.0.2

### Patch Changes

- Updated dependencies [[`f13417b`]([ref]), [`87231b1`]([ref]), [`a71e9b9`]([ref])]:
  - @astrojs/markdown-remark@6.0.1

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`4f2fd0a`]([ref]) Thanks a contributor! - Fixes compatibility with Astro 5

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`90ae100`]([ref]) Thanks a contributor! - Handles the breaking change in Astro where content pages (including `.mdx` pages located within `src/pages/`) no longer respond with `charset=utf-8` in the `Content-Type` header.

  For MDX pages without layouts, `@astrojs/mdx` will automatically add the `<meta charset="utf-8">` tag to the page by default. This reduces the boilerplate needed to write with non-ASCII characters. If your MDX pages have a layout, the layout component should include the `<meta charset="utf-8">` tag.

  If you require `charset=utf-8` to render your page correctly, make sure that your layout components have the `<meta charset="utf-8">` tag added.

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

- [[ref]]([ref]) [`6617491`]([ref]) Thanks a contributor! - Updates adapter server entrypoint to use `@astrojs/mdx/server.js`

  This is an internal change. Handling JSX in your `.mdx` files has been moved from Astro internals and is now the responsibility of this integration. You should not notice a change in your project, and no update to your code is required.

### Patch Changes

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Updates `@astrojs/markdown-remark` and handle its breaking changes

- [[ref]]([ref]) [`1b61fdf`]([ref]) Thanks a contributor! - Fixes a case where the MDX renderer couldn't be loaded when used as a direct dependency of an Astro integration.

- Updated dependencies [[`3ab3b4e`]([ref]), [`5608338`]([ref]), [`560ef15`]([ref]), [`83a2a64`]([ref]), [`3ab3b4e`]([ref]), [`a19530e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0

## 4.0.0-beta.5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- Updated dependencies []:
  - @astrojs/markdown-remark@6.0.0-beta.3

## 4.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`1b61fdf`]([ref]) Thanks a contributor! - Fixes a case where the MDX renderer couldn't be loaded when used as a direct dependency of an Astro integration.

## 4.0.0-beta.3

### Major Changes

- [[ref]]([ref]) [`90ae100`]([ref]) Thanks a contributor! - Handles the breaking change in Astro where content pages (including `.mdx` pages located within `src/pages/`) no longer respond with `charset=utf-8` in the `Content-Type` header.

  For MDX pages without layouts, `@astrojs/mdx` will automatically add the `<meta charset="utf-8">` tag to the page by default. This reduces the boilerplate needed to write with non-ASCII characters. If your MDX pages have a layout, the layout component should include the `<meta charset="utf-8">` tag.

  If you require `charset=utf-8` to render your page correctly, make sure that your layout components have the `<meta charset="utf-8">` tag added.

## 4.0.0-alpha.2

### Patch Changes

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Updates `@astrojs/markdown-remark` and handle its breaking changes

- Updated dependencies [[`3ab3b4e`]([ref]), [`560ef15`]([ref]), [`3ab3b4e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-alpha.1

## 4.0.0-alpha.1

### Minor Changes

- [[ref]]([ref]) [`6617491`]([ref]) Thanks a contributor! - Updates adapter server entrypoint to use `@astrojs/mdx/server.js`

  This is an internal change. Handling JSX in your `.mdx` files has been moved from Astro internals and is now the responsibility of this integration. You should not notice a change in your project, and no update to your code is required.

## 4.0.0-alpha.0

- Updated dependencies [[`b6fbdaa`]([ref]), [`89bab1e`]([ref]), [`d74617c`]([ref]), [`83a2a64`]([ref]), [`e90f559`]([ref]), [`2df49a6`]([ref]), [`8a53517`]([ref])]:
  - astro@5.0.0-alpha.0
  - @astrojs/markdown-remark@6.0.0-alpha.0

## 3.1.9

### Patch Changes

- [[ref]]([ref]) [`1d4f6a4`]([ref]) Thanks a contributor! - Add `components` property to MDXInstance type definition (RenderResult and module import)

## 3.1.8

### Patch Changes

- Updated dependencies [[`710a1a1`]([ref])]:
  - @astrojs/markdown-remark@5.3.0

## 3.1.7

### Patch Changes

- [[ref]]([ref]) [`40e7a1b`]([ref]) Thanks a contributor! - Initializes the MDX processor only when there's `.mdx` files

## 3.1.6

### Patch Changes

- [[ref]]([ref]) [`c9ae7b1`]([ref]) Thanks a contributor! - Handles nested root hast node when optimizing MDX

## 3.1.5

### Patch Changes

- [[ref]]([ref]) [`88ef1d0`]([ref]) Thanks a contributor! - Fixes CSS in the layout component to be ordered first before any other components in the MDX file

## 3.1.4

### Patch Changes

- [[ref]]([ref]) [`423614e`]([ref]) Thanks a contributor! - Fixes stack trace location when failed to parse an MDX file with frontmatter

## 3.1.3

### Patch Changes

- Updated dependencies [[`49b5145`]([ref])]:
  - @astrojs/markdown-remark@5.2.0

## 3.1.2

### Patch Changes

- Updated dependencies [[`b6afe6a`]([ref])]:
  - @astrojs/markdown-remark@5.1.1

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`7d59750`]([ref]) Thanks a contributor! - Refactor to use Astro's integration logger for logging

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`803dd80`]([ref]) Thanks a contributor! - The integration now exposes a function called `getContainerRenderer`, that can be used inside the Container APIs to load the relative renderer.

  ```js
  import { experimental_AstroContainer as AstroContainer } from 'astro/container';
  import ReactWrapper from '../src/components/ReactWrapper.astro';
  import { loadRenderers } from 'astro:container';
  import { getContainerRenderer } from '@astrojs/react';

  test('ReactWrapper with react renderer', async () => {
    const renderers = await loadRenderers([getContainerRenderer()]);
    const container = await AstroContainer.create({
      renderers,
    });
    const result = await container.renderToString(ReactWrapper);

    expect(result).toContain('Counter');
    expect(result).toContain('Count: <!-- -->5');
  });
  ```

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`3cc3e2c`]([ref]) Thanks a contributor! - Omitting compiler-internal symbol from user components to fix breaking error messages

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Refactors the MDX transformation to rely only on the unified pipeline. Babel and esbuild transformations are removed, which should result in faster build times. The refactor requires using Astro v4.8.0 but no other changes are necessary.

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Allows integrations after the MDX integration to update `markdown.remarkPlugins` and `markdown.rehypePlugins`, and have the plugins work in MDX too.

  If your integration relies on Astro's previous behavior that prevents integrations from adding remark/rehype plugins for MDX, you will now need to configure `@astrojs/mdx` with `extendMarkdownConfig: false` and explicitly specify any `remarkPlugins` and `rehypePlugins` options instead.

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Renames the `optimize.customComponentNames` option to `optimize.ignoreElementNames` to better reflect its use case. Its behaviour is not changed and should continue to work as before.

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Replaces the internal `remark-images-to-component` plugin with `rehype-images-to-component` to let users use additional rehype plugins for images

### Patch Changes

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Simplifies plain MDX components as hast element nodes to further improve HTML string inlining for the `optimize` option

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Allows Vite plugins to transform `.mdx` files before the MDX plugin transforms it

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Updates the `optimize` option to group static sibling nodes as a `<Fragment />`. This reduces the number of AST nodes and simplifies runtime rendering of MDX pages.

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Tags the MDX component export for quicker component checks while rendering

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Fixes `export const components` keys detection for the `optimize` option

- [[ref]]([ref]) [`ddd8e49`]([ref]) Thanks a contributor! - Improves `optimize` handling for MDX components with attributes and inline MDX components

## 2.3.1

### Patch Changes

- [[ref]]([ref]) [`3e7a12c8532411e580fcfdb8445cad8fc8499291`]([ref]) Thanks a contributor! - Fixes an issue where images in MDX required a relative specifier (e.g. `./`)

  Now, you can use the standard `![](img.png)` syntax in MDX files for images colocated in the same folder: no relative specifier required!

  There is no need to update your project; your existing images will still continue to work. However, you may wish to remove any relative specifiers from these MDX images as they are no longer necessary:

  ```diff
  - ![A cute dog](./dog.jpg)
  + ![A cute dog](dog.jpg)
  <!-- This dog lives in the same folder as my article! -->
  ```

- [[ref]]([ref]) [`88ee63a3ba4488c60348cb821034e6d4a057efd0`]([ref]) Thanks a contributor! - Removes internal MDX processor on `buildEnd` to free up memory

## 2.3.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

### Patch Changes

- Updated dependencies [[`ccafa8d230f65c9302421a0ce0a0adc5824bfd55`]([ref])]:
  - @astrojs/markdown-remark@5.1.0

## 2.2.4

### Patch Changes

- [[ref]]([ref]) [`db7f9c87035a0de780536d95cdd9facff00c3c08`]([ref]) Thanks a contributor! - Removes unnecessary internal `recmaInjectImportMetaEnv` plugin

## 2.2.3

### Patch Changes

- Updated dependencies [[`2cf116f80cb5e421ab5cc5eb4a654e7b78c1b8de`]([ref]), [`374efcdff9625ca43309d89e3b9cfc9174351512`]([ref])]:
  - @astrojs/markdown-remark@5.0.0

## 2.2.2

### Patch Changes

- Updated dependencies [[`c585528f446ccca3d4c643f4af5d550b93c18902`]([ref])]:
  - @astrojs/markdown-remark@4.3.2

## 2.2.1

### Patch Changes

- Updated dependencies [[`19e42c368184013fc30d1e46753b9e9383bb2bdf`]([ref])]:
  - @astrojs/markdown-remark@4.3.1

## 2.2.0

### Minor Changes

- [[ref]]([ref]) [`a31bbd7ff8f3ec62ee507f72d1d25140b82ffc18`]([ref]) Thanks a contributor! - Changes Astro's internal syntax highlighting to use rehype plugins instead of remark plugins. This provides better interoperability with other [rehype plugins](https://github.com/rehypejs/rehype/blob/main/doc/plugins.md#list-of-plugins) that deal with code blocks, in particular with third party syntax highlighting plugins and [`rehype-mermaid`](https://github.com/remcohaszing/rehype-mermaid).

  This may be a breaking change if you are currently using:
  - a remark plugin that relies on nodes of type `html`
  - a rehype plugin that depends on nodes of type `raw`.

  Please review your rendered code samples carefully, and if necessary, consider using a rehype plugin that deals with the generated `element` nodes instead. You can transform the AST of raw HTML strings, or alternatively use [`hast-util-to-html`](https://github.com/syntax-tree/hast-util-to-html) to get a string from a `raw` node.

### Patch Changes

- Updated dependencies [[`c081adf998d30419fed97d8fccc11340cdc512e0`]([ref]), [`5a9528741fa98d017b269c7e4f013058028bdc5d`]([ref]), [`a31bbd7ff8f3ec62ee507f72d1d25140b82ffc18`]([ref])]:
  - @astrojs/markdown-remark@4.3.0

## 2.1.1

### Patch Changes

- Updated dependencies [[`44c957f893c6bf5f5b7c78301de7b21c5975584d`]([ref])]:
  - @astrojs/markdown-remark@4.2.1

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`df37366556d46f7abdf82b09e33b08bd94e631b3`]([ref]) Thanks a contributor! - Allows remark plugins to pass options specifying how images in .mdx files will be optimized

## 2.0.6

### Patch Changes

- Updated dependencies [[`53c69dcc82cdf4000aff13a6c11fffe19096cf45`]([ref]), [`2f81cffa9da9db0e2802d303f94feaee8d2f54ec`]([ref]), [`a505190933365268d48139a5f197a3cfb5570870`]([ref])]:
  - @astrojs/markdown-remark@4.2.0

## 2.0.5

### Patch Changes

- [[ref]]([ref]) [`1539e04a8e5865027b3a8718c6f142885e7c8d88`]([ref]) Thanks a contributor! - Removes redundant HMR handling code

- Updated dependencies [[`165cfc154be477337037185c32b308616d1ed6fa`]([ref]), [`e9a72d9a91a3741566866bcaab11172cb0dc7d31`]([ref])]:
  - @astrojs/markdown-remark@4.1.0

## 2.0.4

### Patch Changes

- [[ref]]([ref]) [`e72efd6a9a1e2a70488fd225529617ffd8418534`]([ref]) Thanks a contributor! - Removes environment variables workaround that broke project builds with sourcemaps

## 2.0.3

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`e83b5095f`]([ref]) Thanks a contributor! - Upgrades vite to latest

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`1b4e91898`]([ref]) Thanks a contributor! - Updates NPM package to refer to the stable Astro version instead of a beta.

- Updated dependencies [[`270c6cc27`]([ref])]:
  - @astrojs/markdown-remark@4.0.1

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`abf601233`]([ref]) Thanks a contributor! - Updates the unified, remark, and rehype dependencies to latest. Make sure to update your custom remark and rehype plugins as well to be compatible with the latest versions.

  **Potentially breaking change:** The default value of `markdown.remarkRehype.footnoteBackLabel` is changed from `"Back to content"` to `"Back to reference 1"`. See the `mdast-util-to-hast` [commit]([ref]) for more information.

### Patch Changes

- Updated dependencies [[`abf601233`]([ref]), [`addb57c8e`]([ref]), [`c7953645e`]([ref])]:
  - @astrojs/markdown-remark@4.0.0

## 2.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`abf601233`]([ref]) Thanks a contributor! - Updates the unified, remark, and rehype dependencies to latest. Make sure to update your custom remark and rehype plugins as well to be compatible with the latest versions.

  **Potentially breaking change:** The default value of `markdown.remarkRehype.footnoteBackLabel` is changed from `"Back to content"` to `"Back to reference 1"`. See the `mdast-util-to-hast` [commit]([ref]) for more information.

### Patch Changes

- Updated dependencies [[`abf601233`]([ref]), [`6201bbe96`]([ref]), [`cdabf6ef0`]([ref]), [`addb57c8e`]([ref]), [`1c48ed286`]([ref]), [`37697a2c5`]([ref]), [`bd0c2e9ae`]([ref]), [`c7953645e`]([ref]), [`0fe3a7ed5`]([ref]), [`710be505c`]([ref]), [`153a5abb9`]([ref])]:
  - @astrojs/markdown-remark@4.0.0-beta.0
  - astro@4.0.0-beta.0

## 1.1.5

### Patch Changes

- Updated dependencies [[`4537ecf0d`]([ref])]:
  - @astrojs/markdown-remark@3.5.0

## 1.1.4

### Patch Changes

- Updated dependencies [[`c5010aad3`]([ref])]:
  - @astrojs/markdown-remark@3.4.0

## 1.1.3

### Patch Changes

- [[ref]]([ref]) [`5a3d46da1`]([ref]) Thanks a contributor! - Update the README to suggest that users install the [official MDX extension](https://marketplace.visualstudio.com/items?itemName=unifiedjs.vscode-mdx) for [VS Code](https://code.visualstudio.com/).

- Updated dependencies [[`26b77b8fe`]([ref])]:
  - astro@3.3.4

## 1.1.2

### Patch Changes

- Updated dependencies [[`2993055be`]([ref]), [`c4270e476`]([ref]), [`bd5aa1cd3`]([ref]), [`f369fa250`]([ref]), [`391729686`]([ref]), [`f999365b8`]([ref]), [`b2ae9ee0c`]([ref]), [`0abff97fe`]([ref]), [`3bef32f81`]([ref])]:
  - astro@3.3.0
  - @astrojs/markdown-remark@3.3.0

## 1.1.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`21f482657`]([ref]), [`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - @astrojs/markdown-remark@3.2.1
  - astro@3.2.3

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`a8d72ceae`]([ref]) Thanks a contributor! - Support the `img` component export for optimized images. This allows you to customize how optimized images are styled and rendered.

  When rendering an optimized image, Astro will pass the `ImageMetadata` object to your `img` component as the `src` prop. For unoptimized images (i.e. images using URLs or absolute paths), Astro will continue to pass the `src` as a string.

  This example handles both cases and applies custom styling:

  ```astro
  ---
  // src/components/MyImage.astro
  import type { ImageMetadata } from 'astro';
  import { Image } from 'astro:assets';

  type Props = {
    src: string | ImageMetadata;
    alt: string;
  };

  const { src, alt } = Astro.props;
  ---

  {
    typeof src === 'string' ? (
      <img class="custom-styles" src={src} alt={alt} />
    ) : (
      <Image class="custom-styles" {src} {alt} />
    )
  }

  <style>
    .custom-styles {
      border: 1px solid red;
    }
  </style>
  ```

  Now, this components can be applied to the `img` component props object or file export:

  ```md
  import MyImage from '../../components/MyImage.astro';

  export const components = { img: MyImage };

  # My MDX article
  ```

### Patch Changes

- [[ref]]([ref]) [`74dc3edb3`]([ref]) Thanks a contributor! - Improve MDX rendering performance by sharing processor instance

- Updated dependencies [[`7522bb491`]([ref]), [`ecc65abbf`]([ref]), [`2c4fc878b`]([ref]), [`d93987824`]([ref]), [`c92e0acd7`]([ref]), [`7522bb491`]([ref]), [`f95febf96`]([ref]), [`b85c8a78a`]([ref]), [`45364c345`]([ref])]:
  - astro@3.1.0
  - @astrojs/markdown-remark@3.2.0

## 1.0.3

### Patch Changes

- [[ref]]([ref]) [`f3f62a5a2`]([ref]) Thanks a contributor! - Use exported remarkShiki and remarkPrism plugins from `@astrojs/markdown-remark`

- Updated dependencies [[`f3f62a5a2`]([ref]), [`f66053a1e`]([ref]), [`0fa483283`]([ref])]:
  - @astrojs/markdown-remark@3.1.0
  - astro@3.0.11

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`6df4f3bd9`]([ref]) Thanks a contributor! - Fix errors not having a stacktrace

- Updated dependencies [[`b3cf1b327`]([ref]), [`b92d066b7`]([ref])]:
  - astro@3.0.10

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`93a1231f1`]([ref]) Thanks a contributor! - Add location data to MDX compile errors

- Updated dependencies [[`7d95bd9ba`]([ref]), [`1947ef7a9`]([ref]), [`61ad70fdc`]([ref]), [`d2f2a11cd`]([ref]), [`5126c6a40`]([ref]), [`48ff7855b`]([ref]), [`923a443cb`]([ref]), [`8935b3b46`]([ref])]:
  - astro@3.0.9

## 1.0.0

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`43140b87a`]([ref]) Thanks a contributor! - Support Astro 3 JSX format

  This upgrades the MDX plugin to correctly work with the new JSX render API in Astro 3.

### Minor Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

- [[ref]]([ref]) [`84af8ed9d`]([ref]) Thanks a contributor! - Add `astro` as peer dependency

### Patch Changes

- [[ref]]([ref]) [`84af8ed9d`]([ref]) Thanks a contributor! - Re-orders the MDX plugin to run before Astro's JSX plugin

- [[ref]]([ref]) [`32669cd47`]([ref]) Thanks a contributor! - Handle `components` exports handling itself

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - @astrojs/prism@3.0.0
  - astro@3.0.0
  - @astrojs/markdown-remark@3.0.0

## 1.0.0-rc.2

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Minor Changes

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

### Patch Changes

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5
  - @astrojs/markdown-remark@3.0.0-rc.1
  - @astrojs/prism@3.0.0-rc.1

## 1.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`43140b87a`]([ref]) Thanks a contributor! - Support Astro 3 JSX format

  This upgrades the MDX plugin to correctly work with the new JSX render API in Astro 3.

### Patch Changes

- Updated dependencies [[`2484dc408`]([ref]), [`c2c71d90c`]([ref]), [`7177f7579`]([ref]), [`097a8e4e9`]([ref]), [`dbc97b121`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`0e0fa605d`]([ref]), [`5208a3c8f`]([ref]), [`8a5b0c1f3`]([ref]), [`d6b494376`]([ref]), [`4477bb41c`]([ref]), [`3e834293d`]([ref]), [`b76c166bd`]([ref])]:
  - astro@3.0.0-beta.3

## 1.0.0-beta.0

### Minor Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [`dfc2d93e3`]([ref]) Thanks a contributor! - Add `astro` as peer dependency

### Patch Changes

- [`dfc2d93e3`]([ref]) Thanks a contributor! - Re-orders the MDX plugin to run before Astro's JSX plugin

- [`631b9c410`]([ref]) Thanks a contributor! - Handle `components` exports handling itself

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - @astrojs/prism@3.0.0-beta.0
  - astro@3.0.0-beta.0
  - @astrojs/markdown-remark@3.0.0-beta.0

## 0.19.7

### Patch Changes

- [[ref]]([ref]) [`8034edd9e`]([ref]) Thanks a contributor! - Fix [Object AsyncGenerator] appearing in markup for Markdoc documents

## 0.19.6

### Patch Changes

- [[ref]]([ref]) [`339529fc8`]([ref]) Thanks a contributor! - Bring back improved style and script handling across content collection files. This addresses bugs found in a previous release to `@astrojs/markdoc`.

## 0.19.5

### Patch Changes

- [[ref]]([ref]) [`ea16570b1`]([ref]) Thanks a contributor! - Add `optimize` option for faster builds and rendering

- [[ref]]([ref]) [`7851f9258`]([ref]) Thanks a contributor! - Detect `mdx` files using their full extension

- [[ref]]([ref]) [`27c6e0182`]([ref]) Thanks a contributor! - Remove `@mdx-js/rollup` dependency

## 0.19.4

### Patch Changes

- [[ref]]([ref]) [`57e65d247`]([ref]) Thanks a contributor! - Fix: revert Markdoc asset bleed changes. Production build issues were discovered that deserve a different fix.

## 0.19.3

### Patch Changes

- [[ref]]([ref]) [`f558a9e20`]([ref]) Thanks a contributor! - Improve style and script handling across content collection files. This addresses style bleed present in `@astrojs/markdoc` v0.1.0

## 0.19.2

### Patch Changes

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`826e02890`]([ref])]:
  - @astrojs/markdown-remark@2.2.1
  - @astrojs/prism@2.1.2

## 0.19.1

### Patch Changes

- [[ref]]([ref]) [`49514e4ce`]([ref]) Thanks a contributor! - Upgrade shiki to v0.14.1. This updates the shiki theme colors and adds the theme name to the `pre` tag, e.g. `<pre class="astro-code github-dark">`.

- Updated dependencies [[`49514e4ce`]([ref])]:
  - @astrojs/markdown-remark@2.2.0

## 0.19.0

### Minor Changes

- [[ref]]([ref]) [`2511d58d5`]([ref]) Thanks a contributor! - Add support for using optimized and relative images in MDX files with `experimental.assets`

### Patch Changes

- Updated dependencies [[`2511d58d5`]([ref])]:
  - @astrojs/markdown-remark@2.1.4

## 0.18.4

### Patch Changes

- [[ref]]([ref]) [`f882bc163`]([ref]) Thanks a contributor! - Fix sourcemap warnings when using Content Collections and MDX with the `vite.build.sourcemap` option

## 0.18.3

### Patch Changes

- [[ref]]([ref]) [`a98f6f418`]([ref]) Thanks a contributor! - Prevent body head content injection in MDX when using layout

## 0.18.2

### Patch Changes

- [[ref]]([ref]) [`392ba3e4d`]([ref]) Thanks a contributor! - Fix integration return type

- Updated dependencies [[`90e5f87d0`]([ref]), [`f5fddafc2`]([ref])]:
  - @astrojs/markdown-remark@2.1.1

## 0.18.1

### Patch Changes

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

- Updated dependencies [[`a13e9d7e3`]([ref])]:
  - @astrojs/prism@2.1.1

## 0.18.0

### Minor Changes

- [[ref]]([ref]) [`694918a56`]([ref]) Thanks a contributor! - Add a new experimental flag (`experimental.assets`) to enable our new core Assets story.

  This unlocks a few features:
  - A new built-in image component and JavaScript API to transform and optimize images.
  - Relative images with automatic optimization in Markdown.
  - Support for validating assets using content collections.
  - and more!

  See [Assets (Experimental)](https://docs.astro.build/en/guides/assets/) on our docs site for more information on how to use this feature!

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- [[ref]]([ref]) [`fec583909`]([ref]) Thanks a contributor! - Introduce the (experimental) `@astrojs/markdoc` integration. This unlocks Markdoc inside your Content Collections, bringing support for Astro and UI components in your content. This also improves Astro core internals to make Content Collections extensible to more file types in the future.

  You can install this integration using the `astro add` command:

  ```
  astro add markdoc
  ```

  [Read the `@astrojs/markdoc` documentation](https://docs.astro.build/en/guides/integrations-guide/markdoc/) for usage instructions, and browse the [new `with-markdoc` starter](https://astro.new/with-markdoc) to try for yourself.

- Updated dependencies [[`694918a56`]([ref]), [`afbbc4d5b`]([ref])]:
  - @astrojs/markdown-remark@2.1.0
  - @astrojs/prism@2.1.0

## 0.17.2

### Patch Changes

- [[ref]]([ref]) [`075b87e8b`]([ref]) Thanks a contributor! - Update to `es-module-lexer@1.1.1`

## 0.17.1

- Updated to es-module-lexer@1.1.1

## 0.17.0

### Minor Changes

- [[ref]]([ref]) [`0049fda62`]([ref]) Thanks a contributor! - Support rehype plugins that inject namespaced attributes. This introduces a breaking change if you use [custom components for HTML elements](https://docs.astro.build/en/guides/markdown-content/#assigning-custom-components-to-html-elements), where the prop passed to the component will be normal HTML casing, e.g. `class` instead of `className`, and `xlink:href` instead of `xlinkHref`.

## 0.16.2

### Patch Changes

- [[ref]]([ref]) [`0fbcf838a`]([ref]) Thanks a contributor! - Revert previous breaking change

## 0.16.1

### Patch Changes

- [[ref]]([ref]) [`4f6ecba4c`]([ref]) Thanks a contributor! - Support rehype plugins that inject namespaced attributes

## 0.16.0

### Minor Changes

- [[ref]]([ref]) [`2ab32b59e`]([ref]) Thanks a contributor! - Fix: load syntax highlighters after MDX remark plugins. This keeps MDX consistent with Astro's markdown behavior.

### Patch Changes

- [[ref]]([ref]) [`c6cf847bd`]([ref]) Thanks a contributor! - Update MDX README

## 0.15.2

### Patch Changes

- [[ref]]([ref]) [`1c7eef308`]([ref]) Thanks a contributor! - Update READMEs for consistency

## 0.15.1

### Patch Changes

- [[ref]]([ref]) [`7abb1e905`]([ref]) Thanks a contributor! - Fix MDX heading IDs generation when using a frontmatter reference

- Updated dependencies [[`7abb1e905`]([ref])]:
  - @astrojs/markdown-remark@2.0.1

## 0.15.0

### Minor Changes

- [[ref]]([ref]) [`a9c292026`]([ref]) Thanks a contributor! - Refine Markdown and MDX configuration options for ease-of-use. & [[ref]]([ref]) [`93e633922`]([ref]) Thanks a contributor! - Introduce a `smartypants` flag to opt-out of Astro's default SmartyPants plugin.
  - **Markdown**
    - **Replace the `extendDefaultPlugins` option** with a `gfm` boolean and a `smartypants` boolean. These are enabled by default, and can be disabled to remove GitHub-Flavored Markdown and SmartyPants.

    - Ensure GitHub-Flavored Markdown and SmartyPants are applied whether or not custom `remarkPlugins` or `rehypePlugins` are configured. If you want to apply custom plugins _and_ remove Astro's default plugins, manually set `gfm: false` and `smartypants: false` in your config.

  - **Migrate `extendDefaultPlugins` to `gfm` and `smartypants`**

    You may have disabled Astro's built-in plugins (GitHub-Flavored Markdown and Smartypants) with the `extendDefaultPlugins` option. This has now been split into 2 flags to disable each plugin individually:
    - `markdown.gfm` to disable GitHub-Flavored Markdown
    - `markdown.smartypants` to disable SmartyPants

    ```diff
    // astro.config.mjs
    import { defineConfig } from 'astro/config';

    export default defineConfig({
      markdown: {
    -   extendDefaultPlugins: false,
    +   smartypants: false,
    +   gfm: false,
      }
    });
    ```

    Additionally, applying remark and rehype plugins **no longer disables** `gfm` and `smartypants`. You will need to opt-out manually by setting `gfm` and `smartypants` to `false`.

  - **MDX**
    - Support _all_ Markdown configuration options (except `drafts`) from your MDX integration config. This includes `syntaxHighlighting` and `shikiConfig` options to further customize the MDX renderer.

    - Simplify `extendPlugins` to an `extendMarkdownConfig` option. MDX options will default to their equivalent in your Markdown config. By setting `extendMarkdownConfig` to false, you can "eject" to set your own syntax highlighting, plugins, and more.

  - **Migrate MDX's `extendPlugins` to `extendMarkdownConfig`**

    You may have used the `extendPlugins` option to manage plugin defaults in MDX. This has been replaced by 3 flags:
    - `extendMarkdownConfig` (`true` by default) to toggle Markdown config inheritance. This replaces the `extendPlugins: 'markdown'` option.
    - `gfm` (`true` by default) and `smartypants` (`true` by default) to toggle GitHub-Flavored Markdown and SmartyPants in MDX. This replaces the `extendPlugins: 'defaults'` option.

- [[ref]]([ref]) [`e2019be6f`]([ref]) Thanks a contributor! - Give remark and rehype plugins access to user frontmatter via frontmatter injection. This means `data.astro.frontmatter` is now the _complete_ Markdown or MDX document's frontmatter, rather than an empty object.

  This allows plugin authors to modify existing frontmatter, or compute new properties based on other properties. For example, say you want to compute a full image URL based on an `imageSrc` slug in your document frontmatter:

  ```ts
  export function remarkInjectSocialImagePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
      frontmatter.socialImageSrc = new URL(frontmatter.imageSrc, 'https://my-blog.com/').pathname;
    };
  }
  ```

  When using Content Collections, you can access this modified frontmatter using the `remarkPluginFrontmatter` property returned when rendering an entry.

  **Migration instructions**

  Plugin authors should now **check for user frontmatter when applying defaults.**

  For example, say a remark plugin wants to apply a default `title` if none is present. Add a conditional to check if the property is present, and update if none exists:

  ```diff
  export function remarkInjectTitlePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
  +    if (!frontmatter.title) {
        frontmatter.title = 'Default title';
  +    }
    }
  }
  ```

  This differs from previous behavior, where a Markdown file's frontmatter would _always_ override frontmatter injected via remark or rehype.

- [[ref]]([ref]) [`05caf445d`]([ref]) Thanks a contributor! - Remove deprecated Markdown APIs from Astro v0.X. This includes `getHeaders()`, the `.astro` property for layouts, and the `rawContent()` and `compiledContent()` error messages for MDX.

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`52209ca2a`]([ref]) Thanks a contributor! - Baseline the experimental `contentCollections` flag. You're free to remove this from your astro config!

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  - experimental: { contentCollections: true }
  })
  ```

### Patch Changes

- [[ref]]([ref]) [`12f65a4d5`]([ref]) Thanks a contributor! - fix shiki css class replace logic

- [[ref]]([ref]) [`000d3e694`]([ref]) Thanks a contributor! - Fix broken links in README

- Updated dependencies [[`93e633922`]([ref]), [`e2019be6f`]([ref]), [`1f92d64ea`]([ref]), [`12f65a4d5`]([ref]), [`16107b6a1`]([ref]), [`a9c292026`]([ref]), [`52209ca2a`]([ref]), [`7572f7402`]([ref])]:
  - @astrojs/markdown-remark@2.0.0
  - @astrojs/prism@2.0.0

## 1.0.0-beta.2

<details>
<summary>See changes in 1.0.0-beta.2</summary>

### Major Changes

- [[ref]]([ref]) [`52209ca2a`]([ref]) Thanks a contributor! - Baseline the experimental `contentCollections` flag. You're free to remove this from your astro config!

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  - experimental: { contentCollections: true }
  })
  ```

### Minor Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

### Patch Changes

- [[ref]]([ref]) [`12f65a4d5`]([ref]) Thanks a contributor! - fix shiki css class replace logic

- Updated dependencies [[`1f92d64ea`]([ref]), [`12f65a4d5`]([ref]), [`16107b6a1`]([ref]), [`52209ca2a`]([ref]), [`7572f7402`]([ref])]:
  - @astrojs/prism@2.0.0-beta.0
  - @astrojs/markdown-remark@2.0.0-beta.2

</details>

## 0.15.0-beta.1

<details>
<summary>See changes in 0.15.0-beta.1</summary>

### Minor Changes

- [[ref]]([ref]) [`93e633922`]([ref]) Thanks a contributor! - Introduce a `smartypants` flag to opt-out of Astro's default SmartyPants plugin.

  ```js
  {
    markdown: {
      smartypants: false,
    }
  }
  ```

  #### Migration

  You may have disabled Astro's built-in plugins (GitHub-Flavored Markdown and Smartypants) with the `extendDefaultPlugins` option. This has now been split into 2 flags to disable each plugin individually:
  - `markdown.gfm` to disable GitHub-Flavored Markdown
  - `markdown.smartypants` to disable SmartyPants

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    markdown: {
  -   extendDefaultPlugins: false,
  +   smartypants: false,
  +   gfm: false,
    }
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`000d3e694`]([ref]) Thanks a contributor! - Fix broken links in README

- Updated dependencies [[`93e633922`]([ref])]:
  - @astrojs/markdown-remark@2.0.0-beta.1

</details>

## 0.15.0-beta.0

<details>
<summary>See changes in 0.15.0-beta.0</summary>

### Minor Changes

- [[ref]]([ref]) [`e2019be6f`]([ref]) Thanks a contributor! - Give remark and rehype plugins access to user frontmatter via frontmatter injection. This means `data.astro.frontmatter` is now the _complete_ Markdown or MDX document's frontmatter, rather than an empty object.

  This allows plugin authors to modify existing frontmatter, or compute new properties based on other properties. For example, say you want to compute a full image URL based on an `imageSrc` slug in your document frontmatter:

  ```ts
  export function remarkInjectSocialImagePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
      frontmatter.socialImageSrc = new URL(frontmatter.imageSrc, 'https://my-blog.com/').pathname;
    };
  }
  ```

  #### Content Collections - new `remarkPluginFrontmatter` property

  We have changed _inject_ frontmatter to _modify_ frontmatter in our docs to improve discoverability. This is based on support forum feedback, where "injection" is rarely the term used.

  To reflect this, the `injectedFrontmatter` property has been renamed to `remarkPluginFrontmatter`. This should clarify this plugin is still separate from the `data` export Content Collections expose today.

  #### Migration instructions

  Plugin authors should now **check for user frontmatter when applying defaults.**

  For example, say a remark plugin wants to apply a default `title` if none is present. Add a conditional to check if the property is present, and update if none exists:

  ```diff
  export function remarkInjectTitlePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
  +    if (!frontmatter.title) {
        frontmatter.title = 'Default title';
  +    }
    }
  }
  ```

  This differs from previous behavior, where a Markdown file's frontmatter would _always_ override frontmatter injected via remark or rehype.

- [[ref]]([ref]) [`a9c292026`]([ref]) Thanks a contributor! - Refine Markdown and MDX configuration options for ease-of-use.

  #### Markdown
  - **Remove `remark-smartypants`** from Astro's default Markdown plugins.
  - **Replace the `extendDefaultPlugins` option** with a simplified `gfm` boolean. This is enabled by default, and can be disabled to remove GitHub-Flavored Markdown.
  - Ensure GitHub-Flavored Markdown is applied whether or not custom `remarkPlugins` or `rehypePlugins` are configured. If you want to apply custom plugins _and_ remove GFM, manually set `gfm: false` in your config.

  #### MDX
  - Support _all_ Markdown configuration options (except `drafts`) from your MDX integration config. This includes `syntaxHighlighting` and `shikiConfig` options to further customize the MDX renderer.
  - Simplify `extendDefaults` to an `extendMarkdownConfig` option. MDX options will default to their equivalent in your Markdown config. By setting `extendMarkdownConfig` to false, you can "eject" to set your own syntax highlighting, plugins, and more.

  #### Migration

  To preserve your existing Markdown and MDX setup, you may need some configuration changes:

  ##### Smartypants manual installation

  [Smartypants](https://github.com/silvenon/remark-smartypants) has been removed from Astro's default setup. If you rely on this plugin, [install `remark-smartypants`](https://github.com/silvenon/remark-smartypants#installing) and apply to your `astro.config.*`:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  + import smartypants from 'remark-smartypants';

  export default defineConfig({
    markdown: {
  +   remarkPlugins: [smartypants],
    }
  });
  ```

  ##### Migrate `extendDefaultPlugins` to `gfm`

  You may have disabled Astro's built-in plugins (GitHub-Flavored Markdown and Smartypants) with the `extendDefaultPlugins` option. Since Smartypants has been removed, this has been renamed to `gfm`.

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    markdown: {
  -   extendDefaultPlugins: false,
  +   gfm: false,
    }
  });
  ```

  Additionally, applying remark and rehype plugins **no longer disables** `gfm`. You will need to opt-out manually by setting `gfm` to `false`.

  ##### Migrate MDX's `extendPlugins` to `extendMarkdownConfig`

  You may have used the `extendPlugins` option to manage plugin defaults in MDX. This has been replaced by 2 flags:
  - `extendMarkdownConfig` (`true` by default) to toggle Markdown config inheritance. This replaces the `extendPlugins: 'markdown'` option.
  - `gfm` (`true` by default) to toggle GitHub-Flavored Markdown in MDX. This replaces the `extendPlugins: 'defaults'` option.

### Patch Changes

- Updated dependencies [[`e2019be6f`]([ref]), [`a9c292026`]([ref])]:
  - @astrojs/markdown-remark@2.0.0-beta.0

</details>

## 0.14.0

### Minor Changes

- [[ref]]([ref]) [`2c65b433b`]([ref]) Thanks a contributor! - Run heading ID injection after user plugins

  ⚠️ BREAKING CHANGE ⚠️

  If you are using a rehype plugin that depends on heading IDs injected by Astro, the IDs will no longer be available when your plugin runs by default.

  To inject IDs before your plugins run, import and add the `rehypeHeadingIds` plugin to your `rehypePlugins` config:

  ```diff
  // astro.config.mjs
  + import { rehypeHeadingIds } from '@astrojs/markdown-remark';
  import mdx from '@astrojs/mdx';

  export default {
    integrations: [mdx()],
    markdown: {
      rehypePlugins: [
  +     rehypeHeadingIds,
        otherPluginThatReliesOnHeadingIDs,
      ],
    },
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`a5ba4af79`]([ref]) Thanks a contributor! - Chore: remove verbose "Now inheriting Markdown plugins..." logs

- [[ref]]([ref]) [`853081d1c`]([ref]) Thanks a contributor! - Prevent relative image paths in `src/content/`

- Updated dependencies [[`853081d1c`]([ref]), [`2c65b433b`]([ref])]:
  - @astrojs/markdown-remark@1.2.0

## 0.13.0

### Minor Changes

- [[ref]]([ref]) [`5ec0f6ed5`]([ref]) Thanks a contributor! - Introduce Content Collections experimental API
  - Organize your Markdown and MDX content into easy-to-manage collections.
  - Add type safety to your frontmatter with schemas.
  - Generate landing pages, static routes, and SSR endpoints from your content using the collection query APIs.

## 0.12.2

### Patch Changes

- [[ref]]([ref]) [`f4ff69a3c`]([ref]) Thanks a contributor! - Fix link in MDX integration README

- [[ref]]([ref]) [`3f811eb68`]([ref]) Thanks a contributor! - Revise README

## 0.12.1

### Patch Changes

- [[ref]]([ref]) [`efc4363e0`]([ref]) Thanks a contributor! - Support use of `<Fragment>` in MDX files rendered with `<Content />` component

## 0.12.0

### Minor Changes

- [[ref]]([ref]) [`2a1c085b1`]([ref]) Thanks a contributor! - Uses remark-rehype options from astro.config.mjs

### Patch Changes

- [[ref]]([ref]) [`ef2ffc7ae`]([ref]) Thanks a contributor! - Fix broken link in README

## 0.11.6

### Patch Changes

- [[ref]]([ref]) [`dca762cf7`]([ref]) Thanks a contributor! - Preserve code element node `data.meta` in `properties.metastring` for rehype syntax highlighters, like `rehype-pretty-code``

## 0.11.5

### Patch Changes

- [[ref]]([ref]) [`308e565ad`]([ref]) Thanks a contributor! - Support recmaPlugins config option

## 0.11.4

### Patch Changes

- [[ref]]([ref]) [`a59731995`]([ref]) Thanks a contributor! - Log markdown hints with console.info

## 0.11.3

### Patch Changes

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

## 0.11.2

### Patch Changes

- [[ref]]([ref]) [`e5f71142e`]([ref]) Thanks a contributor! - Document MDXLayoutProps utility type

- [[ref]]([ref]) [`58a2dca22`]([ref]) Thanks a contributor! - Correctly parse import.meta.env in MDX files

## 0.11.1

### Patch Changes

- [[ref]]([ref]) [`db38f61b2`]([ref]) Thanks a contributor! - Fix: Add GFM and Smartypants to MDX by default

## 0.11.0

### Minor Changes

- [[ref]]([ref]) [`8f8dff4d3`]([ref]) Thanks a contributor! - Introduce new `extendPlugins` configuration option. This defaults to inheriting all remark and rehype plugins from your `markdown` config, with options to use either Astro's defaults or no inheritance at all.

## 0.10.3

### Patch Changes

- [[ref]]([ref]) [`a2e8e76c3`]([ref]) Thanks a contributor! - Upgraded Shiki to v0.11.1

- [[ref]]([ref]) [`8504cd79b`]([ref]) Thanks a contributor! - Add custom components to README

## 0.10.2

### Patch Changes

- [[ref]]([ref]) [`d4cd7a59f`]([ref]) Thanks a contributor! - Update Markdown type signature to match new markdown plugin,and update top-level layout props for better alignment

## 0.10.2-next.0

### Patch Changes

- [[ref]]([ref]) [`d4cd7a59f`]([ref]) Thanks a contributor! - Update Markdown type signature to match new markdown plugin,and update top-level layout props for better alignment

## 0.10.1

### Patch Changes

- [[ref]]([ref]) [`adb207979`]([ref]) Thanks a contributor! - Fix MDX style imports when layout is not applied

* [[ref]]([ref]) [`a2414bf59`]([ref]) Thanks a contributor! - Fix dev server reload performance when globbing from an MDX layout

## 0.10.0

### Minor Changes

- [[ref]]([ref]) [`f1a52c18a`]([ref]) Thanks a contributor! - Switch from Shiki Twoslash to Astro's Shiki Markdown highlighter

## 0.9.0

### Minor Changes

- [[ref]]([ref]) [`f7afdb889`]([ref]) Thanks a contributor! - Align MD with MDX on layout props and "glob" import results:
  - Add `Content` to MDX
  - Add `file` and `url` to MDX frontmatter (layout import only)
  - Update glob types to reflect differences (lack of `rawContent` and `compiledContent`)

### Patch Changes

- [[ref]]([ref]) [`24d2f7a6e`]([ref]) Thanks a contributor! - Properly handle hydration for namespaced components

## 0.8.3

### Patch Changes

- [[ref]]([ref]) [`869d00935`]([ref]) Thanks a contributor! - Load builtin rehype plugins before user plugins instead of after

* [[ref]]([ref]) [`411612808`]([ref]) Thanks a contributor! - Pass injected frontmatter from remark and rehype plugins to layouts

* Updated dependencies [[`1f0dd31d9`]([ref])]:
  - @astrojs/prism@1.0.1

## 0.8.2

### Patch Changes

- [[ref]]([ref]) [`9d5ab5508`]([ref]) Thanks a contributor! - Update "Astro.props.content" -> "Astro.props.frontmatter" in README

## 0.8.1

### Patch Changes

- Updated dependencies [[`04ad44563`]([ref])]:
  - @astrojs/prism@1.0.0

## 0.8.0

### Minor Changes

- [[ref]]([ref]) [`4c2ca5352`]([ref]) Thanks a contributor! - Remove `frontmatterOptions` from MDX config

### Patch Changes

- [[ref]]([ref]) [`6c9736cbc`]([ref]) Thanks a contributor! - Add frontmatter injection instructions to README

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`2675b8633`]([ref]) Thanks a contributor! - Support frontmatter injection for MD and MDX using remark and rehype plugins

### Patch Changes

- [[ref]]([ref]) [`77cede720`]([ref]) Thanks a contributor! - Make collect-headings rehype plugin non-overridable

* [[ref]]([ref]) [`8eb3a8c6d`]([ref]) Thanks a contributor! - Allows using React with automatic imports alongside MDX

- [[ref]]([ref]) [`c7efcf57e`]([ref]) Thanks a contributor! - Fix a missing newline bug when `layout` was set.

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`2968ba2b6`]([ref]) Thanks a contributor! - Add `headings` and `frontmatter` properties to layout props

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`40ef43a59`]([ref]) Thanks a contributor! - Add IDs to MDX headings and expose via getHeadings() export

* [[ref]]([ref]) [`64432bcb8`]([ref]) Thanks a contributor! - Refactor `@astrojs/mdx` and `@astrojs/markdown-remark` to use `@astrojs/prism` instead of duplicating the code

### Patch Changes

- [[ref]]([ref]) [`e33fc9bc4`]([ref]) Thanks a contributor! - Fix MDX working with a ts config file

* [[ref]]([ref]) [`b60cc0538`]([ref]) Thanks a contributor! - Improve `injectScript` handling for non-Astro pages

* Updated dependencies [[`64432bcb8`]([ref])]:
  - @astrojs/prism@0.7.0

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`1743fe140`]([ref]) Thanks a contributor! - Support "layout" frontmatter property

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`6120a71e5`]([ref]) Thanks a contributor! - Ensure file and url are always present in MDX for Astro.glob

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`19433eb4a`]([ref]) Thanks a contributor! - Add remarkPlugins and rehypePlugins to config, with the same default plugins as our standard Markdown parser

* [[ref]]([ref]) [`3b8a74452`]([ref]) Thanks a contributor! - Support Prism and Shiki syntax highlighting based on project config

- [[ref]]([ref]) [`b2b367c96`]([ref]) Thanks a contributor! - Support YAML frontmatter in MDX files

### Patch Changes

- [[ref]]([ref]) [`9ab66c4ba`]([ref]) Thanks a contributor! - Add support for injected "page-ssr" scripts

* [[ref]]([ref]) [`61fec6304`]([ref]) Thanks a contributor! - Include page url in MDX glob result

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`31f9c0bf0`]([ref]) Thanks a contributor! - Roll back supported Node engines

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`b48767985`]([ref]) Thanks a contributor! - Rollback supported `node@16` version. Minimum versions are now `node@14.20.0` or `node@16.14.0`.

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`1cc5b7890`]([ref]) Thanks a contributor! - Update supported `node` versions. Minimum versions are now `node@14.20.0` or `node@16.16.0`.

## 0.0.3

### Patch Changes

- [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`032ad1c0`]([ref]) Thanks a contributor! - Initial release! 🎉
