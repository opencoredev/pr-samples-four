# @astrojs/rss

## 4.0.19

### Patch Changes

- [[ref]]([ref]) [`fbcfa03`]([ref]) Thanks a contributor! - Hardens RSS feed generation by escaping the `source` and `enclosure` item fields. These fields are now serialized as structured XML values, ensuring that special characters in values like `source.title` and `enclosure.type` are always treated as text rather than markup, consistent with how other feed fields are handled.

## 4.0.18

### Patch Changes

- [[ref]]([ref]) [`fdd2c5a`]([ref]) Thanks a contributor! - Unpin `fast-xml-parser` to `^5.5.7` to resolve entity expansion CVEs

## 4.0.17

### Patch Changes

- [[ref]]([ref]) [`8d3f3aa`]([ref]) Thanks a contributor! - Pin `fast-xml-parser` to 5.4.1 in order to fix an upstream bug

## 4.0.16

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`0ff51df`]([ref]) Thanks a contributor! - Updates usage of zod to own dependency rather than relying on `astro/zod`

- [[ref]]([ref]) [`413b0f7`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates `fast-xml-parser` to v5.3.6

- [[ref]]([ref]) [`daf41c6`]([ref]) Thanks a contributor! - Updates validation to use Zod v4

- [[ref]]([ref]) [`14252b2`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates zod to v4

## 4.0.15-beta.4

### Patch Changes

- [[ref]]([ref]) [`413b0f7`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates `fast-xml-parser` to v5.3.6

## 4.0.15-beta.3

### Patch Changes

- [[ref]]([ref]) [`14252b2`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates zod to v4

## 4.0.15-beta.2

### Patch Changes

- [[ref]]([ref]) [`daf41c6`]([ref]) Thanks a contributor! - Updates validation to use Zod v4

## 4.0.15-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 4.0.15-alpha.0

### Patch Changes

- [[ref]]([ref]) [`0ff51df`]([ref]) Thanks a contributor! - Updates usage of zod to own dependency rather than relying on `astro/zod`

## 4.0.15

### Patch Changes

- [[ref]]([ref]) [`d8e64ef`]([ref]) Thanks a contributor! - Fixes the links to Astro Docs so that they match the current docs structure.

## 4.0.14

### Patch Changes

- [[ref]]([ref]) [`e1dd377`]([ref]) Thanks a contributor! - Removes `picocolors` as dependency in favor of the fork `piccolore`.

## 4.0.13

### Patch Changes

- [[ref]]([ref]) [`7b45c65`]([ref]) Thanks a contributor! - Reduces terminal text styling dependency size by switching from `kleur` to `picocolors`

## 4.0.12

### Patch Changes

- [[ref]]([ref]) [`c947c28`]([ref]) Thanks a contributor! - Fixes a missing type attribute when providing a XSLT stylesheet

## 4.0.11

### Patch Changes

- [[ref]]([ref]) [`ebe2aa9`]([ref]) Thanks a contributor! - Revert incorrect Content-Type header applied for RSS XML file

## 4.0.10

### Patch Changes

- [[ref]]([ref]) [`5b9b618`]([ref]) Thanks a contributor! - Sends the standard RSS content type response header, with UTF-8 charset

## 4.0.9

### Patch Changes

- [[ref]]([ref]) [`925cff3`]([ref]) Thanks a contributor! - Improves README configuration reference.

## 4.0.8

### Patch Changes

- [[ref]]([ref]) [`50dd88b`]([ref]) Thanks a contributor! - Fixes an error that occurred when the optional `pubDate` property was missing in an item.

- [[ref]]([ref]) [`50dd88b`]([ref]) Thanks a contributor! - Fixes an error where docs incorrectly stated the `title`, `link` and `pubDate` properties of RSS items was required.

## 4.0.7

### Patch Changes

- [[ref]]([ref]) [`8ce66f2`]([ref]) Thanks a contributor! - Fixes an issue where the `pagesGlobToRssItems` returned an incorrect type for `items`

## 4.0.6

### Patch Changes

- [[ref]]([ref]) [`841df1f`]([ref]) Thanks a contributor! - Fixes an issue where trailing slash is not removed even if the `trailingSlash` option is set to `false`.

## 4.0.5

### Patch Changes

- [[ref]]([ref]) [`8b8f26fdf2af2a769f4846bdaaf4cf6b30f9e37c`]([ref]) Thanks a contributor! - Allows `enclosure' to have a length of 0

## 4.0.4

### Patch Changes

- [[ref]]([ref]) [`457e8b6422704ba23347c766a8bb9c101c2aba0b`]([ref]) Thanks a contributor! - Restores `rssSchema` to a zod object

## 4.0.3

### Patch Changes

- [[ref]]([ref]) [`7356336d18c916804001bdf64bff5445d82baceb`]([ref]) Thanks a contributor! - Fixes `rssSchema` definition to allow calling standard zod object methods (like `extend`)

## 4.0.2

### Patch Changes

- [[ref]]([ref]) [`24663c9695385fed9ece57bf4aecdca3a8581e70`]([ref]) Thanks a contributor! - Fixes the RSS schema to make the `title` optional if the description is already provided. It also makes `pubDate` and `link` optional, as specified in the RSS specification.

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`edfae50e6`]([ref]) Thanks a contributor! - Improves the `@astrojs/rss` error message thrown when the object passed to the `items` property is missing any of the three required keys or if one of those keys is mistyped.

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`153a5abb9`]([ref]) Thanks a contributor! - Removes the deprecated (in v3.0) `drafts` option as the feature is deprecated in Astro 3.0

## 4.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`153a5abb9`]([ref]) Thanks a contributor! - Removes the `drafts` option as the feature is deprecated in Astro 3.0

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`cb95aa5f8`]([ref]) Thanks a contributor! - Update the `rss()` default export to return a `Response` instead of a simple object, which is deprecated in Astro 3.0. If you were directly returning the `rss()` result from an endpoint before, this breaking change should not affect you.

  You can also import `getRssString()` to get the RSS string directly and use it to return your own Response:

  ```ts
  // src/pages/rss.xml.js
  import { getRssString } from '@astrojs/rss';

  export async function get(context) {
    const rssString = await getRssString({
      title: 'Buzz’s Blog',
      ...
    });

    return new Response(rssString, {
      headers: {
        'Content-Type': 'application/xml',
      },
    });
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`732111cdc`]([ref]) Thanks a contributor! - Deprecate the `markdown.drafts` configuration option.

  If you'd like to create draft pages that are visible in dev but not in production, you can [migrate to content collections](https://docs.astro.build/en/guides/content-collections/#migrating-from-file-based-routing) and [manually filter out pages](https://docs.astro.build/en/guides/content-collections/#filtering-collection-queries) with the `draft: true` frontmatter property instead.

## 3.0.0-rc.2

### Major Changes

- [[ref]]([ref]) [`cb95aa5f8`]([ref]) Thanks a contributor! - Update the `rss()` default export to return a `Response` instead of a simple object, which is deprecated in Astro 3.0. If you were directly returning the `rss()` result from an endpoint before, this breaking change should not affect you.

  You can also import `getRssString()` to get the RSS string directly and use it to return your own Response:

  ```ts
  // src/pages/rss.xml.js
  import { getRssString } from '@astrojs/rss';

  export async function get(context) {
    const rssString = await getRssString({
      title: 'Buzz’s Blog',
      ...
    });

    return new Response(rssString, {
      headers: {
        'Content-Type': 'application/xml',
      },
    });
  }
  ```

## 3.0.0-rc.1

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- [[ref]]([ref]) [`732111cdc`]([ref]) Thanks a contributor! - Deprecate the `markdown.drafts` configuration option.

  If you'd like to create draft pages that are visible in dev but not in production, you can [migrate to content collections](https://docs.astro.build/en/guides/content-collections/#migrating-from-file-based-routing) and [manually filter out pages](https://docs.astro.build/en/guides/content-collections/#filtering-collection-queries) with the `draft: true` frontmatter property instead.

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 2.4.4

### Patch Changes

- [[ref]]([ref]) [`51028f85c`]([ref]) Thanks a contributor! - Add URL to RSSOptions.site type

## 2.4.3

### Patch Changes

- [[ref]]([ref]) [`e17ed0727`]([ref]) Thanks a contributor! - exposes RSSFeedItem type

## 2.4.2

### Patch Changes

- [[ref]]([ref]) [`a37e67b52`]([ref]) Thanks a contributor! - Fix pubDate schema transformation

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

## 2.4.1

### Patch Changes

- [[ref]]([ref]) [`b5482cee2`]([ref]) Thanks a contributor! - Fix: remove accidental stripping of trailing `/1/` on canonical URLs

## 2.4.0

### Minor Changes

- [[ref]]([ref]) [`4ea716e56`]([ref]) Thanks a contributor! - Added extra elements to the RSS items, including categories and enclosure

## 2.3.2

### Patch Changes

- [[ref]]([ref]) [`b1b9b1390`]([ref]) Thanks a contributor! - Fixes `RSSOptions` type error when using `strictest` TypeScript tsconfig

## 2.3.1

### Patch Changes

- [[ref]]([ref]) [`400ef26c9`]([ref]) Thanks a contributor! - Preserve self-closing tags in `customData` option

## 2.3.0

### Minor Changes

- [[ref]]([ref]) [`2e362042c`]([ref]) Thanks a contributor! - Added `trailingSlash` option to control whether or not the emitted URLs should have trailing slashes.

  ```js
  import rss from '@astrojs/rss';

  export const get = () =>
    rss({
      trailingSlash: false,
    });
  ```

  By passing `false`, the emitted links won't have trailing slashes.

## 2.2.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`dbffee4e3`]([ref]) Thanks a contributor! - Improve RSS schema errors with additional property name context

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`81dce94f2`]([ref]) Thanks a contributor! - Update RSS config for readability and consistency with Astro 2.0.
  - **Migration - `import.meta.glob()` handling**

    We have deprecated `items: import.meta.glob(...)` handling in favor of a separate `pagesGlobToRssItems()` helper. This simplifies our `items` configuration option to accept a single type, without losing existing functionality.

    If you rely on our `import.meta.glob()` handling, we suggest adding the `pagesGlobToRssItems()` wrapper to your RSS config:

    ```diff
    // src/pages/rss.xml.js
    import rss, {
    +  pagesGlobToRssItems
    } from '@astrojs/rss';

    export function get(context) {
      return rss({
    +    items: pagesGlobToRssItems(
          import.meta.glob('./blog/*.{md,mdx}'),
    +    ),
      });
    }
    ```

  - **New `rssSchema` for content collections**

    `@astrojs/rss` now exposes an `rssSchema` for use with content collections. This ensures all RSS feed properties are present in your frontmatter:

    ```ts
    import { defineCollection } from 'astro:content';
    import { rssSchema } from '@astrojs/rss';

    const blog = defineCollection({
      schema: rssSchema,
    });

    export const collections = { blog };
    ```

## 2.1.0-beta.0

<details>
<summary>See changes in 2.1.0-beta.0</summary>

### Minor Changes

- [[ref]]([ref]) [`81dce94f2`]([ref]) Thanks a contributor! - Update RSS config for readability and consistency with Astro 2.0.
  - **Migration - `import.meta.glob()` handling**

    We have deprecated `items: import.meta.glob(...)` handling in favor of a separate `pagesGlobToRssItems()` helper. This simplifies our `items` configuration option to accept a single type, without losing existing functionality.

    If you rely on our `import.meta.glob()` handling, we suggest adding the `pagesGlobToRssItems()` wrapper to your RSS config:

    ```diff
    // src/pages/rss.xml.js
    import rss, {
    +  pagesGlobToRssItems
    } from '@astrojs/rss';

    export function get(context) {
      return rss({
    +    items: pagesGlobToRssItems(
          import.meta.glob('./blog/*.{md,mdx}'),
    +    ),
      });
    }
    ```

  - **New `rssSchema` for content collections**

    `@astrojs/rss` now exposes an `rssSchema` for use with content collections. This ensures all RSS feed properties are present in your frontmatter:

    ```ts
    import { defineCollection } from 'astro:content';
    import { rssSchema } from '@astrojs/rss';

    const blog = defineCollection({
      schema: rssSchema,
    });

    export const collections = { blog };
    ```

</details>

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`68c20be66`]([ref]) Thanks a contributor! - Filter out draft in RSS generation

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`c4155daea`]([ref]) Thanks a contributor! - Fix missing type-attribute in xml-stylesheet

## 1.2.0

### Minor Changes

- [`c76e1c810`]([ref]) Thanks a contributor! - Fixes a bug that prevented an item’s `customData` from being included.

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`081e0a9d2`]([ref]) Thanks a contributor! - Added the ability for users to include the full content of their posts/items in each RSS feed entry
  via the new `content` key on the `RSSFeedItem` model.

### Patch Changes

- [[ref]]([ref]) [`fe0da0185`]([ref]) Thanks a contributor! - Generate RSS feed with proper XML escaping

## 1.0.3

### Patch Changes

- [[ref]]([ref]) [`4a8a346ca`]([ref]) Thanks a contributor! - Add support for markdown files with the following extensions:
  - `.markdown`
  - `.mdown`
  - `.mkdn`
  - `.mkd`
  - `.mdwn`

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Remove path-browserify dependency

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`6e1d62fe2`]([ref]) Thanks a contributor! - Fix globs for homepage route

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`57e529e4c`]([ref]) Thanks a contributor! - Throw the error when 'site' option is missing

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`cd2dbfedb`]([ref]) Thanks a contributor! - Adds error messages for missing required fields

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`0efaf110`]([ref]) Thanks a contributor! - Change the optional "canonicalUrl" argument to a required "site" argument. This fixes problems with import.meta.env.SITE. If you want to use your project's "site" field for your RSS feeds, set site: import.meta.env.SITE in the rss function options

## 0.1.1

### Patch Changes

- [`1032e450`]([ref]) Thanks a contributor! - Introduce new @astrojs/rss package for RSS feed generation! This also adds a new global env variable for your project's configured "site": import.meta.env.SITE. This is consumed by the RSS feed helper to generate the correct canonical URL.
