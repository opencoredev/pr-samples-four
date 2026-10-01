# @astrojs/markdown-satteri

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`3fd16ee`]([ref]) Thanks a contributor! - Fix syntax highlighting for fenced code blocks when raw HTML is enabled.

- [[ref]]([ref]) [`8358d59`]([ref]) Thanks a contributor! - Fixes `satteriHeadingIdsPlugin` sharing Slugger state across documents when reused as a user hast plugin, which caused headings with the same text in different posts to receive incorrect numeric suffixes

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`a548223`]([ref]) Thanks a contributor! - Fixes `<script>`/`<style>` rendering in MDX so that only literal content (including content injected by remark/rehype plugins) is treated as trusted markup. A dynamic value passed as a `<script>`/`<style>` child (e.g. `<script>{value}</script>`) is now escaped like any other element's content instead of being rendered raw. Use `set:html` to explicitly opt a dynamic value back into raw rendering.

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Adds MDX rendering to the `unified()` and `satteri()` processors.

  Both processors now compile `.mdx` files themselves. You still need to install `@astrojs/mdx` to add MDX support to your project.

### Patch Changes

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0

## 0.3.8

### Patch Changes

- [[ref]]([ref]) [`0762a83`]([ref]) Thanks a contributor! - Fixes Sätteri processor option types to accept all plugin entries supported by Sätteri v0.10.3.

- [[ref]]([ref]) [`0c99615`]([ref]) Thanks a contributor! - Fixes the editor tooltip for `smartPunctuation` claiming it defaults to `false` when Astro enables it by default.

## 0.3.7

### Patch Changes

- [[ref]]([ref]) [`bc171af`]([ref]) Thanks a contributor! - Updates Sätteri processor to v0.10.3. See [its changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md#0103--2026-08-19) for details on bugs fixed and features added.

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4

## 0.3.6

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3

## 0.3.5

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2

## 0.3.4

### Patch Changes

- [[ref]]([ref]) [`64b0d66`]([ref]) Thanks a contributor! - Fixes custom `pre` components not applying to syntax-highlighted code blocks when using the Sätteri Markdown processor with MDX.

## 0.3.3

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1

## 0.3.2

### Patch Changes

- [[ref]]([ref]) [`3b5e994`]([ref]) Thanks a contributor! - Fixes headings being listed twice in a page's `headings` metadata when an integration (such as Starlight) assigns heading IDs with its own heading pass before adding anchor links

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`7e7ab87`]([ref]) Thanks a contributor! - Updates `satteri` to `0.9.0`. See the [Sätteri changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md) for details.

- [[ref]]([ref]) [`ff7b718`]([ref]) Thanks a contributor! - Adds support for [modifying frontmatter programmatically](https://docs.astro.build/en/guides/markdown-content/#modifying-frontmatter-programmatically) with the default Markdown processor.

  A Sätteri plugin can now read and mutate `ctx.data.astro.frontmatter`, and Astro uses the result as the page's frontmatter, in both Markdown and MDX.

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 0.3.1-beta.2

### Patch Changes

- [[ref]]([ref]) [`7e7ab87`]([ref]) Thanks a contributor! - Updates `satteri` to `0.9.0`. See the [Sätteri changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md) for details.

## 0.3.1-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 0.3.0-alpha.0

### Minor Changes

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

## 0.3.0

### Minor Changes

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

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`9a93d68`]([ref]) Thanks a contributor! - Updates Sätteri processor to v0.8.0. See [its changelog](https://github.com/bruits/satteri/blob/main/packages/satteri/CHANGELOG.md#080--2026-06-03) for details on bugs fixed and features added.

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`eeb064c`]([ref]) Thanks a contributor! - Fixes missing provenance information on the publish

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`f732f3c`]([ref]) Thanks a contributor! - Adds `@astrojs/markdown-satteri`, a Markdown processor based on [Sätteri](https://satteri.bruits.org), a fast Markdown pipeline written in Rust.

  Sätteri is much faster than the default Remark-based processor, and supports a wide range of Markdown features out of the box, without requiring additional plugins. In the future, we plan to make this the default Markdown processor in Astro.

  ```sh
  npm install @astrojs/markdown-satteri
  ```

  ```js
  // astro.config.mjs
  import { satteri } from '@astrojs/markdown-satteri';

  export default defineConfig({
    markdown: {
      processor: satteri(),
    },
  });
  ```

  Note that this processor currently does not support Prism syntax highlighting, and require using `syntaxHighlight: 'shiki'` or disabling syntax highlighting altogether for now.

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0
