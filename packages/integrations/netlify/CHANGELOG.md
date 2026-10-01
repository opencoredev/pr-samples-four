# @astrojs/netlify

## 8.2.6

### Patch Changes

- [[ref]]([ref]) [`7a698ca`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes skew protection to include the build assets directory (`/_astro/` by default) in `skew-protection.json` patterns, preventing lazy-hydrated islands from loading duplicate framework instances after a redeploy
- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 8.2.5

### Patch Changes

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0
  - @astrojs/underscore-redirects@1.0.4

## 8.2.4

### Patch Changes

- [[ref]]([ref]) [`e362d4c`]([ref]) Thanks a contributor! - Fixes generated Netlify Image CDN allowlists to reject remote URLs that contain an allowed image origin only within their path or query string

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 8.2.3

### Patch Changes

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4
  - @astrojs/underscore-redirects@1.0.4

## 8.2.2

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3
  - @astrojs/underscore-redirects@1.0.4

## 8.2.1

### Patch Changes

- Updated dependencies [[`0891ac9`]([ref])]:
  - @astrojs/underscore-redirects@1.0.4

## 8.2.0

### Minor Changes

- [[ref]]([ref]) [`90c98ae`]([ref]) Thanks a contributor! - When `session: false` is set in `astro.config`, the adapter no longer auto-wires the Netlify Blobs session driver. Combined with the matching `astro` change, this lets the session runtime tree-shake out of the function bundle.

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 8.1.3

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2
  - @astrojs/underscore-redirects@1.0.3

## 8.1.2

### Patch Changes

- [[ref]]([ref]) [`ee74c28`]([ref]) Thanks a contributor! - Fixes the generated Netlify Image CDN `remote_images` patterns so that regex metacharacters (such as `.`) in `image.remotePatterns` (`hostname`, `pathname`) and `image.domains` are matched literally instead of behaving like wildcards. This makes the generated patterns consistent with how Astro matches these values elsewhere.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 8.1.1

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1
  - @astrojs/underscore-redirects@1.0.3

## 8.1.0

### Minor Changes

- [[ref]]([ref]) [`f56d9e7`]([ref]) Thanks a contributor! - Adds `edgeFunctions` to the `devFeatures` adapter option, allowing users to disable Netlify Edge Function emulation during `astro dev`

  Some npm packages that access the filesystem at initialization (e.g. `node-html-parser`) fail inside the edge function sandbox with "Reading or writing files with Edge Functions is not supported yet." You can now disable edge function emulation to avoid this error:

  ```js
  import netlify from '@astrojs/netlify';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    adapter: netlify({
      devFeatures: {
        edgeFunctions: false,
      },
    }),
  });
  ```

  Edge functions will still work in production builds and via `netlify dev`.

### Patch Changes

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 8.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Minor Changes

- [[ref]]([ref]) [`9a53f77`]([ref]) Thanks a contributor! - Adds a CDN cache provider for Astro [route caching](https://docs.astro.build/en/guides/caching/) on Netlify

  #### Setup

  Import `cacheNetlify()` from `@astrojs/netlify/cache` and set it as your cache provider:

  ```js
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify';
  import { cacheNetlify } from '@astrojs/netlify/cache';

  export default defineConfig({
    adapter: netlify(),
    cache: {
      provider: cacheNetlify(),
    },
  });
  ```

  #### Caching responses

  Use `Astro.cache.set()` in your pages and API routes to cache responses on Netlify's edge network. The provider uses [Netlify's durable cache](https://docs.netlify.com/platform/caching/#durable-directive) so cached responses are shared across all edge nodes, reducing function invocations.

  ```astro
  ---
  Astro.cache.set({ maxAge: 300, tags: ['products'] });
  const data = await fetchProducts();
  ---

  <ProductList items={data} />
  ```

  You can also set cache rules for groups of routes in your config:

  ```js
  cache: { provider: cacheNetlify() },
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

  Both tag-based and path-based invalidation are supported.

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 8.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 8.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 7.0.13

### Patch Changes

- [[ref]]([ref]) [`1310277`]([ref]) Thanks a contributor! - Hardens `remotePatterns` regex generation to match canonical wildcard semantics more strictly

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 7.0.12

### Patch Changes

- [[ref]]([ref]) [`9e6edc2`]([ref]) Thanks a contributor! - Fixes a link in the documentation specifying where to open an issue for the adapter.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 7.0.11

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0
  - @astrojs/underscore-redirects@1.0.3

## 7.0.10

### Patch Changes

- [[ref]]([ref]) [`03b8f7f`]([ref]) Thanks a contributor! - Updates `typescript` to v6. No changes are needed from users.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 7.0.9

### Patch Changes

- [[ref]]([ref]) [`04fdbb2`]([ref]) Thanks a contributor! - Updates internal dependencies

- Updated dependencies [[`d365c97`]([ref])]:
  - @astrojs/internal-helpers@0.9.1
  - @astrojs/underscore-redirects@1.0.3

## 7.0.8

### Patch Changes

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0
  - @astrojs/underscore-redirects@1.0.3

## 7.0.7

### Patch Changes

- [[ref]]([ref]) [`c62516b`]([ref]) Thanks a contributor! - Fixes a bug where remote image dimensions were not validated during static builds on Netlify.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 7.0.6

### Patch Changes

- Updated dependencies [[`814406d`]([ref])]:
  - @astrojs/underscore-redirects@1.0.3

## 7.0.5

### Patch Changes

- [[ref]]([ref]) [`ccb6a9c`]([ref]) Thanks a contributor! - Fixes server islands returning 404 in production when using `output: 'static'` (the default)

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.2

## 7.0.4

### Patch Changes

- Updated dependencies [[`3b8d473`]([ref])]:
  - @astrojs/underscore-redirects@1.0.2

## 7.0.3

### Patch Changes

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.1

## 7.0.2

### Patch Changes

- [[ref]]([ref]) [`bb2b8f5`]([ref]) Thanks a contributor! - Fixes an issue where the adapter would cause a series of warnings during the build.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.1

## 7.0.1

### Patch Changes

- Updated dependencies [[`e20474b`]([ref])]:
  - @astrojs/underscore-redirects@1.0.1

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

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

- [[ref]]([ref]) [`94b4a46`]([ref]) Thanks a contributor! - Adds support for the `fit` option to the image service

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Adds new `middlewareMode` adapter feature and deprecates `edgeMiddleware` option

  The `edgeMiddleware` option is now deprecated and will be removed in a future major release, so users should transition to using the new `middlewareMode` feature as soon as possible.

  ```diff
  export default defineConfig({
    adapter: netlify({
  -    edgeMiddleware: true
  +    middlewareMode: 'edge'
    })
  })
  ```

- [[ref]]([ref]) [`f361730`]([ref]) Thanks a contributor! - Adds new session driver object shape

  For greater flexibility and improved consistency with other Astro code, session drivers are now specified as an object:

  ```diff
  -import { defineConfig } from 'astro/config'
  +import { defineConfig, sessionDrivers } from 'astro/config'

  export default defineConfig({
    session: {
  -    driver: 'redis',
  -    options: {
  -      url: process.env.REDIS_URL
  -    },
  +    driver: sessionDrivers.redis({
  +      url: process.env.REDIS_URL
  +    }),
    }
  })
  ```

  Specifying the session driver as a string has been deprecated, but will continue to work until this feature is removed completely in a future major version. The object shape is the current recommended and documented way to configure a session driver.

- [[ref]]([ref]) [`736216b`]([ref]) Thanks a contributor! - Updates the implementation to use the new Adapter API

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`2de969d`]([ref]) Thanks a contributor! - Adds a new `clientAddress` option to the `createContext()` function

  Providing this value gives adapter and middleware authors explicit control over the client IP address. When not provided, accessing `clientAddress` throws an error consistent with other contexts where it is not set by the adapter.

  Additionally, both of the official Netlify and Vercel adapters have been updated to provide this information in their edge middleware.

  ```js
  import { createContext } from 'astro/middleware';

  createContext({
    clientAddress: context.headers.get('x-real-ip'),
  });
  ```

- [[ref]]([ref]) [`52a7efd`]([ref]) Thanks a contributor! - Fixes builds that were failing with "Entry module cannot be external" error when using the Netlify adapter

  This error was preventing sites from building after recent internal changes. Your builds should now work as expected without any changes to your code.

- [[ref]]([ref]) [`19ba822`]([ref]) Thanks a contributor! - Fixes server-rendered routes returning 404 errors

  A configuration error in the build output prevented Netlify from correctly routing requests to server-rendered pages, causing them to return 404 errors. This fix ensures that all server routes are properly handled by the Netlify SSR function.

- [[ref]]([ref]) [`94b4a46`]([ref]) Thanks a contributor! - Fixes the image CDN being used in development despite being disabled in certain cases

- [[ref]]([ref]) [`ee7e53f`]([ref]) Thanks a contributor! - Updates to use the new Adapter API

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - Updates to new Adapter API introduced in v6

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`cf6ea6b`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.14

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

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.13

### Patch Changes

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.12

### Minor Changes

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Adds new `middlewareMode` adapter feature and deprecates `edgeMiddleware` option

  The `edgeMiddleware` option is now deprecated and will be removed in a future major release, so users should transition to using the new `middlewareMode` feature as soon as possible.

  ```diff
  export default defineConfig({
    adapter: netlify({
  -    edgeMiddleware: true
  +    middlewareMode: 'edge'
    })
  })
  ```

### Patch Changes

- [[ref]]([ref]) [`19ba822`]([ref]) Thanks a contributor! - Fixes server-rendered routes returning 404 errors

  A configuration error in the build output prevented Netlify from correctly routing requests to server-rendered pages, causing them to return 404 errors. This fix ensures that all server routes are properly handled by the Netlify SSR function.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.11

### Patch Changes

- [[ref]]([ref]) [`52a7efd`]([ref]) Thanks a contributor! - Fixes builds that were failing with "Entry module cannot be external" error when using the Netlify adapter

  This error was preventing sites from building after recent internal changes. Your builds should now work as expected without any changes to your code.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.10

### Patch Changes

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - Updates to new Adapter API introduced in v6

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.9

### Patch Changes

- [[ref]]([ref]) [`ee7e53f`]([ref]) Thanks a contributor! - Updates to use the new Adapter API

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.8

### Minor Changes

- [[ref]]([ref]) [`736216b`]([ref]) Thanks a contributor! - Updates the implementation to use the new Adapter API

### Patch Changes

- Updated dependencies [[`a164c77`]([ref]), [`a18d727`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.1
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.7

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

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.6

### Patch Changes

- Updated dependencies [[`240c317`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.0
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-beta.5

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 7.0.0-alpha.4

### Minor Changes

- [[ref]]([ref]) [`f361730`]([ref]) Thanks a contributor! - Adds new session driver object shape

  For greater flexibility and improved consistency with other Astro code, session drivers are now specified as an object:

  ```diff
  -import { defineConfig } from 'astro/config'
  +import { defineConfig, sessionDrivers } from 'astro/config'

  export default defineConfig({
    session: {
  -    driver: 'redis',
  -    options: {
  -      url: process.env.REDIS_URL
  -    },
  +    driver: sessionDrivers.redis({
  +      url: process.env.REDIS_URL
  +    }),
    }
  })
  ```

  Specifying the session driver as a string has been deprecated, but will continue to work until this feature is removed completely in a future major version. The object shape is the current recommended and documented way to configure a session driver.

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-alpha.3

### Minor Changes

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 7.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0

## 6.6.4

### Patch Changes

- [[ref]]([ref]) [`d8e64ef`]([ref]) Thanks a contributor! - Fixes the links to Astro Docs so that they match the current docs structure.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.6.3

### Patch Changes

- [[ref]]([ref]) [`c17767a`]([ref]) Thanks a contributor! - Fixes a case where disabling the local image CDN wasn't possible

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.6.2

### Patch Changes

- [[ref]]([ref]) [`0419985`]([ref]) Thanks a contributor! - Upgrades the `@netlify/functions` dependency to v5. This removes 82 MB and 310 dependencies from the dependency tree

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.6.1

### Patch Changes

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5
  - @astrojs/underscore-redirects@1.0.0

## 6.6.0

### Minor Changes

- [[ref]]([ref]) [`9b3241d`]([ref]) Thanks a contributor! - Enables Netlify's skew protection feature for Astro sites deployed on Netlify. Skew protection ensures that your site's client and server versions stay synchronized during deployments, preventing issues where users might load assets from a newer deployment while the server is still running the older version.

  When you deploy to Netlify, the deployment ID is now automatically included in both asset requests and API calls, allowing Netlify to serve the correct version to every user. These are set for built-in features (Actions, View Transitions, Server Islands, Prefetch). If you are making your own fetch requests to your site, you can include the header manually using the `DEPLOY_ID` environment variable:

  ```js
  const response = await fetch('/api/endpoint', {
    headers: {
      'X-Netlify-Deploy-ID': import.meta.env.DEPLOY_ID,
    },
  });
  ```

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.13

### Patch Changes

- [[ref]]([ref]) [`9261996`]([ref]) Thanks a contributor! - Fixes a bug that caused too many files to be bundled in SSR

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.12

### Patch Changes

- [[ref]]([ref]) [`d9634d3`]([ref]) Thanks a contributor! - Fixes a bug that caused too many files to be bundled in SSR

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4
  - @astrojs/underscore-redirects@1.0.0

## 6.5.11

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3
  - @astrojs/underscore-redirects@1.0.0

## 6.5.10

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.9

### Patch Changes

- [[ref]]([ref]) [`4823c42`]([ref]) Thanks a contributor! - Updates `context.netlify` to implement all its properties

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.8

### Patch Changes

- [[ref]]([ref]) [`77b18fb`]([ref]) Thanks a contributor! - Increases the minimum supported version of Astro to 5.7.0

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.7

### Patch Changes

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2
  - @astrojs/underscore-redirects@1.0.0

## 6.5.6

### Patch Changes

- [[ref]]([ref]) [`1e1cef0`]([ref]) Thanks a contributor! - Fixes a bug where the adapter would cause a runtime error when calling `astro build` in CI environments.

## 6.5.5

### Patch Changes

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1
  - @astrojs/underscore-redirects@1.0.0

## 6.5.4

### Patch Changes

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0
  - @astrojs/underscore-redirects@1.0.0

## 6.5.3

### Patch Changes

- [[ref]]([ref]) [`798b5fa`]([ref]) Thanks a contributor! - Adds mock feature flags in dev

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.2

### Patch Changes

- [[ref]]([ref]) [`69d6871`]([ref]) Thanks a contributor! - Upgrades Netlify Vite plugin to fix error in edge functions.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.1

### Patch Changes

- [[ref]]([ref]) [`38c2255`]([ref]) Thanks a contributor! - Fixes a bug that caused remote images to sometimes not display correctly when using the Netlify Image CDN in local dev

- [[ref]]([ref]) [`38c2255`]([ref]) Thanks a contributor! - Adds a new `devFeatures` configuration option to control some of the behaviors introduced in `@astrojs/netlify@6.5.0`, which introduced Netlify production features into the dev environment.

  You can now individually configure whether or not to populate your environment with the variables from your linked Netlify site (now disabled by default), and use a local version of the Netlify Image CDN for images (still enabled by default) when running `astro dev`.

  Additionally, the adapter no longer injects environment variables from Netlify by default when running `astro dev`.

  `@astrojs/netlify@6.5.0` introduced a potentially breaking change that enabled injecting Netlify environment variables in `astro dev` by default. This could lead to unexpected behavior in Astro projects that do not expect these variables to be present. This now defaults to disabled, and users can enable it by setting the `devFeatures.environmentVariables` option in their Astro config. Similarly, you can use `devFeatures.images` to disable using the Netlify Image CDN locally if needed:

  ```js
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify';

  export default defineConfig({
    adapter: netlify({
      devFeatures: {
        environmentVariables: true,
        images: false,
      },
    }),
  });
  ```

  You can also set `devFeatures` to `true` or `false` to enable or disable all configurable dev features:

  ```js
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify';
  export default defineConfig({
    adapter: netlify({
      devFeatures: true,
    }),
  });
  ```

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.5.0

### Minor Changes

- [[ref]]([ref]) [`faa0eff`]([ref]) Thanks a contributor! - Updates the adapter to use Netlify's [Vite plugin](https://www.npmjs.com/package/@netlify/vite-plugin) in development.

This is an implementation update that does not require any change to your project code, but means that `astro dev` will run with an environment closer to a production deploy on Netlify. This brings several benefits you'll now notice working in dev mode!

For example, your project running in development mode will now use local versions of the Netlify Image CDN for images, and a local Blobs server for sessions. It will also populate your environment with the variables from your linked Netlify site.

While not required for fully static, prerendered web sites, you may still wish to add this for the additional benefits of now working in a dev environment closer to your Netlify production deploy, as well as to take advantage of Netlify-exclusive features such as the Netlify Image CDN.

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.4.1

### Patch Changes

- [[ref]]([ref]) [`db8f8be`]([ref]) Thanks a contributor! - Fixes the internal implementation of the new feature `experimentalStaticHeaders`, where dynamic routes
  were mapped to use always the same header.
- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 6.4.0

### Minor Changes

- [[ref]]([ref]) [`de82ef2`]([ref]) Thanks a contributor! - Adds support for the [experimental static headers Astro feature](https://docs.astro.build/en/reference/adapter-reference/#experimentalstaticheaders).

  When the feature is enabled via option `experimentalStaticHeaders`, and [experimental Content Security Policy](https://docs.astro.build/en/reference/experimental-flags/csp/) is enabled, the adapter will generate `Response` headers for static pages, which allows support for CSP directives that are not supported inside a `<meta>` tag (e.g. `frame-ancestors`).

  ```js
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify';

  export default defineConfig({
    adapter: netlify({
      experimentalStaticHeaders: true,
    }),
    experimental: {
      cps: true,
    },
  });
  ```

### Patch Changes

- Updated dependencies [[`de82ef2`]([ref]), [`de82ef2`]([ref]), [`de82ef2`]([ref])]:
  - @astrojs/underscore-redirects@1.0.0

## 6.3.4

### Patch Changes

- [[ref]]([ref]) [`7036b05`]([ref]) Thanks a contributor! - Fixes an issue where the adapter didn't take into consideration the `outDir` configuration.

- [[ref]]([ref]) [`9371a67`]([ref]) Thanks a contributor! - Fixes an issue with SVGs not rendering with image-cdn enabled, due to invalid source path parsing.

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.1

## 6.3.3

### Patch Changes

- [[ref]]([ref]) [`7910fea`]([ref]) Thanks a contributor! - Unify imported images detection across adapters

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.1

## 6.3.2

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.1

## 6.3.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

- Updated dependencies [[`5dd2d3f`]([ref])]:
  - @astrojs/underscore-redirects@0.6.1

## 6.3.0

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

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 6.2.6

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 6.2.5

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 6.2.4

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 6.2.3

### Patch Changes

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1
  - @astrojs/underscore-redirects@0.6.0

## 6.2.2

### Patch Changes

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

- Updated dependencies [[`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0
  - @astrojs/underscore-redirects@0.6.0

## 6.2.1

### Patch Changes

- [[ref]]([ref]) [`2e1321e`]([ref]) Thanks a contributor! - Uses `tinyglobby` for globbing files

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 6.2.0

### Minor Changes

- [[ref]]([ref]) [`1b5037b`]([ref]) Thanks a contributor! - Adds `includedFiles` and `excludedFiles` configuration options to customize SSR function bundle contents.

  The `includeFiles` property allows you to explicitly specify additional files that should be bundled with your function. This is useful for files that aren't automatically detected as dependencies, such as:
  - Data files loaded using `fs` operations
  - Configuration files
  - Template files

  Similarly, you can use the `excludeFiles` property to prevent specific files from being bundled that would otherwise be included. This is helpful for:
  - Reducing bundle size
  - Excluding large binaries
  - Preventing unwanted files from being deployed

  ```js
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify';

  export default defineConfig({
    // ...
    output: 'server',
    adapter: netlify({
      includeFiles: ['./my-data.json'],
      excludeFiles: ['./node_modules/package/**/*', './src/**/*.test.js'],
    }),
  });
  ```

  See the [Netlify adapter documentation](https://docs.astro.build/en/guides/integrations-guide/netlify/#including-or-excluding-files) for detailed usage instructions and examples.

- [[ref]]([ref]) [`8d4e566`]([ref]) Thanks a contributor! - Automatically configures Netlify Blobs storage when experimental session enabled

  If the `experimental.session` flag is enabled when using the Netlify adapter, Astro will automatically configure the session storage using the Netlify Blobs driver. You can still manually configure the session storage if you need to use a different driver or want to customize the session storage configuration.

  See [the experimental session docs](https://docs.astro.build/en/reference/experimental-flags/sessions/) for more information on configuring session storage.

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`4b5cd22`]([ref]) Thanks a contributor! - Stabilizes `astro:env` secrets support

### Patch Changes

- [[ref]]([ref]) [`83cedad`]([ref]) Thanks a contributor! - Improves Astro 5 support

- [[ref]]([ref]) [`012b31d`]([ref]) Thanks a contributor! - Refactor of the redirects logic

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`9d98b8a`]([ref]) Thanks a contributor! - Fixes an error where edge middleware would incorrectly assign locals

- [[ref]]([ref]) [`f3739be`]([ref]) Thanks a contributor! - Correctly pass Netlify context in edge middleware

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`e02b54a`]([ref]) Thanks a contributor! - Removed support for the Squoosh image service. As the underlying library `libsquoosh` is no longer maintained, and the image service sees very little usage we have decided to remove it from Astro.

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

- [[ref]]([ref]) [`e02b54a`]([ref]) Thanks a contributor! - Deprecates the `functionPerRoute` option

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

- [[ref]]([ref]) [`e7881f7`]([ref]) Thanks a contributor! - Updates internal code to works with Astro 5 changes to hybrid rendering. No changes are necessary to your project, apart from using Astro 5

- [[ref]]([ref]) [`776a266`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`f248546`]([ref]) Thanks a contributor! - Updates esbuild dependency to v0.24.0

- [[ref]]([ref]) [`3a49eb7`]([ref]) Thanks a contributor! - Updates internal code for Astro 5 changes. No changes is required to your project, apart from using Astro 5

### Minor Changes

- [[ref]]([ref]) [`bb725b7`]([ref]) Thanks a contributor! - Cleans up `astro:env` support

## 6.0.0-beta.1

### Major Changes

- [`f248546`]([ref]) Thanks a contributor! - Updates esbuild dependency to v0.24.0

## 6.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`e02b54a`]([ref]) Thanks a contributor! - Removed support for the Squoosh image service. As the underlying library `libsquoosh` is no longer maintained, and the image service sees very little usage we have decided to remove it from Astro.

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

- [[ref]]([ref]) [`e02b54a`]([ref]) Thanks a contributor! - Deprecates the `functionPerRoute` option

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

- [[ref]]([ref]) [`e7881f7`]([ref]) Thanks a contributor! - Updates internal code to works with Astro 5 changes to hybrid rendering. No changes are necessary to your project, apart from using Astro 5

- [[ref]]([ref]) [`776a266`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`3a49eb7`]([ref]) Thanks a contributor! - Updates internal code for Astro 5 changes. No changes is required to your project, apart from using Astro 5

### Minor Changes

- [[ref]]([ref]) [`bb725b7`]([ref]) Thanks a contributor! - Cleans up `astro:env` support

## 5.5.4

### Patch Changes

- [[ref]]([ref]) [`1b18e67`]([ref]) Thanks a contributor! - Fixes `context.rewrite` in edge middleware

## 5.5.3

### Patch Changes

- [[ref]]([ref]) [`3f280f1`]([ref]) Thanks a contributor! - Allows `-` in hostnames for Netlify Image CDN RegEx

## 5.5.2

### Patch Changes

- [[ref]]([ref]) [`46fbb26`]([ref]) Thanks a contributor! - Prevent crawling for dependencies outside of the workspace root

## 5.5.1

### Patch Changes

- [[ref]]([ref]) [`2248bc7`]([ref]) Thanks a contributor! - Apply polyfills immediately on function execution

  This moves up when the polyfills are applied so that they are present before Astro runs, preventing a race condition that can cause `crypto` to not be defined early enough in Node 18.

## 5.5.0

### Minor Changes

- [[ref]]([ref]) [`6dd65a0`]([ref]) Thanks a contributor! - Sets immutable cache headers for static assets

## 5.4.0

### Minor Changes

- [[ref]]([ref]) [`a45eb36`]([ref]) Thanks a contributor! - Refactors the adapter to use the Netlify Frameworks API

### Patch Changes

- [[ref]]([ref]) [`e2ecf64`]([ref]) Thanks a contributor! - Allows support for `node:` prefixed imports if using the Adapter with `edgeMiddleware: true`

## 5.3.5

### Patch Changes

- [[ref]]([ref]) [`d81806a`]([ref]) Thanks a contributor! - Fixes a regression where edge middleware tried to bundle node builtins

## 5.3.4

### Patch Changes

- [[ref]]([ref]) [`55a3e1a`]([ref]) Thanks a contributor! - Fixes an issue where files were not included in the SSR function when built in a monorepo

## 5.3.3

### Patch Changes

- [[ref]]([ref]) [`8a00cad`]([ref]) Thanks a contributor! - Improves performance for serverless function builds by not bundling dependencies

## 5.3.2

### Patch Changes

- [[ref]]([ref]) [`ee840fa`]([ref]) Thanks a contributor! - Fixes `astro:env` getSecret compatibility

## 5.3.1

### Patch Changes

- [[ref]]([ref]) [`65337f3`]([ref]) Thanks a contributor! - Fixes backwards compatibility with Astro <= 4.9

## 5.3.0

### Minor Changes

- [[ref]]([ref]) [`4a28bf6`]([ref]) Thanks a contributor! - Adds support for experimental `astro:env` released in Astro 4.10

## 5.2.1

### Patch Changes

- [[ref]]([ref]) [`3fa962d`]([ref]) Thanks a contributor! - Fixes an issue with edge middleware where `process.env` was not defined, by using a polyfill to shim it

## 5.2.0

### Minor Changes

- [[ref]]([ref]) [`79ebfa4c9e2f84309edb35481ad9cd1f3c7e5eb4`]([ref]) Thanks a contributor! - Adds support for `image.remotePatterns` and `images.domains` with Netlify Image CDN

## 5.1.3

### Patch Changes

- [[ref]]([ref]) [`bc9ee99c7333ae29e4d4184059c09650330fd0d9`]([ref]) Thanks a contributor! - Fixes an issue where some astro CLI commands failed with `crypto is not defined` on Astro 4.4.0 and earlier.

## 5.1.2

### Patch Changes

- [[ref]]([ref]) [`994985547c2d2bc8c66b76f996257e68f8187a14`]([ref]) Thanks a contributor! - Fixes an issue where enabling `edgeMiddleware` failed to bundle a dependency (`cssesc`) introduced in Astro 4.2.5.

## 5.1.1

### Patch Changes

- [[ref]]([ref]) [`07217c07e89d4596b464d05c4873e7039aa616f4`]([ref]) Thanks a contributor! - Fixes bug where prerendered 404 pages were served as `text/plain` instead of `text/html` for hybrid/server apps, leading to browsers displaying source code instead of rendering it

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`816bdc42e0665904e418dd0137bd6a7c8c74307f`]([ref]) Thanks a contributor! - Implements verification for edge middleware. This is a security measure to ensure that your serverless functions are only ever called by your edge middleware and not by a third party.

  When `edgeMiddleware` is enabled, the serverless function will now respond with `403 Forbidden` for requests that are not verified to have come from the generated edge middleware. No user action is necessary.

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`06bae52f26d1df1368581aa859f332141db00c1b`]([ref]) Thanks a contributor! - Fixes a bug in the Netlify Adapter where prerendered 404.astro pages weren't shown on hybrid/server deployments.

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`2b5aaa4cfeda4bc7f1bf8db6210162c495866a95`]([ref]) Thanks a contributor! - Updates the internals of the integration to support Astro 4.0. See this [upstream pull request]([ref]) for additional details. **Warning:** Make sure to upgrade your Astro version to `>4.2` as previous versions are no longer supported.

## 4.1.1

### Patch Changes

- [[ref]]([ref]) [`36434f0c631cb963c748a11679cf7a96cd605d8e`]([ref]) Thanks a contributor! - Updates the behavior of the `cacheOnDemandPages` setting to only cache GET/HEAD requests by default

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`cf39b9d`]([ref]) Thanks a contributor! - Adds opt-out option for Image CDN.

## 4.0.2

### Patch Changes

- [[ref]]([ref]) [`89f7c01`]([ref]) Thanks a contributor! - Updates Netlify README.md

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`755058d`]([ref]) Thanks a contributor! - fix crash when reading package.json version field

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`ca64544`]([ref]) Thanks a contributor! - # Netlify Adapter v4 simplifies static + SSR deployments

  This update is a complete overhaul of the Netlify adapter.
  It simplifies the user-facing config, and resolves a number of bugs along the way.

  Here's what changes:

  ## Netlify Context is automatically available via Locals

  In v3, you could use `netlify-edge-middleware.ts` to inject data from the Netlify context into your Astro locals.
  In v4, this file is no longer needed because the Netlify context is automatically made available via `Astro.locals.netlify.context`.
  You can use this context to access information about the user (like geolocation or IP address), your Netlify site (like deploy ID) or the request (like its request ID or the CDN region it's served from).

  **Action Required:**
  Remove the `netlify-edge-middleware.ts` or `netlify-edge-middleware.js` file.
  In your codebase, change all usage of locals injected through that file to use `Astro.locals.netlify.context` instead.

  ### Image CDN

  v4 of this adapter integrates your Astro site with Netlify [Image CDN](https://docs.netlify.com/image-cdn/overview/).
  This allows transforming images on-the-fly without impacting build times.
  It's implemented using an [Astro Image Service](https://docs.astro.build/en/reference/image-service-reference/), and enabled by default.

  ## Replacement for On-Demand Builders

  On-Demand Builders (ODB) allows SSR-Rendered pages to be cached using a Time to Live (TTL) strategy.
  While the Netlify platform continues to support existing pages with ODBs, we now recommend using the much more powerful
  [Fine-Grained Cache Control](https://www.netlify.com/blog/swr-and-fine-grained-cache-control) going forward.

  In v3, you could deploy your SSR-Rendered Astro pages to ODBs by enabling the `builders` config option,
  and then specifying the TTL on a per-page basis.
  In v4, a new `cacheOnDemandPages` option replaces this config option. Take a look at the README to learn more about this.

  **Action Required:**
  Replace the `builders` config option with `cacheOnDemandPages`.

  ```diff lang="ts"
  // astro.config.mjs
  export default defineConfig({
    // ...
    adapter: netlify({
  -   builders: true
  +   cacheOnDemandPages: true
    }),
  });
  ```

  ## `functionPerRoute` was removed

  In v3, the `functionPerRoute` option allowed the SSR routes to be split up into multiple Netlify Functions.
  This reduced the bundle sizes of each individual function, with the intention of speeding up code parsing, and therefore the time of cold starts.
  In practice, this benefit is often nullified by the increase in number of cold starts - more handlers means fewer requests per handler, means more cold starts.

  In v4, support for this deployment mode was removed.

  **Action Required:**
  Remove the `functionPerRoute` field from your config.

  ## `binaryMediaTypes` was removed

  `binaryMediaTypes` was a workaround required for some Astro endpoints, because v3 deployed those as "old" Netlify Functions (now referred to as ["Lambda Compatibility Mode"](https://docs.netlify.com/functions/lambda-compatibility)).
  v4 uses the new [Netlify Functions 2.0](https://www.netlify.com/blog/introducing-netlify-functions-2-0/), which simply doesn't need this workaround anymore - so we're removing it 🎉

  **Action Required:**
  Remove the `binaryMediaTypes` field from your config.

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`1195955`]([ref]) Thanks a contributor! - Fixes a typo for the peerDependency range in package.json, which prevents upgrade to Astro 4.0.

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`f1df277`]([ref]) Thanks a contributor! - Fixes an issue where this package could not be installed alongside Astro 4.0.

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`acf4c82`]([ref]) Thanks a contributor! - Updates dependencies

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`09d2504`]([ref]) Thanks a contributor! - Updates repository information

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`008f7647c`]([ref]) Thanks a contributor! - fix build failures because of CJS builds and top-level await

- Updated dependencies [[`69fbf95b2`]([ref])]:
  - astro@3.1.4
  - @astrojs/underscore-redirects@0.3.0

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`b74dacdb6`]([ref]) Thanks a contributor! - Update README

- Updated dependencies [[`c5633434f`]([ref]), [`405ad9501`]([ref]), [`6b1e79814`]([ref])]:
  - astro@3.0.7
  - @astrojs/underscore-redirects@0.3.0

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`7511a4980`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

- [[ref]]([ref]) [`148e61d24`]([ref]) Thanks a contributor! - Reduced the amount of polyfills provided by Astro. Astro will no longer provide (no-op) polyfills for several web apis such as HTMLElement, Image or Document. If you need access to those APIs on the server, we recommend using more proper polyfills available on npm.

- [[ref]]([ref]) [`2ee418e06`]([ref]) Thanks a contributor! - Remove the Netlify Edge adapter

  `@astrojs/netlify/functions` now supports Edge middleware, so a separate adapter for Edge itself (deploying your entire app to the edge) is no longer necessary. Please update your Astro config to reflect this change:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  - import netlify from '@astrojs/netlify/edge';
  + import netlify from '@astrojs/netlify/functions';

  export default defineConfig({
   output: 'server',
   adapter: netlify({
  +    edgeMiddleware: true
   }),
  });
  ```

  This adapter had several known limitations and compatibility issues that prevented many people from using it in production. To reduce maintenance costs and because we have a better story with Serverless + Edge Middleware, we are removing the Edge adapter.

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

### Patch Changes

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - astro@3.0.0
  - @astrojs/underscore-redirects@0.3.0

## 3.0.0-rc.2

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5
  - @astrojs/underscore-redirects@0.3.0-rc.1

## 3.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`2ee418e06`]([ref]) Thanks a contributor! - Remove the Netlify Edge adapter

  `@astrojs/netlify/functions` now supports Edge middleware, so a separate adapter for Edge itself (deploying your entire app to the edge) is no longer necessary. Please update your Astro config to reflect this change:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  - import netlify from '@astrojs/netlify/edge';
  + import netlify from '@astrojs/netlify/functions';

  export default defineConfig({
   output: 'server',
   adapter: netlify({
  +    edgeMiddleware: true
   }),
  });
  ```

  This adapter had several known limitations and compatibility issues that prevented many people from using it in production. To reduce maintenance costs and because we have a better story with Serverless + Edge Middleware, we are removing the Edge adapter.

### Patch Changes

- Updated dependencies [[`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`7bd1b86f8`]([ref]), [`519a1c4e8`]([ref]), [`70f34f5a3`]([ref]), [`0f637c71e`]([ref]), [`866ed4098`]([ref]), [`5b1e39ef6`]([ref])]:
  - astro@3.0.0-beta.1
  - @astrojs/underscore-redirects@0.3.0-beta.0

## 3.0.0-beta.0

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

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - astro@3.0.0-beta.0
  - @astrojs/underscore-redirects@0.3.0-beta.0

## 2.6.0

### Minor Changes

- [[ref]]([ref]) [`f974c95a2`]([ref]) Thanks a contributor! - If you are using Netlify's On-demand Builders, you can now specify how long your pages should remain cached. By default, all pages will be rendered on first visit and reused on every subsequent visit until a redeploy. To set a custom revalidation time, call the `runtime.setBuildersTtl()` local in either your frontmatter or middleware.

  ```astro
  ---
  import Layout from '../components/Layout.astro';

  if (import.meta.env.PROD) {
    // revalidates every 45 seconds
    Astro.locals.runtime.setBuildersTtl(45);
  }
  ---

  <Layout title="Astro on Netlify">
    {new Date(Date.now())}
  </Layout>
  ```

### Patch Changes

- Updated dependencies [[`1b8d30209`]([ref]), [`405913cdf`]([ref]), [`87d4b1843`]([ref]), [`c23377caa`]([ref]), [`86bee2812`]([ref])]:
  - astro@2.10.6

## 2.5.2

### Patch Changes

- [[ref]]([ref]) [`1859960d0`]([ref]) Thanks a contributor! - Fix README GitHub search link

- [[ref]]([ref]) [`298dbb89f`]([ref]) Thanks a contributor! - Improve `404` behavior for `serverless` and `edge`

- Updated dependencies [[`298dbb89f`]([ref]), [`9e2203847`]([ref]), [`5c5da8d2f`]([ref]), [`0b8375fe8`]([ref]), [`89d015db6`]([ref]), [`ebf7ebbf7`]([ref])]:
  - astro@2.9.7

## 2.5.1

### Patch Changes

- [[ref]]([ref]) [`42a21b5da`]([ref]) Thanks a contributor! - Prevent building .html file redirects in hybrid mode

- Updated dependencies [[`31c4031ba`]([ref]), [`5161cf919`]([ref]), [`59b556232`]([ref]), [`267487e63`]([ref]), [`b063a2d8a`]([ref]), [`d5f526b33`]([ref]), [`7dbcbc86b`]([ref])]:
  - astro@2.9.4

## 2.5.0

### Minor Changes

- [[ref]]([ref]) [`a77741d25`]([ref]) Thanks a contributor! - When a project uses the new `build.excludeMiddleware` Astro config option, the `@astrojs/netlify/functions` adapter will bundle your middleware to run in a [Netlify Edge Function](https://docs.netlify.com/edge-functions/overview/).

  See the [Netlify adapter documentation](https://docs.astro.build/en/guides/integrations-guide/netlify/#run-middleware-in-edge-functions) for more details.

### Patch Changes

- Updated dependencies [[`72bbfac97`]([ref]), [`d401866f9`]([ref]), [`4f6b5ae2b`]([ref]), [`06c255716`]([ref])]:
  - astro@2.8.5

## 2.4.0

### Minor Changes

- [[ref]]([ref]) [`f21357b69`]([ref]) Thanks a contributor! - The Netlify adapter builds to a single function by default. Astro 2.7 added support for splitting your build into separate entry points per page. If you use this configuration, the Netlify adapter will generate a separate function for each page. This can help reduce the size of each function so they are only bundling code used on that page.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify/functions';

  export default defineConfig({
    output: 'server',
    adapter: netlify(),
    build: {
      split: true,
    },
  });
  ```

### Patch Changes

- Updated dependencies [[`f21357b69`]([ref]), [`86e19c7cf`]([ref])]:
  - @astrojs/underscore-redirects@0.2.0
  - astro@2.8.2

## 2.3.0

### Minor Changes

- [[ref]]([ref]) [`57f8d14c0`]([ref]) Thanks a contributor! - Support for experimental redirects

  This adds support for the redirects RFC in the Netlify adapter, including a new `@astrojs/netlify/static` adapter for static sites.

  No changes are necessary when using SSR. Simply use configured redirects and the adapter will update your `_redirects` file.

### Patch Changes

- [[ref]]([ref]) [`39403c32f`]([ref]) Thanks a contributor! - Unflags support for `output: 'hybrid'` mode, which enables pre-rendering by default. The additional `experimental.hybridOutput` flag can be safely removed from your configuration.

- Updated dependencies [[`57f8d14c0`]([ref]), [`414eb19d2`]([ref]), [`a7e2b37ff`]([ref]), [`dd1a6b6c9`]([ref]), [`d72cfa7ca`]([ref]), [`144813f73`]([ref]), [`b5213654b`]([ref]), [`e3b8c6296`]([ref]), [`890a2bc98`]([ref]), [`39403c32f`]([ref]), [`101f03209`]([ref])]:
  - astro@2.6.0

## 2.2.3

### Patch Changes

- [[ref]]([ref]) [`719002ca5`]([ref]) Thanks a contributor! - Enable experimental support for hybrid SSR with pre-rendering enabled by default

  **astro.config.mjs**

  ```js
  import { defineConfig } from 'astro/config';
  export defaultdefineConfig({
     output: 'hybrid',
         experimental: {
         hybridOutput: true,
     },
  })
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

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref])]:
  - astro@2.5.0

## 2.2.2

### Patch Changes

- [[ref]]([ref]) [`1e3873c04`]([ref]) Thanks a contributor! - fix: no edge functions deployed to netlify

## 2.2.1

### Patch Changes

- [[ref]]([ref]) [`416ceb973`]([ref]) Thanks a contributor! - Use Deno API to set Astro.clientAddress in Netlify Edge

- Updated dependencies [[`72fed684a`]([ref]), [`45bff6fcc`]([ref]), [`52d7a4a01`]([ref]), [`9e88e0f23`]([ref]), [`fa84f1a7d`]([ref]), [`a98f6f418`]([ref]), [`7f74326b7`]([ref])]:
  - astro@2.2.1

## 2.2.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- Updated dependencies [[`fec583909`]([ref]), [`b087b83fe`]([ref]), [`694918a56`]([ref]), [`a20610609`]([ref]), [`a4a74ab70`]([ref]), [`75921b3cd`]([ref]), [`afbbc4d5b`]([ref])]:
  - astro@2.1.0
  - @astrojs/webapi@2.1.0

## 2.1.3

### Patch Changes

- [[ref]]([ref]) [`5e26bc891`]([ref]) Thanks a contributor! - Updated Undici to 5.20.0. This fixes a security issue and handling of cookies in certain cases in dev

- [[ref]]([ref]) [`2eb73cb9d`]([ref]) Thanks a contributor! - Use .mjs extension when building to support CJS environments

- Updated dependencies [[`5e26bc891`]([ref]), [`a156ecbb7`]([ref]), [`ccd72e6bb`]([ref]), [`504c7bacb`]([ref]), [`63dda6ded`]([ref]), [`f91a7f376`]([ref])]:
  - astro@2.0.15

## 2.1.2

### Patch Changes

- [[ref]]([ref]) [`32abe49bd`]([ref]) Thanks a contributor! - Fix polyfills not being available in certain cases

- Updated dependencies [[`f6fc662c3`]([ref]), [`592386b75`]([ref]), [`1b591a143`]([ref]), [`bf8d7366a`]([ref]), [`ec38a8921`]([ref]), [`f20a85b64`]([ref]), [`9f22ac3d0`]([ref]), [`cee70f5c6`]([ref]), [`ac7fb04d6`]([ref]), [`d1f5611fe`]([ref]), [`2189170be`]([ref]), [`32abe49bd`]([ref])]:
  - astro@2.0.7

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`97a97196f`]([ref]) Thanks a contributor! - Fix Netlify Function regression

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`1c230f103`]([ref]) Thanks a contributor! - Add `builders` config option for Netlify On-demand Builders.

### Patch Changes

- Updated dependencies [[`b4432cd6b`]([ref]), [`98a4a914b`]([ref]), [`071e1dee7`]([ref]), [`322e059d0`]([ref]), [`b994f6f35`]([ref]), [`12c68343c`]([ref])]:
  - astro@2.0.3

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`9963c6e4d`]([ref]) & [[ref]]([ref]) [`c4b0cb8bf`]([ref]) Thanks a contributor and a contributor! - **Breaking Change**: client assets are built to an `_astro` directory in the build output directory. Previously these were built to various locations, including `assets/`, `chunks/` and the root of build output.

  You can control this location with the new `build` configuration option named `assets`.

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a peerDependency of integrations

  This marks `astro` as a peerDependency of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- [[ref]]([ref]) [`2f6745019`]([ref]) Thanks a contributor! - Fix set-cookies not working in certain cases when using Node 18+

- [[ref]]([ref]) [`f5adbd6b5`]([ref]) Thanks a contributor! - Support prerender in \_redirects

- [[ref]]([ref]) [`8f1ae06e5`]([ref]) Thanks a contributor! - Fix issue with prerendered pages when using `edge-functions` adapter

- Updated dependencies [[`93e633922`]([ref]), [`16dc36a87`]([ref]), [`01f3f463b`]([ref]), [`e2019be6f`]([ref]), [`05caf445d`]([ref]), [`49ab4f231`]([ref]), [`a342a486c`]([ref]), [`8fb28648f`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ce5c5dbd4`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`259a539d7`]([ref]), [`f7aa1ec25`]([ref]), [`4987d6f44`]([ref]), [`304823811`]([ref]), [`302e0ef8f`]([ref]), [`55cea0a9d`]([ref]), [`dd56c1941`]([ref]), [`9963c6e4d`]([ref]), [`46ecd5de3`]([ref]), [`be901dc98`]([ref]), [`f6cf92b48`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`116d8835c`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`7325df412`]([ref]), [`16c7d0bfd`]([ref]), [`c55fbcb8e`]([ref]), [`a9c292026`]([ref]), [`2a5786419`]([ref]), [`4a1cabfe6`]([ref]), [`a8d3e7924`]([ref]), [`fa8c131f8`]([ref]), [`64b8082e7`]([ref]), [`c4b0cb8bf`]([ref]), [`1f92d64ea`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`a3a7fc929`]([ref]), [`52209ca2a`]([ref]), [`5fd9208d4`]([ref]), [`5eba34fcc`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`5eba34fcc`]([ref]), [`2303f9514`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0
  - @astrojs/webapi@2.0.0

## 2.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`f5adbd6b5`]([ref]) Thanks a contributor! - Support prerender in \_redirects

- Updated dependencies [[`4987d6f44`]([ref]), [`304823811`]([ref]), [`46ecd5de3`]([ref]), [`7325df412`]([ref]), [`a8d3e7924`]([ref]), [`5fd9208d4`]([ref])]:
  - astro@2.0.0-beta.4
  - @astrojs/webapi@2.0.0-beta.1

## 2.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`8f1ae06e5`]([ref]) Thanks a contributor! - Fix issue with prerendered pages when using `edge-functions` adapter

- Updated dependencies [[`16dc36a87`]([ref]), [`05caf445d`]([ref]), [`a342a486c`]([ref]), [`ce5c5dbd4`]([ref]), [`be901dc98`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`64b8082e7`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0-beta.3

## 2.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`c4b0cb8bf`]([ref]) Thanks a contributor! - **Breaking Change**: client assets are built to an `_astro` directory in the build output directory. Previously these were built to various locations, including `assets/`, `chunks/` and the root of build output.

  You can control this location with the new `build` configuration option named `assets`.

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a peerDependency of integrations

  This marks `astro` as a peerDependency of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`01f3f463b`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`f7aa1ec25`]([ref]), [`302e0ef8f`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`c55fbcb8e`]([ref]), [`4a1cabfe6`]([ref]), [`c4b0cb8bf`]([ref]), [`1f92d64ea`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`52209ca2a`]([ref]), [`2303f9514`]([ref])]:
  - astro@2.0.0-beta.2
  - @astrojs/webapi@2.0.0-beta.0

## 2.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`2f6745019`]([ref]) Thanks a contributor! - Fix set-cookies not working in certain cases when using Node 18+

## 2.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

## 1.3.0

### Minor Changes

- [[ref]]([ref]) [`d2960984c`]([ref]) Thanks a contributor! - Introduces the **experimental** Prerender API.

  > **Note**
  > This API is not yet stable and is subject to possible breaking changes!
  - Deploy an Astro server without sacrificing the speed or cacheability of static HTML.
  - The Prerender API allows you to statically prerender specific `pages/` at build time.

  **Usage**
  - First, run `astro build --experimental-prerender` or enable `experimental: { prerender: true }` in your `astro.config.mjs` file.
  - Then, include `export const prerender = true` in any file in the `pages/` directory that you wish to prerender.

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`fabd9124b`]([ref]) Thanks a contributor! - Update esbuild dependency

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`a79a37cad`]([ref]) Thanks a contributor! - Fix environment variables usage in edge functions

## 1.2.0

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

## 1.1.0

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

### Patch Changes

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

## 1.0.4

### Patch Changes

- [[ref]]([ref]) [`9bfbd63f0`]([ref]) Thanks a contributor! - Fix processing of images in Netlify Functions

## 1.0.3

### Patch Changes

- [[ref]]([ref]) [`4bc70f354`]([ref]) Thanks a contributor! - Fix route validation failures on Netlify Edge

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`742966456`]([ref]) Thanks a contributor! - Adding the `withastro` keyword to include the adapters on the [Integrations Catalog](https://astro.build/integrations)

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`d3d09a2c9`]([ref]) Thanks a contributor! - Adds 404 routing logic to Netlify redirects file

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

### Patch Changes

- Updated dependencies [[`04ad44563`]([ref])]:
  - @astrojs/webapi@1.0.0

## 0.5.0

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

## 0.4.10

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.4.9

### Patch Changes

- [[ref]]([ref]) [`1f9e4857`]([ref]) Thanks a contributor! - Small README fixes

* [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

## 0.4.8

### Patch Changes

- [[ref]]([ref]) [`8045c8ad`]([ref]) Thanks a contributor! - Update READMEs

## 0.4.7

### Patch Changes

- [[ref]]([ref]) [`4acd245d`]([ref]) Thanks a contributor! - Fix: append shim to top of built file to avoid "can't read process of undefined" issues

## 0.4.6

### Patch Changes

- [[ref]]([ref]) [`ba5ad785`]([ref]) Thanks a contributor! - Fix react dependencies to improve test reliability

## 0.4.5

### Patch Changes

- [[ref]]([ref]) [`fca58cfd`]([ref]) Thanks a contributor! - Fix: "vpath" import error when building for netlify edge

## 0.4.4

### Patch Changes

- [[ref]]([ref]) [`0ddcef20`]([ref]) Thanks a contributor! - Adds support for base64 encoded responses in Netlify Functions

## 0.4.3

### Patch Changes

- [[ref]]([ref]) [`f3ab822e`]([ref]) Thanks a contributor! - Fixes Netlify Edge Function and Astro.glob

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`207f58d1`]([ref]) Thanks a contributor! - Alias `from 'astro'` imports to `'@astro/types'`
  Update Deno and Netlify integrations to handle vite.resolves.alias as an array

## 0.4.1

### Patch Changes

- Updated dependencies [[`4de53ecc`]([ref])]:
  - @astrojs/webapi@0.12.0

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`43d92227`]([ref]) Thanks a contributor! - Updating out directories for Netlify Functions

* [[ref]]([ref]) [`e1294c42`]([ref]) Thanks a contributor! - Change out directories on dist and serverEntry

## 0.3.4

### Patch Changes

- [[ref]]([ref]) [`352fc316`]([ref]) Thanks a contributor! - create redirects file for netlify edge adapter

## 0.3.3

### Patch Changes

- [[ref]]([ref]) [`19667c45`]([ref]) Thanks a contributor! - Netlify Edge: Forward requests for static assets

## 0.3.2

### Patch Changes

- [[ref]]([ref]) [`ae9ac5cb`]([ref]) Thanks a contributor! - Allows using React.lazy, Suspense in SSR and with hydration

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`05cf1a50`]([ref]) Thanks a contributor! - Outputs manifest.json in correct folder for Netlify Edge Functions

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`4cf54c60`]([ref]) Thanks a contributor! - Adds support for Netlify Edge Functions

## 0.2.3

### Patch Changes

- [[ref]]([ref]) [`a5caf08e`]([ref]) Thanks a contributor! - Fixes setting multiple cookies with the Netlify adapter

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`9f248b05`]([ref]) Thanks a contributor! - Make Netlify adapter actually append redirects

## 0.2.1

### Patch Changes

- [`815d62f1`]([ref]) Thanks a contributor! - no changes.

## 0.2.0

### Minor Changes

- [`732ea388`]([ref]) Thanks a contributor! - Improve the Netlify adapter:
  1. Remove `site` config requirement
  2. Fix an issue where query params were being stripped
  3. Pass the event body to the request object

### Patch Changes

- [[ref]]([ref]) [`77aa3a5c`]([ref]) Thanks a contributor! - Add human-readable error when a site is not provided in your astro.config

* [[ref]]([ref]) [`c6f8bce7`]([ref]) Thanks a contributor! - Fixes dynamic routes in the Netlify adapter

## 0.1.1-beta.1

### Patch Changes

- [[ref]]([ref]) [`c6f8bce7`]([ref]) Thanks a contributor! - Fixes dynamic routes in the Netlify adapter

## 0.1.1-beta.0

### Patch Changes

- [[ref]]([ref]) [`77aa3a5c`]([ref]) Thanks a contributor! - Add human-readable error when a site is not provided in your astro.config

## 0.1.0

### Minor Changes

- [`e425f896`]([ref]) Thanks a contributor! - Update config options to respect [RFC0019](https://github.com/withastro/rfcs/blob/main/proposals/0019-config-finalization.md)

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`80034c6c`]([ref]) Thanks a contributor! - Netlify Adapter

  This change adds a Netlify adapter that uses Netlify Functions. You can use it like so:

  ```js
  import { defineConfig } from 'astro/config';
  import netlify from '@astrojs/netlify/functions';

  export default defineConfig({
    adapter: netlify(),
  });
  ```
