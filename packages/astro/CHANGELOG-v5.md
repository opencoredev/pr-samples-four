## 5.17.1

### Patch Changes

- [[ref]]([ref]) [`d715f1f`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Removes the `getFontBuffer()` helper function exported from `astro:assets` when using the experimental Fonts API

  This experimental feature introduced in v15.6.13 ended up causing significant memory usage during build. This feature has been removed and will be reintroduced after further exploration and testing.

  If you were relying on this function, you can replicate the previous behavior manually:
  - On prerendered routes, read the file using `node:fs`
  - On server rendered routes, fetch files using URLs from `fontData` and `context.url`

## 5.17.0

### Minor Changes

- [[ref]]([ref]) [`b19d816`]([ref]) Thanks a contributor! - Adds support for returning a Promise from the `parser()` option of the `file()` loader

  This enables you to run asynchronous code such as fetching remote data or using async parsers when loading files with the Content Layer API.

  For example:

  ```js
  import { defineCollection } from 'astro:content';
  import { file } from 'astro/loaders';

  const blog = defineCollection({
    loader: file('src/data/blog.json', {
      parser: async (text) => {
        const data = JSON.parse(text);

        // Perform async operations like fetching additional data
        const enrichedData = await fetch(`https://api.example.com/enrich`, {
          method: 'POST',
          body: JSON.stringify(data),
        }).then((res) => res.json());

        return enrichedData;
      },
    }),
  });

  export const collections = { blog };
  ```

  See [the `parser()` reference documentation](https://docs.astro.build/en/reference/content-loader-reference/#parser) for more information.

- [[ref]]([ref]) [`f220726`]([ref]) Thanks a contributor! - Adds a new, optional `kernel` configuration option to select a resize algorithm in the Sharp image service

  By default, Sharp resizes images with the `lanczos3` kernel. This new config option allows you to set the default resizing algorithm to any resizing option supported by [Sharp](https://sharp.pixelplumbing.com/api-resize/#resize) (e.g. `linear`, `mks2021`).

  Kernel selection can produce quite noticeable differences depending on various characteristics of the source image - especially drawn art - so changing the kernel gives you more control over the appearance of images on your site:

  ```js
  export default defineConfig({
    image: {
      service: {
        entrypoint: 'astro/assets/services/sharp',
        config: {
          kernel: "mks2021"
        }
    }
  })
  ```

  This selection will apply to all images on your site, and is not yet configurable on a per-image basis. For more information, see [Sharps documentation on resizing images](https://sharp.pixelplumbing.com/api-resize/#resize).

- [[ref]]([ref]) [`08e0fd7`]([ref]) Thanks a contributor! - Adds a new `partitioned` option when setting a cookie to allow creating partitioned cookies.

  [Partitioned cookies](https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Privacy_sandbox/Partitioned_cookies) can only be read within the context of the top-level site on which they were set. This allows cross-site tracking to be blocked, while still enabling legitimate uses of third-party cookies.

  You can create a partitioned cookie by passing `partitioned: true` when setting a cookie. Note that partitioned cookies must also be set with `secure: true`:

  ```js
  Astro.cookies.set('my-cookie', 'value', {
    partitioned: true,
    secure: true,
  });
  ```

  For more information, see the [`AstroCookieSetOptions` API reference](https://docs.astro.build/en/reference/api-reference/#astrocookiesetoptions).

- [[ref]]([ref]) [`f1fce0e`]([ref]) Thanks a contributor! - Adds a new `retainBody` option to the `glob()` loader to allow reducing the size of the data store.

  Currently, the `glob()` loader stores the raw body of each content file in the entry, in addition to the rendered HTML.

  The `retainBody` option defaults to `true`, but you can set it to `false` to prevent the raw body of content files from being stored in the data store. This significantly reduces the deployed size of the data store and helps avoid hitting size limits for sites with very large collections.

  The rendered body will still be available in the `entry.rendered.html` property for markdown files, and the `entry.filePath` property will still point to the original file.

  ```js
  import { defineCollection } from 'astro:content';
  import { glob } from 'astro/loaders';

  const blog = defineCollection({
    loader: glob({
      pattern: '**/*.md',
      base: './src/content/blog',
      retainBody: false,
    }),
  });
  ```

  When `retainBody` is `false`, `entry.body` will be `undefined` instead of containing the raw file contents.

- [[ref]]([ref]) [`928529f`]([ref]) Thanks a contributor! - Adds a new `background` property to the `<Image />` component.

  This optional property lets you pass a background color to flatten the image with. By default, Sharp uses a black background when flattening an image that is being converted to a format that does not support transparency (e.g. `jpeg`). Providing a value for `background` on an `<Image />` component, or passing it to the `getImage()` helper, will flatten images using that color instead.

  This is especially useful when the requested output format doesn't support an alpha channel (e.g. `jpeg`) and can't support transparent backgrounds.

  ```astro
  ---
  import { Image } from 'astro:assets';
  ---

  <Image
    src="/transparent.png"
    alt="A JPEG with a white background!"
    format="jpeg"
    background="#ffffff"
  />
  ```

  See more about this new property in [the image reference docs](https://docs.astro.build/en/reference/modules/astro-assets/#background)

- [[ref]]([ref]) [`54f6006`]([ref]) Thanks a contributor! - Adds optional `placement` config option for the dev toolbar.

  You can now configure the default toolbar position (`'bottom-left'`, `'bottom-center'`, or `'bottom-right'`) via `devToolbar.placement` in your Astro config. This option is helpful for sites with UI elements (chat widgets, cookie banners) that are consistently obscured by the toolbar in the dev environment.

  You can set a project default that is consistent across environments (e.g. dev machines, browser instances, team members):

  ```js
  // astro.config.mjs
  export default defineConfig({
    devToolbar: {
      placement: 'bottom-left',
    },
  });
  ```

  User preferences from the toolbar UI (stored in `localStorage`) still take priority, so this setting can be overridden in individual situations as necessary.

## 5.16.16

### Patch Changes

- [[ref]]([ref]) [`a1b80c6`]([ref]) Thanks a contributor! - Ensures server island requests carry an encrypted component export identifier so they do not accidentally resolve to the wrong component.

- [[ref]]([ref]) [`02ee3c7`]([ref]) Thanks a contributor! - Fix: Remove await from getActionResult example

- [[ref]]([ref]) [`ab41c3e`]([ref]) Thanks a contributor! - Fixes an issue where certain unauthorized links could be rendered as clickable in the error overlay

## 5.16.15

### Patch Changes

- [[ref]]([ref]) [`0aafc83`]([ref]) Thanks a contributor! - Fixes a case where font providers provided as class instances may not work when using the experimental Fonts API. It affected the local provider

## 5.16.14

### Patch Changes

- [[ref]]([ref]) [`c775fce`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Updates how the local provider must be used when using the experimental Fonts API

  Previously, there were 2 kinds of font providers: remote and local.

  Font providers are now unified. If you are using the local provider, the process for configuring local fonts must be updated:

  ```diff
  -import { defineConfig } from "astro/config";
  +import { defineConfig, fontProviders } from "astro/config";

  export default defineConfig({
      experimental: {
          fonts: [{
              name: "Custom",
              cssVariable: "--font-custom",
  -            provider: "local",
  +            provider: fontProviders.local(),
  +            options: {
              variants: [
                  {
                      weight: 400,
                      style: "normal",
                      src: ["./src/assets/fonts/custom-400.woff2"]
                  },
                  {
                      weight: 700,
                      style: "normal",
                      src: ["./src/assets/fonts/custom-700.woff2"]
                  }
                  // ...
              ]
  +            }
          }]
      }
  });
  ```

  Once configured, there is no change to using local fonts in your project. However, you should inspect your deployed site to confirm that your new font configuration is being applied.

  See [the experimental Fonts API docs](https://docs.astro.build/en/reference/experimental-flags/fonts/) for more information.

- [[ref]]([ref]) [`c775fce`]([ref]) Thanks a contributor! - Exposes `root` on `FontProvider` `init()` context

  When building a custom `FontProvider` for the experimental Fonts API, the `init()` method receives a `context`. This context now exposes a `root` URL, useful for resolving local files:

  ```diff
  import type { FontProvider } from "astro";

  export function registryFontProvider(): FontProvider {
    return {
      // ...
  -    init: async ({ storage }) => {
  +    init: async ({ storage, root }) => {
          // ...
      },
    };
  }
  ```

- [[ref]]([ref]) [`edabeaa`]([ref]) Thanks a contributor! - Add `.vercel` to `.gitignore` when adding the Vercel adapter via `astro add vercel`

## 5.16.13

### Patch Changes

- [[ref]]([ref]) [`cb60ee1`]([ref]) Thanks a contributor! - Adds a new `getFontBuffer()` method to retrieve font file buffers when using the experimental Fonts API

  The `getFontData()` helper function from `astro:assets` was introduced in 5.14.0 to provide access to font family data for use outside of Astro. One of the goals of this API was to be able to retrieve buffers using URLs.

  However, it turned out to be impractical and even impossible during prerendering.

  Astro now exports a new `getFontBuffer()` helper function from `astro:assets` to retrieve font file buffers from URL returned by `getFontData()`. For example, when using [satori](https://github.com/vercel/satori) to generate Open Graph images:

  ```diff
  // src/pages/og.png.ts

  import type{ APIRoute } from "astro"
  -import { getFontData } from "astro:assets"
  +import { getFontData, getFontBuffer } from "astro:assets"
  import satori from "satori"

  export const GET: APIRoute = (context) => {
    const data = getFontData("--font-roboto")

    const svg = await satori(
      <div style={{ color: "black" }}>hello, world</div>,
      {
        width: 600,
        height: 400,
        fonts: [
          {
            name: "Roboto",
  -          data: await fetch(new URL(data[0].src[0].url, context.url.origin)).then(res => res.arrayBuffer()),
  +          data: await getFontBuffer(data[0].src[0].url),
            weight: 400,
            style: "normal",
          },
        ],
      },
    )

    // ...
  }
  ```

  See the [experimental Fonts API documentation](https://docs.astro.build/en/reference/experimental-flags/fonts/#accessing-font-data-programmatically) for more information.

## 5.16.12

### Patch Changes

- [[ref]]([ref]) [`47ae148`]([ref]) Thanks a contributor! - Allows experimental Font providers to specify family options

  Previously, an Astro `FontProvider` could only accept options at the provider level when called. That could result in weird data structures for family-specific options.

  Astro `FontProvider`s can now declare family-specific options, by specifying a generic:

  ```diff
  // font-provider.ts
  import type { FontProvider } from "astro";
  import { retrieveFonts, type Fonts } from "./utils.js",

  interface Config {
    token: string;
  }

  +interface FamilyOptions {
  +    minimal?: boolean;
  +}

  -export function registryFontProvider(config: Config): FontProvider {
  +export function registryFontProvider(config: Config): FontProvider<FamilyOptions> {
    let data: Fonts = {}

    return {
      name: "registry",
      config,
      init: async () => {
        data = await retrieveFonts(token);
      },
      listFonts: () => {
        return Object.keys(data);
      },
  -    resolveFont: ({ familyName, ...rest }) => {
  +    // options is typed as FamilyOptions
  +    resolveFont: ({ familyName, options, ...rest }) => {
        const fonts = data[familyName];
        if (fonts) {
          return { fonts };
        }
        return undefined;
      },
    };
  }
  ```

  Once the font provider is registered in the Astro config, types are automatically inferred:

  ```diff
  // astro.config.ts
  import { defineConfig } from "astro/config";
  import { registryFontProvider } from "./font-provider";

  export default defineConfig({
      experimental: {
          fonts: [{
              provider: registryFontProvider({
                token: "..."
              }),
              name: "Custom",
              cssVariable: "--font-custom",
  +            options: {
  +                minimal: true
  +            }
          }]
      }
  });
  ```

- [[ref]]([ref]) [`47ae148`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Updates how options are passed to the Google and Google Icons font providers when using the experimental Fonts API

  Previously, the Google and Google Icons font providers accepted options that were specific to given font families.

  These options must now be set using the `options` property instead. For example using the Google provider:

  ```diff
  import { defineConfig, fontProviders } from "astro/config";

  export default defineConfig({
      experimental: {
          fonts: [{
              name: 'Inter',
              cssVariable: '--astro-font-inter',
              weights: ['300 900'],
  -            provider: fontProviders.google({
  -                experimental: {
  -                    variableAxis: {
  -                        Inter: { opsz: ['14..32'] }
  -                    }
  -                }
  -            }),
  +            provider: fontProviders.google(),
  +            options: {
  +                experimental: {
  +                    variableAxis: { opsz: ['14..32'] }
  +                }
  +            }
          }]
      }
  })
  ```

- [[ref]]([ref]) [`c0595b3`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Removes `getFontData()` exported from `astro:assets` with `fontData` when using the experimental Fonts API

  Accessing font data can be useful for advanced use cases, such as generating meta tags or Open Graph images. Before, we exposed a `getFontData()` helper function to retrieve the font data for a given `cssVariable`. That was however limiting for programmatic usages that need to access all font data.

  The `getFontData()` helper function is removed and replaced by a new `fontData` object:

  ```diff
  -import { getFontData } from "astro:assets";
  -const data = getFontData("--font-roboto")

  +import { fontData } from "astro:assets";
  +const data = fontData["--font-roboto"]
  ```

  We may reintroduce `getFontData()` later on for a more friendly DX, based on your feedback.

- [[ref]]([ref]) [`8d84b30`]([ref]) Thanks a contributor! - Fixes CSS `assetsPrefix` with remote URLs incorrectly prepending a forward slash

  When using `build.assetsPrefix` with a remote URL (e.g., `https://cdn.example.com`) for CSS assets, the generated `<link>` elements were incorrectly getting a `/` prepended to the full URL, resulting in invalid URLs like `/https://cdn.example.com/assets/style.css`.

  This fix checks if the stylesheet link is a remote URL before prepending the forward slash.

- [[ref]]([ref]) [`731f52d`]([ref]) Thanks a contributor! - Fixes an issue where stopping the dev server with `q+enter` incorrectly created a `dist` folder and copied font files when using the experimental Fonts API

- [[ref]]([ref]) [`3da6272`]([ref]) Thanks a contributor! - Fixes greedy regex in error message markdown rendering that caused link syntax examples to capture extra characters

- [[ref]]([ref]) [`2a6315a`]([ref]) Thanks a contributor! - Fixes hydration for React components nested inside HTML elements in MDX files

- [[ref]]([ref]) [`9a609f4`]([ref]) Thanks a contributor! - Fixes styles not being included for conditionally rendered Svelte 5 components in production builds

- [[ref]]([ref]) [`ee52160`]([ref]) Thanks a contributor! - Reintroduces css deduplication for hydrated client components. Ensures assets already added to a client chunk are not flagged as orphaned

## 5.16.11

### Patch Changes

- [[ref]]([ref]) [`9e7a3c8`]([ref]) Thanks a contributor! - Fixes CSS double-bundling when the same CSS file is imported in both a page's frontmatter and a component's script tag

- [[ref]]([ref]) [`6fe62e1`]([ref]) Thanks a contributor! - Updates to the latest version of `devalue`

## 5.16.10

### Patch Changes

- [`2fa19c4`]([ref]) - Improved error handling in the rendering phase

  Added defensive validation in `App.render()` and `#renderError()` to provide a descriptive error message when a route module doesn't have a valid page function.

- [[ref]]([ref]) [`d8e64ef`]([ref]) Thanks a contributor! - Fixes the links to Astro Docs so that they match the current docs structure.

- [[ref]]([ref]) [`b803d8b`]([ref]) Thanks a contributor! - fix: fix image 500 error when moving dist directory in standalone Node

- [[ref]]([ref]) [`9b35c62`]([ref]) Thanks a contributor! - Fixes CSS url() references to public assets returning 404 in dev mode when base path is configured

- [[ref]]([ref]) [`43df4ce`]([ref]) Thanks a contributor! - Upgrades the `diff` package to v8

## 5.16.9

### Patch Changes

- [[ref]]([ref]) [`37ab65a`]([ref]) Thanks a contributor! - Adds Google Icons to built-in font providers

  To start using it, access it on `fontProviders`:

  ```ts
  import { defineConfig, fontProviders } from 'astro/config';

  export default defineConfig({
    experimental: {
      fonts: [
        {
          name: 'Material Symbols Outlined',
          provider: fontProviders.googleicons(),
          cssVariable: '--font-material',
        },
      ],
    },
  });
  ```

- [[ref]]([ref]) [`a77c4f4`]([ref]) Thanks a contributor! - Fixes hydration for framework components inside MDX when using `Astro.slots.render()`

  Previously, when multiple framework components with `client:*` directives were passed as named slots to an Astro component in MDX, only the first slot would hydrate correctly. Subsequent slots would render their HTML but fail to include the necessary hydration scripts.

- [[ref]]([ref]) [`9b726c4`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Changes how font providers are implemented with updates to the `FontProvider` type

  This is an implementation detail that changes how font providers are created. This process allows Astro to take more control rather than relying directly on `unifont` types. **All of Astro's built-in font providers have been updated to reflect this new type, and can be configured as before**. However, using third-party unifont providers that rely on `unifont` types will require an update to your project code.

  Previously, an Astro `FontProvider` was made of a config and a runtime part. It relied directly on `unifont` types, which allowed a simple configuration for third-party unifont providers, but also coupled Astro's implementation to unifont, which was limiting.

  Astro's font provider implementation is now only made of a config part with dedicated hooks. This allows for the separation of config and runtime, but requires you to create a font provider object in order to use custom font providers (e.g. third-party unifont providers, or private font registries).

  #### What should I do?

  If you were using a 3rd-party `unifont` font provider, you will now need to write an Astro `FontProvider` using it under the hood. For example:

  ```diff
  // astro.config.ts
  import { defineConfig } from "astro/config";
  import { acmeProvider, type AcmeOptions } from '@acme/unifont-provider'
  +import type { FontProvider } from "astro";
  +import type { InitializedProvider } from 'unifont';

  +function acme(config?: AcmeOptions): FontProvider {
  +	const provider = acmeProvider(config);
  +	let initializedProvider: InitializedProvider | undefined;
  +	return {
  +		name: provider._name,
  +		config,
  +		async init(context) {
  +			initializedProvider = await provider(context);
  +		},
  +		async resolveFont({ familyName, ...rest }) {
  +			return await initializedProvider?.resolveFont(familyName, rest);
  +		},
  +		async listFonts() {
  +			return await initializedProvider?.listFonts?.();
  +		},
  +	};
  +}

  export default defineConfig({
      experimental: {
          fonts: [{
  -            provider: acmeProvider({ /* ... */ }),
  +            provider: acme({ /* ... */ }),
              name: "Material Symbols Outlined",
              cssVariable: "--font-material"
          }]
      }
  });
  ```

- [[ref]]([ref]) [`9cd5b87`]([ref]) Thanks a contributor! - Fixes scripts in components not rendering when a sibling `<Fragment slot="...">` exists but is unused

## 5.16.8

### Patch Changes

- [[ref]]([ref]) [`81db3c0`]([ref]) Thanks a contributor! - Fixes an issue where requests with query parameters to the `base` path would return a 404 if trailingSlash was not `'ignore'` in development

- [[ref]]([ref]) [`39ee41f`]([ref]) Thanks a contributor! - Fixes a case where `context.cookies.set()` would be overridden when setting cookies via response headers in development

- [[ref]]([ref]) [`6f6f8f8`]([ref]) Thanks a contributor! - Fixes esbuild warning due to dead code in assets virtual module

- [[ref]]([ref]) [`2cff904`]([ref]) Thanks a contributor! - Updates "Unsupported page types found" error to only appear in more realistic cases

- [[ref]]([ref]) [`34f84c2`]([ref]) Thanks a contributor! - Skips "Use the Image component" audit warning for images inside framework components (React, Vue, Svelte, etc.)

## 5.16.7

### Patch Changes

- [[ref]]([ref]) [`b137946`]([ref]) Thanks a contributor! - Improves JSDoc annotations for `AstroGlobal`, `AstroSharedContext` and `APIContext` types

- [[ref]]([ref]) [`3f58fa2`]([ref]) Thanks a contributor! - Improves rendering performance by grouping render chunks when emitting from async iterables to avoid encoding costs

- [[ref]]([ref]) [`7bec4bd`]([ref]) Thanks a contributor! - Fixes remote images `Etag` header handling by disabling internal cache

- [[ref]]([ref]) [`b2bcd5a`]([ref]) Thanks a contributor! - Fixes images not working in development when using setups with port forwarding

- [[ref]]([ref]) [`87b19b8`]([ref]) Thanks a contributor! - Fixes certain aliases not working when using images in JSON files with the content layer

- [[ref]]([ref]) [`cfa382b`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Removes the `defineAstroFontProvider()` type helper.

  If you are building a custom font provider, remove any occurrence of `defineAstroFontProvider()` and use the `FontProvider` type instead:

  ```diff
  -import { defineAstroFontProvider } from 'astro/config';

  -export function myProvider() {
  -    return defineAstroFontProvider({
  -        entrypoint: new URL('./implementation.js', import.meta.url)
  -    });
  -};

  +import type { FontProvider } from 'astro';

  +export function myProvider(): FontProvider {
  +    return {
  +        entrypoint: new URL('./implementation.js', import.meta.url)
  +    },
  +}
  ```

- [[ref]]([ref]) [`4e28db8`]([ref]) Thanks a contributor! - Reduces Astro’s install size by around 8 MB

- [[ref]]([ref]) [`a19140f`]([ref]) Thanks a contributor! - Enables the ClientRouter to preserve the original hash part of the target URL during server side redirects.

- [[ref]]([ref]) [`b1e8e32`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Changes the font format downloaded by default when using the experimental Fonts API. Additionally, adds a new `formats` configuration option to specify which font formats to download.

  Previously, Astro was opinionated about which font sources would be kept for usage, mainly keeping `woff2` and `woff` files.

  You can now specify what font formats should be downloaded (if available). Only `woff2` files are downloaded by default.

  #### What should I do?

  If you were previously relying on Astro downloading the `woff` format, you will now need to specify this explicitly with the new `formats` configuration option. Additionally, you may also specify any additional file formats to download if available:

  ```diff
  // astro.config.mjs
  import { defineConfig, fontProviders } from 'astro/config'

  export default defineConfig({
      experimental: {
          fonts: [{
              name: 'Roboto',
              cssVariable: '--font-roboto',
              provider: fontProviders.google(),
  +            formats: ['woff2', 'woff', 'otf']
          }]
      }
  })
  ```

- [[ref]]([ref]) [`8115752`]([ref]) Thanks a contributor! - Fixes a vite warning log during builds when using npm

## 5.16.6

### Patch Changes

- [[ref]]([ref]) [`6849e38`]([ref]) Thanks a contributor! - Fixes images outside the project directory not working when using astro:assets in development mode

- [[ref]]([ref]) [`9dd9fca`]([ref]) Thanks a contributor! - Fixes SVGs not working in dev mode when using the passthrough image service

- [[ref]]([ref]) [`a178422`]([ref]) Thanks a contributor! - Adds support for extending the type of the props accepted by Astro’s `<Image>` component, `<Picture>` component, and `getImage()` API.

## 5.16.5

### Patch Changes

- [[ref]]([ref]) [`c016f10`]([ref]) Thanks a contributor! - Fixes a case where JSDoc annotations wouldn't show for fonts related APIs in the Astro config

- [[ref]]([ref]) [`ed7cc2f`]([ref]) Thanks a contributor! - Fixes performance regression and OOM errors when building medium-sized blogs with many content entries. Replaced O(n²) object spread pattern with direct mutation in `generateLookupMap`.

- [[ref]]([ref]) [`70eb542`]([ref]) Thanks a contributor! - Gives a helpful error message if a user sets `output: "hybrid"` in their Astro config.

  The option was removed in Astro 5, but lots of content online still references it, and LLMs often suggest it. It's not always clear that the replacement is `output: "static"`, rather than `output: "server"`. This change adds a helpful error message to guide humans and robots.

- [[ref]]([ref]) [`ef53716`]([ref]) Thanks a contributor! - Updates the `glob()` loader to log a warning when duplicated IDs are detected

- Updated dependencies [[`d8305f8`]([ref])]:
  - @astrojs/markdown-remark@6.3.10

## 5.16.4

### Patch Changes

- [[ref]]([ref]) [`2cf79c2`]([ref]) Thanks a contributor! - Fixes a bug where Astro didn't properly combine CSP resources from the `csp` configuration with those added using the runtime API (`Astro.csp.insertDirective()`) to form grammatically correct CSP headers

  Now Astro correctly deduplicate CSP resources. For example, if you have a global resource in the configuration file, and then you add a
  a new one using the runtime APIs.

## 5.16.3

### Patch Changes

- [[ref]]([ref]) [`4bceeb0`]([ref]) Thanks a contributor! - Fixes actions types when using specific TypeScript configurations

- [[ref]]([ref]) [`e0f277d`]([ref]) Thanks a contributor! - Fixes authentication bypass via double URL encoding in middleware

  Prevents attackers from bypassing path-based authentication checks using multi-level URL encoding (e.g., `/%2561dmin` instead of `/%61dmin`). Pathnames are now validated after decoding to ensure no additional encoding remains.

## 5.16.2

### Patch Changes

- [[ref]]([ref]) [`b43dc7f`]([ref]) Thanks a contributor! - Fixes a vite warning log during builds when using npm

- [[ref]]([ref]) [`10273e0`]([ref]) Thanks a contributor! - Fixes a case where setting the status of a page to `404` in ssr would show an empty page (or `404.astro` page if provided) instead of using the current page

## 5.16.1

### Patch Changes

- [[ref]]([ref]) [`b43ee71`]([ref]) Thanks a contributor! - Fixes an unhandled rejection issue when using Astro with Vercel Workflow DevKit

- [[ref]]([ref]) [`345eb22`]([ref]) Thanks a contributor! - Updates `button` attributes types to allow `command` and `commandfor`

- [[ref]]([ref]) [`65e214b`]([ref]) Thanks a contributor! - Fixes `Astro.glob` to be correctly marked as deprecated

- [[ref]]([ref]) [`1ad9a5b`]([ref]) Thanks a contributor! - Fixes support for Astro component rendering in Vitest test suites using a “client” environment such as `happy-dom` or `jsdom`

- [[ref]]([ref]) [`abed929`]([ref]) Thanks a contributor! - Improves syncing

## 5.16.0

### Minor Changes

- [[ref]]([ref]) [`1a2ed01`]([ref]) Thanks a contributor! - Adds experimental SVGO optimization support for SVG assets

  Astro now supports automatic SVG optimization using SVGO during build time. This experimental feature helps reduce SVG file sizes while maintaining visual quality, improving your site's performance.

  To enable SVG optimization with default settings, add the following to your `astro.config.mjs`:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      svgo: true,
    },
  });
  ```

  To customize optimization, pass a [SVGO configuration object](https://svgo.dev/docs/plugins/):

  ```js
  export default defineConfig({
    experimental: {
      svgo: {
        plugins: [
          'preset-default',
          {
            name: 'removeViewBox',
            active: false,
          },
        ],
      },
    },
  });
  ```

  For more information on enabling and using this feature in your project, see the [experimental SVG optimization docs](https://docs.astro.build/en/reference/experimental-flags/svg-optimization/).

- [[ref]]([ref]) [`2e845fe`]([ref]) Thanks a contributor! - Adds a hint for code agents to use the `--yes` flag to skip prompts when running `astro add`

- [[ref]]([ref]) [`f42ff9b`]([ref]) Thanks a contributor! - Adds the `ActionInputSchema` utility type to automatically infer the TypeScript type of an action's input based on its Zod schema

  For example, this type can be used to retrieve the input type of a form action:

  ```ts
  import { type ActionInputSchema, defineAction } from 'astro:actions';
  import { z } from 'astro/zod';

  const action = defineAction({
    accept: 'form',
    input: z.object({ name: z.string() }),
    handler: ({ name }) => ({ message: `Welcome, ${name}!` }),
  });

  type Schema = ActionInputSchema<typeof action>;
  // typeof z.object({ name: z.string() })

  type Input = z.input<Schema>;
  // { name: string }
  ```

- [[ref]]([ref]) [`4356485`]([ref]) Thanks a contributor! - Adds new CLI shortcuts available when running `astro preview`:
  - `o` + `enter`: open the site in your browser
  - `q` + `enter`: quit the preview
  - `h` + `enter`: print all available shortcuts

### Patch Changes

- [[ref]]([ref]) [`e1dd377`]([ref]) Thanks a contributor! - Removes `picocolors` as dependency in favor of the fork `piccolore`.

- [[ref]]([ref]) [`d774306`]([ref]) Thanks a contributor! - Improves `astro info`

- [[ref]]([ref]) [`c29a785`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

  Updates the default `subsets` to `["latin"]`

  Subsets have been a common source of confusion: they caused a lot of files to be downloaded by default. You now have to manually pick extra subsets.

  Review your Astro config and update subsets if you need, for example if you need greek characters:

  ```diff
  import { defineConfig, fontProviders } from "astro/config"

  export default defineConfig({
      experimental: {
          fonts: [{
              name: "Roboto",
              cssVariable: "--font-roboto",
              provider: fontProviders.google(),
  +            subsets: ["latin", "greek"]
          }]
      }
  })
  ```

## 5.15.9

### Patch Changes

- [[ref]]([ref]) [`758a891`]([ref]) Thanks a contributor! - Add handling of invalid encrypted props and slots in server islands.

- [[ref]]([ref]) [`504958f`]([ref]) Thanks a contributor! - Improves the experimental Fonts API build log to show the number of downloaded files. This can help spotting excessive downloading because of misconfiguration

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

- [[ref]]([ref]) [`3537876`]([ref]) Thanks a contributor! - Fixes the behavior of `passthroughImageService` so it does not generate webp.

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5
  - @astrojs/markdown-remark@6.3.9

## 5.15.8

### Patch Changes

- [[ref]]([ref]) [`00c579a`]([ref]) Thanks a contributor! - Improves the security of Server Islands slots by encrypting them before transmission to the browser, matching the security model used for props. This improves the integrity of slot content and prevents injection attacks, even when component templates don't explicitly support slots.

  Slots continue to work as expected for normal usage—this change has no breaking changes for legitimate requests.

- [[ref]]([ref]) [`6f80081`]([ref]) Thanks a contributor! - Fix middleware pathname matching by normalizing URL-encoded paths

  Middleware now receives normalized pathname values, ensuring that encoded paths like `/%61dmin` are properly decoded to `/admin` before middleware checks. This prevents potential security issues where middleware checks might be bypassed through URL encoding.

## 5.15.7

### Patch Changes

- [[ref]]([ref]) [`03fb47c`]([ref]) Thanks a contributor! - Fixes a case where `process.env` wouldn't be properly populated during the build

- [[ref]]([ref]) [`ae7197d`]([ref]) Thanks a contributor! - Fixes a bug where Astro's i18n fallback system with `fallbackType: 'rewrite'` would not generate fallback files for pages whose filename started with a locale key.

## 5.15.6

### Patch Changes

- [[ref]]([ref]) [`18c55e1`]([ref]) Thanks a contributor! - Fixes hydration of client components when running the dev server and using a barrel file that re-exports both Astro and UI framework components.

- [[ref]]([ref]) [`35122c2`]([ref]) Thanks a contributor! - Updates the experimental Fonts API to log a warning if families with a conflicting `cssVariable` are provided

- [[ref]]([ref]) [`74c8852`]([ref]) Thanks a contributor! - Fixes an error when using `transition:persist` with components that use declarative Shadow DOM. Astro now avoids re-attaching a shadow root if one already exists, preventing `"Unable to re-attach to existing ShadowDOM"` navigation errors.

- [[ref]]([ref]) [`35122c2`]([ref]) Thanks a contributor! - Updates the experimental Fonts API to allow for more granular configuration of remote font families

  A font family is defined by a combination of properties such as weights and styles (e.g. `weights: [500, 600]` and `styles: ["normal", "bold"]`), but you may want to download only certain combinations of these.

  For greater control over which font files are downloaded, you can specify the same font (ie. with the same `cssVariable`, `name`, and `provider` properties) multiple times with different combinations. Astro will merge the results and download only the required files. For example, it is possible to download normal `500` and `600` while downloading only italic `500`:

  ```js
  // astro.config.mjs
  import { defineConfig, fontProviders } from 'astro/config';

  export default defineConfig({
    experimental: {
      fonts: [
        {
          name: 'Roboto',
          cssVariable: '--roboto',
          provider: fontProviders.google(),
          weights: [500, 600],
          styles: ['normal'],
        },
        {
          name: 'Roboto',
          cssVariable: '--roboto',
          provider: fontProviders.google(),
          weights: [500],
          styles: ['italic'],
        },
      ],
    },
  });
  ```

## 5.15.5

### Patch Changes

- [[ref]]([ref]) [`91780cf`]([ref]) Thanks a contributor! - Fixes a case where build's `process.env` would be inlined in the server output

- [[ref]]([ref]) [`666d5a7`]([ref]) Thanks a contributor! - Improves fallbacks generation when using the experimental Fonts API

- [[ref]]([ref]) [`dafbb1b`]([ref]) Thanks a contributor! - Improves `X-Forwarded` header validation to prevent cache poisoning and header injection attacks. Now properly validates `X-Forwarded-Proto`, `X-Forwarded-Host`, and `X-Forwarded-Port` headers against configured `allowedDomains` patterns, rejecting malformed or suspicious values. This is especially important when running behind a reverse proxy or load balancer.

## 5.15.4

### Patch Changes

- [[ref]]([ref]) [`970ac0f`]([ref]) Thanks a contributor! - Adds missing documentation for some public utilities exported from `astro:i18n`.

- [[ref]]([ref]) [`3d55c5d`]([ref]) Thanks a contributor! - Adds support for client hydration in `getContainerRenderer()`

  The `getContainerRenderer()` function is exported by Astro framework integrations to simplify the process of rendering framework components when using the experimental Container API inside a Vite or Vitest environment. This update adds the client hydration entrypoint to the returned object, enabling client-side interactivity for components rendered using this function. Previously this required users to manually call `container.addClientRenderer()` with the appropriate client renderer entrypoint.

  See [the `container-with-vitest` demo](https://code.example.com/withastro/astro/blob/main/examples/container-with-vitest/test/ReactWrapper.test.ts) for a usage example, and [the Container API documentation](https://docs.astro.build/en/reference/container-reference/#renderers-option) for more information on using framework components with the experimental Container API.

- [[ref]]([ref]) [`a4d284d`]([ref]) Thanks a contributor! - Fixes typos in documenting our error messages and public APIs.

- [[ref]]([ref]) [`9be54c7`]([ref]) Thanks a contributor! - Fixes a case where the experimental Fonts API would filter available font files too aggressively, which could prevent the download of woff files when using the google provider

## 5.15.3

### Patch Changes

- [[ref]]([ref]) [`b368de0`]([ref]) Thanks a contributor! - Fixes skew protection support for images and font URLs

  Adapter-level query parameters (`assetQueryParams`) are now applied to all image and font asset URLs, including:
  - Dynamic optimized images via `/_image` endpoint
  - Static optimized image files
  - Font preload tags and font requests when using the experimental Fonts API

- [[ref]]([ref]) [`3ad33f9`]([ref]) Thanks a contributor! - Adds the `astro/jsx-dev-runtime` export as an alias for `astro/jsx-runtime`

## 5.15.2

### Patch Changes

- [[ref]]([ref]) [`c5fe295`]([ref]) Thanks a contributor! - Fixes a leak of server runtime code when importing SVGs in client-side code. Previously, when importing an SVG file in client code, Astro could end up adding code for rendering SVGs on the server to the client bundle.

- [[ref]]([ref]) [`e3175d9`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 5.15.1

### Patch Changes

- [[ref]]([ref]) [`18552c7`]([ref]) Thanks a contributor! - Fixes a regression introduced in Astro v5.14.7 that caused `?url` imports to not work correctly. This release reverts [[ref]]([ref]).

## 5.15.0

### Minor Changes

- [[ref]]([ref]) [`9b3241d`]([ref]) Thanks a contributor! - Adds two new adapter configuration options `assetQueryParams` and `internalFetchHeaders` to the Adapter API.

  Official and community-built adapters can now use `client.assetQueryParams` to specify query parameters that should be appended to asset URLs (CSS, JavaScript, images, fonts, etc.). The query parameters are automatically appended to all generated asset URLs during the build process.

  Adapters can also use `client.internalFetchHeaders` to specify headers that should be included in Astro's internal fetch calls (Actions, View Transitions, Server Islands, Prefetch).

  This enables features like Netlify's skew protection, which requires the deploy ID to be sent with both internal requests and asset URLs to ensure client and server versions match during deployments.

- [[ref]]([ref]) [`add4277`]([ref]) Thanks a contributor! - Adds a new Copy to Clipboard button to the error overlay stack trace.

  When an error occurs in dev mode, you can now copy the stack trace with a single click to more easily share it in a bug report, a support thread, or with your favorite LLM.

- [[ref]]([ref]) [`5e7cebb`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to scaffold more configuration files

  Running `astro add cloudflare` will now emit `wrangler.jsonc` and `public/.assetsignore`, allowing your Astro project to work out of the box as a worker.

### Patch Changes

- [[ref]]([ref]) [`3e887ec`]([ref]) Thanks a contributor! - Adds TypeScript support for the `components` prop on MDX `Content` component when using `await render()`. Developers now get proper IntelliSense and type checking when passing custom components to override default MDX element rendering.

- [[ref]]([ref]) [`7b45c65`]([ref]) Thanks a contributor! - Reduces terminal text styling dependency size by switching from `kleur` to `picocolors`

- [[ref]]([ref]) [`8079482`]([ref]) Thanks a contributor! - Adds the option to specify in the `preload` directive which weights, styles, or subsets to preload for a given font family when using the experimental Fonts API:

  ```astro
  ---
  import { Font } from 'astro:assets';
  ---

  <Font
    cssVariable="--font-roboto"
    preload={[{ subset: 'latin', style: 'normal' }, { weight: '400' }]}
  />
  ```

  Variable weight font files will be preloaded if any weight within its range is requested. For example, a font file for font weight `100 900` will be included when `400` is specified in a `preload` object.

## 5.14.8

### Patch Changes

- [[ref]]([ref]) [`577d051`]([ref]) Thanks a contributor! - Fixes image path resolution in content layer collections to support bare filenames. The `image()` helper now normalizes bare filenames like `"cover.jpg"` to relative paths `"./cover.jpg"` for consistent resolution behavior between markdown frontmatter and JSON content collections.

## 5.14.7

### Patch Changes

- [[ref]]([ref]) [`7958c6b`]([ref]) Thanks a contributor! - Fixes a regression that caused Actions to throw errors while loading

- [[ref]]([ref]) [`94500bb`]([ref]) Thanks a contributor! - Fixes the actions endpoint to return 404 for nonexistent actions instead of throwing an unhandled error

- [[ref]]([ref]) [`946fe68`]([ref]) Thanks a contributor! - Fixes handling malformed cookies gracefully by returning the unparsed value instead of throwing

  When a cookie with an invalid value is present (e.g., containing invalid URI sequences), `Astro.cookies.get()` now returns the raw cookie value instead of throwing a URIError. This aligns with the behavior of the underlying `cookie` package and prevents crashes when manually-set or corrupted cookies are encountered.

- [[ref]]([ref]) [`73c5de9`]([ref]) Thanks a contributor! - Updates handling of CSS for hydrated client components to prevent duplicates

- [[ref]]([ref]) [`2af62c6`]([ref]) Thanks a contributor! - Fixes a regression that caused `Astro.site` to always be `undefined` in `getStaticPaths()`

## 5.14.6

### Patch Changes

- [[ref]]([ref]) [`722bba0`]([ref]) Thanks a contributor! - Fixes a bug where the behavior of the "muted" HTML attribute was inconsistent with that of other attributes.

- [[ref]]([ref]) [`51ebe6a`]([ref]) Thanks a contributor! - Improves how Actions are implemented

- [[ref]]([ref]) [`6cdade4`]([ref]) Thanks a contributor! - Removes support for the `maxAge` property in `cacheHint` objects returned by live loaders.

  #### :warning: Breaking change for experimental live content collections only

  Feedback showed that this did not make sense to set at the loader level, since the loader does not know how long each individual entry should be cached for.

  If your live loader returns cache hints with `maxAge`, you need to remove this property:

  ```diff
  return {
    entries: [...],
    cacheHint: {
      tags: ['my-tag'],
  -   maxAge: 60,
      lastModified: new Date(),
    },
  };
  ```

  The `cacheHint` object now only supports `tags` and `lastModified` properties. If you want to set the max age for a page, you can set the headers manually:

  ```astro
  ---
  Astro.headers.set('cdn-cache-control', 'max-age=3600');
  ---
  ```

- [[ref]]([ref]) [`6cdade4`]([ref]) Thanks a contributor! - Adds missing `rendered` property to experimental live collections entry type

  Live collections support a `rendered` property that allows you to provide pre-rendered HTML for each entry. While this property was documented and implemented, it was missing from the TypeScript types. This could lead to type errors when trying to use it in a TypeScript project.

  No changes to your project code are necessary. You can continue to use the `rendered` property as before, and it will no longer produce TypeScript errors.

## 5.14.5

### Patch Changes

- [[ref]]([ref]) [`4f55781`]([ref]) Thanks a contributor! - Fixes `defineLiveCollection()` types

- [[ref]]([ref]) [`62ec8ea`]([ref]) Thanks a contributor! - Updates redirect handling to be consistent across `static` and `server` output, aligning with the behavior of other adapters.

  Previously, the Node.js adapter used default HTML files with meta refresh tags when in `static` output. This often resulted in an extra flash of the page on redirect, while also not applying the proper status code for redirections. It's also likely less friendly to search engines.

  This update ensures that configured redirects are always handled as HTTP redirects regardless of output mode, and the default HTML files for the redirects are no longer generated in `static` output. It makes the Node.js adapter more consistent with the other official adapters.

  No change to your project is required to take advantage of this new adapter functionality. It is not expected to cause any breaking changes. However, if you relied on the previous redirecting behavior, you may need to handle your redirects differently now. Otherwise, you should notice smoother redirects, with more accurate HTTP status codes, and may potentially see some SEO gains.

- [[ref]]([ref]) [`ec3cbe1`]([ref]) Thanks a contributor! - Updates the `<Font />` component so that preload links are generated after the style tag, as recommended by capo.js

## 5.14.4

### Patch Changes

- [[ref]]([ref]) [`7e04caf`]([ref]) Thanks a contributor! - Fixes an error in the docs that specified an incorrect version for the `security.allowedDomains` release.

## 5.14.3

### Patch Changes

- [[ref]]([ref]) [`28b2a1d`]([ref]) Thanks a contributor! - Fixes `Cannot set property manifest` error in test utilities by adding a protected setter for the manifest property

- [[ref]]([ref]) [`c4d84bb`]([ref]) Thanks a contributor! - Fixes a bug where the "tap" prefetch strategy worked only on the first clicked link with view transitions enabled

## 5.14.2

### Patch Changes

- [[ref]]([ref]) [`916f9c2`]([ref]) Thanks a contributor! - Improves font files URLs in development when using the experimental fonts API by showing the subset if present

- [`b8ca69b`]([ref]) Thanks a contributor! - Aligns dev image server file base with Vite rules

- [[ref]]([ref]) [`1c090b0`]([ref]) Thanks a contributor! - Updates `tinyexec` dependency

- [[ref]]([ref]) [`008dc75`]([ref]) Thanks a contributor! - Fixes a case where `astro:config/server` values typed as URLs would be serialized as strings

- [[ref]]([ref]) [`7260367`]([ref]) Thanks a contributor! - Fixes a bug in i18n, where Astro caused an infinite loop when a locale that doesn't have an index, and Astro falls back to the index of the default locale.

- [`6ee63bf`]([ref]) Thanks a contributor! - Adds `security.allowedDomains` configuration to validate `X-Forwarded-Host` headers in SSR

  The `X-Forwarded-Host` header will now only be trusted if it matches one of the configured allowed host patterns. This prevents [host header injection attacks](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/17-Testing_for_Host_Header_Injection) that can lead to cache poisoning and other security vulnerabilities.

  Configure allowed host patterns to enable `X-Forwarded-Host` support:

  ```js
  // astro.config.mjs
  export default defineConfig({
    output: 'server',
    adapter: node(),
    security: {
      allowedDomains: [
        { hostname: 'example.com' },
        { hostname: '*.example.com' },
        { hostname: 'cdn.example.com', port: '443' },
      ],
    },
  });
  ```

  The patterns support wildcards (`*` and `**`) for flexible hostname matching and can optionally specify protocol and port.

  ### Breaking change

  Previously, `Astro.url` would reflect the value of the `X-Forwarded-Host` header. While this header is commonly used by reverse proxies like Nginx to communicate the original host, it can be sent by any client, potentially allowing malicious actors to poison caches with incorrect URLs.

  If you were relying on `X-Forwarded-Host` support, add `security.allowedDomains` to your configuration to restore this functionality securely. When `allowedDomains` is not configured, `X-Forwarded-Host` headers are now ignored by default.

- [[ref]]([ref]) [`badc929`]([ref]) Thanks a contributor! - Fixes a case where styles on the custom 500 error page would not be included

- [[ref]]([ref]) [`1e5b72c`]([ref]) Thanks a contributor! - Fixes a case where the URLs generated by the experimental Fonts API would be incorrect in dev

- [[ref]]([ref]) [`ae034ae`]([ref]) Thanks a contributor! - Warns if the font family name is not supported by the provider when using the experimental fonts API

- [`b8ca69b`]([ref]) Thanks a contributor! - Refactor remote path detection

- [[ref]]([ref]) [`2f2a5da`]([ref]) Thanks a contributor! - Updates `@capsizecss/unpack` dependency

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4
  - @astrojs/markdown-remark@6.3.8

## 5.14.1

### Patch Changes

- [[ref]]([ref]) [`a3e16ab`]([ref]) Thanks a contributor! - Fixes a case where the URLs generated by the experimental Fonts API would be incorrect in dev

## 5.14.0

### Minor Changes

- [[ref]]([ref]) [`a31edb8`]([ref]) Thanks a contributor! - Adds a new property `routePattern` available to `GetStaticPathsOptions`

  This provides the original, dynamic segment definition in a routing file path (e.g. `/[...locale]/[files]/[slug]`) from the Astro render context that would not otherwise be available within the scope of `getStaticPaths()`. This can be useful to calculate the `params` and `props` for each page route.

  For example, you can now localize your route segments and return an array of static paths by passing `routePattern` to a custom `getLocalizedData()` helper function. The `params` object will be set with explicit values for each route segment (e.g. `locale`, `files`, and `slug)`. Then, these values will be used to generate the routes and can be used in your page template via `Astro.params`.

  ```astro
  ---
  // src/pages/[...locale]/[files]/[slug].astro
  import { getLocalizedData } from '../../../utils/i18n';

  export async function getStaticPaths({ routePattern }) {
    const response = await fetch('...');
    const data = await response.json();

    console.log(routePattern); // [...locale]/[files]/[slug]

    // Call your custom helper with `routePattern` to generate the static paths
    return data.flatMap((file) => getLocalizedData(file, routePattern));
  }

  const { locale, files, slug } = Astro.params;
  ---
  ```

  For more information about this advanced routing pattern, see Astro's [routing reference](https://docs.astro.build/en/reference/routing-reference/#routepattern).

- [[ref]]([ref]) [`dcfbd8c`]([ref]) Thanks a contributor! - Adds a new `SvgComponent` type

  You can now more easily enforce type safety for your `.svg` assets by directly importing `SVGComponent` from `astro/types`:

  ```astro
  ---
  // src/components/Logo.astro
  import type { SvgComponent } from 'astro/types';
  import HomeIcon from './Home.svg';
  interface Link {
    url: string;
    text: string;
    icon: SvgComponent;
  }
  const links: Link[] = [
    {
      url: '/',
      text: 'Home',
      icon: HomeIcon,
    },
  ];
  ---
  ```

- [[ref]]([ref]) [`16a23e2`]([ref]) Thanks a contributor! - Warn on prerendered routes collision.

  Previously, when two dynamic routes `/[foo]` and `/[bar]` returned values on their `getStaticPaths` that resulted in the same final path, only one of the routes would be rendered while the other would be silently ignored. Now, when this happens, a warning will be displayed explaining which routes collided and on which path.

  Additionally, a new experimental flag `failOnPrerenderConflict` can be used to fail the build when such a collision occurs.

### Patch Changes

- [[ref]]([ref]) [`69572c0`]([ref]) Thanks a contributor! - Adds a new `getFontData()` method to retrieve lower-level font family data programmatically when using the experimental Fonts API

  The `getFontData()` helper function from `astro:assets` provides access to font family data for use outside of Astro. This can then be used in an [API Route](/en/guides/endpoints/#server-endpoints-api-routes) or to generate your own meta tags.

  ```ts
  import { getFontData } from 'astro:assets';

  const data = getFontData('--font-roboto');
  ```

  For example, `getFontData()` can get the font buffer from the URL when using [satori](https://github.com/vercel/satori) to generate Open Graph images:

  ```tsx
  // src/pages/og.png.ts

  import type { APIRoute } from 'astro';
  import { getFontData } from 'astro:assets';
  import satori from 'satori';

  export const GET: APIRoute = (context) => {
    const data = getFontData('--font-roboto');

    const svg = await satori(<div style={{ color: 'black' }}>hello, world</div>, {
      width: 600,
      height: 400,
      fonts: [
        {
          name: 'Roboto',
          data: await fetch(new URL(data[0].src[0].url, context.url.origin)).then((res) =>
            res.arrayBuffer(),
          ),
          weight: 400,
          style: 'normal',
        },
      ],
    });

    // ...
  };
  ```

  See the [experimental Fonts API documentation](https://docs.astro.build/en/reference/experimental-flags/fonts/#accessing-font-data-programmatically) for more information.

## 5.13.11

### Patch Changes

- [[ref]]([ref]) [`250a595`]([ref]) Thanks a contributor! - Fixes an issue where `astro info` would log errors to console in certain cases.

- [[ref]]([ref]) [`a7df80d`]([ref]) Thanks a contributor! - Fixes an unsatisfiable type definition when calling `addServerRenderer` on an experimental container instance

- [[ref]]([ref]) [`120866f`]([ref]) Thanks a contributor! - Adds automatic request signal abortion when the underlying socket closes in the Node.js adapter

  The Node.js adapter now automatically aborts the `request.signal` when the client connection is terminated. This enables better resource management and allows applications to properly handle client disconnections through the standard `AbortSignal` API.

- [[ref]]([ref]) [`32a8acb`]([ref]) Thanks a contributor! - Force sharpService to return a Uint8Array if Sharp returns a SharedArrayBuffer

- [[ref]]([ref]) [`a601186`]([ref]) Thanks a contributor! - Fixes relative links to docs that could not be opened in the editor.

## 5.13.10

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3
  - @astrojs/markdown-remark@6.3.7

## 5.13.9

### Patch Changes

- [[ref]]([ref]) [`54dcd04`]([ref]) Thanks a contributor! - Removes warning that caused unexpected console spam when using Bun

## 5.13.8

### Patch Changes

- [[ref]]([ref]) [`bd4a70b`]([ref]) Thanks a contributor! - Adds Vite version & integration versions to output of `astro info`

- [[ref]]([ref]) [`f75fd99`]([ref]) Thanks a contributor! - Fixes support for declarative Shadow DOM when using the `<ClientRouter>` component

- [[ref]]([ref]) [`f59581f`]([ref]) Thanks a contributor! - Improves error reporting for content collections by adding logging for configuration errors that had previously been silently ignored. Also adds a new error that is thrown if a live collection is used in `content.config.ts` rather than `live.config.ts`.

- [[ref]]([ref]) [`13f7d36`]([ref]) Thanks a contributor! - Fixes a regression in non node runtimes

## 5.13.7

### Patch Changes

- [[ref]]([ref]) [`72e14ab`]([ref]) Thanks a contributor! - Removes pinned package that is no longer needed.

- [[ref]]([ref]) [`17c7b03`]([ref]) Thanks a contributor! - Bumps `sharp` minimal version to `0.34.0`

## 5.13.6

### Patch Changes

- [[ref]]([ref]) [`e005855`]([ref]) Thanks a contributor! - Restores the ability to use Google Analytics `History change trigger` with the `<ClientRouter />`.

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

- [[ref]]([ref]) [`218e070`]([ref]) Thanks a contributor! - Updates dynamic route split regex to avoid infinite retries/exponential complexity

- [[ref]]([ref]) [`c1033be`]([ref]) Thanks a contributor! - Pins simple-swizzle to avoid compromised version

## 5.13.5

### Patch Changes

- [[ref]]([ref]) [`09c5db3`]([ref]) Thanks a contributor! - **BREAKING CHANGES only to the experimental CSP feature**

  The following runtime APIs of the `Astro` global have been renamed:
  - `Astro.insertDirective` to `Astro.csp.insertDirective`
  - `Astro.insertStyleResource` to `Astro.csp.insertStyleResource`
  - `Astro.insertStyleHash` to `Astro.csp.insertStyleHash`
  - `Astro.insertScriptResource` to `Astro.csp.insertScriptResource`
  - `Astro.insertScriptHash` to `Astro.csp.insertScriptHash`

  The following runtime APIs of the `APIContext` have been renamed:
  - `ctx.insertDirective` to `ctx.csp.insertDirective`
  - `ctx.insertStyleResource` to `ctx.csp.insertStyleResource`
  - `ctx.insertStyleHash` to `ctx.csp.insertStyleHash`
  - `ctx.insertScriptResource` to `ctx.csp.insertScriptResource`
  - `ctx.insertScriptHash` to `ctx.csp.insertScriptHash`

- [[ref]]([ref]) [`3224637`]([ref]) Thanks a contributor! - Fixes an issue where CSP headers were incorrectly injected in the development server.

- [[ref]]([ref]) [`3e2f20d`]([ref]) Thanks a contributor! - Adds support for experimental CSP when using experimental fonts

  Experimental fonts now integrate well with experimental CSP by injecting hashes for the styles it generates, as well as `font-src` directives.

  No action is required to benefit from it.

- [[ref]]([ref]) [`4b9fb73`]([ref]) Thanks a contributor! - Fixes a bug that caused cookies to not be correctly set when using middleware sequences

- [[ref]]([ref]) [`77281c4`]([ref]) Thanks a contributor! - Adds a missing export for `resolveSrc`, a documented image services utility.

## 5.13.4

### Patch Changes

- [[ref]]([ref]) [`86a1e40`]([ref]) Thanks a contributor! - Fixes `Astro.url.pathname` to respect `trailingSlash: 'never'` configuration when using a base path. Previously, the root path with a base would incorrectly return `/base/` instead of `/base` when `trailingSlash` was set to 'never'.

- [[ref]]([ref]) [`e81c4bd`]([ref]) Thanks a contributor! - Fixes a bug where actions named 'apply' do not work due to being a function prototype method.

## 5.13.3

### Patch Changes

- [[ref]]([ref]) [`d7d93e1`]([ref]) Thanks a contributor! - Fixes a bug where the types for the live content collections were not being generated correctly in dev mode

- [[ref]]([ref]) [`eadc9dd`]([ref]) Thanks a contributor! - Fixes JSON schema support for content collections using the `file()` loader

- [[ref]]([ref]) [`1a9107a`]([ref]) Thanks a contributor! - Ensures `Astro.currentLocale` returns the correct locale during SSG for pages that use a locale param (such as `[locale].astro` or `[locale]/index.astro`, which produce `[locale].html`)

## 5.13.2

### Patch Changes

- [`4d16de7`]([ref]) Thanks a contributor! - Improves the detection of remote paths in the `_image` endpoint. Now `href` parameters that start with `//` are considered remote paths.

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2
  - @astrojs/markdown-remark@6.3.6

## 5.13.1

### Patch Changes

- [[ref]]([ref]) [`f2490ab`]([ref]) Thanks a contributor! - Fixes the `experimental.chromeDevtoolsWorkspace` feature.

## 5.13.0

### Minor Changes

- [[ref]]([ref]) [`39911b8`]([ref]) Thanks a contributor! - Adds an experimental flag `staticImportMetaEnv` to disable the replacement of `import.meta.env` values with `process.env` calls and their coercion of environment variable values. This supersedes the `rawEnvValues` experimental flag, which is now removed.

  Astro allows you to configure a [type-safe schema for your environment variables](https://docs.astro.build/en/guides/environment-variables/#type-safe-environment-variables), and converts variables imported via `astro:env` into the expected type. This is the recommended way to use environment variables in Astro, as it allows you to easily see and manage whether your variables are public or secret, available on the client or only on the server at build time, and the data type of your values.

  However, you can still access environment variables through `process.env` and `import.meta.env` directly when needed. This was the only way to use environment variables in Astro before `astro:env` was added in Astro 5.0, and Astro's default handling of `import.meta.env` includes some logic that was only needed for earlier versions of Astro.

  The `experimental.staticImportMetaEnv` flag updates the behavior of `import.meta.env` to align with [Vite's handling of environment variables](https://vite.dev/guide/env-and-mode.html#env-variables) and for better ease of use with Astro's current implementations and features. **This will become the default behavior in Astro 6.0**, and this early preview is introduced as an experimental feature.

  Currently, non-public `import.meta.env` environment variables are replaced by a reference to `process.env`. Additionally, Astro may also convert the value type of your environment variables used through `import.meta.env`, which can prevent access to some values such as the strings `"true"` (which is converted to a boolean value), and `"1"` (which is converted to a number).

  The `experimental.staticImportMetaEnv` flag simplifies Astro's default behavior, making it easier to understand and use. Astro will no longer replace any `import.meta.env` environment variables with a `process.env` call, nor will it coerce values.

  To enable this feature, add the experimental flag in your Astro config and remove `rawEnvValues` if it was enabled:

  ```diff
  // astro.config.mjs
  import { defineConfig } from "astro/config";

  export default defineConfig({
  +  experimental: {
  +    staticImportMetaEnv: true
  -    rawEnvValues: false
  +  }
  });
  ```

  #### Updating your project

  If you were relying on Astro's default coercion, you may need to update your project code to apply it manually:

  ```diff
  // src/components/MyComponent.astro
  - const enabled: boolean = import.meta.env.ENABLED;
  + const enabled: boolean = import.meta.env.ENABLED === "true";
  ```

  If you were relying on the transformation into `process.env` calls, you may need to update your project code to apply it manually:

  ```diff
  // src/components/MyComponent.astro
  - const enabled: boolean = import.meta.env.DB_PASSWORD;
  + const enabled: boolean = process.env.DB_PASSWORD;
  ```

  You may also need to update types:

  ```diff
  // src/env.d.ts
  interface ImportMetaEnv {
    readonly PUBLIC_POKEAPI: string;
  -  readonly DB_PASSWORD: string;
  -  readonly ENABLED: boolean;
  +  readonly ENABLED: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }

  + namespace NodeJS {
  +  interface ProcessEnv {
  +    DB_PASSWORD: string;
  +  }
  + }
  ```

  See the [experimental static `import.meta.env` documentation](https://docs.astro.build/en/reference/experimental-flags/static-import-meta-env/) for more information about this feature. You can learn more about using environment variables in Astro, including `astro:env`, in the [environment variables documentation](https://docs.astro.build/en/guides/environment-variables/).

- [[ref]]([ref]) [`41ed3ac`]([ref]) Thanks a contributor! - Adds experimental support for automatic [Chrome DevTools workspace folders](https://developer.chrome.com/docs/devtools/workspaces)

  This feature allows you to edit files directly in the browser and have those changes reflected in your local file system via a connected workspace folder. This allows you to apply edits such as CSS tweaks without leaving your browser tab!

  With this feature enabled, the Astro dev server will automatically configure a Chrome DevTools workspace for your project. Your project will then appear as a workspace source, ready to connect. Then, changes that you make in the "Sources" panel are automatically saved to your project source code.

  To enable this feature, add the experimental flag `chromeDevtoolsWorkspace` to your Astro config:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      chromeDevtoolsWorkspace: true,
    },
  });
  ```

  See the [experimental Chrome DevTools workspace feature documentation](https://docs.astro.build/en/reference/experimental-flags/chrome-devtools-workspace/) for more information.

## 5.12.9

### Patch Changes

- [[ref]]([ref]) [`9518975`]([ref]) Thanks a contributor and a contributor! - Prevent double-prefixed redirect paths when using fallback and redirectToDefaultLocale together

  Fixes an issue where i18n fallback routes would generate double-prefixed paths (e.g., `/es/es/test/item1/`) when `fallback` and `redirectToDefaultLocale` configurations were used together. The fix adds proper checks to prevent double prefixing in route generation.

- [[ref]]([ref]) [`3e4cb8e`]([ref]) Thanks a contributor! - Fixes a bug that prevented HMR from working with inline styles

## 5.12.8

### Patch Changes

- [`0567fb7`]([ref]) Thanks a contributor! - Adds `//` to list of internal path prefixes that do not have automated trailing slash handling

- [[ref]]([ref]) [`b36e72f`]([ref]) Thanks a contributor! - Removes Astro Studio commands from the CLI help

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1
  - @astrojs/markdown-remark@6.3.5

## 5.12.7

### Patch Changes

- [[ref]]([ref]) [`f4e8889`]([ref]) Thanks a contributor! - Skips trailing slash handling for paths that start with `/.`.

- [[ref]]([ref]) [`34e6b3a`]([ref]) Thanks a contributor! - Fixes an issue where static redirects couldn't correctly generate a redirect when the destination is a prerendered route, and the `output` is set to `"server"`.

- [[ref]]([ref]) [`f4e8889`]([ref]) Thanks a contributor! - Fixes a bug that prevented images from being displayed in dev when using the Netlify adapter with `trailingSlash` set to `always`

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0
  - @astrojs/markdown-remark@6.3.4

## 5.12.6

### Patch Changes

- [[ref]]([ref]) [`29e9283`]([ref]) Thanks a contributor! - Fixes a regression introduced by a recent optimisation of how SVG images are emitted during the build.

- [[ref]]([ref]) [`592f08d`]([ref]) Thanks a contributor! - Fix the client router not submitting forms if the active URL contained a hash

- [[ref]]([ref]) [`d2e25c6`]([ref]) Thanks a contributor! - Fixes a bug that meant some remote image URLs could cause invalid filenames to be used for processed images

- [[ref]]([ref]) [`62bd071`]([ref]) Thanks a contributor! - Fixes a bug that prevented destroyed sessions from being deleted from storage unless the session had been loaded

## 5.12.5

### Patch Changes

- [[ref]]([ref]) [`19f53eb`]([ref]) Thanks a contributor! - Fixes a bug in i18n implementation, where Astro didn't emit the correct pages when `fallback` is enabled, and a locale uses a catch-all route, e.g. `src/pages/es/[...catchAll].astro`

- [[ref]]([ref]) [`31822c3`]([ref]) Thanks a contributor! - Fixes a bug that caused an error "serverEntrypointModule[_start] is not a function" in some adapters

## 5.12.4

### Patch Changes

- [[ref]]([ref]) [`e9206c1`]([ref]) Thanks a contributor! - Optimized the build pipeline for SVG images. Now, Astro doesn't reprocess images that have already been processed.

- [[ref]]([ref]) [`976879a`]([ref]) Thanks a contributor! - Fixes a bug where the property `Astro.routePattern`/`context.routePattern` wasn't updated when using a rewrite via middleware.

- [[ref]]([ref]) [`aafc4d7`]([ref]) Thanks a contributor! - Fixes a case where an error occurring in a middleware would show the dev overlay instead of the custom `500.astro` page

- [[ref]]([ref]) [`2309ada`]([ref]) Thanks a contributor! - Upgrades zod

- [[ref]]([ref]) [`186c201`]([ref]) Thanks a contributor! - Throws a more helpful error in dev if trying to use a server island without an adapter

- [[ref]]([ref]) [`3572d85`]([ref]) Thanks a contributor! - Fixes a bug where the CSP headers was incorrectly added to a page when using an adapter.

## 5.12.3

### Patch Changes

- [[ref]]([ref]) [`14807a4`]([ref]) Thanks a contributor! - Fixes a bug that caused builds to fail if a client directive was mistakenly added to an Astro component

- [[ref]]([ref]) [`4b03d9c`]([ref]) Thanks a contributor! - Fixes an issue where `getImage()` assigned the resized base URL to the srcset URL of `ImageTransform`, which matched the width, height, and format of the original image.

## 5.12.2

### Patch Changes

- [[ref]]([ref]) [`d2cb35d`]([ref]) Thanks a contributor! - Exposes the `Code` component `lang` prop type:

  ```ts
  import type { CodeLanguage } from 'astro';
  ```

- [[ref]]([ref]) [`5452ee6`]([ref]) Thanks a contributor! - Fixes a bug that prevented "key" from being used as a prop for Astro components in MDX

- [[ref]]([ref]) [`b5b39e4`]([ref]) Thanks a contributor! - Exits with non-zero exit code when config has an error

- [[ref]]([ref]) [`37458b3`]([ref]) Thanks a contributor! - Fixes a bug that meant that SVG components could no longer be serialized with `JSON.stringify`

- [[ref]]([ref]) [`c7a7dd5`]([ref]) Thanks a contributor! - Add module declaration for `?no-inline` asset imports

- [[ref]]([ref]) [`5a08fa2`]([ref]) Thanks a contributor! - Throw a more helpful error if defineLiveCollection is used outside of a live.config file

- [[ref]]([ref]) [`e7dd4e1`]([ref]) Thanks a contributor! - Warn if duplicate IDs are found by file loader

## 5.12.1

### Patch Changes

- [[ref]]([ref]) [`22e9087`]([ref]) Thanks a contributor! - Correct types to allow `priority` on all images

- [[ref]]([ref]) [`26c6b6d`]([ref]) Thanks a contributor! - Fixes a bug that caused a type error when defining session options without a driver

- [[ref]]([ref]) [`93322cb`]([ref]) Thanks a contributor! - Fixes an issue where Astro's default 404 route would incorrectly match routes containing "/404" in dev

- [[ref]]([ref]) [`687d253`]([ref]) Thanks a contributor! - Fixes a case where `astro:env` would not load the right environments variables in dev

- [[ref]]([ref]) [`6692c71`]([ref]) Thanks a contributor! - Improves error handling in live collections

- [[ref]]([ref]) [`144a950`]([ref]) Thanks a contributor! - Fixes a bug that caused some image service builds to fail

- [[ref]]([ref]) [`6692c71`]([ref]) Thanks a contributor! - Fixes a case where zod could not be imported from `astro:content` virtual module in live collection config

## 5.12.0

### Minor Changes

- [[ref]]([ref]) [`fe35ee2`]([ref]) Thanks a contributor! - Adds an experimental flag `rawEnvValues` to disable coercion of `import.meta.env` values (e.g. converting strings to other data types) that are populated from `process.env`

  Astro allows you to configure a [type-safe schema for your environment variables](https://docs.astro.build/en/guides/environment-variables/#type-safe-environment-variables), and converts variables imported via `astro:env` into the expected type.

  However, Astro also converts your environment variables used through `import.meta.env` in some cases, and this can prevent access to some values such as the strings `"true"` (which is converted to a boolean value), and `"1"` (which is converted to a number).

  The `experimental.rawEnvValues` flag disables coercion of `import.meta.env` values that are populated from `process.env`, allowing you to use the raw value.

  To enable this feature, add the experimental flag in your Astro config:

  ```diff
  import { defineConfig } from "astro/config"

  export default defineConfig({
  +  experimental: {
  +    rawEnvValues: true,
  +  }
  })
  ```

  If you were relying on this coercion, you may need to update your project code to apply it manually:

  ```ts diff
  - const enabled: boolean = import.meta.env.ENABLED
  + const enabled: boolean = import.meta.env.ENABLED === "true"
  ```

  See the [experimental raw environment variables reference docs](https://docs.astro.build/en/reference/experimental-flags/raw-env-values/) for more information.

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

### Patch Changes

- Updated dependencies [[`6bd5f75`]([ref])]:
  - @astrojs/markdown-remark@6.3.3

## 5.11.2

### Patch Changes

- [[ref]]([ref]) [`2eb77d8`]([ref]) Thanks a contributor! - Allows using `tsconfig` `compilerOptions.paths` without setting `compilerOptions.baseUrl`

- [[ref]]([ref]) [`10189c0`]([ref]) Thanks a contributor! - Fixes the incorrect CSS import path shown in the terminal message during Tailwind integration setup.

## 5.11.1

### Patch Changes

- [[ref]]([ref]) [`3276b79`]([ref]) Thanks a contributor! - Fixes a problem where importing animated `.avif` files returns a `NoImageMetadata` error.

- [[ref]]([ref]) [`0c4d5f8`]([ref]) Thanks a contributor! - Fixes a `<ClientRouter />` bug where the fallback view transition animations when exiting a page
  ran too early for browsers that do not support the View Transition API.
  This bug prevented `event.viewTransition?.skipTransition()` from skipping the page exit animation
  when used in an `astro:before-swap` event hook.

## 5.11.0

### Minor Changes

- [[ref]]([ref]) [`db8f8be`]([ref]) Thanks a contributor! - Updates the `NodeApp.match()` function in the Adapter API to accept a second, optional parameter to allow adapter authors to add headers to static, prerendered pages.

  `NodeApp.match(request)` currently checks whether there is a route that matches the given `Request`. If there is a prerendered route, the function returns `undefined`, because static routes are already rendered and their headers cannot be updated.

  When the new, optional boolean parameter is passed (e.g. `NodeApp.match(request, true)`), Astro will return the first matched route, even when it's a prerendered route. This allows your adapter to now access static routes and provides the opportunity to set headers for these pages, for example, to implement a Content Security Policy (CSP).

### Patch Changes

- [[ref]]([ref]) [`42562f9`]([ref]) Thanks a contributor! - Fixes a bug where server islands wouldn't be correctly rendered when they are rendered inside fragments.

  Now the following examples work as expected:

  ```astro
  ---
  import { Cart } from '../components/Cart.astro';
  ---

  <>
    <Cart server:defer />
  </>

  <Fragment slot="rest">
    <Cart server:defer>
      <div slot="fallback">Not working</div>
    </Cart>
  </Fragment>
  ```

- [[ref]]([ref]) [`8d238bc`]([ref]) Thanks a contributor! - Fixes a bug where i18n fallback rewrites didn't work in dynamic pages.

## 5.10.2

### Patch Changes

- [[ref]]([ref]) [`3cbedae`]([ref]) Thanks a contributor! - Fix routePattern JSDoc examples to show correct return values

- [[ref]]([ref]) [`de6cfd6`]([ref]) Thanks a contributor! - Fixes a case where `astro:config/client` and `astro:config/server` virtual modules would not contain config passed to integrations `updateConfig()` during the build

- [[ref]]([ref]) [`a160d1e`]([ref]) Thanks a contributor! - Removes the requirement to set `type: 'live'` when defining experimental live content collections

  Previously, live collections required a `type` and `loader` configured. Now, Astro can determine that your collection is a `live` collection without defining it explicitly.

  This means it is now safe to remove `type: 'live'` from your collections defined in `src/live.config.ts`:

  ```diff
  import { defineLiveCollection } from 'astro:content';
  import { storeLoader } from '@mystore/astro-loader';

  const products = defineLiveCollection({
  -  type: 'live',
    loader: storeLoader({
      apiKey: process.env.STORE_API_KEY,
      endpoint: 'https://api.mystore.com/v1',
    }),
  });

  export const collections = { products };
  ```

  This is not a breaking change: your existing live collections will continue to work even if you still include `type: 'live'`. However, we suggest removing this line at your earliest convenience for future compatibility when the feature becomes stable and this config option may be removed entirely.

- [[ref]]([ref]) [`598da21`]([ref]) Thanks a contributor! - Fixes a broken link on the default 404 page in development

## 5.10.1

### Patch Changes

- [[ref]]([ref]) [`609044c`]([ref]) Thanks a contributor! - Fixes a bug in live collections that caused it to incorrectly complain about the collection being defined in the wrong file

- [[ref]]([ref]) [`b258d86`]([ref]) Thanks a contributor! - Fixes rendering of special boolean attributes for custom elements

- [[ref]]([ref]) [`e718375`]([ref]) Thanks a contributor! - Fixes a case where the toolbar audit would incorrectly flag images processed by Astro in content collections documents

- [[ref]]([ref]) [`f077b68`]([ref]) Thanks a contributor! - Adds `lastModified` field to experimental live collection cache hints

  Live loaders can now set a `lastModified` field in the cache hints for entries and collections to indicate when the data was last modified. This is then available in the `cacheHint` field returned by `getCollection` and `getEntry`.

- [[ref]]([ref]) [`08f34b1`]([ref]) Thanks a contributor! - Adds an informative message in dev mode when the CSP feature is enabled.

- [[ref]]([ref]) [`82aad62`]([ref]) Thanks a contributor! - Fixes a bug where inline styles and scripts didn't work when CSP was enabled. Now when adding `<styles>` elements inside an Astro component, their hashes care correctly computed.

- [[ref]]([ref]) [`0b4c641`]([ref]) Thanks a contributor! - Updates wrong link

## 5.10.0

### Minor Changes

- [[ref]]([ref]) [`e615216`]([ref]) Thanks a contributor! - Adds a new `priority` attribute for Astro's image components.

  This change introduces a new `priority` option for the `<Image />` and `<Picture />` components, which automatically sets the `loading`, `decoding`, and `fetchpriority` attributes to their optimal values for above-the-fold images which should be loaded immediately.

  It is a boolean prop, and you can use the shorthand syntax by simply adding `priority` as a prop to the `<Image />` or `<Picture />` component. When set, it will apply the following attributes:
  - `loading="eager"`
  - `decoding="sync"`
  - `fetchpriority="high"`

  The individual attributes can still be set manually if you need to customize your images further.

  By default, the Astro [`<Image />` component](https://docs.astro.build/en/guides/images/#display-optimized-images-with-the-image--component) generates `<img>` tags that lazy-load their content by setting `loading="lazy"` and `decoding="async"`. This improves performance by deferring the loading of images that are not immediately visible in the viewport, and gives the best scores in performance audits like Lighthouse.

  The new `priority` attribute will override those defaults and automatically add the best settings for your high-priority assets.

  This option was previously available for experimental responsive images, but now it is a standard feature for all images.

  #### Usage

  ```astro
  <Image src="/path/to/image.jpg" alt="An example image" priority />
  ```

  > [!Note]
  > You should only use the `priority` option for images that are critical to the initial rendering of the page, and ideally only one image per page. This is often an image identified as the [LCP element](https://web.dev/articles/lcp) when running Lighthouse tests. Using it for too many images will lead to performance issues, as it forces the browser to load those images immediately, potentially blocking the rendering of other content.

- [[ref]]([ref]) [`e615216`]([ref]) Thanks a contributor! - The responsive images feature introduced behind a flag in [v5.0.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#500) is no longer experimental and is available for general use.

  The new responsive images feature in Astro automatically generates optimized images for different screen sizes and resolutions, and applies the correct attributes to ensure that images are displayed correctly on all devices.

  Enable the `image.responsiveStyles` option in your Astro config. Then, set a `layout` attribute on any <Image /> or <Picture /> component, or configure a default `image.layout`, for instantly responsive images with automatically generated `srcset` and `sizes` attributes based on the image's dimensions and the layout type.

  Displaying images correctly on the web can be challenging, and is one of the most common performance issues seen in sites. This new feature simplifies the most challenging part of the process: serving your site visitor an image optimized for their viewing experience, and for your website's performance.

  For full details, see the updated [Image guide](https://docs.astro.build/en/guides/images/#responsive-image-behavior).

  #### Migration from Experimental Responsive Images

  The `experimental.responsiveImages` flag has been removed, and all experimental image configuration options have been renamed to their final names.

  If you were using the experimental responsive images feature, you'll need to update your configuration:

  ##### Remove the experimental flag

  ```diff
  export default defineConfig({
     experimental: {
  -    responsiveImages: true,
     },
  });
  ```

  ##### Update image configuration options

  During the experimental phase, default styles were applied automatically to responsive images. Now, you need to explicitly set the `responsiveStyles` option to `true` if you want these styles applied.

  ```diff
  export default defineConfig({
    image: {
  +    responsiveStyles: true,
    },
  });
  ```

  The experimental image configuration options have been renamed:

  **Before:**

  ```js
  export default defineConfig({
    image: {
      experimentalLayout: 'constrained',
      experimentalObjectFit: 'cover',
      experimentalObjectPosition: 'center',
      experimentalBreakpoints: [640, 750, 828, 1080, 1280],
      experimentalDefaultStyles: true,
    },
    experimental: {
      responsiveImages: true,
    },
  });
  ```

  **After:**

  ```js
  export default defineConfig({
    image: {
      layout: 'constrained',
      objectFit: 'cover',
      objectPosition: 'center',
      breakpoints: [640, 750, 828, 1080, 1280],
      responsiveStyles: true, // This is now *false* by default
    },
  });
  ```

  ##### Component usage remains the same

  The `layout`, `fit`, and `position` props on `<Image>` and `<Picture>` components work exactly the same as before:

  ```astro
  <Image
    src={myImage}
    alt="A responsive image"
    layout="constrained"
    fit="cover"
    position="center"
  />
  ```

  If you weren't using the experimental responsive images feature, no changes are required.

  Please see the [Image guide](https://docs.astro.build/en/guides/images/#responsive-image-behavior) for more information on using responsive images in Astro.

- [[ref]]([ref]) [`3c04c1f`]([ref]) Thanks a contributor! - Adds experimental support for live content collections

  Live content collections are a new type of [content collection](https://docs.astro.build/en/guides/content-collections/) that fetch their data at runtime rather than build time. This allows you to access frequently-updated data from CMSs, APIs, databases, or other sources using a unified API, without needing to rebuild your site when the data changes.

  #### Live collections vs build-time collections

  In Astro 5.0, the content layer API added support for adding diverse content sources to content collections. You can create loaders that fetch data from any source at build time, and then access it inside a page via `getEntry()` and `getCollection()`. The data is cached between builds, giving fast access and updates.

  However there is no method for updating the data store between builds, meaning any updates to the data need a full site deploy, even if the pages are rendered on-demand. This means that content collections are not suitable for pages that update frequently. Instead, today these pages tend to access the APIs directly in the frontmatter. This works, but leads to a lot of boilerplate, and means users don't benefit from the simple, unified API that content loaders offer. In most cases users tend to individually create loader libraries that they share between pages.

  Live content collections solve this problem by allowing you to create loaders that fetch data at runtime, rather than build time. This means that the data is always up-to-date, without needing to rebuild the site.

  #### How to use

  To enable live collections add the `experimental.liveContentCollections` flag to your `astro.config.mjs` file:

  ```js title="astro.config.mjs"
  {
    experimental: {
      liveContentCollections: true,
    },
  }
  ```

  Then create a new `src/live.config.ts` file (alongside your `src/content.config.ts` if you have one) to define your live collections with a [live loader](https://docs.astro.build/en/reference/experimental-flags/live-content-collections/#creating-a-live-loader) and optionally a [schema](https://docs.astro.build/en/reference/experimental-flags/live-content-collections/#using-zod-schemas) using the new `defineLiveCollection()` function from the `astro:content` module.

  ```ts title="src/live.config.ts"
  import { defineLiveCollection } from 'astro:content';
  import { storeLoader } from '@mystore/astro-loader';

  const products = defineLiveCollection({
    type: 'live',
    loader: storeLoader({
      apiKey: process.env.STORE_API_KEY,
      endpoint: 'https://api.mystore.com/v1',
    }),
  });

  export const collections = { products };
  ```

  You can then use the dedicated `getLiveCollection()` and `getLiveEntry()` functions to access your live data:

  ```astro
  ---
  import { getLiveCollection, getLiveEntry, render } from 'astro:content';

  // Get all products
  const { entries: allProducts, error } = await getLiveCollection('products');
  if (error) {
    // Handle error appropriately
    console.error(error.message);
  }

  // Get products with a filter (if supported by your loader)
  const { entries: electronics } = await getLiveCollection('products', { category: 'electronics' });

  // Get a single product by ID (string syntax)
  const { entry: product, error: productError } = await getLiveEntry('products', Astro.params.id);
  if (productError) {
    return Astro.redirect('/404');
  }

  // Get a single product with a custom query (if supported by your loader) using a filter object
  const { entry: productBySlug } = await getLiveEntry('products', { slug: Astro.params.slug });

  const { Content } = await render(product);
  ---

  <h1>{product.title}</h1>
  <Content />
  ```

  See [the docs for the experimental live content collections feature](https://docs.astro.build/en/reference/experimental-flags/live-content-collections/) for more details on how to use this feature, including how to create a live loader. Please give feedback on [the RFC PR]([ref]) if you have any suggestions or issues.

### Patch Changes

- [[ref]]([ref]) [`304df34`]([ref]) Thanks a contributor! - Fixes an issue where `report-uri` wasn't available in `experimental.csp.directives`, causing a typing error and a runtime validation error.

- [[ref]]([ref]) [`304df34`]([ref]) Thanks a contributor! - Fixes a type error for the CSP directives `upgrade-insecure-requests`, `sandbox`, and `trusted-type`.

- [[ref]]([ref]) [`fe8f61a`]([ref]) Thanks a contributor! - Fixes a case where the dev toolbar would crash if it could not retrieve some essential data

- [[ref]]([ref]) [`0a31d99`]([ref]) Thanks a contributor! - Fixes a case where Astro Actions types would be broken when using a `tsconfig.json` with `"moduleResolution": "nodenext"`

## 5.9.4

### Patch Changes

- [[ref]]([ref]) [`7eb88f1`]([ref]) Thanks a contributor! - Fixes an issue that caused errors when using an adapter-provided session driver with custom options

- [[ref]]([ref]) [`448bddc`]([ref]) Thanks a contributor! - Fixes a bug where quotes were not added to the 'strict-dynamic' CSP directive

## 5.9.3

### Patch Changes

- [[ref]]([ref]) [`a9ac5ed`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Content Security Policy (CSP) only**

  Changes the behavior of experimental Content Security Policy (CSP) to now serve hashes differently depending on whether or not a page is prerendered:
  - Via the `<meta>` element for static pages.
  - Via the `Response` header `content-security-policy` for on-demand rendered pages.

  This new strategy allows you to add CSP content that is not supported in a `<meta>` element (e.g. `report-uri`, `frame-ancestors`, and sandbox directives) to on-demand rendered pages.

  No change to your project code is required as this is an implementation detail. However, this will result in a different HTML output for pages that are rendered on demand. Please check your production site to verify that CSP is working as intended.

  To keep up to date with this developing feature, or to leave feedback, visit the [CSP Roadmap proposal](https://github.com/withastro/roadmap/blob/feat/rfc-csp/proposals/0055-csp.md).

- [[ref]]([ref]) [`953a249`]([ref]) Thanks a contributor! - Adds a new Astro Adapter Feature called `experimentalStaticHeaders` to allow your adapter to receive the `Headers` for rendered static pages.

  Adapters that enable support for this feature can access header values directly, affecting their handling of some Astro features such as Content Security Policy (CSP). For example, Astro will no longer serve the CSP `<meta http-equiv="content-security-policy">` element in static pages to adapters with this support.

  Astro will serve the value of the header inside a map that can be retrieved from the hook `astro:build:generated`. Adapters can read this mapping and use their hosting headers capabilities to create a configuration file.

  A new field called `experimentalRouteToHeaders` will contain a map of `Map<IntegrationResolvedRoute, Headers>` where the `Headers` type contains the headers emitted by the rendered static route.

  To enable support for this experimental Astro Adapter Feature, add it to your `adapterFeatures` in your adapter config:

  ```js
  // my-adapter.mjs
  export default function createIntegration() {
    return {
      name: '@example/my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: '@example/my-adapter',
            serverEntrypoint: '@example/my-adapter/server.js',
            adapterFeatures: {
              experimentalStaticHeaders: true,
            },
          });
        },
      },
    };
  }
  ```

  See the [Adapter API docs](https://docs.astro.build/en/reference/adapter-reference/#adapter-features) for more information about providing adapter features.

- [[ref]]([ref]) [`af83b85`]([ref]) Thanks a contributor! - Fixes issues with fallback route pattern matching when `i18n.routing.fallbackType` is `rewrite`.
  - Adds conditions for route matching in `generatePath` when building fallback routes and checking for existing translated pages

  Now for a route to be matched it needs to be inside a named `[locale]` folder. This fixes an issue where `route.pattern.test()` incorrectly matched dynamic routes, causing the page to be skipped.
  - Adds conditions for route matching in `findRouteToRewrite`

  Now the requested pathname must exist in `route.distURL` for a dynamic route to match. This fixes an issue where `route.pattern.test()` incorrectly matched dynamic routes, causing the build to fail.

- [[ref]]([ref]) [`1cd8c3b`]([ref]) Thanks a contributor! - Fixes an edge case where `isPrerendered` was incorrectly set to `false` for static redirects.

- [[ref]]([ref]) [`953a249`]([ref]) Thanks a contributor! - Fixes an issue where the experimental CSP `meta` element wasn't placed in the `<head>` element as early as possible, causing these policies to not apply to styles and scripts that came before the `meta` element.

## 5.9.2

### Patch Changes

- [[ref]]([ref]) [`423fe60`]([ref]) Thanks a contributor! - Fixes a bug where Astro added quotes to the CSP resources.

  Only certain resources require quotes (e.g. `'self'` but not `https://cdn.example.com`), so Astro no longer adds quotes to any resources. You must now provide the quotes yourself for resources such as `'self'` when necessary:

  ```diff
  export default defineConfig({
    experimental: {
      csp: {
        styleDirective: {
          resources: [
  -          "self",
  +          "'self'",
            "https://cdn.example.com"
          ]
        }
      }
    }
  })
  ```

- [[ref]]([ref]) [`76c5480`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Content Security Policy feature only**

  Removes support for experimental Content Security Policy (CSP) when using the `<ClientRouter />` component for view transitions.

  It is no longer possible to enable experimental CSP while using Astro's view transitions. Support was already unstable with the `<ClientRouter />` because CSP required making its underlying implementation asynchronous. This caused breaking changes for several users and therefore, this PR removes support completely.

  If you are currently using the component for view transitions, please remove the experimental CSP flag as they cannot be used together.

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
  -   csp: true
     }
  });
  ```

  Alternatively, to continue using experimental CSP in your project, you can [consider migrating to the browser native View Transition API](https://events-3bg.pages.dev/jotter/astro-view-transitions/) and remove the `<ClientRouter />` from your project. You may be able to achieve similar results if you are not using Astro's enhancements to the native View Transitions and Navigation APIs.

  Support might be reintroduced in future releases. You can follow this experimental feature's development in [the CSP RFC](https://github.com/withastro/roadmap/blob/feat/rfc-csp/proposals/0055-csp.md).

## 5.9.1

### Patch Changes

- [[ref]]([ref]) [`7a1303d`]([ref]) Thanks a contributor! - Fix bug where error pages would return invalid bodies if the upstream response was compressed

- [[ref]]([ref]) [`051bc30`]([ref]) Thanks a contributor! - Fixes a bug where vite virtual module ids were incorrectly added in the dev server

- [[ref]]([ref]) [`81f71ca`]([ref]) Thanks a contributor! - Fixes wrong contents in CSP meta tag.

- [[ref]]([ref]) [`8246bcc`]([ref]) Thanks a contributor! - Fixes a bug that caused view transition names to be lost.

- [[ref]]([ref]) [`37fa0a2`]([ref]) Thanks a contributor! - fix fallback not being removed when server island is rendered

## 5.9.0

### Minor Changes

- [[ref]]([ref]) [`0eafe14`]([ref]) Thanks a contributor! - Adds experimental Content Security Policy (CSP) support

  CSP is an important feature to provide fine-grained control over resources that can or cannot be downloaded and executed by a document. In particular, it can help protect against [cross-site scripting (XSS)](https://developer.mozilla.org/en-US/docs/Glossary/Cross-site_scripting) attacks.

  Enabling this feature adds additional security to Astro's handling of processed and bundled scripts and styles by default, and allows you to further configure these, and additional, content types. This new experimental feature has been designed to work in every Astro rendering environment (static pages, dynamic pages and single page applications), while giving you maximum flexibility and with type-safety in mind.

  It is compatible with most of Astro's features such as client islands, and server islands, although Astro's view transitions using the `<ClientRouter />` are not yet fully supported. Inline scripts are not supported out of the box, but you can provide your own hashes for external and inline scripts.

  To enable this feature, add the experimental flag in your Astro config:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      csp: true,
    },
  });
  ```

  For more information on enabling and using this feature in your project, see the [Experimental CSP docs](https://docs.astro.build/en/reference/experimental-flags/csp/).

  For a complete overview, and to give feedback on this experimental API, see the [Content Security Policy RFC](https://github.com/withastro/roadmap/blob/feat/rfc-csp/proposals/0055-csp.md).

- [[ref]]([ref]) [`1766d22`]([ref]) Thanks a contributor! - Provides a Markdown renderer to content loaders

  When creating a content loader, you will now have access to a `renderMarkdown` function that allows you to render Markdown content directly within your loaders. It uses the same settings and plugins as the renderer used for Markdown files in Astro, and follows any Markdown settings you have configured in your Astro project.

  This allows you to render Markdown content from various sources, such as a CMS or other data sources, directly in your loaders without needing to preprocess the Markdown content separately.

  ```ts
  import type { Loader } from 'astro/loaders';
  import { loadFromCMS } from './cms';

  export function myLoader(settings): Loader {
    return {
      name: 'my-loader',
      async load({ renderMarkdown, store }) {
        const entries = await loadFromCMS();

        store.clear();

        for (const entry of entries) {
          // Assume each entry has a 'content' field with markdown content
          store.set({
            id: entry.id,
            data: entry,
            rendered: await renderMarkdown(entry.content),
          });
        }
      },
    };
  }
  ```

  The return value of `renderMarkdown` is an object with two properties: `html` and `metadata`. These match the `rendered` property of content entries in content collections, so you can use them to render the content in your components or pages.

  ```astro
  ---
  import { getEntry, render } from 'astro:content';
  const entry = await getEntry('my-collection', Astro.params.id);
  const { Content } = await render(entry);
  ---

  <Content />
  ```

  For more information, see the [Content Loader API docs](https://docs.astro.build/en/reference/content-loader-reference/#rendermarkdown).

- [[ref]]([ref]) [`62f0668`]([ref]) Thanks a contributor! - Adds an option for integration authors to suppress adapter warning/errors in `supportedAstroFeatures`. This is useful when either a warning/error isn't applicable in a specific context or the default one might conflict and confuse users.

  To do so, you can add `suppress: "all"` (to suppress both the default and custom message) or `suppress: "default"` (to only suppress the default one):

  ```ts
  setAdapter({
    name: 'my-astro-integration',
    supportedAstroFeatures: {
      staticOutput: 'stable',
      hybridOutput: 'stable',
      sharpImageService: {
        support: 'limited',
        message:
          "The sharp image service isn't available in the deploy environment, but will be used by prerendered pages on build.",
        suppress: 'default',
      },
    },
  });
  ```

  For more information, see the [Adapter API reference docs](https://docs.astro.build/en/reference/adapter-reference/#astro-features).

## 5.8.2

### Patch Changes

- [[ref]]([ref]) [`5a7797f`]([ref]) Thanks a contributor! - Fixes a bug that caused `Astro.rewrite` to fail when used in `sequence`d middleware

- [[ref]]([ref]) [`442b841`]([ref]) Thanks a contributor! - Fixes rendering of the `download` attribute when it has a boolean value

## 5.8.1

### Patch Changes

- [[ref]]([ref]) [`de2fc9b`]([ref]) Thanks a contributor! - Fixes rendering of the `popover` attribute when it has a boolean value

- [[ref]]([ref]) [`45ae95a`]([ref]) Thanks a contributor! - Allows disabling default styles for responsive images

  This change adds a new `image.experimentalDefaultStyles` option that allows you to disable the default styles applied to responsive images.

  When using experimental responsive images, Astro applies default styles to ensure the images resize correctly. In most cases this is what you want – and they are applied with low specificity so your own styles override them. However in some cases you may want to disable these default styles entirely. This is particularly useful when using Tailwind 4, because it uses CSS cascade layers to apply styles, making it difficult to override the default styles.

  `image.experimentalDefaultStyles` is a boolean option that defaults to `true`, so you can change it in your Astro config file like this:

  ```js
  export default {
    image: {
      experimentalDefaultStyles: false,
    },
    experimental: {
      responsiveImages: true,
    },
  };
  ```

- [[ref]]([ref]) [`cb1a168`]([ref]) Thanks a contributor! - Fixes the warning shown when client directives are used on Astro components

- [[ref]]([ref]) [`da266d0`]([ref]) Thanks a contributor! - Allows using server islands in mdx files

- [[ref]]([ref]) [`fbcfa68`]([ref]) Thanks a contributor! - Export type `AstroSession` to allow use in explicitly typed safe code.

## 5.8.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

### Patch Changes

- Updated dependencies [[`3c3b492`]([ref])]:
  - @astrojs/telemetry@3.3.0
  - @astrojs/markdown-remark@6.3.2

## 5.7.14

### Patch Changes

- [[ref]]([ref]) [`3aa5337`]([ref]) Thanks a contributor! - Ignores lightningcss unsupported pseudo-class warning.

- [[ref]]([ref]) [`5a6d2ae`]([ref]) Thanks a contributor! - Fixes an issue where session modules would fail to resolve in Node.js < 20.6

- [[ref]]([ref]) [`f7f712c`]([ref]) Thanks a contributor! - Stop toolbar settings from overflowing

- [[ref]]([ref]) [`85b19d8`]([ref]) Thanks a contributor! - Exclude pre tags from `a11y-no-noninteractive-tabindex` audit check.

- [[ref]]([ref]) [`50ef568`]([ref]) Thanks a contributor! - Fixes a bug where highlights and tooltips render over the audit list window.

- [[ref]]([ref]) [`e9fc456`]([ref]) Thanks a contributor! - Expand ActionError codes to include all IANA-registered HTTP error codes.

- [[ref]]([ref]) [`866285a`]([ref]) Thanks a contributor! - Replaces internal CSS chunking behavior for Astro components' scoped styles to use Vite's `cssScopeTo` feature. The feature is a port of Astro's implementation so this should not change the behavior.

## 5.7.13

### Patch Changes

- [[ref]]([ref]) [`a2e8463`]([ref]) Thanks a contributor! - Adds new content collections errors

- [[ref]]([ref]) [`7d0b7ac`]([ref]) Thanks a contributor! - Fixes a case where an error would not be thrown when using the `<Font />` component from the experimental fonts API without adding fonts in the Astro config

- [[ref]]([ref]) [`d7a1889`]([ref]) Thanks a contributor! - Fixes the experimental fonts API to correctly take `config.base`, `config.build.assets` and `config.build.assetsPrefix` into account

- [[ref]]([ref]) [`a56b8ea`]([ref]) Thanks a contributor! - Fixed an issue where looping GIF animation would stop when converted to WebP

- [[ref]]([ref]) [`0489d8f`]([ref]) Thanks a contributor! - Fix build errors being ignored when build.concurrency > 1

## 5.7.12

### Patch Changes

- [[ref]]([ref]) [`a079c21`]([ref]) Thanks a contributor! - Improves handling of font URLs not ending with a file extension when using the experimental fonts API

- [[ref]]([ref]) [`7d3127d`]([ref]) Thanks a contributor! - Allows the ClientRouter to open new tabs or windows when submitting forms by clicking while holding the Cmd, Ctrl, or Shift key.

- [[ref]]([ref]) [`d874fe0`]([ref]) Thanks a contributor! - Fixes a case where font sources with relative protocol URLs would fail when using the experimental fonts API

- [[ref]]([ref]) [`5e582e7`]([ref]) Thanks a contributor! - Allows inferring `weight` and `style` when using the local provider of the experimental fonts API

  If you want Astro to infer those properties directly from your local font files, leave them undefined:

  ```js
  {
    // No weight specified: infer
    style: 'normal'; // Do not infer
  }
  ```

## 5.7.11

### Patch Changes

- [[ref]]([ref]) [`30aec73`]([ref]) Thanks a contributor! - Loosen content layer schema types

- [[ref]]([ref]) [`5816b8a`]([ref]) Thanks a contributor! - Updates `unifont` to support subsets when using the `google` provider with the experimental fonts API

- [[ref]]([ref]) [`d4547ba`]([ref]) Thanks a contributor! - Adds a terminal warning when a remote provider returns no data for a family when using the experimental fonts API

- [[ref]]([ref]) [`f599463`]([ref]) Thanks a contributor! - Fixes optimized fallback css generation to properly add a `src` when using the experimental fonts API

- [[ref]]([ref]) [`6935540`]([ref]) Thanks a contributor! - Fix cookies set after middleware did a rewrite with `next(url)` not being applied

- [[ref]]([ref]) [`4a56d0a`]([ref]) Thanks a contributor! - Improved the error handling of certain error cases.

## 5.7.10

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 5.7.9

### Patch Changes

- [[ref]]([ref]) [`2103991`]([ref]) Thanks a contributor! - Fixes height for responsive images

## 5.7.8

### Patch Changes

- [[ref]]([ref]) [`b32dffa`]([ref]) Thanks a contributor! - Updates `unifont` to fix a case where a `unicodeRange` related error would be thrown when using the experimental fonts API

## 5.7.7

### Patch Changes

- [[ref]]([ref]) [`28f8716`]([ref]) Thanks a contributor! - Updates unifont to latest and adds support for `fetch` options from remote providers when using the experimental fonts API

- [[ref]]([ref]) [`60d5be4`]([ref]) Thanks a contributor! - Fixes a bug where Astro couldn't probably use `inferSize` for images that contain apostrophe `'` in their name.

- [[ref]]([ref]) [`ab98f88`]([ref]) Thanks a contributor! - Improves the configuration reference docs for the `adapter` entry with more relevant text and links.

- [[ref]]([ref]) [`b4929ae`]([ref]) Thanks a contributor! - Fixes typechecking for content config schema

- [[ref]]([ref]) [`a7b2dc6`]([ref]) Thanks a contributor! - Reduces the amount of preloaded files for the local provider when using the experimental fonts API

- [[ref]]([ref]) [`a7b2dc6`]([ref]) Thanks a contributor! - Fixes a case where invalid CSS was emitted when using an experimental fonts API family name containing a space

## 5.7.6

### Patch Changes

- [[ref]]([ref]) [`659904b`]([ref]) Thanks a contributor! - Fixes a bug where empty fallbacks could not be provided when using the experimental fonts API

- [[ref]]([ref]) [`18e1b97`]([ref]) Thanks a contributor! - Improves the `UnsupportedExternalRedirect` error message to include more details such as the concerned destination

- [[ref]]([ref]) [`659904b`]([ref]) Thanks a contributor! - Simplifies styles for experimental responsive images

  :warning: **BREAKING CHANGE FOR EXPERIMENTAL RESPONSIVE IMAGES ONLY** :warning:

  The generated styles for image layouts are now simpler and easier to override. Previously the responsive image component used CSS to set the size and aspect ratio of the images, but this is no longer needed. Now the styles just include `object-fit` and `object-position` for all images, and sets `max-width: 100%` for constrained images and `width: 100%` for full-width images.

  This is an implementation change only, and most users will see no change. However, it may affect any custom styles you have added to your responsive images. Please check your rendered images to determine whether any change to your CSS is needed.

  The styles now use the [`:where()` pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/:where), which has a [specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity) of 0, meaning that it is easy to override with your own styles. You can now be sure that your own classes will always override the applied styles, as will global styles on `img`.

  An exception is Tailwind 4, which uses [cascade layers](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer), meaning the rules are always lower specificity. Astro supports browsers that do not support cascade layers, so we cannot use this. If you need to override the styles using Tailwind 4, you must use `!important` classes. Do check if this is needed though: there may be a layout that is more appropriate for your use case.

- [[ref]]([ref]) [`659904b`]([ref]) Thanks a contributor! - Adds warnings about using local font files in the `publicDir` when the experimental fonts API is enabled.

- [[ref]]([ref]) [`659904b`]([ref]) Thanks a contributor! - Renames experimental responsive image layout option from "responsive" to "constrained"

  :warning: **BREAKING CHANGE FOR EXPERIMENTAL RESPONSIVE IMAGES ONLY** :warning:

  The layout option called `"responsive"` is renamed to `"constrained"` to better reflect its behavior.

  The previous name was causing confusion, because it is also the name of the feature. The `responsive` layout option is specifically for images that are displayed at the requested size, unless they do not fit the width of their container, at which point they would be scaled down to fit. They do not get scaled beyond the intrinsic size of the source image, or the `width` prop if provided.

  It became clear from user feedback that many people (understandably) thought that they needed to set `layout` to `responsive` if they wanted to use responsive images. They then struggled with overriding styles to make the image scale up for full-width hero images, for example, when they should have been using `full-width` layout. Renaming the layout to `constrained` should make it clearer that this layout is for when you want to constrain the maximum size of the image, but allow it to scale-down.

  #### Upgrading

  If you set a default `image.experimentalLayout` in your `astro.config.mjs`, or set it on a per-image basis using the `layout` prop, you will need to change all occurrences to `constrained`:

  ```diff lang="ts"
  // astro.config.mjs
  export default {
    image: {
  -    experimentalLayout: 'responsive',
  +    experimentalLayout: 'constrained',
    },
  }
  ```

  ```diff lang="astro"
  // src/pages/index.astro
  ---
  import { Image } from 'astro:assets';
  ---
  - <Image src="/image.jpg" layout="responsive" />
  + <Image src="/image.jpg" layout="constrained" />
  ```

  Please [give feedback on the RFC]([ref]) if you have any questions or comments about the responsive images API.

## 5.7.5

### Patch Changes

- [[ref]]([ref]) [`620d15d`]([ref]) Thanks a contributor! - Adds `server.allowedHosts` docs comment to `AstroUserConfig`

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

- [[ref]]([ref]) [`73f24d4`]([ref]) Thanks a contributor! - Fixes an issue where `Astro.originPathname` wasn't returning the correct value when using rewrites.

- [[ref]]([ref]) [`42388b2`]([ref]) Thanks a contributor! - Fixes a case where an experimental fonts API error would be thrown when using another `astro:assets` API

- [[ref]]([ref]) [`4931457`]([ref]) Thanks a contributor! - Fixes `fontProviders.google()` so it can forward options to the unifont provider, when using the experimental fonts API

- Updated dependencies [[`5dd2d3f`]([ref])]:
  - @astrojs/telemetry@3.2.1

## 5.7.4

### Patch Changes

- [[ref]]([ref]) [`ffbe8f2`]([ref]) Thanks a contributor! - Fixes a bug that caused a session error to be logged when using actions without sessions

- [[ref]]([ref]) [`6744842`]([ref]) Thanks a contributor! - Fixes a case where extra font sources were removed when using the experimental fonts API

- [[ref]]([ref]) [`d75cac4`]([ref]) Thanks a contributor! - The experimental fonts API now generates optimized fallbacks for every weight and style

## 5.7.3

### Patch Changes

- [[ref]]([ref]) [`67b7493`]([ref]) Thanks a contributor! - Fixes a case where the font face `src` format would be invalid when using the experimental fonts API

- [[ref]]([ref]) [`23410c6`]([ref]) Thanks a contributor! - Fixes a case where some font families would not be downloaded when using the same font provider several times, using the experimental fonts API

## 5.7.2

### Patch Changes

- [[ref]]([ref]) [`cb05cfb`]([ref]) Thanks a contributor! - Improves the optimized fallback name generated by the experimental Fonts API

- [[ref]]([ref]) [`3e7db4f`]([ref]) Thanks a contributor! - Fixes a case where fonts using a local provider would not work because of an invalid generated `src`

- [[ref]]([ref]) [`516de7d`]([ref]) Thanks a contributor! - Fixes a regression where using `next('/')` didn't correctly return the requested route.

- [[ref]]([ref]) [`cb05cfb`]([ref]) Thanks a contributor! - Improves the quality of optimized fallbacks generated by the experimental Fonts API

- [[ref]]([ref]) [`d475afc`]([ref]) Thanks a contributor! - Fixes a regression where relative static redirects didn't work as expected.

## 5.7.1

### Patch Changes

- [[ref]]([ref]) [`dc4a015`]([ref]) Thanks a contributor! - Reduces the number of font files downloaded

- [[ref]]([ref]) [`7f1a624`]([ref]) Thanks a contributor! - Fixes a case where using the `<Font />` component would throw a Rollup error during the build

- [[ref]]([ref]) [`3838efe`]([ref]) Thanks a contributor! - Updates fallback font generation to always read font files returned by font providers

- [[ref]]([ref]) [`f1311d2`]([ref]) Thanks a contributor! - Updates the `<Font />` component so that preload links are generated before the style tag if `preload` is passed

- [[ref]]([ref]) [`a70d32a`]([ref]) Thanks a contributor! - Improve autocomplete for session keys

## 5.7.0

### Minor Changes

- [[ref]]([ref]) [`2fd6a6b`]([ref]) Thanks a contributor! - The experimental session API introduced in Astro 5.1 is now stable and ready for production use.

  Sessions are used to store user state between requests for [on-demand rendered pages](https://astro.build/en/guides/on-demand-rendering/). You can use them to store user data, such as authentication tokens, shopping cart contents, or any other data that needs to persist across requests:

  ```astro
  ---
  export const prerender = false; // Not needed with 'server' output
  const cart = await Astro.session.get('cart');
  ---

  <a href="/checkout">🛒 {cart?.length ?? 0} items</a>
  ```

  #### Configuring session storage

  Sessions require a storage driver to store the data. The Node, Cloudflare and Netlify adapters automatically configure a default driver for you, but other adapters currently require you to specify a custom storage driver in your configuration.

  If you are using an adapter that doesn't have a default driver, or if you want to choose a different driver, you can configure it using the `session` configuration option:

  ```js
  import { defineConfig } from 'astro/config';
  import vercel from '@astrojs/vercel';

  export default defineConfig({
    adapter: vercel(),
    session: {
      driver: 'upstash',
    },
  });
  ```

  #### Using sessions

  Sessions are available in on-demand rendered pages, API endpoints, actions and middleware.

  In pages and components, you can access the session using `Astro.session`:

  ```astro
  ---
  const cart = await Astro.session.get('cart');
  ---

  <a href="/checkout">🛒 {cart?.length ?? 0} items</a>
  ```

  In endpoints, actions, and middleware, you can access the session using `context.session`:

  ```js
  export async function GET(context) {
    const cart = await context.session.get('cart');
    return Response.json({ cart });
  }
  ```

  If you attempt to access the session when there is no storage driver configured, or in a prerendered page, the session object will be `undefined` and an error will be logged in the console:

  ```astro
  ---
  export const prerender = true;
  const cart = await Astro.session?.get('cart'); // Logs an error. Astro.session is undefined
  ---
  ```

  #### Upgrading from Experimental to Stable

  If you were previously using the experimental API, please remove the `experimental.session` flag from your configuration:

  ```diff
  import { defineConfig } from 'astro/config';
  import node from '@astrojs/node';

  export default defineConfig({
     adapter: node({
       mode: "standalone",
     }),
  -  experimental: {
  -    session: true,
  -  },
  });
  ```

  See [the sessions guide](https://docs.astro.build/en/guides/sessions/) for more information.

- [[ref]]([ref]) [`b1fe521`]([ref]) Thanks a contributor! - Adds a new, experimental Fonts API to provide first-party support for fonts in Astro.

  This experimental feature allows you to use fonts from both your file system and several built-in supported providers (e.g. Google, Fontsource, Bunny) through a unified API. Keep your site performant thanks to sensible defaults and automatic optimizations including fallback font generation.

  To enable this feature, configure an `experimental.fonts` object with one or more fonts:

  ```js title="astro.config.mjs"
  import { defineConfig, fontProviders } from "astro/config"

  export default defineConfig({
      experimental: {
          fonts: [{
              provider: fontProviders.google(),
        `      name: "Roboto",
              cssVariable: "--font-roboto",
          }]
      }
  })
  ```

  Then, add a `<Font />` component and site-wide styling in your `<head>`:

  ```astro title="src/components/Head.astro"
  ---
  import { Font } from 'astro:assets';
  ---

  <Font cssVariable="--font-roboto" preload />
  <style>
    body {
      font-family: var(--font-roboto);
    }
  </style>
  ```

  Visit [the experimental Fonts documentation](https://docs.astro.build/en/reference/experimental-flags/fonts/) for the full API, how to get started, and even how to build your own custom `AstroFontProvider` if we don't yet support your preferred font service.

  For a complete overview, and to give feedback on this experimental API, see the [Fonts RFC]([ref]) and help shape its future.

- [[ref]]([ref]) [`df3fd54`]([ref]) Thanks a contributor! - The virtual module `astro:config` introduced behind a flag in [v5.2.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#520) is no longer experimental and is available for general use.

  This virtual module exposes two sub-paths for type-safe, controlled access to your configuration:
  - `astro:config/client`: exposes config information that is safe to expose to the client.
  - `astro:config/server`: exposes additional information that is safe to expose to the server, such as file and directory paths.

  Access these in any file inside your project to import and use select values from your Astro config:

  ```js
  // src/utils.js
  import { trailingSlash } from 'astro:config/client';

  function addForwardSlash(path) {
    if (trailingSlash === 'always') {
      return path.endsWith('/') ? path : path + '/';
    } else {
      return path;
    }
  }
  ```

  If you were previously using this feature, please remove the experimental flag from your Astro config:

  ```diff
  // astro.config.mjs
  export default defineConfig({
  -  experimental: {
  -    serializeConfig: true
  -  }
  })
  ```

  If you have been waiting for feature stabilization before using configuration imports, you can now do so.

  Please see [the `astro:config` reference](https://docs.astro.build/en/my-feature/) for more about this feature.

- [[ref]]([ref]) [`406501a`]([ref]) Thanks a contributor! - The SVG import feature introduced behind a flag in [v5.0.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#500) is no longer experimental and is available for general use.

  This feature allows you to import SVG files directly into your Astro project as components and inline them into your HTML.

  To use this feature, import an SVG file in your Astro project, passing any common SVG attributes to the imported component.

  ```astro
  ---
  import Logo from './path/to/svg/file.svg';
  ---

  <Logo width={64} height={64} fill="currentColor" />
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

### Patch Changes

- [[ref]]([ref]) [`3213450`]([ref]) Thanks a contributor! - Updates the [Audit](http://docs.astro.build/en/guides/dev-toolbar/#audit) dev toolbar app to automatically strip `data-astro-source-file` and `data-astro-source-loc` attributes in dev mode.

- [[ref]]([ref]) [`f5de51e`]([ref]) Thanks a contributor! - Fix routing with base paths when trailingSlash is set to 'never'. This ensures requests to '/base' are correctly matched when the base path is set to '/base', without requiring a trailing slash.

- [[ref]]([ref]) [`d038030`]([ref]) Thanks a contributor! - Adds the minimal starter template to the list of `create astro` options

  Good news if you're taking the introductory tutorial in docs, making a minimal reproduction, or just want to start a project with as little to rip out as possible. Astro's `minimal` (empty) template is now back as one of the options when running `create astro@latest` and starting a new project!

## 5.6.2

### Patch Changes

- [[ref]]([ref]) [`793ecd9`]([ref]) Thanks a contributor! - Fixes a regression that allowed prerendered code to leak into the server bundle.

- [[ref]]([ref]) [`1c60ec3`]([ref]) Thanks a contributor! - Reduces duplicate code in server islands scripts by extracting shared logic into a helper function.

- [[ref]]([ref]) [`57e59be`]([ref]) Thanks a contributor! - Fixes a memory leak when using SVG assets.

- [[ref]]([ref]) [`5a0563d`]([ref]) Thanks a contributor! - Deprecates the asset utility function `emitESMImage()` and adds a new `emitImageMetadata()` to be used instead

  The function
  `emitESMImage()` is now deprecated. It will continue to function, but it is no longer recommended nor supported. This function will be completely removed in a next major release of Astro.

  Please replace it with the new function`emitImageMetadata()` as soon as you are able to do so:

  ```diff
  - import { emitESMImage } from "astro/assets/utils";
  + import { emitImageMetadata } from "astro/assets/utils";
  ```

  The new function returns the same signature as the previous one. However, the new function removes two deprecated arguments that were not meant to be exposed for public use: `_watchMode` and `experimentalSvgEnabled`. Since it was possible to access these with the old function, you may need to verify that your code still works as intended with `emitImageMetadata()`.

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

- [[ref]]([ref]) [`e588527`]([ref]) Thanks a contributor! - Support for Deno to install npm packages.

  Deno requires npm prefix to install packages on npm. For example, to install react, we need to run `deno add npm:react`. But currently the command executed is `deno add react`, which doesn't work. So, we change the package names to have an npm prefix if you are using Deno.

- [[ref]]([ref]) [`a0774b3`]([ref]) Thanks a contributor! - Fixes an issue with the client router where some attributes of the root element were not updated during swap, including the transition scope.

## 5.6.1

### Patch Changes

- [[ref]]([ref]) [`3323f5c`]([ref]) Thanks a contributor! - Refactors some internals to improve Rolldown compatibility

- [[ref]]([ref]) [`a7aff41`]([ref]) Thanks a contributor! - Prevent empty attributes from appearing in the SVG output

- [[ref]]([ref]) [`9cd0fd4`]([ref]) Thanks a contributor! - Fixes an issue where Astro validated the i18n configuration incorrectly, causing false positives in downstream libraries.

## 5.6.0

### Minor Changes

- [[ref]]([ref]) [`dcb9526`]([ref]) Thanks a contributor! - Adds a new optional `prerenderedErrorPageFetch` option in the Adapter API to allow adapters to provide custom implementations for fetching prerendered error pages.

  Now, adapters can override the default `fetch()` behavior, for example when `fetch()` is unavailable or when you cannot call the server from itself.

  The following example provides a custom fetch for `500.html` and `404.html`, reading them from disk instead of performing an HTTP call:

  ```js "prerenderedErrorPageFetch"
  return app.render(request, {
    prerenderedErrorPageFetch: async (url: string): Promise<Response> => {
      if (url.includes("/500")) {
          const content = await fs.promises.readFile("500.html", "utf-8");
          return new Response(content, {
            status: 500,
            headers: { "Content-Type": "text/html" },
          });
      }
      const content = await fs.promises.readFile("404.html", "utf-8");
        return new Response(content, {
          status: 404,
          headers: { "Content-Type": "text/html" },
        });
  });
  ```

  If no value is provided, Astro will fall back to its default behavior for fetching error pages.

  Read more about this feature in the [Adapter API reference](https://docs.astro.build/en/reference/adapter-reference/#prerenderederrorpagefetch).

- [[ref]]([ref]) [`ff257df`]([ref]) Thanks a contributor! - Updates Astro config validation to also run for the Integration API. An error log will specify which integration is failing the validation.

  Now, Astro will first validate the user configuration, then validate the updated configuration after each integration `astro:config:setup` hook has run. This means `updateConfig()` calls will no longer accept invalid configuration.

  This fixes a situation where integrations could potentially update a project with a malformed configuration. These issues should now be caught and logged so that you can update your integration to only set valid configurations.

- [[ref]]([ref]) [`21e7e80`]([ref]) Thanks a contributor! - Adds a new `eagerness` option for `prefetch()` when using `experimental.clientPrerender`

  With the experimental [`clientPrerender`](https://docs.astro.build/en/reference/experimental-flags/client-prerender/) flag enabled, you can use the `eagerness` option on `prefetch()` to suggest to the browser how eagerly it should prefetch/prerender link targets.

  This follows the same API described in the [Speculation Rules API](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/speculationrules#eagerness) and allows you to balance the benefit of reduced wait times against bandwidth, memory, and CPU costs for your site visitors.

  For example, you can now use `prefetch()` programmatically with large sets of links and avoid [browser limits in place to guard against over-speculating](https://developer.chrome.com/blog/speculation-rules-improvements#chrome-limits) (prerendering/prefetching too many links). Set `eagerness: 'moderate'` to take advantage of [First In, First Out (FIFO)](<https://en.wikipedia.org/wiki/FIFO_(computing_and_electronics)>) strategies and browser heuristics to let the browser decide when to prerender/prefetch them and in what order:

  ```astro
  <a class="link-moderate" href="/nice-link-1">
    A Nice Link 1
  </a>
  <a class="link-moderate" href="/nice-link-2">
    A Nice Link 2
  </a>
  <a class="link-moderate" href="/nice-link-3">
    A Nice Link 3
  </a>
  <a class="link-moderate" href="/nice-link-4">
    A Nice Link 4
  </a>
  ...
  <a class="link-moderate" href="/nice-link-20">
    A Nice Link 20
  </a>
  <script>
    import { prefetch } from 'astro:prefetch';
    const linkModerate = document.getElementsByClassName('link-moderate');
    linkModerate.forEach((link) => prefetch(link.getAttribute('href'), { eagerness: 'moderate' }));
  </script>
  ```

- [[ref]]([ref]) [`ff257df`]([ref]) Thanks a contributor! - Improves integrations error handling

  If an error is thrown from an integration hook, an error log will now provide information about the concerned integration and hook

### Patch Changes

- [[ref]]([ref]) [`c43bf8c`]([ref]) Thanks a contributor! - Adds a new `session.load()` method to the experimental session API that allows you to load a session by ID.

  When using [the experimental sessions API](https://docs.astro.build/en/reference/experimental-flags/sessions/), you don't normally need to worry about managing the session ID and cookies: Astro automatically reads the user's cookies and loads the correct session when needed. However, sometimes you need more control over which session to load.

  The new `load()` method allows you to manually load a session by ID. This is useful if you are handling the session ID yourself, or if you want to keep track of a session without using cookies. For example, you might want to restore a session from a logged-in user on another device, or work with an API endpoint that doesn't use cookies.

  ```ts
  // src/pages/api/cart.ts
  import type { APIRoute } from 'astro';

  export const GET: APIRoute = async ({ session, request }) => {
    // Load the session from a header instead of cookies
    const sessionId = request.headers.get('x-session-id');
    await session.load(sessionId);
    const cart = await session.get('cart');
    return Response.json({ cart });
  };
  ```

  If a session with that ID doesn't exist, a new one will be created. This allows you to generate a session ID in the client if needed.

  For more information, see the [experimental sessions docs](https://docs.astro.build/en/reference/experimental-flags/sessions/).

- [[ref]]([ref]) [`d777420`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental SVG Component API only**

  Removes some previously available prop, attribute, and configuration options from the experimental SVG API. These items are no longer available and must be removed from your code:
  - The `title` prop has been removed until we can settle on the correct balance between developer experience and accessibility. Please replace any `title` props on your components with `aria-label`:
    ```diff
    - <Logo title="My Company Logo" />
    + <Logo aria-label="My Company Logo" />
    ```
  - Sprite mode has been temporarily removed while we consider a new implementation that addresses how this feature was being used in practice. This means that there are no longer multiple `mode` options, and all SVGs will be inline. All instances of `mode` must be removed from your project as you can no longer control a mode:

    ```diff
    - <Logo mode="inline" />
    + <Logo />
    ```

    ```diff
    import { defineConfig } from 'astro'

    export default defineConfig({
      experimental: {
    -    svg: {
    -      mode: 'sprite'
    -    },
    +   svg: true
      }
    });
    ```

  - The default `role` is no longer applied due to developer feedback. Please add the appropriate `role` on each component individually as needed:
    ```diff
    - <Logo />
    + <Logo role="img" /> // To keep the role that was previously applied by default
    ```
  - The `size` prop has been removed to better work in combination with `viewBox` and additional styles/attributes. Please replace `size` with explicit `width` and `height` attributes:
    ```diff
    - <Logo size={64} />
    + <Logo width={64} height={64} />
    ```

## 5.5.6

### Patch Changes

- [[ref]]([ref]) [`06de673`]([ref]) Thanks a contributor! - The `ActionAPIContext.rewrite` method is deprecated and will be removed in a future major version of Astro

- [[ref]]([ref]) [`82cd583`]([ref]) Thanks a contributor! - Fixes a bug where the functions `Astro.preferredLocale` and `Astro.preferredLocaleList` would return the incorrect locales
  when the Astro configuration specifies a list of `codes`. Before, the functions would return the `path`, instead now the functions
  return a list built from `codes`.

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 5.5.5

### Patch Changes

- [[ref]]([ref]) [`5b14d33`]([ref]) Thanks a contributor! - Fixes a case where `astro:env` secrets used in actions would not be available

- [[ref]]([ref]) [`018fbe9`]([ref]) Thanks a contributor! - Fixes a bug that caused cookies to ignore custom decode function if has() had been called before

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

- [[ref]]([ref]) [`fc2dcb8`]([ref]) Thanks a contributor! - Fixes a bug where an Astro adapter couldn't call the middleware when there isn't a route that matches the incoming request.

## 5.5.4

### Patch Changes

- [[ref]]([ref]) [`968e713`]([ref]) Thanks a contributor! - Sets correct response status text for custom error pages

- [[ref]]([ref]) [`d80ba2b`]([ref]) Thanks a contributor! - Fixes an issue where `site` was added to the generated redirects.

- [[ref]]([ref]) [`e9e9245`]([ref]) Thanks a contributor! - Makes server island work with the client router again.

- [[ref]]([ref]) [`8b5e4dc`]([ref]) Thanks a contributor! - Display useful errors when config loading fails because of Node addons being disabled on Stackblitz

## 5.5.3

### Patch Changes

- [[ref]]([ref]) [`013fa87`]([ref]) Thanks a contributor! - Handle server.allowedHosts when the value is true without attempting to push it into an array.

- [[ref]]([ref]) [`ea74336`]([ref]) Thanks a contributor! - Upgrade to shiki v3

- [[ref]]([ref]) [`7783dbf`]([ref]) Thanks a contributor! - Fixes a bug that caused some very large data stores to save incomplete data.

- [[ref]]([ref]) [`8c21663`]([ref]) Thanks a contributor! - Adds a new function called `insertPageRoute` to the Astro Container API.

  The new function is useful when testing routes that, for some business logic, use `Astro.rewrite`.

  For example, if you have a route `/blog/post` and for some business decision there's a rewrite to `/generic-error`, the container API implementation will look like this:

  ```js
  import Post from '../src/pages/Post.astro';
  import GenericError from '../src/pages/GenericError.astro';
  import { experimental_AstroContainer as AstroContainer } from 'astro/container';

  const container = await AstroContainer.create();
  container.insertPageRoute('/generic-error', GenericError);
  const result = await container.renderToString(Post);
  console.log(result); // this should print the response from GenericError.astro
  ```

  This new method only works for page routes, which means that endpoints aren't supported.

- [[ref]]([ref]) [`565583b`]([ref]) Thanks a contributor! - Fixes a bug that caused the `astro add` command to ignore the `--yes` flag for third-party integrations

- [[ref]]([ref]) [`9cac9f3`]([ref]) Thanks a contributor! - Prevent bad value in x-forwarded-host from crashing request

- [[ref]]([ref]) [`defad33`]([ref]) Thanks a contributor! - Fix an issue in the Container API, where the `renderToString` function doesn't render adequately nested slots when they are components.

- Updated dependencies [[`ea74336`]([ref])]:
  - @astrojs/markdown-remark@6.3.1

## 5.5.2

### Patch Changes

- [[ref]]([ref]) [`be866a1`]([ref]) Thanks a contributor! - Reuses experimental session storage object between requests. This prevents memory leaks and improves performance for drivers that open persistent connections to a database.

- [[ref]]([ref]) [`2f039b9`]([ref]) Thanks a contributor! - It fixes an issue that caused some regressions in how styles are bundled.

## 5.5.1

### Patch Changes

- [[ref]]([ref]) [`65903c9`]([ref]) Thanks a contributor! - Makes experimental flag optional

## 5.5.0

### Minor Changes

- [[ref]]([ref]) [`3e7b498`]([ref]) Thanks a contributor! - Adds a new experimental flag called `experimental.preserveScriptOrder` that renders `<script>` and `<style>` tags in the same order as they are defined.

  When rendering multiple `<style>` and `<script>` tags on the same page, Astro currently reverses their order in your generated HTML output. This can give unexpected results, for example CSS styles being overridden by earlier defined style tags when your site is built.

  With the new `preserveScriptOrder` flag enabled, Astro will generate the styles in the order they are defined:

  ```js title="astro.config.mjs"
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      preserveScriptOrder: true,
    },
  });
  ```

  For example, the following component has two `<style>` tags, and both define the same style for the `body` tag:

  ```html
  <p>I am a component</p>
  <style>
    body {
      background: red;
    }
  </style>
  <style>
    body {
      background: yellow;
    }
  </style>
  ```

  Once the project is compiled, Astro will create an inline style where `yellow` appears first, and then `red`. Ultimately, the `red` background is applied:

  ```css
  body {
    background: #ff0;
  }
  body {
    background: red;
  }
  ```

  When `experimental.preserveScriptOrder` is set to `true`, the order of the two styles is kept as it is, and in the style generated `red` appears first, and then `yellow`:

  ```css
  body {
    background: red;
  }
  body {
    background: #ff0;
  }
  ```

  This is a breaking change to how Astro renders project code that contains multiple `<style>` and `<script>` tags in the same component. If you were previously compensating for Astro's behavior by writing these out of order, you will need to update your code.

  This will eventually become the new default Astro behavior, so we encourage you to add this experimental style and script ordering as soon as you are able! This will help us test the new behavior and ensure your code is ready when this becomes the new normal.

  For more information as this feature develops, please see the [experimental script order docs](https://docs.astro.build/en/reference/experimental-flags/preserve-script-order/).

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

### Patch Changes

- [[ref]]([ref]) [`4e78b4d`]([ref]) Thanks a contributor! - Fixes a bug in error handling that saving a content file with a schema error would display an "unhandled rejection" error instead of the correct schema error

- [[ref]]([ref]) [`d59eb22`]([ref]) Thanks a contributor! - Fixes an edge case where the client router executed scripts twice when used with a custom swap function that only swaps parts of the DOM.

- [[ref]]([ref]) [`6b8fdb8`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates `primsjs` to version 1.30.0, which adds support for more languages and fixes a security advisory which does not affect Astro.

- [[ref]]([ref]) [`7b75bc5`]([ref]) Thanks a contributor! - Fixes the documentation of the i18n configuration where `manual` was presented as a key of `routing` instead of an available value.

- [[ref]]([ref]) [`9bfa6e6`]([ref]) Thanks a contributor! - Fixes an issue where astro:page-load fires before all scripts are executed

- [[ref]]([ref]) [`0efdc22`]([ref]) Thanks a contributor! - Displays correct error message when sharp isn't installed

- Updated dependencies [[`cb886dc`]([ref]), [`a3327ff`]([ref])]:
  - @astrojs/markdown-remark@6.3.0

## 5.4.3

### Patch Changes

- [[ref]]([ref]) [`249d52a`]([ref]) Thanks a contributor! - Adds the `types` property to the viewTransition object when the ClientRouter simulates parts of the View Transition API on browsers w/o native support.

- [[ref]]([ref]) [`3ce4ad9`]([ref]) Thanks a contributor! - Adds documentation to various utility functions used for remote image services

- [[ref]]([ref]) [`d83f92a`]([ref]) Thanks a contributor! - Updates internal CSS chunking behavior for Astro components' scoped styles. This may result in slightly more CSS chunks created, but should allow the scoped styles to only be included on pages that use them.

- [[ref]]([ref]) [`afadc70`]([ref]) Thanks a contributor! - Fixes a bug where `astro:config/server` and `astro:config/client` had incorrect types.

- [[ref]]([ref]) [`042d1de`]([ref]) Thanks a contributor! - Adds documentation to the assets utilities for remote service images.

- [[ref]]([ref]) [`6d1c63f`]([ref]) Thanks a contributor! - Uses `package-manager-detector` to detect the package manager used in the project

- [[ref]]([ref]) [`a793636`]([ref]) Thanks a contributor! - Fixes an issue where the internal function `makeSvgComponent` was incorrectly exposed as a public API.

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1
  - @astrojs/markdown-remark@6.2.1

## 5.4.2

### Patch Changes

- [[ref]]([ref]) [`84e94cc`]([ref]) Thanks a contributor! - Prevent re-executing scripts in client router

- [[ref]]([ref]) [`50e2e0b`]([ref]) Thanks a contributor! - Correctly escapes attributes in Markdown images

- [[ref]]([ref]) [`0025df3`]([ref]) Thanks a contributor! - Refactor Astro Actions to not use a middleware. Doing so should avoid unexpected issues when using the Astro middleware at the edge.

## 5.4.1

### Patch Changes

- [[ref]]([ref]) [`8f632ef`]([ref]) Thanks a contributor! - Fixes a regression where some asset utilities were move across monorepo, and not re-exported anymore.

- [[ref]]([ref]) [`b5dabe9`]([ref]) Thanks [@{](https://github.com/{)! - Adds support for typing experimental session data

  You can add optional types to your session data by creating a `src/env.d.ts` file in your project that extends the global `App.SessionData` interface. For example:

  ```ts
  declare namespace App {
    interface SessionData {

        id: string;
        email: string;
      };
      lastLogin: Date;
    }
  }
  ```

  Any keys not defined in this interface will be treated as `any`.

  Then when you access `Astro.session` in your components, any defined keys will be typed correctly:

  ```astro
  ---
  const user = await Astro.session.get('user');
  //    ^? const: user: { id: string; email: string; } | undefined

  const something = await Astro.session.get('something');
  //    ^? const: something: any

  Astro.session.set('user', 1);
  //    ^? Argument of type 'number' is not assignable to parameter of type '{ id: string; email: string; }'.
  ---
  ```

  See [the experimental session docs](https://docs.astro.build/en/reference/experimental-flags/sessions/) for more information.

- [[ref]]([ref]) [`5e7646e`]([ref]) Thanks a contributor! - Fixes an issue with the conditional rendering of scripts.

  **This change updates a v5.0 breaking change when `experimental.directRenderScript` became the default script handling behavior**.

  If you have already successfully upgraded to Astro v5, you may need to review your script tags again and make sure they still behave as desired after this release. [See the v5 Upgrade Guide for more details](https://docs.astro.build/en/guides/upgrade-to/v5/#script-tags-are-rendered-directly-as-declared).

## 5.4.0

### Minor Changes

- [[ref]]([ref]) [`5be12b2`]([ref]) Thanks a contributor! - Exposes extra APIs for scripting and testing.

  #### Config helpers

  Two new helper functions exported from `astro/config`:
  - `mergeConfig()` allows users to merge partially defined Astro configurations on top of a base config while following the merge rules of `updateConfig()` available for integrations.
  - `validateConfig()` allows users to validate that a given value is a valid Astro configuration and fills in default values as necessary.

  These helpers are particularly useful for integration authors and for developers writing scripts that need to manipulate Astro configurations programmatically.

  #### Programmatic build

  The `build` API now receives a second optional `BuildOptions` argument where users can specify:
  - `devOutput` (default `false`): output a development-based build similar to code transformed in `astro dev`.
  - `teardownCompiler` (default `true`): teardown the compiler WASM instance after build.

  These options provide more control when running Astro builds programmatically, especially for testing scenarios or custom build pipelines.

- [[ref]]([ref]) [`4a43c4b`]([ref]) Thanks a contributor! - Adds a new configuration option `server.allowedHosts` and CLI option `--allowed-hosts`.

  Now you can specify the hostnames that the dev and preview servers are allowed to respond to. This is useful for allowing additional subdomains, or running the dev server in a web container.

  `allowedHosts` checks the Host header on HTTP requests from browsers and if it doesn't match, it will reject the request to prevent CSRF and XSS attacks.

  ```shell
  astro dev --allowed-hosts=foo.bar.example.com,bar.example.com
  ```

  ```shell
  astro preview --allowed-hosts=foo.bar.example.com,bar.example.com
  ```

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    server: {
      allowedHosts: ['foo.bar.example.com', 'bar.example.com'],
    },
  });
  ```

  This feature is the same as [Vite's `server.allowHosts` configuration](https://vite.dev/config/server-options.html#server-allowedhosts).

- [[ref]]([ref]) [`1e11f5e`]([ref]) Thanks a contributor! - Adds the ability to process and optimize remote images in Markdown files

  Previously, Astro only allowed local images to be optimized when included using `![]()` syntax in plain Markdown files. Astro's image service could only display remote images without any processing.

  Now, Astro's image service can also optimize remote images written in standard Markdown syntax. This allows you to enjoy the benefits of Astro's image processing when your images are stored externally, for example in a CMS or digital asset manager.

  No additional configuration is required to use this feature! Any existing remote images written in Markdown will now automatically be optimized. To opt-out of this processing, write your images in Markdown using the HTML `<img>` tag instead. Note that images located in your `public/` folder are still never processed.

### Patch Changes

- [[ref]]([ref]) [`509fa67`]([ref]) Thanks a contributor! - Adds experimental responsive image support in Markdown

  Previously, the `experimental.responsiveImages` feature could only provide responsive images when using the `<Image />` and `<Picture />` components.

  Now, images written with the `![]()` Markdown syntax in Markdown and MDX files will generate responsive images by default when using this experimental feature.

  To try this experimental feature, set `experimental.responsiveImages` to true in your `astro.config.mjs` file:

  ```js
  {
     experimental: {
        responsiveImages: true,
     },
  }
  ```

  Learn more about using this feature in the [experimental responsive images feature reference](https://docs.astro.build/en/reference/experimental-flags/responsive-images/).

  For a complete overview, and to give feedback on this experimental API, see the [Responsive Images RFC](https://github.com/withastro/roadmap/blob/responsive-images/proposals/0053-responsive-images.md).

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

- [[ref]]([ref]) [`9e7c71d`]([ref]) Thanks a contributor! - Fixes an issue where a form field named "attributes" shadows the form.attributes property.

- [[ref]]([ref]) [`5be12b2`]([ref]) Thanks a contributor! - Fixes incorrect config update when calling `updateConfig` from `astro:build:setup` hook.

  The function previously called a custom update config function made for merging an Astro config. Now it calls the appropriate `mergeConfig()` utility exported by Vite that updates functional options correctly.

- [[ref]]([ref]) [`5f72a58`]([ref]) Thanks a contributor! - Fixes an issue where the dev server was applying second decoding of the URL of the incoming request, causing issues for certain URLs.

- Updated dependencies [[`1e11f5e`]([ref]), [`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0
  - @astrojs/markdown-remark@6.2.0

## 5.3.1

### Patch Changes

- [[ref]]([ref]) [`32fafeb`]([ref]) Thanks a contributor! - Ensures consistent behaviour of `Astro.rewrite`/`ctx.rewrite` when using `base` and `trailingSlash` options.

- [[ref]]([ref]) [`ea79054`]([ref]) Thanks a contributor! - Fixes a bug that caused the `vite.base` value to be ignored when running `astro dev`

- [[ref]]([ref]) [`2e1321e`]([ref]) Thanks a contributor! - Uses `tinyglobby` for globbing files

- [[ref]]([ref]) [`32fafeb`]([ref]) Thanks a contributor! - Ensures that `Astro.url`/`ctx.url` is correctly updated with the `base` path after rewrites.

  This change fixes an issue where `Astro.url`/`ctx.url` did not include the configured base path after Astro.rewrite was called. Now, the base path is correctly reflected in Astro.url.

  Previously, any rewrites performed through `Astro.rewrite`/`ctx.rewrite` failed to append the base path to `Astro.url`/`ctx.rewrite`, which could lead to incorrect URL handling in downstream logic. By fixing this, we ensure that all routes remain consistent and predictable after a rewrite.

  If you were relying on the workaround of including the base path in astro.rewrite you can now remove it from the path.

## 5.3.0

### Minor Changes

- [[ref]]([ref]) [`344e9bc`]([ref]) Thanks a contributor! - Handle `HEAD` requests to an endpoint when a handler is not defined.

  If an endpoint defines a handler for `GET`, but does not define a handler for `HEAD`, Astro will call the `GET` handler and return the headers and status but an empty body.

- [[ref]]([ref]) [`3b66955`]([ref]) Thanks a contributor! - Improves SSR performance for synchronous components by avoiding the use of Promises. With this change, SSR rendering of on-demand pages can be up to 4x faster.

- [[ref]]([ref]) [`8d4e566`]([ref]) Thanks a contributor! - Adds support for adapters auto-configuring experimental session storage drivers.

  Adapters can now configure a default session storage driver when the `experimental.session` flag is enabled. If a hosting platform has a storage primitive that can be used for session storage, the adapter can automatically configure the session storage using that driver. This allows Astro to provide a more seamless experience for users who want to use sessions without needing to manually configure the session storage.

### Patch Changes

- [[ref]]([ref]) [`8d4e566`]([ref]) Thanks a contributor! - :warning: **BREAKING CHANGE FOR EXPERIMENTAL SESSIONS ONLY** :warning:

  Changes the `experimental.session` option to a boolean flag and moves session config to a top-level value. This change is to allow the new automatic session driver support. You now need to separately enable the `experimental.session` flag, and then configure the session driver using the top-level `session` key if providing manual configuration.

  ```diff
  defineConfig({
    // ...
    experimental: {
  -    session: {
  -      driver: 'upstash',
  -    },
  +    session: true,
    },
  +  session: {
  +    driver: 'upstash',
  +  },
  });
  ```

  You no longer need to configure a session driver if you are using an adapter that supports automatic session driver configuration and wish to use its default settings.

  ```diff
  defineConfig({
    adapter: node({
      mode: "standalone",
    }),
    experimental: {
  -    session: {
  -      driver: 'fs',
  -      cookie: 'astro-cookie',
  -    },
  +    session: true,
    },
  +  session: {
  +    cookie: 'astro-cookie',
  +  },
  });
  ```

  However, you can still manually configure additional driver options or choose a non-default driver to use with your adapter with the new top-level `session` config option. For more information, see the [experimental session docs](https://docs.astro.build/en/reference/experimental-flags/sessions/).

- [[ref]]([ref]) [`2ed67d5`]([ref]) Thanks a contributor! - Fixes a bug where `HEAD` and `OPTIONS` requests for non-prerendered pages were incorrectly rejected with 403 FORBIDDEN

## 5.2.6

### Patch Changes

- [[ref]]([ref]) [`7bc8256`]([ref]) Thanks a contributor! - Fixes the wording of an error message

- [[ref]]([ref]) [`9d56602`]([ref]) Thanks a contributor! - Fixes and issue where a server island component returns 404 when `base` is configured in i18n project.

- [[ref]]([ref]) [`fb38840`]([ref]) Thanks a contributor! - An additional has been added during the build command to add clarity around output and buildOutput.

- [[ref]]([ref]) [`6bac644`]([ref]) Thanks a contributor! - Allows readonly arrays to be passed to the `paginate()` function

## 5.2.5

### Patch Changes

- [[ref]]([ref]) [`e76aa83`]([ref]) Thanks a contributor! - Fixes a bug where Astro was failing to build an external redirect when the middleware was triggered

- [[ref]]([ref]) [`ac43580`]([ref]) Thanks a contributor! - Adds extra guidance in the terminal when using the `astro add tailwind` CLI command

  Now, users are given a friendly reminder to import the stylesheet containing their Tailwind classes into any pages where they want to use Tailwind. Commonly, this is a shared layout component so that Tailwind styling can be used on multiple pages.

## 5.2.4

### Patch Changes

- [[ref]]([ref]) [`b71bd10`]([ref]) Thanks a contributor! - Fixes a bug that caused duplicate slashes inside query params to be collapsed

- [[ref]]([ref]) [`d60c742`]([ref]) Thanks a contributor! - Ignores trailing slashes for endpoints with file extensions in the route

- Updated dependencies [[`b71bd10`]([ref])]:
  - @astrojs/internal-helpers@0.5.1

## 5.2.3

### Patch Changes

- [[ref]]([ref]) [`3a26e45`]([ref]) Thanks a contributor! - Fixes the bug that rewrite will pass encoded url to the dynamic routing and cause params mismatch.

- [[ref]]([ref]) [`23978dd`]([ref]) Thanks a contributor! - Fixes a bug that caused injected endpoint routes to return not found when trailingSlash was set to always

- [[ref]]([ref]) [`0fa5c82`]([ref]) Thanks a contributor! - Fixes a bug where the i18n middleware was blocking a server island request when the `prefixDefaultLocale` option is set to `true`

## 5.2.2

### Patch Changes

- [[ref]]([ref]) [`187c4d3`]([ref]) Thanks a contributor! - Fixes a bug that caused peer dependency errors when running `astro add tailwind`

## 5.2.1

### Patch Changes

- [[ref]]([ref]) [`740eb60`]([ref]) Thanks a contributor! - Fixes a bug that caused some dev server asset requests to return 404 when trailingSlash was set to "always"

## 5.2.0

### Minor Changes

- [[ref]]([ref]) [`5361755`]([ref]) Thanks a contributor! - Redirects trailing slashes for on-demand pages

  When the `trailingSlash` option is set to `always` or `never`, on-demand rendered pages will now redirect to the correct URL when the trailing slash doesn't match the configuration option. This was previously the case for static pages, but now works for on-demand pages as well.

  Now, it doesn't matter whether your visitor navigates to `/about/`, `/about`, or even `/about///`. In production, they'll always end up on the correct page. For GET requests, the redirect will be a 301 (permanent) redirect, and for all other request methods, it will be a 308 (permanent, and preserve the request method) redirect.

  In development, you'll see a helpful 404 page to alert you of a trailing slash mismatch so you can troubleshoot routes.

- [[ref]]([ref]) [`e621712`]([ref]) Thanks a contributor! - Adds support for redirecting to external sites with the [`redirects`](https://docs.astro.build/en/reference/configuration-reference/#redirects) configuration option.

  Now, you can redirect routes either internally to another path or externally by providing a URL beginning with `http` or `https`:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    redirects: {
      '/blog': 'https://example.com/blog',
      '/news': {
        status: 302,
        destination: 'https://example.com/news',
      },
    },
  });
  ```

- [[ref]]([ref]) [`0f3be31`]([ref]) Thanks a contributor! - Adds a new experimental virtual module `astro:config` that exposes a type-safe subset of your `astro.config.mjs` configuration

  The virtual module exposes two sub-paths for controlled access to your configuration:
  - `astro:config/client`: exposes config information that is safe to expose to the client.
  - `astro:config/server`: exposes additional information that is safe to expose to the server, such as file/dir paths.

  To enable this new virtual module, add the `experimental.serializeManifest` feature flag to your Astro config:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  export default defineConfig({
    experimental: {
      serializeManifest: true,
    },
  });
  ```

  Then, you can access the module in any file inside your project to import and use values from your Astro config:

  ```js
  // src/utils.js
  import { trailingSlash } from 'astro:config/client';

  function addForwardSlash(path) {
    if (trailingSlash === 'always') {
      return path.endsWith('/') ? path : path + '/';
    } else {
      return path;
    }
  }
  ```

  For a complete overview, and to give feedback on this experimental API, see the [Serialized Manifest RFC](https://github.com/withastro/roadmap/blob/feat/serialised-config/proposals/0051-serialized-manifest.md).

### Patch Changes

- [[ref]]([ref]) [`2ed4bd9`]([ref]) Thanks a contributor! - Updates `astro add tailwind` to add the `@tailwindcss/vite` plugin instead of the `@astrojs/tailwind` integration

- [[ref]]([ref]) [`5361755`]([ref]) Thanks a contributor! - Returns a more helpful 404 page in dev if there is a trailing slash mismatch between the route requested and the `trailingSlash` configuration

- [[ref]]([ref]) [`037495d`]([ref]) Thanks a contributor! - Added additional generated typings for the content layer

- Updated dependencies [[`5361755`]([ref]), [`db252e0`]([ref])]:
  - @astrojs/internal-helpers@0.5.0
  - @astrojs/markdown-remark@6.1.0

## 5.1.10

### Patch Changes

- [[ref]]([ref]) [`1a14b53`]([ref]) Thanks a contributor! - Fixes broken type declaration

- [[ref]]([ref]) [`e36837f`]([ref]) Thanks a contributor! - Fixes a bug that caused tsconfig path aliases to break if there was more than one wildcard pattern

- [[ref]]([ref]) [`c7f1366`]([ref]) Thanks a contributor! - Fixes a bug where the some utility functions of the `astro:i18n` virtual module would return an incorrect result when `trailingSlash` is set to `never`

## 5.1.9

### Patch Changes

- [[ref]]([ref]) [`8911bda`]([ref]) Thanks a contributor! - Updates types and dev toolbar for ARIA 1.2 attributes and roles

- [[ref]]([ref]) [`8f520f1`]([ref]) Thanks a contributor! - Adds a more descriptive error when a content collection entry has an invalid ID.

- [[ref]]([ref]) [`f576519`]([ref]) Thanks a contributor! - Updates the server islands encoding logic to only escape the script end tag open delimiter and opening HTML comment syntax

- [[ref]]([ref]) [`1d272f6`]([ref]) Thanks a contributor! - Fixes a regression that prevented the import of Markdown files as raw text or URLs.

## 5.1.8

### Patch Changes

- [[ref]]([ref]) [`9ce0038`]([ref]) Thanks a contributor! - Fixes the issue that audit incorrectly flag images as above the fold when the scrolling container is not body

- [[ref]]([ref]) [`2e12f1d`]([ref]) Thanks a contributor! - Fixes a bug that caused references to be incorrectly reported as invalid

- [[ref]]([ref]) [`2d259cf`]([ref]) Thanks a contributor! - Fixes a bug in dev where files would stop being watched if the Astro config file was edited

- [[ref]]([ref]) [`2d259cf`]([ref]) Thanks a contributor! - Fixes a bug where the content layer would use an outdated version of the Astro config if it was edited in dev

- [[ref]]([ref]) [`429aa75`]([ref]) Thanks a contributor! - Fixes an issue where server islands do not work in projects that use an adapter but only have prerendered pages. If an adapter is added, the server island endpoint will now be added by default.

- [[ref]]([ref]) [`78fd73a`]([ref]) Thanks a contributor! - Fixes a case where `astro:actions` types would not work when using `src/actions.ts`

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

- [[ref]]([ref]) [`bbf1d88`]([ref]) Thanks a contributor! - Fixes a bug that caused the dev server to return an error if requesting "//"

- [[ref]]([ref]) [`627aec3`]([ref]) Thanks a contributor! - Fixes a bug that caused Astro to attempt to inject environment variables into non-source files, causing performance problems and broken builds

## 5.1.7

### Patch Changes

- [[ref]]([ref]) [`3d89e62`]([ref]) Thanks a contributor! - Upgrades the `esbuild` version to match `vite`

- [[ref]]([ref]) [`1a026af`]([ref]) Thanks a contributor! - Fixes a case where setting the status of a page to `404` in development would show the default 404 page (or custom one if provided) instead of using the current page

- [[ref]]([ref]) [`c30070b`]([ref]) Thanks a contributor! - Improves matching of 404 and 500 routes

- Updated dependencies [[`3d89e62`]([ref])]:
  - @astrojs/markdown-remark@6.0.2

## 5.1.6

### Patch Changes

- [[ref]]([ref]) [`3aff68a`]([ref]) Thanks a contributor! - Removes encryption of empty props to allow server island cacheability

- [[ref]]([ref]) [`80067c0`]([ref]) Thanks a contributor! - Fixes a case where accessing `astro:env` APIs or `import.meta.env` inside the content config file would not work

- [[ref]]([ref]) [`57be349`]([ref]) Thanks a contributor! - Fix Astro.currentLocale returning the incorrect locale when using fallback rewrites in SSR mode

- [[ref]]([ref]) [`4b7a2ce`]([ref]) Thanks a contributor! - Skips updating content layer files if content is unchanged

- [[ref]]([ref]) [`f00c2dd`]([ref]) Thanks a contributor! - Improves the session error messages

- [[ref]]([ref]) [`d864e09`]([ref]) Thanks a contributor! - Ensures old content collection entry is deleted if a markdown frontmatter slug is changed in dev

## 5.1.5

### Patch Changes

- [[ref]]([ref]) [`673a518`]([ref]) Thanks a contributor! - Fixes a regression where the Astro Container didn't work during the build, using `pnpm`

- [[ref]]([ref]) [`db447f2`]([ref]) Thanks a contributor! - Lets TypeScript know about the "blocking" and "disabled" attributes of the `<link>` element.

- [[ref]]([ref]) [`faf74af`]([ref]) Thanks a contributor! - Improves performance of static asset generation by fixing a bug that caused image transforms to be performed serially. This fix ensures that processing uses all CPUs when running in a multi-core environment.

- [[ref]]([ref]) [`3c2292f`]([ref]) Thanks a contributor! - Fixes a bug that caused empty content collections when running dev with NODE_ENV set

## 5.1.4

### Patch Changes

- [[ref]]([ref]) [`ad2a752`]([ref]) Thanks a contributor! - Fixes a bug where Astro attempted to decode a request URL multiple times, resulting in an unexpected behaviour when decoding the character `%`

- [[ref]]([ref]) [`0c0c66b`]([ref]) Thanks a contributor! - Improves the config error for invalid combinations of `context` and `access` properties under `env.schema`

- [[ref]]([ref]) [`3d47e6b`]([ref]) Thanks a contributor! - Fixes an issue where `Astro.locals` coming from an adapter weren't available in the `404.astro`, when using the `astro dev` command,

- [[ref]]([ref]) [`44841fc`]([ref]) Thanks a contributor! - Ensures image styles are not imported unless experimental responsive images are enabled

- [[ref]]([ref]) [`8e64bb7`]([ref]) Thanks a contributor! - Improves remote image cache efficiency by separating image data and metadata into a binary and sidecar JSON file.

- [[ref]]([ref]) [`8b9d530`]([ref]) Thanks a contributor! - Processes markdown with empty body as remark and rehype plugins may add additional content or frontmatter

- [[ref]]([ref]) [`fd12a26`]([ref]) Thanks a contributor! - Fixes a bug where the logged output path does not match the actual output path when using `build.format: 'preserve'`

- [[ref]]([ref]) [`2ffc0fc`]([ref]) Thanks a contributor! - Allows configuring Astro modules TypeScript compilation with the `vite.esbuild` config

- [[ref]]([ref]) [`dbb04f3`]([ref]) Thanks a contributor! - Fixes a bug where content collections would sometimes appear empty when first running astro dev

- [[ref]]([ref]) [`30edb6d`]([ref]) Thanks a contributor! - Fixes a bug where users could use `Astro.request.headers` during a rewrite inside prerendered routes. This an invalid behaviour, and now Astro will show a warning if this happens.

- [[ref]]([ref]) [`30edb6d`]([ref]) Thanks a contributor! - Fixes an issue where the use of `Astro.rewrite` would trigger the invalid use of `Astro.request.headers`

## 5.1.3

### Patch Changes

- [[ref]]([ref]) [`73a0788`]([ref]) Thanks a contributor! - Fixes sourcemap warning generated by the `astro:server-islands` Vite plugin

- [[ref]]([ref]) [`2d89492`]([ref]) Thanks a contributor! - Fixes a bug that caused pages that return an empty array from getStaticPath to match every path

- [`011fa0f`]([ref]) Thanks a contributor! - Fixes a case where `astro:content` types would be erased when restarting the dev server

- [[ref]]([ref]) [`dbf1275`]([ref]) Thanks a contributor! - Fixes a regression around the server islands route, which was not passed to the adapters `astro:build:done` hook

- [[ref]]([ref]) [`579bd93`]([ref]) Thanks a contributor! - Fixes race condition where dev server would attempt to load collections before the content had loaded

- [[ref]]([ref]) [`fbac92f`]([ref]) Thanks a contributor! - Fixes a bug where responses can be returned before session data is saved

- [[ref]]([ref]) [`3acc654`]([ref]) Thanks a contributor! - Some non-index files that were incorrectly being treated as index files are now excluded

- [[ref]]([ref]) [`d7e97a7`]([ref]) Thanks a contributor! - Adds `render()` to stub content types

- [[ref]]([ref]) [`fbac92f`]([ref]) Thanks a contributor! - Fixes a bug where session data could be corrupted if it is changed after calling .set()

- [[ref]]([ref]) [`7b5dc6f`]([ref]) Thanks a contributor! - Fixes an issue when crawlers try to index Server Islands thinking that Server Islands are pages

## 5.1.2

### Patch Changes

- [[ref]]([ref]) [`7b0cb85`]([ref]) Thanks a contributor! - Improves warning logs for invalid content collection configuration

- [[ref]]([ref]) [`96c4b92`]([ref]) Thanks a contributor! - Fixes a regression that caused `default()` to not work with `reference()`

- [[ref]]([ref]) [`892dd9f`]([ref]) Thanks a contributor! - Fixes a bug that caused cookies to not be deleted when destroying a session

- [[ref]]([ref]) [`440d8a5`]([ref]) Thanks a contributor! - Fixes a bug where the session ID wasn't correctly regenerated

- [[ref]]([ref]) [`524c855`]([ref]) Thanks a contributor! - Fixes an issue where Astro didn't print error logs when Astro Islands were used in incorrect cases.

- [[ref]]([ref]) [`f12f111`]([ref]) Thanks a contributor! - Fixes an issue where Astro didn't log anything in case a file isn't created during the build.

- [[ref]]([ref]) [`e109002`]([ref]) Thanks a contributor! - Fixes a bug in emulated legacy collections where the entry passed to the getCollection filter function did not include the legacy entry fields.

- [[ref]]([ref]) [`524c855`]([ref]) Thanks a contributor! - Fixes an issue where Astro was printing the incorrect output format when running the `astro build` command

- [[ref]]([ref]) [`70a9f0b`]([ref]) Thanks a contributor! - Fixes server islands failing to check content-type header under certain circumstances

  Sometimes a reverse proxy or similar service might modify the content-type header to include the charset or other parameters in the media type of the response. This previously wasn't handled by the client-side server island script and thus removed the script without actually placing the requested content in the DOM. This fix makes it so the script checks if the header starts with the proper content type instead of exactly matching `text/html`, so the following will still be considered a valid header: `text/html; charset=utf-8`

- [[ref]]([ref]) [`7fb2184`]([ref]) Thanks a contributor! - Fixes an issue where an injected route entrypoint wasn't correctly marked because the resolved file path contained a query parameter.

  This fixes some edge case where some injected entrypoint were not resolved when using an adapter.

## 5.1.1

### Patch Changes

- [[ref]]([ref]) [`f3d8385`]([ref]) Thanks a contributor! - update comment in packages/astro/src/types/public/common.ts

- [[ref]]([ref]) [`f632b94`]([ref]) Thanks a contributor! - Pass raw frontmatter to remark plugins in glob loader

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`b4fec3c`]([ref]) Thanks a contributor! - Adds experimental session support

  Sessions are used to store user state between requests for server-rendered pages, such as login status, shopping cart contents, or other user-specific data.

  ```astro
  ---
  export const prerender = false; // Not needed in 'server' mode
  const cart = await Astro.session.get('cart');
  ---

  <a href="/checkout">🛒 {cart?.length ?? 0} items</a>
  ```

  Sessions are available in on-demand rendered/SSR pages, API endpoints, actions and middleware. To enable session support, you must configure a storage driver.

  If you are using the Node.js adapter, you can use the `fs` driver to store session data on the filesystem:

  ```js
  // astro.config.mjs
  {
    adapter: node({ mode: 'standalone' }),
    experimental: {
      session: {
        // Required: the name of the unstorage driver
        driver: "fs",
      },
    },
  }
  ```

  If you are deploying to a serverless environment, you can use drivers such as `redis`, `netlify-blobs`, `vercel-kv`, or `cloudflare-kv-binding` and optionally pass additional configuration options.

  For more information, including using the session API with other adapters and a full list of supported drivers, see [the docs for experimental session support](https://docs.astro.build/en/reference/experimental-flags/sessions/). For even more details, and to leave feedback and participate in the development of this feature, [the Sessions RFC]([ref]).

- [[ref]]([ref]) [`3dc02c5`]([ref]) Thanks a contributor! - Improves asset caching of remote images

  Astro will now store [entity tags](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/ETag) and the [Last-Modified](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Last-Modified) date for cached remote images and use them to revalidate the cache when it goes stale.

- [[ref]]([ref]) [`c9d5110`]([ref]) Thanks a contributor! - Adds a new `getActionPath()` helper available from `astro:actions`

  Astro 5.1 introduces a new helper function, `getActionPath()` to give you more flexibility when calling your action.

  Calling `getActionPath()` with your action returns its URL path so you can make a `fetch()` request with custom headers, or use your action with an API such as `navigator.sendBeacon()`. Then, you can [handle the custom-formatted returned data](https://docs.astro.build/en/guides/actions/#handling-returned-data) as needed, just as if you had called an action directly.

  This example shows how to call a defined `like` action passing the `Authorization` header and the [`keepalive`](https://developer.mozilla.org/en-US/docs/Web/API/Request/keepalive) option:

  ```astro
  <script>
    // src/components/my-component.astro
    import { actions, getActionPath } from 'astro:actions';

    await fetch(getActionPath(actions.like), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer YOUR_TOKEN',
      },
      body: JSON.stringify({ id: 'YOUR_ID' }),
      keepalive: true,
    });
  </script>
  ```

  This example shows how to call the same `like` action using the [`sendBeacon`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/sendBeacon) API:

  ```astro
  <script>
    // src/components/my-component.astro
    import { actions, getActionPath } from 'astro:actions';

    navigator.sendBeacon(
      getActionPath(actions.like),
      new Blob([JSON.stringify({ id: 'YOUR_ID' })], {
        type: 'application/json',
      }),
    );
  </script>
  ```

### Patch Changes

- [[ref]]([ref]) [`e56af4a`]([ref]) Thanks a contributor! - Fixes an issue where Astro i18n didn't properly show the 404 page when using fallback and the option `prefixDefaultLocale` set to `true`.

- [[ref]]([ref]) [`483da89`]([ref]) Thanks a contributor! - Adds types for `?url&inline` and `?url&no-inline` [import queries](https://vite.dev/guide/assets.html#explicit-inline-handling) added in Vite 6

- [[ref]]([ref]) [`8da2318`]([ref]) Thanks a contributor! - Fixed changes to vite configuration made in the astro:build:setup integration hook having no effect when target is "client"

- [[ref]]([ref]) [`36c1e06`]([ref]) Thanks a contributor! - Clears the content layer cache when the Astro config is changed

## 5.0.9

### Patch Changes

- [[ref]]([ref]) [`95795f8`]([ref]) Thanks a contributor! - Remove debug logging from build

## 5.0.8

### Patch Changes

- [[ref]]([ref]) [`039d022`]([ref]) Thanks a contributor! - Clean server sourcemaps from static output

## 5.0.7

### Patch Changes

- [[ref]]([ref]) [`c879f50`]([ref]) Thanks a contributor! - Remove all assets created from the server build

## 5.0.6

### Patch Changes

- [[ref]]([ref]) [`564ac6c`]([ref]) Thanks a contributor! - Fixes an issue where image and server islands routes would not be passed to the `astro:routes:resolved` hook during builds

- [[ref]]([ref]) [`ccc5ad1`]([ref]) Thanks a contributor! - Fixes an issue where Astro couldn't correctly handle i18n fallback when using the i18n middleware

- [[ref]]([ref]) [`ee66a45`]([ref]) Thanks a contributor! - Adds type support for the `closedby` attribute for `<dialog>` elements

- [[ref]]([ref]) [`e3bfd93`]([ref]) Thanks a contributor! - Fixes a bug where Astro couldn't correctly parse `params` and `props` when receiving i18n fallback URLs

- [[ref]]([ref]) [`14dffcc`]([ref]) Thanks a contributor! - Trailing slash support for actions

- [[ref]]([ref]) [`029661d`]([ref]) Thanks a contributor! - Fixes a bug that caused errors in dev when editing sites with large numbers of MDX pages

- [[ref]]([ref]) [`8b1cecd`]([ref]) Thanks a contributor! - "Added `inert` to htmlBooleanAttributes"

- [[ref]]([ref]) [`7c7398c`]([ref]) Thanks a contributor! - Fixes a case where failing content entries in `astro check` would not be surfaced

## 5.0.5

### Patch Changes

- [[ref]]([ref]) [`0d1eab5`]([ref]) Thanks a contributor! - Fixes a bug where MDX files with certain characters in the name would cause builds to fail

- [[ref]]([ref]) [`2aaed2d`]([ref]) Thanks a contributor! - Fixes a bug where the middleware was incorrectly imported during the build

- [[ref]]([ref]) [`1c4a032`]([ref]) Thanks a contributor! - Fix a bug that caused builds to fail if an image had a quote mark in its name

- [[ref]]([ref]) [`495f46b`]([ref]) Thanks a contributor! - Fixes a bug where the experimental feature `experimental.svg` was incorrectly used when generating ESM images

- [[ref]]([ref]) [`3169593`]([ref]) Thanks a contributor! - Fixes astro info copy to clipboard process not returning to prompt in certain cases.

- [[ref]]([ref]) [`b01c74a`]([ref]) Thanks a contributor! - Fixes a bug which misidentified pages as markdown if a query string ended in a markdown extension

## 5.0.4

### Patch Changes

- [[ref]]([ref]) [`e21c7e6`]([ref]) Thanks a contributor! - Updates a reference in an error message

- [[ref]]([ref]) [`a9373c0`]([ref]) Thanks a contributor! - Fixes a case where `process.env` would be frozen despite changes made to environment variables in development

- [[ref]]([ref]) [`a203d5d`]([ref]) Thanks a contributor! - Throws a more helpful error when images are missing

- Updated dependencies [[`f13417b`]([ref]), [`87231b1`]([ref]), [`a71e9b9`]([ref])]:
  - @astrojs/markdown-remark@6.0.1

## 5.0.3

### Patch Changes

- [[ref]]([ref]) [`8704c54`]([ref]) Thanks a contributor! - Updates some reference links in error messages for new v5 docs.

- [[ref]]([ref]) [`48ca399`]([ref]) Thanks a contributor! - Fixes a bug where `astro info --copy` wasn't working correctly on `macOS` systems.

- [[ref]]([ref]) [`62939ad`]([ref]) Thanks a contributor! - Removes the misleading log message telling that a custom renderer is not recognized while it clearly is and works.

- [[ref]]([ref]) [`ff18b9c`]([ref]) Thanks a contributor! - Provides more information when logging a warning for accessing `Astro.request.headers` in prerendered pages

- [[ref]]([ref]) [`03958d9`]([ref]) Thanks a contributor! - Improves error message formatting for user config and content collection frontmatter

- [[ref]]([ref]) [`6b6e18d`]([ref]) Thanks a contributor! - Fixes a bug where URL search parameters weren't passed when using the i18n `fallback` feature.

- [[ref]]([ref]) [`e6b8017`]([ref]) Thanks a contributor! - Fixes an issue where the custom `assetFileNames` configuration caused assets to be incorrectly moved to the server directory instead of the client directory, resulting in 404 errors when accessed from the client side.

- [[ref]]([ref]) [`e216250`]([ref]) Thanks a contributor! - Fixes an issue where SSR error pages would return duplicated custom headers.

- [[ref]]([ref]) [`74bfad0`]([ref]) Thanks a contributor! - Fixes an issue where the `experimental.svg` had incorrect type, resulting in some errors in the editors.

- [[ref]]([ref]) [`dec0305`]([ref]) Thanks a contributor! - Fixes a bug where the class attribute was rendered twice on the image component

- [[ref]]([ref]) [`0e4fecb`]([ref]) Thanks a contributor! - Correctly handles images in content collections with uppercase file extensions

- [[ref]]([ref]) [`8a551c1`]([ref]) Thanks a contributor! - Cleans up content layer sync during builds and programmatic `sync()` calls

- [[ref]]([ref]) [`22e405a`]([ref]) Thanks a contributor! - Fixes a bug that caused content collections to be returned empty when run in a test environment

- [[ref]]([ref]) [`306c9f9`]([ref]) Thanks a contributor! - Fix use of cloned requests in middleware with clientAddress

  When using `context.clientAddress` or `Astro.clientAddress` Astro looks up the address in a hidden property. Cloning a request can cause this hidden property to be lost.

  The fix is to pass the address as an internal property instead, decoupling it from the request.

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`0724929`]([ref]) Thanks a contributor! - Includes "undefined" in types for getEntry

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`92c269b`]([ref]) Thanks a contributor! - fix: devtools warnings about dev toolbar form fields

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`e9e2139`]([ref]) Thanks a contributor! - Unflag globalRoutePriority

  The previously experimental feature `globalRoutePriority` is now the default in Astro 5.

  This was a refactoring of route prioritization in Astro, making it so that injected routes, file-based routes, and redirects are all prioritized using the same logic. This feature has been enabled for all Starlight projects since it was added and should not affect most users.

- [[ref]]([ref]) [`ee38b3a`]([ref]) Thanks a contributor! - ### [changed]: `entryPoint` type inside the hook `astro:build:ssr`
  In Astro v4.x, the `entryPoint` type was `RouteData`.

  Astro v5.0 the `entryPoint` type is `IntegrationRouteData`, which contains a subset of the `RouteData` type. The fields `isIndex` and `fallbackRoutes` were removed.

  #### What should I do?

  Update your adapter to change the type of `entryPoint` from `RouteData` to `IntegrationRouteData`.

  ```diff
  -import type {RouteData} from 'astro';
  +import type {IntegrationRouteData} from "astro"

  -function useRoute(route: RouteData) {
  +function useRoute(route: IntegrationRouteData) {

  }
  ```

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Bumps Vite to ^6.0.1 and handles its breaking changes

- [[ref]]([ref]) [`b6fbdaa`]([ref]) Thanks a contributor! - The lowest version of Node supported by Astro is now Node v18.17.1 and higher.

- [[ref]]([ref]) [`46ea29f`]([ref]) Thanks a contributor! - Updates how the `build.client` and `build.server` option values get resolved to match existing documentation. With this fix, the option values will now correctly resolve relative to the `outDir` option. So if `outDir` is set to `./dist/nested/`, then by default:
  - `build.client` will resolve to `<root>/dist/nested/client/`
  - `build.server` will resolve to `<root>/dist/nested/server/`

  Previously the values were incorrectly resolved:
  - `build.client` was resolved to `<root>/dist/nested/dist/client/`
  - `build.server` was resolved to `<root>/dist/nested/dist/server/`

  If you were relying on the previous build paths, make sure that your project code is updated to the new build paths.

- [[ref]]([ref]) [`d84e444`]([ref]) Thanks a contributor! - Adds a default exclude and include value to the tsconfig presets. `{projectDir}/dist` is now excluded by default, and `{projectDir}/.astro/types.d.ts` and `{projectDir}/**/*` are included by default.

  Both of these options can be overridden by setting your own values to the corresponding settings in your `tsconfig.json` file.

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Cleans up Astro-specific metadata attached to `vfile.data` in Remark and Rehype plugins. Previously, the metadata was attached in different locations with inconsistent names. The metadata is now renamed as below:
  - `vfile.data.__astroHeadings` -> `vfile.data.astro.headings`
  - `vfile.data.imagePaths` -> `vfile.data.astro.imagePaths`

  The types of `imagePaths` has also been updated from `Set<string>` to `string[]`. The `vfile.data.astro.frontmatter` metadata is left unchanged.

  While we don't consider these APIs public, they can be accessed by Remark and Rehype plugins that want to re-use Astro's metadata. If you are using these APIs, make sure to access them in the new locations.

- [[ref]]([ref]) [`bf90a53`]([ref]) Thanks a contributor! - The `locals` object can no longer be overridden

  Middleware, API endpoints, and pages can no longer override the `locals` object in its entirety. You can still append values onto the object, but you cannot replace the entire object and delete its existing values.

  If you were previously overwriting like so:

  ```js
  ctx.locals = {
    one: 1,
    two: 2,
  };
  ```

  This can be changed to an assignment on the existing object instead:

  ```js
  Object.assign(ctx.locals, {
    one: 1,
    two: 2,
  });
  ```

- [[ref]]([ref]) [`518433e`]([ref]) Thanks a contributor! - The `image.endpoint` config now allow customizing the route of the image endpoint in addition to the entrypoint. This can be useful in niche situations where the default route `/_image` conflicts with an existing route or your local server setup.

  ```js
  import { defineConfig } from 'astro/config';

  defineConfig({
    image: {
      endpoint: {
        route: '/image',
        entrypoint: './src/image_endpoint.ts',
      },
    },
  });
  ```

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`ea71b90`]([ref]) Thanks a contributor! - The `astro:env` feature introduced behind a flag in [v4.10.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#x4100) is no longer experimental and is available for general use. If you have been waiting for stabilization before using `astro:env`, you can now do so.

  This feature lets you configure a type-safe schema for your environment variables, and indicate whether they should be available on the server or the client.

  To configure a schema, add the `env` option to your Astro config and define your client and server variables. If you were previously using this feature, please remove the experimental flag from your Astro config and move your entire `env` configuration unchanged to a top-level option.

  ```js
  import { defineConfig, envField } from 'astro/config';

  export default defineConfig({
    env: {
      schema: {
        API_URL: envField.string({ context: 'client', access: 'public', optional: true }),
        PORT: envField.number({ context: 'server', access: 'public', default: 4321 }),
        API_SECRET: envField.string({ context: 'server', access: 'secret' }),
      },
    },
  });
  ```

  You can import and use your defined variables from the appropriate `/client` or `/server` module:

  ```astro
  ---
  import { API_URL } from 'astro:env/client';
  import { API_SECRET_TOKEN } from 'astro:env/server';

  const data = await fetch(`${API_URL}/users`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_SECRET_TOKEN}`,
    },
  });
  ---

  <script>
    import { API_URL } from 'astro:env/client';

    fetch(`${API_URL}/ping`);
  </script>
  ```

  Please see our [guide to using environment variables](https://docs.astro.build/en/guides/environment-variables/#astroenv) for more about this feature.

- [[ref]]([ref]) [`f7f2338`]([ref]) Thanks a contributor! - Removes the `assets` property on `supportedAstroFeatures` for adapters, as it did not reflect reality properly in many cases.

  Now, relating to assets, only a single `sharpImageService` property is available, determining if the adapter is compatible with the built-in sharp image service.

- [[ref]]([ref]) [`ee38b3a`]([ref]) Thanks a contributor! - ### [changed]: `routes` type inside the hook `astro:build:done`
  In Astro v4.x, the `routes` type was `RouteData`.

  Astro v5.0 the `routes` type is `IntegrationRouteData`, which contains a subset of the `RouteData` type. The fields `isIndex` and `fallbackRoutes` were removed.

  #### What should I do?

  Update your adapter to change the type of `routes` from `RouteData` to `IntegrationRouteData`.

  ```diff
  -import type {RouteData} from 'astro';
  +import type {IntegrationRouteData} from "astro"

  -function useRoute(route: RouteData) {
  +function useRoute(route: IntegrationRouteData) {

  }
  ```

- [[ref]]([ref]) [`b6a5f39`]([ref]) Thanks a contributor! - Merges the `output: 'hybrid'` and `output: 'static'` configurations into one single configuration (now called `'static'`) that works the same way as the previous `hybrid` option.

  It is no longer necessary to specify `output: 'hybrid'` in your Astro config to use server-rendered pages. The new `output: 'static'` has this capability included. Astro will now automatically provide the ability to opt out of prerendering in your static site with no change to your `output` configuration required. Any page route or endpoint can include `export const prerender = false` to be server-rendered, while the rest of your site is statically-generated.

  If your project used hybrid rendering, you must now remove the `output: 'hybrid'` option from your Astro config as it no longer exists. However, no other changes to your project are required, and you should have no breaking changes. The previous `'hybrid'` behavior is now the default, under a new name `'static'`.

  If you were using the `output: 'static'` (default) option, you can continue to use it as before. By default, all of your pages will continue to be prerendered and you will have a completely static site. You should have no breaking changes to your project.

  ```diff
  import { defineConfig } from "astro/config";

  export default defineConfig({
  -  output: 'hybrid',
  });
  ```

  An adapter is still required to deploy an Astro project with any server-rendered pages. Failure to include an adapter will result in a warning in development and an error at build time.

- [[ref]]([ref]) [`7c0ccfc`]([ref]) Thanks a contributor! - Updates the default value of `security.checkOrigin` to `true`, which enables Cross-Site Request Forgery (CSRF) protection by default for pages rendered on demand.

  If you had previously configured `security.checkOrigin: true`, you no longer need this set in your Astro config. This is now the default and it is safe to remove.

  To disable this behavior and opt out of automatically checking that the “origin” header matches the URL sent by each request, you must explicitly set `security.checkOrigin: false`:

  ```diff
  export default defineConfig({
  +  security: {
  +    checkOrigin: false
  +  }
  })
  ```

- [[ref]]([ref]) [`560ef15`]([ref]) Thanks a contributor! - Updates internal Shiki rehype plugin to highlight code blocks as hast (using Shiki's `codeToHast()` API). This allows a more direct Markdown and MDX processing, and improves the performance when building the project, but may cause issues with existing Shiki transformers.

  If you are using Shiki transformers passed to `markdown.shikiConfig.transformers`, you must make sure they do not use the `postprocess` hook as it no longer runs on code blocks in `.md` and `.mdx` files. (See [the Shiki documentation on transformer hooks](https://shiki.style/guide/transformers#transformer-hooks) for more information).

  Code blocks in `.mdoc` files and `<Code />` component do not use the internal Shiki rehype plugin and are unaffected.

- [[ref]]([ref]) [`7315050`]([ref]) Thanks a contributor! - Deprecate Astro.glob

  The `Astro.glob` function has been deprecated in favor of Content Collections and `import.meta.glob`.
  - If you want to query for markdown and MDX in your project, use Content Collections.
  - If you want to query source files in your project, use `import.meta.glob`(https://vitejs.dev/guide/features.html#glob-import).

  Also consider using glob packages from npm, like [fast-glob](https://www.npmjs.com/package/fast-glob), especially if statically generating your site, as it is faster for most use-cases.

  The easiest path is to migrate to `import.meta.glob` like so:

  ```diff
  - const posts = Astro.glob('./posts/*.md');
  + const posts = Object.values(import.meta.glob('./posts/*.md', { eager: true }));
  ```

- [[ref]]([ref]) [`4e9a3ac`]([ref]) Thanks a contributor! - The command `astro add vercel` now updates the configuration file differently, and adds `@astrojs/vercel` as module to import.

  This is a breaking change because it requires the version `8.*` of `@astrojs/vercel`.

- [[ref]]([ref]) [`6617491`]([ref]) Thanks a contributor! - Removes internal JSX handling and moves the responsibility to the `@astrojs/mdx` package directly. The following exports are also now removed:
  - `astro/jsx/babel.js`
  - `astro/jsx/component.js`
  - `astro/jsx/index.js`
  - `astro/jsx/renderer.js`
  - `astro/jsx/server.js`
  - `astro/jsx/transform-options.js`

  If your project includes `.mdx` files, you must upgrade `@astrojs/mdx` to the latest version so that it doesn't rely on these entrypoints to handle your JSX.

- [[ref]]([ref]) [`9a2aaa0`]([ref]) Thanks a contributor! - Makes the `compiledContent` property of Markdown content an async function, this change should fix underlying issues where sometimes when using a custom image service and images inside Markdown, Node would exit suddenly without any error message.

  ```diff
  ---
  import * as myPost from "../post.md";

  - const content = myPost.compiledContent();
  + const content = await myPost.compiledContent();
  ---

  <Fragment set:html={content} />
  ```

- [[ref]]([ref]) [`2bdde80`]([ref]) Thanks a contributor! - Updates the Astro config loading flow to ignore processing locally-linked dependencies with Vite (e.g. `npm link`, in a monorepo, etc). Instead, they will be normally imported by the Node.js runtime the same way as other dependencies from `node_modules`.

  Previously, Astro would process locally-linked dependencies which were able to use Vite features like TypeScript when imported by the Astro config file.

  However, this caused confusion as integration authors may test against a package that worked locally, but not when published. This method also restricts using CJS-only dependencies because Vite requires the code to be ESM. Therefore, Astro's behaviour is now changed to ignore processing any type of dependencies by Vite.

  In most cases, make sure your locally-linked dependencies are built to JS before running the Astro project, and the config loading should work as before.

- [[ref]]([ref]) [`a83e362`]([ref]) Thanks a contributor! - Prevent usage of `astro:content` in the client

  Usage of `astro:content` in the client has always been discouraged because it leads to all of your content winding up in your client bundle, and can possibly leaks secrets.

  This formally makes doing so impossible, adding to the previous warning with errors.

  In the future Astro might add APIs for client-usage based on needs.

- [[ref]]([ref]) [`423dfc1`]([ref]) Thanks a contributor! - Bumps `vite` dependency to v6.0.0-beta.2. The version is pinned and will be updated as new Vite versions publish to prevent unhandled breaking changes. For the full list of Vite-specific changes, see [its changelog](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md).

- [[ref]]([ref]) [`3804711`]([ref]) Thanks a contributor! - Changes the default `tsconfig.json` with better defaults, and makes `src/env.d.ts` optional

  Astro's default `tsconfig.json` in starter examples has been updated to include generated types and exclude your build output. This means that `src/env.d.ts` is only necessary if you have added custom type declarations or if you're not using a `tsconfig.json` file.

  Additionally, running `astro sync` no longer creates, nor updates, `src/env.d.ts` as it is not required for type-checking standard Astro projects.

  To update your project to Astro's recommended TypeScript settings, please add the following `include` and `exclude` properties to `tsconfig.json`:

  ```diff
  {
      "extends": "astro/tsconfigs/base",
  +    "include": [".astro/types.d.ts", "**/*"],
  +    "exclude": ["dist"]
  }
  ```

- [[ref]]([ref]) [`d74617c`]([ref]) Thanks a contributor! - Refactor the exported types from the `astro` module. There should normally be no breaking changes, but if you relied on some previously deprecated types, these might now have been fully removed.

  In most cases, updating your code to move away from previously deprecated APIs in previous versions of Astro should be enough to fix any issues.

- [[ref]]([ref]) [`abf9a89`]([ref]) Thanks a contributor! - Refactors legacy `content` and `data` collections to use the Content Layer API `glob()` loader for better performance and to support backwards compatibility. Also introduces the `legacy.collections` flag for projects that are unable to update to the new behavior immediately.

  :warning: **BREAKING CHANGE FOR LEGACY CONTENT COLLECTIONS** :warning:

  By default, collections that use the old types (`content` or `data`) and do not define a `loader` are now implemented under the hood using the Content Layer API's built-in `glob()` loader, with extra backward-compatibility handling.

  In order to achieve backwards compatibility with existing `content` collections, the following have been implemented:
  - a `glob` loader collection is defined, with patterns that match the previous handling (matches `src/content/<collection name>/**/*.md` and other content extensions depending on installed integrations, with underscore-prefixed files and folders ignored)
  - When used in the runtime, the entries have an ID based on the filename in the same format as legacy collections
  - A `slug` field is added with the same format as before
  - A `render()` method is added to the entry, so they can be called using `entry.render()`
  - `getEntryBySlug` is supported

  In order to achieve backwards compatibility with existing `data` collections, the following have been implemented:
  - a `glob` loader collection is defined, with patterns that match the previous handling (matches `src/content/<collection name>/**/*{.json,.yaml}` and other data extensions, with underscore-prefixed files and folders ignored)
  - Entries have an ID that is not slugified
  - `getDataEntryById` is supported

  While this backwards compatibility implementation is able to emulate most of the features of legacy collections, **there are some differences and limitations that may cause breaking changes to existing collections**:
  - In previous versions of Astro, collections would be generated for all folders in `src/content/`, even if they were not defined in `src/content/config.ts`. This behavior is now deprecated, and collections should always be defined in `src/content/config.ts`. For existing collections, these can just be empty declarations (e.g. `const blog = defineCollection({})`) and Astro will implicitly define your legacy collection for you in a way that is compatible with the new loading behavior.
  - The special `layout` field is not supported in Markdown collection entries. This property is intended only for standalone page files located in `src/pages/` and not likely to be in your collection entries. However, if you were using this property, you must now create dynamic routes that include your page styling.
  - Sort order of generated collections is non-deterministic and platform-dependent. This means that if you are calling `getCollection()`, the order in which entries are returned may be different than before. If you need a specific order, you should sort the collection entries yourself.
  - `image().refine()` is not supported. If you need to validate the properties of an image you will need to do this at runtime in your page or component.
  - the `key` argument of `getEntry(collection, key)` is typed as `string`, rather than having types for every entry.

  A new legacy configuration flag `legacy.collections` is added for users that want to keep their current legacy (content and data) collections behavior (available in Astro v2 - v4), or who are not yet ready to update their projects:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    legacy: {
      collections: true,
    },
  });
  ```

  When set, no changes to your existing collections are necessary, and the restrictions on storing both new and old collections continue to exist: legacy collections (only) must continue to remain in `src/content/`, while new collections using a loader from the Content Layer API are forbidden in that folder.

- [[ref]]([ref]) [`e90f559`]([ref]) Thanks a contributor! - Fixes attribute rendering for non-[boolean HTML attributes](https://developer.mozilla.org/en-US/docs/Glossary/Boolean/HTML) with boolean values to match proper attribute handling in browsers.

  Previously, non-boolean attributes may not have included their values when rendered to HTML. In Astro v5.0, the values are now explicitly rendered as `="true"` or `="false"`

  In the following `.astro` examples, only `allowfullscreen` is a boolean attribute:

  ```astro
  <!-- src/pages/index.astro -->
  <!-- `allowfullscreen` is a boolean attribute -->
  <p allowfullscreen={true}></p>
  <p allowfullscreen={false}></p>

  <!-- `inherit` is *not* a boolean attribute -->
  <p inherit={true}></p>
  <p inherit={false}></p>

  <!-- `data-*` attributes are not boolean attributes -->
  <p data-light={true}></p>
  <p data-light={false}></p>
  ```

  Astro v5.0 now preserves the full data attribute with its value when rendering the HTML of non-boolean attributes:

  ```diff
    <p allowfullscreen></p>
    <p></p>

    <p inherit="true"></p>
  - <p inherit></p>
  + <p inherit="false"></p>

  - <p data-light></p>
  + <p data-light="true"></p>
  - <p></p>
  + <p data-light="false"></p>
  ```

  If you rely on attribute values, for example to locate elements or to conditionally render, update your code to match the new non-boolean attribute values:

  ```diff
  - el.getAttribute('inherit') === ''
  + el.getAttribute('inherit') === 'false'

  - el.hasAttribute('data-light')
  + el.dataset.light === 'true'
  ```

- [[ref]]([ref]) [`cfa6a47`]([ref]) Thanks a contributor! - Removed support for the Squoosh image service. As the underlying library `libsquoosh` is no longer maintained, and the image service sees very little usage we have decided to remove it from Astro.

  Our recommendation is to use the base Sharp image service, which is more powerful, faster, and more actively maintained.

  ```diff
  - import { squooshImageService } from "astro/config";
  import { defineConfig } from "astro/config";

  export default defineConfig({
  -  image: {
  -    service: squooshImageService()
  -  }
  });
  ```

  If you are using this service, and cannot migrate to the base Sharp image service, a third-party extraction of the previous service is available here: https://github.com/Princesseuh/astro-image-service-squoosh

- [[ref]]([ref]) [`90ae100`]([ref]) Thanks a contributor! - Updates the automatic `charset=utf-8` behavior for Markdown pages, where instead of responding with `charset=utf-8` in the `Content-Type` header, Astro will now automatically add the `<meta charset="utf-8">` tag instead.

  This behaviour only applies to Markdown pages (`.md` or similar Markdown files located within `src/pages/`) that do not use Astro's special `layout` frontmatter property. It matches the rendering behaviour of other non-content pages, and retains the minimal boilerplate needed to write with non-ASCII characters when adding individual Markdown pages to your site.

  If your Markdown pages use the `layout` frontmatter property, then HTML encoding will be handled by the designated layout component instead, and the `<meta charset="utf-8">` tag will not be added to your page by default.

  If you require `charset=utf-8` to render your page correctly, make sure that your layout components contain the `<meta charset="utf-8">` tag. You may need to add this if you have not already done so.

- [[ref]]([ref]) [`8a53517`]([ref]) Thanks a contributor! - Remove support for functionPerRoute

  This change removes support for the `functionPerRoute` option both in Astro and `@astrojs/vercel`.

  This option made it so that each route got built as separate entrypoints so that they could be loaded as separate functions. The hope was that by doing this it would decrease the size of each function. However in practice routes use most of the same code, and increases in function size limitations made the potential upsides less important.

  Additionally there are downsides to functionPerRoute, such as hitting limits on the number of functions per project. The feature also never worked with some Astro features like i18n domains and request rewriting.

  Given this, the feature has been removed from Astro.

- [[ref]]([ref]) [`ee38b3a`]([ref]) Thanks a contributor! - ### [changed]: `RouteData.distURL` is now an array
  In Astro v4.x, `RouteData.distURL` was `undefined` or a `URL`

  Astro v5.0, `RouteData.distURL` is `undefined` or an array of `URL`. This was a bug, because a route can generate multiple files on disk, especially when using dynamic routes such as `[slug]` or `[...slug]`.

  #### What should I do?

  Update your code to handle `RouteData.distURL` as an array.

  ```diff
  if (route.distURL) {
  -  if (route.distURL.endsWith('index.html')) {
  -    // do something
  -  }
  +  for (const url of route.distURL) {
  +    if (url.endsWith('index.html')) {
  +      // do something
  +    }
  +  }
  }
  ```

- [[ref]]([ref]) [`4e5cc5a`]([ref]) Thanks a contributor! - Changes the data returned for `page.url.current`, `page.url.next`, `page.url.prev`, `page.url.first` and `page.url.last` to include the value set for `base` in your Astro config.

  Previously, you had to manually prepend your configured value for `base` to the URL path. Now, Astro automatically includes your `base` value in `next` and `prev` URLs.

  If you are using the `paginate()` function for "previous" and "next" URLs, remove any existing `base` value as it is now added for you:

  ```diff
  ---
  export async function getStaticPaths({ paginate }) {
    const astronautPages = [{
      astronaut: 'Neil Armstrong',
    }, {
      astronaut: 'Buzz Aldrin',
    }, {
      astronaut: 'Sally Ride',
    }, {
      astronaut: 'John Glenn',
    }];
    return paginate(astronautPages, { pageSize: 1 });
  }
  const { page } = Astro.props;
  // `base: /'docs'` configured in `astro.config.mjs`
  - const prev = "/docs" + page.url.prev;
  + const prev = page.url.prev;
  ---
  <a id="prev" href={prev}>Back</a>
  ```

- [[ref]]([ref]) [`7febf1f`]([ref]) Thanks a contributor! - `params` passed in `getStaticPaths` are no longer automatically decoded.

  ### [changed]: `params` aren't decoded anymore.

  In Astro v4.x, `params` in were automatically decoded using `decodeURIComponent`.

  Astro v5.0 doesn't automatically decode `params` in `getStaticPaths` anymore, so you'll need to manually decode them yourself if needed

  #### What should I do?

  If you were relying on the automatic decode, you'll need to manually decode it using `decodeURI`.

  Note that the use of [`decodeURIComponent`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent)) is discouraged for `getStaticPaths` because it decodes more characters than it should, for example `/`, `?`, `#` and more.

  ```diff
  ---
  export function getStaticPaths() {
    return [
  +    { params: { id: decodeURI("%5Bpage%5D") } },
  -    { params: { id: "%5Bpage%5D" } },
    ]
  }

  const { id } = Astro.params;
  ---
  ```

### Minor Changes

- [[ref]]([ref]) [`b6a5f39`]([ref]) Thanks a contributor! - Adapters can now specify the build output type they're intended for using the `adapterFeatures.buildOutput` property. This property can be used to always generate a server output, even if the project doesn't have any server-rendered pages.

  ```ts
  {
    'astro:config:done': ({ setAdapter, config }) => {
      setAdapter({
        name: 'my-adapter',
        adapterFeatures: {
          buildOutput: 'server',
        },
      });
    },
  }
  ```

  If your adapter specifies `buildOutput: 'static'`, and the user's project contains server-rendered pages, Astro will warn in development and error at build time. Note that a hybrid output, containing both static and server-rendered pages, is considered to be a `server` output, as a server is required to serve the server-rendered pages.

- [[ref]]([ref]) [`c48916c`]([ref]) Thanks a contributor! - Adds experimental support for built-in SVG components.

  This feature allows you to import SVG files directly into your Astro project as components. By default, Astro will inline the SVG content into your HTML output.

  To enable this feature, set `experimental.svg` to `true` in your Astro config:

  ```js
  {
    experimental: {
      svg: true,
    },
  }
  ```

  To use this feature, import an SVG file in your Astro project, passing any common SVG attributes to the imported component. Astro also provides a `size` attribute to set equal `height` and `width` properties:

  ```astro
  ---
  import Logo from './path/to/svg/file.svg';
  ---

  <Logo size={24} />
  ```

  For a complete overview, and to give feedback on this experimental API, see the [Feature RFC]([ref]).

- [[ref]]([ref]) [`51d13e2`]([ref]) Thanks a contributor! - The following renderer fields and integration fields now accept `URL` as a type:

  **Renderers**:
  - `AstroRenderer.clientEntrypoint`
  - `AstroRenderer.serverEntrypoint`

  **Integrations**:
  - `InjectedRoute.entrypoint`
  - `AstroIntegrationMiddleware.entrypoint`
  - `DevToolbarAppEntry.entrypoint`

- [[ref]]([ref]) [`c280655`]([ref]) Thanks a contributor! - Updates to Vite 6.0.0-beta.6

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

- [[ref]]([ref]) [`eb41d13`]([ref]) Thanks a contributor! - Improves `defineConfig` type safety. TypeScript will now error if a group of related configuration options do not have consistent types. For example, you will now see an error if your language set for `i18n.defaultLocale` is not one of the supported locales specified in `i18n.locales`.

- [[ref]]([ref]) [`8309c61`]([ref]) Thanks a contributor! - Adds a new `astro:routes:resolved` hook to the Integration API. Also update the `astro:build:done` hook by deprecating `routes` and adding a new `assets` map.

  When building an integration, you can now get access to routes inside the `astro:routes:resolved` hook:

  ```js
  const integration = () => {
    return {
      name: 'my-integration',
      hooks: {
        'astro:routes:resolved': ({ routes }) => {
          console.log(routes);
        },
      },
    };
  };
  ```

  This hook runs before `astro:config:done`, and whenever a route changes in development.

  The `routes` array from `astro:build:done` is now deprecated, and exposed properties are now available on `astro:routes:resolved`, except for `distURL`. For this, you can use the newly exposed `assets` map:

  ```diff
  const integration = () => {
  +    let routes
      return {
          name: 'my-integration',
          hooks: {
  +            'astro:routes:resolved': (params) => {
  +                routes = params.routes
  +            },
              'astro:build:done': ({
  -                routes
  +                assets
              }) => {
  +                for (const route of routes) {
  +                    const distURL = assets.get(route.pattern)
  +                    if (distURL) {
  +                        Object.assign(route, { distURL })
  +                    }
  +                }
                  console.log(routes)
              }
          }
      }
  }
  ```

- [[ref]]([ref]) [`c3dce83`]([ref]) Thanks a contributor! - The Content Layer API introduced behind a flag in [4.14.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#4140) is now stable and ready for use in Astro v5.0.

  The new Content Layer API builds upon content collections, taking them beyond local files in `src/content/` and allowing you to fetch content from anywhere, including remote APIs. These new collections work alongside your existing content collections, and you can migrate them to the new API at your own pace. There are significant improvements to performance with large collections of local files. For more details, see [the Content Layer RFC](https://github.com/withastro/roadmap/blob/content-layer/proposals/0050-content-layer.md).

  If you previously used this feature, you can now remove the `experimental.contentLayer` flag from your Astro config:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro'

  export default defineConfig({
  -  experimental: {
  -    contentLayer: true
  -  }
  })
  ```

  ### Loading your content

  The core of the new Content Layer API is the loader, a function that fetches content from a source and caches it in a local data store. Astro 4.14 ships with built-in `glob()` and `file()` loaders to handle your local Markdown, MDX, Markdoc, and JSON files:

  ```ts {3,7}
  // src/content/config.ts
  import { defineCollection, z } from 'astro:content';
  import { glob } from 'astro/loaders';

  const blog = defineCollection({
    // The ID is a slug generated from the path of the file relative to `base`
    loader: glob({ pattern: '**/*.md', base: './src/data/blog' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
    }),
  });

  export const collections = { blog };
  ```

  You can then query using the existing content collections functions, and use a simplified `render()` function to display your content:

  ```astro
  ---
  import { getEntry, render } from 'astro:content';

  const post = await getEntry('blog', Astro.params.slug);

  const { Content } = await render(entry);
  ---

  <Content />
  ```

  ### Creating a loader

  You're not restricted to the built-in loaders – we hope you'll try building your own. You can fetch content from anywhere and return an array of entries:

  ```ts
  // src/content/config.ts
  const countries = defineCollection({
    loader: async () => {
      const response = await fetch('https://restcountries.com/v3.1/all');
      const data = await response.json();
      // Must return an array of entries with an id property,
      // or an object with IDs as keys and entries as values
      return data.map((country) => ({
        id: country.cca3,
        ...country,
      }));
    },
    // optionally add a schema to validate the data and make it type-safe for users
    // schema: z.object...
  });

  export const collections = { countries };
  ```

  For more advanced loading logic, you can define an object loader. This allows incremental updates and conditional loading, and gives full access to the data store. It also allows a loader to define its own schema, including generating it dynamically based on the source API. See the [the Content Layer API RFC](https://github.com/withastro/roadmap/blob/content-layer/proposals/0050-content-layer.md#loaders) for more details.

  ### Sharing your loaders

  Loaders are better when they're shared. You can create a package that exports a loader and publish it to npm, and then anyone can use it on their site. We're excited to see what the community comes up with! To get started, [take a look at some examples](https://github.com/ascorbic/astro-loaders/). Here's how to load content using an RSS/Atom feed loader:

  ```ts
  // src/content/config.ts
  import { defineCollection } from 'astro:content';
  import { feedLoader } from '@ascorbic/feed-loader';

  const podcasts = defineCollection({
    loader: feedLoader({
      url: 'https://feeds.99percentinvisible.org/99percentinvisible',
    }),
  });

  export const collections = { podcasts };
  ```

  To learn more, see [the Content Layer RFC](https://github.com/withastro/roadmap/blob/content-layer/proposals/0050-content-layer.md).

- [[ref]]([ref]) [`a604a0c`]([ref]) Thanks a contributor! - ViewTransitions component renamed to ClientRouter

  The `<ViewTransitions />` component has been renamed to `<ClientRouter />`. There are no other changes than the name. The old name will continue to work in Astro 5.x, but will be removed in 6.0.

  This change was done to clarify the role of the component within Astro's View Transitions support. Astro supports View Transitions APIs in a few different ways, and renaming the component makes it more clear that the features you get from the ClientRouter component are slightly different from what you get using the native CSS-based MPA router.

  We still intend to maintain the ClientRouter as before, and it's still important for use-cases that the native support doesn't cover, such as persisting state between pages.

- [[ref]]([ref]) [`a8a3d2c`]([ref]) Thanks a contributor! - Adds a new property `isPrerendered` to the globals `Astro` and `APIContext` . This boolean value represents whether or not the current page is prerendered:

  ```astro
  ---
  // src/pages/index.astro

  export const prerender = true;
  ---
  ```

  ```js
  // src/middleware.js

  export const onRequest = (ctx, next) => {
    console.log(ctx.isPrerendered); // it will log true
    return next();
  };
  ```

- [[ref]]([ref]) [`21b5e80`]([ref]) Thanks a contributor! - Adds a new optional `parser` property to the built-in `file()` loader for content collections to support additional file types such as `toml` and `csv`.

  The `file()` loader now accepts a second argument that defines a `parser` function. This allows you to specify a custom parser (e.g. `toml.parse` or `csv-parse`) to create a collection from a file's contents. The `file()` loader will automatically detect and parse JSON and YAML files (based on their file extension) with no need for a `parser`.

  This works with any type of custom file formats including `csv` and `toml`. The following example defines a content collection `dogs` using a `.toml` file.

  ```toml
  [[dogs]]
  id = "..."
  age = "..."

  [[dogs]]
  id = "..."
  age = "..."
  ```

  After importing TOML's parser, you can load the `dogs` collection into your project by passing both a file path and `parser` to the `file()` loader.

  ```typescript
  import { defineCollection } from "astro:content"
  import { file } from "astro/loaders"
  import { parse as parseToml } from "toml"

  const dogs = defineCollection({
    loader: file("src/data/dogs.toml", { parser: (text) => parseToml(text).dogs }),
    schema: /* ... */
  })

  // it also works with CSVs!
  import { parse as parseCsv } from "csv-parse/sync";

  const cats = defineCollection({
    loader: file("src/data/cats.csv", { parser: (text) => parseCsv(text, { columns: true, skipEmptyLines: true })})
  });
  ```

  The `parser` argument also allows you to load a single collection from a nested JSON document. For example, this JSON file contains multiple collections:

  ```json
  { "dogs": [{}], "cats": [{}] }
  ```

  You can separate these collections by passing a custom `parser` to the `file()` loader like so:

  ```typescript
  const dogs = defineCollection({
    loader: file('src/data/pets.json', { parser: (text) => JSON.parse(text).dogs }),
  });
  const cats = defineCollection({
    loader: file('src/data/pets.json', { parser: (text) => JSON.parse(text).cats }),
  });
  ```

  And it continues to work with maps of `id` to `data`

  ```yaml
  bubbles:
    breed: 'Goldfish'
    age: 2
  finn:
    breed: 'Betta'
    age: 1
  ```

  ```typescript
  const fish = defineCollection({
    loader: file('src/data/fish.yaml'),
    schema: z.object({ breed: z.string(), age: z.number() }),
  });
  ```

- [[ref]]([ref]) [`05139ef`]([ref]) Thanks a contributor! - Adds a new property to the globals `Astro` and `APIContext` called `routePattern`. The `routePattern` represents the current route (component)
  that is being rendered by Astro. It's usually a path pattern will look like this: `blog/[slug]`:

  ```astro
  ---
  // src/pages/blog/[slug].astro
  const route = Astro.routePattern;
  console.log(route); // it will log "blog/[slug]"
  ---
  ```

  ```js
  // src/pages/index.js

  export const GET = (ctx) => {
    console.log(ctx.routePattern); // it will log src/pages/index.js
    return new Response.json({ lorem: 'ipsum' });
  };
  ```

- [[ref]]([ref]) [`b6a5f39`]([ref]) Thanks a contributor! - Adds a new `buildOutput` property to the `astro:config:done` hook returning the build output type.

  This can be used to know if the user's project will be built as a static site (HTML files), or a server-rendered site (whose exact output depends on the adapter).

- [[ref]]([ref]) [`af867f3`]([ref]) Thanks a contributor! - Adds experimental support for automatic responsive images

  This feature is experimental and may change in future versions. To enable it, set `experimental.responsiveImages` to `true` in your `astro.config.mjs` file.

  ```js title=astro.config.mjs
  {
     experimental: {
        responsiveImages: true,
     },
  }
  ```

  When this flag is enabled, you can pass a `layout` prop to any `<Image />` or `<Picture />` component to create a responsive image. When a layout is set, images have automatically generated `srcset` and `sizes` attributes based on the image's dimensions and the layout type. Images with `responsive` and `full-width` layouts will have styles applied to ensure they resize according to their container.

  ```astro
  ---
  import { Image, Picture } from 'astro:assets';
  import myImage from '../assets/my_image.png';
  ---

  <Image
    src={myImage}
    alt="A description of my image."
    layout="responsive"
    width={800}
    height={600}
  />
  <Picture
    src={myImage}
    alt="A description of my image."
    layout="full-width"
    formats={['avif', 'webp', 'jpeg']}
  />
  ```

  This `<Image />` component will generate the following HTML output:

  ```html title=Output
  <img
    src="/_astro/my_image.hash3.webp"
    srcset="
      /_astro/my_image.hash1.webp  640w,
      /_astro/my_image.hash2.webp  750w,
      /_astro/my_image.hash3.webp  800w,
      /_astro/my_image.hash4.webp  828w,
      /_astro/my_image.hash5.webp 1080w,
      /_astro/my_image.hash6.webp 1280w,
      /_astro/my_image.hash7.webp 1600w
    "
    alt="A description of my image"
    sizes="(min-width: 800px) 800px, 100vw"
    loading="lazy"
    decoding="async"
    fetchpriority="auto"
    width="800"
    height="600"
    style="--w: 800; --h: 600; --fit: cover; --pos: center;"
    data-astro-image="responsive"
  />
  ```

  #### Responsive image properties

  These are additional properties available to the `<Image />` and `<Picture />` components when responsive images are enabled:
  - `layout`: The layout type for the image. Can be `responsive`, `fixed`, `full-width` or `none`. Defaults to value of `image.experimentalLayout`.
  - `fit`: Defines how the image should be cropped if the aspect ratio is changed. Values match those of CSS `object-fit`. Defaults to `cover`, or the value of `image.experimentalObjectFit` if set.
  - `position`: Defines the position of the image crop if the aspect ratio is changed. Values match those of CSS `object-position`. Defaults to `center`, or the value of `image.experimentalObjectPosition` if set.
  - `priority`: If set, eagerly loads the image. Otherwise, images will be lazy-loaded. Use this for your largest above-the-fold image. Defaults to `false`.

  #### Default responsive image settings

  You can enable responsive images for all `<Image />` and `<Picture />` components by setting `image.experimentalLayout` with a default value. This can be overridden by the `layout` prop on each component.

  **Example:**

  ```js title=astro.config.mjs
  {
      image: {
        // Used for all `<Image />` and `<Picture />` components unless overridden
        experimentalLayout: 'responsive',
      },
      experimental: {
        responsiveImages: true,
      },
  }
  ```

  ```astro
  ---
  import { Image } from 'astro:assets';
  import myImage from '../assets/my_image.png';
  ---

  <Image src={myImage} alt="This will use responsive layout" width={800} height={600} />

  <Image src={myImage} alt="This will use full-width layout" layout="full-width" />

  <Image src={myImage} alt="This will disable responsive images" layout="none" />
  ```

  For a complete overview, and to give feedback on this experimental API, see the [Responsive Images RFC](https://github.com/withastro/roadmap/blob/responsive-images/proposals/0053-responsive-images.md).

- [[ref]]([ref]) [`93351bc`]([ref]) Thanks a contributor! - Adds support for passing values other than `"production"` or `"development"` to the `--mode` flag (e.g. `"staging"`, `"testing"`, or any custom value) to change the value of `import.meta.env.MODE` or the loaded `.env` file. This allows you take advantage of Vite's [mode](https://vite.dev/guide/env-and-mode#modes) feature.

  Also adds a new `--devOutput` flag for `astro build` that will output a development-based build.

  Note that changing the `mode` does not change the kind of code transform handled by Vite and Astro:
  - In `astro dev`, Astro will transform code with debug information.
  - In `astro build`, Astro will transform code with the most optimized output and removes debug information.
  - In `astro build --devOutput` (new flag), Astro will transform code with debug information like in `astro dev`.

  This enables various use cases like:

  ```bash
  # Run the dev server connected to a "staging" API
  astro dev --mode staging

  # Build a site that connects to a "staging" API
  astro build --mode staging

  # Build a site that connects to a "production" API with additional debug information
  astro build --devOutput

  # Build a site that connects to a "testing" API
  astro build --mode testing
  ```

  The different modes can be used to load different `.env` files, e.g. `.env.staging` or `.env.production`, which can be customized for each environment, for example with different `API_URL` environment variable values.

- [[ref]]([ref]) [`14feaf3`]([ref]) Thanks a contributor! - Changes the generated URL query param from `_astroAction` to `_action` when submitting a form using Actions. This avoids leaking the framework name into the URL bar, which may be considered a security issue.

- [[ref]]([ref]) [`f7f2338`]([ref]) Thanks a contributor! - The value of the different properties on `supportedAstroFeatures` for adapters can now be objects, with a `support` and `message` properties. The content of the `message` property will be shown in the Astro CLI when the adapter is not compatible with the feature, allowing one to give a better informational message to the user.

  This is notably useful with the new `limited` value, to explain to the user why support is limited.

- [[ref]]([ref]) [`61d248e`]([ref]) Thanks a contributor! - `astro add` no longer automatically sets `output: 'server'`. Since the default value of output now allows for server-rendered pages, it no longer makes sense to default to full server builds when you add an adapter

- [[ref]]([ref]) [`d813262`]([ref]) Thanks a contributor! - [Server Islands](https://astro.build/blog/future-of-astro-server-islands/) introduced behind an experimental flag in [v4.12.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#4120) is no longer experimental and is available for general use.

  Server islands are Astro's solution for highly cacheable pages of mixed static and dynamic content. They allow you to specify components that should run on the server, allowing the rest of the page to be more aggressively cached, or even generated statically.

  Turn any `.astro` component into a server island by adding the `server:defer` directive and optionally, fallback placeholder content. It will be rendered dynamically at runtime outside the context of the rest of the page, allowing you to add longer cache headers for the pages, or even prerender them.

  ```astro
  ---
  import Avatar from '../components/Avatar.astro';
  import GenericUser from '../components/GenericUser.astro';
  ---

  <header>
    <h1>Page Title</h1>
    <div class="header-right">
      <Avatar server:defer>
        <GenericUser slot="fallback" />
      </Avatar>
    </div>
  </header>
  ```

  If you were previously using this feature, please remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental {
  -    serverIslands: true,
    },
  });
  ```

  If you have been waiting for stabilization before using server islands, you can now do so.

  Please see the [server island documentation](https://docs.astro.build/en/guides/server-islands/) for more about this feature.

- [[ref]]([ref]) [`d10f918`]([ref]) Thanks a contributor! - Changes the default behavior for Astro Action form requests to a standard POST submission.

  In Astro 4.x, actions called from an HTML form would trigger a redirect with the result forwarded using cookies. This caused issues for large form errors and return values that exceeded the 4 KB limit of cookie-based storage.

  Astro 5.0 now renders the result of an action as a POST result without any forwarding. This will introduce a "confirm form resubmission?" dialog when a user attempts to refresh the page, though it no longer imposes a 4 KB limit on action return value.

  ## Customize form submission behavior

  If you prefer to address the "confirm form resubmission?" dialog on refresh, or to preserve action results across sessions, you can now [customize action result handling from middleware](https://5-0-0-beta.docs.astro.build/en/guides/actions/#advanced-persist-action-results-with-a-session).

  We recommend using a session storage provider [as described in our Netlify Blob example](https://5-0-0-beta.docs.astro.build/en/guides/actions/#advanced-persist-action-results-with-a-session). However, if you prefer the cookie forwarding behavior from 4.X and accept the 4 KB size limit, you can implement the pattern as shown in this sample snippet:

  ```ts
  // src/middleware.ts
  import { defineMiddleware } from 'astro:middleware';
  import { getActionContext } from 'astro:actions';

  export const onRequest = defineMiddleware(async (context, next) => {
    // Skip requests for prerendered pages
    if (context.isPrerendered) return next();

    const { action, setActionResult, serializeActionResult } = getActionContext(context);

    // If an action result was forwarded as a cookie, set the result
    // to be accessible from `Astro.getActionResult()`
    const payload = context.cookies.get('ACTION_PAYLOAD');
    if (payload) {
      const { actionName, actionResult } = payload.json();
      setActionResult(actionName, actionResult);
      context.cookies.delete('ACTION_PAYLOAD');
      return next();
    }

    // If an action was called from an HTML form action,
    // call the action handler and redirect with the result as a cookie.
    if (action?.calledFrom === 'form') {
      const actionResult = await action.handler();

      context.cookies.set('ACTION_PAYLOAD', {
        actionName: action.name,
        actionResult: serializeActionResult(actionResult),
      });

      if (actionResult.error) {
        // Redirect back to the previous page on error
        const referer = context.request.headers.get('Referer');
        if (!referer) {
          throw new Error('Internal: Referer unexpectedly missing from Action POST request.');
        }
        return context.redirect(referer);
      }
      // Redirect to the destination page on success
      return context.redirect(context.originPathname);
    }

    return next();
  });
  ```

- [[ref]]([ref]) [`3f02d5f`]([ref]) Thanks a contributor! - Changes the default content config location from `src/content/config.*` to `src/content.config.*`.

  The previous location is still supported, and is required if the `legacy.collections` flag is enabled.

- [[ref]]([ref]) [`0a1036e`]([ref]) Thanks a contributor! - Adds a new `createCodegenDir()` function to the `astro:config:setup` hook in the Integrations API

  In 4.14, we introduced the `injectTypes` utility on the `astro:config:done` hook. It can create `.d.ts` files and make their types available to user's projects automatically. Under the hood, it creates a file in `<root>/.astro/integrations/<normalized_integration_name>`.

  While the `.astro` directory has always been the preferred place to write code generated files, it has also been prone to mistakes. For example, you can write a `.astro/types.d.ts` file, breaking Astro types. Or you can create a file that overrides a file created by another integration.

  In this release, `<root>/.astro/integrations/<normalized_integration_name>` can now be retrieved in the `astro:config:setup` hook by calling `createCodegenDir()`. It allows you to have a dedicated folder, avoiding conflicts with another integration or Astro itself. This directory is created by calling this function so it's safe to write files to it directly:

  ```js
  import { writeFileSync } from 'node:fs';

  const integration = {
    name: 'my-integration',
    hooks: {
      'astro:config:setup': ({ createCodegenDir }) => {
        const codegenDir = createCodegenDir();
        writeFileSync(new URL('cache.json', codegenDir), '{}', 'utf-8');
      },
    },
  };
  ```

- [[ref]]([ref]) [`94f4fe8`]([ref]) Thanks a contributor! - Adds a new components exported from `astro/components`: Welcome, to be used by the new Basics template

- [[ref]]([ref]) [`f7f2338`]([ref]) Thanks a contributor! - Adds a new `limited` value for the different properties of `supportedAstroFeatures` for adapters, which indicates that the adapter is compatible with the feature, but with some limitations. This is useful for adapters that support a feature, but not in all cases or with all options.

- [[ref]]([ref]) [`74722cb`]([ref]) Thanks a contributor! - Updates `astro/config` import to reference `astro/client` types

  When importing `astro/config`, types from `astro/client` will be made automatically available to your project. If your project `tsconfig.json` changes how references behave, you'll still have access to these types after running `astro sync`.

- [[ref]]([ref]) [`8679954`]([ref]) Thanks a contributor! - Removes the experimental `contentCollectionsCache` introduced in `3.5.0`.

  Astro Content Layer API independently solves some of the caching and performance issues with legacy content collections that this strategy attempted to address. This feature has been replaced with continued work on improvements to the content layer. If you were using this experimental feature, you must now remove the flag from your Astro config as it no longer exists:

  ```diff
  export default defineConfig({
      experimental: {
  -        contentCollectionsCache: true
      }
  })
  ```

  The `cacheManifest` boolean argument is no longer passed to the `astro:build:done` integration hook:

  ```diff
  const integration = {
      name: "my-integration",
      hooks: {
          "astro:build:done": ({
  -            cacheManifest,
              logger
          }) => {}
      }
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`97f413f`]([ref]) Thanks a contributor! - Fixes a bug where content types were not generated when first running astro dev unless src/content exists

- [[ref]]([ref]) [`bf90a53`]([ref]) Thanks a contributor! - `render()` signature now takes `renderOptions` as 2nd argument

  The signature for `app.render()` has changed, and the second argument is now an options object called `renderOptions` with more options for customizing rendering.

  The `renderOptions` are:
  - `addCookieHeader`: Determines whether Astro will set the `Set-Cookie` header; otherwise, the adapter is expected to do so itself.
  - `clientAddress`: The client IP address used to set `Astro.clientAddress`.
  - `locals`: An object of locals that's set to `Astro.locals`.
  - `routeData`: An object specifying the route to use.

- [[ref]]([ref]) [`33b0e30`]([ref]) Thanks a contributor! - Fixes a bug where content config was ignored if it was outside of content dir and has a parent dir with an underscore

- [[ref]]([ref]) [`4364bff`]([ref]) Thanks a contributor! - Fixes an issue where an incorrect usage of Astro actions was lost when porting the fix from v4 to v5

- [[ref]]([ref]) [`c8f877c`]([ref]) Thanks a contributor! - Fixes a bug where legacy content types were generated for content layer collections if they were in the content directory

- [[ref]]([ref]) [`325a57c`]([ref]) Thanks a contributor! - Correctly parse values returned from inline loader

- [[ref]]([ref]) [`4410130`]([ref]) Thanks a contributor! - Fixes an issue where the refresh context data was not passed correctly to content layer loaders

- [[ref]]([ref]) [`334948c`]([ref]) Thanks a contributor! - Adds a new function `refreshContent` to the `astro:server:setup` hook that allows integrations to refresh the content layer. This can be used, for example, to register a webhook endpoint during dev, or to open a socket to a CMS to listen for changes.

  By default, `refreshContent` will refresh all collections. You can optionally pass a `loaders` property, which is an array of loader names. If provided, only collections that use those loaders will be refreshed. For example, A CMS integration could use this property to only refresh its own collections.

  You can also pass a `context` object to the loaders. This can be used to pass arbitrary data, such as the webhook body, or an event from the websocket.

  ```ts
   {
      name: 'my-integration',
      hooks: {
          'astro:server:setup': async ({ server, refreshContent }) => {
              server.middlewares.use('/_refresh', async (req, res) => {
                  if(req.method !== 'POST') {
                    res.statusCode = 405
                    res.end('Method Not Allowed');
                    return
                  }
                  let body = '';
                  req.on('data', chunk => {
                      body += chunk.toString();
                  });
                  req.on('end', async () => {
                      try {
                          const webhookBody = JSON.parse(body);
                          await refreshContent({
                            context: { webhookBody },
                            loaders: ['my-loader']
                          });
                          res.writeHead(200, { 'Content-Type': 'application/json' });
                          res.end(JSON.stringify({ message: 'Content refreshed successfully' }));
                      } catch (error) {
                          res.writeHead(500, { 'Content-Type': 'application/json' });
                          res.end(JSON.stringify({ error: 'Failed to refresh content: ' + error.message }));
                      }
                  });
              });
          }
      }
  }
  ```

- [[ref]]([ref]) [`d7a396c`]([ref]) Thanks a contributor! - Update error link to on-demand rendering guide

- [[ref]]([ref]) [`55e9cd8`]([ref]) Thanks a contributor! - Prevents Vite emitting an error when restarting itself

- [[ref]]([ref]) [`cb9322c`]([ref]) Thanks a contributor! - Handle multiple root nodes on SVG files

- [[ref]]([ref]) [`60211de`]([ref]) Thanks a contributor! - Exports the `RenderResult` type

- [[ref]]([ref]) [`07b9ca8`]([ref]) Thanks a contributor! - Explicitly import index.ts to fix types when moduleResolution is NodeNext

- [[ref]]([ref]) [`9393243`]([ref]) Thanks a contributor! - Updates Astro's default `<script>` rendering strategy and removes the `experimental.directRenderScript` option as this is now the default behavior: scripts are always rendered directly. This new strategy prevents scripts from being executed in pages where they are not used.

  Scripts will directly render as declared in Astro files (including existing features like TypeScript, importing `node_modules`, and deduplicating scripts). You can also now conditionally render scripts in your Astro file.

  However, this means scripts are no longer hoisted to the `<head>`, multiple scripts on a page are no longer bundled together, and the `<script>` tag may interfere with the CSS styling.

  As this is a potentially breaking change to your script behavior, please review your `<script>` tags and ensure that they behave as expected.

- [[ref]]([ref]) [`cfdaab2`]([ref]) Thanks a contributor! - Fixes a type and an example in documenting the `security.checkOrigin` property of Astro config.

- [[ref]]([ref]) [`1cd3085`]([ref]) Thanks a contributor! - Allows "slug" as a field in content layer data

- [[ref]]([ref]) [`7196c24`]([ref]) Thanks a contributor! - Fixes an issue where the origin check middleware run for prerendered pages

- [[ref]]([ref]) [`c1786d6`]([ref]) Thanks a contributor! - Fixes and issue where `Astro.currentLocale` always returned the default locale when consumed inside a server island.

- [[ref]]([ref]) [`4cd6c43`]([ref]) Thanks a contributor! - Use GET requests with preloading for Server Islands

  Server Island requests include the props used to render the island as well as any slots passed in (excluding the fallback slot). Since browsers have a max 4mb URL length we default to using a POST request to avoid overflowing this length.

  However in reality most usage of Server Islands are fairly isolated and won't exceed this limit, so a GET request is possible by passing this same information via search parameters.

  Using GET means we can also include a `<link rel="preload">` tag to speed up the request.

  This change implements this, with safe fallback to POST.

- [[ref]]([ref]) [`50a0146`]([ref]) Thanks a contributor! - Adds support for array patterns in the built-in `glob()` content collections loader

  The glob loader can now accept an array of multiple patterns as well as string patterns. This allows you to more easily combine multiple patterns into a single collection, and also means you can use negative matches to exclude files from the collection.

  ```ts
  const probes = defineCollection({
    // Load all markdown files in the space-probes directory, except for those that start with "voyager-"
    loader: glob({ pattern: ['*.md', '!voyager-*'], base: 'src/data/space-probes' }),
    schema: z.object({
      name: z.string(),
      type: z.enum(['Space Probe', 'Mars Rover', 'Comet Lander']),
      launch_date: z.date(),
      status: z.enum(['Active', 'Inactive', 'Decommissioned']),
      destination: z.string(),
      operator: z.string(),
      notable_discoveries: z.array(z.string()),
    }),
  });
  ```

- [[ref]]([ref]) [`ddc3a08`]([ref]) Thanks a contributor! - Properly handle including trailing slash on the image endpoint route based on the trailingSlash config

- [[ref]]([ref]) [`15fa9ba`]([ref]) Thanks a contributor! - Fixes a bug where configured redirects were incorrectly constructed when reading the file system.

  This caused an issue where configuring a redirect in `astro.config.mjs` like `{ /old: /new }`, failed to trigger the correct redirect in the dev server.

- [[ref]]([ref]) [`b5d827b`]([ref]) Thanks a contributor! - Exports types for all `LoaderContext` properties from `astro/loaders` to make it easier to use them in custom loaders.
  The `ScopedDataStore` interface (which was previously internal) is renamed to `DataStore`, to reflect the fact that it's the only public API for the data store.

- [[ref]]([ref]) [`25192a0`]([ref]) Thanks a contributor! - Fixes a bug where the params weren't correctly computed when rendering URLs with non-English characters

- [[ref]]([ref]) [`5b4e3ab`]([ref]) Thanks a contributor! - Updates the `env` configuration reference docs to include a full API reference for `envField`.

- [[ref]]([ref]) [`b731b3d`]([ref]) Thanks a contributor! - Fixes a bug where a catchall route would match an image endpoint request

- [[ref]]([ref]) [`acf264d`]([ref]) Thanks a contributor! - Replaces `ora` with `yocto-spinner`

- [[ref]]([ref]) [`bdb75a8`]([ref]) Thanks a contributor! - Adds an error when `Astro.rewrite()` is used to rewrite an on-demand route with a static route when using the `"server"` output.

  This is a forbidden rewrite because Astro can't retrieve the emitted static route at runtime. This route is served by the hosting platform, and not Astro itself.

- [[ref]]([ref]) [`d023682`]([ref]) Thanks a contributor! - Fix SVG Component sprite references

- [[ref]]([ref]) [`dc3d842`]([ref]) Thanks a contributor! - Call server island early so it can set headers

- [[ref]]([ref]) [`837ee3a`]([ref]) Thanks a contributor! - Fixes actions with large amount of validation errors

- [[ref]]([ref]) [`fa4671c`]([ref]) Thanks a contributor! - Updates error messages that assume content collections are located in `src/content/` with more generic language

- [[ref]]([ref]) [`10a756a`]([ref]) Thanks a contributor! - Resolves image paths in content layer with initial slash as project-relative

  When using the `image()` schema helper, previously paths with an initial slash were treated as public URLs. This was to match the behavior of markdown images. However this is a change from before, where paths with an initial slash were treated as project-relative. This change restores the previous behavior, so that paths with an initial slash are treated as project-relative.

- [[ref]]([ref]) [`f10a3b7`]([ref]) Thanks a contributor! - Fixes use of Vitest with Astro 5

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

- [[ref]]([ref]) [`15f000c`]([ref]) Thanks a contributor! - Fixed an issue where modifying the `Request.headers` prototype during prerendering caused a build error. Removed conflicting value and writable properties from the `headers` descriptor to prevent `Invalid property descriptor` errors.

- [[ref]]([ref]) [`9693ad4`]([ref]) Thanks a contributor! - Fixes an issue where the check origin middleware was incorrectly injected when the build output was `"static"`

- [[ref]]([ref]) [`15fa9ba`]([ref]) Thanks a contributor! - Fixes a bug where the dev server was not providing a consistent user experience for configured redirects.

  With the fix, when you configure a redirect in `astro.config.mjs` like this `{ /old: "/new" }`, the dev server return an HTML response that matches the one emitted by a static build.

- Updated dependencies [[`3ab3b4e`]([ref]), [`5608338`]([ref]), [`827093e`]([ref]), [`560ef15`]([ref]), [`83a2a64`]([ref]), [`3ab3b4e`]([ref]), [`a19530e`]([ref]), [`1dc8f5e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0
  - @astrojs/telemetry@3.2.0
  - @astrojs/internal-helpers@0.4.2

## 5.0.0-beta.12

### Major Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Bumps Vite to ^6.0.1 and handles its breaking changes

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- Updated dependencies [[`827093e`]([ref])]:
  - @astrojs/telemetry@3.2.0-beta.0
  - @astrojs/markdown-remark@6.0.0-beta.3

## 5.0.0-beta.11

### Minor Changes

- [[ref]]([ref]) [`14feaf3`]([ref]) Thanks a contributor! - Changes the generated URL query param from `_astroAction` to `_action` when submitting a form using Actions. This avoids leaking the framework name into the URL bar, which may be considered a security issue.

### Patch Changes

- [[ref]]([ref]) [`33b0e30`]([ref]) Thanks a contributor! - Fixes a bug where content config was ignored if it was outside of content dir and has a parent dir with an underscore

- [[ref]]([ref]) [`cb9322c`]([ref]) Thanks a contributor! - Handle multiple root nodes on SVG files

- [[ref]]([ref]) [`d023682`]([ref]) Thanks a contributor! - Fix SVG Component sprite references

- [[ref]]([ref]) [`b140a3f`]([ref]) Thanks a contributor! - Fixes a regression where Astro was trying to access `Request.headers`

## 5.0.0-beta.10

### Patch Changes

- [[ref]]([ref]) [`dc3d842`]([ref]) Thanks a contributor! - Call server island early so it can set headers

## 5.0.0-beta.9

### Minor Changes

- [[ref]]([ref]) [`c48916c`]([ref]) Thanks a contributor! - Adds experimental support for built-in SVG components.

  This feature allows you to import SVG files directly into your Astro project as components. By default, Astro will inline the SVG content into your HTML output.

  To enable this feature, set `experimental.svg` to `true` in your Astro config:

  ```js
  {
    experimental: {
      svg: true,
    },
  }
  ```

  To use this feature, import an SVG file in your Astro project, passing any common SVG attributes to the imported component. Astro also provides a `size` attribute to set equal `height` and `width` properties:

  ```astro
  ---
  import Logo from './path/to/svg/file.svg';
  ---

  <Logo size={24} />
  ```

  For a complete overview, and to give feedback on this experimental API, see the [Feature RFC]([ref]).

- [[ref]]([ref]) [`8309c61`]([ref]) Thanks a contributor! - Adds a new `astro:routes:resolved` hook to the Integration API. Also update the `astro:build:done` hook by deprecating `routes` and adding a new `assets` map.

  When building an integration, you can now get access to routes inside the `astro:routes:resolved` hook:

  ```js
  const integration = () => {
    return {
      name: 'my-integration',
      hooks: {
        'astro:routes:resolved': ({ routes }) => {
          console.log(routes);
        },
      },
    };
  };
  ```

  This hook runs before `astro:config:done`, and whenever a route changes in development.

  The `routes` array from `astro:build:done` is now deprecated, and exposed properties are now available on `astro:routes:resolved`, except for `distURL`. For this, you can use the newly exposed `assets` map:

  ```diff
  const integration = () => {
  +    let routes
      return {
          name: 'my-integration',
          hooks: {
  +            'astro:routes:resolved': (params) => {
  +                routes = params.routes
  +            },
              'astro:build:done': ({
  -                routes
  +                assets
              }) => {
  +                for (const route of routes) {
  +                    const distURL = assets.get(route.pattern)
  +                    if (distURL) {
  +                        Object.assign(route, { distURL })
  +                    }
  +                }
                  console.log(routes)
              }
          }
      }
  }
  ```

- [[ref]]([ref]) [`af867f3`]([ref]) Thanks a contributor! - Adds experimental support for automatic responsive images

  This feature is experimental and may change in future versions. To enable it, set `experimental.responsiveImages` to `true` in your `astro.config.mjs` file.

  ```js title=astro.config.mjs
  {
     experimental: {
        responsiveImages: true,
     },
  }
  ```

  When this flag is enabled, you can pass a `layout` prop to any `<Image />` or `<Picture />` component to create a responsive image. When a layout is set, images have automatically generated `srcset` and `sizes` attributes based on the image's dimensions and the layout type. Images with `responsive` and `full-width` layouts will have styles applied to ensure they resize according to their container.

  ```astro
  ---
  import { Image, Picture } from 'astro:assets';
  import myImage from '../assets/my_image.png';
  ---

  <Image
    src={myImage}
    alt="A description of my image."
    layout="responsive"
    width={800}
    height={600}
  />
  <Picture
    src={myImage}
    alt="A description of my image."
    layout="full-width"
    formats={['avif', 'webp', 'jpeg']}
  />
  ```

  This `<Image />` component will generate the following HTML output:

  ```html title=Output
  <img
    src="/_astro/my_image.hash3.webp"
    srcset="
      /_astro/my_image.hash1.webp  640w,
      /_astro/my_image.hash2.webp  750w,
      /_astro/my_image.hash3.webp  800w,
      /_astro/my_image.hash4.webp  828w,
      /_astro/my_image.hash5.webp 1080w,
      /_astro/my_image.hash6.webp 1280w,
      /_astro/my_image.hash7.webp 1600w
    "
    alt="A description of my image"
    sizes="(min-width: 800px) 800px, 100vw"
    loading="lazy"
    decoding="async"
    fetchpriority="auto"
    width="800"
    height="600"
    style="--w: 800; --h: 600; --fit: cover; --pos: center;"
    data-astro-image="responsive"
  />
  ```

  #### Responsive image properties

  These are additional properties available to the `<Image />` and `<Picture />` components when responsive images are enabled:
  - `layout`: The layout type for the image. Can be `responsive`, `fixed`, `full-width` or `none`. Defaults to value of `image.experimentalLayout`.
  - `fit`: Defines how the image should be cropped if the aspect ratio is changed. Values match those of CSS `object-fit`. Defaults to `cover`, or the value of `image.experimentalObjectFit` if set.
  - `position`: Defines the position of the image crop if the aspect ratio is changed. Values match those of CSS `object-position`. Defaults to `center`, or the value of `image.experimentalObjectPosition` if set.
  - `priority`: If set, eagerly loads the image. Otherwise, images will be lazy-loaded. Use this for your largest above-the-fold image. Defaults to `false`.

  #### Default responsive image settings

  You can enable responsive images for all `<Image />` and `<Picture />` components by setting `image.experimentalLayout` with a default value. This can be overridden by the `layout` prop on each component.

  **Example:**

  ```js title=astro.config.mjs
  {
      image: {
        // Used for all `<Image />` and `<Picture />` components unless overridden
        experimentalLayout: 'responsive',
      },
      experimental: {
        responsiveImages: true,
      },
  }
  ```

  ```astro
  ---
  import { Image } from 'astro:assets';
  import myImage from '../assets/my_image.png';
  ---

  <Image src={myImage} alt="This will use responsive layout" width={800} height={600} />

  <Image src={myImage} alt="This will use full-width layout" layout="full-width" />

  <Image src={myImage} alt="This will disable responsive images" layout="none" />
  ```

  For a complete overview, and to give feedback on this experimental API, see the [Responsive Images RFC](https://github.com/withastro/roadmap/blob/responsive-images/proposals/0053-responsive-images.md).

- [[ref]]([ref]) [`3f02d5f`]([ref]) Thanks a contributor! - Changes the default content config location from `src/content/config.*` to `src/content.config.*`.

  The previous location is still supported, and is required if the `legacy.collections` flag is enabled.

### Patch Changes

- [[ref]]([ref]) [`4364bff`]([ref]) Thanks a contributor! - Fixes an issue where an incorrect usage of Astro actions was lost when porting the fix from v4 to v5

- [[ref]]([ref]) [`c8f877c`]([ref]) Thanks a contributor! - Fixes a bug where legacy content types were generated for content layer collections if they were in the content directory

## 5.0.0-beta.8

### Minor Changes

- [[ref]]([ref]) [`d10f918`]([ref]) Thanks a contributor! - Changes the default behavior for Astro Action form requests to a standard POST submission.

  In Astro 4.x, actions called from an HTML form would trigger a redirect with the result forwarded using cookies. This caused issues for large form errors and return values that exceeded the 4 KB limit of cookie-based storage.

  Astro 5.0 now renders the result of an action as a POST result without any forwarding. This will introduce a "confirm form resubmission?" dialog when a user attempts to refresh the page, though it no longer imposes a 4 KB limit on action return value.

  ## Customize form submission behavior

  If you prefer to address the "confirm form resubmission?" dialog on refresh, or to preserve action results across sessions, you can now [customize action result handling from middleware](https://5-0-0-beta.docs.astro.build/en/guides/actions/#advanced-persist-action-results-with-a-session).

  We recommend using a session storage provider [as described in our Netlify Blob example](https://5-0-0-beta.docs.astro.build/en/guides/actions/#advanced-persist-action-results-with-a-session). However, if you prefer the cookie forwarding behavior from 4.X and accept the 4 KB size limit, you can implement the pattern as shown in this sample snippet:

  ```ts
  // src/middleware.ts
  import { defineMiddleware } from 'astro:middleware';
  import { getActionContext } from 'astro:actions';

  export const onRequest = defineMiddleware(async (context, next) => {
    // Skip requests for prerendered pages
    if (context.isPrerendered) return next();

    const { action, setActionResult, serializeActionResult } = getActionContext(context);

    // If an action result was forwarded as a cookie, set the result
    // to be accessible from `Astro.getActionResult()`
    const payload = context.cookies.get('ACTION_PAYLOAD');
    if (payload) {
      const { actionName, actionResult } = payload.json();
      setActionResult(actionName, actionResult);
      context.cookies.delete('ACTION_PAYLOAD');
      return next();
    }

    // If an action was called from an HTML form action,
    // call the action handler and redirect with the result as a cookie.
    if (action?.calledFrom === 'form') {
      const actionResult = await action.handler();

      context.cookies.set('ACTION_PAYLOAD', {
        actionName: action.name,
        actionResult: serializeActionResult(actionResult),
      });

      if (actionResult.error) {
        // Redirect back to the previous page on error
        const referer = context.request.headers.get('Referer');
        if (!referer) {
          throw new Error('Internal: Referer unexpectedly missing from Action POST request.');
        }
        return context.redirect(referer);
      }
      // Redirect to the destination page on success
      return context.redirect(context.originPathname);
    }

    return next();
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`bdb75a8`]([ref]) Thanks a contributor! - Adds an error when `Astro.rewrite()` is used to rewrite an on-demand route with a static route when using the `"server"` output.

  This is a forbidden rewrite because Astro can't retrieve the emitted static route at runtime. This route is served by the hosting platform, and not Astro itself.

## 5.0.0-beta.7

### Minor Changes

- [[ref]]([ref]) [`c280655`]([ref]) Thanks a contributor! - Updates to Vite 6.0.0-beta.6

- [[ref]]([ref]) [`94f4fe8`]([ref]) Thanks a contributor! - Adds a new components exported from `astro/components`: Welcome, to be used by the new Basics template

## 5.0.0-beta.6

### Major Changes

- [[ref]]([ref]) [`4e9a3ac`]([ref]) Thanks a contributor! - The command `astro add vercel` now updates the configuration file differently, and adds `@astrojs/vercel` as module to import.

  This is a breaking change because it requires the version `8.*` of `@astrojs/vercel`.

- [[ref]]([ref]) [`90ae100`]([ref]) Thanks a contributor! - Updates the automatic `charset=utf-8` behavior for Markdown pages, where instead of responding with `charset=utf-8` in the `Content-Type` header, Astro will now automatically add the `<meta charset="utf-8">` tag instead.

  This behaviour only applies to Markdown pages (`.md` or similar Markdown files located within `src/pages/`) that do not use Astro's special `layout` frontmatter property. It matches the rendering behaviour of other non-content pages, and retains the minimal boilerplate needed to write with non-ASCII characters when adding individual Markdown pages to your site.

  If your Markdown pages use the `layout` frontmatter property, then HTML encoding will be handled by the designated layout component instead, and the `<meta charset="utf-8">` tag will not be added to your page by default.

  If you require `charset=utf-8` to render your page correctly, make sure that your layout components contain the `<meta charset="utf-8">` tag. You may need to add this if you have not already done so.

### Minor Changes

- [[ref]]([ref]) [`eb41d13`]([ref]) Thanks a contributor! - Improves `defineConfig` type safety. TypeScript will now error if a group of related configuration options do not have consistent types. For example, you will now see an error if your language set for `i18n.defaultLocale` is not one of the supported locales specified in `i18n.locales`.

- [[ref]]([ref]) [`93351bc`]([ref]) Thanks a contributor! - Adds support for passing values other than `"production"` or `"development"` to the `--mode` flag (e.g. `"staging"`, `"testing"`, or any custom value) to change the value of `import.meta.env.MODE` or the loaded `.env` file. This allows you take advantage of Vite's [mode](https://vite.dev/guide/env-and-mode#modes) feature.

  Also adds a new `--devOutput` flag for `astro build` that will output a development-based build.

  Note that changing the `mode` does not change the kind of code transform handled by Vite and Astro:
  - In `astro dev`, Astro will transform code with debug information.
  - In `astro build`, Astro will transform code with the most optimized output and removes debug information.
  - In `astro build --devOutput` (new flag), Astro will transform code with debug information like in `astro dev`.

  This enables various use cases like:

  ```bash
  # Run the dev server connected to a "staging" API
  astro dev --mode staging

  # Build a site that connects to a "staging" API
  astro build --mode staging

  # Build a site that connects to a "production" API with additional debug information
  astro build --devOutput

  # Build a site that connects to a "testing" API
  astro build --mode testing
  ```

  The different modes can be used to load different `.env` files, e.g. `.env.staging` or `.env.production`, which can be customized for each environment, for example with different `API_URL` environment variable values.

### Patch Changes

- [[ref]]([ref]) [`7196c24`]([ref]) Thanks a contributor! - Fixes an issue where the origin check middleware run for prerendered pages

- [[ref]]([ref]) [`c1786d6`]([ref]) Thanks a contributor! - Fixes and issue where `Astro.currentLocale` always returned the default locale when consumed inside a server island.

- [[ref]]([ref]) [`25192a0`]([ref]) Thanks a contributor! - Fixes a bug where the params weren't correctly computed when rendering URLs with non-English characters

## 5.0.0-beta.5

### Minor Changes

- [[ref]]([ref]) [`51d13e2`]([ref]) Thanks a contributor! - The following renderer fields and integration fields now accept `URL` as a type:

  **Renderers**:
  - `AstroRenderer.clientEntrypoint`
  - `AstroRenderer.serverEntrypoint`

  **Integrations**:
  - `InjectedRoute.entrypoint`
  - `AstroIntegrationMiddleware.entrypoint`
  - `DevToolbarAppEntry.entrypoint`

### Patch Changes

- [[ref]]([ref]) [`1cd3085`]([ref]) Thanks a contributor! - Allows "slug" as a field in content layer data

- [[ref]]([ref]) [`15fa9ba`]([ref]) Thanks a contributor! - Fixes a bug where configured redirects were incorrectly constructed when reading the file system.

  This caused an issue where configuring a redirect in `astro.config.mjs` like `{ /old: /new }`, failed to trigger the correct redirect in the dev server.

- [[ref]]([ref]) [`15fa9ba`]([ref]) Thanks a contributor! - Fixes a bug where the dev server was not providing a consistent user experience for configured redirects.

  With the fix, when you configure a redirect in `astro.config.mjs` like this `{ /old: "/new" }`, the dev server return an HTML response that matches the one emitted by a static build.

## 5.0.0-beta.4

### Major Changes

- [[ref]]([ref]) [`423dfc1`]([ref]) Thanks a contributor! - Bumps `vite` dependency to v6.0.0-beta.2. The version is pinned and will be updated as new Vite versions publish to prevent unhandled breaking changes. For the full list of Vite-specific changes, see [its changelog](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md).

- [[ref]]([ref]) [`abf9a89`]([ref]) Thanks a contributor! - Refactors legacy `content` and `data` collections to use the Content Layer API `glob()` loader for better performance and to support backwards compatibility. Also introduces the `legacy.collections` flag for projects that are unable to update to the new behavior immediately.

  :warning: **BREAKING CHANGE FOR LEGACY CONTENT COLLECTIONS** :warning:

  By default, collections that use the old types (`content` or `data`) and do not define a `loader` are now implemented under the hood using the Content Layer API's built-in `glob()` loader, with extra backward-compatibility handling.

  In order to achieve backwards compatibility with existing `content` collections, the following have been implemented:
  - a `glob` loader collection is defined, with patterns that match the previous handling (matches `src/content/<collection name>/**/*.md` and other content extensions depending on installed integrations, with underscore-prefixed files and folders ignored)
  - When used in the runtime, the entries have an ID based on the filename in the same format as legacy collections
  - A `slug` field is added with the same format as before
  - A `render()` method is added to the entry, so they can be called using `entry.render()`
  - `getEntryBySlug` is supported

  In order to achieve backwards compatibility with existing `data` collections, the following have been implemented:
  - a `glob` loader collection is defined, with patterns that match the previous handling (matches `src/content/<collection name>/**/*{.json,.yaml}` and other data extensions, with underscore-prefixed files and folders ignored)
  - Entries have an ID that is not slugified
  - `getDataEntryById` is supported

  While this backwards compatibility implementation is able to emulate most of the features of legacy collections, **there are some differences and limitations that may cause breaking changes to existing collections**:
  - In previous versions of Astro, collections would be generated for all folders in `src/content/`, even if they were not defined in `src/content/config.ts`. This behavior is now deprecated, and collections should always be defined in `src/content/config.ts`. For existing collections, these can just be empty declarations (e.g. `const blog = defineCollection({})`) and Astro will implicitly define your legacy collection for you in a way that is compatible with the new loading behavior.
  - The special `layout` field is not supported in Markdown collection entries. This property is intended only for standalone page files located in `src/pages/` and not likely to be in your collection entries. However, if you were using this property, you must now create dynamic routes that include your page styling.
  - Sort order of generated collections is non-deterministic and platform-dependent. This means that if you are calling `getCollection()`, the order in which entries are returned may be different than before. If you need a specific order, you should sort the collection entries yourself.
  - `image().refine()` is not supported. If you need to validate the properties of an image you will need to do this at runtime in your page or component.
  - the `key` argument of `getEntry(collection, key)` is typed as `string`, rather than having types for every entry.

  A new legacy configuration flag `legacy.collections` is added for users that want to keep their current legacy (content and data) collections behavior (available in Astro v2 - v4), or who are not yet ready to update their projects:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    legacy: {
      collections: true,
    },
  });
  ```

  When set, no changes to your existing collections are necessary, and the restrictions on storing both new and old collections continue to exist: legacy collections (only) must continue to remain in `src/content/`, while new collections using a loader from the Content Layer API are forbidden in that folder.

- [[ref]]([ref]) [`7febf1f`]([ref]) Thanks a contributor! - `params` passed in `getStaticPaths` are no longer automatically decoded.

  ### [changed]: `params` aren't decoded anymore.

  In Astro v4.x, `params` in were automatically decoded using `decodeURIComponent`.

  Astro v5.0 doesn't automatically decode `params` in `getStaticPaths` anymore, so you'll need to manually decode them yourself if needed

  #### What should I do?

  If you were relying on the automatic decode, you'll need to manually decode it using `decodeURI`.

  Note that the use of [`decodeURIComponent`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent)) is discouraged for `getStaticPaths` because it decodes more characters than it should, for example `/`, `?`, `#` and more.

  ```diff
  ---
  export function getStaticPaths() {
    return [
  +    { params: { id: decodeURI("%5Bpage%5D") } },
  -    { params: { id: "%5Bpage%5D" } },
    ]
  }

  const { id } = Astro.params;
  ---
  ```

### Patch Changes

- [[ref]]([ref]) [`55e9cd8`]([ref]) Thanks a contributor! - Prevents Vite emitting an error when restarting itself

## 5.0.0-beta.3

### Minor Changes

- [[ref]]([ref]) [`21b5e80`]([ref]) Thanks a contributor! - Adds a new optional `parser` property to the built-in `file()` loader for content collections to support additional file types such as `toml` and `csv`.

  The `file()` loader now accepts a second argument that defines a `parser` function. This allows you to specify a custom parser (e.g. `toml.parse` or `csv-parse`) to create a collection from a file's contents. The `file()` loader will automatically detect and parse JSON and YAML files (based on their file extension) with no need for a `parser`.

  This works with any type of custom file formats including `csv` and `toml`. The following example defines a content collection `dogs` using a `.toml` file.

  ```toml
  [[dogs]]
  id = "..."
  age = "..."

  [[dogs]]
  id = "..."
  age = "..."
  ```

  After importing TOML's parser, you can load the `dogs` collection into your project by passing both a file path and `parser` to the `file()` loader.

  ```typescript
  import { defineCollection } from "astro:content"
  import { file } from "astro/loaders"
  import { parse as parseToml } from "toml"

  const dogs = defineCollection({
    loader: file("src/data/dogs.toml", { parser: (text) => parseToml(text).dogs }),
    schema: /* ... */
  })

  // it also works with CSVs!
  import { parse as parseCsv } from "csv-parse/sync";

  const cats = defineCollection({
    loader: file("src/data/cats.csv", { parser: (text) => parseCsv(text, { columns: true, skipEmptyLines: true })})
  });
  ```

  The `parser` argument also allows you to load a single collection from a nested JSON document. For example, this JSON file contains multiple collections:

  ```json
  { "dogs": [{}], "cats": [{}] }
  ```

  You can separate these collections by passing a custom `parser` to the `file()` loader like so:

  ```typescript
  const dogs = defineCollection({
    loader: file('src/data/pets.json', { parser: (text) => JSON.parse(text).dogs }),
  });
  const cats = defineCollection({
    loader: file('src/data/pets.json', { parser: (text) => JSON.parse(text).cats }),
  });
  ```

  And it continues to work with maps of `id` to `data`

  ```yaml
  bubbles:
    breed: 'Goldfish'
    age: 2
  finn:
    breed: 'Betta'
    age: 1
  ```

  ```typescript
  const fish = defineCollection({
    loader: file('src/data/fish.yaml'),
    schema: z.object({ breed: z.string(), age: z.number() }),
  });
  ```

- [[ref]]([ref]) [`61d248e`]([ref]) Thanks a contributor! - `astro add` no longer automatically sets `output: 'server'`. Since the default value of output now allows for server-rendered pages, it no longer makes sense to default to full server builds when you add an adapter

- [[ref]]([ref]) [`0a1036e`]([ref]) Thanks a contributor! - Adds a new `createCodegenDir()` function to the `astro:config:setup` hook in the Integrations API

  In 4.14, we introduced the `injectTypes` utility on the `astro:config:done` hook. It can create `.d.ts` files and make their types available to user's projects automatically. Under the hood, it creates a file in `<root>/.astro/integrations/<normalized_integration_name>`.

  While the `.astro` directory has always been the preferred place to write code generated files, it has also been prone to mistakes. For example, you can write a `.astro/types.d.ts` file, breaking Astro types. Or you can create a file that overrides a file created by another integration.

  In this release, `<root>/.astro/integrations/<normalized_integration_name>` can now be retrieved in the `astro:config:setup` hook by calling `createCodegenDir()`. It allows you to have a dedicated folder, avoiding conflicts with another integration or Astro itself. This directory is created by calling this function so it's safe to write files to it directly:

  ```js
  import { writeFileSync } from 'node:fs';

  const integration = {
    name: 'my-integration',
    hooks: {
      'astro:config:setup': ({ createCodegenDir }) => {
        const codegenDir = createCodegenDir();
        writeFileSync(new URL('cache.json', codegenDir), '{}', 'utf-8');
      },
    },
  };
  ```

- [[ref]]([ref]) [`8679954`]([ref]) Thanks a contributor! - Removes the experimental `contentCollectionsCache` introduced in `3.5.0`.

  Astro Content Layer API independently solves some of the caching and performance issues with legacy content collections that this strategy attempted to address. This feature has been replaced with continued work on improvements to the content layer. If you were using this experimental feature, you must now remove the flag from your Astro config as it no longer exists:

  ```diff
  export default defineConfig({
      experimental: {
  -        contentCollectionsCache: true
      }
  })
  ```

  The `cacheManifest` boolean argument is no longer passed to the `astro:build:done` integration hook:

  ```diff
  const integration = {
      name: "my-integration",
      hooks: {
          "astro:build:done": ({
  -            cacheManifest,
              logger
          }) => {}
      }
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`acf264d`]([ref]) Thanks a contributor! - Replaces `ora` with `yocto-spinner`

- [[ref]]([ref]) [`a19530e`]([ref]) Thanks a contributor! - Parses frontmatter ourselves

- [[ref]]([ref]) [`9693ad4`]([ref]) Thanks a contributor! - Fixes an issue where the check origin middleware was incorrectly injected when the build output was `"static"`

- Updated dependencies [[`a19530e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-beta.2

## 5.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`325a57c`]([ref]) Thanks a contributor! - Correctly parse values returned from inline loader

- [[ref]]([ref]) [`ddc3a08`]([ref]) Thanks a contributor! - Properly handle including trailing slash on the image endpoint route based on the trailingSlash config

- [[ref]]([ref]) [`837ee3a`]([ref]) Thanks a contributor! - Fixes actions with large amount of validation errors

- [[ref]]([ref]) [`10a756a`]([ref]) Thanks a contributor! - Resolves image paths in content layer with initial slash as project-relative

  When using the `image()` schema helper, previously paths with an initial slash were treated as public URLs. This was to match the behavior of markdown images. However this is a change from before, where paths with an initial slash were treated as project-relative. This change restores the previous behavior, so that paths with an initial slash are treated as project-relative.

## 5.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`5608338`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

### Patch Changes

- Updated dependencies [[`5608338`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-beta.1

## 5.0.0-alpha.9

### Patch Changes

- [[ref]]([ref]) [`cfdaab2`]([ref]) Thanks a contributor! - Fixes a type and an example in documenting the `security.checkOrigin` property of Astro config.

- [[ref]]([ref]) [`f10a3b7`]([ref]) Thanks a contributor! - Fixes use of Vitest with Astro 5

## 5.0.0-alpha.8

### Major Changes

- [[ref]]([ref]) [`d84e444`]([ref]) Thanks a contributor! - Adds a default exclude and include value to the tsconfig presets. `{projectDir}/dist` is now excluded by default, and `{projectDir}/.astro/types.d.ts` and `{projectDir}/**/*` are included by default.

  Both of these options can be overridden by setting your own values to the corresponding settings in your `tsconfig.json` file.

- [[ref]]([ref]) [`bf90a53`]([ref]) Thanks a contributor! - The `locals` object can no longer be overridden

  Middleware, API endpoints, and pages can no longer override the `locals` object in its entirety. You can still append values onto the object, but you cannot replace the entire object and delete its existing values.

  If you were previously overwriting like so:

  ```js
  ctx.locals = {
    one: 1,
    two: 2,
  };
  ```

  This can be changed to an assignment on the existing object instead:

  ```js
  Object.assign(ctx.locals, {
    one: 1,
    two: 2,
  });
  ```

### Minor Changes

- [[ref]]([ref]) [`a604a0c`]([ref]) Thanks a contributor! - ViewTransitions component renamed to ClientRouter

  The `<ViewTransitions />` component has been renamed to `<ClientRouter />`. There are no other changes than the name. The old name will continue to work in Astro 5.x, but will be removed in 6.0.

  This change was done to clarify the role of the component within Astro's View Transitions support. Astro supports View Transitions APIs in a few different ways, and renaming the component makes it more clear that the features you get from the ClientRouter component are slightly different from what you get using the native CSS-based MPA router.

  We still intend to maintain the ClientRouter as before, and it's still important for use-cases that the native support doesn't cover, such as persisting state between pages.

### Patch Changes

- [[ref]]([ref]) [`bf90a53`]([ref]) Thanks a contributor! - `render()` signature now takes `renderOptions` as 2nd argument

  The signature for `app.render()` has changed, and the second argument is now an options object called `renderOptions` with more options for customizing rendering.

  The `renderOptions` are:
  - `addCookieHeader`: Determines whether Astro will set the `Set-Cookie` header; otherwise, the adapter is expected to do so itself.
  - `clientAddress`: The client IP address used to set `Astro.clientAddress`.
  - `locals`: An object of locals that's set to `Astro.locals`.
  - `routeData`: An object specifying the route to use.

- [[ref]]([ref]) [`d7a396c`]([ref]) Thanks a contributor! - Update error link to on-demand rendering guide

## 5.0.0-alpha.7

### Major Changes

- [[ref]]([ref]) [`ee38b3a`]([ref]) Thanks a contributor! - ### [changed]: `entryPoint` type inside the hook `astro:build:ssr`
  In Astro v4.x, the `entryPoint` type was `RouteData`.

  Astro v5.0 the `entryPoint` type is `IntegrationRouteData`, which contains a subset of the `RouteData` type. The fields `isIndex` and `fallbackRoutes` were removed.

  #### What should I do?

  Update your adapter to change the type of `entryPoint` from `RouteData` to `IntegrationRouteData`.

  ```diff
  -import type {RouteData} from 'astro';
  +import type {IntegrationRouteData} from "astro"

  -function useRoute(route: RouteData) {
  +function useRoute(route: IntegrationRouteData) {

  }
  ```

- [[ref]]([ref]) [`518433e`]([ref]) Thanks a contributor! - The `image.endpoint` config now allow customizing the route of the image endpoint in addition to the entrypoint. This can be useful in niche situations where the default route `/_image` conflicts with an existing route or your local server setup.

  ```js
  import { defineConfig } from 'astro/config';

  defineConfig({
    image: {
      endpoint: {
        route: '/image',
        entrypoint: './src/image_endpoint.ts',
      },
    },
  });
  ```

- [[ref]]([ref]) [`f7f2338`]([ref]) Thanks a contributor! - Removes the `assets` property on `supportedAstroFeatures` for adapters, as it did not reflect reality properly in many cases.

  Now, relating to assets, only a single `sharpImageService` property is available, determining if the adapter is compatible with the built-in sharp image service.

- [[ref]]([ref]) [`ee38b3a`]([ref]) Thanks a contributor! - ### [changed]: `routes` type inside the hook `astro:build:done`
  In Astro v4.x, the `routes` type was `RouteData`.

  Astro v5.0 the `routes` type is `IntegrationRouteData`, which contains a subset of the `RouteData` type. The fields `isIndex` and `fallbackRoutes` were removed.

  #### What should I do?

  Update your adapter to change the type of `routes` from `RouteData` to `IntegrationRouteData`.

  ```diff
  -import type {RouteData} from 'astro';
  +import type {IntegrationRouteData} from "astro"

  -function useRoute(route: RouteData) {
  +function useRoute(route: IntegrationRouteData) {

  }
  ```

- [[ref]]([ref]) [`ee38b3a`]([ref]) Thanks a contributor! - ### [changed]: `RouteData.distURL` is now an array
  In Astro v4.x, `RouteData.distURL` was `undefined` or a `URL`

  Astro v5.0, `RouteData.distURL` is `undefined` or an array of `URL`. This was a bug, because a route can generate multiple files on disk, especially when using dynamic routes such as `[slug]` or `[...slug]`.

  #### What should I do?

  Update your code to handle `RouteData.distURL` as an array.

  ```diff
  if (route.distURL) {
  -  if (route.distURL.endsWith('index.html')) {
  -    // do something
  -  }
  +  for (const url of route.distURL) {
  +    if (url.endsWith('index.html')) {
  +      // do something
  +    }
  +  }
  }
  ```

### Minor Changes

- [[ref]]([ref]) [`f7f2338`]([ref]) Thanks a contributor! - The value of the different properties on `supportedAstroFeatures` for adapters can now be objects, with a `support` and `message` properties. The content of the `message` property will be shown in the Astro CLI when the adapter is not compatible with the feature, allowing one to give a better informational message to the user.

  This is notably useful with the new `limited` value, to explain to the user why support is limited.

- [[ref]]([ref]) [`d813262`]([ref]) Thanks a contributor! - [Server Islands](https://astro.build/blog/future-of-astro-server-islands/) introduced behind an experimental flag in [v4.12.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#4120) is no longer experimental and is available for general use.

  Server islands are Astro's solution for highly cacheable pages of mixed static and dynamic content. They allow you to specify components that should run on the server, allowing the rest of the page to be more aggressively cached, or even generated statically.

  Turn any `.astro` component into a server island by adding the `server:defer` directive and optionally, fallback placeholder content. It will be rendered dynamically at runtime outside the context of the rest of the page, allowing you to add longer cache headers for the pages, or even prerender them.

  ```astro
  ---
  import Avatar from '../components/Avatar.astro';
  import GenericUser from '../components/GenericUser.astro';
  ---

  <header>
    <h1>Page Title</h1>
    <div class="header-right">
      <Avatar server:defer>
        <GenericUser slot="fallback" />
      </Avatar>
    </div>
  </header>
  ```

  If you were previously using this feature, please remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental {
  -    serverIslands: true,
    },
  });
  ```

  If you have been waiting for stabilization before using server islands, you can now do so.

  Please see the [server island documentation](https://docs.astro.build/en/guides/server-islands/) for more about this feature.

- [[ref]]([ref]) [`f7f2338`]([ref]) Thanks a contributor! - Adds a new `limited` value for the different properties of `supportedAstroFeatures` for adapters, which indicates that the adapter is compatible with the feature, but with some limitations. This is useful for adapters that support a feature, but not in all cases or with all options.

- [[ref]]([ref]) [`74722cb`]([ref]) Thanks a contributor! - Updates `astro/config` import to reference `astro/client` types

  When importing `astro/config`, types from `astro/client` will be made automatically available to your project. If your project `tsconfig.json` changes how references behave, you'll still have access to these types after running `astro sync`.

### Patch Changes

- [[ref]]([ref]) [`60211de`]([ref]) Thanks a contributor! - Exports the `RenderResult` type

## 5.0.0-alpha.6

### Major Changes

- [[ref]]([ref]) [`b6a5f39`]([ref]) Thanks a contributor! - Merges the `output: 'hybrid'` and `output: 'static'` configurations into one single configuration (now called `'static'`) that works the same way as the previous `hybrid` option.

  It is no longer necessary to specify `output: 'hybrid'` in your Astro config to use server-rendered pages. The new `output: 'static'` has this capability included. Astro will now automatically provide the ability to opt out of prerendering in your static site with no change to your `output` configuration required. Any page route or endpoint can include `export const prerender = false` to be server-rendered, while the rest of your site is statically-generated.

  If your project used hybrid rendering, you must now remove the `output: 'hybrid'` option from your Astro config as it no longer exists. However, no other changes to your project are required, and you should have no breaking changes. The previous `'hybrid'` behavior is now the default, under a new name `'static'`.

  If you were using the `output: 'static'` (default) option, you can continue to use it as before. By default, all of your pages will continue to be prerendered and you will have a completely static site. You should have no breaking changes to your project.

  ```diff
  import { defineConfig } from "astro/config";

  export default defineConfig({
  -  output: 'hybrid',
  });
  ```

  An adapter is still required to deploy an Astro project with any server-rendered pages. Failure to include an adapter will result in a warning in development and an error at build time.

### Minor Changes

- [[ref]]([ref]) [`b6a5f39`]([ref]) Thanks a contributor! - Adapters can now specify the build output type they're intended for using the `adapterFeatures.buildOutput` property. This property can be used to always generate a server output, even if the project doesn't have any server-rendered pages.

  ```ts
  {
    'astro:config:done': ({ setAdapter, config }) => {
      setAdapter({
        name: 'my-adapter',
        adapterFeatures: {
          buildOutput: 'server',
        },
      });
    },
  }
  ```

  If your adapter specifies `buildOutput: 'static'`, and the user's project contains server-rendered pages, Astro will warn in development and error at build time. Note that a hybrid output, containing both static and server-rendered pages, is considered to be a `server` output, as a server is required to serve the server-rendered pages.

- [[ref]]([ref]) [`b6a5f39`]([ref]) Thanks a contributor! - Adds a new `buildOutput` property to the `astro:config:done` hook returning the build output type.

  This can be used to know if the user's project will be built as a static site (HTML files), or a server-rendered site (whose exact output depends on the adapter).

### Patch Changes

- [[ref]]([ref]) [`4410130`]([ref]) Thanks a contributor! - Fixes an issue where the refresh context data was not passed correctly to content layer loaders

- [[ref]]([ref]) [`50a0146`]([ref]) Thanks a contributor! - Adds support for array patterns in the built-in `glob()` content collections loader

  The glob loader can now accept an array of multiple patterns as well as string patterns. This allows you to more easily combine multiple patterns into a single collection, and also means you can use negative matches to exclude files from the collection.

  ```ts
  const probes = defineCollection({
    // Load all markdown files in the space-probes directory, except for those that start with "voyager-"
    loader: glob({ pattern: ['*.md', '!voyager-*'], base: 'src/data/space-probes' }),
    schema: z.object({
      name: z.string(),
      type: z.enum(['Space Probe', 'Mars Rover', 'Comet Lander']),
      launch_date: z.date(),
      status: z.enum(['Active', 'Inactive', 'Decommissioned']),
      destination: z.string(),
      operator: z.string(),
      notable_discoveries: z.array(z.string()),
    }),
  });
  ```

- [[ref]]([ref]) [`86ad1fd`]([ref]) Thanks a contributor! - Fixes a typo in the server island JSDoc

- [[ref]]([ref]) [`633eeaa`]([ref]) Thanks a contributor! - Remove dependency on path-to-regexp

## 5.0.0-alpha.5

### Major Changes

- [[ref]]([ref]) [`46ea29f`]([ref]) Thanks a contributor! - Updates how the `build.client` and `build.server` option values get resolved to match existing documentation. With this fix, the option values will now correctly resolve relative to the `outDir` option. So if `outDir` is set to `./dist/nested/`, then by default:
  - `build.client` will resolve to `<root>/dist/nested/client/`
  - `build.server` will resolve to `<root>/dist/nested/server/`

  Previously the values were incorrectly resolved:
  - `build.client` was resolved to `<root>/dist/nested/dist/client/`
  - `build.server` was resolved to `<root>/dist/nested/dist/server/`

  If you were relying on the previous build paths, make sure that your project code is updated to the new build paths.

### Minor Changes

- [[ref]]([ref]) [`a8a3d2c`]([ref]) Thanks a contributor! - Adds a new property `isPrerendered` to the globals `Astro` and `APIContext` . This boolean value represents whether or not the current page is prerendered:

  ```astro
  ---
  // src/pages/index.astro

  export const prerender = true;
  ---
  ```

  ```js
  // src/middleware.js

  export const onRequest = (ctx, next) => {
    console.log(ctx.isPrerendered); // it will log true
    return next();
  };
  ```

### Patch Changes

- [[ref]]([ref]) [`5b4e3ab`]([ref]) Thanks a contributor! - Updates the `env` configuration reference docs to include a full API reference for `envField`.

- [[ref]]([ref]) [`fa4671c`]([ref]) Thanks a contributor! - Updates error messages that assume content collections are located in `src/content/` with more generic language

## 5.0.0-alpha.4

### Major Changes

- [[ref]]([ref]) [`3804711`]([ref]) Thanks a contributor! - Changes the default `tsconfig.json` with better defaults, and makes `src/env.d.ts` optional

  Astro's default `tsconfig.json` in starter examples has been updated to include generated types and exclude your build output. This means that `src/env.d.ts` is only necessary if you have added custom type declarations or if you're not using a `tsconfig.json` file.

  Additionally, running `astro sync` no longer creates, nor updates, `src/env.d.ts` as it is not required for type-checking standard Astro projects.

  To update your project to Astro's recommended TypeScript settings, please add the following `include` and `exclude` properties to `tsconfig.json`:

  ```diff
  {
      "extends": "astro/tsconfigs/base",
  +    "include": [".astro/types.d.ts", "**/*"],
  +    "exclude": ["dist"]
  }
  ```

### Minor Changes

- [[ref]]([ref]) [`c3dce83`]([ref]) Thanks a contributor! - The Content Layer API introduced behind a flag in [4.14.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#4140) is now stable and ready for use in Astro v5.0.

  The new Content Layer API builds upon content collections, taking them beyond local files in `src/content/` and allowing you to fetch content from anywhere, including remote APIs. These new collections work alongside your existing content collections, and you can migrate them to the new API at your own pace. There are significant improvements to performance with large collections of local files. For more details, see [the Content Layer RFC](https://github.com/withastro/roadmap/blob/content-layer/proposals/0050-content-layer.md).

  If you previously used this feature, you can now remove the `experimental.contentLayer` flag from your Astro config:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro'

  export default defineConfig({
  -  experimental: {
  -    contentLayer: true
  -  }
  })
  ```

  ### Loading your content

  The core of the new Content Layer API is the loader, a function that fetches content from a source and caches it in a local data store. Astro 4.14 ships with built-in `glob()` and `file()` loaders to handle your local Markdown, MDX, Markdoc, and JSON files:

  ```ts {3,7}
  // src/content/config.ts
  import { defineCollection, z } from 'astro:content';
  import { glob } from 'astro/loaders';

  const blog = defineCollection({
    // The ID is a slug generated from the path of the file relative to `base`
    loader: glob({ pattern: '**/*.md', base: './src/data/blog' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
    }),
  });

  export const collections = { blog };
  ```

  You can then query using the existing content collections functions, and use a simplified `render()` function to display your content:

  ```astro
  ---
  import { getEntry, render } from 'astro:content';

  const post = await getEntry('blog', Astro.params.slug);

  const { Content } = await render(entry);
  ---

  <Content />
  ```

  ### Creating a loader

  You're not restricted to the built-in loaders – we hope you'll try building your own. You can fetch content from anywhere and return an array of entries:

  ```ts
  // src/content/config.ts
  const countries = defineCollection({
    loader: async () => {
      const response = await fetch('https://restcountries.com/v3.1/all');
      const data = await response.json();
      // Must return an array of entries with an id property,
      // or an object with IDs as keys and entries as values
      return data.map((country) => ({
        id: country.cca3,
        ...country,
      }));
    },
    // optionally add a schema to validate the data and make it type-safe for users
    // schema: z.object...
  });

  export const collections = { countries };
  ```

  For more advanced loading logic, you can define an object loader. This allows incremental updates and conditional loading, and gives full access to the data store. It also allows a loader to define its own schema, including generating it dynamically based on the source API. See the [the Content Layer API RFC](https://github.com/withastro/roadmap/blob/content-layer/proposals/0050-content-layer.md#loaders) for more details.

  ### Sharing your loaders

  Loaders are better when they're shared. You can create a package that exports a loader and publish it to npm, and then anyone can use it on their site. We're excited to see what the community comes up with! To get started, [take a look at some examples](https://github.com/ascorbic/astro-loaders/). Here's how to load content using an RSS/Atom feed loader:

  ```ts
  // src/content/config.ts
  import { defineCollection } from 'astro:content';
  import { feedLoader } from '@ascorbic/feed-loader';

  const podcasts = defineCollection({
    loader: feedLoader({
      url: 'https://feeds.99percentinvisible.org/99percentinvisible',
    }),
  });

  export const collections = { podcasts };
  ```

  To learn more, see [the Content Layer RFC](https://github.com/withastro/roadmap/blob/content-layer/proposals/0050-content-layer.md).

### Patch Changes

- [[ref]]([ref]) [`d63bc50`]([ref]) Thanks a contributor! - Fixes case where content layer did not update during clean dev builds on Linux and Windows

- [[ref]]([ref]) [`b5d827b`]([ref]) Thanks a contributor! - Exports types for all `LoaderContext` properties from `astro/loaders` to make it easier to use them in custom loaders.
  The `ScopedDataStore` interface (which was previously internal) is renamed to `DataStore`, to reflect the fact that it's the only public API for the data store.

## 5.0.0-alpha.3

### Major Changes

- [[ref]]([ref]) [`3ab3b4e`]([ref]) Thanks a contributor! - Cleans up Astro-specific metadata attached to `vfile.data` in Remark and Rehype plugins. Previously, the metadata was attached in different locations with inconsistent names. The metadata is now renamed as below:
  - `vfile.data.__astroHeadings` -> `vfile.data.astro.headings`
  - `vfile.data.imagePaths` -> `vfile.data.astro.imagePaths`

  The types of `imagePaths` has also been updated from `Set<string>` to `string[]`. The `vfile.data.astro.frontmatter` metadata is left unchanged.

  While we don't consider these APIs public, they can be accessed by Remark and Rehype plugins that want to re-use Astro's metadata. If you are using these APIs, make sure to access them in the new locations.

- [[ref]]([ref]) [`560ef15`]([ref]) Thanks a contributor! - Updates internal Shiki rehype plugin to highlight code blocks as hast (using Shiki's `codeToHast()` API). This allows a more direct Markdown and MDX processing, and improves the performance when building the project, but may cause issues with existing Shiki transformers.

  If you are using Shiki transformers passed to `markdown.shikiConfig.transformers`, you must make sure they do not use the `postprocess` hook as it no longer runs on code blocks in `.md` and `.mdx` files. (See [the Shiki documentation on transformer hooks](https://shiki.style/guide/transformers#transformer-hooks) for more information).

  Code blocks in `.mdoc` files and `<Code />` component do not use the internal Shiki rehype plugin and are unaffected.

- [[ref]]([ref]) [`2bdde80`]([ref]) Thanks a contributor! - Updates the Astro config loading flow to ignore processing locally-linked dependencies with Vite (e.g. `npm link`, in a monorepo, etc). Instead, they will be normally imported by the Node.js runtime the same way as other dependencies from `node_modules`.

  Previously, Astro would process locally-linked dependencies which were able to use Vite features like TypeScript when imported by the Astro config file.

  However, this caused confusion as integration authors may test against a package that worked locally, but not when published. This method also restricts using CJS-only dependencies because Vite requires the code to be ESM. Therefore, Astro's behaviour is now changed to ignore processing any type of dependencies by Vite.

  In most cases, make sure your locally-linked dependencies are built to JS before running the Astro project, and the config loading should work as before.

### Patch Changes

- [[ref]]([ref]) [`334948c`]([ref]) Thanks a contributor! - Adds a new function `refreshContent` to the `astro:server:setup` hook that allows integrations to refresh the content layer. This can be used, for example, to register a webhook endpoint during dev, or to open a socket to a CMS to listen for changes.

  By default, `refreshContent` will refresh all collections. You can optionally pass a `loaders` property, which is an array of loader names. If provided, only collections that use those loaders will be refreshed. For example, A CMS integration could use this property to only refresh its own collections.

  You can also pass a `context` object to the loaders. This can be used to pass arbitrary data, such as the webhook body, or an event from the websocket.

  ```ts
   {
      name: 'my-integration',
      hooks: {
          'astro:server:setup': async ({ server, refreshContent }) => {
              server.middlewares.use('/_refresh', async (req, res) => {
                  if(req.method !== 'POST') {
                    res.statusCode = 405
                    res.end('Method Not Allowed');
                    return
                  }
                  let body = '';
                  req.on('data', chunk => {
                      body += chunk.toString();
                  });
                  req.on('end', async () => {
                      try {
                          const webhookBody = JSON.parse(body);
                          await refreshContent({
                            context: { webhookBody },
                            loaders: ['my-loader']
                          });
                          res.writeHead(200, { 'Content-Type': 'application/json' });
                          res.end(JSON.stringify({ message: 'Content refreshed successfully' }));
                      } catch (error) {
                          res.writeHead(500, { 'Content-Type': 'application/json' });
                          res.end(JSON.stringify({ error: 'Failed to refresh content: ' + error.message }));
                      }
                  });
              });
          }
      }
  }
  ```

- Updated dependencies [[`3ab3b4e`]([ref]), [`560ef15`]([ref]), [`3ab3b4e`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-alpha.1

## 5.0.0-alpha.2

### Major Changes

- [[ref]]([ref]) [`7315050`]([ref]) Thanks a contributor! - Deprecate Astro.glob

  The `Astro.glob` function has been deprecated in favor of Content Collections and `import.meta.glob`.
  - If you want to query for markdown and MDX in your project, use Content Collections.
  - If you want to query source files in your project, use `import.meta.glob`(https://vitejs.dev/guide/features.html#glob-import).

  Also consider using glob packages from npm, like [fast-glob](https://www.npmjs.com/package/fast-glob), especially if statically generating your site, as it is faster for most use-cases.

  The easiest path is to migrate to `import.meta.glob` like so:

  ```diff
  - const posts = Astro.glob('./posts/*.md');
  + const posts = Object.values(import.meta.glob('./posts/*.md', { eager: true }));
  ```

- [[ref]]([ref]) [`a83e362`]([ref]) Thanks a contributor! - Prevent usage of `astro:content` in the client

  Usage of `astro:content` in the client has always been discouraged because it leads to all of your content winding up in your client bundle, and can possibly leaks secrets.

  This formally makes doing so impossible, adding to the previous warning with errors.

  In the future Astro might add APIs for client-usage based on needs.

- [[ref]]([ref]) [`4e5cc5a`]([ref]) Thanks a contributor! - Changes the data returned for `page.url.current`, `page.url.next`, `page.url.prev`, `page.url.first` and `page.url.last` to include the value set for `base` in your Astro config.

  Previously, you had to manually prepend your configured value for `base` to the URL path. Now, Astro automatically includes your `base` value in `next` and `prev` URLs.

  If you are using the `paginate()` function for "previous" and "next" URLs, remove any existing `base` value as it is now added for you:

  ```diff
  ---
  export async function getStaticPaths({ paginate }) {
    const astronautPages = [{
      astronaut: 'Neil Armstrong',
    }, {
      astronaut: 'Buzz Aldrin',
    }, {
      astronaut: 'Sally Ride',
    }, {
      astronaut: 'John Glenn',
    }];
    return paginate(astronautPages, { pageSize: 1 });
  }
  const { page } = Astro.props;
  // `base: /'docs'` configured in `astro.config.mjs`
  - const prev = "/docs" + page.url.prev;
  + const prev = page.url.prev;
  ---
  <a id="prev" href={prev}>Back</a>
  ```

### Minor Changes

- [[ref]]([ref]) [`05139ef`]([ref]) Thanks a contributor! - Adds a new property to the globals `Astro` and `APIContext` called `routePattern`. The `routePattern` represents the current route (component)
  that is being rendered by Astro. It's usually a path pattern will look like this: `blog/[slug]`:

  ```astro
  ---
  // src/pages/blog/[slug].astro
  const route = Astro.routePattern;
  console.log(route); // it will log "blog/[slug]"
  ---
  ```

  ```js
  // src/pages/index.js

  export const GET = (ctx) => {
    console.log(ctx.routePattern); // it will log src/pages/index.js
    return new Response.json({ loreum: 'ipsum' });
  };
  ```

### Patch Changes

- [[ref]]([ref]) [`9393243`]([ref]) Thanks a contributor! - Updates Astro's default `<script>` rendering strategy and removes the `experimental.directRenderScript` option as this is now the default behavior: scripts are always rendered directly. This new strategy prevents scripts from being executed in pages where they are not used.

  Scripts will directly render as declared in Astro files (including existing features like TypeScript, importing `node_modules`, and deduplicating scripts). You can also now conditionally render scripts in your Astro file.

  However, this means scripts are no longer hoisted to the `<head>`, multiple scripts on a page are no longer bundled together, and the `<script>` tag may interfere with the CSS styling.

  As this is a potentially breaking change to your script behavior, please review your `<script>` tags and ensure that they behave as expected.

## 5.0.0-alpha.1

### Major Changes

- [[ref]]([ref]) [`e9e2139`]([ref]) Thanks a contributor! - Unflag globalRoutePriority

  The previously [experimental feature `globalRoutePriority`](https://docs.astro.build/en/reference/configuration-reference/#experimentalglobalroutepriority) is now the default in Astro 5.

  This was a refactoring of route prioritization in Astro, making it so that injected routes, file-based routes, and redirects are all prioritized using the same logic. This feature has been enabled for all Starlight projects since it was added and should not affect most users.

- [[ref]]([ref]) [`ea71b90`]([ref]) Thanks a contributor! - The [`astro:env` feature introduced behind a flag](https://docs.astro.build/en/reference/configuration-reference/#experimentalglobalroutepriority) in [v4.10.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#x4100) is no longer experimental and is available for general use. If you have been waiting for stabilization before using `astro:env`, you can now do so.

  This feature lets you configure a type-safe schema for your environment variables, and indicate whether they should be available on the server or the client.

  To configure a schema, add the `env` option to your Astro config and define your client and server variables. If you were previously using this feature, please remove the experimental flag from your Astro config and move your entire `env` configuration unchanged to a top-level option.

  ```js
  import { defineConfig, envField } from 'astro/config';

  export default defineConfig({
    env: {
      schema: {
        API_URL: envField.string({ context: 'client', access: 'public', optional: true }),
        PORT: envField.number({ context: 'server', access: 'public', default: 4321 }),
        API_SECRET: envField.string({ context: 'server', access: 'secret' }),
      },
    },
  });
  ```

  You can import and use your defined variables from the appropriate `/client` or `/server` module:

  ```astro
  ---
  import { API_URL } from 'astro:env/client';
  import { API_SECRET_TOKEN } from 'astro:env/server';

  const data = await fetch(`${API_URL}/users`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_SECRET_TOKEN}`,
    },
  });
  ---

  <script>
    import { API_URL } from 'astro:env/client';

    fetch(`${API_URL}/ping`);
  </script>
  ```

- [[ref]]([ref]) [`7c0ccfc`]([ref]) Thanks a contributor! - Updates the default value of `security.checkOrigin` to `true`, which enables Cross-Site Request Forgery (CSRF) protection by default for pages rendered on demand.

  If you had previously configured `security.checkOrigin: true`, you no longer need this set in your Astro config. This is now the default and it is safe to remove.

  To disable this behavior and opt out of automatically checking that the “origin” header matches the URL sent by each request, you must explicitly set `security.checkOrigin: false`:

  ```diff
  export default defineConfig({
  +  security: {
  +    checkOrigin: false
  +  }
  })
  ```

- [[ref]]([ref]) [`6617491`]([ref]) Thanks a contributor! - Removes internal JSX handling and moves the responsibility to the `@astrojs/mdx` package directly. The following exports are also now removed:
  - `astro/jsx/babel.js`
  - `astro/jsx/component.js`
  - `astro/jsx/index.js`
  - `astro/jsx/renderer.js`
  - `astro/jsx/server.js`
  - `astro/jsx/transform-options.js`

  If your project includes `.mdx` files, you must upgrade `@astrojs/mdx` to the latest version so that it doesn't rely on these entrypoints to handle your JSX.

- [[ref]]([ref]) [`9a2aaa0`]([ref]) Thanks a contributor! - Makes the `compiledContent` property of Markdown content an async function, this change should fix underlying issues where sometimes when using a custom image service and images inside Markdown, Node would exit suddenly without any error message.

  ```diff
  ---
  import * as myPost from "../post.md";

  - const content = myPost.compiledContent();
  + const content = await myPost.compiledContent();
  ---

  <Fragment set:html={content} />
  ```

- [[ref]]([ref]) [`cfa6a47`]([ref]) Thanks a contributor! - Removed support for the Squoosh image service. As the underlying library `libsquoosh` is no longer maintained, and the image service sees very little usage we have decided to remove it from Astro.

  Our recommendation is to use the base Sharp image service, which is more powerful, faster, and more actively maintained.

  ```diff
  - import { squooshImageService } from "astro/config";
  import { defineConfig } from "astro/config";

  export default defineConfig({
  -  image: {
  -    service: squooshImageService()
  -  }
  });
  ```

  If you are using this service, and cannot migrate to the base Sharp image service, a third-party extraction of the previous service is available here: https://github.com/Princesseuh/astro-image-service-squoosh

## 5.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`b6fbdaa`]([ref]) Thanks a contributor! - The lowest version of Node supported by Astro is now Node v18.17.1 and higher.

- [[ref]]([ref]) [`d74617c`]([ref]) Thanks a contributor! - Refactor the exported types from the `astro` module. There should normally be no breaking changes, but if you relied on some previously deprecated types, these might now have been fully removed.

  In most cases, updating your code to move away from previously deprecated APIs in previous versions of Astro should be enough to fix any issues.

- [[ref]]([ref]) [`e90f559`]([ref]) Thanks a contributor! - Fixes attribute rendering for non-[boolean HTML attributes](https://developer.mozilla.org/en-US/docs/Glossary/Boolean/HTML) with boolean values to match proper attribute handling in browsers.

  Previously, non-boolean attributes may not have included their values when rendered to HTML. In Astro v5.0, the values are now explicitly rendered as `="true"` or `="false"`

  In the following `.astro` examples, only `allowfullscreen` is a boolean attribute:

  ```astro
  <!-- src/pages/index.astro -->
  <!-- `allowfullscreen` is a boolean attribute -->
  <p allowfullscreen={true}></p>
  <p allowfullscreen={false}></p>

  <!-- `inherit` is *not* a boolean attribute -->
  <p inherit={true}></p>
  <p inherit={false}></p>

  <!-- `data-*` attributes are not boolean attributes -->
  <p data-light={true}></p>
  <p data-light={false}></p>
  ```

  Astro v5.0 now preserves the full data attribute with its value when rendering the HTML of non-boolean attributes:

  ```diff
    <p allowfullscreen></p>
    <p></p>

    <p inherit="true"></p>
  - <p inherit></p>
  + <p inherit="false"></p>

  - <p data-light></p>
  + <p data-light="true"></p>
  - <p></p>
  + <p data-light="false"></p>
  ```

  If you rely on attribute values, for example to locate elements or to conditionally render, update your code to match the new non-boolean attribute values:

  ```diff
  - el.getAttribute('inherit') === ''
  + el.getAttribute('inherit') === 'false'

  - el.hasAttribute('data-light')
  + el.dataset.light === 'true'
  ```

- [[ref]]([ref]) [`8a53517`]([ref]) Thanks a contributor! - Remove support for functionPerRoute

  This change removes support for the `functionPerRoute` option both in Astro and `@astrojs/vercel`.

  This option made it so that each route got built as separate entrypoints so that they could be loaded as separate functions. The hope was that by doing this it would decrease the size of each function. However in practice routes use most of the same code, and increases in function size limitations made the potential upsides less important.

  Additionally there are downsides to functionPerRoute, such as hitting limits on the number of functions per project. The feature also never worked with some Astro features like i18n domains and request rewriting.

  Given this, the feature has been removed from Astro.

### Patch Changes

- [[ref]]([ref]) [`89bab1e`]([ref]) Thanks a contributor! - Prints prerender dynamic value usage warning only if it's used

- [[ref]]([ref]) [`2df49a6`]([ref]) Thanks a contributor! - Simplifies path operations of `astro sync`

- Updated dependencies [[`83a2a64`]([ref])]:
  - @astrojs/markdown-remark@6.0.0-alpha.0
