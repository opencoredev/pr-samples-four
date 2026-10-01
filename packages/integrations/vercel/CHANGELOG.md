# @astrojs/vercel

## 11.0.11

### Patch Changes

- [[ref]]([ref]) [`98c07e1`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a rare issue where ISR pages on Vercel could intermittently be served a cached redirect to a nonsense URL (such as `/$0/`) instead of the page itself. Pages now render correctly, and requests that can't be resolved to a valid path return a `404` instead of a redirect.

- [[ref]]([ref]) [`a09b328`]([ref]) Thanks a contributor! - Fixes the immutable `Cache-Control` rule for hashed assets (`/_astro/*`) being emitted after the `filesystem` route handle in `.vercel/output/config.json`.

## 11.0.10

### Patch Changes

- [[ref]]([ref]) [`c0b6581`]([ref]) Thanks a contributor! - Updates the development image service to forward every argument it receives to Astro's Sharp service, including the new `logger` parameter

## 11.0.9

### Patch Changes

- [[ref]]([ref]) [`19dae21`]([ref]) Thanks a contributor! - Updates dependency `@vercel/analytics` to v2. See the [changelog]([ref]) for more details.
  Updates dependency `@vercel/routing-utils` to v6. See the [changelog](https://github.com/vercel/vercel/blob/@vercel/routing-utils@6.4.0/packages/routing-utils/CHANGELOG.md#600) for more details.
- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0

## 11.0.8

### Patch Changes

- [[ref]]([ref]) [`dd29ce8`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a bug where `@vercel/nft` file tracing silently dropped all dependency files when `outDir` was configured outside `root`, causing deployed functions to crash with `ERR_MODULE_NOT_FOUND`

## 11.0.7

### Patch Changes

- [[ref]]([ref]) [`0a22ff5`]([ref]) Thanks a contributor! - Fixes `middlewareMode: 'edge'` not running your middleware when `isr` is also enabled

  Previously, enabling both options deployed the edge middleware but never reached it: requests went straight to the ISR function, which skips rendering entirely on a cache hit. Middleware now runs at the edge for ISR-backed routes before the cached response is served, and query strings are preserved when it forwards the request.

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4

## 11.0.6

### Patch Changes

- [[ref]]([ref]) [`ce9f1da`]([ref]) Thanks a contributor! - Fixes server islands returning 404 responses in Vercel deployments using `output: "static"`

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3

## 11.0.5

### Patch Changes

- [[ref]]([ref]) [`d1bb7fa`]([ref]) Thanks a contributor! - Prevents `astro build` from crashing with `EEXIST` when `.vercel/output/server/` already exists by creating it with `{ recursive: true }`, matching the sibling `static/` directory call

## 11.0.4

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2

## 11.0.3

### Patch Changes

- [[ref]]([ref]) [`3a43cf0`]([ref]) Thanks a contributor! - Improves internal ISR route handling

## 11.0.2

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1

## 11.0.1

### Patch Changes

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

## 11.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Minor Changes

- [[ref]]([ref]) [`9a53f77`]([ref]) Thanks a contributor! - Adds a CDN cache provider for Astro [route caching](https://docs.astro.build/en/guides/caching/) on Vercel

  #### Setup

  Import `cacheVercel()` from `@astrojs/vercel/cache` and set it as your cache provider:

  ```js
  import { defineConfig } from 'astro/config';
  import vercel from '@astrojs/vercel';
  import { cacheVercel } from '@astrojs/vercel/cache';

  export default defineConfig({
    adapter: vercel(),
    cache: {
      provider: cacheVercel(),
    },
  });
  ```

  #### Caching responses

  Use `Astro.cache.set()` in your pages and API routes to cache responses on Vercel's edge network. The provider sets `Vercel-CDN-Cache-Control` and `Vercel-Cache-Tag` headers on responses.

  ```astro
  ---
  Astro.cache.set({ maxAge: 300, tags: ['products'] });
  const data = await fetchProducts();
  ---

  <ProductList items={data} />
  ```

  You can also set cache rules for groups of routes in your config:

  ```js
  cache: { provider: cacheVercel() },
  routeRules: {
    '/products/[...slug]': { maxAge: 3600, tags: ['products'] },
    '/api/[...path]': { maxAge: 60, swr: 600 },
  },
  ```

  #### Invalidation

  Purge cached responses by tag or path from any API route or server endpoint:

  ```ts
  // src/pages/api/purge.ts
  export async function POST({ request, cache }) {
    await cache.invalidate({ tags: ['products'] });
    return new Response('Purged');
  }

  // Path-based invalidation
  await cache.invalidate({ path: '/products/123' });
  ```

  Both tag-based and path-based invalidation are supported. Tag invalidation is a soft invalidation, marking cached responses as stale so they can be revalidated in the background via stale-while-revalidate.

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 11.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 11.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 10.0.8

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0

## 10.0.7

### Patch Changes

- Updated dependencies [[`d365c97`]([ref])]:
  - @astrojs/internal-helpers@0.9.1

## 10.0.6

### Patch Changes

- [[ref]]([ref]) [`0bae1a5`]([ref]) Thanks a contributor! - Fix forwarded serverless requests with streamed bodies by preserving the required `duplex: 'half'` option when rewriting middleware paths.

## 10.0.5

### Patch Changes

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0

## 10.0.4

### Patch Changes

- [[ref]]([ref]) [`d0fe1ec`]([ref]) Thanks a contributor! - Fixes edge middleware `next()` dropping the HTTP method and body when forwarding requests to the serverless function, which caused non-GET API routes (POST, PUT, PATCH, DELETE) to return 404

## 10.0.3

### Patch Changes

- [[ref]]([ref]) [`aa26636`]([ref]) Thanks a contributor! - Fix vercel ISR path rewrite

## 10.0.2

### Patch Changes

- [[ref]]([ref]) [`335a204`]([ref]) Thanks a contributor! - Fix Vercel serverless path override handling so override values are only applied when the trusted middleware secret is present.

## 10.0.1

### Patch Changes

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

## 10.0.0

### Major Changes

- [[ref]]([ref]) [`736216b`]([ref]) Thanks a contributor! - Removes the deprecated `@astrojs/vercel/serverless` and `@astrojs/vercel/static` exports. Use the `@astrojs/vercel` export instead

### Minor Changes

- [[ref]]([ref]) [`d339a18`]([ref]) Thanks a contributor! - Stabilizes the adapter feature `experimentalStatiHeaders`. If you were using this feature in any of the supported adapters, you'll need to change the name of the flag:

  ```diff
  export default defineConfig({
    adapter: netlify({
  -    experimentalStaticHeaders: true
  +    staticHeaders: true
    })
  })
  ```

- [[ref]]([ref]) [`736216b`]([ref]) Thanks a contributor! - Updates the implementation to use the new Adapter API

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Adds new `middlewareMode` adapter feature and deprecates `edgeMiddleware` option

  The `edgeMiddleware` option is now deprecated and will be removed in a future release, so users should transition to using the new `middlewareMode` feature as soon as possible.

  ```diff
  export default defineConfig({
    adapter: vercel({
  -    edgeMiddleware: true
  +    middlewareMode: 'edge'
    })
  })
  ```

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

### Patch Changes

- [[ref]]([ref]) [`2de969d`]([ref]) Thanks a contributor! - Adds a new `clientAddress` option to the `createContext()` function

  Providing this value gives adapter and middleware authors explicit control over the client IP address. When not provided, accessing `clientAddress` throws an error consistent with other contexts where it is not set by the adapter.

  Additionally, both of the official Netlify and Vercel adapters have been updated to provide this information in their edge middleware.

  ```js
  import { createContext } from 'astro/middleware';

  createContext({
    clientAddress: context.headers.get('x-real-ip'),
  });
  ```

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Fixes an issue where the computed `clientAddress` was incorrect in cases of a Request header with multiple values. The `clientAddress` is now also validated to contain only characters valid in IP addresses, rejecting injection payloads.

- [[ref]]([ref]) [`ee7e53f`]([ref]) Thanks a contributor! - Updates to use the new Adapter API

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - Updates to new Adapter API introduced in v6

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Updates Node versions data to account for v24 as the default

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`cf6ea6b`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0

## 10.0.0-beta.8

### Patch Changes

- [[ref]]([ref]) [`2de969d`]([ref]) Thanks a contributor! - Adds a new `clientAddress` option to the `createContext()` function

  Providing this value gives adapter and middleware authors explicit control over the client IP address. When not provided, accessing `clientAddress` throws an error consistent with other contexts where it is not set by the adapter.

  Additionally, both of the official Netlify and Vercel adapters have been updated to provide this information in their edge middleware.

  ```js
  import { createContext } from 'astro/middleware';

  createContext({
    clientAddress: context.headers.get('x-real-ip'),
  });
  ```

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Fixes an issue where the computed `clientAddress` was incorrect in cases of a Request header with multiple values. The `clientAddress` is now also validated to contain only characters valid in IP addresses, rejecting injection payloads.

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3

## 10.0.0-beta.7

### Patch Changes

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2

## 10.0.0-beta.6

### Minor Changes

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Adds new `middlewareMode` adapter feature and deprecates `edgeMiddleware` option

  The `edgeMiddleware` option is now deprecated and will be removed in a future release, so users should transition to using the new `middlewareMode` feature as soon as possible.

  ```diff
  export default defineConfig({
    adapter: vercel({
  -    edgeMiddleware: true
  +    middlewareMode: 'edge'
    })
  })
  ```

## 10.0.0-beta.5

### Patch Changes

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - Updates to new Adapter API introduced in v6

## 10.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`ee7e53f`]([ref]) Thanks a contributor! - Updates to use the new Adapter API

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

## 10.0.0-beta.3

### Major Changes

- [[ref]]([ref]) [`736216b`]([ref]) Thanks a contributor! - Removes the deprecated `@astrojs/vercel/serverless` and `@astrojs/vercel/static` exports. Use the `@astrojs/vercel` export instead

### Minor Changes

- [[ref]]([ref]) [`736216b`]([ref]) Thanks a contributor! - Updates the implementation to use the new Adapter API

### Patch Changes

- Updated dependencies [[`a164c77`]([ref]), [`a18d727`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.1

## 10.0.0-beta.2

### Minor Changes

- [[ref]]([ref]) [`d339a18`]([ref]) Thanks a contributor! - Stabilizes the adapter feature `experimentalStatiHeaders`. If you were using this feature in any of the supported adapters, you'll need to change the name of the flag:

  ```diff
  export default defineConfig({
    adapter: netlify({
  -    experimentalStaticHeaders: true
  +    staticHeaders: true
    })
  })
  ```

## 10.0.0-beta.1

### Patch Changes

- Updated dependencies [[`240c317`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.0

## 10.0.0-beta.0

### Patch Changes

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Updates Node versions data to account for v24 as the default

## 10.0.0-alpha.1

### Minor Changes

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

## 10.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0

## 9.0.4

### Patch Changes

- [[ref]]([ref]) [`29fd188`]([ref]) Thanks a contributor! - Improves error message when using Node builtins inside Edge middlewares

## 9.0.3

### Patch Changes

- [[ref]]([ref]) [`9fc4562`]([ref]) Thanks a contributor! - Updates Node versions data to account for v24 as the default

## 9.0.2

### Patch Changes

- [[ref]]([ref]) [`9a284cd`]([ref]) Thanks a contributor! - fix: Allow "node:" prefix for Node builtins

## 9.0.1

### Patch Changes

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5

## 9.0.0

### Major Changes

- [[ref]]([ref]) [`5601357`]([ref]) Thanks a contributor! - Updates Node v18 'retiring' notice to 'deprecated' for Vercel adapter.

### Minor Changes

- [[ref]]([ref]) [`9b3241d`]([ref]) Thanks a contributor! - Enables skew protection for Astro sites deployed on Vercel. Skew protection ensures that your site's client and server versions stay synchronized during deployments, preventing issues where users might load assets from a newer deployment while the server is still running the older version.

  Skew protection is automatically enabled on Vercel deployments when the `VERCEL_SKEW_PROTECTION_ENABLED` environment variable is set to `1`. The deployment ID is automatically included in both asset requests and API calls, allowing Vercel to serve the correct version to every user.

## 8.2.11

### Patch Changes

- [[ref]]([ref]) [`c96711d`]([ref]) Thanks a contributor! - Fix regression in 8.2.7: validate densities-based srcset widths against configured sizes

  When using `densities` with the Vercel image adapter, calculated widths were not being validated against Vercel's configured sizes list. This caused images to fail when using densities, as Vercel would reject the invalid widths.

  This fix ensures densities-calculated widths are mapped to valid configured sizes, matching the behavior already implemented for the `widths` prop.

## 8.2.10

### Patch Changes

- [[ref]]([ref]) [`9261996`]([ref]) Thanks a contributor! - Fixes a bug that caused too many files to be bundled in SSR

## 8.2.9

### Patch Changes

- [[ref]]([ref]) [`d9634d3`]([ref]) Thanks a contributor! - Fixes a bug that caused too many files to be bundled in SSR

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4

## 8.2.8

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3

## 8.2.7

### Patch Changes

- [[ref]]([ref]) [`da4182d`]([ref]) Thanks a contributor! - Fixes a bug where `experimentalStaticHeaders` did not work as expected.

- [[ref]]([ref]) [`ed493a6`]([ref]) Thanks a contributor! - Fixes a bug that caused invalid image sizes to be generated when the requested widths were larger than the source image

## 8.2.6

### Patch Changes

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2

## 8.2.5

### Patch Changes

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1

## 8.2.4

### Patch Changes

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0

## 8.2.3

### Patch Changes

- [[ref]]([ref]) [`42ef004`]([ref]) Thanks a contributor! - Changes the default Node.js version of Vercel functions to 22

## 8.2.2

### Patch Changes

- [[ref]]([ref]) [`de5a253`]([ref]) Thanks a contributor! - Allow setting `domains` to `undefined` in `imagesConfig` so that `remotePatterns` can be better utilized for images from a variety of domains.

## 8.2.1

### Patch Changes

- [[ref]]([ref]) [`db8f8be`]([ref]) Thanks a contributor! - Fixes the internal implementation of the new feature `experimentalStaticHeaders`, where dynamic routes
  were mapped to use always the same header.

## 8.2.0

### Minor Changes

- [[ref]]([ref]) [`95ece06`]([ref]) Thanks a contributor! - Adds support for the [experimental static headers Astro feature](https://docs.astro.build/en/reference/adapter-reference/#experimentalstaticheaders).

  When the feature is enabled via option `experimentalStaticHeaders`, and [experimental Content Security Policy](https://docs.astro.build/en/reference/experimental-flags/csp/) is enabled, the adapter will generate `Response` headers for static pages, which allows support for CSP directives that are not supported inside a `<meta>` tag (e.g. `frame-ancestors`).

  ```js
  import { defineConfig } from 'astro/config';
  import vercel from '@astrojs/vercel';

  export default defineConfig({
    adapter: vercel({
      experimentalStaticHeaders: true,
    }),
    experimental: {
      cps: true,
    },
  });
  ```

### Patch Changes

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

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 8.1.5

### Patch Changes

- [[ref]]([ref]) [`4a8f193`]([ref]) Thanks a contributor! - Handle SVG images correctly in build image service

## 8.1.4

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 8.1.3

### Patch Changes

- [[ref]]([ref]) [`12cc4d8`]([ref]) Thanks a contributor! - Fixes a bug that caused external redirects to fail

## 8.1.2

### Patch Changes

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1

## 8.1.1

### Patch Changes

- [[ref]]([ref]) [`fac32ad`]([ref]) Thanks a contributor! - Ensures `srcset` for responsive images only contains allowed sizes

## 8.1.0

### Minor Changes

- [[ref]]([ref]) [`7ea0aba`]([ref]) Thanks a contributor! - Adds support for regular expressions in ISR exclude list

  Previously, excluding a page from ISR required explicitly listing it in `isr.exclude`. As websites grew larger, maintaining this list became increasingly difficult, especially for multiple API routes and pages that needed server-side rendering.

  To address this, ISR exclusions now support regular expressions, allowing for more flexible and scalable configurations.

  ```js
  // astro.config.mjs
  import vercel from '@astrojs/vercel/serverless';

  export default defineConfig({
    output: 'server',
    adapter: vercel({
      isr: {
        exclude: [
          '/preview', // Excludes a specific route (e.g., pages/preview.astro)
          '/auth/[page]', // Excludes a dynamic route (e.g., pages/auth/[page].astro)
          /^\/api\/.+/, // Excludes all routes starting with /api/
        ],
      },
    }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

- Updated dependencies [[`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0

## 8.0.8

### Patch Changes

- [[ref]]([ref]) [`6efd57d`]([ref]) Thanks a contributor! - Fixes a small issue where the package was pulling an outdated version of its internal dependencies.

- [[ref]]([ref]) [`2e1321e`]([ref]) Thanks a contributor! - Uses `tinyglobby` for globbing files

## 8.0.7

### Patch Changes

- [[ref]]([ref]) [`8e5b89c`]([ref]) Thanks a contributor! - Unpins `@vercel/routing-utils` dependency as bug has been fixed

## 8.0.6

### Patch Changes

- [[ref]]([ref]) [`5c2ea1f`]([ref]) Thanks a contributor! - Pins `@vercel/routing-utils` to avoid broken version

## 8.0.5

### Patch Changes

- [[ref]]([ref]) [`641d7d5`]([ref]) Thanks a contributor! - Updates edge middleware to support esnext syntax

- [[ref]]([ref]) [`6ef9a6f`]([ref]) Thanks a contributor! - Fixes a bug that caused redirect loops when trailingSlash was set

## 8.0.4

### Patch Changes

- [[ref]]([ref]) [`3fe04eb`]([ref]) Thanks a contributor! - Fixes a bug that prevented integration-generated static assets from being deployed with non-static sites

## 8.0.3

### Patch Changes

- [[ref]]([ref]) [`af69a12`]([ref]) Thanks a contributor! - Fixes a bug that prevented static assets generated by integrations from being deployed

## 8.0.2

### Patch Changes

- [[ref]]([ref]) [`83cedad`]([ref]) Thanks a contributor! - Improves Astro 5 support

- [[ref]]([ref]) [`012b31d`]([ref]) Thanks a contributor! - Refactor of the redirects logic

## 8.0.1

### Patch Changes

- [[ref]]([ref]) [`d9eed7e`]([ref]) Thanks a contributor! - Add back support for Node 22 on Vercel serverless that was fixed in v7 but lost in v8

## 8.0.0

### Major Changes

- [[ref]]([ref]) [`e7881f7`]([ref]) Thanks a contributor! - Updates internal code to works with Astro 5 changes to hybrid rendering. No changes are necessary to your project, apart from using Astro 5

- [[ref]]([ref]) [`776a266`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`b77f99c`]([ref]) Thanks a contributor! - Updates the adapter to use new `IntegrationRouteData` type

- [[ref]]([ref]) [`f248546`]([ref]) Thanks a contributor! - Updates esbuild dependency to v0.24.0

- [[ref]]([ref]) [`7d83f60`]([ref]) Thanks a contributor! - Removes deprecated `speedInsights` option in favor of Vercel's direct support: https://vercel.com/docs/speed-insights/quickstart

- [[ref]]([ref]) [`3a49eb7`]([ref]) Thanks a contributor! - Updates internal code for Astro 5 changes. No changes is required to your project, apart from using Astro 5

### Minor Changes

- [[ref]]([ref]) [`3351348`]([ref]) Thanks a contributor! - Deprecates the entrypoints `@astrojs/vercel/serverless` and `@astrojs/vercel/static`. These will continue to work but are no longer documented and will be removed in a future version. We recommend updating to the `@astrojs/vercel` entrypoint as soon as you are able:

  ```diff
  -import vercel from "@astrojs/vercel/static"
  +import vercel from "@astrojs/vercel"
  ```

  ```diff
  -import vercel from "@astrojs/vercel/serverless"
  +import vercel from "@astrojs/vercel"
  ```

- [[ref]]([ref]) [`7d9835f`]([ref]) Thanks a contributor! - Add support for Node 22 on Vercel serverless

- [[ref]]([ref]) [`bb725b7`]([ref]) Thanks a contributor! - Cleans up `astro:env` support

### Patch Changes

- [[ref]]([ref]) [`b725b49`]([ref]) Thanks a contributor! - Fixes a regression where the `@astrojs/vercel` single entry point for the adapter was causing some regressions in users projects.

## 8.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`b725b49`]([ref]) Thanks a contributor! - Fixes a regression where the `@astrojs/vercel` single entry point for the adapter was causing some regressions in users projects.

## 8.0.0-beta.3

### Major Changes

- [`f248546`]([ref]) Thanks a contributor! - Updates esbuild dependency to v0.24.0

- [[ref]]([ref]) [`7d83f60`]([ref]) Thanks a contributor! - Removes deprecated `speedInsights` option in favor of Vercel's direct support: https://vercel.com/docs/speed-insights/quickstart

### Minor Changes

- [[ref]]([ref]) [`3351348`]([ref]) Thanks a contributor! - Deprecates the entrypoints `@astrojs/vercel/serverless` and `@astrojs/vercel/static`. These will continue to work but are no longer documented and will be removed in a future version. We recommend updating to the `@astrojs/vercel` entrypoint as soon as you are able:

  ```diff
  -import vercel from "@astrojs/vercel/static"
  +import vercel from "@astrojs/vercel"
  ```

  ```diff
  -import vercel from "@astrojs/vercel/serverless"
  +import vercel from "@astrojs/vercel"
  ```

## 8.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`e7881f7`]([ref]) Thanks a contributor! - Updates internal code to works with Astro 5 changes to hybrid rendering. No changes are necessary to your project, apart from using Astro 5

- [[ref]]([ref]) [`776a266`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`b77f99c`]([ref]) Thanks a contributor! - Updates the adapter to use new `IntegrationRouteData` type

- [[ref]]([ref]) [`3a49eb7`]([ref]) Thanks a contributor! - Updates internal code for Astro 5 changes. No changes is required to your project, apart from using Astro 5

### Minor Changes

- [[ref]]([ref]) [`bb725b7`]([ref]) Thanks a contributor! - Cleans up `astro:env` support

## 7.8.2

### Patch Changes

- [[ref]]([ref]) [`5b802a4`]([ref]) Thanks a contributor! - Fix excluding routes with rest parameters from ISR

## 7.8.1

### Patch Changes

- [[ref]]([ref]) [`46fbb26`]([ref]) Thanks a contributor! - Prevent crawling for dependencies outside of the workspace root

## 8.0.0-alpha.1

### Major Changes

- [[ref]]([ref]) [`ea71b90`]([ref]) Thanks a contributor! - Adds stable support for `astro:env`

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

### Patch Changes

- [[ref]]([ref]) [`fc81b01`]([ref]) Thanks a contributor! - Prevent race condition with Node 18

  Using Node 18 there can be a race condition where polyfill for the `crypto` global is not applied in time. This change ensures the polyfills run first.

## 8.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`8a53517`]([ref]) Thanks a contributor! - Remove support for functionPerRoute

  This change removes support for the `functionPerRoute` option both in Astro and `@astrojs/vercel`.

  This option made it so that each route got built as separate entrypoints so that they could be loaded as separate functions. The hope was that by doing this it would decrease the size of each function. However in practice routes use most of the same code, and increases in function size limitations made the potential upsides less important.

  Additionally there are downsides to functionPerRoute, such as hitting limits on the number of functions per project. The feature also never worked with some Astro features like i18n domains and request rewriting.

  Given this, the feature has been removed from Astro.

### Patch Changes

- Updated dependencies [[`b6fbdaa`]([ref]), [`89bab1e`]([ref]), [`d74617c`]([ref]), [`e90f559`]([ref]), [`2df49a6`]([ref]), [`8a53517`]([ref])]:
  - astro@5.0.0-alpha.0

## 7.8.0

### Minor Changes

- [[ref]]([ref]) [`5ea02b1`]([ref]) Thanks a contributor! - Deprecates the `functionPerRoute` option

  This option is now deprecated, and will be removed entirely in Astro v5.0. We suggest removing this option from your configuration as soon as you are able to:

  ```diff
  import { defineConfig } from 'astro/config';
  import vercel from '@astrojs/vercel/serverless';

  export default defineConfig({
    // ...
    output: 'server',
    adapter: vercel({
  -     functionPerRoute: true,
    }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`fc81b01`]([ref]) Thanks a contributor! - Prevent race condition with Node 18

  Using Node 18 there can be a race condition where polyfill for the `crypto` global is not applied in time. This change ensures the polyfills run first.

## 7.7.2

### Patch Changes

- [[ref]]([ref]) [`41064ce`]([ref]) Thanks a contributor! - Extracts fs helpers into shared internal-helpers module

- [[ref]]([ref]) [`5848d97`]([ref]) Thanks a contributor! - Fixes `astro:env` getSecret compatibility

- Updated dependencies [[`41064ce`]([ref])]:
  - @astrojs/internal-helpers@0.4.1

## 7.7.1

### Patch Changes

- [[ref]]([ref]) [`f5f8ed2`]([ref]) Thanks a contributor! - Fix backwards compat with Astro <= 4.9

- [[ref]]([ref]) [`24ce898`]([ref]) Thanks a contributor! - In Vercel Edge, include cookies set by Astro.cookies.set

## 7.7.0

### Minor Changes

- [[ref]]([ref]) [`2bdca27`]([ref]) Thanks a contributor! - Adds support for experimental `astro:env` released in Astro 4.10

## 7.6.0

### Minor Changes

- [[ref]]([ref]) [`f0acd30`]([ref]) Thanks a contributor! - Implements the vercel skew protection

## 7.5.4

### Patch Changes

- [[ref]]([ref]) [`8d5f3e8`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Updates `esbuild` dependency to v0.20. This should not affect projects in most cases.

## 7.5.3

### Patch Changes

- [[ref]]([ref]) [`c75ededdb401cfa55e1ad2682d5e95494f49604e`]([ref]) Thanks a contributor! - Fixes `widths` and `densities` not working when using Vercel's Image Optimization.

  Note that you still need to make sure that the widths you're outputting are enabled in [the `imageConfig` property of the Vercel adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/#imagesconfig) in order for these properties to work.

## 7.5.2

### Patch Changes

- [[ref]]([ref]) [`a9a3694a98060be9a33045bb0fcf92ccf1acff6f`]([ref]) Thanks a contributor! - Updates the supported version of Node.js

## 7.5.1

### Patch Changes

- [[ref]]([ref]) [`31590d44ef8b7c96a757e9b835144d57d767383c`]([ref]) Thanks a contributor! - Move nft warnings behind verbose logging

## 7.5.0

### Minor Changes

- [[ref]]([ref]) [`a573cc199a00d35410197ba4117c97764a984dc0`]([ref]) Thanks a contributor! - The `isr.exclude` configuration can now include routes with dynamic and spread parameters.
  ```ts
  export default defineConfig({
      adapter: vercel({
          isr: {
              exclude: [
                  "/blog/[title]"
                  "/api/[...slug]",
              ]
          }
      })
  })
  ```

## 7.4.1

### Patch Changes

- Updated dependencies [[`20463a6c1e1271d8dc3cb0ab3419ee5c72abd218`]([ref])]:
  - @astrojs/internal-helpers@0.4.0

## 7.4.0

### Minor Changes

- [[ref]]([ref]) [`cfbaa8a767b8794c2dcd8e164672195378be396a`]([ref]) Thanks a contributor! - The special-case handling of `src/vercel-edge-middleware.js` file is now deprecated. This file allowed you to access the edge runtime's `RequestContext` object, and create the middleware `locals` from its fields. However, this object includes only one field - the `waitUntil()` function - which is now available directly as `ctx.locals.vercel.edge.waitUntil()`.

## 7.3.6

### Patch Changes

- Updated dependencies [[`1ea0a25b94125e4f6f2ac82b42f638e22d7bdffd`]([ref])]:
  - @astrojs/internal-helpers@0.3.0

## 7.3.5

### Patch Changes

- [[ref]]([ref]) [`f2e60a96754ed1d86001fe4d5d3a0c0ef657408d`]([ref]) Thanks a contributor! - Fixes an issue that was preventing the use of `sharp` in some cases and causing a runtime error

## 7.3.4

### Patch Changes

- [[ref]]([ref]) [`ae2a10e1a768e31d243194694222932ffafb54cc`]([ref]) Thanks a contributor! - Fixes an issue where functions were also created for prerendered routes with `functionPerRoute` enabled.

## 7.3.3

### Patch Changes

- [[ref]]([ref]) [`a013182d322a3969e39d647aad75ec10f8bd1ed7`]([ref]) Thanks a contributor! - Fixes edge middleware calling nested routes

## 7.3.2

### Patch Changes

- [[ref]]([ref]) [`3cc20109277813ccb9578ca87a8b0d680a73c35c`]([ref]) Thanks a contributor! - Fix loading client-scripts in dev with ISR

## 7.3.1

### Patch Changes

- [[ref]]([ref]) [`2ffc5721bc22631c44d90ac43ec27fdb0b5b2d1b`]([ref]) Thanks a contributor! - Prevents infinite redirects when Astro `trailingSlash` configuration is set to `"always"` and "vercel.json" `trailingSlash` configuration is set to `true`

## 7.3.0

### Minor Changes

- [[ref]]([ref]) [`0699f34d5c4481c027c4d29d73944f79f97008df`]([ref]) Thanks a contributor! - Implements verification for edge middleware. This is a security measure to ensure that your serverless functions are only ever called by your edge middleware and not a third party.

  When `edgeMiddleware` is enabled, the serverless function will now respond with `403 Forbidden` for requests that are not verified to have come from the generated edge middleware. No user action is necessary.

## 7.2.0

### Minor Changes

- [[ref]]([ref]) [`e2fe51c828dc7ea8204788e59e3953fe36c97836`]([ref]) Thanks a contributor! - Introduces a new config option, `isr`, that allows you to deploy your project as an ISR function. [ISR (Incremental Static Regeneration)](https://vercel.com/docs/incremental-static-regeneration) caches your on-demand rendered pages in the same way as prerendered pages after first request.

  To enable this feature, set `isr` to true in your Vercel adapter configuration in `astro.config.mjs`:

  ```js
  export default defineConfig({
    output: 'server',
    adapter: vercel({ isr: true }),
  });
  ```

  ## Cache invalidation options

  By default, ISR responses are cached for the duration of your deployment. You can further control caching by setting an `expiration` time or prevent caching entirely for certain routes.

  ### Time-based invalidation

  You can change the length of time to cache routes this by configuring an `expiration` value in seconds:

  ```js
  export default defineConfig({
    output: 'server',
    adapter: vercel({
      isr: {
        // caches all pages on first request and saves for 1 day
        expiration: 60 * 60 * 24,
      },
    }),
  });
  ```

  ### Manual invalidation

  To implement Vercel's [Draft mode](https://vercel.com/docs/build-output-api/v3/features#draft-mode), or [On-Demand Incremental Static Regeneration (ISR)](https://vercel.com/docs/build-output-api/v3/features#on-demand-incremental-static-regeneration-isr), you can create a bypass token and provide it to the `isr` config along with the paths to exclude from caching:

  ```js
  export default defineConfig({
    output: 'server',
    adapter: vercel({
      isr: {
        // A secret random string that you create.
        bypassToken: '005556d774a8',
        // Paths that will always be served fresh.
        exclude: ['/api/invalidate'],
      },
    }),
  });
  ```

## 7.1.1

### Patch Changes

- [[ref]]([ref]) [`bc1742df9423ba66e33dcbf65fbebf67a236175d`]([ref]) Thanks a contributor! - Fix regression with bundling of @libsql/client

## 7.1.0

### Minor Changes

- [[ref]]([ref]) [`041fdd5c89920f7ccf944b095f29e451f78b0e28`]([ref]) Thanks a contributor! - Adds experimental support for internationalization domains

### Patch Changes

- [[ref]]([ref]) [`49e0c24d7f90d00e986533fcf546665967540ce7`]([ref]) Thanks a contributor! - Better ignores for Vercel file-tracer

  The Vercel adapter has a file-tracer it uses to detect which files should be moved over to the `dist/` folder. When it's done, it prints warnings for things that it detected that maybe should be moved.

  This change expands how we do ignores so that:
  - Ignores happen within dot folders like `.pnpm`.
  - `@libsql/client` is ignored, a package we know is not bundled.

## 7.0.2

### Patch Changes

- [[ref]]([ref]) [`3435b7f1e1ca38fdee8f3b89e2d2667f125d01b5`]([ref]) Thanks a contributor! - Fixes an issue where the serverless function ignored cookies added using Astro.cookies.

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`05adaaa2d217a3ecb34244d9b40603f35cef4a37`]([ref]) Thanks a contributor! - Fixes an issue where edge middleware did not work.

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`d6edc7540864cf5d294d7b881eb886a3804f6d05`]([ref]) Thanks a contributor! - **Breaking**: Minimum required Astro version is now 4.2.0.
  Reorganizes internals to be more maintainable.
  ***

## 6.1.4

### Patch Changes

- [[ref]]([ref]) [`d7f1903cded3e864b392d1dd7502672d37936f11`]([ref]) Thanks a contributor! - Fixes an issue where the serverless function could not respond with a prerendered 404 page.

## 6.1.3

### Patch Changes

- [[ref]]([ref]) [`22a5405b4a4b7948458ad170b0a7bde6954058c1`]([ref]) Thanks a contributor! - Fixes an issue where 404.astro was not used in static mode.

- [[ref]]([ref]) [`bd8fa7acd23ba6e7afa2c435807bd5fd6b24f505`]([ref]) Thanks a contributor! - Marks the `speedInsights` configuration as deprecated. Vercel has migrated features of the Speed Insights API into a framework-agnostic library with `@vercel/speed-insights`. See [Vercel Speed Insights Quickstart](https://vercel.com/docs/speed-insights/quickstart) for instructions on how to use the library instead.

## 6.1.2

### Patch Changes

- [[ref]]([ref]) [`7b586a6e23e25653814db9adea9674ec3a9bd535`]([ref]) Thanks a contributor! - Fixes an issue where a build could not complete on Node 21.

## 6.1.1

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`836ab6214`]([ref]) Thanks a contributor! - Adds support for Node 20 (currently in `beta` on Vercel).

### Patch Changes

- [[ref]]([ref]) [`8aeb0b579`]([ref]) Thanks a contributor! - Fixes an issue where dots in redirects were incorrectly handled.

## 6.0.2

### Patch Changes

- [[ref]]([ref]) [`1e342e34e`]([ref]) Thanks a contributor! - Fixes an issue where redirects did not work with the static adapter.

- [[ref]]([ref]) [`bebf5cf22`]([ref]) Thanks a contributor! - Fixes some incorrect code examples in the README documentation.

- [[ref]]([ref]) [`dfbc70790`]([ref]) Thanks a contributor! - Allows the edge middleware to be an async function.

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`1685cc42b`]([ref]) Thanks a contributor! - Uses the latest astro as the peerDependency

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`49aa215a0`]([ref]) Thanks a contributor! - The internals of the integration have been updated to support Astro 4.0. Make sure to upgrade your Astro version as Astro 3.0 is no longer supported.

- [[ref]]([ref]) [`a145ac07e`]([ref]) Thanks a contributor! - Removes deprecated `analytics` option. Use the `webAnalytics` option instead.

- [[ref]]([ref]) [`3cbd8ea75`]([ref]) Thanks a contributor! - Removes the deprecated `@astrojs/vercel/edge` export. You should use `@astrojs/vercel/serverless` instead with the `edgeMiddleware` option.

## 6.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`3cbd8ea75`]([ref]) Thanks a contributor! - Removes the deprecated `@astrojs/vercel/edge` export. You should use `@astrojs/vercel/serverless` instead with the `edgeMiddleware` option.

## 6.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`49aa215a0`]([ref]) Thanks a contributor! - The internals of the integration have been updated to support Astro 4.0. Make sure to upgrade your Astro version as Astro 3.0 is no longer supported.

## 6.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`a145ac07e`]([ref]) Thanks a contributor! - Removes deprecated `analytics` option. Use the `webAnalytics` option instead.

### Patch Changes

- Updated dependencies [[`abf601233`]([ref]), [`6201bbe96`]([ref]), [`cdabf6ef0`]([ref]), [`1c48ed286`]([ref]), [`37697a2c5`]([ref]), [`bd0c2e9ae`]([ref]), [`0fe3a7ed5`]([ref]), [`710be505c`]([ref]), [`153a5abb9`]([ref])]:
  - astro@4.0.0-beta.0

## 5.2.0

### Minor Changes

- [[ref]]([ref]) [`754e4fd31`]([ref]) Thanks a contributor! - The Vercel adapter now streams responses!

  This brings better performance to your visitors by showing them content as it is rendered. The browser can also start loading the required stylesheets and scripts much sooner, which ultimately results in faster full page loads.

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`b209e5335`]([ref]) Thanks a contributor! - You can now configure how long your functions can run before timing out.

  ```diff
  export default defineConfig({
      output: "server",
      adapter: vercel({
  +       maxDuration: 60
      }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`5dd1ed50b`]([ref]) Thanks a contributor! - Prevents the Vercel serverless adapter from generating static redirect pages in hybrid mode

- Updated dependencies [[`26b77b8fe`]([ref])]:
  - astro@3.3.4

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - @astrojs/internal-helpers@0.2.1
  - astro@3.2.3

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`d0e513f21`]([ref]) Thanks a contributor! - log only once in serverless adapter

- Updated dependencies [[`8d361169b`]([ref]), [`95b5f6280`]([ref]), [`0586e20e8`]([ref])]:
  - astro@3.1.1

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`91380378c`]([ref]) Thanks a contributor! - Adds a configuration option `devImageService` to choose which of the built-in image services to use in development. Defaults to `sharp`.

- [[ref]]([ref]) [`b79e11f3c`]([ref]) Thanks a contributor! - Turn off `functionPerRoute` by default

  In the previous version of `@astrojs/vercel`, the default for `functionPerRoute` was changed to `true`. While this option has several advantages, if you're a free tier user you are likely to run into the limit of 12 functions per deployment. This will result in an error when you attempt to deploy.

  For this reason, the `functionPerRoute` option is now back to defaulting to `false`. It's still a useful option if you have a paid plan and have previously run into issues with your single function exceeding the size limits.

### Minor Changes

- [[ref]]([ref]) [`2e8726fee`]([ref]) Thanks a contributor! - Enable Vercel Speed Insights and Vercel Web Analytics individually.
  Deprecates the `analytics` property in `astro.config.mjs` in favor of `speedInsights` and `webAnalytics`.

  If you're using the `analytics` property, you'll need to update your config to use the new properties:

  ```diff
  // astro.config.mjs
  export default defineConfig({
  	adapter: vercel({
  -		analytics: true,
  +		webAnalytics: {
  +			enabled: true
  +		},
  +		speedInsights: {
  +			enabled: true
  +		}
  	})
  });
  ```

  Allow configuration of Web Analytics with all available configuration options.
  Bumps @vercel/analytics package to the latest version.

### Patch Changes

- Updated dependencies [[`7522bb491`]([ref]), [`ecc65abbf`]([ref]), [`2c4fc878b`]([ref]), [`c92e0acd7`]([ref]), [`f95febf96`]([ref]), [`b85c8a78a`]([ref]), [`45364c345`]([ref])]:
  - astro@3.1.0

## 4.0.5

### Patch Changes

- [[ref]]([ref]) [`7ea32c7fb`]([ref]) Thanks a contributor! - Fix Astro's `domains` and `remotePatterns` not being used by Vercel when using Vercel Image Optimization

- Updated dependencies [[`f66053a1e`]([ref]), [`0fa483283`]([ref])]:
  - astro@3.0.11

## 4.0.4

### Patch Changes

- [[ref]]([ref]) [`9ffa1a84e`]([ref]) Thanks a contributor! - Fix serverless function naming conflicts for routes with identical filenames but different directory structures

- Updated dependencies [[`7d95bd9ba`]([ref]), [`1947ef7a9`]([ref]), [`61ad70fdc`]([ref]), [`d2f2a11cd`]([ref]), [`5126c6a40`]([ref]), [`48ff7855b`]([ref]), [`923a443cb`]([ref]), [`8935b3b46`]([ref])]:
  - astro@3.0.9

## 4.0.3

### Patch Changes

- [[ref]]([ref]) [`5f2c55bb5`]([ref]) Thanks a contributor! - - Cache result during bundling, to speed up the process of multiple functions;
  - Avoid creating multiple symbolic links of the dependencies when building the project with `functionPerRoute` enabled;

- [[ref]]([ref]) [`0eb09dbab`]([ref]) Thanks a contributor! - Fix unnecessary warning about Sharp showing while building

- Updated dependencies [[`d3a6f9f83`]([ref]), [`f21599671`]([ref])]:
  - astro@3.0.6

## 4.0.2

### Patch Changes

- [[ref]]([ref]) [`c58472756`]([ref]) Thanks a contributor! - Add astro feature map and adapter features to the static adapter. This will remove the warning emitted by Astro.

- Updated dependencies [[`5f3a44aee`]([ref]), [`b21038c19`]([ref]), [`7a894eec3`]([ref]), [`af41b03d0`]([ref])]:
  - astro@3.0.5

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`8fff0e9ae`]([ref]) Thanks a contributor! - Update verbiage of Vercel warning

- [[ref]]([ref]) [`dc29e0f79`]([ref]) Thanks a contributor! - Add warning when `functionPerRoute` is set to `true`

- Updated dependencies [[`0752cf368`]([ref])]:
  - astro@3.0.4

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`7511a4980`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

- [[ref]]([ref]) [`9cc4e48e6`]([ref]) Thanks a contributor! - Remove the Vercel Edge adapter

  `@astrojs/vercel/serverless` now supports Edge middleware, so a separate adapter for Edge itself (deploying your entire app to the edge) is no longer necessary. Please update your Astro config to reflect this change:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  - import vercel from '@astrojs/vercel/edge';
  + import vercel from '@astrojs/vercel/serverless';

  export default defineConfig({
   output: 'server',
   adapter: vercel({
  +    edgeMiddleware: true
   }),
  });
  ```

  This adapter had several known limitations and compatibility issues that prevented many people from using it in production. To reduce maintenance costs and because we have a better story with Serverless + Edge Middleware, we are removing the Edge adapter.

- [[ref]]([ref]) [`52f0837bd`]([ref]) Thanks a contributor! - Vercel adapter now defaults to `functionPerRoute`.

  With this change, `@astrojs/vercel/serverless` now splits each route into its own function. By doing this, the size of each function is reduced and startup time is faster.

  You can disable this option, which will cause the code to be bundled into a single function, by setting `functionPerRoute` to `false`.

- [[ref]]([ref]) [`148e61d24`]([ref]) Thanks a contributor! - Reduced the amount of polyfills provided by Astro. Astro will no longer provide (no-op) polyfills for several web apis such as HTMLElement, Image or Document. If you need access to those APIs on the server, we recommend using more proper polyfills available on npm.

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

### Patch Changes

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`2aa6d8ace`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - astro@3.0.0
  - @astrojs/internal-helpers@0.2.0

## 4.0.0-rc.5

### Major Changes

- [[ref]]([ref]) [`52f0837bd`]([ref]) Thanks a contributor! - Vercel adapter now defaults to `functionPerRoute`.

  With this change, `@astrojs/vercel/serverless` now splits each route into its own function. By doing this, the size of each function is reduced and startup time is faster.

  You can disable this option, which will cause the code to be bundled into a single function, by setting `functionPerRoute` to `false`.

### Patch Changes

- Updated dependencies [[`46c4c0e05`]([ref]), [`1048aca55`]([ref]), [`ffc9e2d3d`]([ref]), [`3674584e0`]([ref])]:
  - astro@3.0.0-rc.8

## 4.0.0-rc.4

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5
  - @astrojs/internal-helpers@0.2.0-rc.2

## 4.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`d6b494376`]([ref]) Thanks a contributor! - Update image support to work with latest version of Astro

- Updated dependencies [[`2484dc408`]([ref]), [`c2c71d90c`]([ref]), [`7177f7579`]([ref]), [`097a8e4e9`]([ref]), [`dbc97b121`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`0e0fa605d`]([ref]), [`5208a3c8f`]([ref]), [`8a5b0c1f3`]([ref]), [`d6b494376`]([ref]), [`4477bb41c`]([ref]), [`3e834293d`]([ref]), [`b76c166bd`]([ref])]:
  - astro@3.0.0-beta.3

## 4.0.0-beta.2

### Patch Changes

- Updated dependencies [[`2aa6d8ace`]([ref])]:
  - @astrojs/internal-helpers@0.2.0-beta.1
  - astro@3.0.0-beta.2

## 4.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`9cc4e48e6`]([ref]) Thanks a contributor! - Remove the Vercel Edge adapter

  `@astrojs/vercel/serverless` now supports Edge middleware, so a separate adapter for Edge itself (deploying your entire app to the edge) is no longer necessary. Please update your Astro config to reflect this change:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  - import vercel from '@astrojs/vercel/edge';
  + import vercel from '@astrojs/vercel/serverless';

  export default defineConfig({
   output: 'server',
   adapter: vercel({
  +    edgeMiddleware: true
   }),
  });
  ```

  This adapter had several known limitations and compatibility issues that prevented many people from using it in production. To reduce maintenance costs and because we have a better story with Serverless + Edge Middleware, we are removing the Edge adapter.

### Patch Changes

- Updated dependencies [[`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`7bd1b86f8`]([ref]), [`519a1c4e8`]([ref]), [`70f34f5a3`]([ref]), [`0f637c71e`]([ref]), [`866ed4098`]([ref]), [`5b1e39ef6`]([ref])]:
  - astro@3.0.0-beta.1

## 4.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [`c022a4217`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

- [`3dc1ca2fa`]([ref]) Thanks a contributor! - Reduced the amount of polyfills provided by Astro. Astro will no longer provide (no-op) polyfills for several web apis such as HTMLElement, Image or Document. If you need access to those APIs on the server, we recommend using more proper polyfills available on npm.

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

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - astro@3.0.0-beta.0
  - @astrojs/internal-helpers@0.2.0-beta.0

## 3.8.2

### Patch Changes

- [[ref]]([ref]) [`d6b494376`]([ref]) Thanks a contributor! - Update image support to work with latest version of Astro

- Updated dependencies [[`b12c8471f`]([ref]), [`7177f7579`]([ref]), [`fa6b68a77`]([ref]), [`097a8e4e9`]([ref]), [`1f6497c33`]([ref]), [`0e0fa605d`]([ref]), [`b290f0a99`]([ref]), [`d6b494376`]([ref]), [`da6e3da1c`]([ref])]:
  - astro@2.10.10

## 3.8.1

### Patch Changes

- [[ref]]([ref]) [`6b57628d1`]([ref]) Thanks a contributor! - Prevent Vercel NFT from scanning /dev

- Updated dependencies [[`1b8d30209`]([ref]), [`405913cdf`]([ref]), [`87d4b1843`]([ref]), [`c23377caa`]([ref]), [`86bee2812`]([ref])]:
  - astro@2.10.6

## 3.8.0

### Minor Changes

- [[ref]]([ref]) [`560d0dab1`]([ref]) Thanks a contributor! - Add cache headers to assets in Vercel adapter

### Patch Changes

- Updated dependencies [[`41afb8405`]([ref]), [`c00b6f0c4`]([ref]), [`1f0ee494a`]([ref]), [`00cb28f49`]([ref]), [`c264be349`]([ref]), [`e1e958a75`]([ref])]:
  - astro@2.10.0

## 3.7.5

### Patch Changes

- [[ref]]([ref]) [`298dbb89f`]([ref]) Thanks a contributor! - Improve `404` behavior for `serverless` and `edge`

- Updated dependencies [[`298dbb89f`]([ref]), [`9e2203847`]([ref]), [`5c5da8d2f`]([ref]), [`0b8375fe8`]([ref]), [`89d015db6`]([ref]), [`ebf7ebbf7`]([ref])]:
  - astro@2.9.7

## 3.7.4

### Patch Changes

- [[ref]]([ref]) [`35a0b6c8a`]([ref]) Thanks a contributor! - The vercel adapter now Warns when using a deprecated version of Node, and switches to 18 when using an unsupported version.

- Updated dependencies [[`274e67532`]([ref]), [`e52852628`]([ref]), [`c2d6cfd0c`]([ref]), [`201d32dcf`]([ref])]:
  - astro@2.9.1

## 3.7.3

### Patch Changes

- [[ref]]([ref]) [`1f0d0b586`]([ref]) Thanks a contributor! - Fix build error when passing `includeFiles`

- Updated dependencies [[`cc8e9de88`]([ref]), [`1a6f833c4`]([ref]), [`cc0f81c04`]([ref])]:
  - astro@2.8.4

## 3.7.2

### Patch Changes

- [[ref]]([ref]) [`57a5eff5c`]([ref]) Thanks a contributor! - Fix critical build regression. `@vercel/nft` is excluded from the bundle automatically.

## 3.7.1

### Patch Changes

- [[ref]]([ref]) [`2ddf34262`]([ref]) Thanks a contributor! - Improve file detection of the middleware file handler

- Updated dependencies [[`86e19c7cf`]([ref])]:
  - astro@2.8.2

## 3.7.0

### Minor Changes

- [[ref]]([ref]) [`9e5fafa2b`]([ref]) Thanks a contributor! - Support for Vercel Edge Middleware via Astro middleware.

  When a project uses the new option Astro `build.excludeMiddleware`, the
  `@astrojs/vercel/serverless` adapter will automatically create a Vercel Edge Middleware
  that will automatically communicate with the Astro Middleware.

  Check the [documentation](https://code.example.com/withastro/astro/blob/main/packages/integrations/vercel/README.md##vercel-edge-middleware-with-astro-middleware) for more details.

### Patch Changes

- Updated dependencies [[`9e5fafa2b`]([ref]), [`9e5fafa2b`]([ref]), [`9e5fafa2b`]([ref]), [`6e9c29579`]([ref]), [`9e5fafa2b`]([ref]), [`9e5fafa2b`]([ref])]:
  - astro@2.8.0

## 3.6.0

### Minor Changes

- [[ref]]([ref]) [`154af8f5e`]([ref]) Thanks a contributor! - Split support in Vercel Serverless

  The Vercel adapter builds to a single function by default. Astro 2.7 added support for splitting your build into separate entry points per page. If you use this configuration the Vercel adapter will generate a separate function for each page. This can help reduce the size of each function so they are only bundling code used on that page.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import vercel from '@astrojs/vercel/serverless';

  export default defineConfig({
    output: 'server',
    adapter: vercel(),
    build: {
      split: true,
    },
  });
  ```

### Patch Changes

- Updated dependencies [[`9e2426f75`]([ref]), [`cdc28326c`]([ref]), [`19c2d43ea`]([ref]), [`2172dd4f0`]([ref]), [`1170877b5`]([ref])]:
  - astro@2.7.3

## 3.5.1

### Patch Changes

- [[ref]]([ref]) [`32bde967f`]([ref]) Thanks a contributor! - Fix redirects for root page when using `trailingSlash: "always"`

- Updated dependencies [[`601403744`]([ref]), [`869197aaf`]([ref]), [`2b7539952`]([ref]), [`478cd9d8f`]([ref]), [`57e603038`]([ref]), [`2b7539952`]([ref]), [`f359d77b1`]([ref])]:
  - astro@2.7.1
  - @astrojs/internal-helpers@0.1.1

## 3.5.0

### Minor Changes

- [[ref]]([ref]) [`57f8d14c0`]([ref]) Thanks a contributor! - Support for experimental redirects

  This adds support for the redirects RFC in the Vercel adapter. No changes are necessary, simply use configured redirects and the adapter will output the vercel.json file with the configuration values.

### Patch Changes

- [[ref]]([ref]) [`39403c32f`]([ref]) Thanks a contributor! - Unflags support for `output: 'hybrid'` mode, which enables pre-rendering by default. The additional `experimental.hybridOutput` flag can be safely removed from your configuration.

- Updated dependencies [[`57f8d14c0`]([ref]), [`414eb19d2`]([ref]), [`a7e2b37ff`]([ref]), [`dd1a6b6c9`]([ref]), [`d72cfa7ca`]([ref]), [`144813f73`]([ref]), [`b5213654b`]([ref]), [`e3b8c6296`]([ref]), [`890a2bc98`]([ref]), [`39403c32f`]([ref]), [`101f03209`]([ref])]:
  - astro@2.6.0

## 3.4.1

### Patch Changes

- [[ref]]([ref]) [`f5a8cffac`]([ref]) Thanks a contributor! - Fix `imagesConfig` being wrongly spelt as `imageConfig` in the README

- Updated dependencies [[`8b041bf57`]([ref]), [`6c7df28ab`]([ref]), [`bf63f615f`]([ref]), [`ee2aca80a`]([ref]), [`7851f9258`]([ref]), [`bef3a75db`]([ref]), [`52af9ad18`]([ref]), [`f5063d0a0`]([ref]), [`cf621340b`]([ref]), [`2bda7fb0b`]([ref]), [`af3c5a2e2`]([ref]), [`f2f18b440`]([ref])]:
  - astro@2.5.6
  - @astrojs/webapi@2.2.0

## 3.4.0

### Minor Changes

- [[ref]]([ref]) [`c91e837e9`]([ref]) Thanks a contributor! - Add `edge-light` and `worker` import condition for worker bundling

### Patch Changes

- [[ref]]([ref]) [`06ca3702f`]([ref]) Thanks a contributor! - Correctly handle analytics id where present

- [[ref]]([ref]) [`719002ca5`]([ref]) Thanks a contributor! - Enable experimental support for hybrid SSR with pre-rendering enabled by default

  **astro.config.mjs**

  ```js
  import { defineConfig } from 'astro/config';
  export default defineConfig({
    output: 'hybrid',
    experimental: {
      hybridOutput: true,
    },
  });
  ```

  Then add `export const prerender =  false` to any page or endpoint you want to opt-out of pre-rendering.

  **src/pages/contact.astro**

  ```astro
  ---
  export const prerender = false;

  if (Astro.request.method === 'POST') {
    // handle form submission
  }
  ---

  <form method="POST">
    <input type="text" name="name" />
    <input type="email" name="email" />
    <button type="submit">Submit</button>
  </form>
  ```

- [[ref]]([ref]) [`2994bc52d`]([ref]) Thanks a contributor! - Add missing esbuild dependency

- [[ref]]([ref]) [`2994bc52d`]([ref]) Thanks a contributor! - Always build edge/worker runtime with Vite `webworker` SSR target

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref])]:
  - astro@2.5.0

## 3.3.0

### Minor Changes

- [[ref]]([ref]) [`6063f5657`]([ref]) Thanks a contributor! - Add support for using the Vercel Image Optimization API through `astro:assets`

### Patch Changes

- Updated dependencies [[`a8a319aef`]([ref]), [`a695e44ae`]([ref]), [`367e61776`]([ref]), [`77270cc2c`]([ref]), [`895fa07d8`]([ref]), [`72c6bf01f`]([ref]), [`e5bd084c0`]([ref])]:
  - astro@2.3.4

## 3.2.5

### Patch Changes

- [[ref]]([ref]) [`43230b2ca`]([ref]) Thanks a contributor! - Refactor static adapter to use updateConfig method

- Updated dependencies [[`4c7ba4da0`]([ref]), [`b6154d2d5`]([ref]), [`1f2699461`]([ref]), [`edabf01b4`]([ref]), [`0afff3274`]([ref])]:
  - astro@2.3.1

## 3.2.4

### Patch Changes

- [[ref]]([ref]) [`2e3125e18`]([ref]) Thanks a contributor! - Fix vercel edge private environment variables usage

- [[ref]]([ref]) [`00a2e1d7c`]([ref]) Thanks a contributor! - Fix warning syntax in README

## 3.2.3

### Patch Changes

- [[ref]]([ref]) [`84a464888`]([ref]) Thanks a contributor! - Revert change to environment variable

## 3.2.2

### Patch Changes

- [[ref]]([ref]) [`26daba8d9`]([ref]) Thanks a contributor! - Fix vercel analytics id not being set

- Updated dependencies [[`489dd8d69`]([ref]), [`a1a4f45b5`]([ref]), [`a1108e037`]([ref]), [`8b88e4cf1`]([ref]), [`d54cbe413`]([ref]), [`4c347ab51`]([ref]), [`ff0430786`]([ref]), [`2f2e572e9`]([ref]), [`7116c021a`]([ref])]:
  - astro@2.2.0

## 3.2.1

### Patch Changes

- [[ref]]([ref]) [`700a55549`]([ref]) Thanks a contributor! - Add back support for Astro.clientAddress

- Updated dependencies [[`acf78c5e2`]([ref]), [`04e624d06`]([ref]), [`cc90d7219`]([ref]), [`a9a6ae298`]([ref]), [`6a7cf0712`]([ref]), [`bfd67ea74`]([ref]), [`f6eddffa0`]([ref]), [`c63874090`]([ref]), [`d637d1ea5`]([ref]), [`637f9bc72`]([ref]), [`77a046e88`]([ref])]:
  - astro@2.1.3

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- Updated dependencies [[`fec583909`]([ref]), [`b087b83fe`]([ref]), [`694918a56`]([ref]), [`a20610609`]([ref]), [`a4a74ab70`]([ref]), [`75921b3cd`]([ref]), [`afbbc4d5b`]([ref])]:
  - astro@2.1.0
  - @astrojs/webapi@2.1.0

## 3.1.4

### Patch Changes

- [[ref]]([ref]) [`0e378c3b8`]([ref]) Thanks a contributor! - Fixed undici-related bug

- Updated dependencies [[`45501c531`]([ref]), [`ee8b2a067`]([ref]), [`02a7266e3`]([ref]), [`95164bfdd`]([ref])]:
  - astro@2.0.17

## 3.1.3

### Patch Changes

- [[ref]]([ref]) [`2eb73cb9d`]([ref]) Thanks a contributor! - Use .mjs extension when building to support CJS environments

- Updated dependencies [[`5e26bc891`]([ref]), [`a156ecbb7`]([ref]), [`ccd72e6bb`]([ref]), [`504c7bacb`]([ref]), [`63dda6ded`]([ref]), [`f91a7f376`]([ref])]:
  - astro@2.0.15

## 3.1.2

### Patch Changes

- [[ref]]([ref]) [`0fe74b664`]([ref]) Thanks a contributor! - Don’t inject analytics script in dev

- Updated dependencies [[`ef5cea4dc`]([ref]), [`2fec47848`]([ref])]:
  - astro@2.0.13

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`11e1fa988`]([ref]) Thanks a contributor! - Fix and improve Vercel adapter README

- Updated dependencies [[`436bd0934`]([ref]), [`a9bdd9cc4`]([ref]), [`938ad514c`]([ref]), [`c75d319ee`]([ref]), [`6fa6025b3`]([ref]), [`3390cb844`]([ref])]:
  - astro@2.0.10

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`23c60cfa4`]([ref]) Thanks a contributor! - Add vercel analytics support

### Patch Changes

- Updated dependencies [[`8bbdcf17d`]([ref]), [`ec2f2a31d`]([ref])]:
  - astro@2.0.9

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`b236b5cc8`]([ref]) Thanks a contributor! - Added second build step through esbuild, to allow framework defined build (vite build) and target defined bundling (esbuilt step)

- Updated dependencies [[`9bec6bc41`]([ref])]:
  - astro@2.0.6

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`93e633922`]([ref]), [`16dc36a87`]([ref]), [`01f3f463b`]([ref]), [`e2019be6f`]([ref]), [`05caf445d`]([ref]), [`49ab4f231`]([ref]), [`a342a486c`]([ref]), [`8fb28648f`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ce5c5dbd4`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`259a539d7`]([ref]), [`f7aa1ec25`]([ref]), [`4987d6f44`]([ref]), [`304823811`]([ref]), [`302e0ef8f`]([ref]), [`55cea0a9d`]([ref]), [`dd56c1941`]([ref]), [`9963c6e4d`]([ref]), [`46ecd5de3`]([ref]), [`be901dc98`]([ref]), [`f6cf92b48`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`116d8835c`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`7325df412`]([ref]), [`16c7d0bfd`]([ref]), [`c55fbcb8e`]([ref]), [`a9c292026`]([ref]), [`2a5786419`]([ref]), [`4a1cabfe6`]([ref]), [`a8d3e7924`]([ref]), [`fa8c131f8`]([ref]), [`64b8082e7`]([ref]), [`c4b0cb8bf`]([ref]), [`1f92d64ea`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`a3a7fc929`]([ref]), [`52209ca2a`]([ref]), [`5fd9208d4`]([ref]), [`5eba34fcc`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`5eba34fcc`]([ref]), [`2303f9514`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0
  - @astrojs/webapi@2.0.0

## 3.0.0-beta.1

<details>
<summary>See changes in 3.0.0-beta.1</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`01f3f463b`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`f7aa1ec25`]([ref]), [`302e0ef8f`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`c55fbcb8e`]([ref]), [`4a1cabfe6`]([ref]), [`c4b0cb8bf`]([ref]), [`1f92d64ea`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`52209ca2a`]([ref]), [`2303f9514`]([ref])]:
  - astro@2.0.0-beta.2
  - @astrojs/webapi@2.0.0-beta.0

</details>

## 3.0.0-beta.0

<details>
<summary>See changes in 3.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

</details>

## 2.4.0

### Minor Changes

- [[ref]]([ref]) [`a467139e1`]([ref]) Thanks a contributor! - Ignore warnings when traced file fails to parse

## 2.3.6

### Patch Changes

- [[ref]]([ref]) [`4d9ef23b6`]([ref]) Thanks a contributor! - Support node-fetch and Node 18 fetch

## 2.3.5

### Patch Changes

- [[ref]]([ref]) [`a1885ea2f`]([ref]) Thanks a contributor! - Updated request-transform methods

## 2.3.4

### Patch Changes

- [[ref]]([ref]) [`ee750087c`]([ref]) Thanks a contributor! - Allows @astrojs/image to be used in Vercel SSR

## 2.3.3

### Patch Changes

- [[ref]]([ref]) [`070da6a79`]([ref]) Thanks a contributor! - Fixes unknown error when using vercel/static

- Updated dependencies [[`b6a478f37`]([ref])]:
  - @astrojs/webapi@1.1.1

## 2.3.2

### Patch Changes

- [[ref]]([ref]) [`abf41da77`]([ref]) Thanks a contributor! - Edge adapter includes all the generated files (all files inside `dist/`) instead of only `entry.mjs`

## 2.3.1

### Patch Changes

- [[ref]]([ref]) [`fad25aef2`]([ref]) Thanks a contributor! - Fixed [ref]

## 2.3.0

### Minor Changes

- [[ref]]([ref]) [`f8198d250`]([ref]) Thanks a contributor! - Minify Edge Function output to save space

- [[ref]]([ref]) [`cd25abae5`]([ref]) Thanks a contributor! - Added `includeFiles` and `excludeFiles` options

## 2.2.0

### Minor Changes

- [[ref]]([ref]) [`e55af8a23`]([ref]) Thanks a contributor! - # New build configuration

  The ability to customize SSR build configuration more granularly is now available in Astro. You can now customize the output folder for `server` (the server code for SSR), `client` (your client-side JavaScript and assets), and `serverEntry` (the name of the entrypoint server module). Here are the defaults:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    output: 'server',
    build: {
      server: './dist/server/',
      client: './dist/client/',
      serverEntry: 'entry.mjs',
    },
  });
  ```

  These new configuration options are only supported in SSR mode and are ignored when building to SSG (a static site).

  ## Integration hook change

  The integration hook `astro:build:start` includes a param `buildConfig` which includes all of these same options. You can continue to use this param in Astro 1.x, but it is deprecated in favor of the new `build.config` options. All of the built-in adapters have been updated to the new format. If you have an integration that depends on this param we suggest upgrading to do this instead:

  ```js
  export default function myIntegration() {
    return {
      name: 'my-integration',
      hooks: {
        'astro:config:setup': ({ updateConfig }) => {
          updateConfig({
            build: {
              server: '...',
            },
          });
        },
      },
    };
  }
  ```

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`c1f991408`]([ref]) Thanks a contributor! - - Upgraded @vercel/nft to 0.22.1
  - Fix monorepos ([ref])

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`d3091f89e`]([ref]) Thanks a contributor! - Adds the Astro.cookies API

  `Astro.cookies` is a new API for manipulating cookies in Astro components and API routes.

  In Astro components, the new `Astro.cookies` object is a map-like object that allows you to get, set, delete, and check for a cookie's existence (`has`):

  ```astro
  ---
  type Prefs = {
    darkMode: boolean;
  };

  Astro.cookies.set<Prefs>(
    'prefs',
    { darkMode: true },
    {
      expires: '1 month',
    },
  );

  const prefs = Astro.cookies.get<Prefs>('prefs').json();
  ---

  <body data-theme={prefs.darkMode ? 'dark' : 'light'}></body>
  ```

  Once you've set a cookie with Astro.cookies it will automatically be included in the outgoing response.

  This API is also available with the same functionality in API routes:

  ```js
  export function post({ cookies }) {
    cookies.set('loggedIn', false);

    return new Response(null, {
      status: 302,
      headers: {
        Location: '/login',
      },
    });
  }
  ```

  See [the RFC](https://github.com/withastro/rfcs/blob/main/proposals/0025-cookie-management.md) to learn more.

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`fb91d04a5`]([ref]) Thanks a contributor! - Set SSR target webworker

- Updated dependencies [[`5e4c5252b`]([ref])]:
  - @astrojs/webapi@1.1.0

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`16113c3ae`]([ref]) Thanks a contributor! - Use Edge Functions instead of Edge Middlewares

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`742966456`]([ref]) Thanks a contributor! - Adding the `withastro` keyword to include the adapters on the [Integrations Catalog](https://astro.build/integrations)

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`7820096e1`]([ref]) Thanks a contributor! - Fix react-dom on Vercel edge

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

### Patch Changes

- Updated dependencies [[`04ad44563`]([ref])]:
  - @astrojs/webapi@1.0.0

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`54b33d50f`]([ref]) Thanks a contributor! - Add explicit errors when omitting output config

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

* [[ref]]([ref]) [`0cc6ede36`]([ref]) Thanks a contributor! - Support for 404 and 500 pages in SSR

- [[ref]]([ref]) [`5a23483ef`]([ref]) Thanks a contributor! - Adds support for Astro.clientAddress

  The new `Astro.clientAddress` property allows you to get the IP address of the requested user.

  ```astro

  ```

  This property is only available when building for SSR, and only if the adapter you are using supports providing the IP address. If you attempt to access the property in a SSG app it will throw an error.

* [[ref]]([ref]) [`1666fdb4c`]([ref]) Thanks a contributor! - Removed requirement for `ENABLE_VC_BUILD=1`, since Build Output v3 is now stable. [Learn more](https://vercel.com/blog/build-output-api).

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

- Updated dependencies [[`4de53ecc`]([ref])]:
  - @astrojs/webapi@0.12.0

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`9d01f93b`]([ref]) Thanks a contributor! - Remove `nodeVersion` option for `serverless` target. Now it is inferred from Vercel

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`945f5c68`]([ref]) Thanks a contributor! - Added typescript definitions

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`114bf63e`]([ref]) Thanks a contributor! - **[BREAKING]** Now with Build Output API (v3)! [See the README to get started](https://code.example.com/withastro/astro/tree/main/packages/integrations/vercel#readme).
  - `trailingSlash` redirects works without a `vercel.json` file: just configure them inside your `astro.config.mjs`
  - Multiple deploy targets: `edge`, `serverless` and `static`!
  - When building to `serverless`, your code isn't transpiled to CJS anymore.

  **Migrate from v0.1**
  1. Change the import inside `astro.config.mjs`:
     ```diff
     - import vercel from '@astrojs/vercel';
     + import vercel from '@astrojs/vercel/serverless';
     ```
  2. Rename the `ENABLE_FILE_SYSTEM_API` environment variable to `ENABLE_VC_BUILD`, as Vercel changed it.
  3. The output folder changed from `.output` to `.vercel/output` — you may need to update your `.gitignore`.

## 0.1.4

### Patch Changes

- [`cafd36ef`]([ref]) Thanks a contributor! - Update README

* [[ref]]([ref]) [`eaad1769`]([ref]) Thanks a contributor! - Fixed `trailingSlash` for non-HTML pages

- [[ref]]([ref]) [`725c44a7`]([ref]) Thanks a contributor! - Support trailingSlash

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`b0ba22c5`]([ref]) Thanks a contributor! - Fixed issues when converting from ESM to CJS

* [[ref]]([ref]) [`4ac37973`]([ref]) Thanks a contributor! - Added warning when `ENABLE_FILE_SYSTEM_API` is not found

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`f665d1a2`]([ref]) Thanks a contributor! - Support dynamic paths

## 0.1.1

### Patch Changes

- [`815d62f1`]([ref]) Thanks a contributor! - no changes.

## 0.1.0

### Patch Changes

- [[ref]]([ref]) [`982f64f6`]([ref]) Thanks a contributor! - Updated esbuild

* [[ref]]([ref]) [`8bd49c95`]([ref]) Thanks a contributor! - Updated integrations' `astro:build:done` hook: now it matches the client dist when using SSR

- [[ref]]([ref]) [`8c04ff1f`]([ref]) Thanks a contributor! - Allows adapters to export default

* [[ref]]([ref]) [`b5ed099e`]([ref]) Thanks a contributor! - Fixed build directory and clean-up

## 0.0.3-beta.1

### Patch Changes

- [[ref]]([ref]) [`8c04ff1f`]([ref]) Thanks a contributor! - Allows adapters to export default

## 0.0.3-beta.0

### Patch Changes

- [[ref]]([ref]) [`8bd49c95`]([ref]) Thanks a contributor! - Updated integrations' `astro:build:done` hook: now it matches the client dist when using SSR

* [[ref]]([ref]) [`b5ed099e`]([ref]) Thanks a contributor! - Fixed build directory and clean-up

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`e30aa4df`]([ref]) Thanks a contributor! - Add a Vercel adapter for SSR
