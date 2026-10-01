## 3.6.4

### Patch Changes

- [[ref]]([ref]) [`8f8a40e93`]([ref]) Thanks a contributor! - Fix i18n fallback routing with routing strategy of always-prefix

- [[ref]]([ref]) [`3f28336d9`]([ref]) Thanks a contributor! - Fixes an issue where the presence of a slot in a page led to an error.

- [[ref]]([ref]) [`067a65f5b`]([ref]) Thanks a contributor! - Fix edge case where `<style>` updates inside of `.astro` files would occasionally fail to update without reloading the page.

- [[ref]]([ref]) [`27d3e86e4`]([ref]) Thanks a contributor! - The configuration `i18n.routingStrategy` has been replaced with an object called `routing`.

  ```diff
  export default defineConfig({
    experimental: {
        i18n: {
  -          routingStrategy: "prefix-always",
  +          routing: {
  +              prefixDefaultLocale: true,
  +          }
        }
    }
  })
  ```

  ```diff
  export default defineConfig({
    experimental: {
        i18n: {
  -          routingStrategy: "prefix-other-locales",
  +          routing: {
  +              prefixDefaultLocale: false,
  +          }
        }
    }
  })
  ```

## 3.6.3

### Patch Changes

- [[ref]]([ref]) [`0dc99c9a2`]([ref]) Thanks a contributor! - Prevents the Code component from crashing if the lang isn't supported by falling back to `plaintext`.

## 3.6.2

### Patch Changes

- [[ref]]([ref]) [`d90714fc3`]([ref]) Thanks a contributor! - Fixes an issue where links with the same pathname as the current page, but different search params, were not prefetched.

## 3.6.4

### Patch Changes

- [[ref]]([ref]) [`8f8a40e93`]([ref]) Thanks a contributor! - Fix i18n fallback routing with routing strategy of always-prefix

- [[ref]]([ref]) [`3f28336d9`]([ref]) Thanks a contributor! - Fixes an issue where the presence of a slot in a page led to an error.

- [[ref]]([ref]) [`067a65f5b`]([ref]) Thanks a contributor! - Fix edge case where `<style>` updates inside of `.astro` files would occasionally fail to update without reloading the page.

- [[ref]]([ref]) [`27d3e86e4`]([ref]) Thanks a contributor! - The configuration `i18n.routingStrategy` has been replaced with an object called `routing`.

  ```diff
  export default defineConfig({
    experimental: {
        i18n: {
  -          routingStrategy: "prefix-always",
  +          routing: {
  +              prefixDefaultLocale: true,
  +          }
        }
    }
  })
  ```

  ```diff
  export default defineConfig({
    experimental: {
        i18n: {
  -          routingStrategy: "prefix-other-locales",
  +          routing: {
  +              prefixDefaultLocale: false,
  +          }
        }
    }
  })
  ```

## 3.6.3

### Patch Changes

- [[ref]]([ref]) [`0dc99c9a2`]([ref]) Thanks a contributor! - Prevents the Code component from crashing if the lang isn't supported by falling back to `plaintext`.

## 3.6.2

### Patch Changes

- [[ref]]([ref]) [`d90714fc3`]([ref]) Thanks a contributor! - Fixes an issue where links with the same pathname as the current page, but different search params, were not prefetched.

## 3.6.1

### Patch Changes

- [[ref]]([ref]) [`04fdc1c61`]([ref]) Thanks a contributor! - Fixes an issue where having a middleware prevented the SSR app from being deployed on Netlify.

- [[ref]]([ref]) [`607542c7c`]([ref]) Thanks a contributor! - Fixes a view transition issue on webKit browsers that prevented scrolling to #fragments

## 3.6.0

### Minor Changes

- [[ref]]([ref]) [`c87223c21`]([ref]) Thanks a contributor! - Take full control over the behavior of view transitions!

  Three new events now complement the existing `astro:after-swap` and `astro:page-load` events:

  ```javascript
  'astro:before-preparation'; // Control how the DOM and other resources of the target page are loaded
  'astro:after-preparation'; // Last changes before taking off? Remove that loading indicator? Here you go!
  'astro:before-swap'; // Control how the DOM is updated to match the new page
  ```

  The `astro:before-*` events allow you to change properties and strategies of the view transition implementation.
  The `astro:after-*` events are notifications that a phase is complete.
  Head over to docs to see [the full view transitions lifecycle](https://docs.astro.build/en/guides/view-transitions/#lifecycle-events) including these new events!

- [[ref]]([ref]) [`0ea4bd47e`]([ref]) Thanks a contributor! - Changes the fallback prefetch behavior on slow connections and when data saver mode is enabled. Instead of disabling prefetch entirely, the `tap` strategy will be used.

- [[ref]]([ref]) [`cba6cf32d`]([ref]) Thanks a contributor! - The Picture component is no longer experimental

  The `<Picture />` component, part of `astro:assets`, has exited experimental status and is now recommended for use. There are no code changes to the component, and no upgrade to your project is necessary.

  This is only a change in documentation/recommendation. If you were waiting to use the `<Picture />` component until it had exited the experimental stage, wait no more!

- [[ref]]([ref]) [`0ea4bd47e`]([ref]) Thanks a contributor! - Adds a `ignoreSlowConnection` option to the `prefetch()` API to prefetch even on data saver mode or slow connection.

## 3.5.7

### Patch Changes

- [[ref]]([ref]) [`7ff8d62bf`]([ref]) Thanks a contributor! - Revert fix around fallback system, which broken injected styles

## 3.5.6

### Patch Changes

- [[ref]]([ref]) [`f4efd1c80`]([ref]) Thanks a contributor! - Adds a warning if `astro add` fetches a package but returns a non-404 status

- [[ref]]([ref]) [`7d55cf68d`]([ref]) Thanks a contributor! - Consistently emit fallback routes in the correct folders.

- [[ref]]([ref]) [`306781795`]([ref]) Thanks a contributor! - Fix a flaw in the i18n fallback logic, where the routes didn't preserve their metadata, such as hoisted scripts

- [[ref]]([ref]) [`7742fd7dc`]([ref]) Thanks a contributor! - View Transitions: handle clicks on SVGAElements and image maps"

- [[ref]]([ref]) [`e3dce215a`]([ref]) Thanks a contributor! - Add a new property `Astro.currentLocale`, available when `i18n` is enabled.

## 3.5.5

### Patch Changes

- [[ref]]([ref]) [`536c6c9fd`]([ref]) Thanks a contributor! - The `routingStrategy` `prefix-always` should not force its logic to endpoints. This fixes some regression with `astro:assets` and `@astrojs/rss`.

- [[ref]]([ref]) [`60e8210b0`]([ref]) Thanks a contributor! - In the dev overlay, when there's too many plugins enabled at once, some of the plugins will now be hidden in a separate sub menu to avoid the bar becoming too long

## 3.5.4

### Patch Changes

- [[ref]]([ref]) [`fc66ecff1`]([ref]) Thanks a contributor! - When redirecting to the default root locale, Astro middleware should take into consideration the value of `trailingSlash`

- [[ref]]([ref]) [`c6e449c5b`]([ref]) Thanks a contributor! - Fixes display of debug messages when using the `--verbose` flag

- [[ref]]([ref]) [`c5dc8f2ec`]([ref]) Thanks a contributor! - Fix Passthrough image service generating multiple images with the same content in certain cases

- [[ref]]([ref]) [`4537ecf0d`]([ref]) Thanks a contributor! - Uses new `createShikiHighlighter` API from `@astrojs/markdown-remark` to avoid code duplication

- [[ref]]([ref]) [`045e5ec97`]([ref]) Thanks a contributor! - Supports `formmethod` and `formaction` for form overrides

- [[ref]]([ref]) [`b895113a0`]([ref]) Thanks a contributor! - Fixes the regression which broke bundling of image service for pre-rendered pages, which was introduced by [[ref]]([ref])

- [[ref]]([ref]) [`5ef89ef33`]([ref]) Thanks a contributor! - Add a new settings panel to the dev overlay

- [[ref]]([ref]) [`84312f24f`]([ref]) Thanks a contributor! - Fixes preview server `trailingSlash` handling for request URLs with query strings

- Updated dependencies [[`4537ecf0d`]([ref])]:
  - @astrojs/markdown-remark@3.5.0

## 3.5.3

### Patch Changes

- [[ref]]([ref]) [`50164f5e3`]([ref]) Thanks a contributor! - Fix a regression introduced in 3.5.0 related to content collection styles

## 3.5.2

### Patch Changes

- [[ref]]([ref]) [`1bc331968`]([ref]) Thanks a contributor! - Correctly infer the presence of an user middleware

## 3.5.1

### Patch Changes

- [[ref]]([ref]) [`ea71975ec`]([ref]) Thanks a contributor! - Updates i18n configuration reference

- [[ref]]([ref]) [`15b84ccb9`]([ref]) Thanks a contributor! - Fix a regression where endpoints were incorrectly processed during SSG build when `trailingSlash: "always"`

- [[ref]]([ref]) [`7dedd17fc`]([ref]) Thanks a contributor! - Safely bail when the `xclip` command does not exist on Linux when trying to copy to clipboard with `astro info`

- [[ref]]([ref]) [`bf0286e50`]([ref]) Thanks a contributor! - Fix --verbose flag not working

- [[ref]]([ref]) [`49b82edb2`]([ref]) Thanks a contributor! - Fix image errors when images were used on the client

## 3.5.0

### Minor Changes

- [[ref]]([ref]) [`f5bdfa272`]([ref]) Thanks a contributor! - ## Integration Hooks to add Middleware

  It's now possible in Astro for an integration to add middleware on behalf of the user. Previously when a third party wanted to provide middleware, the user would need to create a `src/middleware.ts` file themselves. Now, adding third-party middleware is as easy as adding a new integration.

  For integration authors, there is a new `addMiddleware` function in the `astro:config:setup` hook. This function allows you to specify a middleware module and the order in which it should be applied:

  ```js
  // my-package/middleware.js
  import { defineMiddleware } from 'astro:middleware';

  export const onRequest = defineMiddleware(async (context, next) => {
    const response = await next();

    if (response.headers.get('content-type') === 'text/html') {
      let html = await response.text();
      html = minify(html);
      return new Response(html, {
        status: response.status,
        headers: response.headers,
      });
    }

    return response;
  });
  ```

  You can now add your integration's middleware and specify that it runs either before or after the application's own defined middleware (defined in `src/middleware.{js,ts}`)

  ```js
  // my-package/integration.js
  export function myIntegration() {
    return {
      name: 'my-integration',
      hooks: {
        'astro:config:setup': ({ addMiddleware }) => {
          addMiddleware({
            entrypoint: 'my-package/middleware',
            order: 'pre',
          });
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`3e1239e42`]([ref]) Thanks a contributor! - Provides a new, experimental build cache for [Content Collections](https://docs.astro.build/en/guides/content-collections/) as part of the [Incremental Build RFC]([ref]). This includes multiple refactors to Astro's build process to optimize how Content Collections are handled, which should provide significant performance improvements for users with many collections.

  Users building a `static` site can opt-in to preview the new build cache by adding the following flag to your Astro config:

  ```js
  // astro.config.mjs
  export default {
    experimental: {
      contentCollectionCache: true,
    },
  };
  ```

  When this experimental feature is enabled, the files generated from your content collections will be stored in the [`cacheDir`](https://docs.astro.build/en/reference/configuration-reference/#cachedir) (by default, `node_modules/.astro`) and reused between builds. Most CI environments automatically restore files in `node_modules/` by default.

  In our internal testing on the real world [Astro Docs](https://github.com/withastro/docs) project, this feature reduces the bundling step of `astro build` from **133.20s** to **10.46s**, about 92% faster. The end-to-end `astro build` process used to take **4min 58s** and now takes just over `1min` for a total reduction of 80%.

  If you run into any issues with this experimental feature, please let us know!

  You can always bypass the cache for a single build by passing the `--force` flag to `astro build`.

  ```
  astro build --force
  ```

- [[ref]]([ref]) [`fda3a0213`]([ref]) Thanks a contributor! - Form support in View Transitions router

  The `<ViewTransitions />` router can now handle form submissions, allowing the same animated transitions and stateful UI retention on form posts that are already available on `<a>` links. With this addition, your Astro project can have animations in all of these scenarios:
  - Clicking links between pages.
  - Making stateful changes in forms (e.g. updating site preferences).
  - Manually triggering navigation via the `navigate()` API.

  This feature is opt-in for semver reasons and can be enabled by adding the `handleForms` prop to the `<ViewTransitions /> component:

  ```astro
  ---
  // src/layouts/MainLayout.astro
  import { ViewTransitions } from 'astro:transitions';
  ---

  <html>
    <head>
      <!-- ... -->
      <ViewTransitions handleForms />
    </head>
    <body><!-- ... --></body>
  </html>
  ```

  Just as with links, if you don't want the routing handling a form submission, you can opt out on a per-form basis with the `data-astro-reload` property:

  ```astro
  ---
  // src/components/Contact.astro
  ---

  <form class="contact-form" action="/request" method="post" data-astro-reload>
    <!-- ...-->
  </form>
  ```

  Form support works on post `method="get"` and `method="post"` forms.

- [[ref]]([ref]) [`f0031b0a3`]([ref]) Thanks a contributor! - Updates the Image Services API to now delete original images from the final build that are not used outside of the optimization pipeline. For users with a large number of these images (e.g. thumbnails), this should reduce storage consumption and deployment times.

- [[ref]]([ref]) [`26b1484e8`]([ref]) Thanks a contributor! - Adds a new property `propertiesToHash` to the Image Services API to allow specifying which properties of `getImage()` / `<Image />` / `<Picture />` should be used for hashing the result files when doing local transformations. For most services, this will include properties such as `src`, `width` or `quality` that directly changes the content of the generated image.

- [[ref]]([ref]) [`100b61ab5`]([ref]) Thanks a contributor! - The `<Picture />` component will now use `jpg` and `jpeg` respectively as fallback formats when the original image is in those formats.

- [[ref]]([ref]) [`143bacf39`]([ref]) Thanks a contributor! - Experimental support for i18n routing.

  Astro's experimental i18n routing API allows you to add your multilingual content with support for configuring a default language, computing relative page URLs, and accepting preferred languages provided by your visitor's browser. You can also specify fallback languages on a per-language basis so that your visitors can always be directed to existing content on your site.

  Enable the experimental routing option by adding an `i18n` object to your Astro configuration with a default location and a list of all languages to support:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      i18n: {
        defaultLocale: 'en',
        locales: ['en', 'es', 'pt-br'],
      },
    },
  });
  ```

  Organize your content folders by locale depending on your `i18n.routingStrategy`, and Astro will handle generating your routes and showing your preferred URLs to your visitors.

  ```
  ├── src
  │   ├── pages
  │   │   ├── about.astro
  │   │   ├── index.astro
  │   │   ├── es
  │   │   │   ├── about.astro
  │   │   │   ├── index.astro
  │   │   ├── pt-br
  │   │   │   ├── about.astro
  │   │   │   ├── index.astro
  ```

  Compute relative URLs for your links with `getRelativeLocaleUrl` from the new `astro:i18n` module:

  ```astro
  ---
  import { getRelativeLocaleUrl } from 'astro:i18n';
  const aboutUrl = getRelativeLocaleUrl('pt-br', 'about');
  ---

  <p>
    Learn more <a href={aboutURL}>About</a> this site!
  </p>
  ```

  Enabling i18n routing also provides two new properties for browser language detection: `Astro.preferredLocale` and `Astro.preferredLocaleList`. These combine the browser's `Accept-Language` header, and your site's list of supported languages and can be used to automatically respect your visitor's preferred languages.

  Read more about Astro's [experimental i18n routing](https://docs.astro.build/en/guides/internationalization/) in our documentation.

- [[ref]]([ref]) [`38e21d127`]([ref]) Thanks a contributor! - Prefetching is now supported in core

  You can enable prefetching for your site with the `prefetch: true` config. It is enabled by default when using [View Transitions](https://docs.astro.build/en/guides/view-transitions/) and can also be used to configure the `prefetch` behaviour used by View Transitions.

  You can enable prefetching by setting `prefetch:true` in your Astro config:

  ```js
  // astro.config.js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    prefetch: true,
  });
  ```

  This replaces the `@astrojs/prefetch` integration, which is now deprecated and will eventually be removed.
  Visit the [Prefetch guide](https://docs.astro.build/en/guides/prefetch/) for more information.

- [[ref]]([ref]) [`c5010aad3`]([ref]) Thanks a contributor! - Adds experimental support for multiple shiki themes with the new `markdown.shikiConfig.experimentalThemes` option.

### Patch Changes

- [[ref]]([ref]) [`1ecc9aa32`]([ref]) Thanks a contributor! - Add ability to "Click to go editor" on audited elements in the dev overlay

- [[ref]]([ref]) [`29b83e9e4`]([ref]) Thanks a contributor! - Use UInt8Array instead of Buffer for both the input and return values of the `transform()` hook of the Image Service API to ensure compatibility with non-Node runtimes.

  This change is unlikely to affect you, but if you were previously relying on the return value being a Buffer, you may convert an `UInt8Array` to a `Buffer` using `Buffer.from(your_array)`.

- Updated dependencies [[`c5010aad3`]([ref])]:
  - @astrojs/markdown-remark@3.4.0

## 3.4.4

### Patch Changes

- [[ref]]([ref]) [`35739d01e`]([ref]) Thanks a contributor! - Fixes an error in dev mode on Safari where view transitions prevented navigating to pages with `client:only` components

- [[ref]]([ref]) [`d979b8f0a`]([ref]) Thanks a contributor! - Add animations, shadows and general styling tweaks to the Dev Overlay to better match the intended design.

- [[ref]]([ref]) [`3988bbcc9`]([ref]) Thanks a contributor! - Adds compatibility for shiki languages with the `path` property

- [[ref]]([ref]) [`910eb00fe`]([ref]) Thanks a contributor! - Fix `sizes` attribute not being present on `source` elements when using it on the Picture component

## 3.4.3

### Patch Changes

- [[ref]]([ref]) [`ab7e745cc`]([ref]) Thanks a contributor! - Increase the scroll restoration throttle time

- [[ref]]([ref]) [`937522fb7`]([ref]) Thanks a contributor! - Omit nullish and falsy (non-zero) values when stringifying object-form `style` attributes in Astro files

## 3.4.2

### Patch Changes

- [[ref]]([ref]) [`40a061679`]([ref]) Thanks a contributor! - Prevent route announcer from being visible

- [[ref]]([ref]) [`2da33b7a1`]([ref]) Thanks a contributor! - Fixes an issue where rendering the same slot multiple times invoked it only once.

- [[ref]]([ref]) [`cc3278bb6`]([ref]) Thanks a contributor! - In the dev overlay, add a tooltip showing the currently hovered / focused plugin's name

## 3.4.1

### Patch Changes

- [[ref]]([ref]) [`262cef248`]([ref]) Thanks a contributor! - Fix Dev Overlay not working properly when view transitions are enabled

- [[ref]]([ref]) [`5fed432b0`]([ref]) Thanks a contributor! - Fixed window component appearing over the dev overlay on small windows. Added a maximum length to sections of the tooltip component

- [[ref]]([ref]) [`430c470ac`]([ref]) Thanks a contributor! - Move VT route announcer styles to a class

  Doing so allows stricter CSP policies.

- [[ref]]([ref]) [`35cd810f0`]([ref]) Thanks a contributor! - Upgrades Zod to 3.22.4

- [[ref]]([ref]) [`ca90b47cf`]([ref]) Thanks a contributor! - Renames dev overlay UI Toolkit component names for consistency.

## 3.4.0

### Minor Changes

- [[ref]]([ref]) [`fe4079f05`]([ref]) Thanks a contributor! - Page Partials

  A page component can now be identified as a **partial** page, which will render its HTML content without including a `<! DOCTYPE html>` declaration nor any `<head>` content.

  A rendering library, like htmx or Stimulus or even just jQuery can access partial content on the client to dynamically update only parts of a page.

  Pages marked as partials do not have a `doctype` or any head content included in the rendered result. You can mark any page as a partial by setting this option:

  ```astro
  ---
  export const partial = true;
  ---

  <li>This is a single list item.</li>
  ```

  Other valid page files that can export a value (e.g. `.mdx`) can also be marked as partials.

  Read more about [Astro page partials](https://docs.astro.build/en/core-concepts/astro-pages/#page-partials) in our documentation.

- [[ref]]([ref]) [`4740d761a`]([ref]) Thanks a contributor! - Improved image optimization performance

  Astro will now generate optimized images concurrently at build time, which can significantly speed up build times for sites with many images. Additionally, Astro will now reuse the same buffer for all variants of an image. This should improve performance for websites with many variants of the same image, especially when using remote images.

  No code changes are required to take advantage of these improvements.

- [[ref]]([ref]) [`e99586787`]([ref]) Thanks a contributor! - Dev Overlay (experimental)

  Provides a new dev overlay for your browser preview that allows you to inspect your page islands, see helpful audits on performance and accessibility, and more. A Dev Overlay Plugin API is also included to allow you to add new features and third-party integrations to it.

  You can enable access to the dev overlay and its API by adding the following flag to your Astro config:

  ```ts
  // astro.config.mjs
  export default {
    experimental: {
      devOverlay: true,
    },
  };
  ```

  Read the [Dev Overlay Plugin API documentation](https://docs.astro.build/en/reference/dev-overlay-plugin-reference/) for information about building your own plugins to integrate with Astro's dev overlay.

- [[ref]]([ref]) [`8c3d4a859`]([ref]) Thanks a contributor! - Moves the logic for overriding the image service out of core and into adapters. Also fixes a regression where a valid `astro:assets` image service configuration could be overridden.

## 3.3.4

### Patch Changes

- [[ref]]([ref]) [`26b77b8fe`]([ref]) Thanks a contributor! - Fixes CSS modules ordering by rendering styles before links

- Updated dependencies [[`341ef6578`]([ref])]:
  - @astrojs/telemetry@3.0.4

## 3.3.3

### Patch Changes

- [[ref]]([ref]) [`5ea6ee0ed`]([ref]) Thanks a contributor! - prevent production install on astro add cmd

- [[ref]]([ref]) [`5c888c10b`]([ref]) Thanks a contributor! - Fixes styles of `client:only` components not persisting during view transitions in dev mode

- [[ref]]([ref]) [`ad2bb9155`]([ref]) Thanks a contributor! - Fix an issue where `500.astro` did not render when the middleware threw an error.

- [[ref]]([ref]) [`326e17893`]([ref]) Thanks a contributor! - Fixes an issue where the dev server logged the full file path on updates.

## 3.3.2

### Patch Changes

- [[ref]]([ref]) [`2c18e2d12`]([ref]) Thanks a contributor! - Only use Vite config from astro.config.mjs as source of truth

- [[ref]]([ref]) [`11f45b9a3`]([ref]) Thanks a contributor! - fix file system path references

- [[ref]]([ref]) [`2b8a459a6`]([ref]) Thanks a contributor! - Enriches the explanation of the `base` configuration with examples.

## 3.3.1

### Patch Changes

- [[ref]]([ref]) [`8946f2a25`]([ref]) Thanks a contributor! - Fix duplicate images being created in some cases when using densities and/or widths

- [[ref]]([ref]) [`b405b039a`]([ref]) Thanks a contributor! - Fixes Picture component not taking into account the fallback format specified

- [[ref]]([ref]) [`ce3025cfa`]([ref]) Thanks a contributor! - better error handling there whenever we don't get a normal 200 response

- [[ref]]([ref]) [`f8de1983b`]([ref]) Thanks a contributor! - Fix error overlay syntax highlighting

- [[ref]]([ref]) [`2f9e2083d`]([ref]) Thanks a contributor! - deps: unpin and update tsconfck from `3.0.0-next.9` to `^3.0.0`

- [[ref]]([ref]) [`8946f2a25`]([ref]) Thanks a contributor! - fix remote srcset images not being resized

## 3.3.0

### Minor Changes

- [[ref]]([ref]) [`2993055be`]([ref]) Thanks a contributor! - Adds support for an `--outDir` CLI flag to `astro build`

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

- [[ref]]([ref]) [`f369fa250`]([ref]) Thanks a contributor! - Fixed `tsconfig.json`'s new array format for `extends` not working. This was done by migrating Astro to use [`tsconfck`](https://github.com/dominikg/tsconfck) instead of [`tsconfig-resolver`](https://github.com/ifiokjr/tsconfig-resolver) to find and parse `tsconfig.json` files.

- [[ref]]([ref]) [`b2ae9ee0c`]([ref]) Thanks a contributor! - Adds experimental support for generating `srcset` attributes and a new `<Picture />` component.

  ## `srcset` support

  Two new properties have been added to `Image` and `getImage()`: `densities` and `widths`.

  These properties can be used to generate a `srcset` attribute, either based on absolute widths in pixels (e.g. [300, 600, 900]) or pixel density descriptors (e.g. `["2x"]` or `[1.5, 2]`).

  ```astro
  ---
  import { Image } from 'astro';
  import myImage from './my-image.jpg';
  ---

  <Image src={myImage} width={myImage.width / 2} densities={[1.5, 2]} alt="My cool image" />
  ```

  ```html
  <img
    src="/_astro/my_image.hash.webp"
    srcset="/_astro/my_image.hash.webp 1.5x, /_astro/my_image.hash.webp 2x"
    alt="My cool image"
  />
  ```

  ## Picture component

  The experimental `<Picture />` component can be used to generate a `<picture>` element with multiple `<source>` elements.

  The example below uses the `format` property to generate a `<source>` in each of the specified image formats:

  ```astro
  ---
  import { Picture } from 'astro:assets';
  import myImage from './my-image.jpg';
  ---

  <Picture src={myImage} formats={['avif', 'webp']} alt="My super image in multiple formats!" />
  ```

  The above code will generate the following HTML, and allow the browser to determine the best image to display:

  ```html
  <picture>
    <source srcset="..." type="image/avif" />
    <source srcset="..." type="image/webp" />
    <img src="..." alt="My super image in multiple formats!" />
  </picture>
  ```

  The `Picture` component takes all the same props as the `Image` component, including the new `densities` and `widths` properties.

### Patch Changes

- [[ref]]([ref]) [`bd5aa1cd3`]([ref]) Thanks a contributor! - Fixed an issue where the transitions router did not work within framework components.

- [[ref]]([ref]) [`391729686`]([ref]) Thanks a contributor! - Fixed an issue where attempting to assign a variable onto locals threw an error.

- [[ref]]([ref]) [`f999365b8`]([ref]) Thanks a contributor! - Fix markdown page charset to be utf-8 by default (same as Astro 2)

- [[ref]]([ref]) [`0abff97fe`]([ref]) Thanks a contributor! - Remove `network-information-types` package since TypeScript supports Network Information API natively.

- [[ref]]([ref]) [`3bef32f81`]([ref]) Thanks a contributor! - Save and restore focus for persisted input elements during view transitions

- Updated dependencies [[`c4270e476`]([ref])]:
  - @astrojs/markdown-remark@3.3.0

## 3.2.4

### Patch Changes

- [[ref]]([ref]) [`160d1cd75`]([ref]) Thanks a contributor! - The `@astrojs/tailwind` integration now creates a `tailwind.config.mjs` file by default

- [[ref]]([ref]) [`30de32436`]([ref]) Thanks a contributor! - Revert fix [ref]

  [[ref]]([ref]) caused some style files from previous pages to not be cleanly deleted on view transitions. For a discussion of a future fix for the original issue [[ref]]([ref]) see [[ref]]([ref]).

- [[ref]]([ref]) [`c4a7ec425`]([ref]) Thanks a contributor! - Fixed an issue on Windows where lowercase drive letters in current working directory led to missing scripts and styles.

- [[ref]]([ref]) [`c24f70d91`]([ref]) Thanks a contributor! - Fix flickering during view transitions

- [[ref]]([ref]) [`93b092266`]([ref]) Thanks a contributor! - Make CSS chunk names less confusing

- [[ref]]([ref]) [`29cdfa024`]([ref]) Thanks a contributor! - Fix transition attributes on islands

- [[ref]]([ref]) [`eaed844ea`]([ref]) Thanks a contributor! - Fix an issue where HTML attributes do not render if getHTMLAttributes in an image service returns a Promise

## 3.2.3

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- [[ref]]([ref]) [`d78806dfe`]([ref]) Thanks a contributor! - Improve error message when user attempts to render a dynamic component reference

- [[ref]]([ref]) [`d1c75fe15`]([ref]) Thanks a contributor! - Fix `tsconfig.json` update causing the server to crash

- [[ref]]([ref]) [`aa265d730`]([ref]) Thanks a contributor! - Remove unused CSS output files when inlined

- [[ref]]([ref]) [`78adbc443`]([ref]) Thanks a contributor! - Update link for Netlify SSR

- [[ref]]([ref]) [`21e0757ea`]([ref]) Thanks a contributor! - Node-based adapters now create less server-side javascript

- [[ref]]([ref]) [`357270f2a`]([ref]) Thanks a contributor! - Improve `astro info` copy to clipboard compatibility

- Updated dependencies [[`21f482657`]([ref]), [`6f60da805`]([ref]), [`21e0757ea`]([ref])]:
  - @astrojs/markdown-remark@3.2.1
  - @astrojs/internal-helpers@0.2.1
  - @astrojs/telemetry@3.0.3

## 3.2.2

### Patch Changes

- [[ref]]([ref]) [`455af3235`]([ref]) Thanks a contributor! - Fix CSS styles on Windows

- [[ref]]([ref]) [`4c2bec681`]([ref]) Thanks a contributor! - Fixes View transition styles being missing when component used multiple times

## 3.2.1

### Patch Changes

- [[ref]]([ref]) [`31c59ad8b`]([ref]) Thanks a contributor! - Fix hydration on slow connection

- [[ref]]([ref]) [`47ea310f0`]([ref]) Thanks a contributor! - Use a Node-specific image endpoint to resolve images in dev and Node SSR. This should fix many issues related to getting 404 from the \_image endpoint under certain configurations

- [[ref]]([ref]) [`345808170`]([ref]) Thanks a contributor! - Fix duplicated Astro and Vite injected styles

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`2167ffd72`]([ref]) Thanks a contributor! - Support adding integrations dynamically

  Astro integrations can now themselves dynamically add and configure additional integrations during set-up. This makes it possible for integration authors to bundle integrations more intelligently for their users.

  In the following example, a custom integration checks whether `@astrojs/sitemap` is already configured. If not, the integration adds Astro’s sitemap integration, passing any desired configuration options:

  ```ts
  import sitemap from '@astrojs/sitemap';
  import type { AstroIntegration } from 'astro';

  const MyIntegration = (): AstroIntegration => {
    return {
      name: 'my-integration',

      'astro:config:setup': ({ config, updateConfig }) => {
        // Look for sitemap in user-configured integrations.
        const userSitemap = config.integrations.find(
          ({ name }) => name === '@astrojs/sitemap'
        );

        if (!userSitemap) {
          // If sitemap wasn’t found, add it.
          updateConfig({
            integrations: [sitemap({ /* opts */ }],
          });
        }
      },
    };
  };
  ```

- [[ref]]([ref]) [`2167ffd72`]([ref]) Thanks a contributor! - View transitions can now be triggered from JavaScript!

  Import the client-side router from "astro:transitions/client" and enjoy your new remote control for navigation:

  ```js
  import { navigate } from 'astro:transitions/client';

  // Navigate to the selected option automatically.
  document.querySelector('select').onchange = (ev) => {
    let href = ev.target.value;
    navigate(href);
  };
  ```

- [[ref]]([ref]) [`2167ffd72`]([ref]) Thanks a contributor! - Route Announcer in `<ViewTransitions />`

  The View Transitions router now does route announcement. When transitioning between pages with a traditional MPA approach, assistive technologies will announce the page title when the page finishes loading. This does not automatically happen during client-side routing, so visitors relying on these technologies to announce routes are not aware when a page has changed.

  The view transitions route announcer runs after the `astro:page-load` event, looking for the page `<title>` to announce. If one cannot be found, the announcer falls back to the first `<h1>` it finds, or otherwise announces the pathname. We recommend you always include a `<title>` in each page for accessibility.

  See the [View Transitions docs](https://docs.astro.build/en/guides/view-transitions/) for more on how accessibility is handled.

### Patch Changes

- [[ref]]([ref]) [`408b50c5e`]([ref]) Thanks a contributor! - Fixed an issue where configured redirects with dynamic routes did not work in dev mode.

- [[ref]]([ref]) [`2167ffd72`]([ref]) Thanks a contributor! - Fix logLevel passed to Vite build

- [[ref]]([ref]) [`2167ffd72`]([ref]) Thanks a contributor! - Fix NoImageMetadata image path error message

- [[ref]]([ref]) [`e797b6816`]([ref]) Thanks a contributor! - Fix asset optimization failing when outDir is outside the project directory

- [[ref]]([ref]) [`824dd4670`]([ref]) Thanks a contributor! - Support content collections with % in filename

- [[ref]]([ref]) [`cfd895d87`]([ref]) Thanks a contributor! - Fixed an issue where a response with status code 404 led to an endless loop of implicit rerouting in dev mode.

## 3.1.4

### Patch Changes

- [[ref]]([ref]) [`69fbf95b2`]([ref]) Thanks a contributor! - Fix cases of head propagation not occurring in dev server

## 3.1.3

### Patch Changes

- [[ref]]([ref]) [`863f5171e`]([ref]) Thanks a contributor! - add site url to the location of redirect

- [[ref]]([ref]) [`63141f3f3`]([ref]) Thanks a contributor! - Fix build not working when having multiple images in the same Markdown file

- [[ref]]([ref]) [`974d5117a`]([ref]) Thanks a contributor! - fix: no deletion of scripts during view transition

- [[ref]]([ref]) [`cb838b84b`]([ref]) Thanks a contributor! - Fix getDataEntryById to lookup by basename

- [[ref]]([ref]) [`f36c4295b`]([ref]) Thanks a contributor! - Warn on empty content collections

- [[ref]]([ref]) [`4c4ad9d16`]([ref]) Thanks a contributor! - Improve the logging of assets for adapters that do not support image optimization

## 3.1.2

### Patch Changes

- [[ref]]([ref]) [`bcad715ce`]([ref]) Thanks a contributor! - Ensure cookies are attached when middleware changes the Response

- [[ref]]([ref]) [`bdd267d08`]([ref]) Thanks a contributor! - Fix relative images in Markdown breaking the build process in certain circumstances

- [[ref]]([ref]) [`e522a5eb4`]([ref]) Thanks a contributor! - Do not throw an error for an empty collection directory.

- [[ref]]([ref]) [`ed54d4644`]([ref]) Thanks a contributor! - Improve config info telemetry

- [[ref]]([ref]) [`70f2a8003`]([ref]) Thanks a contributor! - Fix alias plugin causing CSS ordering issue

- [[ref]]([ref]) [`4398e9298`]([ref]) Thanks a contributor! - Fixed an issue where spaces and unicode characters in project path prevented middleware from running.

- [[ref]]([ref]) [`8f8b9069d`]([ref]) Thanks a contributor! - Prevent body scripts from re-executing on navigation

- [[ref]]([ref]) [`5a988eaf6`]([ref]) Thanks a contributor! - Fix Astro HMR from a CSS dependency

- Updated dependencies [[`ed54d4644`]([ref])]:
  - @astrojs/telemetry@3.0.2

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`8d361169b`]([ref]) Thanks a contributor! - add hide to style & script generated for island

- [[ref]]([ref]) [`95b5f6280`]([ref]) Thanks a contributor! - Fix small types issues related to `astro:assets`'s AVIF support and `getImage`

- [[ref]]([ref]) [`0586e20e8`]([ref]) Thanks a contributor! - show redirect symbol as of the page

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`ecc65abbf`]([ref]) Thanks a contributor! - Add a new `image.endpoint` setting to allow using a custom endpoint in dev and SSR

- [[ref]]([ref]) [`2c4fc878b`]([ref]) Thanks a contributor! - Adds support for using AVIF (`.avif`) files with the Image component. Importing an AVIF file will now correctly return the same object shape as other image file types. See the [Image docs](https://docs.astro.build/en/guides/images/#update-existing-img-tags) for more information on the different properties available on the returned object.

- [[ref]]([ref]) [`c92e0acd7`]([ref]) Thanks a contributor! - Add types for the object syntax for `style` (ex: `style={{color: 'red'}}`)

### Patch Changes

- [[ref]]([ref]) [`7522bb491`]([ref]) Thanks a contributor! - Improve markdown rendering performance by sharing processor instance

- [[ref]]([ref]) [`f95febf96`]([ref]) Thanks a contributor! - bugfix checking media-type in client-side router

- [[ref]]([ref]) [`b85c8a78a`]([ref]) Thanks a contributor! - Improved error messages around `astro:assets`

- [[ref]]([ref]) [`45364c345`]([ref]) Thanks a contributor! - Add `CollectionKey`, `ContentCollectionKey`, and `DataCollectionKey` exports to `astro:content`

- Updated dependencies [[`d93987824`]([ref]), [`7522bb491`]([ref])]:
  - @astrojs/markdown-remark@3.2.0

## 3.0.13

### Patch Changes

- [[ref]]([ref]) [`78b82bb39`]([ref]) Thanks a contributor! - fix(astro): add support for `src/content/config.mts` files

- [[ref]]([ref]) [`5e1099f68`]([ref]) Thanks a contributor! - Minify the HTML of the redirects emitted during the build.

- [[ref]]([ref]) [`644825845`]([ref]) Thanks a contributor! - Do not add type="text/css" to inline style tag

- [[ref]]([ref]) [`fa77fa63d`]([ref]) Thanks a contributor! - Prevent client:only styles from being removed in dev (View Transitions)

- [[ref]]([ref]) [`23f9536de`]([ref]) Thanks a contributor! - chore: correct description of `attribute` option in `scopedStyleStrategy`

- [[ref]]([ref]) [`2db9762eb`]([ref]) Thanks a contributor! - Restore horizontal scroll position on history navigation (view transitions)

- [[ref]]([ref]) [`435b10549`]([ref]) Thanks a contributor! - Fix lang unspecified code blocks (markdownlint MD040)

- [[ref]]([ref]) [`a6a516d94`]([ref]) Thanks a contributor! - fix(types): make `image.service` optional

- [[ref]]([ref]) [`43bc5f2a5`]([ref]) Thanks a contributor! - let view transitions handle same origin redirects

- [[ref]]([ref]) [`0ca332ba4`]([ref]) Thanks a contributor! - Bugfixes for back navigation in the view transition client-side router

## 3.0.12

### Patch Changes

- [[ref]]([ref]) [`7eea37a07`]([ref]) Thanks a contributor! - Fix multi-layout head injection

## 3.0.11

### Patch Changes

- [[ref]]([ref]) [`f66053a1e`]([ref]) Thanks a contributor! - Only transition between pages where both have ViewTransitions enabled

- [[ref]]([ref]) [`0fa483283`]([ref]) Thanks a contributor! - Fix "Cannot read properties of null" error in CLI code

- Updated dependencies [[`f3f62a5a2`]([ref])]:
  - @astrojs/markdown-remark@3.1.0

## 3.0.10

### Patch Changes

- [[ref]]([ref]) [`b3cf1b327`]([ref]) Thanks a contributor! - Fix imports of images with uppercased file extensions not working

- [[ref]]([ref]) [`b92d066b7`]([ref]) Thanks a contributor! - Fix issue where `renderToFinalDestination` would throw in internal Astro code

## 3.0.9

### Patch Changes

- [[ref]]([ref]) [`7d95bd9ba`]([ref]) Thanks a contributor! - Fixed a case where dynamic imports tried to preload inlined stylesheets.

- [[ref]]([ref]) [`1947ef7a9`]([ref]) Thanks a contributor! - Astro will now skip asset optimization when there is a query in the import. Instead, it will let vite deal with it using plugins.

  ```vue
  <script>
  // This will not return an optimized asset
  import Component from './Component.vue?component';
  </script>
  ```

- [[ref]]([ref]) [`61ad70fdc`]([ref]) Thanks a contributor! - Fixes remote assets caching logic to not use expired assets

- [[ref]]([ref]) [`d2f2a11cd`]([ref]) Thanks a contributor! - Support detecting Bun when logging messages with package manager information.

- [[ref]]([ref]) [`5126c6a40`]([ref]) Thanks a contributor! - Fix missing type for `imageConfig` export from `astro:assets`

- [[ref]]([ref]) [`48ff7855b`]([ref]) Thanks a contributor! - Installing will no longer fail when Sharp can't be installed

- [[ref]]([ref]) [`923a443cb`]([ref]) Thanks a contributor! - Fix markdown page HMR

- [[ref]]([ref]) [`8935b3b46`]([ref]) Thanks a contributor! - Fix scroll position when navigating back from page w/o ViewTransitions

## 3.0.8

### Patch Changes

- [[ref]]([ref]) [`362491b8d`]([ref]) Thanks a contributor! - Properly handle `BEFORE_HYDRATION_SCRIPT` generation, fixing MIME type error on hydration.

- [[ref]]([ref]) [`06e7256b5`]([ref]) Thanks a contributor! - Removed extra curly brace.

## 3.0.7

### Patch Changes

- [[ref]]([ref]) [`c5633434f`]([ref]) Thanks a contributor! - Update `chunkFileNames` to avoid emitting invalid characters

- [[ref]]([ref]) [`405ad9501`]([ref]) Thanks a contributor! - Fix `tsc` complaining about imports of `.astro` files in specific cases

- [[ref]]([ref]) [`6b1e79814`]([ref]) Thanks a contributor! - Added counter to show progress for assets image generation.
  Fixed small unit of measurement error.
- Updated dependencies [[`0ce0720c7`]([ref])]:
  - @astrojs/telemetry@3.0.1

## 3.0.6

### Patch Changes

- [[ref]]([ref]) [`d3a6f9f83`]([ref]) Thanks a contributor! - Sanitize route params for leading and trailing slashes

- [[ref]]([ref]) [`f21599671`]([ref]) Thanks a contributor! - Respect the download attribute in links when using view transitions

## 3.0.5

### Patch Changes

- [[ref]]([ref]) [`5f3a44aee`]([ref]) Thanks a contributor! - Improve `astro info` command formatting, allow users to copy info automatically

- [[ref]]([ref]) [`b21038c19`]([ref]) Thanks a contributor! - Exclude redirects from split entry points

- [[ref]]([ref]) [`7a894eec3`]([ref]) Thanks a contributor! - Prevent View Transition fallback from waiting on looping animations

- [[ref]]([ref]) [`af41b03d0`]([ref]) Thanks a contributor! - Fixes scroll behavior when using View Transitions by enabling `manual` scroll restoration

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`0752cf368`]([ref]) Thanks a contributor! - Prevent React hook call warnings when used with MDX

  When React and MDX are used in the same project, if the MDX integration is added before React, previously you'd get a warning about hook calls.

  This makes it so that the MDX integration's JSX renderer is last in order.

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`d4a6ab733`]([ref]) Thanks a contributor! - Correctly retrieve middleware when using it in SSR environments.

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`d9bd7cf5c`]([ref]) Thanks a contributor! - Fix `tsc` errors inside `astro/components/index.ts`

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`ef37f9e29`]([ref]) Thanks a contributor! - Remove "experimental" text from the image config options, for docs and editor etc. text displayed.

- [[ref]]([ref]) [`ef37f9e29`]([ref]) Thanks a contributor! - Prevent astro check cache issues

  `astro check` hits cache issues in 3.0 causing it never to work on the first try.

- [[ref]]([ref]) [`c32f52a62`]([ref]) Thanks a contributor! - Add useful warning when deprecated options are still used.

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`364d861bd`]([ref]) Thanks a contributor! - Removed automatic flattening of `getStaticPaths` result. `.flatMap` and `.flat` should now be used to ensure that you're returning a flat array.

- [[ref]]([ref]) [`2484dc408`]([ref]) Thanks a contributor! - This import alias is no longer included by default with astro:assets. If you were using this alias with experimental assets, you must convert them to relative file paths, or create your own [import aliases](https://docs.astro.build/en/guides/aliases/).

  ```diff
  ---
  // src/pages/posts/post-1.astro
  - import rocket from '~/assets/rocket.png'
  + import rocket from '../../assets/rocket.png';
  ---
  ```

- [[ref]]([ref]) [`81545197a`]([ref]) Thanks a contributor! - Fixes for the `class:list` directive
  - Previously, `class:list` would occasionally not be merged the `class` prop when passed to Astro components. Now, `class:list` is always converted to a `class` prop (as a string value).
  - Previously, `class:list` diverged from [`clsx`](https://github.com/lukeed/clsx) in a few edge cases. Now, `class:list` uses [`clsx`](https://github.com/lukeed/clsx) directly.
    - `class:list` used to deduplicate matching values, but it no longer does
    - `class:list` used to sort individual values, but it no longer does
    - `class:list` used to support `Set` and other iterables, but it no longer does

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`80f1494cd`]([ref]) Thanks a contributor! - The `build.split` and `build.excludeMiddleware` configuration options are deprecated and have been replaced by options in the adapter config.

  If your config includes the `build.excludeMiddleware` option, replace it with `edgeMiddleware` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import netlify from "@astrojs/netlify/functions";

  export default defineConfig({
       build: {
  -        excludeMiddleware: true
       },
       adapter: netlify({
  +        edgeMiddleware: true
       }),
  });
  ```

  If your config includes the `build.split` option, replace it with `functionPerRoute` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import netlify from "@astrojs/netlify/functions";

  export default defineConfig({
       build: {
  -        split: true
       },
       adapter: netlify({
  +        functionPerRoute: true
       }),
  });
  ```

- [[ref]]([ref]) [`e45f30293`]([ref]) Thanks a contributor! - Change the [View Transition built-in animation](https://docs.astro.build/en/guides/view-transitions/#built-in-animation-directives) options.

  The `transition:animate` value `morph` has been renamed to `initial`. Also, this is no longer the default animation.

  If no `transition:animate` directive is specified, your animations will now default to `fade`.

  Astro also supports a new `transition:animate` value, `none`. This value can be used on a page's `<html>` element to disable animated full-page transitions on an entire page.

- [[ref]]([ref]) [`c0de7a7b0`]([ref]) Thanks a contributor! - Sharp is now the default image service used for `astro:assets`. If you would prefer to still use Squoosh, you can update your config with the following:

  ```ts
  import { defineConfig, squooshImageService } from 'astro/config';

  // https://astro.build/config
  export default defineConfig({
    image: {
      service: squooshImageService(),
    },
  });
  ```

  However, not only do we recommend using Sharp as it is faster and more reliable, it is also highly likely that the Squoosh service will be removed in a future release.

- [[ref]]([ref]) [`3c3100851`]([ref]) Thanks a contributor! - Remove support for `Astro.__renderMarkdown` which is used by `@astrojs/markdown-component`.

  The `<Markdown />` component was deprecated in Astro v1 and is completely removed in v3. This integration must now be removed from your project.

  As an alternative, you can use community packages that provide a similar component like https://github.com/natemoo-re/astro-remote instead.

- [[ref]]([ref]) [`34cb20021`]([ref]) Thanks a contributor! - Remove backwards-compatible kebab-case transform for camelCase CSS variable names passed to the `style` attribute. If you were relying on the kebab-case transform in your styles, make sure to use the camelCase version to prevent missing styles. For example:

  ```astro
  ---
  const myValue = 'red';
  ---

  <!-- input -->
  <div style={{ '--myValue': myValue }}></div>

  <!-- output (before) -->
  <div style="--my-value:var(--myValue);--myValue:red"></div>

  <!-- output (after) -->
  <div style="--myValue:red"></div>
  ```

  ```diff
  <style>
    div {
  -   color: var(--my-value);
  +   color: var(--myValue);
    }
  </style>
  ```

- [[ref]]([ref]) [`be6bbd2c8`]([ref]) Thanks a contributor! - Remove deprecated config option types, deprecated script/style attributes, and deprecated `image` export from `astro:content`

- [[ref]]([ref]) [`7511a4980`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

- [[ref]]([ref]) [`dbc97b121`]([ref]) Thanks a contributor! - Export experimental `dev`, `build`, `preview`, and `sync` APIs from `astro`. These APIs allow you to run Astro's commands programmatically, and replaces the previous entry point that runs the Astro CLI.

  While these APIs are experimental, the inline config parameter is relatively stable without foreseeable changes. However, the returned results of these APIs are more likely to change in the future.

  ```ts
  import { dev, build, preview, sync, type AstroInlineConfig } from 'astro';

  // Inline Astro config object.
  // Provide a path to a configuration file to load or set options directly inline.
  const inlineConfig: AstroInlineConfig = {
    // Inline-specific options...
    configFile: './astro.config.mjs',
    logLevel: 'info',
    // Standard Astro config options...
    site: 'https://example.com',
  };

  // Start the Astro dev server
  const devServer = await dev(inlineConfig);
  await devServer.stop();

  // Build your Astro project
  await build(inlineConfig);

  // Preview your built project
  const previewServer = await preview(inlineConfig);
  await previewServer.stop();

  // Generate types for your Astro project
  await sync(inlineConfig);
  ```

- [[ref]]([ref]) [`7d2f311d4`]([ref]) Thanks a contributor! - Removed support for old syntax of the API routes.

- [[ref]]([ref]) [`68efd4a8b`]([ref]) Thanks a contributor! - Remove exports for `astro/internal/*` and `astro/runtime/server/*` in favour of `astro/runtime/*`. Add new `astro/compiler-runtime` export for compiler-specific runtime code.

  These are exports for Astro's internal API and should not affect your project, but if you do use these entrypoints, you can migrate like below:

  ```diff
  - import 'astro/internal/index.js';
  + import 'astro/runtime/server/index.js';

  - import 'astro/server/index.js';
  + import 'astro/runtime/server/index.js';
  ```

  ```diff
  import { transform } from '@astrojs/compiler';

  const result = await transform(source, {
  - internalURL: 'astro/runtime/server/index.js',
  + internalURL: 'astro/compiler-runtime',
    // ...
  });
  ```

- [[ref]]([ref]) [`7bd1b86f8`]([ref]) Thanks a contributor! - Implements a new scope style strategy called `"attribute"`. When enabled, styles are applied using `data-*` attributes.

  The **default** value of `scopedStyleStrategy` is `"attribute"`.

  If you want to use the previous behaviour, you have to use the `"where"` option:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  +    scopedStyleStrategy: 'where',
  });
  ```

- [[ref]]([ref]) [`519a1c4e8`]([ref]) Thanks a contributor! - Astro's JSX handling has been refactored with better support for each framework.

  Previously, Astro automatically scanned your components to determine which framework-specific transformations should be used. In practice, supporting advanced features like Fast Refresh with this approach proved difficult.

  Now, Astro determines which framework to use with `include` and `exclude` config options where you can specify files and folders on a per-framework basis. When using multiple JSX frameworks in the same project, users should manually control which files belong to each framework using the `include` and `exclude` options.

  ```js
  export default defineConfig({
    // The `include` config is only needed in projects that use multiple JSX frameworks;
    // if only using one no extra config is needed.
    integrations: [
      preact({
        include: ['**/preact/*'],
      }),
      react({
        include: ['**/react/*'],
      }),
      solid({
        include: ['**/solid/*'],
      }),
    ],
  });
  ```

- [[ref]]([ref]) [`5208a3c8f`]([ref]) Thanks a contributor! - Removed duplicate `astro/dist/jsx` export. Please use the `astro/jsx` export instead

- [[ref]]([ref]) [`84af8ed9d`]([ref]) Thanks a contributor! - Remove MDX plugin re-ordering hack

- [[ref]]([ref]) [`f003e7364`]([ref]) Thanks a contributor! - The scoped hash created by the Astro compiler is now **lowercase**.

- [[ref]]([ref]) [`0f637c71e`]([ref]) Thanks a contributor! - The value of `import.meta.env.BASE_URL`, which is derived from the `base` option, will no longer have a trailing slash added by default or when `trailingSlash: "ignore"` is set. The existing behavior of `base` in combination with `trailingSlash: "always"` or `trailingSlash: "never"` is unchanged.

  If your `base` already has a trailing slash, no change is needed.

  If your `base` does not have a trailing slash, add one to preserve the previous behaviour:

  ```diff
  // astro.config.mjs
  - base: 'my-base',
  + base: 'my-base/',
  ```

- [[ref]]([ref]) [`8a5b0c1f3`]([ref]) Thanks a contributor! - Astro is smarter about CSS! Small stylesheets are now inlined by default, and no longer incur the cost of additional requests to your server. Your visitors will have to wait less before they see your pages, especially those in remote locations or in a subway.

  This may not be news to you if you had opted-in via the `build.inlineStylesheets` configuration. Stabilized in Astro 2.6 and set to "auto" by default for Starlight, this configuration allows you to reduce the number of requests for stylesheets by inlining them into <style> tags. The new default is "auto", which selects assets smaller than 4kB and includes them in the initial response.

  To go back to the previous default behavior, change `build.inlineStylesheets` to "never".

  ```ts
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    build: {
      inlineStylesheets: 'never',
    },
  });
  ```

- [[ref]]([ref]) [`148e61d24`]([ref]) Thanks a contributor! - Reduced the amount of polyfills provided by Astro. Astro will no longer provide (no-op) polyfills for several web apis such as HTMLElement, Image or Document. If you need access to those APIs on the server, we recommend using more proper polyfills available on npm.

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

- [[ref]]([ref]) [`96beb883a`]([ref]) Thanks a contributor! - Update `tsconfig.json` presets with `moduleResolution: 'bundler'` and other new options from TypeScript 5.0. Astro now assumes that you use TypeScript 5.0 (March 2023), or that your editor includes it, ex: VS Code 1.77

- [[ref]]([ref]) [`997a0db8a`]([ref]) Thanks a contributor! - The `astro check` command now requires an external package `@astrojs/check` and an install of `typescript` in your project. This was done in order to make the main `astro` package smaller and give more flexibility to users in regard to the version of TypeScript they use.

- [[ref]]([ref]) [`80f1494cd`]([ref]) Thanks a contributor! - The `build.split` and `build.excludeMiddleware` configuration options are deprecated and have been replaced by options in the adapter config.

  If your config includes the `build.excludeMiddleware` option, replace it with `edgeMiddleware` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import vercel from "@astrojs/vercel/serverless";

  export default defineConfig({
       build: {
  -        excludeMiddleware: true
       },
       adapter: vercel({
  +        edgeMiddleware: true
       }),
  });
  ```

  If your config includes the `build.split` option, replace it with `functionPerRoute` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import vercel from "@astrojs/vercel/serverless";

  export default defineConfig({
       build: {
  -        split: true
       },
       adapter: vercel({
  +        functionPerRoute: true
       }),
  });
  ```

- [[ref]]([ref]) [`0f0625504`]([ref]) Thanks a contributor! - Lowercase names for endpoint functions are now deprecated.

  Rename functions to their uppercase equivalent:

  ```diff
  - export function get() {
  + export function GET() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  - export function post() {
  + export function POST() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  - export function put() {
  + export function PUT() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  - export function all() {
  + export function ALL() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  // you can use the whole word "DELETE"
  - export function del() {
  + export function DELETE() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }
  ```

- [[ref]]([ref]) [`e1ae56e72`]([ref]) Thanks a contributor! - Astro.cookies.get(key) returns undefined if cookie doesn't exist

  With this change, Astro.cookies.get(key) no longer always returns a `AstroCookie` object. Instead it now returns `undefined` if the cookie does not exist.

  You should update your code if you assume that all calls to `get()` return a value. When using with `has()` you still need to assert the value, like so:

  ```astro
  ---
  if (Astro.cookies.has(id)) {
    const id = Astro.cookies.get(id)!;
  }
  ---
  ```

- [[ref]]([ref]) [`f32d093a2`]([ref]) Thanks a contributor! - The property `compressHTML` is now `true` by default. Setting this value to `true` is no longer required.

  If you do not want to minify your HTML output, you must set this value to `false` in `astro.config.mjs`.

  ```diff
  import {defineConfig} from "astro/config";
  export default defineConfig({
  +  compressHTML: false
  })
  ```

- [[ref]]([ref]) [`f01eb585e`]([ref]) Thanks a contributor! - Astro's default port when running the dev or preview server is now `4321`.

  This will reduce conflicts with ports used by other tools.

- [[ref]]([ref]) [`b76c166bd`]([ref]) Thanks a contributor! - `astro:assets` is now enabled by default. If you were previously using the `experimental.assets` flag, please remove it from your config. Also note that the previous `@astrojs/image` integration is incompatible, and must be removed.

  This also brings two important changes to using images in Astro:
  - New ESM shape: importing an image will now return an object with different properties describing the image such as its path, format and dimensions. This is a breaking change and may require you to update your existing images.
  - In Markdown, MDX, and Markdoc, the `![]()` syntax will now resolve relative images located anywhere in your project in addition to remote images and images stored in the `public/` folder. This notably unlocks storing images next to your content.

  Please see our existing [Assets page in Docs](https://docs.astro.build/en/guides/assets/) for more information about using `astro:assets`.

- [[ref]]([ref]) [`32669cd47`]([ref]) Thanks a contributor! - Remove MDX special `components` export handling

### Minor Changes

- [[ref]]([ref]) [`cd2d7e769`]([ref]) Thanks a contributor! - Introduced the concept of feature map. A feature map is a list of features that are built-in in Astro, and an Adapter
  can tell Astro if it can support it.

  ```ts
  import { AstroIntegration } from './astro';

  function myIntegration(): AstroIntegration {
    return {
      name: 'astro-awesome-list',
      // new feature map
      supportedAstroFeatures: {
        hybridOutput: 'experimental',
        staticOutput: 'stable',
        serverOutput: 'stable',
        assets: {
          supportKind: 'stable',
          isSharpCompatible: false,
          isSquooshCompatible: false,
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`44f7a2872`]([ref]) Thanks a contributor! - View Transitions unflagged

  View Transition support in Astro is now unflagged. For those who have used the experimental feature you can remove the flag in your Astro config:

  ```diff
  import { defineConfig } from 'astro'

  export default defineConfig({
  -  experimental: {
  -    viewTransitions: true,
  -  }
  })
  ```

  After removing this flag, please also consult the specific [upgrade to v3.0 advice](https://docs.astro.build/en/guides/view-transitions/#upgrade-to-v30-from-v2x) as some API features have changed and you may have breaking changes with your existing view transitions.

  See the [View Transitions guide](https://docs.astro.build/en/guides/view-transitions/) to learn how to use the API.

- [[ref]]([ref]) [`ea7ff5177`]([ref]) Thanks a contributor! - `astro:`namespace aliases for middleware and components

  This adds aliases of `astro:middleware` and `astro:components` for the middleware and components modules. This is to make our documentation consistent between are various modules, where some are virtual modules and others are not. Going forward new built-in modules will use this namespace.

- [[ref]]([ref]) [`036388f66`]([ref]) Thanks a contributor! - Integrations can now log messages using Astro’s built-in logger.

  The logger is available to all hooks as an additional parameter:

  ```ts
  import { AstroIntegration } from './astro';

  // integration.js
  export function myIntegration(): AstroIntegration {
    return {
      name: 'my-integration',
      hooks: {
        'astro:config:done': ({ logger }) => {
          logger.info('Configure integration...');
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`a8f35777e`]([ref]) Thanks a contributor! - Finalize View Transition event names

- [[ref]]([ref]) [`866ed4098`]([ref]) Thanks a contributor! - Add a new `astro/errors` module. Developers can import `AstroUserError`, and provide a `message` and an optional `hint`

### Patch Changes

- [[ref]]([ref]) [`db39206cb`]([ref]) Thanks a contributor! - Use `undici` for File changeset for Node 16 compatibility

- [[ref]]([ref]) [`adf9fccfd`]([ref]) Thanks a contributor! - Do not throw Error when users pass an object with a "type" property

- [[ref]]([ref]) [`0c7b42dc6`]([ref]) Thanks a contributor! - Update telemetry notice

- [[ref]]([ref]) [`46c4c0e05`]([ref]) Thanks a contributor! - Adds a link to the error reference in the CLI when an error occurs

- [[ref]]([ref]) [`c2c71d90c`]([ref]) Thanks a contributor! - Update error message when Sharp couldn't be found (tends to happen on pnpm notably)

- [[ref]]([ref]) [`65c354969`]([ref]) Thanks a contributor! - Call `astro sync` once before calling `astro check`

- [[ref]]([ref]) [`a824863ab`]([ref]) Thanks a contributor! - Use .js to import logger

- [[ref]]([ref]) [`1048aca55`]([ref]) Thanks a contributor! - Fix, lazily initialize ResponseWithEncoding

- [[ref]]([ref]) [`9e021a91c`]([ref]) Thanks a contributor! - Add a type param to AstroGlobal to type params. This will eventually be used automatically by our tooling to provide typing and completions for `Astro.params`

- [[ref]]([ref]) [`c37632a20`]([ref]) Thanks a contributor! - Specify `data-astro-reload` (no value) on an anchor element to force the browser to ignore view transitions and fall back to default loading.

  This is helpful when navigating to documents that have different content-types, e.g. application/pdf, where you want to use the build in viewer of the browser.
  Example: `<a href='/my.pdf' data-astro-reload>...</a>`

- [[ref]]([ref]) [`acf652fc1`]([ref]) Thanks a contributor! - The scrollend mechanism is a better way to record the scroll position compared to throttling, so we now use it whenever a browser supports it.

- [[ref]]([ref]) [`42785c7b7`]([ref]) Thanks a contributor! - Improve fidelity of time stats when running `astro build`

- [[ref]]([ref]) [`8450379db`]([ref]) Thanks a contributor! - Fix `image.service` requiring to be set manually when `image.domains` or `image.remotePatterns` was assigned a value

- [[ref]]([ref]) [`2540feedb`]([ref]) Thanks a contributor! - Reimplement [ref] to correctly emit pre-rendered pages now that `build.split` is deprecated and this configuration has been moved to `functionPerRoute` inside the adapter.

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Fire `astro:unmount` event when island is disconnected

- [[ref]]([ref]) [`2ae9d37f0`]([ref]) Thanks a contributor! - Open to configured `base` when `astro dev --open` runs

- [[ref]]([ref]) [`70f34f5a3`]([ref]) Thanks a contributor! - Remove StreamingCompatibleResponse polyfill

- [[ref]]([ref]) [`ffc9e2d3d`]([ref]) Thanks a contributor! - Paginate will now return exact types instead of a naive Record

- [[ref]]([ref]) [`732111cdc`]([ref]) Thanks a contributor! - Deprecate the `markdown.drafts` configuration option.

  If you'd like to create draft pages that are visible in dev but not in production, you can [migrate to content collections](https://docs.astro.build/en/guides/content-collections/#migrating-from-file-based-routing) and [manually filter out pages](https://docs.astro.build/en/guides/content-collections/#filtering-collection-queries) with the `draft: true` frontmatter property instead.

- [[ref]]([ref]) [`33b8910cf`]([ref]) Thanks a contributor! - On back navigation only animate view transitions that were animated going forward.

- [[ref]]([ref]) [`632579dc2`]([ref]) Thanks a contributor! - Prevent bundling sharp as it errors in runtime

- [[ref]]([ref]) [`3674584e0`]([ref]) Thanks a contributor! - Fix `astro check` not finding the `@astrojs/check` package

- [[ref]]([ref]) [`1db4e92c1`]([ref]) Thanks a contributor! - Allow fallback animations on html element

- [[ref]]([ref]) [`e7f872e91`]([ref]) Thanks a contributor! - Prevent ViewTransition script from being added by mistake

- [[ref]]([ref]) [`16f09dfff`]([ref]) Thanks a contributor! - Fix video persistence regression

- [[ref]]([ref]) [`4477bb41c`]([ref]) Thanks a contributor! - Update Astro types to reflect that compress defaults to true

- [[ref]]([ref]) [`55c10d1d5`]([ref]) Thanks a contributor! - Automatically update user's env.d.ts with the proper types to help out migrating away from assets being experimental

- [[ref]]([ref]) [`3e834293d`]([ref]) Thanks a contributor! - Add some polyfills for Stackblitz until they support Node 18. Running Astro on Node 16 is still not officially supported, however.

- [[ref]]([ref]) [`a87cbe400`]([ref]) Thanks a contributor! - fix: reinsert attribute to specify direction of ViewTransition (forward / back)

- [[ref]]([ref]) [`767eb6866`]([ref]) Thanks a contributor! - Deprecate returning simple objects from endpoints. Endpoints should only return a `Response`.

  To return a result with a custom encoding not supported by a `Response`, you can use the `ResponseWithEncoding` utility class instead.

  Before:

  ```ts
  export function GET() {
    return {
      body: '...',
      encoding: 'binary',
    };
  }
  ```

  After:

  ```ts
  export function GET({ ResponseWithEncoding }) {
    return new ResponseWithEncoding('...', undefined, 'binary');
  }
  ```

- Updated dependencies [[`d0679a666`]([ref]), [`2aa6d8ace`]([ref]), [`0c7b42dc6`]([ref]), [`6011d52d3`]([ref]), [`e79e3779d`]([ref]), [`3e834293d`]([ref]), [`b675acb2a`]([ref])]:
  - @astrojs/telemetry@3.0.0
  - @astrojs/internal-helpers@0.2.0
  - @astrojs/markdown-remark@3.0.0

## 3.0.0-rc.11

### Patch Changes

- [[ref]]([ref]) [`16f09dfff`]([ref]) Thanks a contributor! - Fix video persistence regression

## 3.0.0-rc.10

### Patch Changes

- [[ref]]([ref]) [`8450379db`]([ref]) Thanks a contributor! - Fix `image.service` requiring to be set manually when `image.domains` or `image.remotePatterns` was assigned a value

- [[ref]]([ref]) [`e7f872e91`]([ref]) Thanks a contributor! - Prevent ViewTransition script from being added by mistake

## 3.0.0-rc.9

### Patch Changes

- [[ref]]([ref]) [`0c7b42dc6`]([ref]) Thanks a contributor! - Update telemetry notice

- [[ref]]([ref]) [`9e021a91c`]([ref]) Thanks a contributor! - Add a type param to AstroGlobal to type params. This will eventually be used automatically by our tooling to provide typing and completions for `Astro.params`

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Fire `astro:unmount` event when island is disconnected

- [[ref]]([ref]) [`1db4e92c1`]([ref]) Thanks a contributor! - Allow fallback animations on html element

- Updated dependencies [[`0c7b42dc6`]([ref])]:
  - @astrojs/telemetry@3.0.0-rc.4

## 3.0.0-rc.8

### Patch Changes

- [[ref]]([ref]) [`46c4c0e05`]([ref]) Thanks a contributor! - Adds a link to the error reference in the CLI when an error occurs

- [[ref]]([ref]) [`1048aca55`]([ref]) Thanks a contributor! - Fix, lazily initialize ResponseWithEncoding

- [[ref]]([ref]) [`ffc9e2d3d`]([ref]) Thanks a contributor! - Paginate will now return exact types instead of a naive Record

- [[ref]]([ref]) [`3674584e0`]([ref]) Thanks a contributor! - Fix `astro check` not finding the `@astrojs/check` package

## 3.0.0-rc.7

### Patch Changes

- [[ref]]([ref]) [`a824863ab`]([ref]) Thanks a contributor! - Use .js to import logger

## 3.0.0-rc.6

### Major Changes

- [[ref]]([ref]) [`e45f30293`]([ref]) Thanks a contributor! - Change the [View Transition built-in animation](https://docs.astro.build/en/guides/view-transitions/#built-in-animation-directives) options.

  The `transition:animate` value `morph` has been renamed to `initial`. Also, this is no longer the default animation.

  If no `transition:animate` directive is specified, your animations will now default to `fade`.

  Astro also supports a new `transition:animate` value, `none`. This value can be used on a page's `<html>` element to disable animated full-page transitions on an entire page.

### Minor Changes

- [[ref]]([ref]) [`44f7a2872`]([ref]) Thanks a contributor! - View Transitions unflagged

  View Transition support in Astro is now unflagged. For those who have used the experimental feature you can remove the flag in your Astro config:

  ```diff
  import { defineConfig } from 'astro'

  export default defineConfig({
  -  experimental: {
  -    viewTransitions: true,
  -  }
  })
  ```

  After removing this flag, please also consult the specific [upgrade to v3.0 advice](https://docs.astro.build/en/guides/view-transitions/#upgrade-to-v30-from-v2x) as some API features have changed and you may have breaking changes with your existing view transitions.

  See the [View Transitions guide](https://docs.astro.build/en/guides/view-transitions/) to learn how to use the API.

- [[ref]]([ref]) [`a8f35777e`]([ref]) Thanks a contributor! - Finalize View Transition event names

### Patch Changes

- [[ref]]([ref]) [`c37632a20`]([ref]) Thanks a contributor! - Specify `data-astro-reload` (no value) on an anchor element to force the browser to ignore view transitions and fall back to default loading.

  This is helpful when navigating to documents that have different content-types, e.g. application/pdf, where you want to use the build in viewer of the browser.
  Example: `<a href='/my.pdf' data-astro-reload>...</a>`

- [[ref]]([ref]) [`acf652fc1`]([ref]) Thanks a contributor! - The scrollend mechanism is a better way to record the scroll position compared to throttling, so we now use it whenever a browser supports it.

- [[ref]]([ref]) [`632579dc2`]([ref]) Thanks a contributor! - Prevent bundling sharp as it errors in runtime

- [[ref]]([ref]) [`55c10d1d5`]([ref]) Thanks a contributor! - Automatically update user's env.d.ts with the proper types to help out migrating away from assets being experimental

## 3.0.0-rc.5

### Major Changes

- [[ref]]([ref]) [`81545197a`]([ref]) Thanks a contributor! - Fixes for the `class:list` directive
  - Previously, `class:list` would occasionally not be merged the `class` prop when passed to Astro components. Now, `class:list` is always converted to a `class` prop (as a string value).
  - Previously, `class:list` diverged from [`clsx`](https://github.com/lukeed/clsx) in a few edge cases. Now, `class:list` uses [`clsx`](https://github.com/lukeed/clsx) directly.
    - `class:list` used to deduplicate matching values, but it no longer does
    - `class:list` used to sort individual values, but it no longer does
    - `class:list` used to support `Set` and other iterables, but it no longer does

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`be6bbd2c8`]([ref]) Thanks a contributor! - Remove deprecated config option types, deprecated script/style attributes, and deprecated `image` export from `astro:content`

- [[ref]]([ref]) [`f003e7364`]([ref]) Thanks a contributor! - The scoped hash created by the Astro compiler is now **lowercase**.

- [[ref]]([ref]) [`e79e3779d`]([ref]) Thanks a contributor! - Remove pre-shiki v0.14 theme names for compatibility. Please rename to the new theme names to migrate:
  - `material-darker` -> `material-theme-darker`
  - `material-default` -> `material-theme`
  - `material-lighter` -> `material-theme-lighter`
  - `material-ocean` -> `material-theme-ocean`
  - `material-palenight` -> `material-theme-palenight`

### Patch Changes

- [[ref]]([ref]) [`adf9fccfd`]([ref]) Thanks a contributor! - Do not throw Error when users pass an object with a "type" property

- [[ref]]([ref]) [`582132328`]([ref]) Thanks a contributor! - Displays a new config error if `outDir` is placed within `publicDir`.

- [[ref]]([ref]) [`42785c7b7`]([ref]) Thanks a contributor! - Improve fidelity of time stats when running `astro build`

- [[ref]]([ref]) [`95120efbe`]([ref]) Thanks a contributor! - Fix missing type for `imageConfig` export from `astro:assets`

- [[ref]]([ref]) [`2ae9d37f0`]([ref]) Thanks a contributor! - Open to configured `base` when `astro dev --open` runs

- [[ref]]([ref]) [`732111cdc`]([ref]) Thanks a contributor! - Deprecate the `markdown.drafts` configuration option.

  If you'd like to create draft pages that are visible in dev but not in production, you can [migrate to content collections](https://docs.astro.build/en/guides/content-collections/#migrating-from-file-based-routing) and [manually filter out pages](https://docs.astro.build/en/guides/content-collections/#filtering-collection-queries) with the `draft: true` frontmatter property instead.

- [[ref]]([ref]) [`33b8910cf`]([ref]) Thanks a contributor! - On back navigation only animate view transitions that were animated going forward.

- [[ref]]([ref]) [`179796405`]([ref]) Thanks a contributor! - Make typing of `defineCollection` more permissive to support advanced union and intersection types

- [[ref]]([ref]) [`a87cbe400`]([ref]) Thanks a contributor! - fix: reinsert attribute to specify direction of ViewTransition (forward / back)

- [[ref]]([ref]) [`767eb6866`]([ref]) Thanks a contributor! - Deprecate returning simple objects from endpoints. Endpoints should only return a `Response`.

  To return a result with a custom encoding not supported by a `Response`, you can use the `ResponseWithEncoding` utility class instead.

  Before:

  ```ts
  export function GET() {
    return {
      body: '...',
      encoding: 'binary',
    };
  }
  ```

  After:

  ```ts
  export function GET({ ResponseWithEncoding }) {
    return new ResponseWithEncoding('...', undefined, 'binary');
  }
  ```

- Updated dependencies [[`6011d52d3`]([ref]), [`e79e3779d`]([ref])]:
  - @astrojs/markdown-remark@3.0.0-rc.1
  - @astrojs/telemetry@3.0.0-rc.3
  - @astrojs/internal-helpers@0.2.0-rc.2

## 3.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`db39206cb`]([ref]) Thanks a contributor! - Use `undici` for File changeset for Node 16 compatibility

## 3.0.0-beta.3

### Major Changes

- [[ref]]([ref]) [`2484dc408`]([ref]) Thanks a contributor! - This import alias is no longer included by default with astro:assets. If you were using this alias with experimental assets, you must convert them to relative file paths, or create your own [import aliases](https://docs.astro.build/en/guides/aliases/).

  ```diff
  ---
  // src/pages/posts/post-1.astro
  - import rocket from '~/assets/rocket.png'
  + import rocket from '../../assets/rocket.png';
  ---
  ```

- [[ref]]([ref]) [`dbc97b121`]([ref]) Thanks a contributor! - Export experimental `dev`, `build`, `preview`, and `sync` APIs from `astro`. These APIs allow you to run Astro's commands programmatically, and replaces the previous entry point that runs the Astro CLI.

  While these APIs are experimental, the inline config parameter is relatively stable without foreseeable changes. However, the returned results of these APIs are more likely to change in the future.

  ```ts
  import { dev, build, preview, sync, type AstroInlineConfig } from 'astro';

  // Inline Astro config object.
  // Provide a path to a configuration file to load or set options directly inline.
  const inlineConfig: AstroInlineConfig = {
    // Inline-specific options...
    configFile: './astro.config.mjs',
    logLevel: 'info',
    // Standard Astro config options...
    site: 'https://example.com',
  };

  // Start the Astro dev server
  const devServer = await dev(inlineConfig);
  await devServer.stop();

  // Build your Astro project
  await build(inlineConfig);

  // Preview your built project
  const previewServer = await preview(inlineConfig);
  await previewServer.stop();

  // Generate types for your Astro project
  await sync(inlineConfig);
  ```

- [[ref]]([ref]) [`68efd4a8b`]([ref]) Thanks a contributor! - Remove exports for `astro/internal/*` and `astro/runtime/server/*` in favour of `astro/runtime/*`. Add new `astro/compiler-runtime` export for compiler-specific runtime code.

  These are exports for Astro's internal API and should not affect your project, but if you do use these entrypoints, you can migrate like below:

  ```diff
  - import 'astro/internal/index.js';
  + import 'astro/runtime/server/index.js';

  - import 'astro/server/index.js';
  + import 'astro/runtime/server/index.js';
  ```

  ```diff
  import { transform } from '@astrojs/compiler';

  const result = await transform(source, {
  - internalURL: 'astro/runtime/server/index.js',
  + internalURL: 'astro/compiler-runtime',
    // ...
  });
  ```

- [[ref]]([ref]) [`5208a3c8f`]([ref]) Thanks a contributor! - Removed duplicate `astro/dist/jsx` export. Please use the `astro/jsx` export instead

- [[ref]]([ref]) [`8a5b0c1f3`]([ref]) Thanks a contributor! - Astro is smarter about CSS! Small stylesheets are now inlined by default, and no longer incur the cost of additional requests to your server. Your visitors will have to wait less before they see your pages, especially those in remote locations or in a subway.

  This may not be news to you if you had opted-in via the `build.inlineStylesheets` configuration. Stabilized in Astro 2.6 and set to "auto" by default for Starlight, this configuration allows you to reduce the number of requests for stylesheets by inlining them into <style> tags. The new default is "auto", which selects assets smaller than 4kB and includes them in the initial response.

  To go back to the previous default behavior, change `build.inlineStylesheets` to "never".

  ```ts
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    build: {
      inlineStylesheets: 'never',
    },
  });
  ```

- [[ref]]([ref]) [`b76c166bd`]([ref]) Thanks a contributor! - `astro:assets` is now enabled by default. If you were previously using the `experimental.assets` flag, please remove it from your config. Also note that the previous `@astrojs/image` integration is incompatible, and must be removed.

  This also brings two important changes to using images in Astro:
  - New ESM shape: importing an image will now return an object with different properties describing the image such as its path, format and dimensions. This is a breaking change and may require you to update your existing images.
  - In Markdown, MDX, and Markdoc, the `![]()` syntax will now resolve relative images located anywhere in your project in addition to remote images and images stored in the `public/` folder. This notably unlocks storing images next to your content.

  Please see our existing [Assets page in Docs](https://docs.astro.build/en/guides/assets/) for more information about using `astro:assets`.

### Minor Changes

- [[ref]]([ref]) [`ea7ff5177`]([ref]) Thanks a contributor! - `astro:`namespace aliases for middleware and components

  This adds aliases of `astro:middleware` and `astro:components` for the middleware and components modules. This is to make our documentation consistent between are various modules, where some are virtual modules and others are not. Going forward new built-in modules will use this namespace.

### Patch Changes

- [[ref]]([ref]) [`c2c71d90c`]([ref]) Thanks a contributor! - Update error message when Sharp couldn't be found (tends to happen on pnpm notably)

- [[ref]]([ref]) [`7177f7579`]([ref]) Thanks a contributor! - Ensure dotfiles are cleaned during static builds

- [[ref]]([ref]) [`097a8e4e9`]([ref]) Thanks a contributor! - Fix a handful of edge cases with prerendered 404/500 pages

- [[ref]]([ref]) [`2540feedb`]([ref]) Thanks a contributor! - Reimplement [ref] to correctly emit pre-rendered pages now that `build.split` is deprecated and this configuration has been moved to `functionPerRoute` inside the adapter.

- [[ref]]([ref]) [`0e0fa605d`]([ref]) Thanks a contributor! - ViewTransition: bug fix for lost scroll position in browser history

- [[ref]]([ref]) [`d6b494376`]([ref]) Thanks a contributor! - Added support for optimizing remote images from authorized sources when using `astro:assets`. This comes with two new parameters to specify which domains (`image.domains`) and host patterns (`image.remotePatterns`) are authorized for remote images.

  For example, the following configuration will only allow remote images from `astro.build` to be optimized:

  ```ts
  // astro.config.mjs
  export default defineConfig({
    image: {
      domains: ['astro.build'],
    },
  });
  ```

  The following configuration will only allow remote images from HTTPS hosts:

  ```ts
  // astro.config.mjs
  export default defineConfig({
    image: {
      remotePatterns: [{ protocol: 'https' }],
    },
  });
  ```

- [[ref]]([ref]) [`4477bb41c`]([ref]) Thanks a contributor! - Update Astro types to reflect that compress defaults to true

- [[ref]]([ref]) [`3e834293d`]([ref]) Thanks a contributor! - Add some polyfills for Stackblitz until they support Node 18. Running Astro on Node 16 is still not officially supported, however.

- Updated dependencies [[`3e834293d`]([ref])]:
  - @astrojs/telemetry@3.0.0-beta.2

## 3.0.0-beta.2

### Patch Changes

- Updated dependencies [[`2aa6d8ace`]([ref])]:
  - @astrojs/internal-helpers@0.2.0-beta.1

## 3.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`3c3100851`]([ref]) Thanks a contributor! - Remove support for `Astro.__renderMarkdown` which is used by `@astrojs/markdown-component`.

  The `<Markdown />` component was deprecated in Astro v1 and is completely removed in v3. This integration must now be removed from your project.

  As an alternative, you can use community packages that provide a similar component like https://github.com/natemoo-re/astro-remote instead.

- [[ref]]([ref]) [`34cb20021`]([ref]) Thanks a contributor! - Remove backwards-compatible kebab-case transform for camelCase CSS variable names passed to the `style` attribute. If you were relying on the kebab-case transform in your styles, make sure to use the camelCase version to prevent missing styles. For example:

  ```astro
  ---
  const myValue = 'red';
  ---

  <!-- input -->
  <div style={{ '--myValue': myValue }}></div>

  <!-- output (before) -->
  <div style="--my-value:var(--myValue);--myValue:red"></div>

  <!-- output (after) -->
  <div style="--myValue:red"></div>
  ```

  ```diff
  <style>
    div {
  -   color: var(--my-value);
  +   color: var(--myValue);
    }
  </style>
  ```

- [[ref]]([ref]) [`7bd1b86f8`]([ref]) Thanks a contributor! - Implements a new scope style strategy called `"attribute"`. When enabled, styles are applied using `data-*` attributes.

  The **default** value of `scopedStyleStrategy` is `"attribute"`.

  If you want to use the previous behaviour, you have to use the `"where"` option:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  +    scopedStyleStrategy: 'where',
  });
  ```

- [[ref]]([ref]) [`519a1c4e8`]([ref]) Thanks a contributor! - Astro's JSX handling has been refactored with better support for each framework.

  Previously, Astro automatically scanned your components to determine which framework-specific transformations should be used. In practice, supporting advanced features like Fast Refresh with this approach proved difficult.

  Now, Astro determines which framework to use with `include` and `exclude` config options where you can specify files and folders on a per-framework basis. When using multiple JSX frameworks in the same project, users should manually control which files belong to each framework using the `include` and `exclude` options.

  ```js
  export default defineConfig({
    // The `include` config is only needed in projects that use multiple JSX frameworks;
    // if only using one no extra config is needed.
    integrations: [
      preact({
        include: ['**/preact/*'],
      }),
      react({
        include: ['**/react/*'],
      }),
      solid({
        include: ['**/solid/*'],
      }),
    ],
  });
  ```

- [[ref]]([ref]) [`0f637c71e`]([ref]) Thanks a contributor! - The value of `import.meta.env.BASE_URL`, which is derived from the `base` option, will no longer have a trailing slash added by default or when `trailingSlash: "ignore"` is set. The existing behavior of `base` in combination with `trailingSlash: "always"` or `trailingSlash: "never"` is unchanged.

  If your `base` already has a trailing slash, no change is needed.

  If your `base` does not have a trailing slash, add one to preserve the previous behaviour:

  ```diff
  // astro.config.mjs
  - base: 'my-base',
  + base: 'my-base/',
  ```

### Minor Changes

- [[ref]]([ref]) [`866ed4098`]([ref]) Thanks a contributor! - Add a new `astro/errors` module. Developers can import `AstroUserError`, and provide a `message` and an optional `hint`

### Patch Changes

- [[ref]]([ref]) [`65c354969`]([ref]) Thanks a contributor! - Call `astro sync` once before calling `astro check`

- [[ref]]([ref]) [`70f34f5a3`]([ref]) Thanks a contributor! - Remove StreamingCompatibleResponse polyfill

- [[ref]]([ref]) [`5b1e39ef6`]([ref]) Thanks a contributor! - Move hoisted script analysis optimization behind the `experimental.optimizeHoistedScript` option

- Updated dependencies [[`b675acb2a`]([ref])]:
  - @astrojs/telemetry@3.0.0-beta.1

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [`76ddef19c`]([ref]) Thanks a contributor! - Removed automatic flattening of `getStaticPaths` result. `.flatMap` and `.flat` should now be used to ensure that you're returning a flat array.

- [`3fdf509b2`]([ref]) Thanks a contributor! - The `build.split` and `build.excludeMiddleware` configuration options are deprecated and have been replaced by options in the adapter config.

  If your config includes the `build.excludeMiddleware` option, replace it with `edgeMiddleware` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import netlify from "@astrojs/netlify/functions";

  export default defineConfig({
       build: {
  -        excludeMiddleware: true
       },
       adapter: netlify({
  +        edgeMiddleware: true
       }),
  });
  ```

  If your config includes the `build.split` option, replace it with `functionPerRoute` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import netlify from "@astrojs/netlify/functions";

  export default defineConfig({
       build: {
  -        split: true
       },
       adapter: netlify({
  +        functionPerRoute: true
       }),
  });
  ```

- [`2f951cd40`]([ref]) Thanks a contributor! - Sharp is now the default image service used for `astro:assets`. If you would prefer to still use Squoosh, you can update your config with the following:

  ```ts
  import { defineConfig, squooshImageService } from 'astro/config';

  // https://astro.build/config
  export default defineConfig({
    image: {
      service: squooshImageService(),
    },
  });
  ```

  However, not only do we recommend using Sharp as it is faster and more reliable, it is also highly likely that the Squoosh service will be removed in a future release.

- [`c022a4217`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

- [`67becaa58`]([ref]) Thanks a contributor! - Removed support for old syntax of the API routes.

- [`dfc2d93e3`]([ref]) Thanks a contributor! - Remove MDX plugin re-ordering hack

- [`3dc1ca2fa`]([ref]) Thanks a contributor! - Reduced the amount of polyfills provided by Astro. Astro will no longer provide (no-op) polyfills for several web apis such as HTMLElement, Image or Document. If you need access to those APIs on the server, we recommend using more proper polyfills available on npm.

- [`1be84dfee`]([ref]) Thanks a contributor! - Update `tsconfig.json` presets with `moduleResolution: 'bundler'` and other new options from TypeScript 5.0. Astro now assumes that you use TypeScript 5.0 (March 2023), or that your editor includes it, ex: VS Code 1.77

- [`35f01df79`]([ref]) Thanks a contributor! - The `astro check` command now requires an external package `@astrojs/check` and an install of `typescript` in your project. This was done in order to make the main `astro` package smaller and give more flexibility to users in regard to the version of TypeScript they use.

- [`3fdf509b2`]([ref]) Thanks a contributor! - The `build.split` and `build.excludeMiddleware` configuration options are deprecated and have been replaced by options in the adapter config.

  If your config includes the `build.excludeMiddleware` option, replace it with `edgeMiddleware` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import vercel from "@astrojs/vercel/serverless";

  export default defineConfig({
       build: {
  -        excludeMiddleware: true
       },
       adapter: vercel({
  +        edgeMiddleware: true
       }),
  });
  ```

  If your config includes the `build.split` option, replace it with `functionPerRoute` in your adapter options:

  ```diff
  import { defineConfig } from "astro/config";
  import vercel from "@astrojs/vercel/serverless";

  export default defineConfig({
       build: {
  -        split: true
       },
       adapter: vercel({
  +        functionPerRoute: true
       }),
  });
  ```

- [`78de801f2`]([ref]) Thanks a contributor! - Lowercase names for endpoint functions are now deprecated.

  Rename functions to their uppercase equivalent:

  ```diff
  - export function get() {
  + export function GET() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  - export function post() {
  + export function POST() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  - export function put() {
  + export function PUT() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  - export function all() {
  + export function ALL() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }

  // you can use the whole word "DELETE"
  - export function del() {
  + export function DELETE() {
      return new Response(JSON.stringify({ "title": "Bob's blog" }));
  }
  ```

- [`59d6e569f`]([ref]) Thanks a contributor! - Astro.cookies.get(key) returns undefined if cookie doesn't exist

  With this change, Astro.cookies.get(key) no longer always returns a `AstroCookie` object. Instead it now returns `undefined` if the cookie does not exist.

  You should update your code if you assume that all calls to `get()` return a value. When using with `has()` you still need to assert the value, like so:

  ```astro
  ---
  if (Astro.cookies.has(id)) {
    const id = Astro.cookies.get(id)!;
  }
  ---
  ```

- [`7723c4cc9`]([ref]) Thanks a contributor! - The property `compressHTML` is now `true` by default. Setting this value to `true` is no longer required.

  If you do not want to minify your HTML output, you must set this value to `false` in `astro.config.mjs`.

  ```diff
  import {defineConfig} from "astro/config";
  export default defineConfig({
  +  compressHTML: false
  })
  ```

- [`fb5cd6b56`]([ref]) Thanks a contributor! - Astro's default port when running the dev or preview server is now `4321`.

  This will reduce conflicts with ports used by other tools.

- [`631b9c410`]([ref]) Thanks a contributor! - Remove MDX special `components` export handling

### Minor Changes

- [`9b4f70a62`]([ref]) Thanks a contributor! - Introduced the concept of feature map. A feature map is a list of features that are built-in in Astro, and an Adapter
  can tell Astro if it can support it.

  ```ts
  import { AstroIntegration } from './astro';

  function myIntegration(): AstroIntegration {
    return {
      name: 'astro-awesome-list',
      // new feature map
      supportedAstroFeatures: {
        hybridOutput: 'experimental',
        staticOutput: 'stable',
        serverOutput: 'stable',
        assets: {
          supportKind: 'stable',
          isSharpCompatible: false,
          isSquooshCompatible: false,
        },
      },
    };
  }
  ```

- [`bc37331d8`]([ref]) Thanks a contributor! - Integrations can now log messages using Astro’s built-in logger.

  The logger is available to all hooks as an additional parameter:

  ```ts
  import { AstroIntegration } from './astro';

  // integration.js
  export function myIntegration(): AstroIntegration {
    return {
      name: 'my-integration',
      hooks: {
        'astro:config:done': ({ logger }) => {
          logger.info('Configure integration...');
        },
      },
    };
  }
  ```

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref])]:
  - @astrojs/telemetry@3.0.0-beta.0
  - @astrojs/internal-helpers@0.2.0-beta.0
  - @astrojs/markdown-remark@3.0.0-beta.0
