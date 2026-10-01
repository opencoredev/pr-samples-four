# @astrojs/cloudflare

## 14.3.3

### Patch Changes

- [[ref]]([ref]) [`30cb32e`]([ref]) Thanks a contributor! - Fixes image transforms without a specified quality outputting an higher quality than expected on certain formats

- [[ref]]([ref]) [`28d59a9`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes `optimizeDeps.include` glob `astro/runtime/**` matching `.d.ts` files, which caused 83 unnecessary optimizer entries and empty output chunks per environment during dev

- [[ref]]([ref]) [`f7dbc6a`]([ref]) Thanks a contributor! - Fixes image requests when using `imageService: 'compile'` with `passthroughImageService()`.
- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 14.3.2

### Patch Changes

- [[ref]]([ref]) [`b95c574`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a build failure when the wrangler config uses the `exports` field to declare Durable Object classes

- [[ref]]([ref]) [`24946f7`]([ref]) Thanks a contributor! - Fixes cold `astro dev` crashes when using the passthrough image service

- [[ref]]([ref]) [`d68db73`]([ref]) Thanks a contributor! - Fixes broken images on static sites by transforming prerendered images at build time with the default Cloudflare Images binding

- [[ref]]([ref]) [`750b4db`]([ref]) Thanks a contributor! - Pre-bundles renderer server entrypoints and the default console logger during dev so they are included in the initial optimization pass, preventing a mid-request re-optimization that could crash the dev server on Cloudflare (workerd).
- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 14.3.1

### Patch Changes

- [[ref]]([ref]) [`a400504`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a build crash when a custom worker entrypoint exports Durable Object classes alongside prerendered pages. The prerender worker no longer inherits `durable_objects`, `migrations`, or `workflows` from the entry worker config.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 14.3.0

### Minor Changes

- [[ref]]([ref]) [`15e2deb`]([ref]) Thanks a contributor! - Adds concurrent rendering support for `experimental.incrementalBuild`, including when using `@astrojs/cloudflare`

  Incremental builds no longer disable caching when `build.concurrency` is greater than `1`. Projects that set `build.concurrency: 1` to keep the cache enabled can remove that workaround. Cloudflare builds also reduce serialization overhead for large prerendered pages.

- [[ref]]([ref]) [`35aa62e`]([ref]) Thanks a contributor! - Adds a Cloudflare `finalize()` response handler for custom request handlers

  Call `finalize()` to apply cookies and Cloudflare CDN cache defaults to the response from an `astro/fetch` pipeline:

  ```ts
  import { astro, FetchState } from 'astro/fetch';
  import { cf, finalize } from '@astrojs/cloudflare/fetch';

  export default {
    async fetch(request: Request, env: Env, context: ExecutionContext) {
      const state = new FetchState(request);
      const asset = await cf(state, env, context);
      if (asset) return asset;

      return finalize(state, await astro(state));
    },
  };
  ```

  The `@astrojs/cloudflare/hono` middleware applies these response headers automatically. Cloudflare custom entrypoints also fall back to static assets when no Astro route matches and use the default server entrypoint when prerendering through workerd.

### Patch Changes

- [[ref]]([ref]) [`41b88ac`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes cold `astro dev` crashes by adding `astro/app/manifest` and `@astrojs/cloudflare/cache/provider` to the `optimizeDeps.include` list

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 14.2.6

### Patch Changes

- [[ref]]([ref]) [`07b919f`]([ref]) Thanks a contributor! - Added `@astrojs/prism` to the list of dependencies to optimise. The dev server is now faster for sites that use Prism as code highlighter.

- [[ref]]([ref]) [`1301c37`]([ref]) Thanks a contributor! - Fixes React SSR failures on the first Cloudflare dev request when JSON logging is enabled

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0
  - @astrojs/underscore-redirects@1.0.4

## 14.2.5

### Patch Changes

- [[ref]]([ref]) [`633855b`]([ref]) Thanks a contributor! - Updates generated and default Cloudflare `compatibility_date` values to match the installed runtime and requires Wrangler `^4.125.0`

- [[ref]]([ref]) [`44d384c`]([ref]) Thanks a contributor! - Adds the Worker version to the cache metadata of cached responses when the `CF_VERSION_METADATA` binding is configured. Responses carry an `astro-version:<id>` cache tag for version-specific purging, and responses that already send `Last-Modified` get a weak `ETag` that folds the version in. Conditional revalidation then returns fresh content after a deploy that changes rendered output but not content — most commonly the hashed asset URLs in server-rendered HTML. Without the binding, nothing changes.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 14.2.4

### Patch Changes

- [[ref]]([ref]) [`7c541a7`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes dep scanning failure when `.astro` frontmatter contains regex literals with quote characters (e.g. `/"/g`)

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.4

## 14.2.3

### Patch Changes

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4
  - @astrojs/underscore-redirects@1.0.4

## 14.2.2

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3
  - @astrojs/underscore-redirects@1.0.4

## 14.2.1

### Patch Changes

- [[ref]]([ref]) [`ba6a9f6`]([ref]) Thanks a contributor! - Fixes the `astro` peer dependency range from `^7.0.0` to `^7.2.0`. The adapter imports symbols (`beginContentEntryCollection`, `beginImageCollection`, `endContentEntryCollection`, `endImageCollection`) from `astro/app` that were added in Astro 7.2.0, so earlier versions fail at build time with a `MISSING_EXPORT` error.

- Updated dependencies [[`0891ac9`]([ref])]:
  - @astrojs/underscore-redirects@1.0.4

## 14.2.0

### Minor Changes

- [[ref]]([ref]) [`2a59663`]([ref]) Thanks a contributor! - Adds opt-in build-time image optimization for the `cloudflare-binding` image service.

  When enabled, the Cloudflare IMAGES binding transforms static images in the workerd prerender environment, and the optimized bytes are written directly to the output directory. If the binding fails, it falls back to Sharp.

  To opt in, use the compound configuration form:

  ```js
  export default defineConfig({
    adapter: cloudflare({
      imageService: { build: 'cloudflare-binding', runtime: 'cloudflare-binding' },
    }),
  });
  ```

  The string shorthand `imageService: 'cloudflare-binding'` preserves the current runtime-only behavior and is unaffected.

- [[ref]]([ref]) [`90c98ae`]([ref]) Thanks a contributor! - When `session: false` is set in `astro.config`, the adapter no longer auto-wires the Cloudflare KV session driver. Combined with the matching `astro` change, this lets the session runtime tree-shake out of the Worker bundle.

- [[ref]]([ref]) [`961bbe5`]([ref]) Thanks a contributor! - Supports Astro's experimental [incremental static builds](https://docs.astro.build/en/reference/experimental-flags/incremental-build/). When `experimental.incrementalBuild` is enabled, the adapter skips unchanged pages between builds.

### Patch Changes

- [[ref]]([ref]) [`0a79753`]([ref]) Thanks a contributor! - Fixes `/_image` returning 500 in dev mode when using `imageService: 'custom'`. Astro's default dev image endpoint imports `vite` and `node:fs`, which cannot be loaded inside workerd. The `custom` and fallback cases now use the generic fetch-based endpoint in dev, matching the other image service modes. A user-configured `image.endpoint` is left untouched.

  Additionally, a dev-time warning is now logged when `imageService: 'custom'` resolves to the Sharp service (including when no `image.service` is configured), since Sharp's native binding cannot run inside workerd in dev or production.

- [[ref]]([ref]) [`0c32649`]([ref]) Thanks a contributor! - Fixes a crash on `/_image` cache hits when the Cloudflare cache provider is enabled. Responses served from the Workers Cache API have immutable headers, and the request handler crashed with "Can't modify immutable headers" when applying its default `Cloudflare-CDN-Cache-Control: no-store` header to them. The handler now rebuilds the response with mutable headers when needed.

- [[ref]]([ref]) [`ce83c39`]([ref]) Thanks a contributor! - Fixes `imageService: 'compile'` producing unoptimized images when `prerenderEnvironment` is set to `'node'`

- [[ref]]([ref]) [`2b8915a`]([ref]) Thanks a contributor! - Fixes a type-checking error when using `app.use(cf())` from `@astrojs/cloudflare/hono` in projects with `wrangler types`-generated `ExecutionContext` declarations

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.1.7

### Patch Changes

- [[ref]]([ref]) [`bbc1ec9`]([ref]) Thanks a contributor! - Fixes a bug where Cloudflare couldn't load chunked collections via `experimental.collectionStorage: 'chunked'`.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.1.6

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2
  - @astrojs/underscore-redirects@1.0.3

## 14.1.5

### Patch Changes

- [[ref]]([ref]) [`0216368`]([ref]) Thanks a contributor! - Fixes a bug where an explicit `cache: { enabled: false }` in your wrangler config was overridden and forced to `true` when a Workers cache provider was configured

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.1.4

### Patch Changes

- [[ref]]([ref]) [`d46ecd8`]([ref]) Thanks a contributor! - Fixes a dev server crash when using Astro Actions with the Cloudflare adapter

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.1.3

### Patch Changes

- [[ref]]([ref]) [`3f4efc5`]([ref]) Thanks a contributor! - Fixes `astro preview --open` not opening a browser when using an adapter with a custom preview entrypoint, such as `@astrojs/cloudflare`

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.1.2

### Patch Changes

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Fixes build-time image optimization ignoring a custom image service registered by an integration

  Previously, when using `imageService: 'compile'` or `imageService: 'custom'`, a custom image service was only respected if it was set directly in the `image.service` option of `astro.config`. If an integration registered the service instead, images were silently optimized with the default Sharp service at build time. A custom image service now transforms your images at build time no matter how it was configured.

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Prebundles `astro/components` and the `<ClientRouter />` transition runtime modules in the dev server environment so pages using them no longer trigger a mid-session dep optimizer reload, which caused React "Invalid hook call" errors in islands on the first request after a cold cache

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Fixes an issue where `vars` weren't available at build time. Now the adapter loads `vars` from the Wrangler config so `astro:env` public variables resolve at build time

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.1.1

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1
  - @astrojs/underscore-redirects@1.0.3

## 14.1.0

### Minor Changes

- [[ref]]([ref]) [`fdab7ce`]([ref]) Thanks a contributor! - Adds configured image service support with the `compile` and `custom` options.

  The Cloudflare adapter supports various options that affect how images are processed for both pre-rendered and on-demand routes:
  - Setting `imageService: 'compile'` now ensures it is used for pre-rendered routes. When no custom image service is defined, the behavior remains unchanged.
  - With `imageService: 'custom'`, assets are now processed at build time for pre-rendered routes. If you have configured an image service, it will be bundled to handle images at runtime; otherwise, the behavior remains unchanged.
  - The other `imageService` options remain unchanged.

  Learn more about the [image service options](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#imageservice) available in the Cloudflare adapter guide.

### Patch Changes

- [[ref]]([ref]) [`c411200`]([ref]) Thanks a contributor! - Prevents warnings in the Cloudflare adapter about optimizing the `@astrojs/cloudflare/entrypoints/server` module in dev.

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.0.2

### Patch Changes

- [[ref]]([ref]) [`ffceaa2`]([ref]) Thanks a contributor! - Fixes prerender errors being silently swallowed when pages throw during rendering in workerd, causing `astro build` to exit 0 and emit truncated HTML. The response body is now fully buffered inside workerd before being sent back to the build process, so streaming errors are caught and surfaced as build failures with clear error messages.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.0.1

### Patch Changes

- [[ref]]([ref]) [`7a7d879`]([ref]) Thanks a contributor! - Fixes `astro dev` OOM crashes for `@astrojs/cloudflare` users on Vite 8 by migrating the frontmatter scan plugin to Rolldown-compatible options.

- [[ref]]([ref]) [`0db4b57`]([ref]) Thanks a contributor! - Fixes React invalid hook warning during cold SSR optimizer reload when using ClientRouter

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Minor Changes

- [[ref]]([ref]) [`9a53f77`]([ref]) Thanks a contributor! - Adds an opt-in CDN cache provider for Astro [route caching](https://docs.astro.build/en/guides/caching/) on Cloudflare Workers

  > [!WARNING]
  > This provider requires the Cloudflare Workers Cache feature, which is currently in private beta. It is opt-in: nothing changes unless you import `cacheCloudflare()` and set it as your provider. But without beta access it does not work and should not be used. Cloudflare Workers run in front of the cache, so cached responses are never served, and calling `cache.invalidate()` throws an error.

  #### Setup

  Import `cacheCloudflare()` from `@astrojs/cloudflare/cache` and set it as your cache provider:

  ```js
  import { defineConfig } from 'astro/config';
  import cloudflare from '@astrojs/cloudflare';
  import { cacheCloudflare } from '@astrojs/cloudflare/cache';

  export default defineConfig({
    adapter: cloudflare(),
    cache: {
      provider: cacheCloudflare(),
    },
  });
  ```

  The adapter automatically enables the Worker caching layer when a Cloudflare cache provider is configured. No manual wrangler.jsonc changes are needed.

  #### Caching responses

  Use `Astro.cache.set()` in your pages and API routes to cache responses. The provider sets `Cloudflare-CDN-Cache-Control` and `Cache-Tag` headers, which are read by Cloudflare's built-in caching layer. Cache hits bypass Worker execution entirely, meaning your Worker is not invoked for cached responses.

  ```astro
  ---
  Astro.cache.set({ maxAge: 300, tags: ['products'] });
  const data = await fetchProducts();
  ---

  <ProductList items={data} />
  ```

  You can also set cache rules for groups of routes in your config:

  ```js
  cache: { provider: cacheCloudflare() },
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

  // Path-based invalidation (implemented via an auto-generated path tag)
  await cache.invalidate({ path: '/products/123' });
  ```

  Both tag-based and path-based invalidation are supported.

### Patch Changes

- [[ref]]([ref]) [`96398e8`]([ref]) Thanks a contributor! - Speeds up `astro sync` by no longer starting the Cloudflare runtime during type generation

- [[ref]]([ref]) [`fd926fd`]([ref]) Thanks a contributor! - Removes deprecations warnings added in Astro v6 for Cloudflare specific Astro.locals properties.

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`96398e8`]([ref]) Thanks a contributor! - Speeds up `astro sync` by no longer starting the Cloudflare runtime during type generation

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 14.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 14.0.0-alpha.1

### Patch Changes

- [[ref]]([ref]) [`ebeb830`]([ref]) Thanks a contributor! - Fixes a build crash when using `experimental.advancedRouting` with a custom `fetchFile` that statically imports `cf` from `@astrojs/cloudflare/fetch`. The circular dependency between `@astrojs/cloudflare/fetch` and `astro/app/entrypoint` caused `createApp` or `createGetEnv` to be `undefined` at module evaluation time. Initialization is now deferred to the first `cf()` call, breaking the cycle.

- [[ref]]([ref]) [`fd926fd`]([ref]) Thanks a contributor! - Removes deprecations warnings added in Astro v6 for Cloudflare specific Astro.locals properties.

- Updated dependencies [[`1f07343`]([ref]), [`1e000e2`]([ref]), [`c63e7e4`]([ref]), [`ebeb830`]([ref]), [`10229f7`]([ref])]:
  - astro@7.0.0-alpha.2
  - @astrojs/underscore-redirects@1.0.3

## 14.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 13.7.0

### Minor Changes

- [[ref]]([ref]) [`d4b0cd1`]([ref]) Thanks a contributor! - Sets immutable cache headers for static assets

  Static assets under `_astro` can be cached to improve performance. The adapter now automatically injects a `Cache-Control` header at build time when possible.

### Patch Changes

- [[ref]]([ref]) [`7a5c001`]([ref]) Thanks a contributor! - Fixes a build crash when using `experimental.advancedRouting` with a custom `fetchFile` that statically imports `cf` from `@astrojs/cloudflare/fetch`. The circular dependency between `@astrojs/cloudflare/fetch` and `astro/app/entrypoint` caused `createApp` or `createGetEnv` to be `undefined` at module evaluation time. Initialization is now deferred to the first `cf()` call, breaking the cycle.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.6.1

### Patch Changes

- [[ref]]([ref]) [`4bdd240`]([ref]) Thanks a contributor! - Fixes `astro/fetch` and `astro/hono` being discovered at runtime during dev instead of pre-bundled

- [[ref]]([ref]) [`9e6edc2`]([ref]) Thanks a contributor! - Fixes a link in the documentation specifying where to open an issue for the adapter.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.6.0

### Minor Changes

- [[ref]]([ref]) [`01aa164`]([ref]) Thanks a contributor! - Adds `@astrojs/cloudflare/fetch` and `@astrojs/cloudflare/hono` exports for composing Cloudflare-specific setup with Astro's advanced routing handlers.

  #### `@astrojs/cloudflare/fetch`

  For use with `astro/fetch` in a custom fetch handler:

  ```ts
  import { astro, FetchState } from 'astro/fetch';
  import { cf } from '@astrojs/cloudflare/fetch';

  export default {
    async fetch(request: Request, env: Env, ctx: ExecutionContext) {
      const state = new FetchState(request);
      const asset = await cf(state, env, ctx);
      if (asset) return asset;
      return astro(state);
    },
  };
  ```

  #### `@astrojs/cloudflare/hono`

  For use with `astro/hono` as Hono middleware:

  ```ts
  import { Hono } from 'hono';
  import { actions, middleware, pages, i18n } from 'astro/hono';
  import { cf } from '@astrojs/cloudflare/hono';

  const app = new Hono<{ Bindings: Env }>();

  app.use(cf());
  app.use(actions());
  app.use(middleware());
  app.use(pages());
  app.use(i18n());

  export default app;
  ```

  Both handlers configure SESSION KV bindings, static asset serving via the ASSETS binding, `locals.cfContext`, client address, `waitUntil`, and prerendered error page fetch.

### Patch Changes

- [[ref]]([ref]) [`f9bae95`]([ref]) Thanks a contributor! - Fixes user options passed to `cloudflare({...})` (`remoteBindings`, `inspectorPort`, `persistState`, `configPath`, `auxiliaryWorkers`) being silently ignored during `astro preview`. The adapter now resolves the full `@cloudflare/vite-plugin` config once at integration setup time and reuses that single resolved value across the dev/build plugin, the prerenderer's preview server, and the `astro preview` entrypoint, so user options can no longer be dropped at one of the call sites.

- [[ref]]([ref]) [`4cff3a1`]([ref]) Thanks a contributor! - Fixes static Cloudflare builds with server islands or image endpoints that failed at preview time due to mismatched output directories.

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0
  - @astrojs/underscore-redirects@1.0.3

## 13.5.5

### Patch Changes

- [[ref]]([ref]) [`98297af`]([ref]) Thanks a contributor! - Fixes incorrect `assets.directory` in the generated `wrangler.json` when a `base` path is configured

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.5.4

### Patch Changes

- [[ref]]([ref]) [`428cb1b`]([ref]) Thanks a contributor! - Forwards user-provided `optimizeDeps` settings (exclude, include, esbuildOptions.loader) to SSR/prerender environments. Previously, top-level `vite.optimizeDeps` in the Astro config was silently ignored for server environments because Vite 6 scopes it to client-only and the adapter's `configEnvironment` hook did not forward it. This caused packages with non-standard file types (e.g. `.data` files) to fail during dev-mode dependency optimization with errors like "No loader is configured for '.data' files".

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.5.3

### Patch Changes

- [[ref]]([ref]) [`d619277`]([ref]) Thanks a contributor! - Reverts a change to the esbuild dep-scan plugin that caused `astro check` and `astro build` to fail by making esbuild incorrectly bundle `virtual:` modules (e.g. from expressive-code)

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.5.2

### Patch Changes

- [[ref]]([ref]) [`bb709ff`]([ref]) Thanks a contributor! - Fixed a bug where a cascade of reloads would cause the page to crash during the first visit when building or developing with Cloudflare SSR in Astro v6 due to dependency loading issues.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.5.1

### Patch Changes

- [[ref]]([ref]) [`2ff3f8f`]([ref]) Thanks a contributor! - Fixes `remoteBindings: false` being ignored during `astro build`. The Cloudflare prerenderer's internal Vite preview server now receives the user's adapter options, so remote-flagged bindings (e.g. a D1 database with `remote: true` in `wrangler.toml`) are emulated locally during build, matching the existing `astro dev` behavior.

- [[ref]]([ref]) [`98c32cc`]([ref]) Thanks a contributor! - Fixes user-declared KV namespace bindings being duplicated in the generated `dist/server/wrangler.json`, which caused wrangler validation to fail with "<binding> assigned to multiple KV Namespace bindings." The Astro Cloudflare config customizer now returns only the auto-injected `SESSION` binding and lets `@cloudflare/vite-plugin` merge it with the user's wrangler config, instead of pre-merging the user's bindings into the output.

- [[ref]]([ref]) [`4f9521e`]([ref]) Thanks a contributor! - Fixes `.astro` files failing with `No matching export in "html:..." for import "default"` when default-imported from a `.ts` file

- [[ref]]([ref]) [`9256345`]([ref]) Thanks a contributor! - Fixes an issue where the `<Prism />` component failed to work in Cloudflare Workers.

- Updated dependencies [[`d365c97`]([ref])]:
  - @astrojs/internal-helpers@0.9.1
  - @astrojs/underscore-redirects@1.0.3

## 13.5.0

### Minor Changes

- [[ref]]([ref]) [`4d72482`]([ref]) Thanks a contributor! - The adapter now depends on Astro 6.3.0.

## 13.4.0

### Minor Changes

- [[ref]]([ref]) [`1b1c218`]([ref]) Thanks a contributor! - Adds support for redirecting URLs in remote image optimization.

  Previously, when a remote image URL meant to be optimized by Astro led to a redirect, Astro would fail silently and ignore the redirect. Now, Astro tracks up to 10 redirects for these images. If any of the redirects are not covered by a pattern in `image.remotePatterns` or a domain in `image.domains`, Astro will fail with a helpful error message.

  In the following example, the first image would be loaded successfully, while the second would lead to Astro throwing an error:

  ```mjs
  export default defineConfig({
    image: {
      domains: ['example.com', 'cdn.example.com'],
    },
  });
  ```

  ```tsx
  {
    /* Redirects to https://cdn.example.com/assets/image.png: */
  }
  <Image
    src="https://example.com/assets/image.png"
    width="1920"
    height="1080"
    alt="An example image."
  />;

  {
    /* Redirects to https://malicious.com/image.png: */
  }
  <Image
    src="https://example.com/bad-image.png"
    width="1920"
    height="1080"
    alt="An example image."
  />;
  ```

  In cases where all redirects to HTTPS hosts should be trusted, the following configuration for `image.remotePatterns` can be used:

  ```mjs
  export default defineConfig({
    image: {
      remotePatterns: [
        {
          protocol: 'https',
        },
      ],
    },
  });
  ```

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.3.1

### Patch Changes

- [[ref]]([ref]) [`409f6ef`]([ref]) Thanks a contributor! - Fixes an issue where existing KV namespace bindings were silently removed when session support was enabled.

- [[ref]]([ref]) [`7666bcd`]([ref]) Thanks a contributor! - Fix static assets and prerendered pages 404ing when `base` is configured.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.3.0

### Minor Changes

- [[ref]]([ref]) [`fe58071`]([ref]) Thanks a contributor! - Adds a `waitUntil` option to the `RenderOptions` so that adapters can forward runtime background-task hooks to Astro.

  When provided by an adapter, runtime cache providers receive `context.waitUntil` in
  `CacheProvider.onRequest()`, which allows background cache work such as stale-while-revalidate
  without blocking the response. The Cloudflare adapter now forwards
  `ExecutionContext.waitUntil` to this API.

- [[ref]]([ref]) [`a49637a`]([ref]) Thanks a contributor! - Ensures that `server.allowedHosts` (and `vite.preview.allowedHosts`) configuration is respected when using `astro preview` with the `@astrojs/cloudflare` adapter. This improves security by preventing DNS rebinding attacks when previewing Cloudflare builds locally.

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.2.2

### Patch Changes

- [[ref]]([ref]) [`4efe020`]([ref]) Thanks a contributor! - Fixes the dependency scan failing with "No matching export for import 'default'" when a `.ts` file default-imports an `.astro` component

  The esbuild scan plugin now includes `export default {}` in its output for `.astro` files, preventing the scan from failing and ensuring all dependencies are discovered ahead of time.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.2.1

### Patch Changes

- [[ref]]([ref]) [`8cb1f42`]([ref]) Thanks a contributor! - Fixes Cloudflare dev and build failures caused by `@cloudflare/vite-plugin` defaulting `compatibility_date` to today's date, which can exceed the maximum date supported by the bundled `workerd` binary

## 13.2.0

### Minor Changes

- [[ref]]([ref]) [`c4d321b`]([ref]) Thanks a contributor! - Add support for Preview deployments (currently in private beta)

  Non-inheritable bindings set internally by the Cloudflare adapter are now also set in the `previews` section of the config so that they are inherited by Preview deployments.

### Patch Changes

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0
  - @astrojs/underscore-redirects@1.0.3

## 13.1.10

### Patch Changes

- [[ref]]([ref]) [`a43eb4b`]([ref]) Thanks a contributor! - Uses `redirect: 'manual'` for remote image fetches in the Cloudflare binding image transform, consistent with all other image fetch paths

- [[ref]]([ref]) [`a81dd3e`]([ref]) Thanks a contributor! - Surfaces `console.log` and `console.warn` output from workerd during prerendering

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.1.9

### Patch Changes

- [[ref]]([ref]) [`e030bd0`]([ref]) Thanks a contributor! - Fixes `.svelte` files in `node_modules` failing with `Unknown file extension ".svelte"` when using the Cloudflare adapter with `prerenderEnvironment: 'node'`

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.1.8

### Patch Changes

- [[ref]]([ref]) [`756e7be`]([ref]) Thanks a contributor! - Fixes `ERR_MULTIPLE_CONSUMERS` error when using Cloudflare Queues with prerendered pages. The prerender worker config callback now excludes `queues.consumers` from the entry worker config, since the prerender worker only renders static HTML and should not register as a queue consumer. Queue producers (bindings) are preserved.

- [[ref]]([ref]) [`79d86b8`]([ref]) Thanks a contributor! - Removes an unused function re-export from the `/info` package path

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.3

## 13.1.7

### Patch Changes

- Updated dependencies [[`814406d`]([ref])]:
  - @astrojs/underscore-redirects@1.0.3

## 13.1.6

### Patch Changes

- [[ref]]([ref]) [`4978165`]([ref]) Thanks a contributor! - Fixes a dev-mode crash loop in the Cloudflare adapter when using Starlight by excluding `@astrojs/starlight` from SSR dependency optimization

## 13.1.5

### Patch Changes

- [[ref]]([ref]) [`c887b4a`]([ref]) Thanks a contributor! - Fix HMR crash when editing content collection files caused by Vite's SSR transform colliding with zod v4's `meta` export

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.2

## 13.1.4

### Patch Changes

- [[ref]]([ref]) [`56d2bde`]([ref]) Thanks a contributor! - Fixes unnecessary prerendering of redirect destinations

  Unnecessary files are no longer generated by static builds for redirected routes.

  Requests are no longer made at build time to external redirect destination URLs, which could cause builds to fail.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.2

## 13.1.3

### Patch Changes

- Updated dependencies [[`3b8d473`]([ref])]:
  - @astrojs/underscore-redirects@1.0.2

## 13.1.2

### Patch Changes

- [[ref]]([ref]) [`925252e`]([ref]) Thanks a contributor! - Fixes a bug where dependencies imported by prerender-only `server:defer` islands could remain as bare imports in server output, causing module resolution failures in preview and Cloudflare Workers.

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

- [[ref]]([ref]) [`c43ef8a`]([ref]) Thanks a contributor! - Include workerd response details in Cloudflare prerenderer errors to make `getStaticPaths()` failures easier to diagnose.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.1

## 13.1.1

### Patch Changes

- [[ref]]([ref]) [`d1872ee`]([ref]) Thanks a contributor! - Prebundle additional Astro runtime dependencies for Cloudflare development server, speeding up initial start time and preventing required restarts.

- [[ref]]([ref]) [`3b47b89`]([ref]) Thanks a contributor! - Fixes images not working in dev mode when using the `cloudflare` option

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.1

## 13.1.0

### Minor Changes

- [[ref]]([ref]) [`b2bd27b`]([ref]) Thanks a contributor! - Adds a `prerenderEnvironment` option to the Cloudflare adapter.

  By default, Cloudflare uses its workerd runtime for prerendering static pages. Set `prerenderEnvironment` to `'node'` to use Astro's built-in Node.js prerender environment instead, giving prerendered pages access to the full Node.js ecosystem during both build and dev. This is useful when your prerendered pages depend on Node.js-specific APIs or NPM packages that aren't compatible with workerd.

  ```js
  // astro.config.mjs
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    adapter: cloudflare({
      prerenderEnvironment: 'node',
    }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`50fcc8b`]([ref]) Thanks a contributor! - fix: show actionable error when running astro preview without prior build

- [[ref]]([ref]) [`d1ac58e`]([ref]) Thanks a contributor! - Fixes image serving in `passthrough` mode by using the Cloudflare `ASSETS` binding instead of generic fetch, which does not work in Workers for local assets

- [[ref]]([ref]) [`660da74`]([ref]) Thanks a contributor! - fix(cloudflare): forward `configPath` and other `PluginConfig` options to the Cloudflare Vite Plugin

  Options like `configPath`, `inspectorPort`, `persistState`, `remoteBindings`, and `auxiliaryWorkers` were accepted by the type system but never forwarded to `cfVitePlugin()`, making them silently ignored.

  Also fixes `addWatchFile` for `configPath` which resolved the path relative to the adapter's `node_modules` directory instead of the project root.

- [[ref]]([ref]) [`fcd237d`]([ref]) Thanks a contributor! - fix cloudflare image transform ignoring quality parameter

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.1

## 13.0.2

### Patch Changes

- [[ref]]([ref]) [`95e12a2`]([ref]) Thanks a contributor! - Fixes `return;` syntax not working in the frontmatter correctly in certain contexts

- [[ref]]([ref]) [`e42b015`]([ref]) Thanks a contributor! - Fixes the Cloudflare adapter adding a `SESSION` KV binding even when sessions are explicitly configured to use a different driver, such as `unstorage/drivers/null`.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.1

## 13.0.1

### Patch Changes

- Updated dependencies [[`e20474b`]([ref])]:
  - @astrojs/underscore-redirects@1.0.1

## 13.0.0

### Major Changes

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Changes the API for creating a custom `entrypoint`, replacing the `createExports()` function with a direct export pattern.

  #### What should I do?

  If you're using a custom `entryPoint` in your Cloudflare adapter config, update your existing worker file that uses `createExports()` to reflect the new, simplified pattern:

  **my-entry.ts**

  ```ts
  import type { SSRManifest } from 'astro';
  import { App } from 'astro/app';
  import { handle } from '@astrojs/cloudflare/handler';
  import { DurableObject } from 'cloudflare:workers';

  class MyDurableObject extends DurableObject<Env> {
    constructor(ctx: DurableObjectState, env: Env) {
      super(ctx, env);
    }
  }

  export function createExports(manifest: SSRManifest) {
    const app = new App(manifest);
    return {
      default: {
        async fetch(request, env, ctx) {
          await env.MY_QUEUE.send('log');
          return handle(manifest, app, request, env, ctx);
        },
        async queue(batch, _env) {
          let messages = JSON.stringify(batch.messages);
          console.log(`consumed from our queue: ${messages}`);
        },
      } satisfies ExportedHandler<Env>,
      MyDurableObject: MyDurableObject,
    };
  }
  ```

  To create the same custom `entrypoint` using the updated API, export the following function instead:

  **my-entry.ts**

  ```ts
  import { handle } from '@astrojs/cloudflare/utils/handler';

  export default {
    async fetch(request, env, ctx) {
      await env.MY_QUEUE.send("log");
      return handle(manifest, app, request, env, ctx);
    },
    async queue(batch, _env) {
      let messages = JSON.stringify(batch.messages);
      console.log(`consumed from our queue: ${messages}`);
    }
  } satisfies ExportedHandler<Env>,
  ```

  The manifest is now created internally by the adapter.

- [[ref]]([ref]) [`957b9fe`]([ref]) Thanks a contributor! - Changes the default image service from `compile` to `cloudflare-binding`. Image services options that resulted in broken images in development due to Node JS incompatiblities have now been updated to use the noop passthrough image service in dev mode. - ([Cloudflare v13 and Astro6 upgrade guidance](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#changed-imageservice-default))

- [[ref]]([ref]) [`41eb284`]([ref]) Thanks a contributor! - Removes the `workerEntryPoint` option, which wasn't used anymore. Set the `main` field of your wrangler config instead

  See [how to migrate](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#changed-custom-entrypoint-api)

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Development server now runs in workerd

  `astro dev` now runs your Cloudflare application using Cloudflare's workerd runtime instead of Node.js. This means your development environment is now a near-exact replica of your production environment—the same JavaScript engine, the same APIs, the same behavior. You'll catch issues during development that would have only appeared in production, and features like Durable Objects, Workers Analytics Engine, and R2 bindings work exactly as they do on Cloudflare's platform.

  #### New runtime

  Previously, `Astro.locals.runtime` provided access to Cloudflare-specific APIs. These APIs have now moved to align with Cloudflare's native patterns.

  #### What should I do?

  Update occurrences of `Astro.locals.runtime`:
  - `Astro.locals.runtime.env` → Import `env` from `cloudflare:workers`
  - `Astro.locals.runtime.cf` → Access via `Astro.request.cf`
  - `Astro.locals.runtime.caches` → Use the global `caches` object
  - `Astro.locals.runtime` (for `ExecutionContext`) → Use `Astro.locals.cfContext`

  Here's an example showing how to update your code:

  **Before:**

  ```astro
  ---
  const { env, cf, caches, ctx } = Astro.locals.runtime;
  const value = await env.MY_KV.get('key');
  const country = cf.country;
  await caches.default.put(request, response);
  ctx.waitUntil(promise);
  ---

  <h1>Country: {country}</h1>
  ```

  **After:**

  ```astro
  ---
  import { env } from 'cloudflare:workers';

  const value = await env.MY_KV.get('key');
  const country = Astro.request.cf.country;
  await caches.default.put(request, response);
  Astro.locals.cfContext.waitUntil(promise);
  ---

  <h1>Country: {country}</h1>
  ```

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Removes the `cloudflareModules` adapter option

  The `cloudflareModules` option has been removed because it is no longer necessary. Cloudflare natively supports importing `.sql`, `.wasm`, and other module types.

  #### What should I do?

  Remove the `cloudflareModules` option from your Cloudflare adapter configuration if you were using it:

  ```diff
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({
  -   cloudflareModules: true
    })
  });
  ```

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

- [[ref]]([ref]) [`8641805`]([ref]) Thanks a contributor! - Updates the Wrangler entrypoint

  Previously, the `main` field in `wrangler.jsonc` pointed to the built output, since Wrangler only ran in production after the build completed:

  ```jsonc
  {
    "main": "dist/_worker.js/index.js",
  }
  ```

  Now that Wrangler runs in both development (via workerd) and production, Astro provides a default entrypoint that works for both scenarios.

  ##### What should I do?

  Update your `wrangler.jsonc` to use the new entrypoint:

  ```jsonc
  {
    "main": "@astrojs/cloudflare/entrypoints/server",
  }
  ```

  This single entrypoint handles both `astro dev` and production deployments.

- [[ref]]([ref]) [`e118214`]([ref]) Thanks a contributor! - Drops official support for Cloudflare Pages in favor of Cloudflare Workers

  The Astro Cloudflare adapter now only supports deployment to Cloudflare Workers by default in order to comply with Cloudflare's recommendations for new projects. If you are currently deploying to Cloudflare Pages, consider [migrating to Workers by following the Cloudflare guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/) for an optimal experience and full feature support.

### Minor Changes

- [[ref]]([ref]) [`957b9fe`]([ref]) Thanks a contributor! - Adds support for configuring the image service as an object with separate `build` and `runtime` options

  It is now possible to set both a build-time and runtime service independently. Currently, `'compile'` is the only available build time option. The supported runtime options are `'passthrough'` (default) and `'cloudflare-binding'`:

  ```js title="astro.config.mjs" ins={6}
  import { defineConfig } from 'astro/config';
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({
      imageService: { build: 'compile', runtime: 'cloudflare-binding' },
    }),
  });
  ```

  See the [Cloudflare adapter `imageService` docs](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#imageservice) for more information about configuring your image service.

- [[ref]]([ref]) [`a164c77`]([ref]) Thanks a contributor! - Adds support for prerendering pages using the workerd runtime.

  The Cloudflare adapter now uses the new `setPrerenderer()` API to prerender pages via HTTP requests to a local preview server running workerd, instead of using Node.js. This ensures prerendered pages are built using the same runtime that serves them in production.

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Adds support for `astro preview` command

  Developers can now use `astro preview` to test their Cloudflare Workers application locally before deploying. The preview runs using Cloudflare's workerd runtime, giving you a staging environment that matches production exactly—including support for KV namespaces, environment variables, and other Cloudflare-specific features.

- [[ref]]([ref]) [`8641805`]([ref]) Thanks a contributor! - The Wrangler configuration file is now optional. If you don't have custom Cloudflare bindings (KV, D1, Durable Objects, etc.), Astro will automatically generate a default configuration for you.

  ##### What should I do?

  If your `wrangler.jsonc` only contains basic configuration like this:

  ```jsonc
  {
    "main": "@astrojs/cloudflare/entrypoints/server",
    "compatibility_date": "2026-01-28",
    "assets": {
      "directory": "./dist",
      "binding": "ASSETS",
    },
  }
  ```

  You can safely delete the file. Astro will handle this configuration automatically.

  You only need a wrangler config file if you're using:
  - KV namespaces
  - D1 databases
  - Durable Objects
  - R2 buckets
  - Environment variables
  - Custom compatibility flags
  - Other Cloudflare-specific features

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

- [[ref]]([ref]) [`8fb329b`]([ref]) Thanks a contributor! - Adds support for more `@cloudflare/vite-plugin` options

  The adapter now accepts the following [options from Cloudflare's Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/reference/api/):
  - `auxiliaryWorkers`
  - `configPath`
  - `inspectorPort`
  - `persistState`
  - `remoteBindings`
  - `experimental.headersAndRedirectsDevModeSupport`

  For example, you can now set `inspectorPort` to provide a custom port for debugging your Workers:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({
      inspectorPort: 3456,
    }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`7cac71b`]([ref]) Thanks a contributor! - Removes an exposed internal API of the preview server

- [[ref]]([ref]) [`f67b738`]([ref]) Thanks a contributor! - Updates `wrangler` dependency to be a `peerDependency` over a `dependency`

- [[ref]]([ref]) [`6cc96e7`]([ref]) Thanks a contributor! - Fixes static content deployment by moving it to another folder, so Wrangler can tell the static and worker content apart

- [[ref]]([ref]) [`e1aa3f3`]([ref]) Thanks a contributor! - Fixes server-side dependencies not being discovered ahead of time during development

  Previously, imports in `.astro` file frontmatter were not scanned by Vite's dependency optimizer, causing a "new dependencies optimized" message and page reload when the dependency was first encountered. Astro is now able to scan these dependencies ahead of time.

- [[ref]]([ref]) [`5d996cc`]([ref]) Thanks a contributor! - Fixes types of the `handle()` function exported from `/handler`, that could be incompatible with types generated by `wrangler types`

- [[ref]]([ref]) [`a9fd221`]([ref]) Thanks a contributor! - Fixes duplicate logging showing up in some cases when prerendering pages

- [[ref]]([ref]) [`4b9c8b8`]([ref]) Thanks a contributor! - Update the underneath `@cloudflare/workers-types` library to address a warning emitted by the package manager during the installation.

- [[ref]]([ref]) [`4463a55`]([ref]) Thanks a contributor! - Fixes auto-provisioning of default bindings (SESSION KV, IMAGES, and ASSETS). Default bindings are now correctly applied whether or not you have a `wrangler.json` file.
  Previously, these bindings were only added when no wrangler config file existed. Now they are added in both cases, unless you've already defined them yourself.

- [[ref]]([ref]) [`66449c9`]([ref]) Thanks a contributor! - Fixes deployment of static sites with the Cloudflare adapter

  Fixes an issue with detecting and building fully static sites that caused deployment errors when using `output: 'static'` with the Cloudflare adapter

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the use of the `Code` component would result in an unexpected error.

- [[ref]]([ref]) [`06261e0`]([ref]) Thanks a contributor! - Fixes a bug where the Astro, with the Cloudflare integration, couldn't correctly serve certain routes in the development server.

- [[ref]]([ref]) [`90c608c`]([ref]) Thanks a contributor! - Improves prebundling of internal Astro modules

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Fixes an issue where the computed `clientAddress` was incorrect in cases of a Request header with multiple values. The `clientAddress` is now also validated to contain only characters valid in IP addresses, rejecting injection payloads.

- [[ref]]([ref]) [`d5a888b`]([ref]) Thanks a contributor! - Removes the `cssesc` dependency

  This CommonJS dependency could sometimes cause errors because Astro is ESM-only. It is now replaced with a built-in ESM-friendly implementation.

- [[ref]]([ref]) [`ee2c260`]([ref]) Thanks a contributor! - Adds deprecation errors for `Astro.locals.runtime` properties to help migrate from Astro v5 to v6

  When accessing the removed `Astro.locals.runtime` properties on Cloudflare, developers now receive clear error messages explaining the migration path:
  - `Astro.locals.runtime.env` → Use `import { env } from "cloudflare:workers"`
  - `Astro.locals.runtime.cf` → Use `Astro.request.cf`
  - `Astro.locals.runtime.caches` → Use the global `caches` object
  - `Astro.locals.runtime.ctx` → Use `Astro.locals.cfContext`

- [[ref]]([ref]) [`9cce92e`]([ref]) Thanks a contributor! - Fixes a dev server issue where framework components from linked packages would fail to load with a 504 error.

  This could occur when using `client:only` or other client directives with components from monorepo packages (linked via `file:` or workspace protocol). The first request would trigger Vite's dependency optimizer mid-request, causing concurrent client module requests to fail.

- [[ref]]([ref]) [`a66783a`]([ref]) Thanks a contributor! - Fixes a case where the types of `handle()` could mismatch with the ones from the user's project. They now rely on globals, that can be obtained by running `wrangler types`

- [[ref]]([ref]) [`31074fc`]([ref]) Thanks a contributor! - Fixes an issue where using the Vue integration with the Cloudflare adapter resulted in some runtime errors.

- [[ref]]([ref]) [`a0234a3`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to use the latest valid `compatibility_date` in the wrangler config, if available

- [[ref]]([ref]) [`e2ad69e`]([ref]) Thanks a contributor! - Removes unnecessary warning about sharp from being printed at start of dev server and build

- [[ref]]([ref]) [`425ea16`]([ref]) Thanks a contributor! - Fixes an issue where `esbuild` would throw a "Top-level return cannot be used inside an ECMAScript module" error during dependency scanning in certain environments.

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- [[ref]]([ref]) [`b5aa52b`]([ref]) Thanks a contributor! - Fixed an issue where the feature `experimental.chromeDevtoolsWorkspace` wasn't supported by the new version of the adapter.

- [[ref]]([ref]) [`802426b`]([ref]) Thanks a contributor! - Restore and fix `<Code />` component functionality on Cloudflare Workers.

- [[ref]]([ref]) [`ee519e5`]([ref]) Thanks a contributor! - Fixes fully static sites to not output server-side worker code. When all routes are prerendered, the `_worker.js` directory is now removed from the build output.

- [[ref]]([ref]) [`5ecd04c`]([ref]) Thanks a contributor! - Adds an error when running on Stackblitz, since `workerd` doesn't support it

- [[ref]]([ref]) [`6f82aae`]([ref]) Thanks a contributor! - Fixes a regression where `build.serverEntry` stopped working as expected.

- [[ref]]([ref]) [`05771cf`]([ref]) Thanks a contributor! - Fixes a regression where using the adapter would throw an error when using an integration that uses JSX.

- [[ref]]([ref]) [`674b63f`]([ref]) Thanks a contributor! - Excludes `astro:*` and `virtual:astro:*` from client optimizeDeps in core. Needed for prefetch users since virtual modules are now in the dependency graph.

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Refactors to use `middlewareMode` adapter feature (set to `classic`)

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`cf6ea6b`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.14

### Patch Changes

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Fixes an issue where the computed `clientAddress` was incorrect in cases of a Request header with multiple values. The `clientAddress` is now also validated to contain only characters valid in IP addresses, rejecting injection payloads.

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.13

### Patch Changes

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.12

### Patch Changes

- [[ref]]([ref]) [`a9fd221`]([ref]) Thanks a contributor! - Fixes duplicate logging showing up in some cases when prerendering pages

- [[ref]]([ref]) [`66449c9`]([ref]) Thanks a contributor! - Fixes deployment of static sites with the Cloudflare adapter

  Fixes an issue with detecting and building fully static sites that caused deployment errors when using `output: 'static'` with the Cloudflare adapter

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.11

### Patch Changes

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Refactors to use `middlewareMode` adapter feature (set to `classic`)

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.10

### Patch Changes

- [[ref]]([ref]) [`d5a888b`]([ref]) Thanks a contributor! - Removes the `cssesc` dependency

  This CommonJS dependency could sometimes cause errors because Astro is ESM-only. It is now replaced with a built-in ESM-friendly implementation.

- [[ref]]([ref]) [`802426b`]([ref]) Thanks a contributor! - Restore and fix `<Code />` component functionality on Cloudflare Workers.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.9

### Major Changes

- [[ref]]([ref]) [`957b9fe`]([ref]) Thanks a contributor! - Changes the default image service from `compile` to `cloudflare-binding`. Image services options that resulted in broken images in development due to Node JS incompatiblities have now been updated to use the noop passthrough image service in dev mode. - ([Cloudflare v13 and Astro6 upgrade guidance](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#changed-imageservice-default))

### Minor Changes

- [[ref]]([ref]) [`957b9fe`]([ref]) Thanks a contributor! - Adds support for configuring the image service as an object with separate `build` and `runtime` options

  It is now possible to set both a build-time and runtime service independently. Currently, `'compile'` is the only available build time option. The supported runtime options are `'passthrough'` (default) and `'cloudflare-binding'`:

  ```js title="astro.config.mjs" ins={6}
  import { defineConfig } from 'astro/config';
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({
      imageService: { build: 'compile', runtime: 'cloudflare-binding' },
    }),
  });
  ```

  See the [Cloudflare adapter `imageService` docs](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#imageservice) for more information about configuring your image service.

- [[ref]]([ref]) [`8fb329b`]([ref]) Thanks a contributor! - Adds support for more `@cloudflare/vite-plugin` options

  The adapter now accepts the following [options from Cloudflare's Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/reference/api/):
  - `auxiliaryWorkers`
  - `configPath`
  - `inspectorPort`
  - `persistState`
  - `remoteBindings`
  - `experimental.headersAndRedirectsDevModeSupport`

  For example, you can now set `inspectorPort` to provide a custom port for debugging your Workers:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({
      inspectorPort: 3456,
    }),
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the use of the `Code` component would result in an unexpected error.

- [[ref]]([ref]) [`425ea16`]([ref]) Thanks a contributor! - Fixes an issue where `esbuild` would throw a "Top-level return cannot be used inside an ECMAScript module" error during dependency scanning in certain environments.

- [[ref]]([ref]) [`5ecd04c`]([ref]) Thanks a contributor! - Adds an error when running on Stackblitz, since `workerd` doesn't support it

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.8

### Major Changes

- [[ref]]([ref]) [`e118214`]([ref]) Thanks a contributor! - Drops official support for Cloudflare Pages in favor of Cloudflare Workers

  The Astro Cloudflare adapter now only supports deployment to Cloudflare Workers by default in order to comply with Cloudflare's recommendations for new projects. If you are currently deploying to Cloudflare Pages, consider [migrating to Workers by following the Cloudflare guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/) for an optimal experience and full feature support.

### Patch Changes

- [[ref]]([ref]) [`ee519e5`]([ref]) Thanks a contributor! - Fixes fully static sites to not output server-side worker code. When all routes are prerendered, the `_worker.js` directory is now removed from the build output.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.7

### Patch Changes

- [[ref]]([ref]) [`e1aa3f3`]([ref]) Thanks a contributor! - Fixes server-side dependencies not being discovered ahead of time during development

  Previously, imports in `.astro` file frontmatter were not scanned by Vite's dependency optimizer, causing a "new dependencies optimized" message and page reload when the dependency was first encountered. Astro is now able to scan these dependencies ahead of time.

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.6

### Major Changes

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Removes the `cloudflareModules` adapter option

  The `cloudflareModules` option has been removed because it is no longer necessary. Cloudflare natively supports importing `.sql`, `.wasm`, and other module types.

  #### What should I do?

  Remove the `cloudflareModules` option from your Cloudflare adapter configuration if you were using it:

  ```diff
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({
  -   cloudflareModules: true
    })
  });
  ```

### Minor Changes

- [[ref]]([ref]) [`a164c77`]([ref]) Thanks a contributor! - Adds support for prerendering pages using the workerd runtime.

  The Cloudflare adapter now uses the new `setPrerenderer()` API to prerender pages via HTTP requests to a local preview server running workerd, instead of using Node.js. This ensures prerendered pages are built using the same runtime that serves them in production.

### Patch Changes

- [[ref]]([ref]) [`e2ad69e`]([ref]) Thanks a contributor! - Removes unnecessary warning about sharp from being printed at start of dev server and build

- Updated dependencies [[`a164c77`]([ref]), [`a18d727`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.1
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.5

### Major Changes

- [[ref]]([ref]) [`41eb284`]([ref]) Thanks a contributor! - Removes the `workerEntryPoint` option, which wasn't used anymore. Set the `main` field of your wrangler config instead

  See [how to migrate](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#changed-custom-entrypoint-api)

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`5d996cc`]([ref]) Thanks a contributor! - Fixes types of the `handle()` function exported from `/handler`, that could be incompatible with types generated by `wrangler types`

- [[ref]]([ref]) [`a0234a3`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to use the latest valid `compatibility_date` in the wrangler config, if available

- Updated dependencies [[`240c317`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.0
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`9cce92e`]([ref]) Thanks a contributor! - Fixes a dev server issue where framework components from linked packages would fail to load with a 504 error.

  This could occur when using `client:only` or other client directives with components from monorepo packages (linked via `file:` or workspace protocol). The first request would trigger Vite's dependency optimizer mid-request, causing concurrent client module requests to fail.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`4b9c8b8`]([ref]) Thanks a contributor! - Update the underneath `@cloudflare/workers-types` library to address a warning emitted by the package manager during the installation.

- [[ref]]([ref]) [`a66783a`]([ref]) Thanks a contributor! - Fixes a case where the types of `handle()` could mismatch with the ones from the user's project. They now rely on globals, that can be obtained by running `wrangler types`

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`6f82aae`]([ref]) Thanks a contributor! - Fixes a regression where `build.serverEntry` stopped working as expected.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-beta.0

### Patch Changes

- [[ref]]([ref]) [`f67b738`]([ref]) Thanks a contributor! - Updates `wrangler` dependency to be a `peerDependency` over a `dependency`

- [[ref]]([ref]) [`06261e0`]([ref]) Thanks a contributor! - Fixes a bug where the Astro, with the Cloudflare integration, couldn't correctly serve certain routes in the development server.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-alpha.4

### Patch Changes

- [[ref]]([ref]) [`4463a55`]([ref]) Thanks a contributor! - Fixes auto-provisioning of default bindings (SESSION KV, IMAGES, and ASSETS). Default bindings are now correctly applied whether or not you have a `wrangler.json` file.
  Previously, these bindings were only added when no wrangler config file existed. Now they are added in both cases, unless you've already defined them yourself.

- [[ref]]([ref]) [`ee2c260`]([ref]) Thanks a contributor! - Adds deprecation errors for `Astro.locals.runtime` properties to help migrate from Astro v5 to v6

  When accessing the removed `Astro.locals.runtime` properties on Cloudflare, developers now receive clear error messages explaining the migration path:
  - `Astro.locals.runtime.env` → Use `import { env } from "cloudflare:workers"`
  - `Astro.locals.runtime.cf` → Use `Astro.request.cf`
  - `Astro.locals.runtime.caches` → Use the global `caches` object
  - `Astro.locals.runtime.ctx` → Use `Astro.locals.cfContext`

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-alpha.3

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

- [[ref]]([ref]) [`7cac71b`]([ref]) Thanks a contributor! - Removes an exposed internal API of the preview server

- [[ref]]([ref]) [`6cc96e7`]([ref]) Thanks a contributor! - Fixes static content deployment by moving it to another folder, so Wrangler can tell the static and worker content apart

- [[ref]]([ref]) [`31074fc`]([ref]) Thanks a contributor! - Fixes an issue where using the Vue integration with the Cloudflare adapter resulted in some runtime errors.

- [[ref]]([ref]) [`674b63f`]([ref]) Thanks a contributor! - Excludes `astro:*` and `virtual:astro:*` from client optimizeDeps in core. Needed for prefetch users since virtual modules are now in the dependency graph.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-alpha.2

### Major Changes

- [[ref]]([ref]) [`8641805`]([ref]) Thanks a contributor! - Updates the Wrangler entrypoint

  Previously, the `main` field in `wrangler.jsonc` pointed to the built output, since Wrangler only ran in production after the build completed:

  ```jsonc
  {
    "main": "dist/_worker.js/index.js",
  }
  ```

  Now that Wrangler runs in both development (via workerd) and production, Astro provides a default entrypoint that works for both scenarios.

  ##### What should I do?

  Update your `wrangler.jsonc` to use the new entrypoint:

  ```jsonc
  {
    "main": "@astrojs/cloudflare/entrypoints/server",
  }
  ```

  This single entrypoint handles both `astro dev` and production deployments.

### Minor Changes

- [[ref]]([ref]) [`8641805`]([ref]) Thanks a contributor! - The Wrangler configuration file is now optional. If you don't have custom Cloudflare bindings (KV, D1, Durable Objects, etc.), Astro will automatically generate a default configuration for you.

  ##### What should I do?

  If your `wrangler.jsonc` only contains basic configuration like this:

  ```jsonc
  {
    "main": "@astrojs/cloudflare/entrypoints/server",
    "compatibility_date": "2025-05-21",
    "assets": {
      "directory": "./dist",
      "binding": "ASSETS",
    },
  }
  ```

  You can safely delete the file. Astro will handle this configuration automatically.

  You only need a wrangler config file if you're using:
  - KV namespaces
  - D1 databases
  - Durable Objects
  - R2 buckets
  - Environment variables
  - Custom compatibility flags
  - Other Cloudflare-specific features

### Patch Changes

- [[ref]]([ref]) [`90c608c`]([ref]) Thanks a contributor! - Improves prebundling of internal Astro modules

- [[ref]]([ref]) [`b5aa52b`]([ref]) Thanks a contributor! - Fixed an issue where the feature `experimental.chromeDevtoolsWorkspace` wasn't supported by the new version of the adapter.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-alpha.1

### Major Changes

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Changes the API for creating a custom `entrypoint`, replacing the `createExports()` function with a direct export pattern.

  #### What should I do?

  If you're using a custom `entryPoint` in your Cloudflare adapter config, update your existing worker file that uses `createExports()` to reflect the new, simplified pattern:

  **my-entry.ts**

  ```ts
  import type { SSRManifest } from 'astro';
  import { App } from 'astro/app';
  import { handle } from '@astrojs/cloudflare/handler';
  import { DurableObject } from 'cloudflare:workers';

  class MyDurableObject extends DurableObject<Env> {
    constructor(ctx: DurableObjectState, env: Env) {
      super(ctx, env);
    }
  }

  export function createExports(manifest: SSRManifest) {
    const app = new App(manifest);
    return {
      default: {
        async fetch(request, env, ctx) {
          await env.MY_QUEUE.send('log');
          return handle(manifest, app, request, env, ctx);
        },
        async queue(batch, _env) {
          let messages = JSON.stringify(batch.messages);
          console.log(`consumed from our queue: ${messages}`);
        },
      } satisfies ExportedHandler<Env>,
      MyDurableObject: MyDurableObject,
    };
  }
  ```

  To create the same custom `entrypoint` using the updated API, export the following function instead:

  **my-entry.ts**

  ```ts
  import { handle } from '@astrojs/cloudflare/utils/handler';

  export default {
    async fetch(request, env, ctx) {
      await env.MY_QUEUE.send("log");
      return handle(manifest, app, request, env, ctx);
    },
    async queue(batch, _env) {
      let messages = JSON.stringify(batch.messages);
      console.log(`consumed from our queue: ${messages}`);
    }
  } satisfies ExportedHandler<Env>,
  ```

  The manifest is now created internally by the adapter.

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Development server now runs in workerd

  `astro dev` now runs your Cloudflare application using Cloudflare's workerd runtime instead of Node.js. This means your development environment is now a near-exact replica of your production environment—the same JavaScript engine, the same APIs, the same behavior. You'll catch issues during development that would have only appeared in production, and features like Durable Objects, Workers Analytics Engine, and R2 bindings work exactly as they do on Cloudflare's platform.

  To accommodate this major change to your development environment, this update includes breaking changes to `Astro.locals.runtime`, removing some of its properties.

  #### What should I do?

  Update occurrences of `Astro.locals.runtime` as shown below:
  - `Astro.locals.runtime` no longer contains the `env` object. Instead, import it directly:
    ```js
    import { env } from 'cloudflare:workers';
    ```
  - `Astro.locals.runtime` no longer contains the `cf` object. Instead, access it directly from the request:
    ```js
    Astro.request.cf;
    ```
  - `Astro.locals.runtime` no longer contains the `caches` object. Instead, use the global `caches` object directly:
    ```js
    caches.default.put(request, response);
    ```
  - `Astro.locals.runtime` object is replaced with `Astro.locals.cfContext` which contains the Cloudflare `ExecutionContext`:
    ```js
    const cfContext = Astro.locals.cfContext;
    ```

### Minor Changes

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Adds support for `astro preview` command

  Developers can now use `astro preview` to test their Cloudflare Workers application locally before deploying. The preview runs using Cloudflare's workerd runtime, giving you a staging environment that matches production exactly—including support for KV namespaces, environment variables, and other Cloudflare-specific features.

### Patch Changes

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 13.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0

## 12.6.12

### Patch Changes

- [[ref]]([ref]) [`9720b70`]([ref]) Thanks a contributor! - Updates assets handling to use `@astrojs/internal-helpers`

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.6.11

### Patch Changes

- Updated dependencies [[`9e9c528`]([ref]), [`0f75f6b`]([ref])]:
  - @astrojs/internal-helpers@0.7.5
  - @astrojs/underscore-redirects@1.0.0

## 12.6.10

### Patch Changes

- [`b8ca69b`]([ref]) Thanks a contributor! - Refactor remote path detection

- Updated dependencies [[`b8ca69b`]([ref])]:
  - @astrojs/internal-helpers@0.7.4
  - @astrojs/underscore-redirects@1.0.0

## 12.6.9

### Patch Changes

- Updated dependencies [[`1e2499e`]([ref])]:
  - @astrojs/internal-helpers@0.7.3
  - @astrojs/underscore-redirects@1.0.0

## 12.6.8

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.6.7

### Patch Changes

- [[ref]]([ref]) [`dfd88de`]([ref]) Thanks a contributor! - Fixes a regression that broke sites that used the compile image service without nodejs_compat set

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.6.6

### Patch Changes

- [`9ecf359`]([ref]) Thanks a contributor! - Improves the image proxy endpoint when using the default compile option to adhere to user configuration regarding the allowed remote domains

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.6.5

### Patch Changes

- [[ref]]([ref]) [`02366e9`]([ref]) Thanks a contributor! - Removes warning when using the adapter with a static build.

  The Cloudflare adapter now has several uses outside of on-demand rendered pages, so this warning is misleading. Similar warnings have already been removed from other adapters.

- [[ref]]([ref]) [`15b55f3`]([ref]) Thanks a contributor! - Fixes an issue that could cause duplicate exports when configuring `workerEntrypoint.namedExports`

- [[ref]]([ref]) [`77b18fb`]([ref]) Thanks a contributor! - Increases the minimum supported version of Astro to 5.7.0

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.6.4

### Patch Changes

- Updated dependencies [[`4d16de7`]([ref])]:
  - @astrojs/internal-helpers@0.7.2
  - @astrojs/underscore-redirects@1.0.0

## 12.6.3

### Patch Changes

- [[ref]]([ref]) [`7abde79`]([ref]) Thanks a contributor! - Refactors the internal solution which powers Astro Sessions when running local development with ˋastro devˋ.

  The adapter now utilizes Cloudflare's local support for Cloudflare KV. This internal change is a drop-in replacement and does not require any change to your project code.

  However, you now have the ability to connect to the remote Cloudflare KV Namespace if desired and use production data during local development.

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.6.2

### Patch Changes

- [[ref]]([ref]) [`b36e72f`]([ref]) Thanks a contributor! - Removes special handling of the `ASTRO_STUDIO_APP_TOKEN` environment variable

- Updated dependencies [[`0567fb7`]([ref])]:
  - @astrojs/internal-helpers@0.7.1
  - @astrojs/underscore-redirects@1.0.0

## 12.6.1

### Patch Changes

- Updated dependencies [[`f4e8889`]([ref])]:
  - @astrojs/internal-helpers@0.7.0
  - @astrojs/underscore-redirects@1.0.0

## 12.6.0

### Minor Changes

- [[ref]]([ref]) [`7cef86f`]([ref]) Thanks a contributor! - Adds new configuration options to allow you to set a custom `workerEntryPoint` for Cloudflare Workers. This is useful if you want to use features that require handlers (e.g. Durable Objects, Cloudflare Queues, Scheduled Invocations) not supported by the basic generic entry file.

  This feature is not supported when running the Astro dev server. However, you can run `astro build` followed by either `wrangler deploy` (to deploy it) or `wrangler dev` to preview it.

  The following example configures a custom entry file that registers a Durable Object and a queue handler:

  ```ts
  // astro.config.ts
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    adapter: cloudflare({
      workerEntryPoint: {
        path: 'src/worker.ts',
        namedExports: ['MyDurableObject'],
      },
    }),
  });
  ```

  ```ts
  // src/worker.ts
  import type { SSRManifest } from 'astro';

  import { App } from 'astro/app';
  import { handle } from '@astrojs/cloudflare/handler';
  import { DurableObject } from 'cloudflare:workers';

  class MyDurableObject extends DurableObject<Env> {
    constructor(ctx: DurableObjectState, env: Env) {
      super(ctx, env);
    }
  }

  export function createExports(manifest: SSRManifest) {
    const app = new App(manifest);
    return {
      default: {
        async fetch(request, env, ctx) {
          await env.MY_QUEUE.send('log');
          return handle(manifest, app, request, env, ctx);
        },
        async queue(batch, _env) {
          let messages = JSON.stringify(batch.messages);
          console.log(`consumed from our queue: ${messages}`);
        },
      } satisfies ExportedHandler<Env>,
      MyDurableObject,
    };
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`c667c55`]([ref]) Thanks a contributor! - Fixes a case where the platform proxy would not be disposed when the dev process ended

- Updated dependencies []:
  - @astrojs/underscore-redirects@1.0.0

## 12.5.5

### Patch Changes

- [[ref]]([ref]) [`acb9b30`]([ref]) Thanks a contributor! - Fixes an issue where setting values for `Astro.response` resulted in a Cloudflare runtime exception.

- Updated dependencies [[`de82ef2`]([ref]), [`de82ef2`]([ref]), [`de82ef2`]([ref])]:
  - @astrojs/underscore-redirects@1.0.0

## 12.5.4

### Patch Changes

- [[ref]]([ref]) [`b7258f1`]([ref]) Thanks a contributor! - Clarifies and reduces a few logs when starting the dev server with `@astrojs/cloudflare`.

  Warnings about sharp support will now be suppressed when you have explicitly set an `imageService` option.

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.1

## 12.5.3

### Patch Changes

- [[ref]]([ref]) [`7910fea`]([ref]) Thanks a contributor! - Unify imported images detection across adapters

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.1

## 12.5.2

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.1

## 12.5.1

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

- Updated dependencies [[`5dd2d3f`]([ref])]:
  - @astrojs/underscore-redirects@0.6.1

## 12.5.0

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

## 12.4.1

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 12.4.0

### Minor Changes

- [[ref]]([ref]) [`a9aafec`]([ref]) Thanks a contributor! - Automatically configures Cloudflare KV storage when experimental sessions are enabled

  If the `experimental.session` flag is enabled when using the Cloudflare adapter, Astro will automatically configure the session storage using the Cloudflare KV driver. You can still manually configure the session storage if you need to use a different driver or want to customize the session storage configuration. If you want to use sessions, you will need to create the KV namespace and declare it in your wrangler config. You can do this using the Wrangler CLI:

  ```sh
  npx wrangler kv namespace create SESSION
  ```

  This will log the id of the created namespace. You can then add it to your `wrangler.json`/`wrangler.toml` file like this:

  ```jsonc
  // wrangler.json
  {
    "kv_namespaces": [
      {
        "binding": "SESSION",
        "id": "<your kv namespace id here>",
      },
    ],
  }
  ```

  By default it uses the binding name `SESSION`, but if you want to use a different binding name you can do so by passing the `sessionKVBindingName` option to the adapter. For example:

  ```js
  import { defineConfig } from 'astro/config';
  import cloudflare from '@astrojs/cloudflare';
  export default defineConfig({
    output: 'server',
    site: `http://example.com`,
    adapter: cloudflare({
      platformProxy: {
        enabled: true,
      },
      sessionKVBindingName: 'MY_SESSION',
    }),
    experimental: {
      session: true,
    },
  });
  ```

  See [the Cloudflare KV docs](https://developers.cloudflare.com/kv/concepts/kv-namespaces/) for more details on setting up KV namespaces.

  See [the experimental session docs](https://docs.astro.build/en/reference/experimental-flags/sessions/) for more information on configuring session storage.

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 12.3.1

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 12.3.0

### Minor Changes

- [[ref]]([ref]) [`9721f4a`]([ref]) Thanks a contributor! - Adds global `astro:env` support

  Cloudflare workers [now support importing `env` in the global scope](https://developers.cloudflare.com/changelog/2025-03-17-importable-env/). Until now, calling `astro:env` APIs had to be done within request scope or the values were `undefined`.

  With this release, they can be called anywhere server-side, like any other official adapter.

### Patch Changes

- [[ref]]([ref]) [`d5ad591`]([ref]) Thanks a contributor! - Fixes a bug that caused builds to fail when a base directory is configured

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 12.2.4

### Patch Changes

- Updated dependencies [[`042d1de`]([ref])]:
  - @astrojs/internal-helpers@0.6.1
  - @astrojs/underscore-redirects@0.6.0

## 12.2.3

### Patch Changes

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

- Updated dependencies [[`1e11f5e`]([ref])]:
  - @astrojs/internal-helpers@0.6.0
  - @astrojs/underscore-redirects@0.6.0

## 12.2.2

### Patch Changes

- [[ref]]([ref]) [`6efd57d`]([ref]) Thanks a contributor! - Fixes a small issue where the package was pulling an outdated version of its internal dependencies.

- [[ref]]([ref]) [`065157c`]([ref]) Thanks a contributor! - Includes onerror passthrough param for Cloudflare Image Service

- [[ref]]([ref]) [`2e1321e`]([ref]) Thanks a contributor! - Uses `tinyglobby` for globbing files

- Updated dependencies []:
  - @astrojs/underscore-redirects@0.6.0

## 12.2.1

### Patch Changes

- [[ref]]([ref]) [`ce66003`]([ref]) Thanks a contributor! - Removes internal `vue` handling

## 12.2.0

### Minor Changes

- [[ref]]([ref]) [`4b5cd22`]([ref]) Thanks a contributor! - Stabilizes `astro:env` secrets support

### Patch Changes

- [[ref]]([ref]) [`83cedad`]([ref]) Thanks a contributor! - Improves Astro 5 support

- [[ref]]([ref]) [`012b31d`]([ref]) Thanks a contributor! - Refactor of the redirects logic

## 12.1.0

### Minor Changes

- [[ref]]([ref]) [`1d4e6fc`]([ref]) Thanks a contributor! - Adds `wrangler.jsonc` to the default watched config files. If a config file is specified in `platformProxy.configPath`, that file location is watched instead of the defaults.

### Patch Changes

- [[ref]]([ref]) [`a8a8ab1`]([ref]) Thanks a contributor! - Removes resolving with "node" condition to fix Vue imports

## 12.0.1

### Patch Changes

- [[ref]]([ref]) [`70e0054`]([ref]) Thanks a contributor! - Fixes setting custom `workerd` and `worker` conditions for the ssr environment only

## 12.0.0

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

### Patch Changes

- [[ref]]([ref]) [`9cedc9b`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Inherits `platformProxy` option types from `wrangler`

## 12.0.0-beta.1

### Major Changes

- [`f248546`]([ref]) Thanks a contributor! - Updates esbuild dependency to v0.24.0

## 12.0.0-beta.0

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

## 11.2.0

### Minor Changes

- [[ref]]([ref]) [`169ac24`]([ref]) Thanks a contributor! - Changes the logic which generates the `_routes.json` file to improve generation for projects with many static pages, while still making sure all routes work as expected.

### Patch Changes

- [[ref]]([ref]) [`d63bed8`]([ref]) Thanks a contributor! - Fixes an issue where `cloudflare:` scoped imports made the build fail. We externalize all imports with the `cloudflare:` scope by default now.

## 11.1.0

### Minor Changes

- [[ref]]([ref]) [`44dfa99`]([ref]) Thanks a contributor! - Added functionality to compare include and exclude rules to reduce the amount of cloudflare rules

## 11.0.5

### Patch Changes

- [[ref]]([ref]) [`04e5c38`]([ref]) Thanks a contributor! - Fixes a bug which was caused on windows when splitting static file paths

## 11.0.4

### Patch Changes

- [[ref]]([ref]) [`8d7766e`]([ref]) Thanks a contributor! - Updates a dependency to align the peer dependency version for Astro

## 11.0.3

### Patch Changes

- [[ref]]([ref]) [`a430ab1`]([ref]) Thanks a contributor! - Fixes an issue if environment variables where used inside the middleware and a prerendering occurred.

- [[ref]]([ref]) [`237f332`]([ref]) Thanks a contributor! - Fixes an issue displaying images which are optimized during `astro build`

## 11.0.2

### Patch Changes

- [[ref]]([ref]) [`45d0abb`]([ref]) Thanks a contributor! - Fixes an issue if environment variables where used inside the middleware and a prerendering occurred.

## 11.0.1

### Patch Changes

- [[ref]]([ref]) [`dc0039f`]([ref]) Thanks a contributor! - Fixes an issue where projects break when no `wrangler.toml` file was present

## 11.0.0

### Major Changes

- [[ref]]([ref]) [`1c4145e`]([ref]) Thanks a contributor! - Cloudflare v11

  ## Upgrades

  ### Supported Astro versions

  This release drops support for Astro versions `<= 4.10.2`. The new supported and required Astro versions are `>= 4.10.3`. This allowed us to remove additional workarounds related to projects with many prerendered pages. This should fix all bundling issues that are not caused by an upstream package.

  #### What should I do?

  If you still observe an issue, please check current open issues or create a new one in the repository.

  To upgrade an existing project, use the automated `@astrojs/upgrade` CLI tool. Alternatively, upgrade manually by running the upgrade command from your package manager:

  ```
  # Recommended:
  npx @astrojs/upgrade

  # Manual:
  npm install astro@latest
  pnpm upgrade astro --latest
  yarn upgrade astro --latest
  ```

  ## Changes

  ### `astro:env`

  This release adds experimental support for `astro:env`, which helps to streamline the usage of environment variables for Astro projects. You can read more about it in [Astro Docs](https://docs.astro.build/en/reference/configuration-reference/#experimentalenv). **IMPORTANT:** Cloudflare Bindings are not supported by `astro:env`, and still should be accessed by using `Astro.locals.runtime.env` or `context.locals.runtime.env`. `astro:env` supports environment variables only.

  #### What should I do?

  If you observe any issues, please check current open issues or create a new one in the repository.

  To add environment variables to your project, you still need to make sure they are available in three places. You're setup might require different steps to achieve this, so we can't give you a complete step-by-step guide, on how to achieve the requirements, but here are some guidance to get you started:
  - `process.env` during build in your node process (`astro build`)
  - `wrangler.toml` for local development (`astro dev`)
  - `Cloudflare Pages Dashboard` for production deployments

  Add "public" environment variables to your `wrangler.toml`. _(If you add `pages_build_output_dir = "./dist"` to your `wrangler.toml`, these will be synced to your Cloudflare Pages Dashboard, and you don't have to add them there manually)_:

  ```diff
  # wrangler.toml
  name = "test"

  +[vars]
  +API_URL = "https://google.de"
  +PORT = 4322

  # ...
  ```

  If you also need "secret" environment variables _(e.g. API Keys, etc.)_, you add them to your `.dev.vars` file. _(These won't be synced automatically, and you need to add them manually as encrypted variables to the Cloudflare Pages Dashboard or use `wrangler` CLI to push them)_:

  ```diff
  # .dev.vars
  + API_SECRET=123456789
  ```

  With your environment variables added to those two files and synced to the Cloudflare Pages Dashboard, you should be able to use them with `astro:env` when running `astro dev` & `astro build`, **but** you need to use Cloudflare's Build Pipeline and Cloudflare's GitHub App connection.

  However if you build your project locally or inside a custom GitHub Action and deploy with direct upload to Cloudflare, you need to ensure that the environment variables are also available for your build process. The simplest but not safest is to use your shell, e.g. `API_URL=https://google.de PORT=4322 API_SECRET=123456789 astro build`. For more complex setups, you should find out the way for your specific setup to provide environment variables to the build process.

  Additionally, you need to define your schema inside your `astro.config.mjs` file:

  ```diff
  import { defineConfig, envField } from "astro/config"

  export default defineConfig({
  +  experimental: {
  +    env: {
  +      schema: {
  +        API_URL: envField.string({ context: "client", access: "public", optional: true }),
  +        PORT: envField.number({ context: "server", access: "public", default: 4321 }),
  +        API_SECRET: envField.string({ context: "server", access: "secret" }),
  +      }
  +    }
  +  }
  })
  ```

  Finally, you should be able to access your environment variables in your Astro project, according to the [Astro Docs](https://docs.astro.build/en/reference/configuration-reference/#experimentalenv), e.g. `import { API_URL } from "astro:env/client"` or `import { PORT, API_SECRET } from "astro:env/server"`.

  **NOTE:** If you want to use environment variables in other files that are not `.astro` or `middleware` files, you still need to make sure you don't access the variable in a global scope. We recommend wrapping your logic with a function, which you then call from your `.astro` or `middleware` files inside the request scope.

  ```ts
  // foo.ts
  import { MY_SECRET } from 'astro:env/server';

  // DOESN'T WORK
  const client = myLib(MY_SECRET);

  // WORKS
  export const bar = () => {
    const client = myLib(MY_SECRET);
    return client;
  };
  ```

  ### watch config files

  This release starts monitoring your `wrangler.toml` and `.dev.vars` files for changes and restarting the dev server if you update them.

  #### What should I do?

  If you observe any issues, please check current open issues or create a new one in the repository.

  ### BREAKING: `imageService`

  This release changes the default behavior of `imageService`. In the past, the default behavior was falling back to a `noop` service, which disabled image optimization for your project, because Cloudflare doesn's support it. The new default is `compile`, which enables image optimization for prerendered pages during build, but disallows the usage of any `astro:assets` feature inside of on-demand pages.

  #### What should I do?

  If you experience issues with the new setting, you can revert back to the old setting by setting `imageService` to `passthrough`. Furthermore if you observe any issues, please check current open issues or create a new one in the repository.

  ```diff
  // astro.config.mjs

  // ...
  adapter: cloudflare({
  -  imageService: 'compile',
  }),
  // ...
  ```

  ### BREAKING: `platformProxy`

  This release enables `platformProxy` by default. While most projects shouldn't be affected, this is a breaking change on paper.

  #### What should I do?

  If you experience issues with the new default, you can deactivate it by setting `platformProxy.enabled` to `false`. Furthermore if you observe any issues, please check current open issues or create a new one in the repository.

  ```diff
  // astro.config.mjs

  // ...
  adapter: cloudflare({
  -  platformProxy: {
  -    enabled: true,
  -  },
  }),
  // ...
  ```

  ### BREAKING: `passThroughOnException`

  This release throws an error if you use Cloudflare's `passThroughOnException` function because, as stated in [Cloudflare docs](https://developers.cloudflare.com/pages/platform/known-issues/#pages-functions), the function doesn't work with Cloudflare Pages.

  #### What should I do?

  If you observe any issues, please check current open issues or create a new one in the repository.

  ## Deprecations

  ### `wasmModuleImports`

  This release removes the previous deprecated `wasmModuleImports` adapter option and replaces it with the `cloudflareModules` option, which offers flexibility and support for more file types.

  #### What should I do?

  If you observe any issues, please check current open issues or create a new one in the repository.

  ```diff
  // astro.config.mjs

  // ...
  adapter: cloudflare({
  -  wasmModuleImports: true,
  }),
  // ...
  ```

## 10.4.2

### Patch Changes

- [[ref]]([ref]) [`8972d60`]([ref]) Thanks a contributor! - Removes experimental support for `astro:env`

## 10.4.1

### Patch Changes

- [[ref]]([ref]) [`65337f3`]([ref]) Thanks a contributor! - Fixes backwards compatibility with Astro <= 4.9

## 10.4.0

### Minor Changes

- [[ref]]([ref]) [`033847d`]([ref]) Thanks a contributor! - Adds support for experimental `astro:env` released in Astro 4.10

## 10.3.0

### Minor Changes

- [[ref]]([ref]) [`b826675`]([ref]) Thanks a contributor! - Adds support for `.bin` and `.txt` files

## 10.2.6

### Patch Changes

- [[ref]]([ref]) [`de6f3eb`]([ref]) Thanks a contributor! - Fixes chunk issues when bundling node_modules dependencies

## 10.2.5

### Patch Changes

- [[ref]]([ref]) [`72fc8ac`]([ref]) Thanks a contributor! - Fixes build errors when wasm modules are imported from a file that is shared in both prerendered static pages and server side rendered pages

## 10.2.4

### Patch Changes

- [[ref]]([ref]) [`e08cd4c`]([ref]) Thanks a contributor! - Fixes an issue where redirect rules where not excluded from routing due to ordering issues

## 10.2.3

### Patch Changes

- [[ref]]([ref]) [`71ba51d`]([ref]) Thanks a contributor! - Fixes an issue where the bundle was not cleaned up correctly

## 10.2.2

### Patch Changes

- [[ref]]([ref]) [`82d81d9`]([ref]) Thanks a contributor! - Removes a debug log

## 10.2.1

### Patch Changes

- [[ref]]([ref]) [`1927f94`]([ref]) Thanks a contributor! - Fixes `astro build` which throws an error if it can't clean up dynamic imports for prerendered pages.

## 10.2.0

### Minor Changes

- [[ref]]([ref]) [`8f312da`]([ref]) Thanks a contributor! - Fixes an issue, where unused code was not removed from the output, which led to issues with large projects with a lot of prerendered pages.

## 10.1.0

### Minor Changes

- [[ref]]([ref]) [`1f4e40b`]([ref]) Thanks a contributor! - Adds a new option for the Image service to the Cloudflare adapter. `imageService: 'custom'` does use the user defined settings, without applying any modification to it. **You need to make sure that the configured settings are compatible with Cloudflare's `workerd` runtime yourself.**

## 10.0.3

### Patch Changes

- [[ref]]([ref]) [`9e7d0ea`]([ref]) Thanks a contributor! - Fixes `locals.runtime` API to match between `astro dev` and `astro build`

## 10.0.2

### Patch Changes

- [[ref]]([ref]) [`0349bd4`]([ref]) Thanks a contributor! - fixes an issue where the automatic `_routes.json` generation was not working as expected for some projects, which had a dynamic route as the first segment

- [[ref]]([ref]) [`0349bd4`]([ref]) Thanks a contributor! - fixes an issue where the automatic `_routes.json` generation was not limited correctly, which had manual extend patterns

## 10.0.1

### Patch Changes

- [[ref]]([ref]) [`c22bb21`]([ref]) Thanks a contributor! - fixes an issue where projects using `@astrojs/solid-js` were unusable, due to wrong vite config

- [[ref]]([ref]) [`317bd95`]([ref]) Thanks a contributor! - fixes an issue where projects using `@astrojs/vue` were unusable, due to marking dependencies as external

## 10.0.0

### Major Changes

- [[ref]]([ref]) [`adb8bf2a4caeead9a1a255740c7abe8666a6f852`]([ref]) Thanks a contributor! - Updates and prepares the adapter to be more flexible, stable and composable for the future. Includes several breaking changes.

  ## Upgrade Guide

  We are committed to provide a smooth upgrade path for our users. This guide will describe what has changed from v9.x to v10 to help you to migrate your existing projects to the latest version of the adapter. For complete documentation of all v10 configuration settings and usage, please see [the current, updated Cloudflare adapter documentation](https://docs.astro.build/en/guides/integrations-guide/cloudflare/).

  We will provide at least 4 weeks of limited maintenance support for the previous version 9 of the adapter. Please plan to upgrade your project within this time frame, using the instructions below.

  ### Adapter's `mode` option & Cloudflare Functions

  The `mode` option has been removed from the adapter. The adapter now defaults to the previous `advanced` mode and this is the only official supported option moving forward.

  If you are already using `mode: 'advanced'` in your `astro.config.mjs` file, you can safely remove it.

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  -		mode: 'advanced',
  	}),
  });
  ```

  If you are using `mode: 'directory'`, and don't have any custom Cloudflare functions in the `/function` folder, you should be able to remove the `mode` option, without any issues.

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  -		mode: 'directory',
  	}),
  });
  ```

  If you are using `mode: 'directory'`, **and you have custom Cloudflare functions in the `/function` folder**, you will need to manually migrate them to [Astro Server Endpoints (API Routes)](https://docs.astro.build/en/guides/endpoints/#server-endpoints-api-routes). If you need to access Cloudflare Bindings, you can use `ctx.locals`. For further reference, please check the [Adapters Documentation on Cloudflare Runtime Usage](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#usage).

  ### Adapter's `functionPerRoute` option

  The `functionPerRoute` option has been removed from the adapter. The adapter now defaults to the previous `false` value. If you are using `functionPerRoute: true` in your `astro.config.mjs` file, you can safely remove it. This change will not break any existing projects, but you will no longer be generating a single function for each route.

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  -		functionPerRoute: true,
  	}),
  });
  ```

  ### Local Runtime

  The adapter replaces the `runtime` options with a new set of `platformProxy` options to enable local runtime support when using `astro dev`.

  If you are already using a `wrangler.toml` file, you can safely replace your existing `runtime` options with the appropriate `platformProxy` options.

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  -		runtime: {
  -			mode: 'local',
  -			type: 'workers',
  -		},
  +		platformProxy: {
  +			enabled: true,
  +		},
  	}),
  });
  ```

  If you define your bindings in the `astro.config.mjs` file, you need to first migrate your project to use a `wrangler.toml` configuration file for defining your bindings. You can find more information on how to do this in the [Cloudflare docs about wrangler](https://developers.cloudflare.com/workers/wrangler/configuration/#d1-databases). Then, replace `runtime` options with the new corresponding `platformProxy` options as above.

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  -		runtime: {
  -			mode: 'local',
  -			type: 'pages',
  -			bindings: {
  -				// ...
  -			},
  -		},
  +		platformProxy: {
  +			enabled: true,
  +		},
  	}),
  });
  ```

  If you have typed `locals` in your `./src/env.d.ts` file, you need to run `wrangler types` in your project and update the file.

  ```diff
  /// <reference types="astro/client" />

  - type KVNamespace = import('@cloudflare/workers-types/experimental').KVNamespace;
  - type ENV = {
  -   SERVER_URL: string;
  -   KV_BINDING: KVNamespace;
  - };

  - type Runtime = import('@astrojs/cloudflare').AdvancedRuntime<ENV>;
  + type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

  declare namespace App {
    interface Locals extends Runtime {

        name: string;
        surname: string;
      };
    }
  }
  ```

  ### Routes

  The `routes.strategy` option has been removed as you will no longer have the option to choose a strategy in v10 of this adapter.

  If you are using `routes.strategy`, you can remove it. You might observe a different `dist/_routes.json` file, but it should not affect your project's behavior.

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  -		routes: {
  -			strategy: 'include',
  -		},
  	}),
  });
  ```

  Additionally the `routes.include` & `routes.exclude` options have changed their name and type. If you were previously using them, move these to the new `routes.extend` property and update their types:

  ```diff
  import cloudflare from '@astrojs/cloudflare';
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  	adapter: cloudflare({
  		routes: {
  -			include: ['/api/*'],
  -			exclude: ['/fonts/*'],
  +			extend: {
  +				include: [{ pattern: '/api/*' }],
  +				exclude: [{ pattern: '/fonts/*' }],
  +			},
  		},
  	}),
  });
  ```

  ### process.env

  In the old version of the adapter we used to expose all the environment variables to `process.env`. This is no longer the case, as it was unsafe. If you need to use environment variables, you need to use either `Astro.locals.runtime.env` or `context.locals.runtime.env`. There is no way to access the environment variables directly from `process.env` or in the global scope.

  If you need to access the environment variables in global scope, you should refactor your code to pass the environment variables as arguments to your function or file.

  If you rely on any third library that uses `process.env`, please open an issue and we can investigate what the best way to handle this is.

  ### Node.js APIs compatibility

  The adapter still supports the same Node.js APIs as Cloudflare does, but you need to adapt your vite configuration and enable the Cloudflare `nodejs_compat` flag.

  ```diff
  import {defineConfig} from "astro/config";
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    adapter: cloudflare({}),
    output: 'server',
  +  vite: {
  +    ssr: {
  +      external: ['node:buffer'],
  +    },
  +  },
  })
  ```

## 9.2.1

### Patch Changes

- [[ref]]([ref]) [`826bb4fe1fa2a95a38397f927210cdf37079c38a`]([ref]) Thanks a contributor! - Fixes a typo for a Cloudflare runtime .dev.vars warning

## 9.2.0

### Minor Changes

- [[ref]]([ref]) [`256b7024624ab45d5087d774cb4c30b117f1636a`]([ref]) Thanks a contributor! - Prepares for major breaking changes to adapter configuration in the upcoming v10 release.

  _(Full documentation to help you migrate your project to the upgraded Cloudflare adapter will be provided with the release of v10.0.)_

  **Deprecates** the following adapter configuration options (to be **removed entirely in v10**):
  - **`mode`:** All projects will deploy to Cloudflare pages using [advanced mode](https://developers.cloudflare.com/pages/functions/advanced-mode/) (the previous default setting). This is no longer a configurable option. [Cloudflare Functions](https://developers.cloudflare.com/pages/functions/get-started/) will no longer be supported. If you were using `mode: 'directory'`, please migrate to [Astro Endpoints](https://docs.astro.build/en/guides/endpoints/).
  - **`functionPerRoute`:** Discontinued due to Cloudflare's single execution context approach. You will no longer have the option to compile a separate bundle for each page.
  - **`routes.strategy`:** Projects will use the auto-generated `_route.json` for route management unless you [provide your own `public/_routes.json`](/en/guides/integrations-guide/cloudflare/#custom-_routesjson). This change aims to eliminate confusion and promote consistency.
  - **`routes.include`:** Will be replaced by a new `routes.extend.include` option to allow you to include additional routes.
  - **`routes.exclude`:** Will be replaced by a new `routes.extend.exclude` option to allow you to exclude additional routes.
  - **`runtime`:** Local runtime bindings will be configured in `wrangler.toml` at the root of your project as described in the [adapters documentation](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#cloudflare-workers). You will no longer configure these directly in the adapter configuration. A new `platformProxy` setting will be introduced to enable and configure the platformProxy (local runtime) provided by wrangler.

  These changes are part of ongoing efforts to streamline functionality, improve performance, and align with best practices and platform capabilities.

  We strongly recommend upgrading to v10 upon its release. To ensure a smooth migration, we commit to at least 4 weeks of additional maintenance for v9 following the release of v10. During this period, we will actively assist with migration efforts to ensure that all users can transition without major issues.

## 9.1.0

### Minor Changes

- [[ref]]([ref]) [`6ad25929ce37344d9de7063643434ca0b01df306`]([ref]) Thanks a contributor! - Adds [Service bindings](https://developers.cloudflare.com/workers/configuration/bindings/about-service-bindings/) to the runtime bindings.

## 9.0.2

### Patch Changes

- [[ref]]([ref]) [`0463483141c2a09ed983fd8053e6bee6d4b0567d`]([ref]) Thanks a contributor! - Fixes an error with automatic deduplication of `_routes.json` for more complex project structures

## 9.0.1

### Patch Changes

- [[ref]]([ref]) [`25908149cd5b9e82d6746529e44473ae93be6e32`]([ref]) Thanks a contributor! - Fixes an error where the `astro dev` command would fail if the cache directory already existed

## 9.0.0

### Major Changes

- [[ref]]([ref]) [`2b5aaa4cfeda4bc7f1bf8db6210162c495866a95`]([ref]) Thanks a contributor! - Updates the internals of the integration to support Astro 4.0. See this [upstream pull request]([ref]) for additional details. **Warning:** Make sure to upgrade your Astro version to `>4.2` as previous versions are no longer supported.

### Patch Changes

- [[ref]]([ref]) [`d67df0e24ad0d9fca317f01e877f3dc650831488`]([ref]) Thanks a contributor! - Fixes an issue with `_routes.json` generation, where duplicates where not removed correctly and an explicit user strategy setting was ignored.

## 8.1.0

### Minor Changes

- [[ref]]([ref]) [`ecdb8f5bc21b19cc86e581711a1c360fc723a007`]([ref]) Thanks a contributor! - Adds the option to only run image optimization on images during build-time. **Warning:** This mode does not work with on-demand (SSR) image optimization.

  ```diff
  import {defineConfig} from "astro/config";
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
    output: 'server'
    adapter: cloudflare({
  +   imageService: 'compile'
    }),
  })
  ```

## 8.0.2

### Patch Changes

- [[ref]]([ref]) [`200dea9`]([ref]) Thanks a contributor! - Updates miniflare version

## 8.0.1

### Patch Changes

- [[ref]]([ref]) [`63fa4e6`]([ref]) Thanks a contributor! - Updates Cloudflare README.md

## 8.0.0

### Major Changes

- [[ref]]([ref]) [`13ddae8`]([ref]) Thanks a contributor! - Removes deprecated option `build.split`. Use `functionPerRoute` instead.

- [[ref]]([ref]) [`13ddae8`]([ref]) Thanks a contributor! - Changes the way that bindings are configured for the local runtime using `astro dev`. This change is developed in cooperation with Cloudflare and aligns Astro more closely to the behavior of Wrangler.

  :warning: This is a breaking change for anyone deploying to Cloudflare Pages. You need to update your astro config file to set new the bindings. Follow the updated docs for [configuring `@astrojs/cloudflare`](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#cloudflare-pages)

### Patch Changes

- [[ref]]([ref]) [`13ddae8`]([ref]) Thanks a contributor! - Improves compatibility with Astro 4.0. using WASM modules

- [[ref]]([ref]) [`13ddae8`]([ref]) Thanks a contributor! - Updates `peerDependency` of `astro` to be less strict

## 7.7.1

### Patch Changes

- [[ref]]([ref]) [`473e9fa`]([ref]) Thanks a contributor! - Fixes a regression which caused the adapter to falsely generate `_routes.json` for on-demand rendered 404 pages, which causes unexpected behavior in Cloudflare's SPA routing.

- [[ref]]([ref]) [`5b62509`]([ref]) Thanks a contributor! - Fixes a regression which caused the adapter to falsely return an empty 404 response, caused by an upstream change [ref]

## 7.7.0

### Minor Changes

- [[ref]]([ref]) [`4e1060b`]([ref]) Thanks a contributor! - Adds an `imageService` adapter option to configure which image service is used. Read more in the [Cloudflare adapter docs](https://docs.astro.build/en/guides/integrations-guide/cloudflare/).

- [[ref]]([ref]) [`4e1060b`]([ref]) Thanks a contributor! - Adds support for using Cloudflare's Image Resizing service as an external image service in Astro. See [Cloudflare's image docs](https://developers.cloudflare.com/images/image-resizing/) for more information about pricing and features.

## 7.6.4

### Patch Changes

- [[ref]]([ref]) [`acf4c82`]([ref]) Thanks a contributor! - Updates dependencies

## 7.6.3

### Patch Changes

- [[ref]]([ref]) [`1611ff7`]([ref]) Thanks a contributor! - Fixes a regression introduced in 7.6.2, which breaks building

## 7.6.2

### Patch Changes

- [[ref]]([ref]) [`78baf24`]([ref]) Thanks a contributor! - Fixes override of a valid `astro:assets` image service configuration. Now overrides are only applied when the configuration is known to be incompatible with Cloudflare.

## 7.6.1

### Patch Changes

- [[ref]]([ref]) [`1665a39`]([ref]) Thanks a contributor! - Fixes missing persistence setting for `cache`

- [[ref]]([ref]) [`625c41b`]([ref]) Thanks a contributor! - Fixes a regression introduced in 7.6.0, which breaks when no argument is set

## 7.6.0

### Minor Changes

- [[ref]]([ref]) [`4a03af2`]([ref]) Thanks a contributor! - Adds a new property `persistTo` which allows setting the directory for local state files when using Cloudflare runtime with `astro dev`. This is useful when you want to persist state between restarts of the dev server, for example when using KV, D1, R2 to store data.

  Additionally, updates the format of the `runtime` configuration and adds a warning when the deprecated format is used. The current format is now `runtime: { mode: 'off' | 'local', persistTo: string }`. See [runtime documentation](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#runtime) for more information.

## 7.5.4

### Patch Changes

- [[ref]]([ref]) [`09d2504`]([ref]) Thanks a contributor! - Updates repository information

## 7.5.3

### Patch Changes

- [[ref]]([ref]) [`75781643a`]([ref]) Thanks a contributor! - fixes `AdvancedRuntime` & `DirectoryRuntime` types to work with Cloudflare caches

- Updated dependencies [[`2993055be`]([ref]), [`c4270e476`]([ref]), [`bd5aa1cd3`]([ref]), [`f369fa250`]([ref]), [`391729686`]([ref]), [`f999365b8`]([ref]), [`b2ae9ee0c`]([ref]), [`0abff97fe`]([ref]), [`3bef32f81`]([ref])]:
  - astro@3.3.0
  - @astrojs/underscore-redirects@0.3.1

## 7.5.2

### Patch Changes

- [[ref]]([ref]) [`054c5c644`]([ref]) Thanks a contributor! - Adds `cloudflare:sockets` compile support

- [[ref]]([ref]) [`0ab6bad7d`]([ref]) Thanks a contributor! - Adds support for `node:crypto`

- Updated dependencies [[`160d1cd75`]([ref]), [`30de32436`]([ref]), [`c4a7ec425`]([ref]), [`c24f70d91`]([ref]), [`93b092266`]([ref]), [`29cdfa024`]([ref]), [`eaed844ea`]([ref])]:
  - astro@3.2.4
  - @astrojs/underscore-redirects@0.3.1

## 7.5.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - @astrojs/underscore-redirects@0.3.1
  - astro@3.2.3

## 7.5.0

### Minor Changes

- [[ref]]([ref]) [`3dd65bf88`]([ref]) Thanks a contributor! - Introduces support for local KV bindings. Enhances development experience by allowing direct integration with `astro dev`.

- [[ref]]([ref]) [`3dd65bf88`]([ref]) Thanks a contributor! - Introduces support for local Durable Objects bindings. Enhances development experience by allowing direct integration with `astro dev`.

- [[ref]]([ref]) [`3dd65bf88`]([ref]) Thanks a contributor! - Introduces support for local D1 bindings. Enhances development experience by allowing direct integration with `astro dev`.

- [[ref]]([ref]) [`3dd65bf88`]([ref]) Thanks a contributor! - Introduces support for local R2 bindings. Enhances development experience by allowing direct integration with `astro dev`.

- [[ref]]([ref]) [`3dd65bf88`]([ref]) Thanks a contributor! - Introduces support for local Caches bindings. Enhances development experience by allowing direct integration with `astro dev`.

### Patch Changes

- Updated dependencies [[`455af3235`]([ref]), [`4c2bec681`]([ref])]:
  - astro@3.2.2
  - @astrojs/underscore-redirects@0.3.0

## 7.4.0

### Minor Changes

- [[ref]]([ref]) [`c3572fd5e`]([ref]) Thanks a contributor! - Change build target from `es2020` to `es2022`, for better support

### Patch Changes

- Updated dependencies [[`31c59ad8b`]([ref]), [`47ea310f0`]([ref]), [`345808170`]([ref])]:
  - astro@3.2.1
  - @astrojs/underscore-redirects@0.3.0

## 7.3.1

### Patch Changes

- [[ref]]([ref]) [`f5c617e3a`]([ref]) Thanks a contributor! - Include generated files starting with a dot in \_routes.json

- [[ref]]([ref]) [`f6ba533df`]([ref]) Thanks a contributor! - Refactor codebase to enhance code readability and structure, to prioritize maintainability for long-term.

- Updated dependencies [[`2167ffd72`]([ref]), [`408b50c5e`]([ref]), [`2167ffd72`]([ref]), [`2167ffd72`]([ref]), [`2167ffd72`]([ref]), [`e797b6816`]([ref]), [`824dd4670`]([ref]), [`2167ffd72`]([ref]), [`cfd895d87`]([ref])]:
  - astro@3.2.0
  - @astrojs/underscore-redirects@0.3.0

## 7.3.0

### Minor Changes

- [[ref]]([ref]) [`2365c1246`]([ref]) Thanks a contributor! - Adds three new config options for `_routes.json` generation: `routes.strategy`, `routes.include`, and `routes.exclude`.

- [[ref]]([ref]) [`faeead423`]([ref]) Thanks a contributor! - Add support for loading wasm modules in the cloudflare adapter

### Patch Changes

- Updated dependencies [[`863f5171e`]([ref]), [`63141f3f3`]([ref]), [`974d5117a`]([ref]), [`cb838b84b`]([ref]), [`f36c4295b`]([ref]), [`4c4ad9d16`]([ref])]:
  - astro@3.1.3
  - @astrojs/underscore-redirects@0.3.0

## 7.2.0

### Minor Changes

- [[ref]]([ref]) [`5b0b3c9a8`]([ref]) Thanks a contributor! - Add support for the following Node.js Runtime APIs, which are available in [Cloudflare](https://developers.cloudflare.com/workers/runtime-apis/nodejs) using the `node:` syntax.
  - assert
  - AsyncLocalStorage
  - Buffer
  - Diagnostics Channel
  - EventEmitter
  - path
  - process
  - Streams
  - StringDecoder
  - util

  ```js
  import { Buffer } from 'node:buffer';
  ```

### Patch Changes

- Updated dependencies [[`bcad715ce`]([ref]), [`bdd267d08`]([ref]), [`e522a5eb4`]([ref]), [`ed54d4644`]([ref]), [`70f2a8003`]([ref]), [`4398e9298`]([ref]), [`8f8b9069d`]([ref]), [`5a988eaf6`]([ref])]:
  - astro@3.1.2
  - @astrojs/underscore-redirects@0.3.0

## 7.1.1

### Patch Changes

- [[ref]]([ref]) [`3da5d8404`]([ref]) Thanks a contributor! - add the option to type environment variables using a generic

- Updated dependencies [[`8d361169b`]([ref]), [`95b5f6280`]([ref]), [`0586e20e8`]([ref])]:
  - astro@3.1.1
  - @astrojs/underscore-redirects@0.3.0

## 7.1.0

### Minor Changes

- [[ref]]([ref]) [`2c9614469`]([ref]) Thanks a contributor! - Add support for Cloudflare Runtime (env vars, caches and req object), using `astro dev`

### Patch Changes

- Updated dependencies [[`78b82bb39`]([ref]), [`5e1099f68`]([ref]), [`644825845`]([ref]), [`fa77fa63d`]([ref]), [`23f9536de`]([ref]), [`2db9762eb`]([ref]), [`435b10549`]([ref]), [`a6a516d94`]([ref]), [`43bc5f2a5`]([ref]), [`0ca332ba4`]([ref])]:
  - astro@3.0.13
  - @astrojs/underscore-redirects@0.3.0

## 7.0.2

### Patch Changes

- [[ref]]([ref]) [`bd8aa9a99`]([ref]) Thanks a contributor! - Update code sample in the README to use uppercase `GET`.

- Updated dependencies [[`7d95bd9ba`]([ref]), [`1947ef7a9`]([ref]), [`61ad70fdc`]([ref]), [`d2f2a11cd`]([ref]), [`5126c6a40`]([ref]), [`48ff7855b`]([ref]), [`923a443cb`]([ref]), [`8935b3b46`]([ref])]:
  - astro@3.0.9
  - @astrojs/underscore-redirects@0.3.0

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`b74dacdb6`]([ref]) Thanks a contributor! - Update README

- Updated dependencies [[`c5633434f`]([ref]), [`405ad9501`]([ref]), [`6b1e79814`]([ref])]:
  - astro@3.0.7
  - @astrojs/underscore-redirects@0.3.0

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`7511a4980`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

- [[ref]]([ref]) [`2540feedb`]([ref]) Thanks a contributor! - The configuration `build.split` and `build.excludeMiddleware` are deprecated.

  You can now configure this behavior using `functionPerRoute` in your Cloudflare integration config:

  ```diff
  import {defineConfig} from "astro/config";
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
  -    build: {
  -        split: true
  -    },
  -    adapter: cloudflare()
  +    adapter: cloudflare({
  +        mode: 'directory',
  +        functionPerRoute: true
  +    })
  })
  ```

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

- [[ref]]([ref]) [`7b77b34ce`]([ref]) Thanks a contributor! - Sync Astro Asset support across both modes

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - astro@3.0.0
  - @astrojs/underscore-redirects@0.3.0

## 7.0.0-rc.3

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5
  - @astrojs/underscore-redirects@0.3.0-rc.1

## 7.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`2540feedb`]([ref]) Thanks a contributor! - The configuration `build.split` and `build.excludeMiddleware` are deprecated.

  You can now configure this behavior using `functionPerRoute` in your Cloudflare integration config:

  ```diff
  import {defineConfig} from "astro/config";
  import cloudflare from '@astrojs/cloudflare';

  export default defineConfig({
  -    build: {
  -        split: true
  -    },
  -    adapter: cloudflare()
  +    adapter: cloudflare({
  +        mode: 'directory',
  +        functionPerRoute: true
  +    })
  })
  ```

### Patch Changes

- [[ref]]([ref]) [`7b77b34ce`]([ref]) Thanks a contributor! - Sync Astro Asset support across both modes

- Updated dependencies [[`2484dc408`]([ref]), [`c2c71d90c`]([ref]), [`7177f7579`]([ref]), [`097a8e4e9`]([ref]), [`dbc97b121`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`0e0fa605d`]([ref]), [`5208a3c8f`]([ref]), [`8a5b0c1f3`]([ref]), [`d6b494376`]([ref]), [`4477bb41c`]([ref]), [`3e834293d`]([ref]), [`b76c166bd`]([ref])]:
  - astro@3.0.0-beta.3
  - @astrojs/underscore-redirects@0.3.0-beta.0

## 7.0.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`ea30a9d4f`]([ref]) Thanks a contributor! - More efficient \_routes.json

### Patch Changes

- Updated dependencies [[`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`7bd1b86f8`]([ref]), [`519a1c4e8`]([ref]), [`70f34f5a3`]([ref]), [`0f637c71e`]([ref]), [`866ed4098`]([ref]), [`5b1e39ef6`]([ref])]:
  - astro@3.0.0-beta.1
  - @astrojs/underscore-redirects@0.3.0-beta.0

## 7.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [`c022a4217`]([ref]) Thanks a contributor! - When using an adapter that supports neither Squoosh or Sharp, Astro will now automatically use an image service that does not support processing, but still provides the other benefits of `astro:assets` such as enforcing `alt`, no CLS etc to users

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
  - @astrojs/underscore-redirects@0.3.0-beta.0

## 6.8.1

### Patch Changes

- [[ref]]([ref]) [`0be8d9bfa`]([ref]) Thanks a contributor! - Improve documentation and export the types needed to type the `runtime` object.

- Updated dependencies [[`52606a390`]([ref])]:
  - astro@2.10.14

## 6.8.0

### Minor Changes

- [[ref]]([ref]) [`ffcfcddb7`]([ref]) Thanks a contributor! - The `getRuntime` utility has been deprecated and should be updated to the new [`Astro.locals`](https://docs.astro.build/en/guides/middleware/#locals) API.

  ```diff
  - import { getRuntime } from '@astrojs/cloudflare/runtime';
  - getRuntime(Astro.request);

  + const runtime = Astro.locals.runtime;
  ```

### Patch Changes

- Updated dependencies [[`1b8d30209`]([ref]), [`405913cdf`]([ref]), [`87d4b1843`]([ref]), [`c23377caa`]([ref]), [`86bee2812`]([ref])]:
  - astro@2.10.6

## 6.7.0

### Minor Changes

- [[ref]]([ref]) [`ea30a9d4f`]([ref]) Thanks a contributor! - More efficient \_routes.json

### Patch Changes

- Updated dependencies [[`5b1e39ef6`]([ref])]:
  - astro@2.10.5

## 6.6.2

### Patch Changes

- [[ref]]([ref]) [`6ec040761`]([ref]) Thanks a contributor! - Fix a bug where asset redirects caused Cloudflare error

- [[ref]]([ref]) [`1a6f833c4`]([ref]) Thanks a contributor! - Fix runtime env var handling

- [[ref]]([ref]) [`6ec040761`]([ref]) Thanks a contributor! - Fix bug where `.ts` files are not renamed to `.js`

- Updated dependencies [[`cc8e9de88`]([ref]), [`1a6f833c4`]([ref]), [`cc0f81c04`]([ref])]:
  - astro@2.8.4

## 6.6.1

### Patch Changes

- Updated dependencies [[`f21357b69`]([ref]), [`86e19c7cf`]([ref])]:
  - @astrojs/underscore-redirects@0.2.0
  - astro@2.8.2

## 6.6.0

### Minor Changes

- [[ref]]([ref]) [`1a59185dd`]([ref]) Thanks a contributor! - Split Support in Cloudflare

  Adds support for configuring `build.split` when using the Cloudflare adapter

### Patch Changes

- Updated dependencies [[`9e2426f75`]([ref]), [`cdc28326c`]([ref]), [`19c2d43ea`]([ref]), [`2172dd4f0`]([ref]), [`1170877b5`]([ref])]:
  - astro@2.7.3

## 6.5.1

### Patch Changes

- [[ref]]([ref]) [`94afaa3e5`]([ref]) Thanks a contributor! - Fixed issue with cloudflare runtime `waitUntil` not working as intended.

- Updated dependencies [[`2b34fc492`]([ref]), [`89a483520`]([ref])]:
  - astro@2.6.6

## 6.5.0

### Minor Changes

- [[ref]]([ref]) [`6d8aa4b61`]([ref]) Thanks a contributor! - Expose cf metadata and Cloudflare Worker Cache API through `caches` in runtime.

### Patch Changes

- Updated dependencies [[`42baf62e7`]([ref]), [`1c7b63595`]([ref])]:
  - astro@2.6.4

## 6.4.0

### Minor Changes

- [[ref]]([ref]) [`57f8d14c0`]([ref]) Thanks a contributor! - Support for experimental redirects

  This adds support for the redirects RFC in the Cloudflare adapter. No changes are necessary, simply use configured redirects and the adapter will update your `_redirects` file.

### Patch Changes

- [[ref]]([ref]) [`39403c32f`]([ref]) Thanks a contributor! - Unflags support for `output: 'hybrid'` mode, which enables pre-rendering by default. The additional `experimental.hybridOutput` flag can be safely removed from your configuration.

- Updated dependencies [[`57f8d14c0`]([ref]), [`414eb19d2`]([ref]), [`a7e2b37ff`]([ref]), [`dd1a6b6c9`]([ref]), [`d72cfa7ca`]([ref]), [`144813f73`]([ref]), [`b5213654b`]([ref]), [`e3b8c6296`]([ref]), [`890a2bc98`]([ref]), [`39403c32f`]([ref]), [`101f03209`]([ref])]:
  - astro@2.6.0

## 6.3.0

### Minor Changes

- [[ref]]([ref]) [`2a1fa09b3`]([ref]) Thanks a contributor! - Add `worked` and `worker` import condition for worker bundling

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

- [[ref]]([ref]) [`2994bc52d`]([ref]) Thanks a contributor! - Always build edge/worker runtime with Vite `webworker` SSR target

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref])]:
  - astro@2.5.0

## 6.2.4

### Patch Changes

- [[ref]]([ref]) [`d11d18595`]([ref]) Thanks a contributor! - Fix missing code language in Cloudflare README

- Updated dependencies [[`a98df9374`]([ref]), [`50975f2ea`]([ref]), [`ebae1eaf8`]([ref]), [`dc062f669`]([ref])]:
  - astro@2.3.3

## 6.2.3

### Patch Changes

- [[ref]]([ref]) [`081b2402c`]([ref]) Thanks a contributor! - add option to compile unminified code

- Updated dependencies [[`b89042553`]([ref])]:
  - astro@2.3.2

## 6.2.2

### Patch Changes

- [[ref]]([ref]) [`2c829fdf6`]([ref]) Thanks a contributor! - fix `config.base` trimming logic for cloudflare integration `_routes.json` generation

- Updated dependencies [[`04dddd783`]([ref]), [`ea9b3dd72`]([ref]), [`bf024cb34`]([ref]), [`22955b895`]([ref]), [`f413446a8`]([ref]), [`90e5f87d0`]([ref]), [`388190102`]([ref]), [`035c0c4df`]([ref]), [`f112c12b1`]([ref]), [`689884251`]([ref]), [`fa132e35c`]([ref]), [`f5fddafc2`]([ref]), [`283734525`]([ref]), [`66858f1f2`]([ref]), [`6c465e958`]([ref])]:
  - astro@2.1.4

## 6.2.1

### Patch Changes

- [[ref]]([ref]) [`4ddf34893`]([ref]) Thanks a contributor! - Remove false-positive warnings from Cloudflare's build.

  Cloudflare includes warnings when it bundles the already-built output from astro.build. Those warnings are mostly due to `"sideEffects": false` packages that are included in the Vite built output because they are marked as external. Rollup will remove unused imports from these packages but will not remove the actual import, causing the false-positive warning.

- [[ref]]([ref]) [`1c3e8f6c3`]([ref]) Thanks a contributor! - fix automatic routes generation not respecting config.base

- [[ref]]([ref]) [`a13e9d7e3`]([ref]) Thanks a contributor! - Consistency improvements to several package descriptions

- Updated dependencies [[`acf78c5e2`]([ref]), [`04e624d06`]([ref]), [`cc90d7219`]([ref]), [`a9a6ae298`]([ref]), [`6a7cf0712`]([ref]), [`bfd67ea74`]([ref]), [`f6eddffa0`]([ref]), [`c63874090`]([ref]), [`d637d1ea5`]([ref]), [`637f9bc72`]([ref]), [`77a046e88`]([ref])]:
  - astro@2.1.3

## 6.2.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- Updated dependencies [[`fec583909`]([ref]), [`b087b83fe`]([ref]), [`694918a56`]([ref]), [`a20610609`]([ref]), [`a4a74ab70`]([ref]), [`75921b3cd`]([ref]), [`afbbc4d5b`]([ref])]:
  - astro@2.1.0

## 6.1.3

### Patch Changes

- [[ref]]([ref]) [`79f49acbe`]([ref]) Thanks a contributor! - Fix path file that was generated outside the functions folder

- Updated dependencies [[`79783fc01`]([ref]), [`baa2dbb3b`]([ref]), [`8b7cb64da`]([ref])]:
  - astro@2.0.11

## 6.1.2

### Patch Changes

- [[ref]]([ref]) [`45b41d98f`]([ref]) Thanks a contributor! - Uses config root path as location for Cloudflare Pages Functions

- Updated dependencies [[`f6fc662c3`]([ref]), [`592386b75`]([ref]), [`1b591a143`]([ref]), [`bf8d7366a`]([ref]), [`ec38a8921`]([ref]), [`f20a85b64`]([ref]), [`9f22ac3d0`]([ref]), [`cee70f5c6`]([ref]), [`ac7fb04d6`]([ref]), [`d1f5611fe`]([ref]), [`2189170be`]([ref]), [`32abe49bd`]([ref])]:
  - astro@2.0.7

## 6.1.1

### Patch Changes

- [[ref]]([ref]) [`df3201165`]([ref]) Thanks a contributor! - Cloudflare fix for building to directory mode

- Updated dependencies [[`41e97158b`]([ref]), [`e779c6242`]([ref])]:
  - astro@2.0.4

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`088f5194c`]([ref]) Thanks a contributor! - Re-enable streaming in Cloudflare Pages.

### Patch Changes

- [[ref]]([ref]) [`9855db676`]([ref]) Thanks a contributor! - Support for prerendering in the Cloudflare integration

  This fixes prerendering in the Cloudflare adapter. Now any prerendered routes are added to the `_routes.json` config so that the worker script is skipped for those routes.

- Updated dependencies [[`b53e0717b`]([ref]), [`60b32d585`]([ref]), [`883e0cc29`]([ref]), [`dabce6b8c`]([ref]), [`aedf23f85`]([ref])]:
  - astro@2.0.2

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`93e633922`]([ref]), [`16dc36a87`]([ref]), [`01f3f463b`]([ref]), [`e2019be6f`]([ref]), [`05caf445d`]([ref]), [`49ab4f231`]([ref]), [`a342a486c`]([ref]), [`8fb28648f`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ce5c5dbd4`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`259a539d7`]([ref]), [`f7aa1ec25`]([ref]), [`4987d6f44`]([ref]), [`304823811`]([ref]), [`302e0ef8f`]([ref]), [`55cea0a9d`]([ref]), [`dd56c1941`]([ref]), [`9963c6e4d`]([ref]), [`be901dc98`]([ref]), [`f6cf92b48`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`116d8835c`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`7325df412`]([ref]), [`16c7d0bfd`]([ref]), [`a9c292026`]([ref]), [`2a5786419`]([ref]), [`4a1cabfe6`]([ref]), [`a8d3e7924`]([ref]), [`fa8c131f8`]([ref]), [`64b8082e7`]([ref]), [`c4b0cb8bf`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`a3a7fc929`]([ref]), [`52209ca2a`]([ref]), [`5fd9208d4`]([ref]), [`5eba34fcc`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`5eba34fcc`]([ref]), [`2303f9514`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0

## 6.0.0-beta.1

<details>
<summary>See changes in 6.0.0-beta.1</summary>

### Major Changes

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`01f3f463b`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`f7aa1ec25`]([ref]), [`302e0ef8f`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`4a1cabfe6`]([ref]), [`c4b0cb8bf`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`52209ca2a`]([ref]), [`2303f9514`]([ref])]:
  - astro@2.0.0-beta.2

</details>

## 6.0.0-beta.0

<details>
<summary>See changes in 6.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `astro:build:start` backwards compatibility code

### Patch Changes

- Updated dependencies [[`e2019be6f`]([ref]), [`8fb28648f`]([ref]), [`dd56c1941`]([ref]), [`f6cf92b48`]([ref]), [`16c7d0bfd`]([ref]), [`a9c292026`]([ref]), [`5eba34fcc`]([ref]), [`5eba34fcc`]([ref])]:
  - astro@2.0.0-beta.0

</details>

## 5.0.0

### Patch Changes

- Updated dependencies [[`d85ec7484`]([ref]), [`d2960984c`]([ref]), [`31ec84797`]([ref]), [`5ec0f6ed5`]([ref]), [`dced4a8a2`]([ref]), [`6b156dd3b`]([ref])]:
  - astro@1.7.0

## 4.1.1

### Patch Changes

- [[ref]]([ref]) [`fabd9124b`]([ref]) Thanks a contributor! - Update esbuild dependency

- Updated dependencies [[`9082a850e`]([ref]), [`4f7f20616`]([ref]), [`05915fec0`]([ref]), [`1aeabe417`]([ref]), [`795f00f73`]([ref]), [`2c836b9d1`]([ref]), [`8f3f67c96`]([ref])]:
  - astro@1.6.14

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`743000cc7`]([ref]) Thanks a contributor! - Now building for Cloudflare directory mode takes advantage of the standard asset handling from Cloudflare Pages, and therefore does not call a function script to deliver static assets anymore.
  Also supports the use of `_routes.json`, `_redirects` and `_headers` files when placed into the `public` folder.

### Patch Changes

- Updated dependencies [[`936c1e411`]([ref]), [`4b188132e`]([ref]), [`f5ed630bc`]([ref])]:
  - astro@1.6.11

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`a79a37cad`]([ref]) Thanks a contributor! - Fix environment variables usage in worker output and warn if environment variables are accessed too early

- Updated dependencies [[`88c1bbe3a`]([ref]), [`a79a37cad`]([ref])]:
  - astro@1.6.5

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`b2b291d29`]([ref]) Thanks a contributor! - Handle base configuration in adapters

  This allows adapters to correctly handle `base` configuration. Internally Astro now matches routes when the URL includes the `base`.

  Adapters now also have access to the `removeBase` method which will remove the `base` from a pathname. This is useful to look up files for static assets.

### Patch Changes

- Updated dependencies [[`b2b291d29`]([ref]), [`97e2b6ad7`]([ref]), [`4af4d8fa0`]([ref]), [`f6add3924`]([ref]), [`247eb7411`]([ref])]:
  - astro@1.6.4

## 3.1.2

### Patch Changes

- [[ref]]([ref]) [`69a532ab6`]([ref]) Thanks a contributor! - Exports new runtime entrypoint's types

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`d151d9f3f`]([ref]) Thanks a contributor! - enable access to Cloudflare runtime [KV, R2, Durable Objects]
  - access native Cloudflare runtime through `import { getRuntime } from "@astrojs/cloudflare/runtime"`; now you can call `getRuntime(Astro.request)` and get access to the runtime environment.

## 3.1.0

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

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`2dc582ac5`]([ref]) Thanks a contributor! - adjusting the build settings for cloudflare (reverting back to platform browser over neutral)
  adjusting the ssr settings for solidjs (to build for node)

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

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`ce0b92ba7`]([ref]) Thanks a contributor! - adjusted esbuild config to work with worker environment (fixing solid js ssr)

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`742966456`]([ref]) Thanks a contributor! - Adding the `withastro` keyword to include the adapters on the [Integrations Catalog](https://astro.build/integrations)

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`bfbd32588`]([ref]) Thanks a contributor! - Update README

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`f4c571bdb`]([ref]) Thanks a contributor! - add support for compiling functions to a functions directory rather than `_worker.js`

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`54b33d50f`]([ref]) Thanks a contributor! - Add explicit errors when omitting output config

### Patch Changes

- [[ref]]([ref]) [`a198028b0`]([ref]) Thanks a contributor! - Fixes Cloudflare throwing an error for process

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

## 0.2.4

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.2.3

### Patch Changes

- [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

## 0.2.2

### Patch Changes

- [[ref]]([ref]) [`976e1f17`]([ref]) Thanks a contributor! - Disables HTTP streaming in Cloudflare Pages deployments

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`0d667d0e`]([ref]) Thanks a contributor! - fix custom 404 pages not rendering

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`7f423581`]([ref]) Thanks a contributor! - add SSR adaptor for Cloudflare Pages functions
