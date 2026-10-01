# @astrojs/node

## 11.1.6

### Patch Changes

- [[ref]]([ref]) [`0037c1a`]([ref]) Thanks a contributor! - Fixes aborted request bodies causing duplicate unhandled rejection logs in standalone mode when using `src/fetch.ts`

- [[ref]]([ref]) [`01395b8`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes trailing-slash redirects truncating query strings that contain a second `?` character

## 11.1.5

### Patch Changes

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0

## 11.1.4

### Patch Changes

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4

## 11.1.3

### Patch Changes

- [[ref]]([ref]) [`51723b1`]([ref]) Thanks a contributor! - Updates the adapter to wait for the configured log destination through Astro's new `app.getLogger()` API. This release requires Astro 7.2.1 or later.

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3

## 11.1.2

### Patch Changes

- [[ref]]([ref]) [`c1cf110`]([ref]) Thanks a contributor! - Return a 404 instead of a 500 for unknown parameters that match a prerendered dynamic endpoint.

## 11.1.1

### Patch Changes

- [[ref]]([ref]) [`8b211a5`]([ref]) Thanks a contributor! - Fixes an EventEmitter memory leak when serving static pages over keep-alive connections with `staticHeaders` enabled and CSP (`security.csp`) active

## 11.1.0

### Minor Changes

- [[ref]]([ref]) [`90c98ae`]([ref]) Thanks a contributor! - When `session: false` is set in `astro.config`, the adapter no longer auto-wires the filesystem session driver. Combined with the matching `astro` change, this lets the session runtime tree-shake out of the server bundle.

### Patch Changes

- [[ref]]([ref]) [`004fb0a`]([ref]) Thanks a contributor! - Fixes middleware mode routing when a prerendered dynamic route sorts before an on-demand fallback

## 11.0.3

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2

## 11.0.2

### Patch Changes

- [[ref]]([ref]) [`eb6f97e`]([ref]) Thanks a contributor! - Fixes trailing-slash handling for request paths that begin with a backslash

  With `trailingSlash: 'always'`, the standalone Node server could append a trailing slash to a request path that begins with a backslash (for example `/\example.com/foo`) and echo that path back in the `Location` header of a `301` response. Because browsers resolve a leading `\` the same way as `/`, the resulting `Location` could point off-site.

  Such paths are now recognized as internal paths, matching the existing handling for paths that begin with `//`, so they are no longer rewritten with a trailing slash.

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1

## 11.0.1

### Patch Changes

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

## 11.0.0

### Patch Changes

- [[ref]]([ref]) [`d426b67`]([ref]) Thanks a contributor! - Fixes an issue where Astro files with non-ASCII characters in their name weren't correctly served after the build.

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 11.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`d426b67`]([ref]) Thanks a contributor! - Fixes an issue where Astro files with non-ASCII characters in their name weren't correctly served after the build.

## 11.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 11.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 10.1.4

### Patch Changes

- [[ref]]([ref]) [`4ecff32`]([ref]) Thanks a contributor! - Fixes the `experimental.logger` destination not being used for the "Server listening on..." startup message. The logger is now resolved before the server starts listening, and `adapterLogger` re-creates itself when the underlying logger changes so the startup message uses the correct destination.

## 10.1.3

### Patch Changes

- [[ref]]([ref]) [`7dce185`]([ref]) Thanks a contributor! - Fixes prerendered pages returning 404 when using `build.format: 'file'` or `build.format: 'preserve'` with the Node adapter in standalone mode.

  Previously, clean URLs like `/about` would fail to resolve to `about.html` on disk, because the static file handler only supported the default `directory` format (`about/index.html`). Now the handler correctly resolves clean URLs to `.html` files when the build format produces them.

## 10.1.2

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0

## 10.1.1

### Patch Changes

- Updated dependencies [[`d365c97`]([ref])]:
  - @astrojs/internal-helpers@0.9.1

## 10.1.0

### Minor Changes

- [[ref]]([ref]) [`4d72482`]([ref]) Thanks a contributor! - The adapter now depends on Astro 6.3.0.

## 10.0.6

### Patch Changes

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0

## 10.0.5

### Patch Changes

- [[ref]]([ref]) [`940afd5`]([ref]) Thanks a contributor! - Fixes static asset error responses incorrectly including immutable cache headers. Conditional request failures (e.g. `If-Match` mismatch) now return the correct status code without far-future cache directives.

## 10.0.4

### Patch Changes

- [[ref]]([ref]) [`846f27f`]([ref]) Thanks a contributor! - Fixes file descriptor leaks from read streams that were not destroyed on client disconnect or read errors

- [[ref]]([ref]) [`f41584a`]([ref]) Thanks a contributor! - Fixes an infinite loop in `resolveClientDir()` when the server entry point is bundled with esbuild or similar tools. The function now throws a descriptive error instead of hanging indefinitely when the expected server directory segment is not found in the file path.

## 10.0.3

### Patch Changes

- [[ref]]([ref]) [`9685e2d`]([ref]) Thanks a contributor! - Fixes an EventEmitter memory leak when serving static pages from Node.js middleware.

  When using the middleware handler, requests that were being passed on to Express / Fastify (e.g. static files / pre-rendered pages / etc.) weren't cleaning up socket listeners before calling `next()`, causing a memory leak warning. This fix makes sure to run the cleanup before calling `next()`.

## 10.0.2

### Patch Changes

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

## 10.0.1

### Patch Changes

- [[ref]]([ref]) [`bb2b8f5`]([ref]) Thanks a contributor! - Fixes an issue where the adapter would cause a series of warnings during the build.

## 10.0.0

### Major Changes

- [[ref]]([ref]) [`a32aee6`]([ref]) Thanks a contributor! - Removes the `experimentalErrorPageHost` option

  This option allowed fetching a prerendered error page from a different host than the server is currently running on.

  However, there can be security implications with prefetching from other hosts, and often more customization was required to do this safely. This has now been removed as a built-in option so that you can implement your own secure solution as needed and appropriate for your project via middleware.

  #### What should I do?

  If you were previously using this feature, you must remove the option from your adapter configuration as it no longer exists:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config'
  import node from '@astrojs/node'

  export default defineConfig({
    adapter: node({
      mode: 'standalone',
  -    experimentalErrorPageHost: 'http://localhost:4321'
    })
  })
  ```

  You can replicate the previous behavior by checking the response status in a middleware and fetching the prerendered page yourself:

  ```ts
  // src/middleware.ts
  import { defineMiddleware } from 'astro:middleware';

  export const onRequest = defineMiddleware(async (ctx, next) => {
    const response = await next();
    if (response.status === 404 || response.status === 500) {
      return fetch(`http://localhost:4321/${response.status}.html`);
    }
    return response;
  });
  ```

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

- [[ref]]([ref]) [`39ff2a5`]([ref]) Thanks a contributor! - Adds a new `bodySizeLimit` option to the `@astrojs/node` adapter

  You can now configure a maximum allowed request body size for your Node.js standalone server. The default limit is 1 GB. Set the value in bytes, or pass `0` to disable the limit entirely:

  ```js
  import node from '@astrojs/node';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    adapter: node({
      mode: 'standalone',
      bodySizeLimit: 1024 * 1024 * 100, // 100 MB
    }),
  });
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

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

### Patch Changes

- [[ref]]([ref]) [`d653b86`]([ref]) Thanks a contributor! - Improves error page loading to read from disk first before falling back to configured host

- [[ref]]([ref]) [`e14a51d`]([ref]) Thanks a contributor! - Updates to new Adapter API introduced in v6

- [[ref]]([ref]) [`98ea30c`]([ref]) Thanks a contributor! - Add a default body size limit for server actions to prevent oversized requests from exhausting memory.

- [[ref]]([ref]) [`02e24d9`]([ref]) Thanks a contributor! - Fixes CSRF origin check mismatch by passing the actual server listening port to `createRequest`, ensuring the constructed URL origin includes the correct port (e.g., `http://localhost:4321` instead of `http://localhost`). Also restricts `X-Forwarded-Proto` to only be trusted when `allowedDomains` is configured.

- [[ref]]([ref]) [`9a2c949`]([ref]) Thanks a contributor! - Fixes an issue where static headers weren't correctly applied when the website uses `base`.

- [[ref]]([ref]) [`1567e8c`]([ref]) Thanks a contributor! - Normalizes static file paths before evaluating dotfile access rules for improved consistency

- [[ref]]([ref]) [`54dc11d`]([ref]) Thanks a contributor! - Fixes an issue where the Node.js adapter could fail to serve a 404 page matching a pre-rendered dynamic route pattern.

- [[ref]]([ref]) [`20b05c0`]([ref]) Thanks a contributor! - Hardens static file handler path resolution to ensure resolved paths stay within the client directory

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Refactors to use `middlewareMode` adapter feature (set to `classic`)

- [[ref]]([ref]) [`cb625b6`]([ref]) Thanks a contributor! - Adds a new `security.actionBodySizeLimit` option to configure the maximum size of Astro Actions request bodies.

  This lets you increase the default 1 MB limit when your actions need to accept larger payloads. For example, actions that handle file uploads or large JSON payloads can now opt in to a higher limit.

  If you do not set this option, Astro continues to enforce the 1 MB default to help prevent abuse.

  ```js
  // astro.config.mjs
  export default defineConfig({
    security: {
      actionBodySizeLimit: 10 * 1024 * 1024, // set to 10 MB
    },
  });
  ```

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`cf6ea6b`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0

## 10.0.0-beta.9

### Minor Changes

- [[ref]]([ref]) [`39ff2a5`]([ref]) Thanks a contributor! - Adds a new `bodySizeLimit` option to the `@astrojs/node` adapter

  You can now configure a maximum allowed request body size for your Node.js standalone server. The default limit is 1 GB. Set the value in bytes, or pass `0` to disable the limit entirely:

  ```js
  import node from '@astrojs/node';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    adapter: node({
      mode: 'standalone',
      bodySizeLimit: 1024 * 1024 * 100, // 100 MB
    }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`02e24d9`]([ref]) Thanks a contributor! - Fixes CSRF origin check mismatch by passing the actual server listening port to `createRequest`, ensuring the constructed URL origin includes the correct port (e.g., `http://localhost:4321` instead of `http://localhost`). Also restricts `X-Forwarded-Proto` to only be trusted when `allowedDomains` is configured.

- [[ref]]([ref]) [`1567e8c`]([ref]) Thanks a contributor! - Normalizes static file paths before evaluating dotfile access rules for improved consistency

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3

## 10.0.0-beta.8

### Patch Changes

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2

## 10.0.0-beta.7

### Major Changes

- [[ref]]([ref]) [`a32aee6`]([ref]) Thanks a contributor! - Removes the `experimentalErrorPageHost` option

  This option allowed fetching a prerendered error page from a different host than the server is currently running on.

  However, there can be security implications with prefetching from other hosts, and often more customization was required to do this safely. This has now been removed as a built-in option so that you can implement your own secure solution as needed and appropriate for your project via middleware.

  #### What should I do?

  If you were previously using this feature, you must remove the option from your adapter configuration as it no longer exists:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config'
  import node from '@astrojs/node'

  export default defineConfig({
    adapter: node({
      mode: 'standalone',
  -    experimentalErrorPageHost: 'http://localhost:4321'
    })
  })
  ```

  You can replicate the previous behavior by checking the response status in a middleware and fetching the prerendered page yourself:

  ```ts
  // src/middleware.ts
  import { defineMiddleware } from 'astro:middleware';

  export const onRequest = defineMiddleware(async (ctx, next) => {
    const response = await next();
    if (response.status === 404 || response.status === 500) {
      return fetch(`http://localhost:4321/${response.status}.html`);
    }
    return response;
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`9a2c949`]([ref]) Thanks a contributor! - Fixes an issue where static headers weren't correctly applied when the website uses `base`.

- [[ref]]([ref]) [`20b05c0`]([ref]) Thanks a contributor! - Hardens static file handler path resolution to ensure resolved paths stay within the client directory

## 10.0.0-beta.6

### Patch Changes

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Refactors to use `middlewareMode` adapter feature (set to `classic`)

- [[ref]]([ref]) [`cb625b6`]([ref]) Thanks a contributor! - Adds a new `security.actionBodySizeLimit` option to configure the maximum size of Astro Actions request bodies.

  This lets you increase the default 1 MB limit when your actions need to accept larger payloads. For example, actions that handle file uploads or large JSON payloads can now opt in to a higher limit.

  If you do not set this option, Astro continues to enforce the 1 MB default to help prevent abuse.

  ```js
  // astro.config.mjs
  export default defineConfig({
    security: {
      actionBodySizeLimit: 10 * 1024 * 1024, // set to 10 MB
    },
  });
  ```

## 10.0.0-beta.5

### Patch Changes

- [[ref]]([ref]) [`e14a51d`]([ref]) Thanks a contributor! - Updates to new Adapter API introduced in v6

- [[ref]]([ref]) [`98ea30c`]([ref]) Thanks a contributor! - Add a default body size limit for server actions to prevent oversized requests from exhausting memory.

## 10.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`d653b86`]([ref]) Thanks a contributor! - Improves error page loading to read from disk first before falling back to configured host

## 10.0.0-beta.3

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

- [[ref]]([ref]) [`54dc11d`]([ref]) Thanks a contributor! - Fixes an issue where the Node.js adapter could fail to serve a 404 page matching a pre-rendered dynamic route pattern.

## 10.0.0-alpha.3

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

## 10.0.0-alpha.2

### Minor Changes

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

## 10.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0

## 9.5.2

### Patch Changes

- [[ref]]([ref]) [`a8317c1`]([ref]) Thanks a contributor! - Fixes an issue where some prerendered pages weren't correctly rendered when using the Node.js adapter in middleware mode.

- [[ref]]([ref]) [`b803d8b`]([ref]) Thanks a contributor! - fix: fix image 500 error when moving dist directory in standalone Node

## 9.5.1

### Patch Changes

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5

## 9.5.0

### Minor Changes

- [[ref]]([ref]) [`62ec8ea`]([ref]) Thanks a contributor! - Updates redirect handling to be consistent across `static` and `server` output, aligning with the behavior of other adapters.

  Previously, the Node.js adapter used default HTML files with meta refresh tags when in `static` output. This often resulted in an extra flash of the page on redirect, while also not applying the proper status code for redirections. It's also likely less friendly to search engines.

  This update ensures that configured redirects are always handled as HTTP redirects regardless of output mode, and the default HTML files for the redirects are no longer generated in `static` output. It makes the Node.js adapter more consistent with the other official adapters.

  No change to your project is required to take advantage of this new adapter functionality. It is not expected to cause any breaking changes. However, if you relied on the previous redirecting behavior, you may need to handle your redirects differently now. Otherwise, you should notice smoother redirects, with more accurate HTTP status codes, and may potentially see some SEO gains.

## 9.4.6

### Patch Changes

- [[ref]]([ref]) [`66a26d7`]([ref]) Thanks a contributor! - Fixes compatibility issue with older versions of Astro by making `getAllowedDomains()` call optional and updating peer dependency to require `astro@^5.14.3`

## 9.4.5

### Patch Changes

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4

## 9.4.4

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3

## 9.4.3

### Patch Changes

- [[ref]]([ref]) [`77b18fb`]([ref]) Thanks a contributor! - Increases the minimum supported version of Astro to 5.7.0

## 9.4.2

### Patch Changes

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2

## 9.4.1

### Patch Changes

- [`5fc3c59`]([ref]) Thanks a contributor! - Fixes a routing bug in standalone mode with `trailingSlash` set to `"always"`.

## 9.4.0

### Minor Changes

- [[ref]]([ref]) [`e3422aa`]([ref]) Thanks a contributor! - Adds support for specifying a host to load prerendered error pages

  By default, if a user defines a custom error page that is prerendered, Astro will load it from the same host as the one that the request is made to. This change allows users to specify a different host for loading prerendered error pages. This can be useful in scenarios such as where the server is running behind a reverse proxy or when prerendered pages are hosted on a different domain.

  To use this feature, set the `experimentalErrorPageHost` adapter option in your Astro configuration to the desired host URL. For example, if your server is running on localhost and served via a proxy, you can ensure the prerendered error pages are fetched via the localhost URL:

  ```js
  import { defineConfig } from 'astro/config';
  import node from '@astrojs/node';
  export default defineConfig({
    adapter: node({
      // If your server is running on localhost and served via a proxy, set the host like this to ensure prerendered error pages are fetched via the localhost URL
      experimentalErrorPageHost: 'http://localhost:4321',
    }),
  });
  ```

  For more information on enabling and using this experimental feature, see the [`@astrojs/node` adapter docs](https://docs.astro.build/en/guides/integrations-guide/node/#experimentalerrorpagehost).

## 9.3.3

### Patch Changes

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1

## 9.3.2

### Patch Changes

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0

## 9.3.1

### Patch Changes

- [[ref]]([ref]) [`e4d74ba`]([ref]) Thanks a contributor! - fix(node): emit set-cookie header from middlewares for not-found routes ([ref])

## 9.3.0

### Minor Changes

- [[ref]]([ref]) [`a125a14`]([ref]) Thanks a contributor! - Adds a new experimental configuration option `experimentalDisableStreaming` to allow you to opt out of Astro's default [HTML streaming](https://docs.astro.build/en/guides/on-demand-rendering/#html-streaming) for pages rendered on demand.

  HTML streaming helps with performance and generally provides a better visitor experience. In most cases, disabling streaming is not recommended.

  However, when you need to disable HTML streaming (e.g. your host only supports non-streamed HTML caching at the CDN level), you can now opt out of the default behavior:

  ```diff
  import { defineConfig } from 'astro/config';
  import node from '@astrojs/node';

  export default defineConfig({
    adapter: node({
      mode: 'standalone',
  +    experimentalDisableStreaming: true,
    }),
  });
  ```

- [[ref]]([ref]) [`db8f8be`]([ref]) Thanks a contributor! - Adds support for the [experimental static headers Astro feature](https://docs.astro.build/en/reference/adapter-reference/#experimentalstaticheaders).

  When the feature is enabled via the option `experimentalStaticHeaders`, and [experimental Content Security Policy](https://docs.astro.build/en/reference/experimental-flags/csp/) is enabled, the adapter will generate `Response` headers for static pages, which allows support for CSP directives that are not supported inside a `<meta>` tag (e.g. `frame-ancestors`).

  ```js
  import { defineConfig } from 'astro/config';
  import node from '@astrojs/node';

  export default defineConfig({
    adapter: node({
      mode: 'standalone',
      experimentalStaticHeaders: true,
    }),
    experimental: {
      cps: true,
    },
  });
  ```

## 9.2.2

### Patch Changes

- [[ref]]([ref]) [`660e83f`]([ref]) Thanks a contributor! - Handle errors where a module is not found when loading the server entrypoint

## 9.2.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 9.2.0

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

## 9.1.3

### Patch Changes

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1

## 9.1.2

### Patch Changes

- Updated dependencies [[`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0

## 9.1.1

### Patch Changes

- [[ref]]([ref]) [`c6bf6b3`]([ref]) Thanks a contributor! - Fixes the image endpoint entrypoint

## 9.1.0

### Minor Changes

- [[ref]]([ref]) [`8d4e566`]([ref]) Thanks a contributor! - Automatically configures filesystem storage when experimental session enabled

  If the `experimental.session` flag is enabled when using the Node adapter, Astro will automatically configure session storage using the filesystem driver. You can still manually configure session storage if you need to use a different driver or want to customize the session storage configuration.

  See [the experimental session docs](https://docs.astro.build/en/reference/experimental-flags/sessions/) for more information on configuring session storage.

## 9.0.3

### Patch Changes

- [[ref]]([ref]) [`23094a1`]([ref]) Thanks a contributor! - Fixes a bug that caused incorrect redirects for static files with numbers in the file extension

## 9.0.2

### Patch Changes

- [[ref]]([ref]) [`ea4297b`]([ref]) Thanks a contributor! - Fixes a bug that caused the preview server to ignore wildcard host options

## 9.0.1

### Patch Changes

- [[ref]]([ref]) [`83cedad`]([ref]) Thanks a contributor! - Improves Astro 5 support

## 9.0.0

### Major Changes

- [[ref]]([ref]) [`e7881f7`]([ref]) Thanks a contributor! - Updates internal code to works with Astro 5 changes to hybrid rendering. No changes are necessary to your project, apart from using Astro 5

- [[ref]]([ref]) [`776a266`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`3a49eb7`]([ref]) Thanks a contributor! - Updates internal code for Astro 5 changes. No changes is required to your project, apart from using Astro 5

- [[ref]]([ref]) [`167b369`]([ref]) Thanks a contributor! - Updates `send` dependency to v1.1.0

### Minor Changes

- [[ref]]([ref]) [`bb725b7`]([ref]) Thanks a contributor! - Cleans up `astro:env` support

## 9.0.0-beta.3

### Major Changes

- [`167b369`]([ref]) Thanks a contributor! - Updates `send` dependency to v1.1.0

## 9.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`e7881f7`]([ref]) Thanks a contributor! - Updates internal code to works with Astro 5 changes to hybrid rendering. No changes are necessary to your project, apart from using Astro 5

- [[ref]]([ref]) [`776a266`]([ref]) Thanks a contributor! - Welcome to the Astro 5 beta! This release has no changes from the latest alpha of this package, but it does bring us one step closer to the final, stable release.

  Starting from this release, no breaking changes will be introduced unless absolutely necessary.

  To learn how to upgrade, check out the [Astro v5.0 upgrade guide in our beta docs site](https://5-0-0-beta.docs.astro.build/en/guides/upgrade-to/v5/).

- [[ref]]([ref]) [`3a49eb7`]([ref]) Thanks a contributor! - Updates internal code for Astro 5 changes. No changes is required to your project, apart from using Astro 5

### Minor Changes

- [[ref]]([ref]) [`bb725b7`]([ref]) Thanks a contributor! - Cleans up `astro:env` support

## 9.0.0-alpha.1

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

## 9.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`b6fbdaa`]([ref]), [`89bab1e`]([ref]), [`d74617c`]([ref]), [`e90f559`]([ref]), [`2df49a6`]([ref]), [`8a53517`]([ref])]:
  - astro@5.0.0-alpha.0

## 8.3.4

### Patch Changes

- [[ref]]([ref]) [`0cf7e91`]([ref]) Thanks a contributor! - Updates `send` dependency to 0.19.0

## 8.3.4

### Patch Changes

- [[ref]]([ref]) [`0cf7e91`]([ref]) Thanks a contributor! - Updates `send` dependency to 0.19.0

## 8.3.3

### Patch Changes

- [[ref]]([ref]) [`932bd2e`]([ref]) Thanks a contributor! - Move polyfills up before awaiting the env module in the Node.js adapter.

  Previously the env setting was happening before the polyfills were applied. This means that if the Astro env code (or any dependencies) depended on `crypto`, it would not be polyfilled in time.

  Polyfills should be applied ASAP to prevent races. This moves it to the top of the Node adapter.

## 8.3.2

### Patch Changes

- [[ref]]([ref]) [`5848d97`]([ref]) Thanks a contributor! - Fixes `astro:env` getSecret compatibility

## 8.3.1

### Patch Changes

- [[ref]]([ref]) [`f5f8ed2`]([ref]) Thanks a contributor! - Fix backwards compat with Astro <= 4.9

- [[ref]]([ref]) [`7d59750`]([ref]) Thanks a contributor! - Refactor to use Astro's integration logger for logging

## 8.3.0

### Minor Changes

- [[ref]]([ref]) [`2bdca27`]([ref]) Thanks a contributor! - Adds support for experimental `astro:env` released in Astro 4.10

## 8.2.6

### Patch Changes

- [[ref]]([ref]) [`d0248bc`]([ref]) Thanks a contributor! - Fixes suppressed logs when error occurs

## 8.2.5

### Patch Changes

- [[ref]]([ref]) [`28e33a2f9c04373eae5da2e6edb0dc2981bce790`]([ref]) Thanks a contributor! - Fixes a bug where the preview server wrongly appends trailing slashes to subresource URLs.

## 8.2.4

### Patch Changes

- [[ref]]([ref]) [`83f9105cd50e2756d02ca2be73ab84f9d582d3f8`]([ref]) Thanks a contributor! - Prevents crashes caused by rejections of offshoot promises.

## 8.2.3

### Patch Changes

- [[ref]]([ref]) [`d5277df5a4d1e9a8a7b6c8d7b87912e13a163f7f`]([ref]) Thanks a contributor! - Fixes an issue where malformed requests could cause the server to error in certain cases.

## 8.2.2

### Patch Changes

- [[ref]]([ref]) [`b47dcaa25968ec85ba96fce23381c94a94e389f6`]([ref]) Thanks a contributor! - Fixes the `server.host` option to properly listen on all network interfaces when set to `true`

## 8.2.1

### Patch Changes

- [[ref]]([ref]) [`8cd38f02456640c063552aef00b2b8a216b3935d`]([ref]) Thanks a contributor! - Fixes custom headers are not added to the Node standalone server responses in preview mode

## 8.2.0

### Minor Changes

- [[ref]]([ref]) [`041fdd5c89920f7ccf944b095f29e451f78b0e28`]([ref]) Thanks a contributor! - Adds experimental support for internationalization domains

## 8.1.0

### Minor Changes

- [[ref]]([ref]) [`a12196d6b59e39f5d405734ecdbf6f6b42b39a93`]([ref]) Thanks a contributor! - Add trailingSlash support to NodeJS adapter

## 8.0.0

### Major Changes

- [[ref]]([ref]) [`d6edc7540864cf5d294d7b881eb886a3804f6d05`]([ref]) Thanks a contributor! - If host is unset in standalone mode, the server host will now fall back to `localhost` instead of `127.0.0.1`. When `localhost` is used, the operating system can decide to use either `::1` (ipv6) or `127.0.0.1` (ipv4) itself. This aligns with how the Astro dev and preview server works by default.

  If you relied on `127.0.0.1` (ipv4) before, you can set the `HOST` environment variable to `127.0.0.1` to explicitly use ipv4. For example, `HOST=127.0.0.1 node ./dist/server/entry.mjs`.

- [[ref]]([ref]) [`d6edc7540864cf5d294d7b881eb886a3804f6d05`]([ref]) Thanks a contributor! - **Breaking**: Minimum required Astro version is now 4.2.0.
  Reorganizes internals to be more maintainable.

### Patch Changes

- [[ref]]([ref]) [`d6edc7540864cf5d294d7b881eb886a3804f6d05`]([ref]) Thanks a contributor! - Fixes an issue where the preview server appeared to be ready to serve requests before binding to a port.

## 7.0.4

### Patch Changes

- [[ref]]([ref]) [`48f47b50a0f8bc0fa51760215def36640f79050d`]([ref]) Thanks a contributor! - Fixes a bug where an error while serving response stopped the server.

## 7.0.3

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 7.0.2

### Patch Changes

- [[ref]]([ref]) [`6bf470cfb`]([ref]) Thanks a contributor! - Fix typo in @astrojs/node README

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`1b4e91898`]([ref]) Thanks a contributor! - Updates NPM package to refer to the stable Astro version instead of a beta.

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`49aa215a0`]([ref]) Thanks a contributor! - The internals of the integration have been updated to support Astro 4.0. Make sure to upgrade your Astro version as Astro 3.0 is no longer supported.

## 7.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`49aa215a0`]([ref]) Thanks a contributor! - The internals of the integration have been updated to support Astro 4.0. Make sure to upgrade your Astro version as Astro 3.0 is no longer supported.

## 7.0.0-beta.0

### Patch Changes

- Updated dependencies [[`abf601233`]([ref]), [`6201bbe96`]([ref]), [`cdabf6ef0`]([ref]), [`1c48ed286`]([ref]), [`37697a2c5`]([ref]), [`bd0c2e9ae`]([ref]), [`0fe3a7ed5`]([ref]), [`710be505c`]([ref]), [`153a5abb9`]([ref])]:
  - astro@4.0.0-beta.0

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`8f1d50957`]([ref]) Thanks a contributor! - Automatically sets immutable cache headers for assets served from the `/_astro` directory.

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`8f1d50957`]([ref]) Thanks a contributor! - Automatically sets immutable cache headers for assets served from the `/_astro` directory.

## 6.0.4

### Patch Changes

- [[ref]]([ref]) [`c9487138d`]([ref]) Thanks a contributor! - Fixes a bug where the response stream would not cancel when the connection closed

## 6.0.3

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - astro@3.2.3

## 6.0.2

### Patch Changes

- [[ref]]([ref]) [`47ea310f0`]([ref]) Thanks a contributor! - Use a Node-specific image endpoint to resolve images in dev and Node SSR. This should fix many issues related to getting 404 from the \_image endpoint under certain configurations

- Updated dependencies [[`31c59ad8b`]([ref]), [`47ea310f0`]([ref]), [`345808170`]([ref])]:
  - astro@3.2.1

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`2e1d5f873`]([ref]) Thanks a contributor! - The node adapter now logs uncaught errors encountered during rendering a page.

- Updated dependencies [[`bcad715ce`]([ref]), [`bdd267d08`]([ref]), [`e522a5eb4`]([ref]), [`ed54d4644`]([ref]), [`70f2a8003`]([ref]), [`4398e9298`]([ref]), [`8f8b9069d`]([ref]), [`5a988eaf6`]([ref])]:
  - astro@3.1.2

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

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

### Patch Changes

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - astro@3.0.0

## 6.0.0-rc.1

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- [[ref]]([ref]) [`d08c83ee3`]([ref]) Thanks a contributor! - Fix an issue where `express` couldn't use the `handler` in `middleware` mode.

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5

## 6.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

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

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - astro@3.0.0-beta.0

## 5.3.6

### Patch Changes

- [[ref]]([ref]) [`d08c83ee3`]([ref]) Thanks a contributor! - Fix an issue where `express` couldn't use the `handler` in `middleware` mode.

- Updated dependencies [[`582132328`]([ref]), [`fddd4dc71`]([ref]), [`cfc465dde`]([ref]), [`95120efbe`]([ref]), [`273335cb0`]([ref]), [`9142178b1`]([ref]), [`179796405`]([ref])]:
  - astro@2.10.13

## 5.3.5

### Patch Changes

- [[ref]]([ref]) [`4c15c0696`]([ref]) Thanks a contributor! - Fixed an issue where the preview mode handled 404 and 500 routes differently from running app with node directly.

- Updated dependencies [[`04caa99c4`]([ref])]:
  - astro@2.10.12

## 5.3.4

### Patch Changes

- [[ref]]([ref]) [`560e45924`]([ref]) Thanks a contributor! - Stream request body instead of buffering it in memory.

- Updated dependencies [[`c19987df0`]([ref]), [`560e45924`]([ref]), [`afc45af20`]([ref]), [`d1f7143f9`]([ref]), [`3e46634fd`]([ref]), [`a12027b6a`]([ref])]:
  - astro@2.10.8

## 5.3.3

### Patch Changes

- [[ref]]([ref]) [`b16cb787f`]([ref]) Thanks a contributor! - Support the `--host` flag when running the standalone server (also works for `astro preview --host`)

- Updated dependencies [[`1b8d30209`]([ref]), [`405913cdf`]([ref]), [`87d4b1843`]([ref]), [`c23377caa`]([ref]), [`86bee2812`]([ref])]:
  - astro@2.10.6

## 5.3.2

### Patch Changes

- [[ref]]([ref]) [`4dd6c7900`]([ref]) Thanks a contributor! - fix issue [ref] "res.writeHead is not a function" in Express/Node middleware

- Updated dependencies [[`41afb8405`]([ref]), [`c00b6f0c4`]([ref]), [`1f0ee494a`]([ref]), [`00cb28f49`]([ref]), [`c264be349`]([ref]), [`e1e958a75`]([ref])]:
  - astro@2.10.0

## 5.3.1

### Patch Changes

- [[ref]]([ref]) [`298dbb89f`]([ref]) Thanks a contributor! - Improve `404` behavior in middleware mode

- Updated dependencies [[`298dbb89f`]([ref]), [`9e2203847`]([ref]), [`5c5da8d2f`]([ref]), [`0b8375fe8`]([ref]), [`89d015db6`]([ref]), [`ebf7ebbf7`]([ref])]:
  - astro@2.9.7

## 5.3.0

### Minor Changes

- [[ref]]([ref]) [`8e2923cc6`]([ref]) Thanks a contributor! - `Astro.locals` is now exposed to the adapter API. Node Adapter can now pass in a `locals` object in the SSR handler middleware.

### Patch Changes

- Updated dependencies [[`30bb36371`]([ref]), [`3943fa390`]([ref]), [`7877a06d8`]([ref]), [`e314a04bf`]([ref]), [`33cdc8622`]([ref]), [`76fcdb84d`]([ref]), [`8e2923cc6`]([ref]), [`459b5bd05`]([ref])]:
  - astro@2.7.0

## 5.2.0

### Minor Changes

- [[ref]]([ref]) [`4929332c3`]([ref]) Thanks a contributor! - Fixes NodeJS adapter for multiple set-cookie headers and combining AstroCookies and Response.headers cookies

### Patch Changes

- [[ref]]([ref]) [`409c60028`]([ref]) Thanks a contributor! - Support directory redirects and query params at the same time

- [[ref]]([ref]) [`39403c32f`]([ref]) Thanks a contributor! - Unflags support for `output: 'hybrid'` mode, which enables pre-rendering by default. The additional `experimental.hybridOutput` flag can be safely removed from your configuration.

- Updated dependencies [[`57f8d14c0`]([ref]), [`414eb19d2`]([ref]), [`a7e2b37ff`]([ref]), [`dd1a6b6c9`]([ref]), [`d72cfa7ca`]([ref]), [`144813f73`]([ref]), [`b5213654b`]([ref]), [`e3b8c6296`]([ref]), [`890a2bc98`]([ref]), [`39403c32f`]([ref]), [`101f03209`]([ref])]:
  - astro@2.6.0

## 5.1.4

### Patch Changes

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

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref])]:
  - astro@2.5.0

## 5.1.3

### Patch Changes

- [[ref]]([ref]) [`781f558c4`]([ref]) Thanks a contributor! - Fix redirects on directories when using base option

## 5.1.2

### Patch Changes

- [[ref]]([ref]) [`c405cef64`]([ref]) Thanks a contributor! - Catch errors that occur within the stream in the Node adapter

- Updated dependencies [[`a98df9374`]([ref]), [`ac57b5549`]([ref]), [`50975f2ea`]([ref]), [`ebae1eaf8`]([ref]), [`dc062f669`]([ref])]:
  - astro@2.3.3
  - @astrojs/webapi@2.1.1

## 5.1.1

### Patch Changes

- [[ref]]([ref]) [`4cc1bf61b`]([ref]) Thanks a contributor! - Fix malformed URLs crashing the server in certain cases

- Updated dependencies [[`489dd8d69`]([ref]), [`a1a4f45b5`]([ref]), [`a1108e037`]([ref]), [`8b88e4cf1`]([ref]), [`d54cbe413`]([ref]), [`4c347ab51`]([ref]), [`ff0430786`]([ref]), [`2f2e572e9`]([ref]), [`7116c021a`]([ref])]:
  - astro@2.2.0

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- Updated dependencies [[`fec583909`]([ref]), [`b087b83fe`]([ref]), [`694918a56`]([ref]), [`a20610609`]([ref]), [`a4a74ab70`]([ref]), [`75921b3cd`]([ref]), [`afbbc4d5b`]([ref])]:
  - astro@2.1.0
  - @astrojs/webapi@2.1.0

## 5.0.4

### Patch Changes

- [[ref]]([ref]) [`5e26bc891`]([ref]) Thanks a contributor! - Updated Undici to 5.20.0. This fixes a security issue and handling of cookies in certain cases in dev

- Updated dependencies [[`5e26bc891`]([ref]), [`a156ecbb7`]([ref]), [`ccd72e6bb`]([ref]), [`504c7bacb`]([ref]), [`63dda6ded`]([ref]), [`f91a7f376`]([ref])]:
  - astro@2.0.15

## 5.0.3

### Patch Changes

- [[ref]]([ref]) [`67ccec9e1`]([ref]) Thanks a contributor! - Fixes support for prerendering and query params

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`6a03649f0`]([ref]) Thanks a contributor! - fix incorrect encoded when path has other language characters

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`60b32d585`]([ref]) Thanks a contributor! - Fix `Astro.url.protocol` when using the @astrojs/node SSR adapter with HTTPS

- Updated dependencies [[`b53e0717b`]([ref]), [`60b32d585`]([ref]), [`883e0cc29`]([ref]), [`dabce6b8c`]([ref]), [`aedf23f85`]([ref])]:
  - astro@2.0.2

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Minor Changes

- [[ref]]([ref]) [`2303f9514`]([ref]) Thanks a contributor! - Add support for serving well-known URIs with the @astrojs/node SSR adapter

### Patch Changes

- [[ref]]([ref]) [`9869f2f6d`]([ref]) Thanks a contributor! - Support custom 404 page in standalone mode

- Updated dependencies [[`93e633922`]([ref]), [`16dc36a87`]([ref]), [`01f3f463b`]([ref]), [`e2019be6f`]([ref]), [`05caf445d`]([ref]), [`49ab4f231`]([ref]), [`a342a486c`]([ref]), [`8fb28648f`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ce5c5dbd4`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`259a539d7`]([ref]), [`f7aa1ec25`]([ref]), [`4987d6f44`]([ref]), [`304823811`]([ref]), [`302e0ef8f`]([ref]), [`55cea0a9d`]([ref]), [`dd56c1941`]([ref]), [`9963c6e4d`]([ref]), [`46ecd5de3`]([ref]), [`be901dc98`]([ref]), [`f6cf92b48`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`116d8835c`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`7325df412`]([ref]), [`16c7d0bfd`]([ref]), [`c55fbcb8e`]([ref]), [`a9c292026`]([ref]), [`2a5786419`]([ref]), [`4a1cabfe6`]([ref]), [`a8d3e7924`]([ref]), [`fa8c131f8`]([ref]), [`64b8082e7`]([ref]), [`c4b0cb8bf`]([ref]), [`1f92d64ea`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`a3a7fc929`]([ref]), [`52209ca2a`]([ref]), [`5fd9208d4`]([ref]), [`5eba34fcc`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`5eba34fcc`]([ref]), [`2303f9514`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0
  - @astrojs/webapi@2.0.0

## 5.0.0-beta.1

<details>
<summary>See changes in 5.0.0-beta.1</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Minor Changes

- [[ref]]([ref]) [`2303f9514`]([ref]) Thanks a contributor! - Add support for serving well-known URIs with the @astrojs/node SSR adapter

### Patch Changes

- [[ref]]([ref]) [`9869f2f6d`]([ref]) Thanks a contributor! - Support custom 404 page in standalone mode

- Updated dependencies [[`01f3f463b`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`f7aa1ec25`]([ref]), [`302e0ef8f`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`c55fbcb8e`]([ref]), [`4a1cabfe6`]([ref]), [`c4b0cb8bf`]([ref]), [`1f92d64ea`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`52209ca2a`]([ref]), [`2303f9514`]([ref])]:
  - astro@2.0.0-beta.2
  - @astrojs/webapi@2.0.0-beta.0

</details>

## 5.0.0-beta.0

<details>
<summary>See changes in 5.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

### Patch Changes

- Updated dependencies [[`e2019be6f`]([ref]), [`8fb28648f`]([ref]), [`dd56c1941`]([ref]), [`f6cf92b48`]([ref]), [`16c7d0bfd`]([ref]), [`a9c292026`]([ref]), [`5eba34fcc`]([ref]), [`5eba34fcc`]([ref])]:
  - astro@2.0.0-beta.0

</details>

## 4.0.0

### Patch Changes

- Updated dependencies [[`d85ec7484`]([ref]), [`d2960984c`]([ref]), [`31ec84797`]([ref]), [`5ec0f6ed5`]([ref]), [`dced4a8a2`]([ref]), [`6b156dd3b`]([ref])]:
  - astro@1.7.0

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`281ea9fc3`]([ref]) Thanks a contributor! - Improve error message when serverEntrypoint does not exist

- Updated dependencies [[`b2f0210c4`]([ref]), [`02bb0a1cc`]([ref]), [`2bd23e454`]([ref])]:
  - astro@1.6.15

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`aa16b6ceb`]([ref]) Thanks a contributor! - Sometimes Astro sends a ReadableStream as a response and it raise an error **TypeError: body is not async iterable.**

  I added a function to get a response iterator from different response types (sourced from apollo-client).

  With this, node adapter can handle all the Astro response types.

- [[ref]]([ref]) [`12236dbc0`]([ref]) Thanks a contributor! - Allow HOST env variable to be provided at runtime

### Patch Changes

- Updated dependencies [[`1ab505855`]([ref]), [`ff35b4759`]([ref]), [`b22ba1c03`]([ref]), [`a9f7ff966`]([ref])]:
  - astro@1.6.10

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`b2b291d29`]([ref]) Thanks a contributor! - Handle base configuration in adapters

  This allows adapters to correctly handle `base` configuration. Internally Astro now matches routes when the URL includes the `base`.

  Adapters now also have access to the `removeBase` method which will remove the `base` from a pathname. This is useful to look up files for static assets.

### Patch Changes

- Updated dependencies [[`b2b291d29`]([ref]), [`97e2b6ad7`]([ref]), [`4af4d8fa0`]([ref]), [`f6add3924`]([ref]), [`247eb7411`]([ref])]:
  - astro@1.6.4

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`c203a5cc2`]([ref]) Thanks a contributor! - fix static server path for windows system

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`5c0c6e1ac`]([ref]) Thanks a contributor! - Fixes finding the client folder for serving assets

- [[ref]]([ref]) [`df4d84610`]([ref]) Thanks a contributor! - fix port in standalone mode

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`e55af8a23`]([ref]) Thanks a contributor! - # Standalone mode for the Node.js adapter

  New in `@astrojs/node` is support for **standalone mode**. With standalone mode you can start your production server without needing to write any server JavaScript yourself. The server starts simply by running the script like so:

  ```shell
  node ./dist/server/entry.mjs
  ```

  To enable standalone mode, set the new `mode` to `'standalone'` option in your Astro config:

  ```js
  import { defineConfig } from 'astro/config';
  import nodejs from '@astrojs/node';

  export default defineConfig({
    output: 'server',
    adapter: nodejs({
      mode: 'standalone',
    }),
  });
  ```

  See the @astrojs/node documentation to learn all of the options available in standalone mode.

  ## Breaking change

  This is a semver major change because the new `mode` option is required. Existing @astrojs/node users who are using their own HTTP server framework such as Express can upgrade by setting the `mode` option to `'middleware'` in order to build to a middleware mode, which is the same behavior and API as before.

  ```js
  import { defineConfig } from 'astro/config';
  import nodejs from '@astrojs/node';

  export default defineConfig({
    output: 'server',
    adapter: nodejs({
      mode: 'middleware',
    }),
  });
  ```

### Minor Changes

- [[ref]]([ref]) [`e55af8a23`]([ref]) Thanks a contributor! - # Adapter support for `astro preview`

  Adapters are now about to support the `astro preview` command via a new integration option. The Node.js adapter `@astrojs/node` is the first of the built-in adapters to gain support for this. What this means is that if you are using `@astrojs/node` you can new preview your SSR app by running:

  ```shell
  npm run preview
  ```

  ## Adapter API

  We will be updating the other first party Astro adapters to support preview over time. Adapters can opt in to this feature by providing the `previewEntrypoint` via the `setAdapter` function in `astro:config:done` hook. The Node.js adapter's code looks like this:

  ```diff
  export default function() {
    return {
  		name: '@astrojs/node',
  		hooks: {
  			'astro:config:done': ({ setAdapter, config }) => {
          setAdapter({
            name: '@astrojs/node',
            serverEntrypoint: '@astrojs/node/server.js',
  +          previewEntrypoint: '@astrojs/node/preview.js',
            exports: ['handler'],
          });

          // more here
        }
      }
    };
  }
  ```

  The `previewEntrypoint` is a module in the adapter's package that is a Node.js script. This script is run when `astro preview` is run and is charged with starting up the built server. See the Node.js implementation in `@astrojs/node` to see how that is implemented.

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

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`742966456`]([ref]) Thanks a contributor! - Adding the `withastro` keyword to include the adapters on the [Integrations Catalog](https://astro.build/integrations)

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

### Patch Changes

- Updated dependencies [[`04ad44563`]([ref])]:
  - @astrojs/webapi@1.0.0

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`44694d8a9`]([ref]) Thanks a contributor! - Handle binary data request bodies in the Node adapter

## 0.2.0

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

* [[ref]]([ref]) [`5a23483ef`]([ref]) Thanks a contributor! - Adds support for Astro.clientAddress

  The new `Astro.clientAddress` property allows you to get the IP address of the requested user.

  ```astro

  ```

  This property is only available when building for SSR, and only if the adapter you are using supports providing the IP address. If you attempt to access the property in a SSG app it will throw an error.

### Patch Changes

- [[ref]]([ref]) [`4ca6a0933`]([ref]) Thanks a contributor! - Fixes Node adapter to accept a request body

## 0.1.6

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.1.5

### Patch Changes

- [[ref]]([ref]) [`1f9e4857`]([ref]) Thanks a contributor! - Small README fixes

* [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

## 0.1.4

### Patch Changes

- [[ref]]([ref]) [`2f56664f`]([ref]) Thanks a contributor! - Fix example on `README.md`

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`8045c8ad`]([ref]) Thanks a contributor! - Update READMEs

## 0.1.2

### Patch Changes

- Updated dependencies [[`4de53ecc`]([ref])]:
  - @astrojs/webapi@0.12.0

## 0.1.1

### Patch Changes

- [`815d62f1`]([ref]) Thanks a contributor! - no changes.

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`9d7a4b59`]([ref]) Thanks a contributor! - Welcome to the Astro v1.0.0 Beta! Read the [official announcement](https://astro.build/blog/astro-1-beta-release/) for more details.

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

* [[ref]]([ref]) [`e4025d1f`]([ref]) Thanks a contributor! - Improves the build by building to a single file for rendering

## 0.0.2-next.0

### Patch Changes

- [[ref]]([ref]) [`e4025d1f`]([ref]) Thanks a contributor! - Improves the build by building to a single file for rendering
