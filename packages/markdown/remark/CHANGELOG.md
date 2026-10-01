# @astrojs/markdown-remark

## 7.3.1

### Patch Changes

- [[ref]]([ref]) [`a548223`]([ref]) Thanks a contributor! - Fixes `<script>`/`<style>` rendering in MDX so that only literal content (including content injected by remark/rehype plugins) is treated as trusted markup. A dynamic value passed as a `<script>`/`<style>` child (e.g. `<script>{value}</script>`) is now escaped like any other element's content instead of being rendered raw. Use `set:html` to explicitly opt a dynamic value back into raw rendering.

## 7.3.0

### Minor Changes

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Adds MDX rendering to the `unified()` and `satteri()` processors.

  Both processors now compile `.mdx` files themselves. You still need to install `@astrojs/mdx` to add MDX support to your project.

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Adds a `recmaPlugins` option to `unified()` for adding recma (estree/JSX) plugins to the MDX compiler.

### Patch Changes

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0

## 7.2.4

### Patch Changes

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4

## 7.2.3

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3

## 7.2.2

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2

## 7.2.1

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1

## 7.2.0

### Minor Changes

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

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0

## 7.1.2

### Patch Changes

- [[ref]]([ref]) [`9256345`]([ref]) Thanks a contributor! - Updates internal type usage from `@astrojs/prism`.

- Updated dependencies [[`d365c97`]([ref]), [`9256345`]([ref])]:
  - @astrojs/internal-helpers@0.9.1
  - @astrojs/prism@4.0.2

## 7.1.1

### Patch Changes

- [[ref]]([ref]) [`f3485c3`]([ref]) Thanks a contributor! - Hardens nested object and package metadata lookups to ignore prototype keys in content handling and project scaffolding

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0

## 7.1.0

### Minor Changes

- [[ref]]([ref]) [`10a1a5a`]([ref]) Thanks a contributor! - Updates `createMarkdownProcessor` to support advanced SmartyPants options.

  The `smartypants` property in `AstroMarkdownOptions` now accepts `Smartypants` options, allowing fine-grained control over typography transformations (backticks, dashes, ellipses, and quotes).

  ```ts
  import { createMarkdownProcessor } from '@astrojs/markdown-remark';

  const processor = await createMarkdownProcessor({
    smartypants: {
      backticks: 'all',
      dashes: 'oldschool',
      ellipses: 'unspaced',
      openingQuotes: { double: '«', single: '‹' },
      closingQuotes: { double: '»', single: '›' },
      quotes: false,
    },
  });
  ```

  For the up-to-date supported properties, check out [the `retext-smartypants` options](https://github.com/retextjs/retext-smartypants?tab=readme-ov-file#fields).

## 7.0.1

### Patch Changes

- Updated dependencies [[`d3c7de9`]([ref])]:
  - @astrojs/prism@4.0.1

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`6f19ecc`]([ref]) Thanks a contributor! - Updates dependency `shiki` to v4

  Check [Shiki's upgrade guide](https://shiki.style/blog/v4).

### Minor Changes

- [[ref]]([ref]) [`cb99214`]([ref]) Thanks a contributor! - Fixes an issue where the function `createShikiHighlighter` would always create a new Shiki highlighter instance. Now the function returns a cached version of the highlighter based on the Shiki options. This should improve the performance for sites that heavily rely on Shiki and code in their pages.

- [[ref]]([ref]) [`7c55f80`]([ref]) Thanks a contributor! - Exposes the `fileURL` option in `MarkdownProcessorRenderOptions`, allowing callers to specify the file URL for resolving relative image paths.

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`80f0225`]([ref]) Thanks a contributor! - Fixes a case where code blocks generated by prism would include the `is:raw` attribute in the final output

- [[ref]]([ref]) [`1fa4177`]([ref]) Thanks a contributor! - Fixes an issue where the use of the `Code` component would result in an unexpected error.

- [[ref]]([ref]) [`f94d3c5`]([ref]) Thanks a contributor! - Reuses cached Shiki highlighter instances across languages.

- Updated dependencies [[`bbb5811`]([ref]), [`4ebc1e3`]([ref]), [`11efb05`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`cf6ea6b`]([ref]), [`e131261`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/prism@4.0.0
  - @astrojs/internal-helpers@0.8.0

## 7.0.0-beta.11

### Patch Changes

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3

## 7.0.0-beta.10

### Patch Changes

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2

## 7.0.0-beta.9

### Major Changes

- [[ref]]([ref]) [`6f19ecc`]([ref]) Thanks a contributor! - Updates dependency `shiki` to v4

  Check [Shiki's upgrade guide](https://shiki.style/blog/v4).

### Patch Changes

- [[ref]]([ref]) [`f94d3c5`]([ref]) Thanks a contributor! - Reuses cached Shiki highlighter instances across languages.

## 7.0.0-beta.8

### Patch Changes

- [[ref]]([ref]) [`1fa4177`]([ref]) Thanks a contributor! - Fixes an issue where the use of the `Code` component would result in an unexpected error.

## 7.0.0-beta.7

### Major Changes

- [[ref]]([ref]) [`84d6efd`]([ref]) Thanks a contributor! - Changes how styles applied to code blocks are emitted to support CSP - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-how-shiki-code-block-styles-are-emitted))

## 7.0.0-beta.6

### Patch Changes

- Updated dependencies [[`a164c77`]([ref]), [`a18d727`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.1

## 7.0.0-beta.5

### Patch Changes

- [[ref]]([ref]) [`80f0225`]([ref]) Thanks a contributor! - Fixes a case where code blocks generated by prism would include the `is:raw` attribute in the final output

## 7.0.0-beta.4

### Patch Changes

- Updated dependencies [[`240c317`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.0

## 7.0.0-beta.3

### Minor Changes

- [[ref]]([ref]) [`7c55f80`]([ref]) Thanks a contributor! - Exposes the `fileURL` option in `MarkdownProcessorRenderOptions`, allowing callers to specify the file URL for resolving relative image paths.

## 7.0.0-beta.2

### Minor Changes

- [[ref]]([ref]) [`cb99214`]([ref]) Thanks a contributor! - Fixes an issue where the function `createShikiHighlighter` would always create a new Shiki highlighter instance. Now the function returns a cached version of the highlighter based on the Shiki options. This should improve the performance for sites that heavily rely on Shiki and code in their pages.

### Patch Changes

- Updated dependencies [[`11efb05`]([ref])]:
  - @astrojs/prism@4.0.0-beta.2

## 7.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- Updated dependencies [[`bbb5811`]([ref])]:
  - @astrojs/prism@4.0.0-beta.1

## 7.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

### Patch Changes

- Updated dependencies [[`e131261`]([ref])]:
  - @astrojs/prism@4.0.0-alpha.0

## 6.3.10

### Patch Changes

- [[ref]]([ref]) [`d8305f8`]([ref]) Thanks a contributor! - Prevents HAST-only props from being directly converted into HTML attributes

## 6.3.9

### Patch Changes

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5

## 6.3.8

### Patch Changes

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4

## 6.3.7

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3

## 6.3.6

### Patch Changes

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2

## 6.3.5

### Patch Changes

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1

## 6.3.4

### Patch Changes

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0

## 6.3.3

### Patch Changes

- [[ref]]([ref]) [`6bd5f75`]([ref]) Thanks a contributor! - Adds support for TOML files to Astro's built-in `glob()` and `file()` content loaders.

  In Astro 5.2, Astro added support for using TOML frontmatter in Markdown files instead of YAML. However, if you wanted to use TOML files as local content collection entries themselves, you needed to write your own loader.

  Astro 5.12 now directly supports loading data from TOML files in content collections in both the `glob()` and the `file()` loaders.

  If you had added your own TOML content parser for the `file()` loader, you can now remove it as this functionality is now included:

  ```diff
  // src/content.config.ts
  import { defineCollection } from "astro:content";
  import { file } from "astro/loaders";
  - import { parse as parseToml } from "toml";
  const dogs = defineCollection({
  -  loader: file("src/data/dogs.toml", { parser: (text) => parseToml(text) }),
  + loader: file("src/data/dogs.toml")
    schema: /* ... */
  })
  ```

  Note that TOML does not support top-level arrays. Instead, the `file()` loader considers each top-level table to be an independent entry. The table header is populated in the `id` field of the entry object.

  See Astro's [content collections guide](https://docs.astro.build/en/guides/content-collections/#built-in-loaders) for more information on using the built-in content loaders.

## 6.3.2

### Patch Changes

- Updated dependencies [[`3c3b492`]([ref])]:
  - @astrojs/prism@3.3.0

## 6.3.1

### Patch Changes

- [[ref]]([ref]) [`91c9503`]([ref]) Thanks a contributor! - Upgrade to shiki v3

## 6.3.0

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

- [[ref]]([ref]) [`a3327ff`]([ref]) Thanks a contributor! - Adds a new configuration option for Markdown syntax highlighting `excludeLangs`

  This option provides better support for diagramming tools that rely on Markdown code blocks, such as Mermaid.js and D2 by allowing you to exclude specific languages from Astro's default syntax highlighting.

  This option allows you to avoid rendering conflicts with tools that depend on the code not being highlighted without forcing you to disable syntax highlighting for other code blocks.

  The following example configuration will exclude highlighting for `mermaid` and `math` code blocks:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    markdown: {
      syntaxHighlight: {
        type: 'shiki',
        excludeLangs: ['mermaid', 'math'],
      },
    },
  });
  ```

  Read more about this new option in the [Markdown syntax highlighting configuration docs](https://docs.astro.build/en/reference/configuration-reference/#markdownsyntaxhighlight).

## 6.2.1

### Patch Changes

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1

## 6.2.0

### Minor Changes

- [[ref]]([ref]) [`1e11f5e`]([ref]) Thanks a contributor! - Adds remote image optimization in Markdown

  Previously, an internal remark plugin only looked for images in `![]()` syntax that referred to a relative file path. This meant that only local images stored in `src/` were passed through to an internal rehype plugin that would transform them for later processing by Astro's image service.

  Now, the plugins recognize and transform both local and remote images using this syntax. Only [authorized remote images specified in your config](https://docs.astro.build/en/guides/images/#authorizing-remote-images) are transformed; remote images from other sources will not be processed.

  While not configurable at this time, this process outputs two separate metadata fields (`localImagePaths` and `remoteImagePaths`) which allow for the possibility of controlling the behavior of each type of image separately in the future.

### Patch Changes

- Updated dependencies [[`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`db252e0`]([ref]) Thanks a contributor! - Adds support for TOML frontmatter in `.md` and `.mdx` files

  Astro 5.2 automatically identifies the format of your Markdown and MDX frontmatter based on the delimiter used. With `+++` as a delimiter (instead of the `---` YAML code fence), your frontmatter will automatically be recognized and parsed as [TOML](https://toml.io).

  This is useful for adding existing content files with TOML frontmatter to your project from another framework such as Hugo.

  TOML frontmatter can also be used with [content collections](https://docs.astro.build/guides/content-collections/), and files with different frontmatter languages can live together in the same project.

  No configuration is required to use TOML frontmatter in your content files. Your delimiter will indicate your chosen frontmatter language:

  ```md
  +++
  date = 2025-01-30
  title = 'Use TOML frontmatter in Astro!'
  [author]
  name = 'Colin Bate'
  +++

  # Support for TOML frontmatter is here!
  ```

## 6.0.2

### Patch Changes

- [[ref]]([ref]) [`3d89e62`]([ref]) Thanks a contributor! - Upgrades the `esbuild` version to match `vite`

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`f13417b`]([ref]) Thanks a contributor! - Avoids parsing frontmatter that are not at the top of a file

- [[ref]]([ref]) [`87231b1`]([ref]) Thanks a contributor! - Removes trailing new line in code blocks to prevent generating a trailing empty `<span />` tag

- [[ref]]([ref]) [`a71e9b9`]([ref]) Thanks a contributor! - Fixes frontmatter parsing if file is encoded in UTF8 with BOM

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Cleans up Astro-specific metadata attached to `vfile.data` in Remark and Rehype plugins. Previously, the metadata was attached in different locations with inconsistent names. The metadata is now renamed as below:
  - `vfile.data.__astroHeadings` -> `vfile.data.astro.headings`
  - `vfile.data.imagePaths` -> `vfile.data.astro.imagePaths`

  The types of `imagePaths` has also been updated from `Set<string>` to `string[]`. The `vfile.data.astro.frontmatter` metadata is left unchanged.

  While we don't consider these APIs public, they can be accessed by Remark and Rehype plugins that want to re-use Astro's metadata. If you are using these APIs, make sure to access them in the new locations.

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`560ef15`]([ref]) Thanks a contributor! - Updates return object of `createShikiHighlighter` as `codeToHast` and `codeToHtml` to allow generating either the hast or html string directly

- [[ref]]([ref]) [`83a2a64`]([ref]) Thanks a contributor! - Renames the following CSS variables theme color token names to better align with the Shiki v1 defaults:
  - `--astro-code-color-text` => `--astro-code-foreground`
  - `--astro-code-color-background` => `--astro-code-background`

  You can perform a global find and replace in your project to migrate to the new token names.

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Removes `InvalidAstroDataError`, `safelyGetAstroData`, and `setVfileFrontmatter` APIs in favour of `isFrontmatterValid`

### Patch Changes

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

- Updated dependencies [[`827093e`]([ref])]:
  - @astrojs/prism@3.2.0

## 6.0.0-beta.3

### Patch Changes

- Updated dependencies [[`827093e`]([ref])]:
  - @astrojs/prism@3.2.0-beta.0

## 6.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

## 6.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

## 6.0.0-alpha.1

### Major Changes

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Cleans up Astro-specific metadata attached to `vfile.data` in Remark and Rehype plugins. Previously, the metadata was attached in different locations with inconsistent names. The metadata is now renamed as below:
  - `vfile.data.__astroHeadings` -> `vfile.data.astro.headings`
  - `vfile.data.imagePaths` -> `vfile.data.astro.imagePaths`

  The types of `imagePaths` has also been updated from `Set<string>` to `string[]`. The `vfile.data.astro.frontmatter` metadata is left unchanged.

  While we don't consider these APIs public, they can be accessed by Remark and Rehype plugins that want to re-use Astro's metadata. If you are using these APIs, make sure to access them in the new locations.

- [[ref]]([ref]) [`560ef15`]([ref]) Thanks a contributor! - Updates return object of `createShikiHighlighter` as `codeToHast` and `codeToHtml` to allow generating either the hast or html string directly

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Removes `InvalidAstroDataError`, `safelyGetAstroData`, and `setVfileFrontmatter` APIs in favour of `isFrontmatterValid`

## 6.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`83a2a64`]([ref]) Thanks a contributor! - Renames the following CSS variables theme color token names to better align with the Shiki v1 defaults:
  - `--astro-code-color-text` => `--astro-code-foreground`
  - `--astro-code-color-background` => `--astro-code-background`

  You can perform a global find and replace in your project to migrate to the new token names.

## 5.3.0

### Minor Changes

- [[ref]]([ref]) [`710a1a1`]([ref]) Thanks a contributor! - Adds a `markdown.shikiConfig.langAlias` option that allows [aliasing a non-supported code language to a known language](https://shiki.style/guide/load-lang#custom-language-aliases). This is useful when the language of your code samples is not [a built-in Shiki language](https://shiki.style/languages), but you want your Markdown source to contain an accurate language while also displaying syntax highlighting.

  The following example configures Shiki to highlight `cjs` code blocks using the `javascript` syntax highlighter:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    markdown: {
      shikiConfig: {
        langAlias: {
          cjs: 'javascript',
        },
      },
    },
  });
  ```

  Then in your Markdown, you can use the alias as the language for a code block for syntax highlighting:

  ````md
  ```cjs
  'use strict';

  function commonJs() {
    return 'I am a commonjs file';
  }
  ```
  ````

## 5.2.0

### Minor Changes

- [[ref]]([ref]) [`49b5145`]([ref]) Thanks a contributor! - Adds support for [Shiki's `defaultColor` option](https://shiki.style/guide/dual-themes#without-default-color).

  This option allows you to override the values of a theme's inline style, adding only CSS variables to give you more flexibility in applying multiple color themes.

  Configure `defaultColor: false` in your Shiki config to apply throughout your site, or pass to Astro's built-in `<Code>` component to style an individual code block.

  ```js title="astro.config.mjs"
  import { defineConfig } from 'astro/config';
  export default defineConfig({
    markdown: {
      shikiConfig: {
        themes: {
          light: 'github-light',
          dark: 'github-dark',
        },
        defaultColor: false,
      },
    },
  });
  ```

  ```astro
  ---
  import { Code } from 'astro:components';
  ---

  <Code code={`const useMyColors = true`} lang="js" defaultColor={false} />
  ```

## 5.1.1

### Patch Changes

- [[ref]]([ref]) [`b6afe6a`]([ref]) Thanks a contributor! - Handles encoded image paths in internal rehype plugins and return decoded paths from markdown vfile's `data.imagePaths`

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`ccafa8d230f65c9302421a0ce0a0adc5824bfd55`]([ref]) Thanks a contributor! - Adds a `data-language` attribute on the rendered `pre` elements to expose the highlighted syntax language.

  For example, the following Markdown code block will expose `data-language="python"`:

  ````
  \```python
  def func():
      print('Hello Astro!')
  \```
  ````

  This allows retrieving the language in a rehype plugin from `node.properties.dataLanguage` by accessing the `<pre>` element using `{ tagName: "pre" }`:

  ```js
  // myRehypePre.js
  import { visit } from "unist-util-visit";
  export default function myRehypePre() {
    return (tree) => {
      visit(tree, { tagName: "pre" }, (node) => {
        const lang = node.properties.dataLanguage;
        [...]
      });
    };
  }
  ```

  Note: The `<pre>` element is not exposed when using Astro's `<Code />` component which outputs flattened HTML.

  The `data-language` attribute may also be used in css rules:

  ```css
  pre::before {
    content: attr(data-language);
  }

  pre[data-language='javascript'] {
    font-size: 2rem;
  }
  ```

### Patch Changes

- Updated dependencies [[`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref])]:
  - @astrojs/prism@3.1.0

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`2cf116f80cb5e421ab5cc5eb4a654e7b78c1b8de`]([ref]) Thanks a contributor! - Removes deprecated APIs including `remarkShiki`, `remarkPrism`, `replaceCssVariables` and several unused types

- [[ref]]([ref]) [`374efcdff9625ca43309d89e3b9cfc9174351512`]([ref]) Thanks a contributor! - Updates Shiki syntax highlighting to lazily load shiki languages by default (only preloading `plaintext`). Additionally, the `createShikiHighlighter()` API now returns an asynchronous `highlight()` function due to this.

## 4.3.2

### Patch Changes

- [[ref]]([ref]) [`c585528f446ccca3d4c643f4af5d550b93c18902`]([ref]) Thanks a contributor! - This patch allows Shiki to use all of its reserved languages instead of the
  previous behavior of forcing unknown languages to plaintext.

## 4.3.1

### Patch Changes

- [[ref]]([ref]) [`19e42c368184013fc30d1e46753b9e9383bb2bdf`]([ref]) Thanks a contributor! - Fixes support for Shiki transformers that access the `meta` to conditionally perform transformations

## 4.3.0

### Minor Changes

- [[ref]]([ref]) [`c081adf998d30419fed97d8fccc11340cdc512e0`]([ref]) Thanks a contributor! - Allows passing any props to the `<Code />` component

- [[ref]]([ref]) [`5a9528741fa98d017b269c7e4f013058028bdc5d`]([ref]) Thanks a contributor! - Migrates `shikiji` to `shiki` 1.0

- [[ref]]([ref]) [`a31bbd7ff8f3ec62ee507f72d1d25140b82ffc18`]([ref]) Thanks a contributor! - Changes Astro's internal syntax highlighting to use rehype plugins instead of remark plugins. This provides better interoperability with other [rehype plugins](https://github.com/rehypejs/rehype/blob/main/doc/plugins.md#list-of-plugins) that deal with code blocks, in particular with third party syntax highlighting plugins and [`rehype-mermaid`](https://github.com/remcohaszing/rehype-mermaid).

  This may be a breaking change if you are currently using:
  - a remark plugin that relies on nodes of type `html`
  - a rehype plugin that depends on nodes of type `raw`.

  Please review your rendered code samples carefully, and if necessary, consider using a rehype plugin that deals with the generated `element` nodes instead. You can transform the AST of raw HTML strings, or alternatively use [`hast-util-to-html`](https://github.com/syntax-tree/hast-util-to-html) to get a string from a `raw` node.

## 4.2.1

### Patch Changes

- [[ref]]([ref]) [`44c957f893c6bf5f5b7c78301de7b21c5975584d`]([ref]) Thanks a contributor! - Fixes a bug where non-UTF-8 file names are not displayed when using relative paths in markdowns.

## 4.2.0

### Minor Changes

- [[ref]]([ref]) [`a505190933365268d48139a5f197a3cfb5570870`]([ref]) Thanks a contributor! - Fixes usage in browser environments by using subpath imports

### Patch Changes

- [[ref]]([ref]) [`53c69dcc82cdf4000aff13a6c11fffe19096cf45`]([ref]) Thanks a contributor! - Initializes internal `cwdUrlStr` variable lazily for performance, and workaround Rollup side-effect detection bug when building for non-Node runtimes

- [[ref]]([ref]) [`2f81cffa9da9db0e2802d303f94feaee8d2f54ec`]([ref]) Thanks a contributor! - Fixes a case where transformers wouldn't work on the `class` property

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`165cfc154be477337037185c32b308616d1ed6fa`]([ref]) Thanks a contributor! - Allows remark plugins to pass options specifying how images in `.md` files will be optimized

- [[ref]]([ref]) [`e9a72d9a91a3741566866bcaab11172cb0dc7d31`]([ref]) Thanks a contributor! - Adds a new `markdown.shikiConfig.transformers` config option. You can use this option to transform the Shikiji hast (AST format of the generated HTML) to customize the final HTML. Also updates Shikiji to the latest stable version.

  See [Shikiji's documentation](https://shikiji.netlify.app/guide/transformers) for more details about creating your own custom transformers, and [a list of common transformers](https://shikiji.netlify.app/packages/transformers) you can add directly to your project.

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`270c6cc27`]([ref]) Thanks a contributor! - Fixes an issue where this package could not be installed alongside Astro 4.0.

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`abf601233`]([ref]) Thanks a contributor! - Updates the unified, remark, and rehype dependencies to latest. Make sure to update your custom remark and rehype plugins as well to be compatible with the latest versions.

  **Potentially breaking change:** The default value of `markdown.remarkRehype.footnoteBackLabel` is changed from `"Back to content"` to `"Back to reference 1"`. See the `mdast-util-to-hast` [commit]([ref]) for more information.

- [[ref]]([ref]) [`c7953645e`]([ref]) Thanks a contributor! - Removes deprecated APIs. All Astro packages had been refactored to not use these APIs.

### Patch Changes

- [[ref]]([ref]) [`addb57c8e`]([ref]) Thanks a contributor! - Fixes `RemarkRehype` type's `handler` and `handlers` properties

## 4.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`abf601233`]([ref]) Thanks a contributor! - Updates the unified, remark, and rehype dependencies to latest. Make sure to update your custom remark and rehype plugins as well to be compatible with the latest versions.

  **Potentially breaking change:** The default value of `markdown.remarkRehype.footnoteBackLabel` is changed from `"Back to content"` to `"Back to reference 1"`. See the `mdast-util-to-hast` [commit]([ref]) for more information.

- [[ref]]([ref]) [`c7953645e`]([ref]) Thanks a contributor! - Removes deprecated APIs. All Astro packages had been refactored to not use these APIs.

### Patch Changes

- [[ref]]([ref]) [`addb57c8e`]([ref]) Thanks a contributor! - Fixes `RemarkRehype` type's `handler` and `handlers` properties

- Updated dependencies [[`abf601233`]([ref]), [`6201bbe96`]([ref]), [`cdabf6ef0`]([ref]), [`1c48ed286`]([ref]), [`37697a2c5`]([ref]), [`bd0c2e9ae`]([ref]), [`0fe3a7ed5`]([ref]), [`710be505c`]([ref]), [`153a5abb9`]([ref])]:
  - astro@4.0.0-beta.0

## 3.5.0

### Minor Changes

- [[ref]]([ref]) [`4537ecf0d`]([ref]) Thanks a contributor! - Exports `createShikiHighlighter` for low-level syntax highlighting usage

## 3.4.0

### Minor Changes

- [[ref]]([ref]) [`c5010aad3`]([ref]) Thanks a contributor! - Adds experimental support for multiple shiki themes with the new `markdown.shikiConfig.experimentalThemes` option.

## 3.3.0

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

## 3.2.1

### Patch Changes

- [[ref]]([ref]) [`21f482657`]([ref]) Thanks a contributor! - Remove `is:raw` from remark Shiki plugin

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - astro@3.2.3

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`d93987824`]([ref]) Thanks a contributor! - feat(markdown): Add support for `imageReference` paths when collecting images

- [[ref]]([ref]) [`7522bb491`]([ref]) Thanks a contributor! - Export `createMarkdownProcessor` and deprecate `renderMarkdown` API

### Patch Changes

- Updated dependencies [[`7522bb491`]([ref]), [`ecc65abbf`]([ref]), [`2c4fc878b`]([ref]), [`c92e0acd7`]([ref]), [`f95febf96`]([ref]), [`b85c8a78a`]([ref]), [`45364c345`]([ref])]:
  - astro@3.1.0

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`f3f62a5a2`]([ref]) Thanks a contributor! - Export remarkShiki and remarkPrism plugins

### Patch Changes

- Updated dependencies [[`f66053a1e`]([ref]), [`0fa483283`]([ref])]:
  - astro@3.0.11

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

### Patch Changes

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - @astrojs/prism@3.0.0
  - astro@3.0.0

## 3.0.0-rc.1

### Major Changes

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

## 3.0.0-beta.0

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - @astrojs/prism@3.0.0-beta.0
  - astro@3.0.0-beta.0

## 2.2.1

### Patch Changes

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref]), [`826e02890`]([ref])]:
  - astro@2.5.0
  - @astrojs/prism@2.1.2

## 2.2.0

### Minor Changes

- [[ref]]([ref]) [`49514e4ce`]([ref]) Thanks a contributor! - Upgrade shiki to v0.14.1. This updates the shiki theme colors and adds the theme name to the `pre` tag, e.g. `<pre class="astro-code github-dark">`.

### Patch Changes

- Updated dependencies [[`818252acd`]([ref]), [`80e3d4d3d`]([ref]), [`3326492b9`]([ref]), [`cac4a321e`]([ref]), [`831b67cdb`]([ref]), [`49514e4ce`]([ref]), [`0883fd487`]([ref])]:
  - astro@2.4.0

## 2.1.4

### Patch Changes

- [[ref]]([ref]) [`2511d58d5`]([ref]) Thanks a contributor! - Add support for using optimized and relative images in MDX files with `experimental.assets`

- Updated dependencies [[`8539eb164`]([ref]), [`a9c22994e`]([ref]), [`948a6d7be`]([ref])]:
  - astro@2.3.0

## 2.1.3

### Patch Changes

- [[ref]]([ref]) [`a1a4f45b5`]([ref]) Thanks a contributor! - Fix remote images in Markdown throwing errors when using `experimental.assets`

- Updated dependencies [[`489dd8d69`]([ref]), [`a1a4f45b5`]([ref]), [`a1108e037`]([ref]), [`8b88e4cf1`]([ref]), [`d54cbe413`]([ref]), [`4c347ab51`]([ref]), [`ff0430786`]([ref]), [`2f2e572e9`]([ref]), [`7116c021a`]([ref])]:
  - astro@2.2.0

## 2.1.2

### Patch Changes

- [[ref]]([ref]) [`7f7a8504b`]([ref]) Thanks a contributor! - Fix using optimized images in Markdown not working

- Updated dependencies [[`7f7a8504b`]([ref]), [`38e6ec21e`]([ref]), [`f42f47dc6`]([ref])]:
  - astro@2.1.5

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`90e5f87d0`]([ref]) Thanks a contributor! - Vendor `image-size` to fix CJS-related issues

- [[ref]]([ref]) [`f5fddafc2`]([ref]) Thanks a contributor! - Add a `validateOptions` hook to the Image Service API in order to set default options and validate the passed options

- Updated dependencies [[`04dddd783`]([ref]), [`ea9b3dd72`]([ref]), [`bf024cb34`]([ref]), [`22955b895`]([ref]), [`f413446a8`]([ref]), [`90e5f87d0`]([ref]), [`388190102`]([ref]), [`035c0c4df`]([ref]), [`f112c12b1`]([ref]), [`689884251`]([ref]), [`fa132e35c`]([ref]), [`f5fddafc2`]([ref]), [`283734525`]([ref]), [`66858f1f2`]([ref]), [`6c465e958`]([ref])]:
  - astro@2.1.4

## 2.1.0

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

- Updated dependencies [[`fec583909`]([ref]), [`b087b83fe`]([ref]), [`694918a56`]([ref]), [`a20610609`]([ref]), [`a4a74ab70`]([ref]), [`75921b3cd`]([ref]), [`afbbc4d5b`]([ref])]:
  - astro@2.1.0
  - @astrojs/prism@2.1.0

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`7abb1e905`]([ref]) Thanks a contributor! - Fix MDX heading IDs generation when using a frontmatter reference

- Updated dependencies [[`b53e0717b`]([ref]), [`60b32d585`]([ref]), [`883e0cc29`]([ref]), [`dabce6b8c`]([ref]), [`aedf23f85`]([ref])]:
  - astro@2.0.2

## 2.0.0

### Major Changes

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

- [[ref]]([ref]) [`16107b6a1`]([ref]) Thanks a contributor! - Drop support for legacy Astro-flavored Markdown

- [[ref]]([ref]) [`a9c292026`]([ref]) & [[ref]]([ref]) [`93e633922`]([ref]) Thanks a contributor! - Refine Markdown and MDX configuration options for ease-of-use.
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

- [[ref]]([ref]) [`52209ca2a`]([ref]) Thanks a contributor! - Baseline the experimental `contentCollections` flag. You're free to remove this from your astro config!

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  - experimental: { contentCollections: true }
  })

  ```

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

**Patch Changes**

- [[ref]]([ref]) [`12f65a4d5`]([ref]) Thanks a contributor! - fix shiki css class replace logic

- Updated dependencies [[`93e633922`]([ref]), [`16dc36a87`]([ref]), [`01f3f463b`]([ref]), [`e2019be6f`]([ref]), [`05caf445d`]([ref]), [`49ab4f231`]([ref]), [`a342a486c`]([ref]), [`8fb28648f`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ce5c5dbd4`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`259a539d7`]([ref]), [`f7aa1ec25`]([ref]), [`4987d6f44`]([ref]), [`304823811`]([ref]), [`302e0ef8f`]([ref]), [`55cea0a9d`]([ref]), [`dd56c1941`]([ref]), [`9963c6e4d`]([ref]), [`be901dc98`]([ref]), [`f6cf92b48`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`116d8835c`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`7325df412`]([ref]), [`16c7d0bfd`]([ref]), [`a9c292026`]([ref]), [`2a5786419`]([ref]), [`4a1cabfe6`]([ref]), [`a8d3e7924`]([ref]), [`fa8c131f8`]([ref]), [`64b8082e7`]([ref]), [`c4b0cb8bf`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`a3a7fc929`]([ref]), [`52209ca2a`]([ref]), [`5fd9208d4`]([ref]), [`5eba34fcc`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`5eba34fcc`]([ref]), [`2303f9514`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0
  - @astrojs/prism@2.0.0

## 2.0.0-beta.2

<details>
<summary>See changes in 2.0.0-beta.2</summary>

### Major Changes

- [[ref]]([ref]) [`16107b6a1`]([ref]) Thanks a contributor! - Drop support for legacy Astro-flavored Markdown

- [[ref]]([ref]) [`52209ca2a`]([ref]) Thanks a contributor! - Baseline the experimental `contentCollections` flag. You're free to remove this from your astro config!

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  - experimental: { contentCollections: true }
  })

  ```

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a peerDependency of integrations

  This marks `astro` as a peerDependency of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- [[ref]]([ref]) [`12f65a4d5`]([ref]) Thanks a contributor! - fix shiki css class replace logic

- Updated dependencies [[`01f3f463b`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`f7aa1ec25`]([ref]), [`302e0ef8f`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`4a1cabfe6`]([ref]), [`c4b0cb8bf`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`52209ca2a`]([ref]), [`2303f9514`]([ref])]:
  - astro@2.0.0-beta.2
  - @astrojs/prism@2.0.0-beta.0

</details>

## 2.0.0-beta.1

<details>
<summary>See changes in 2.0.0-beta.1</summary>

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

</details>

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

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

</details>

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`2c65b433b`]([ref]) Thanks a contributor! - Refactor and export `rehypeHeadingIds` plugin

  The `rehypeHeadingIds` plugin injects IDs for all headings in a Markdown document and can now also handle MDX inputs if needed. You can import and use this plugin if you need heading IDs to be injected _before_ other rehype plugins run.

### Patch Changes

- [[ref]]([ref]) [`853081d1c`]([ref]) Thanks a contributor! - Prevent relative image paths in `src/content/`

## 1.1.3

### Patch Changes

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Fix non-hoisted remark/rehype plugin loading

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

## 1.1.2

### Patch Changes

- [[ref]]([ref]) [`df54595a8`]([ref]) Thanks a contributor! - declare `hast-util-to-html` as a dependency

## 1.1.1

### Patch Changes

- [[ref]]([ref]) [`a2e8e76c3`]([ref]) Thanks a contributor! - Upgraded Shiki to v0.11.1

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`ac0321824`]([ref]) Thanks a contributor! - Add "extends" to markdown plugin config to preserve Astro defaults

* [[ref]]([ref]) [`839097c84`]([ref]) Thanks a contributor! - Makes remark-rehype options available in astro.config.mjs

## 1.1.0-next.0

### Minor Changes

- [[ref]]([ref]) [`ac0321824`]([ref]) Thanks a contributor! - Add "extends" to markdown plugin config to preserve Astro defaults

* [[ref]]([ref]) [`839097c84`]([ref]) Thanks a contributor! - Makes remark-rehype options available in astro.config.mjs

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

### Patch Changes

- Updated dependencies [[`04ad44563`]([ref])]:
  - @astrojs/prism@1.0.0

## 0.14.1

### Patch Changes

- [[ref]]([ref]) [`2675b8633`]([ref]) Thanks a contributor! - Support frontmatter injection for MD and MDX using remark and rehype plugins

* [[ref]]([ref]) [`471c6f784`]([ref]) Thanks a contributor! - Speed up internal markdown builds with new vite-plugin markdown

- [[ref]]([ref]) [`16034f0dd`]([ref]) Thanks a contributor! - Fix double-escaping of non-highlighted code blocks in Astro-flavored markdown

## 0.14.0

### Minor Changes

- [[ref]]([ref]) [`64432bcb8`]([ref]) Thanks a contributor! - Refactor `@astrojs/mdx` and `@astrojs/markdown-remark` to use `@astrojs/prism` instead of duplicating the code

### Patch Changes

- Updated dependencies [[`64432bcb8`]([ref])]:
  - @astrojs/prism@0.7.0

## 0.13.0

### Minor Changes

- [`ba11b3399`]([ref]) Thanks a contributor! - fixed generated slugs in markdown that ends with a dash

* [[ref]]([ref]) [`00fab4ce1`]([ref]) Thanks a contributor! - The use of components and JSX expressions in Markdown are no longer supported by default.

  For long term support, migrate to the `@astrojs/mdx` integration for MDX support (including `.mdx` pages!).

  Not ready to migrate to MDX? Add the legacy flag to your Astro config to re-enable the previous Markdown support.

  ```js
  // https://astro.build/config
  export default defineConfig({
    legacy: {
      astroFlavoredMarkdown: true,
    },
  });
  ```

- [[ref]]([ref]) [`6e27a5fdc`]([ref]) Thanks a contributor! - **BREAKING** Renamed Markdown utility function `getHeaders()` to `getHeadings()`.

### Patch Changes

- [[ref]]([ref]) [`399d7e269`]([ref]) Thanks a contributor! - Avoid parsing JSX, components, and Astro islands when using "plain" md mode. This brings `markdown.mode: 'md'` in-line with our docs description.

## 0.12.0

### Minor Changes

- [[ref]]([ref]) [`07fb544da`]([ref]) Thanks a contributor! - Remove unused ssr-utils file

### Patch Changes

- Updated dependencies [[`31f9c0bf0`]([ref])]:
  - @astrojs/prism@0.6.1

## 0.11.7

### Patch Changes

- [[ref]]([ref]) [`01a55467d`]([ref]) Thanks a contributor! - Add back missing ssr-utils.js file

## 0.11.6

### Patch Changes

- [[ref]]([ref]) [`ca45c0c27`]([ref]) Thanks a contributor! - Don't throw when Shiki doesn't recognize a language

- Updated dependencies [[`b48767985`]([ref])]:
  - @astrojs/prism@0.6.0

## 0.11.5

### Patch Changes

- [[ref]]([ref]) [`93e1020b1`]([ref]) Thanks a contributor! - Tooling: reintroduce smoke test across example projects

## 0.11.4

### Patch Changes

- Updated dependencies [[`1cc5b7890`]([ref])]:
  - @astrojs/prism@0.5.0

## 0.11.3

### Patch Changes

- [[ref]]([ref]) [`80c71c7c`]([ref]) Thanks a contributor! - Fix: HTML comments in markdown code blocks should not be wrapped in JS comments

* [[ref]]([ref]) [`fca58cfd`]([ref]) Thanks a contributor! - Fix: "vpath" import error when building for netlify edge

- [[ref]]([ref]) [`48e67fe0`]([ref]) Thanks a contributor! - Encodes ampersand characters in code blocks

* [[ref]]([ref]) [`05aa7244`]([ref]) Thanks a contributor! - Remove extra newlines around Markdown components

## 0.11.2

### Patch Changes

- [[ref]]([ref]) [`5c73f614`]([ref]) Thanks a contributor! - Fix remarkMdxish performance issue on huge sites

## 0.11.1

### Patch Changes

- [[ref]]([ref]) [`76fb01cf`]([ref]) Thanks a contributor! - Fix autolinking of URLs inside links

* [[ref]]([ref]) [`c549f161`]([ref]) Thanks a contributor! - Allow AlpineJS syntax extensions in Markdown

## 0.11.0

### Minor Changes

- [[ref]]([ref]) [`939fe159`]([ref]) Thanks a contributor! - Fix cases for JSX-like expressions in code blocks of headings

### Patch Changes

- [[ref]]([ref]) [`6c955ca6`]([ref]) Thanks a contributor! - Fix Markdown errors missing source filename

* [[ref]]([ref]) [`30578015`]([ref]) Thanks a contributor! - Fix: Allow self-closing tags in Markdown

## 0.10.2

### Patch Changes

- [[ref]]([ref]) [`119ecf8d`]([ref]) Thanks a contributor! - Fix components in markdown regressions

## 0.10.1

### Patch Changes

- [[ref]]([ref]) [`51db2b9b`]([ref]) Thanks a contributor! - Fix: markdown imports failing due to internal dependency issue

## 0.10.0

### Minor Changes

- [[ref]]([ref]) [`cfae9760`]([ref]) Thanks a contributor! - Significantly more stable behavior for "Markdown + Components" usage, which now handles component serialization much more similarly to MDX. Also supports switching between Components and Markdown without extra newlines, removes wrapping `<p>` tags from standalone components, and improves JSX expression handling.

## 0.9.4

### Patch Changes

- [[ref]]([ref]) [`8f8f05c1`]([ref]) Thanks a contributor! - Fixes regression in passing JS args to islands

## 0.9.3

### Patch Changes

- [[ref]]([ref]) [`de123b28`]([ref]) Thanks a contributor! - Removed `rehype-slug` in favor of our own implementation. The behavior of the slugging should remain the same

* [[ref]]([ref]) [`de123b28`]([ref]) Thanks a contributor! - Moved some type from `astro` to `@astrojs/markdown-remark`

## 0.9.2

### Patch Changes

- [[ref]]([ref]) [`9ba1f4f8`]([ref]) Thanks a contributor! - Fix JSX expression inconsistencies within markdown files

## 0.9.1

### Patch Changes

- [[ref]]([ref]) [`ef198ff8`]([ref]) Thanks a contributor! - shiki: Add `diff` symbol handling to disable `user-select` on `+`/`-` symbols.

## 0.9.0

### Minor Changes

- [`53162534`]([ref]) Thanks a contributor! - - Removed `renderMarkdownWithFrontmatter` because it wasn't being used
  - All options of `renderMarkdown` are now required — see the exported interface `AstroMarkdownOptions`
  - New types: RemarkPlugin, RehypePlugin and ShikiConfig

## 0.8.2

### Patch Changes

- [[ref]]([ref]) [`b835e285`]([ref]) Thanks a contributor! - Improved type checking

## 0.8.1

### Patch Changes

- [[ref]]([ref]) [`ad3c3916`]([ref]) Thanks a contributor! - Escape expressions when mode == 'md'

## 0.8.0

### Minor Changes

- [`e425f896`]([ref]) Thanks a contributor! - Update config options to respect [RFC0019](https://github.com/withastro/rfcs/blob/main/proposals/0019-config-finalization.md)

## 0.7.0

### Minor Changes

- [[ref]]([ref]) [`0a3d3e51`]([ref]) Thanks a contributor! - Change shiki to our default markdown syntax highlighter. This includes updates to all relevant starter projects that used Prism-specific styles.

### Patch Changes

- [[ref]]([ref]) [`d763ec18`]([ref]) Thanks a contributor! - Fix a shiki performance issue affecting large sites

- Updated dependencies [[`2db97f10`]([ref])]:
  - @astrojs/prism@0.4.1

## 0.7.0-next.1

### Patch Changes

- [[ref]]([ref]) [`d763ec18`]([ref]) Thanks a contributor! - Fix a shiki performance issue affecting large sites

- Updated dependencies [[`2db97f10`]([ref])]:
  - @astrojs/prism@0.4.1-next.0

## 0.7.0-next.0

### Minor Changes

- [[ref]]([ref]) [`0a3d3e51`]([ref]) Thanks a contributor! - Change shiki to our default markdown syntax highlighter. This includes updates to all relevant starter projects that used Prism-specific styles.

## 0.6.4

### Patch Changes

- [[ref]]([ref]) [`b2c37385`]([ref]) Thanks a contributor! - Changed `data-astro-raw` to `is:raw` internally

## 0.6.3

### Patch Changes

- [[ref]]([ref]) [`91765d79`]([ref]) Thanks a contributor! - Improve performance by optimizing calls to `getHighlighter`

## 0.6.2

### Patch Changes

- [[ref]]([ref]) [`9b7e2ab2`]([ref]) Thanks a contributor! - Fixed shiki to work with `{ "type": "module" }`

## 0.6.1

### Patch Changes

- [[ref]]([ref]) [`cfeaa941`]([ref]) Thanks a contributor! - Now you can use local plugins by passing a function instead of an `import`

* [[ref]]([ref]) [`2bc91543`]([ref]) Thanks a contributor! - Added the ability to use custom themes and langs with Shiki (`<Code />` and `@astrojs/markdown-remark`)

- [[ref]]([ref]) [`6fe1b027`]([ref]) Thanks a contributor! - Add Shiki as an alternative to Prism

* [[ref]]([ref]) [`2bc91543`]([ref]) Thanks a contributor! - Added `wrap` to Shiki config

- [[ref]]([ref]) [`d71c4620`]([ref]) Thanks a contributor! - Fixed curly braces inside Shiki codeblocks

## 0.6.1-next.2

### Patch Changes

- [[ref]]([ref]) [`d71c4620`]([ref]) Thanks a contributor! - Fixed curly braces inside Shiki codeblocks

## 0.6.1-next.1

### Patch Changes

- [[ref]]([ref]) [`cfeaa941`]([ref]) Thanks a contributor! - Now you can use local plugins by passing a function instead of an `import`

* [[ref]]([ref]) [`2bc91543`]([ref]) Thanks a contributor! - Added the ability to use custom themes and langs with Shiki (`<Code />` and `@astrojs/markdown-remark`)

- [[ref]]([ref]) [`2bc91543`]([ref]) Thanks a contributor! - Added `wrap` to Shiki config

## 0.6.1-next.0

### Patch Changes

- [[ref]]([ref]) [`6fe1b027`]([ref]) Thanks a contributor! - Add Shiki as an alternative to Prism

## 0.6.0

### Minor Changes

- [[ref]]([ref]) [`45cea6ae`]([ref]) Thanks a contributor! - Officially drop support for Node v12. The minimum supported version is now Node v14.15+,

### Patch Changes

- Updated dependencies [[`45cea6ae`]([ref])]:
  - @astrojs/prism@0.4.0

## 0.5.0

### Minor Changes

- 679d4395: - Upgraded dependencies
  - Replaced `remark-slug` with `rehype-slug` because [it was deprecated](https://github.com/remarkjs/remark-slug)
  - Replaced `@silvenon/remark-smartypants` with `remark-smartypants` because its name was changed
  - Disable **all** built-in plugins when custom remark and/or rehype plugins are added
  - Removed `remark-footnotes` because [`remark-gfm` now supports footnotes]([ref])
  - Re-added `remark-smartypants` and `rehype-slug` to the default plugins list

## 0.4.0

### Minor Changes

- e6aaeff5: Initial release.

### Patch Changes

- Updated dependencies [e6aaeff5]
  - @astrojs/prism@0.3.0

## 0.4.0-next.2

### Patch Changes

- 00d2b625: Move gray-matter to deps

## 0.4.0-next.1

### Patch Changes

- 7eaabbb0: Fix bug where code blocks would not be escaped properly

## 0.4.0-next.0

### Minor Changes

- d84bfe71: Adds prism support within the Markdown plugin.

### Patch Changes

- Updated dependencies [d84bfe71]
  - @astrojs/prism@0.3.0-next.0

## 0.3.1

### Patch Changes

- b03f8771: Fix parsing of an empty `<pre></pre>` tag in markdown files, which expected the pre tag to have a child
- b03f8771: Fix the importing of `unified` `Plugin` and `UnifiedPlugin` types

## 0.3.0

### Minor Changes

- 397d8f3d: Upgrade `@astrojs/markdown-support` dependencies. The `remark-rehype@9` upgrade enables accessible footnotes with `remark-footnotes`.

## 0.2.4

### Patch Changes

- a421329f: Fix the left-brace issue

## 0.2.3

### Patch Changes

- 460e625: Move remaining missing dependencies

## 0.2.2

### Patch Changes

- 7015356: Move rehype-raw to a dependency

## 0.2.1

### Patch Changes

- 70f0a09: Added remark-slug to default plugins

## 0.2.0

### Minor Changes

- d396943: Add support for [`remark`](https://github.com/remarkjs/remark#readme) and [`rehype`](https://github.com/rehypejs/rehype#readme) plugins for both `.md` pages and `.astro` pages using the [`<Markdown>`](/docs/guides/markdown-content.md) component.

  For example, the `astro.config.mjs` could be updated to include the following. [Read the Markdown documentation](/docs/guides/markdown-content.md) for more information.

  > **Note** Enabling custom `remarkPlugins` or `rehypePlugins` removes Astro's built-in support for [GitHub-flavored Markdown](https://github.github.com/gfm/) support, [Footnotes](https://github.com/remarkjs/remark-footnotes) syntax, [Smartypants](https://github.com/silvenon/remark-smartypants). You must explicitly add these plugins to your `astro.config.mjs` file, if desired.

  ```js
  export default {
    markdownOptions: {
      remarkPlugins: ['remark-slug', ['remark-autolink-headings', { behavior: 'prepend' }]],
      rehypePlugins: ['rehype-slug', ['rehype-autolink-headings', { behavior: 'prepend' }]],
    },
  };
  ```

### Patch Changes

- f83407e: Expose `html` to `Astro.fetchContent` ([ref])

## 0.1.2

### Patch Changes

- f9f2da4: Add repository key to all package.json

## 0.1.1

### Patch Changes

- 50e6f49: Fixes issues with using astro via the create script
