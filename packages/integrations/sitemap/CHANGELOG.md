# @astrojs/sitemap

## 3.7.4

### Patch Changes

- [[ref]]([ref]) [`52d3f56`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes the sitemap outputting a URL with an empty path for the homepage (e.g. `https://example.com` instead of `https://example.com/`) when `trailingSlash` is set to `"never"` or `build.format` is set to `"file"`

## 3.7.3

### Patch Changes

- [[ref]]([ref]) [`783c4a6`]([ref]) Thanks a contributor! - Improves `<lastmod>` accuracy in the sitemap index. Each `<sitemap>` entry in `sitemap-index.xml` is now stamped with the most recent `lastmod` of the URLs in the child sitemap it points to, instead of repeating a single global date on every entry. When a child sitemap has no per-URL `lastmod`, the entry falls back to the `lastmod` option as before. This gives search engines a per-file freshness signal, so they can tell which child sitemaps actually changed without refetching all of them.

## 3.7.2

### Patch Changes

- [[ref]]([ref]) [`babf57f`]([ref]) Thanks a contributor! - Fixes i18n fallback pages missing from the generated sitemap when using `fallbackType: 'rewrite'`.

## 3.7.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`0ff51df`]([ref]) Thanks a contributor! - Updates usage of zod to own dependency rather than relying on `astro/zod`

- [[ref]]([ref]) [`f125a73`]([ref]) Thanks a contributor! - Updates how routes are retrieved to avoid relying on a deprecated API

- [[ref]]([ref]) [`14252b2`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates zod to v4

## 3.6.1-beta.3

### Patch Changes

- [[ref]]([ref]) [`14252b2`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates zod to v4

## 3.6.1-beta.2

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 3.6.1-alpha.1

### Patch Changes

- [[ref]]([ref]) [`f125a73`]([ref]) Thanks a contributor! - Updates how routes are retrieved to avoid relying on a deprecated API

## 3.6.1-alpha.0

### Patch Changes

- [[ref]]([ref]) [`0ff51df`]([ref]) Thanks a contributor! - Updates usage of zod to own dependency rather than relying on `astro/zod`

## 3.7.0

### Minor Changes

- [[ref]]([ref]) [`4296373`]([ref]) Thanks a contributor! - Adds the ability to split sitemap generation into chunks based on customizable logic. This allows for better management of large sitemaps and improved performance. The new `chunks` option in the sitemap configuration allows users to define functions that categorize sitemap items into different chunks. Each chunk is then written to a separate sitemap file.

  ```
  integrations: [
    sitemap({
      serialize(item) { th
        return item
      },
      chunks: { // this property will be treated last on the configuration
        'blog': (item) => {  // will produce a sitemap file with `blog` name (sitemap-blog-0.xml)
          if (/blog/.test(item.url)) { // filter path that will be included in this specific sitemap file
            item.changefreq = 'weekly';
            item.lastmod = new Date();
            item.priority = 0.9; // define specific properties for this filtered path
            return item;
          }
        },
        'glossary': (item) => {
          if (/glossary/.test(item.url)) {
            item.changefreq = 'weekly';
            item.lastmod = new Date();
            item.priority = 0.7;
            return item;
          }
        }

        // the rest of the path will be stored in `sitemap-pages.0.xml`
      },
    }),
  ],

  ```

## 3.6.1

### Patch Changes

- [[ref]]([ref]) [`dd06779`]([ref]) Thanks a contributor! - Updates how routes are retrieved to avoid relying on a deprecated API

## 3.6.0

### Minor Changes

- [[ref]]([ref]) [`bedc31b`]([ref]) Thanks a contributor! - Adds a new configuration option `namespaces` for more control over XML namespaces used in sitemap generation

  Excluding unused namespaces can help create cleaner, more focused sitemaps that are faster for search engines to parse and use less bandwidth. If your site doesn't have news content, videos, or multiple languages, you can exclude those namespaces to reduce XML bloat.

  The `namespaces` option allows you to configure `news`, `xhtml`, `image`, and `video` namespaces independently. All namespaces are enabled by default for backward compatibility and no change to existing projects is necessary. But now, you can choose to streamline your XML and avoid unnecessary code.

  For example, to exclude the video namespace from your sitemap, set `video: false` in your configuration:

  ```
  // astro.config.mjs
  import { sitemap } from '@astrojs/sitemap';

  export default {
    integrations: [
      sitemap({
        namespaces: {
          video: false,
          // other namespaces remain enabled by default
        }
      })
    ]
  };
  ```

  The generated XML will not include the `xmlns:video` namespace:

  ```
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
    xmlns:xhtml="http://www.w3.org/1999/xhtml"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  >
    <!-- ... -->
  </urlset>
  ```

## 3.5.1

### Patch Changes

- [[ref]]([ref]) [`896886c`]([ref]) Thanks a contributor! - Fixes the issue with the option `lastmod` where if it is defined it applies correctly to `<url>` entries in each `sitemap-${i}.xml` file but not the `<sitemap>` entries in the root `sitemap-index.xml` file.

## 3.5.0

### Minor Changes

- [[ref]]([ref]) [`5824b32`]([ref]) Thanks a contributor! - Adds a `customSitemaps` option to include extra sitemaps in the `sitemap-index.xml` file generated by Astro.

  This is useful for multi-framework setups on the same domain as your Astro site (`example.com`), such as a blog at `example.com/blog` whose sitemap is generated by another framework.

  The following example shows configuring your Astro site to include sitemaps for an externally-generated blog and help center along with the generated sitemap entries in `sitemap-index.xml`:

  Example:

  ```js
  import { defineConfig } from 'astro/config';
  import sitemap from '@astrojs/sitemap';

  export default defineConfig({
    site: 'https://example.com',
    integrations: [
      sitemap({
        customSitemaps: [
          'https://example.com/blog/sitemap.xml',
          'https://example.com/helpcenter/sitemap.xml',
        ],
      }),
    ],
  });
  ```

  Learn more in the [`@astrojs/sitemap` configuration documentation](https://docs.astro.build/en/guides/integrations-guide/sitemap/#configuration).

## 3.4.2

### Patch Changes

- [[ref]]([ref]) [`2309ada`]([ref]) Thanks a contributor! - Upgrades zod

## 3.4.1

### Patch Changes

- [[ref]]([ref]) [`8a1e849`]([ref]) Thanks a contributor! - Uncaught errors in the `filter` method will now bubble, causing the astro build to fail.

## 3.4.0

### Minor Changes

- [[ref]]([ref]) [`90293de`]([ref]) Thanks a contributor! - Customize the filenames of sitemap XML files generated by the `@astro/sitemap` integration by setting `filenameBase` in the integration configuration settings. This may be useful when deploying an Astro site at a path on a domain with preexisting sitemap files.

  Generated sitemap files will appear at `/sitemap-0.xml` and `/sitemap-index.xml` by default, which may conflict with preexisting files. Set `filenameBase` to a custom value to avoid that if so:

  ```js
  import { defineConfig } from 'astro/config';
  import sitemap from '@astrojs/sitemap';

  export default defineConfig({
    site: 'https://example.com',
    integrations: [
      sitemap({
        filenameBase: 'astronomy-sitemap',
      }),
    ],
  });
  ```

  This will yield sitemap and index files as `https://example.com/astronomy-sitemap-0.xml` and `https://example.com/astronomy-sitemap-index.xml`.

## 3.3.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 3.3.0

### Minor Changes

- [[ref]]([ref]) [`91c9503`]([ref]) Thanks a contributor! - Add support for XSL in sitemap-index.xml

## 3.2.1

### Patch Changes

- [[ref]]([ref]) [`07754f5`]([ref]) Thanks a contributor! - Adds missing `xslURL` property to `SitemapOptions` type.

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`fbe1bc5`]([ref]) Thanks a contributor! - Adds new `xslURL` option to enable styling of sitemaps

## 3.1.6

### Patch Changes

- [[ref]]([ref]) [`7d59750`]([ref]) Thanks a contributor! - Refactor to use Astro's integration logger for logging

## 3.1.5

### Patch Changes

- [[ref]]([ref]) [`cefeadf`]([ref]) Thanks a contributor! - Fixes false positives for status code routes like `404` and `500` when generating sitemaps.

## 3.1.4

### Patch Changes

- [[ref]]([ref]) [`0e22462d1534afc8f7bb6782f86db680c7a5f245`]([ref]) Thanks a contributor! - Fixes an issue where the root url does not follow the `trailingSlash` config option

## 3.1.3

### Patch Changes

- [[ref]]([ref]) [`1ce22881c657becf0397b83ac393fb5d2399104c`]([ref]) Thanks a contributor! - Improves performance when generating the sitemap data

## 3.1.2

### Patch Changes

- [[ref]]([ref]) [`5f7e9c47e01116f6ec74b33770f480404680956a`]([ref]) Thanks a contributor! - Fixes an issue where the base path is missing in `sitemap-index.xml`.

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`6343f6a438d790fa16a0dd268f4a51def4fa0f33`]([ref]) Thanks a contributor! - Revert [ref]

  The feature to customize the file name of the sitemap was reverted due to some internal issues with one of the dependencies. With a non-deterministic behaviour, the sitemap file was sometime emitted with incorrect syntax.

- [[ref]]([ref]) [`ec7d2ebbd96b8c2dfdadaf076bbf7953007536ed`]([ref]) Thanks a contributor! - Fixes URL generation for routes that rest parameters and start with `/`

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`9b78c992750cdb99c40a89a00ea2a0d1c00877d7`]([ref]) Thanks a contributor! - Adds a new configuration option `prefix` that allows you to change the default `sitemap-*.xml` file name.

  By default, running `astro build` creates both `sitemap-index.xml` and `sitemap-0.xml` in your output directory.

  To change the names of these files (e.g. to `astrosite-index.xml` and `astrosite-0.xml`), set the `prefix` option in your `sitemap` integration configuration:

  ```
  import { defineConfig } from 'astro/config';
  import sitemap from '@astrojs/sitemap';
  export default defineConfig({
    site: 'https://example.com',
    integrations: [
      sitemap({
        prefix: 'astrosite-',
      }),
    ],
  });
  ```

  This option is useful when Google Search Console is unable to fetch your default sitemap files, but can read renamed files.

## 3.0.5

### Patch Changes

- [[ref]]([ref]) [`b325fada567892b63ecae87c1ff845c8514457ba`]([ref]) Thanks a contributor! - Fixes generated URLs when using a `base` with a SSR adapter

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`35cd810f0`]([ref]) Thanks a contributor! - Upgrades Zod to 3.22.4

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`10b103820`]([ref]) Thanks a contributor! - Display output directory in the sitemap build result

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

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

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`bee284cb7`]([ref]) Thanks a contributor! - docs: fix github search link in README.md

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`77ffcc8f8`]([ref]) Thanks a contributor! - Ensure nested 404 and 500 pages are always excluded

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`dd931a780`]([ref]) Thanks a contributor! - Sitemap only includes `page` routes (generated by `.astro` files) rather than all routes (pages, endpoints, or redirects). This behavior matches our existing documentation, but is a breaking change nonetheless.

### Patch Changes

- [[ref]]([ref]) [`dd931a780`]([ref]) Thanks a contributor! - Ensure trailing slash is only added to page routes

## 1.4.0

### Minor Changes

- [[ref]]([ref]) [`c258492b7`]([ref]) Thanks a contributor! - Ensure sitemap only excludes numerical pages matching `/404` and `/500` exactly

## 1.3.3

### Patch Changes

- [[ref]]([ref]) [`dff0d0dda`]([ref]) Thanks a contributor! - Fix sitemap does not filter pages

## 1.3.2

### Patch Changes

- [[ref]]([ref]) [`6ca3b5a9e`]([ref]) Thanks a contributor! - exported enum type to support typescript > 5.0

## 1.3.1

### Patch Changes

- [[ref]]([ref]) [`1b90a7a5d`]([ref]) Thanks a contributor! - Fix generation for static dynamic routes

## 1.3.0

### Minor Changes

- [[ref]]([ref]) [`ad907196c`]([ref]) Thanks a contributor! - Adds support to SSR routes to sitemap generation.

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`1ec1df126`]([ref]) Thanks a contributor! - Fix sitemap generation with a base path

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`4fcefa34f`]([ref]) Thanks a contributor! - update `ChangeFreq` to support typescript configurations with string literal or predefined value.

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`1c7eef308`]([ref]) Thanks a contributor! - Update READMEs for consistency

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`6fd161d76`]([ref]) Thanks a contributor! - New `output` configuration option

  This change introduces a new "output target" configuration option (`output`). Setting the output target lets you decide the format of your final build, either:
  - `"static"` (default): A static site. Your final build will be a collection of static assets (HTML, CSS, JS) that you can deploy to any static site host.
  - `"server"`: A dynamic server application. Your final build will be an application that will run in a hosted server environment, generating HTML dynamically for different requests.

  If `output` is omitted from your config, the default value `"static"` will be used.

  When using the `"server"` output target, you must also include a runtime adapter via the `adapter` configuration. An adapter will _adapt_ your final build to run on the deployed platform of your choice (Netlify, Vercel, Node.js, Deno, etc).

  To migrate: No action is required for most users. If you currently define an `adapter`, you will also need to add `output: 'server'` to your config file to make it explicit that you are building a server. Here is an example of what that change would look like for someone deploying to Netlify:

  ```diff
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify/functions';

  export default defineConfig({
    adapter: netlify(),
  + output: 'server',
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`b37d7078a`]([ref]) Thanks a contributor! - Update README to reflect `@astrojs/sitemap@0.2.0` changes

* [[ref]]([ref]) [`ef9c4152b`]([ref]) Thanks a contributor! - [READMEs] removed "experimental" from astro add instructions

## 0.2.6

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.2.5

### Patch Changes

- [[ref]]([ref]) [`1f9e4857`]([ref]) Thanks a contributor! - Small README fixes

* [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

## 0.2.4

### Patch Changes

- [[ref]]([ref]) [`8045c8ad`]([ref]) Thanks a contributor! - Update READMEs

## 0.2.3

### Patch Changes

- [[ref]]([ref]) [`52f75369`]([ref]) Thanks a contributor! - fix: if `serialize` function returns `undefined` for the passed entry, such entry will be excluded from sitemap

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`3f8ee70e`]([ref]) Thanks a contributor! - Add warning log for sitemap + SSR adapter, with suggestion to use customPages configuration option

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`2ff11df4`]([ref]) Thanks a contributor! - Fixes the last build

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`1031c06f`]([ref]) Thanks a contributor! - # Key features
  - Split up your large sitemap into multiple sitemaps by custom limit.
  - Ability to add sitemap specific attributes such as `lastmod` etc.
  - Final output customization via JS function.
  - Localization support.
  - Reliability: all config options are validated.

  ## Important changes

  The integration always generates at least two files instead of one:
  - `sitemap-index.xml` - index file;
  - `sitemap-{i}.xml` - actual sitemap.

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`09803129`]([ref]) Thanks a contributor! - Remove unused dependency

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`c601ce59`]([ref]) Thanks a contributor! - Prevent sitemap URLs with trimmed paths

## 0.1.0

### Minor Changes

- [`e425f896`]([ref]) Thanks a contributor! - Update config options to respect [RFC0019](https://github.com/withastro/rfcs/blob/main/proposals/0019-config-finalization.md)

### Patch Changes

- [`e425f896`]([ref]) Thanks a contributor! - Add new sitemap configuration options:
  - `filter`: filter pages to include in your sitemap
  - `canonicalURL`: override your astro.config `site` with a custom base URL

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`6b004363`]([ref]) Thanks a contributor! - Add README across Astro built-in integrations

* [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site

## 0.0.2-next.0

### Patch Changes

- [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site
