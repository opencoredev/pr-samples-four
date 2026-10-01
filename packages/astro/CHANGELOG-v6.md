## 6.4.7

### Patch Changes

- [[ref]]([ref]) [`197e50e`]([ref]) Thanks a contributor! - Fixes `getRelativeLocaleUrl`, `getAbsoluteLocaleUrl`, and `getAbsoluteLocaleUrlList` to strip trailing slashes when `trailingSlash: 'never'` is configured

- [[ref]]([ref]) [`3719765`]([ref]) Thanks a contributor! - Fixes double URL-encoded paths returning 400 Bad Request on on-demand routes

  Previously, any URL containing a double-encoded character (like `%255B`, which is `[` encoded twice) was unconditionally rejected with a `400 Bad Request` before middleware or route handlers could run. This broke embedded tools like Sanity Studio whose client-side router legitimately produces double-encoded URLs.

  The fix replaces the rejection approach with iterative decoding — multi-level percent-encoding is now fully resolved to its canonical form before being passed to middleware and route matching. This preserves the security fix for CVE-2025-66202 (middleware authorization bypass via double encoding) because middleware now always sees the fully decoded path, making bypass impossible. For example, `/api/%2561dmin` is decoded to `/api/admin`, which middleware can correctly block.

- [[ref]]([ref]) [`2f4d92a`]([ref]) Thanks a contributor! - Fixes prerendered redirect targets being incorrectly bundled into the SSR function in hybrid mode, causing massive bundle size inflation

- [[ref]]([ref]) [`621beb7`]([ref]) Thanks a contributor! - fix(render): honour compressHTML when joining head elements

- [[ref]]([ref]) [`8d753b0`]([ref]) Thanks a contributor! - Fixes custom elements in MDX having their children's `slot` attribute stripped by the JSX runtime

  When custom elements (tags with hyphens like `<my-element>`) are used in MDX files, the `slot` HTML attribute on their children is now correctly preserved. Previously, the shared JSX runtime would treat `slot` as an Astro slot assignment and remove it from the output, breaking Shadow DOM named slot distribution for web components.

- [[ref]]([ref]) [`544ee76`]([ref]) Thanks a contributor! - Fixes stale inline CSS in server-rendered HTML after CSS file edits during dev

  When editing a CSS file (`.css`, `.scss`, etc.) during development, the inline `<style>` tags in server-rendered HTML would retain old CSS content instead of updating. This caused a brief flash of old CSS (FOUC) on fresh page loads before Vite's client-side HMR corrected the styles.

  The fix ensures that Astro's per-route dev CSS virtual modules are invalidated in both the SSR module graph and the module runner's evaluation cache when a style file changes, so the next page render picks up the fresh CSS.

- [[ref]]([ref]) [`2220d22`]([ref]) Thanks a contributor! - Fixes CSS from `client:only` islands leaking to unrelated pages when Rollup bundles non-CSS-importing modules into the same chunk as CSS-importing modules

- [[ref]]([ref]) [`7c4763d`]([ref]) Thanks a contributor! - Fixes HMR not triggering for files inside the `src/middleware/` directory during dev

- [[ref]]([ref]) [`52fc862`]([ref]) Thanks a contributor! - Fixes support for numeric IDs in YAML frontmatter when using content collection references

- [[ref]]([ref]) [`9de80ae`]([ref]) Thanks a contributor! - Adds a JSON schema to the Wrangler configuration file generated when running `astro add cloudflare`

- [[ref]]([ref]) [`ef771ec`]([ref]) Thanks a contributor! - Improves the diagnostics emitted when Astro parses incorrect `.astro` files.

## 6.4.6

### Patch Changes

- [[ref]]([ref]) [`b10e86e`]([ref]) Thanks a contributor! - Fixes an issue where renaming an image file while the dev server is running triggers a build error. Now Astro correctly hot-reloads the image without crashing.

- [[ref]]([ref]) [`add3df1`]([ref]) Thanks a contributor! - Hardens `addAttribute` to drop attribute names containing characters that are invalid per the HTML spec (`"`, `'`, `>`, `/`, `=`, whitespace)

- [[ref]]([ref]) [`ffda27b`]([ref]) Thanks a contributor! - Validates the request origin against `allowedDomains` before fetching prerendered error pages. When `allowedDomains` is configured and the Host header matches, the original origin is used. Otherwise, the fetch falls back to `localhost`.

## 6.4.5

### Patch Changes

- [[ref]]([ref]) [`4ecff32`]([ref]) Thanks a contributor! - Fixes the `experimental.logger` destination not being used for the "Server listening on..." startup message. The logger is now resolved before the server starts listening, and `adapterLogger` re-creates itself when the underlying logger changes so the startup message uses the correct destination.

- [[ref]]([ref]) [`e0703a6`]([ref]) Thanks a contributor! - Fixes `Astro.request.url` not reflecting validated `X-Forwarded-Proto`/`X-Forwarded-Host` headers when `security.allowedDomains` is configured. Previously, only `Astro.url` was updated with the forwarded origin while `Astro.request.url` retained the socket-derived URL, causing the two to diverge behind TLS-terminating proxies.

- [[ref]]([ref]) [`dc45246`]([ref]) Thanks a contributor! - Reverts a change to `isNode` runtime detection that caused a significant build time regression for Cloudflare adapter users with large prerendered sites

## 6.4.4

### Patch Changes

- [[ref]]([ref]) [`1b39ae8`]([ref]) Thanks a contributor! - Prevents `App.match()` from throwing on request paths that contain an invalid percent-sequence.

- [[ref]]([ref]) [`2c0bc94`]([ref]) Thanks a contributor! - Fixes an issue where editing a client-side component (e.g. with `client:idle`, `client:load`, etc.) caused an unnecessary full program reload of the backend during development.

- [[ref]]([ref]) [`2c1d50f`]([ref]) Thanks a contributor! - Fixes a bug where static file endpoints using `getStaticPaths` with `.html` in dynamic param values (e.g. `{ path: 'file.html' }`) would fail with a `NoMatchingStaticPathFound` error during build. The `.html` suffix is no longer incorrectly stripped from endpoint route pathnames.

- [[ref]]([ref]) [`c610cda`]([ref]) Thanks a contributor! - Fixes dynamic routes returning 500 "TypeError: Missing parameter" when using domain-based i18n routing in SSR.

- [[ref]]([ref]) [`606c37b`]([ref]) Thanks a contributor! - Fixes `Astro.routePattern` to preserve original casing of dynamic parameter names from filenames. Previously, a file at `src/pages/blog/[postId].astro` would return `/blog/[postid]` for `Astro.routePattern` due to an internal `.toLowerCase()` call. It now correctly returns `/blog/[postId]`.

- [[ref]]([ref]) [`16d49b6`]([ref]) Thanks a contributor! - Fix an issue where dynamic routes would return the string `[object Object]` instead of the expected content, in certain runtimes.

- [[ref]]([ref]) [`17390a6`]([ref]) Thanks a contributor! - Fixes styles being stripped when the project root is started with a path whose case differs from the actual filesystem case (e.g. running `astro dev` from `d:\dev\app` while the folder on disk is `D:\dev\app`).

- [[ref]]([ref]) [`c610cda`]([ref]) Thanks a contributor! - Fixes `Astro.currentLocale` returning the default locale instead of the domain's locale on dynamic routes served from a mapped domain.

## 6.4.3

### Patch Changes

- [[ref]]([ref]) [`17a0fbd`]([ref]) Thanks a contributor! - Bumps `devalue` dependency to v5.8.1

- [[ref]]([ref]) [`0d85e1b`]([ref]) Thanks a contributor! - Fix a false positive in the dev toolbar accessibility audit for anchors with text inside closed `<details>` elements.

- [[ref]]([ref]) [`79c6c46`]([ref]) Thanks a contributor! - Fixes a bug where `experimental.advancedRouting` with `astro/hono` handlers threw `TypeError: Cannot read properties of undefined (reading 'route')` for unmatched routes instead of rendering the custom 404 page.

- [[ref]]([ref]) [`239c469`]([ref]) Thanks a contributor! - Fixes a false "does not call the middleware() handler" warning when using `astro()` in a custom `src/app.ts` and the first request is a redirect route.

- [[ref]]([ref]) [`493acdb`]([ref]) Thanks a contributor! - Fixes `redirectToDefaultLocale` not working after the Advanced Routing refactoring.

- [[ref]]([ref]) [`ef53ab9`]([ref]) Thanks a contributor! - Improves optimized fallbacks generation when using the Fonts API by using better metrics for bold variants

## 6.4.2

### Patch Changes

- [[ref]]([ref]) [`b94bcfd`]([ref]) Thanks a contributor! - Fixes a `plugins is not iterable` crash when using a pre-6.0 `@astrojs/mdx` alongside integrations (e.g. Starlight) that set `markdown.remarkPlugins`, `markdown.rehypePlugins`, or `markdown.remarkRehype`.

- [[ref]]([ref]) [`b9f6bb9`]([ref]) Thanks a contributor! - Fixes an issue where on-demand (SSR) dynamic routes would return 404 when a prerendered dynamic route with the same URL pattern was sorted first alphabetically. In production builds with `@astrojs/node` adapter, if `[a_prebuild].astro` (prerender=true) came before `[b_ssr].astro` alphabetically, requests to URLs not in the prerendered route's static paths would 404 instead of falling through to the SSR route. The fix adds fallthrough logic so that when a prerendered dynamic route matches but can't serve the request, Astro tries subsequent matching routes.

## 6.4.1

### Patch Changes

- [[ref]]([ref]) [`eeb064c`]([ref]) Thanks a contributor! - Restores the `astro/jsx/rehype.js` entry point so that older versions of `@astrojs/mdx` continue to work when used with Astro 6.x. This entry point will be removed in Astro 7.0.

## 6.4.0

### Minor Changes

- [[ref]]([ref]) [`4cff3a1`]([ref]) Thanks a contributor! - Adds a new `preserveBuildServerDir` adapter feature

  Adapters can now set `preserveBuildServerDir: true` in their adapter features to keep the `dist/server/` directory structure for static builds, mirroring the existing `preserveBuildClientDir` option. This is useful for adapters that require a consistent `dist/client/` and `dist/server/` layout regardless of build output type.

  ```js
  setAdapter({
    name: 'my-adapter',
    adapterFeatures: {
      buildOutput,
      preserveBuildClientDir: true,
      preserveBuildServerDir: true,
    },
  });
  ```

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

- [[ref]]([ref]) [`4cff3a1`]([ref]) Thanks a contributor! - Skips the static preview server when an adapter provides its own `previewEntrypoint`, allowing the adapter to handle both static and dynamic routes

- [[ref]]([ref]) [`e0e26db`]([ref]) Thanks a contributor! - Fixes `X-Forwarded-Host` and `X-Forwarded-Proto` headers being ignored when set in a custom `src/app.ts` fetch handler before creating `FetchState`

- [[ref]]([ref]) [`4cff3a1`]([ref]) Thanks a contributor! - Fixes the static preview server to respect `preserveBuildClientDir`, serving files from `build.client` instead of `outDir` when the adapter requires it

- [[ref]]([ref]) [`1e2aa11`]([ref]) Thanks a contributor! - Fixes a race condition where the Vite dep optimizer could lose React dependencies in dev mode when using Astro Actions

- [[ref]]([ref]) [`4cff3a1`]([ref]) Thanks a contributor! - Exempts internal routes (e.g. server islands) from `getStaticPaths()` validation, fixing server island rendering on static sites

- [[ref]]([ref]) [`4cff3a1`]([ref]) Thanks a contributor! - Fixes preview for static sites that contain non-prerendered routes. Previously, the preview command ignored SSR routes discovered during route scanning and always used the static preview server.

- Updated dependencies [[`f732f3c`]([ref]), [`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0
  - @astrojs/markdown-remark@7.2.0

## 6.3.8

### Patch Changes

- [[ref]]([ref]) [`f2bf3cb`]([ref]) Thanks a contributor! - Fixes 404s for dynamically imported JS chunks when using an adapter with `assetQueryParams` (e.g. Vercel skew protection)

- [[ref]]([ref]) [`ace96ba`]([ref]) Thanks a contributor! - Fixes a misleading `GetStaticPathsRequired` error when a redirect is configured from a dynamic route to a static (or less-dynamic) destination. For example, `'/project/[slug]': '/'` previously produced a confusing error pointing at `index.astro`. Astro now detects the parameter mismatch at config validation time and throws a clear `InvalidRedirectDestination` error naming the missing parameters.

- [[ref]]([ref]) [`b7d1758`]([ref]) Thanks a contributor! - Fixes scoped styles from `.astro` components being dropped when rendered inside MDX content (`<Content />` from `render(entry)`) passed through a named slot using `<Fragment slot="X">`. The Fragment component now eagerly evaluates its slot contents to ensure propagating components register their styles before head content is flushed.

- [[ref]]([ref]) [`3df6a45`]([ref]) Thanks a contributor! - Fixes missing CSS for conditionally rendered Svelte components in production builds

- [[ref]]([ref]) [`3d7adfa`]([ref]) Thanks a contributor! - Document compressHTML: "jsx" config is only available since Astro v6.2.0

- [[ref]]([ref]) [`334ce13`]([ref]) Thanks a contributor! - Fixes a false-positive `Internal Warning: route cache overwritten` logged on every SSR request for dynamic routes

## 6.3.7

### Patch Changes

- [[ref]]([ref]) [`9c76b12`]([ref]) Thanks a contributor! - Fixes request body handling in the Node adapter when `req.body` is a `Buffer`, `Uint8Array`, or `ArrayBuffer`. Previously, binary body data was incorrectly JSON-stringified (producing `{"type":"Buffer","data":[...]}`) instead of being passed through directly. This affected libraries like `serverless-http` that set `req.body` to a `Buffer`.

- [[ref]]([ref]) [`de96360`]([ref]) Thanks a contributor! - Fixes `vite.build.minify`, `vite.build.sourcemap`, and `vite.build.rollupOptions.output` (e.g. `compact`) being ignored for client-side builds. These top-level Vite build options are now properly forwarded to the client environment, with environment-specific overrides (`vite.environments.client.build.*`) taking priority when set.

- [[ref]]([ref]) [`b5dd8f1`]([ref]) Thanks a contributor! - Fixes custom elements in MDX files bypassing the renderer pipeline. Custom elements (tags containing hyphens like `<my-element>`) in `.mdx` files are now routed through registered renderers for SSR, matching the behavior of `.astro` files. If no renderer claims the element, it falls back to rendering as raw HTML.

- [[ref]]([ref]) [`765896c`]([ref]) Thanks a contributor! - Fixes dynamic routes returning 400 Bad Request when the URL contains a literal `%` character, such as paths built with `encodeURIComponent('%?.pdf')`

- [[ref]]([ref]) [`90d2aca`]([ref]) Thanks a contributor! - Fixes a v6 regression where `astro:i18n` could not be imported from client `<script>` blocks.

## 6.3.6

### Patch Changes

- [[ref]]([ref]) [`8f77583`]([ref]) Thanks a contributor! - Fixes markdown images with empty alt text (`![](image.jpg)`) in content collections dropping the `alt` attribute entirely. The `alt=""` attribute is now correctly preserved in the rendered HTML output, which is important for accessibility (indicating decorative images).

- [[ref]]([ref]) [`3d10b5e`]([ref]) Thanks a contributor! - Fixes HMR serving stale content when components are passed as props via `getStaticPaths()`

- [[ref]]([ref]) [`7453860`]([ref]) Thanks a contributor! - Improved the printing of the build time if it goes over the 60 seconds.

- [[ref]]([ref]) [`3dbbcee`]([ref]) Thanks a contributor! - Fixes remote SVG sources erroring with `dangerouslyProcessSVG` after the v6.3 SVG-processing gate. The default Sharp service now resolves the output format from the source up-front when it can (URL extension, `data:` MIME, ESM metadata), and from the actual buffer at request time when it can't, so SVG sources pass through untouched without needing to set `image.dangerouslyProcessSVG: true` or an explicit `format="svg"`.

  The error message has also been updated to point at `format="svg"` as the simpler workaround when an SVG source is encountered without `dangerouslyProcessSVG` enabled.

- [[ref]]([ref]) [`1754b91`]([ref]) Thanks a contributor! - Fixes HMR serving stale content for dynamically imported components through barrel files

- [[ref]]([ref]) [`068d924`]([ref]) Thanks a contributor! - Fixes an issue where the `file()` content loader did not generate a valid JSON Schema for collections whose JSON or YAML data is a top-level array instead of an object.

## 6.3.5

### Patch Changes

- [[ref]]([ref]) [`07c8805`]([ref]) Thanks a contributor! - Fixes `position` prop on `<Image>` and `<Picture>` components breaking Content Security Policy (CSP).

- [[ref]]([ref]) [`50924ce`]([ref]) Thanks a contributor! - Improves error messages with more consistent and correct writing.

- [[ref]]([ref]) [`5d661cd`]([ref]) Thanks a contributor! - Fixes dev server serving stale content when SSR-only modules change (e.g. `.astro` files outside the project root in a monorepo, or dynamically imported components).

  Previously, the `astro:hmr-reload` plugin returned an empty array after detecting SSR-only module changes, which prevented Vite's `updateModules` from propagating the invalidation to the SSR module runner. The runner's evaluated module cache stayed stale, so subsequent requests continued returning old content.

  Now the plugin returns the SSR-only modules so Vite can process them through `updateModules`, which properly invalidates the module runner's cache and ensures fresh content on the next request.

## 6.3.4

### Patch Changes

- [[ref]]([ref]) [`0f10bfe`]([ref]) Thanks a contributor! - Adds `fetchFile` option to `experimental.advancedRouting` to customize or disable the entrypoint file

  ```js
  export default defineConfig({
    experimental: {
      advancedRouting: {
        fetchFile: 'fetch.ts',
      },
    },
  });
  ```

- [[ref]]([ref]) [`0f10bfe`]([ref]) Thanks a contributor! - Fixes Hono `cache()` middleware to follow the standard wrapper pattern

- [[ref]]([ref]) [`0f10bfe`]([ref]) Thanks a contributor! - Adds `App.Providers` interface for typing custom context providers on `Astro` and `ctx`

  ```ts
  declare namespace App {
    interface Providers {
      oauth: import('./lib/oauth').OAuthSession;
    }
  }
  ```

- [[ref]]([ref]) [`0f10bfe`]([ref]) Thanks a contributor! - Adds `FetchState.response` property, set automatically after `pages()` or `middleware()` completes

  ```ts
  const response = await middleware(state, (s) => pages(s));
  console.log(state.response === response); // true
  ```

- [[ref]]([ref]) [`0f10bfe`]([ref]) Thanks a contributor! - Adds `Fetchable` type export for typing the advanced routing entrypoint

  ```ts
  import type { Fetchable } from 'astro';

  export default {
    async fetch(request) {
      return new Response('ok');
    },
  } satisfies Fetchable;
  ```

- [[ref]]([ref]) [`4a5a077`]([ref]) Thanks a contributor! - Suppresses `[WARN] Vite warning: unused imports from "@astrojs/internal-helpers/remote"` during prerender builds. The package is now bundled alongside `astro` in the prerender environment, matching how it is handled in the SSR environment.

- [[ref]]([ref]) [`b6ee23d`]([ref]) Thanks a contributor! - Fixes styles from Markdoc/MDX custom components not being extracted to `<head>` in the dev server when using the Cloudflare adapter with `prerenderEnvironment: 'node'` and rendering content through a wrapper component.

- [[ref]]([ref]) [`904d19a`]([ref]) Thanks a contributor! - Fixes Astro action requests failing in `astro dev` when using the Cloudflare adapter with `prerenderEnvironment: 'node'` alongside a prerendered catch-all route such as `[...page].astro`.

  Actions and other SSR POST endpoints now continue to work in dev instead of returning an HTTP 500 error.

- [[ref]]([ref]) [`3495ce4`]([ref]) Thanks a contributor! - Fix `Map` and `Set` instances saved in a content collection being broken when retrieving entries.

- [[ref]]([ref]) [`fca1c32`]([ref]) Thanks a contributor! - Fixes `entry.data` type inference when a live collection is configured without a schema.

- [[ref]]([ref]) [`03b8f7f`]([ref]) Thanks a contributor! - Updates `typescript` to v6. No changes are needed from users.

- [[ref]]([ref]) [`c22770a`]([ref]) Thanks a contributor! - Fixes an issue where SVG images with `width="0"` or `height="0"` incorrectly threw a `NoImageMetadata` error instead of being treated as valid dimensions.

## 6.3.3

### Patch Changes

- [[ref]]([ref]) [`bd84f33`]([ref]) Thanks a contributor! - Fixes a reflected XSS vulnerability where slot names on hydrated components were not HTML-escaped in SSR output

## 6.3.2

### Patch Changes

- [[ref]]([ref]) [`11d4592`]([ref]) Thanks a contributor! - Fixes a regression where `Astro.cache` was `undefined` when `experimental.cache` was not configured.

  The previous documented behavior is for `Astro.cache` to always be defined as a no-op shim: `cache.set()` warns once, `cache.invalidate()` throws and `cache.enabled` can be used to gate. This allows library and user code can call cache methods without conditional checks. The cache provider registration was being gated at the call site on `experimental.cache` being configured, which meant the disabled shim branch inside the provider was unreachable and the `Astro.cache` getter was never attached to the context.

- [[ref]]([ref]) [`0f0a4ce`]([ref]) Thanks a contributor! - Fixes `HTMLElement is not defined` error during HMR when using components with client-side scripts (e.g. Starlight `<Tabs>`) and the Cloudflare adapter

- [[ref]]([ref]) [`07529ec`]([ref]) Thanks a contributor! - Fixes non-prerendered routes failing when a dynamic prerendered route exists in the same project with `prerenderEnvironment: 'node'`

- [[ref]]([ref]) [`272185b`]([ref]) Thanks a contributor! - Fixes a bug where the Astro compiler wasn't freed at the end of the build. After the fix, the memory used by the compiler is now correctly freed at the end of the build.

- [[ref]]([ref]) [`d365c97`]([ref]) Thanks a contributor! - Tightens `isRemotePath()` to reject control characters after a leading slash and fixes the dev image endpoint origin check

- [[ref]]([ref]) [`889e748`]([ref]) Thanks a contributor! - Improve validation messages for `security.csp.directives` when `script-src` or `style-src` are incorrectly placed in the `directives` array.

- [[ref]]([ref]) [`772f13a`]([ref]) Thanks a contributor! - Fixes `assetsPrefix` not being available on `build` from `astro:config/server`.

- [[ref]]([ref]) [`f38dec7`]([ref]) Thanks a contributor! - Rejects double-encoded URL paths with a 400 response instead of silently falling back to partial decoding

- [[ref]]([ref]) [`38bcb25`]([ref]) Thanks a contributor! - Fixes `&` characters appearing as raw entity strings (e.g. `&#38;`) in `<meta>` tags when viewed in link previews or raw HTML.

- Updated dependencies [[`d365c97`]([ref]), [`9256345`]([ref])]:
  - @astrojs/internal-helpers@0.9.1
  - @astrojs/markdown-remark@7.1.2

## 6.3.1

### Patch Changes

- [[ref]]([ref]) [`15fbc41`]([ref]) Thanks a contributor! - Fixes local images returning 404 on non-prerendered pages when using the generic image endpoint

## 6.3.0

### Minor Changes

- [[ref]]([ref]) [`d69f858`]([ref]) Thanks a contributor! - Adds a new `experimental.advancedRouting` option that lets you take full control of Astro's request handling pipeline by creating a `src/app.ts` file in your project.

  Today, Astro handles every incoming request through a fixed internal pipeline: trailing slash normalization, redirects, actions, middleware, page rendering, i18n, and so on. That pipeline works great for most sites, but as projects grow you often want to run your own logic _between_ those steps — an auth check before rendering, a rate limiter before actions, custom logging around the whole stack. Advanced routing gives you that control.

  When enabled, Astro looks for a `src/app.ts` file in your project. If it finds one, that file becomes the entrypoint for all server-rendered requests. You compose the pipeline yourself using the handlers Astro provides, and you can slot your own logic anywhere in the chain.

  #### Enabling advanced routing

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      advancedRouting: true,
    },
  });
  ```

  #### Two ways to build your pipeline

  Astro ships two entrypoints for advanced routing: `astro/fetch` and `astro/hono`.

  **`astro/fetch`** is a low-level, framework-free API built on the Web Fetch standard. You create a `FetchState` from the incoming request, then call handler functions in sequence. Each handler takes the state, does its work, and returns a `Response` (or `undefined` to pass through). This is the core primitive that everything else is built on:

  ```ts
  // src/app.ts
  import {
    FetchState,
    trailingSlash,
    redirects,
    actions,
    middleware,
    pages,
    i18n,
  } from 'astro/fetch';

  export default {
    async fetch(request: Request) {
      const state = new FetchState(request);

      // Early exits — these return a Response only when they apply.
      const slash = trailingSlash(state);
      if (slash) return slash;

      const redirect = redirects(state);
      if (redirect) return redirect;

      const action = await actions(state);
      if (action) return action;

      // Middleware wraps page rendering; i18n post-processes the response.
      const response = await middleware(state, () => pages(state));
      return i18n(state, response);
    },
  };
  ```

  **`astro/hono`** wraps the same handlers as [Hono](https://hono.dev) middleware, so you can mix Astro's pipeline with Hono's ecosystem of middleware (logger, CORS, JWT, rate limiting, etc.) using the `app.use()` pattern you already know:

  ```ts
  // src/app.ts
  import { Hono } from 'hono';
  import { getCookie } from 'hono/cookie';
  import { logger } from 'hono/logger';
  import { actions, middleware, pages, i18n } from 'astro/hono';

  const app = new Hono();

  app.use(logger());

  // Auth gate — only runs for /dashboard routes.
  app.use('/dashboard/*', async (c, next) => {
    const session = getCookie(c, 'session');
    if (!session) return c.redirect('/login');
    return next();
  });

  app.use(actions());
  app.use(middleware());
  app.use(pages());
  app.use(i18n());

  export default app;
  ```

  Both approaches give you the same power — pick whichever fits your project. If you don't need a framework, `astro/fetch` keeps things minimal. If you want a rich middleware ecosystem, `astro/hono` gets you there with one import.

  For more information on enabling and using this feature in your project, see the [experimental advanced routing docs](https://docs.astro.build/en/reference/experimental-flags/advanced-routing/). To give feedback, or to keep up with its development, see the [advanced routing RFC](https://github.com/withastro/roadmap/blob/advanced-routing-stage-3/proposals/0056-advanced-routing.md) for more information and discussion.

- [[ref]]([ref]) [`d69f858`]([ref]) Thanks a contributor! - Adds a `consume()` instance method to `AstroCookies`. This method marks the cookies as consumed and returns the `Set-Cookie` header values. After consumption, any subsequent `set()` calls will log a warning, since the headers have already been sent.

  Previously this was only available as a static method `AstroCookies.consume(cookies)`. The static method is now deprecated but kept for backward compatibility with existing adapters.

- [[ref]]([ref]) [`ba2d2e3`]([ref]) Thanks a contributor! - Add retry and error event handling for `astro-island` hydration import failures to reduce unrecoverable hydration errors on transient network failures.

- [[ref]]([ref]) [`885cd31`]([ref]) Thanks a contributor! - Adds a new `image.dangerouslyProcessSVG` flag to optionally enable processing SVG inputs. For security reasons, Astro will no longer rasterizes SVG image sources by default in its default image service and endpoint.

  Set `image.dangerouslyProcessSVG: true` to opt back into processing SVG inputs.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    // ...
    image: {
      dangerouslyProcessSVG: true,
    },
  });
  ```

  Note that this is a breaking change for users who were previously relying on Astro's default image service to rasterize SVG inputs, but it is a necessary change to improve security and prevent potential vulnerabilities.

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

- [[ref]]([ref]) [`9c6efc5`]([ref]) Thanks a contributor! - Escapes interpolated values in the dev server redirect HTML template, consistent with how the 404 template already handles them

- [[ref]]([ref]) [`78f305e`]([ref]) Thanks a contributor! - Fixes `z.array(z.boolean())` in form actions incorrectly coercing the string `"false"` to `true`. Boolean array elements now use the same `'true'`/`'false'` string comparison as single `z.boolean()` fields, so submitting `["false", "true", "false"]` correctly parses as `[false, true, false]`.

- [[ref]]([ref]) [`12a03f2`]([ref]) Thanks a contributor! - Fixes deleted content collection entries persisting in `getCollection()` results during dev

- [[ref]]([ref]) [`ce9b25c`]([ref]) Thanks a contributor! - Fixes `pushDirective` in the CSP runtime duplicating the new directive once per existing non-matching directive. Calling `insertDirective()` (or otherwise pushing a directive whose name is not yet in the list) now appends it exactly once, and a directive that merges with a later existing entry no longer leaves an unmerged copy behind.

- [[ref]]([ref]) [`94e4b7c`]([ref]) Thanks a contributor! - Fixes `Astro.preferredLocale` returning the wrong value when `i18n.locales` mixes object-form entries (`{ path, codes }`) with string entries that normalize to the same locale. The first matching code in the configured `locales` order is now selected, matching the documented behavior.

- [[ref]]([ref]) [`cce20f7`]([ref]) Thanks a contributor! - Uses a consistent generic error message in the image endpoint across all adapters

- [[ref]]([ref]) [`f54be80`]([ref]) Thanks a contributor! - Fixes a bug where SSR responses in `astro dev` could crash with `TypeError: this.logger.flush is not a function`.

- [[ref]]([ref]) [`3740b24`]([ref]) Thanks a contributor! - Fixes an outdated code snippet in the documentation for session storage configuration.

- Updated dependencies [[`354e231`]([ref])]:
  - @astrojs/telemetry@3.3.2

## 6.2.2

### Patch Changes

- [[ref]]([ref]) [`00f48ee`]([ref]) Thanks a contributor! - Fixes head metadata propagation in dev for adapters that load modules in the `prerender` Vite environment, such as `@astrojs/cloudflare`. The `astro:head-metadata` plugin previously only tracked the `ssr` environment, so `maybeRenderHead()` could fire inside an unrelated component's `<template>` element, trapping subsequent hoisted `<style>` blocks.

- [[ref]]([ref]) [`778865f`]([ref]) Thanks a contributor! - Fixes build crash when processing animated AVIF images. Sharp now gracefully passes through unsupported image formats instead of crashing during the build.

- [[ref]]([ref]) [`7214d3e`]([ref]) Thanks a contributor! - Fixes scoped styles applying to the wrong element when `vite.css.transformer` is set to `'lightningcss'` and a selector uses a nested `&` inside `:where(...)`, such as Tailwind v4's `space-x-*`, `space-y-*`, and `divide-*` utilities.

- [[ref]]([ref]) [`9ac96b4`]([ref]) Thanks a contributor! - Fixes `data-astro-prefetch="tap"` not triggering when clicking nested elements (e.g. `<span>`, `<img>`, `<svg>`) inside an anchor tag.

- [[ref]]([ref]) [`1e70d18`]([ref]) Thanks a contributor! - Fix `<style>` compilation failure when importing Astro components via tsconfig path aliases

- [[ref]]([ref]) [`1cd6650`]([ref]) Thanks a contributor! - Fixed a regression where `.html` was unexpectedly stripped from dynamic route parameters on non-page routes (`.ts` endpoints and redirects). This caused endpoints like `/some/[...id].ts` returning `id: 'file.html'` on `getStaticPaths` to not serve that file because the generated route (`/some/file.html`) would get matched as `id: file` that is not part of the list returned by `getStaticPaths`.

- [[ref]]([ref]) [`559c0fd`]([ref]) Thanks a contributor! - Fix CSS traversal boundaries so pages with `export const partial = true` still contribute styles when imported as components by other pages.

- [[ref]]([ref]) [`17f1867`]([ref]) Thanks a contributor! - Fixes an issue where the index route would return a 404 error when using a custom `base` path combined with `trailingSlash: 'never'`. This ensures that the home page and internal rewrites are correctly matched under these configurations.

- [[ref]]([ref]) [`280ec88`]([ref]) Thanks a contributor! - Fixes an issue where `i18n.fallback` pages with `fallbackType: 'rewrite'` were emitted with empty bodies during `astro build`.

- [[ref]]([ref]) [`7959798`]([ref]) Thanks a contributor! - Fixes session persistence when `session.delete()` is the first mutation in a request (no prior `get`, `set`, `has`, or `keys`). The session was marked dirty in memory, but persistence skipped the save because `#data` stayed `undefined`, so the backing store could still return the deleted key on the next request.

- [[ref]]([ref]) [`86fd80d`]([ref]) Thanks a contributor! - Prevents script deduplication state from being consumed while rendering inert `<template>` contexts.

- [[ref]]([ref]) [`e59c637`]([ref]) Thanks a contributor! - Skips session storage reads when no session cookie is present. Previously, calling `session.get()` on a request without a session cookie would initialize the storage driver and make a read that was guaranteed to miss. On network-backed drivers this added latency and resource usage to every anonymous request.

- [[ref]]([ref]) [`6ab0b3c`]([ref]) Thanks a contributor! - Removes inline CSS for prerendered routes from the SSR manifest. The static HTML on disk already inlines those styles, and the SSR worker never renders prerendered routes, so the data was dead weight. Builds with many prerendered routes and `build.inlineStylesheets: "always"` (or `"auto"` with small stylesheets) will see a smaller SSR entry chunk, which reduces cold-start parse time on platforms like Cloudflare Workers.

- [[ref]]([ref]) [`d3d3557`]([ref]) Thanks a contributor! - Fix conditional named slot callbacks receiving arguments from `Astro.slots.render()`.

- [[ref]]([ref]) [`c6b068e`]([ref]) Thanks a contributor! - Fixes the `position` prop on `<Image />` and `<Picture />` components to correctly apply `object-position` styles

- [[ref]]([ref]) [`d14f47c`]([ref]) Thanks a contributor! - Fix `defineLiveCollection()` so `LiveLoader` data types declared as interfaces are accepted.

## 6.2.1

### Patch Changes

- [[ref]]([ref]) [`76db01d`]([ref]) Thanks a contributor! - Fixes config validation for omitted `integrations` fields with newer Zod versions.

- [[ref]]([ref]) [`7df0fe4`]([ref]) Thanks a contributor! - Fixed an issue where a warning was displayed when the `server` property was missing during config validation, even though it is not required.

- [[ref]]([ref]) [`5cf6c51`]([ref]) Thanks a contributor! - Fixes compatibility with Zod 4.4.0 for the `server` config property and error formatting

## 6.2.0

### Minor Changes

- [[ref]]([ref]) [`fe58071`]([ref]) Thanks a contributor! - Adds a `waitUntil` option to the `RenderOptions` so that adapters can forward runtime background-task hooks to Astro.

  When provided by an adapter, runtime cache providers receive `context.waitUntil` in
  `CacheProvider.onRequest()`, which allows background cache work such as stale-while-revalidate
  without blocking the response. The Cloudflare adapter now forwards
  `ExecutionContext.waitUntil` to this API.

- [[ref]]([ref]) [`a49637a`]([ref]) Thanks a contributor! - Ensures that `server.allowedHosts` (and `vite.preview.allowedHosts`) configuration is respected when using `astro preview` with the `@astrojs/cloudflare` adapter. This improves security by preventing DNS rebinding attacks when previewing Cloudflare builds locally.

- [[ref]]([ref]) [`4108ec1`]([ref]) Thanks a contributor! - Adds support for a new `'jsx'` value for the `compressHTML` option. When set, whitespace is stripped using JSX whitespace rules instead of the default HTML compression strategy.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    compressHTML: 'jsx',
  });
  ```

  In JSX, whitespaces never matter, as such, no amount of indentation, or newlines will not affect the rendered output. For instance, the following code:

  ```jsx
  <div>
    <span>foo</span>
    <span>bar</span>
  </div>
  ```

  will be rendered as `foobar`, whereas with HTML whitespace rules, a space would be present between the words due to the newline and indentation between the tags.

- [[ref]]([ref]) [`28fb3e1`]([ref]) Thanks a contributor! - Adds experimental support for configurable log handlers.

  This experimental feature provides better control over Astro's logging infrastructure by allowing users to replace the default console output with custom logging implementations (e.g., structured JSON). This is particularly useful for users using on-demand rendering and wishing to connect their log aggregation services, such as Kibana, Logstash, CloudWatch, Grafana, or Loki.

  By default, Astro provides three built-in log handlers (`json`, `node`, and `console`), but you can also create your own.

  #### JSON logging

  JSON logging can be enabled via the CLI for the `build`, `dev`, and `sync` commands using the `experimentalJson` flag:

  ```js
  // astro.config.mjs
  import { defineConfig, logHandlers } from 'astro/config';

  export default defineConfig({
    experimental: {
      logger: logHandlers.json({
        pretty: true,
        level: 'warn',
      }),
    },
  });
  ```

  #### Custom logger

  You can also create your own custom logger by implementing the correct interface:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      logger: {
        entrypoint: '@org/custom-logger',
      },
    },
  });
  ```

  ```ts
  // @org/custom-logger.js
  import type { AstroLoggerDestination, AstroLoggerMessage } from 'astro';
  import { matchesLevel } from 'astor/logger';

  function customLogger(level = 'info'): AstroLoggerDestination {
    return {
      write(message: AstroLoggerMessage) {
        if (matchesLevel(message.level, level)) {
          // write message somewhere
        }
      },
    };
  }

  export default customLogger;
  ```

  For more information on enabling and using this feature in your project, see the [Experimental Logger docs](https://docs.astro.build/en/reference/experimental-flags/logger/).

  For a complete overview and to give feedback on this experimental API, see the [Custom logger RFC](https://github.com/withastro/roadmap/blob/logger/proposals/0059-custom-logger.md).

- [[ref]]([ref]) [`0f7c3c8`]([ref]) Thanks a contributor! - Adds an experimental flag `svgOptimizer` that enables automatic optimization of your SVG components using the provided optimizer. This supersedes the `svgo` experimental flag, which is now removed.

  When enabled, your imported SVG files used as components will be optimized for smaller file sizes and better performance while maintaining visual quality. This can significantly reduce the size of your SVG assets by removing unnecessary metadata, comments, and redundant code.

  Astro ships with a [SVGO](https://svgo.dev/) based optimizer, but any can be used.

  To enable this feature, add the experimental flag in your Astro config and remove `svgo` if it was enabled:

  ```diff
  // astro.config.mjs
  -import { defineConfig } from "astro/config";
  +import { defineConfig, svgoOptimizer } from "astro/config";

  export default defineConfig({
  +  experimental: {
  +    svgOptimizer: svgoOptimizer()
  -    svgo: true
  +  }
  });
  ```

  For more information on enabling and using this feature in your project, see the [experimental SVG optimization docs](https://docs.astro.build/en/reference/experimental-flags/svg-optimization/).

- [[ref]]([ref]) [`f6f8e80`]([ref]) Thanks a contributor! - Adds a new `experimental_getFontFileURL()` method to resolve font file URLs when using the Fonts API

  The `fontData` object exported from `astro:assets` was introduced to provide low-level access to font family data for advanced usage. One of the goals of this API was to be able to resolve buffers using URLs. However, it turned out to be impractical, especially during prerendering.

  Astro now exports a new `experimental_getFontFileURL()` helper function from `astro:assets` to resolve font file URLs from `fontData`. For example, when using [satori](https://github.com/vercel/satori) to generate Open Graph images:

  ```diff
  // src/pages/og.png.ts

  import type { APIRoute } from "astro";
  -import { fontData } from "astro:assets";
  +import { fontData, experimental_getFontFileURL } from "astro:assets";
  -import { outDir } from "astro:config/server";
  -import { readFile } from "node:fs/promises";
  import satori from "satori";
  import { html } from "satori-html";
  import sharp from "sharp";

  export const GET: APIRoute = async (context) => {
    const fontPath = fontData["--font-roboto"][0]?.src[0]?.url;

    if (fontPath === undefined) {
      throw new Error("Cannot find the font path.");
    }

  -  const data = import.meta.env.DEV
  -    ? await fetch(new URL(fontPath, context.url.origin)).then(async (res) => res.arrayBuffer())
  -    : await readFile(new URL(`.${fontPath}`, outDir));
  +  const url = experimental_getFontFileURL(fontPath, context.url);
  +  const data = await fetch(url).then((res) => res.arrayBuffer());

    const svg = await satori(
      html`<div style="color: black;">hello, world</div>`,
      {
        width: 600,
        height: 400,
        fonts: [
          {
            name: "Roboto",
            data,
            weight: 400,
            style: "normal",
          },
        ],
      },
    );

    const pngBuffer = await sharp(Buffer.from(svg))
      .resize(600, 400)
      .png()
      .toBuffer();

    return new Response(new Uint8Array(pngBuffer), {
      headers: {
        "Content-Type": "image/png",
      },
    });
  };
  ```

  See the [Fonts API documentation](https://docs.astro.build/en/guides/fonts/#accessing-font-data-programmatically) for more information.

### Patch Changes

- [[ref]]([ref]) [`8812382`]([ref]) Thanks a contributor! - Prevents script deduplication inside `<template>` elements

## 6.1.10

### Patch Changes

- [[ref]]([ref]) [`1058428`]([ref]) Thanks a contributor! - Fixes a spurious `[WARN] [content] Content config not loaded` warning during `astro dev` for projects that don't use content collections

- [[ref]]([ref]) [`3d82220`]([ref]) Thanks a contributor! - Hardens server island encryption to prevent encrypted data from one island component being replayed against a different one

- [[ref]]([ref]) [`152700e`]([ref]) Thanks a contributor! - Fixes a spurious 404 request for a dev toolbar sourcemap during `astro dev` caused by the browser mis-resolving a relative `sourceMappingURL` from the `/@id/` URL prefix

- [[ref]]([ref]) [`1bcb43b`]([ref]) Thanks a contributor! - Fixes an unnecessary full page reload on first navigation during dev

## 6.1.9

### Patch Changes

- [[ref]]([ref]) [`99464ed`]([ref]) Thanks a contributor! - Updates vite, picomatch, and unstorage to latest patch versions

- [[ref]]([ref]) [`a3951d7`]([ref]) Thanks a contributor! - Hardens `astro-island` export resolution and hydration error handling for malformed component metadata

- [[ref]]([ref]) [`e21de1d`]([ref]) Thanks a contributor! - Hardens Astro's error overlay and server logging paths to avoid unsafe HTML insertion and format-string interpolation

- [[ref]]([ref]) [`f3485c3`]([ref]) Thanks a contributor! - Hardens nested object and package metadata lookups to ignore prototype keys in content handling and project scaffolding

- [[ref]]([ref]) [`a002540`]([ref]) Thanks a contributor! - Fixes an issue where i18n domains would return 404 when `trailingSlash` is set to `never`.

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0
  - @astrojs/markdown-remark@7.1.1

## 6.1.8

### Patch Changes

- [[ref]]([ref]) [`a6866a7`]([ref]) Thanks a contributor! - Fixes an issue where build output files could contain special characters (`!`, `~`, `{`, `}`) in their names, causing deploy failures on platforms like Netlify.

- [[ref]]([ref]) [`217c5b3`]([ref]) Thanks a contributor! - Slightly improved the performance of the dev server by caching the internal crawling of the dependencies of a project.

- [[ref]]([ref]) [`7d26cd7`]([ref]) Thanks a contributor! - Fixes a bug where emitted assets during a client build would contain always fresh, new hashes in their name. Now the build should be more stable.

- [[ref]]([ref]) [`d012bfe`]([ref]) Thanks a contributor! - Fixes a bug where `allowedDomains` weren't correctly propagated when using the development server.

- [[ref]]([ref]) [`5a84551`]([ref]) Thanks a contributor! - Improves Vue scoped style handling in DEV mode during client router navigation.

- [[ref]]([ref]) [`d012bfe`]([ref]) Thanks a contributor! - Adds tests to verify settings are properly propagated when using the development server.

- [[ref]]([ref]) [`5b0fdaa`]([ref]) Thanks a contributor! - Fixes build errors on platforms with skew protection enabled (e.g. Vercel, Netlify) for inter-chunk Javascript using dynamic imports

- Updated dependencies [[`e0b240e`]([ref])]:
  - @astrojs/telemetry@3.3.1

## 6.1.7

### Patch Changes

- [[ref]]([ref]) [`c62516b`]([ref]) Thanks a contributor! - Fixes a bug where remote image dimensions were not validated during static builds on Netlify.

- [[ref]]([ref]) [`94048f2`]([ref]) Thanks a contributor! - Fixes `--port` flag being ignored after a Vite-triggered server restart (e.g. when a `.env` file changes)

- [[ref]]([ref]) [`0fcd04c`]([ref]) Thanks a contributor! - Fixes the `/_image` endpoint accepting an arbitrary `f=svg` query parameter and serving non-SVG content as `image/svg+xml`. The endpoint now validates that the source is actually SVG before honoring `f=svg`, matching the same guard already enforced on the `<Image>` component path.

## 6.1.6

### Patch Changes

- [[ref]]([ref]) [`b5c2fba`]([ref]) Thanks a contributor! - Fixes Actions failing with `ActionsWithoutServerOutputError` when using `output: 'static'` with an adapter

- [[ref]]([ref]) [`b06eabf`]([ref]) Thanks a contributor! - Improves handling of special characters in inline `<script>` content

- [[ref]]([ref]) [`bb4586a`]([ref]) Thanks a contributor! - Fixes SCSS and CSS module file changes triggering a full page reload instead of hot-updating styles in place during development

## 6.1.5

### Patch Changes

- [[ref]]([ref]) [`5bcd03c`]([ref]) Thanks a contributor! - Fixes a build error that occurred when a pre-rendered page used the `<Picture>` component and another page called `render()` on content collection entries.

- [[ref]]([ref]) [`7c65c04`]([ref]) Thanks a contributor! - Fixes sync content inside `<Fragment>` not streaming to the browser until all async sibling expressions have resolved.

- [[ref]]([ref]) [`686c312`]([ref]) Thanks a contributor! - Revives UnoCSS in dev mode when used with the client router.

  This change partly reverts [[ref]]([ref]), which in hindsight turned out to be too general. Instead of automatically persisting all style sheets, we now do this only for styles from Vue components.

- [[ref]]([ref]) [`79d86b8`]([ref]) Thanks a contributor! - Uses today’s date for Cloudflare `compatibility_date` in `astro add cloudflare`

  When creating new projects, `astro add cloudflare` now sets `compatibility_date` to the current date. Previously, this date was resolved from locally installed packages, which could be unreliable in some package manager environments. Using today’s date is simpler and more reliable across environments, and is supported by [`workerd`]([ref]).

- [[ref]]([ref]) [`34df955`]([ref]) Thanks a contributor! - Removed `dlv` dependency

## 6.1.4

### Patch Changes

- [[ref]]([ref]) [`21f9fe2`]([ref]) Thanks a contributor! - Remove unused re-exports from assets/utils barrel file to fix Vite build warning

- [[ref]]([ref]) [`6d5469e`]([ref]) Thanks a contributor! - Fixes `Expected 'miniflare' to be defined` errors and 404 responses in dev mode when using the Cloudflare adapter and the config file changes. Instead of creating a brand new Vite server on config changes, Astro now performs a Vite in-place restart, allowing the Cloudflare adapter to reuse its existing miniflare instance across restarts.

- [[ref]]([ref]) [`7610ba4`]([ref]) Thanks a contributor! - Fixes pages with dots in their filenames (e.g. `hello.world.astro`) returning 404 when accessed with a trailing slash in the dev server. The `trailingSlashForPath` function now only forces `trailingSlash: 'never'` for endpoints with file extensions, allowing pages to correctly respect the user's `trailingSlash` config.

- [[ref]]([ref]) [`23425e2`]([ref]) Thanks a contributor! - Fixes `trailingSlash: "always"` producing redirect HTML instead of the actual response for extensionless endpoints during static builds

## 6.1.3

### Patch Changes

- [[ref]]([ref]) [`b51f297`]([ref]) Thanks a contributor! - Fixes a dev rendering issue with the Cloudflare adapter where head metadata could be missing and dev CSS/scripts could be injected in the wrong place

- [[ref]]([ref]) [`de669f0`]([ref]) Thanks a contributor! - Fixes skew protection query parameters not being appended to inter-chunk JavaScript imports in client bundles, which could cause version mismatches during rolling deployments on Vercel

- [[ref]]([ref]) [`a0a49e9`]([ref]) Thanks a contributor! - Fixes an issue where HMR would not trigger when modifying files while using @astrojs/cloudflare with prerenderEnvironment: 'node' enabled.

- [[ref]]([ref]) [`7454854`]([ref]) Thanks a contributor! - Fixes HTML content being incorrectly escaped as plain text when rendering a MDX component using the `AstroContainer` APIs.

- [[ref]]([ref]) [`12602a9`]([ref]) Thanks a contributor! - Fixes a bug where page-level CSS could leak between unrelated pages when traversing style parents across top-level route boundaries

- [[ref]]([ref]) [`a7e7567`]([ref]) Thanks a contributor! - Fixes SSR builds failing with "No matching renderer found" when a project only has injected routes and no `src/pages/` directory

## 6.1.2

### Patch Changes

- [[ref]]([ref]) [`47a394d`]([ref]) Thanks a contributor! - Fixes `astro preview` ignoring `vite.preview.allowedHosts` set in `astro.config.mjs`

- [[ref]]([ref]) [`711f837`]([ref]) Thanks a contributor! - Fixes catch-all routes incorrectly intercepting requests for static assets when using the `@astrojs/node` adapter in middleware mode.

- [[ref]]([ref]) [`a60cbb6`]([ref]) Thanks a contributor! - Fix Zod v4 validation error formatting to show human-readable messages instead of raw JSON

## 6.1.1

### Patch Changes

- [[ref]]([ref]) [`23d60de`]([ref]) Thanks a contributor! - Fix dev toolbar audit crash when encountering the `image` ARIA role

- [[ref]]([ref]) [`999c875`]([ref]) Thanks a contributor! - Fixes an issue with the client router where Vue's `:deep()` notation was ignored in dev mode.

## 6.1.0

### Minor Changes

- [[ref]]([ref]) [`a5e7232`]([ref]) Thanks a contributor! - Allows setting codec-specific defaults for Astro's built-in Sharp image service via `image.service.config`.

  You can now configure encoder-level options such as `jpeg.mozjpeg`, `webp.effort`, `webp.alphaQuality`, `avif.effort`, `avif.chromaSubsampling`, and `png.compressionLevel` when using `astro/assets/services/sharp` for compile-time image generation.

  These settings apply as defaults for the built-in Sharp pipeline, while per-image `quality` still takes precedence when set on `<Image />`, `<Picture />`, or `getImage()`.

- [[ref]]([ref]) [`babf57f`]([ref]) Thanks a contributor! - Adds `fallbackRoutes` to the `IntegrationResolvedRoute` type, exposing i18n fallback routes to integrations via the `astro:routes:resolved` hook for projects using `fallbackType: 'rewrite'`.

  This allows integrations such as the sitemap integration to properly include generated fallback routes in their output.

  ```js
  {
    'astro:routes:resolved': ({ routes }) => {
      for (const route of routes) {
        for (const fallback of route.fallbackRoutes) {
          console.log(fallback.pathname) // e.g. /fr/about/
        }
      }
    }
  }
  ```

- [[ref]]([ref]) [`10a1a5a`]([ref]) Thanks a contributor! - Adds support for advanced configuration of SmartyPants in Markdown.

  You can now pass an options object to `markdown.smartypants` in your Astro configuration to fine-tune how punctuation, dashes, and quotes are transformed.

  This is helpful for projects that require specific typographic standards, such as "oldschool" dash handling or localized quotation marks.

  ```js
  // astro.config.mjs
  export default defineConfig({
    markdown: {
      smartypants: {
        backticks: 'all',
        dashes: 'oldschool',
        ellipses: 'unspaced',
        openingQuotes: { double: '«', single: '‹' },
        closingQuotes: { double: '»', single: '›' },
        quotes: false,
      },
    },
  });
  ```

  See [the `retext-smartypants` options](https://github.com/retextjs/retext-smartypants?tab=readme-ov-file#fields) for more information.

### Patch Changes

- [[ref]]([ref]) [`a09f319`]([ref]) Thanks a contributor! - Instructs the client router to skip view transition animations when the browser is already providing its own visual transition, such as a swipe gesture.

- [[ref]]([ref]) [`ccecb8f`]([ref]) Thanks a contributor! - Fixes an issue where `client:only` components could have duplicate `client:component-path` attributes added in MDX in rare cases

- [[ref]]([ref]) [`44fc340`]([ref]) Thanks a contributor! - Fixes the `emitFile() is not supported in serve mode` warning that appears during `astro dev` when using integrations that inject before-hydration scripts (e.g. `@astrojs/react`)

- [[ref]]([ref]) [`31d733b`]([ref]) Thanks a contributor! - Fixes the dev toolbar a11y audit incorrectly classifying `menuitemradio` as a non-interactive ARIA role.

- [[ref]]([ref]) [`e80ac73`]([ref]) Thanks a contributor! - Fixes `experimental.queuedRendering` incorrectly escaping the HTML output of `.html` page files, causing the page content to render as plain text instead of HTML in the browser.

- [[ref]]([ref]) [`13b9d56`]([ref]) Thanks a contributor! - Fixes a dev server crash (`serverIslandNameMap.get is not a function`) that occurred when navigating to a page with `server:defer` after first visiting a page without one, when using `@astrojs/cloudflare`

- [[ref]]([ref]) [`336e086`]([ref]) Thanks a contributor! - Fixes Zod meta not correctly being rendered on top-level schema when converted into JSON Schema

- [[ref]]([ref]) [`d402485`]([ref]) Thanks a contributor! - Fixes `checkOrigin` CSRF protection in `astro dev` behind a TLS-terminating reverse proxy. The dev server now reads `X-Forwarded-Proto` (gated on `security.allowedDomains`, matching production behaviour) so the constructed request origin matches the `https://` origin the browser sends. Also ensures `security.allowedDomains` and `security.checkOrigin` are respected in dev.

- [[ref]]([ref]) [`ba58e0d`]([ref]) Thanks a contributor! - Updates the dependency `svgo` to the latest, to fix a security issue.

- [[ref]]([ref]) [`2dcd8d5`]([ref]) Thanks a contributor! - Fixes a case where fonts files would unecessarily be copied several times during the build

- [[ref]]([ref]) [`b089b90`]([ref]) Thanks a contributor! - Fix the `astro sync` error message when `getImage()` is called while loading content collections.

- [[ref]]([ref]) [`fa73fbb`]([ref]) Thanks a contributor! - Fixes a build error where using `astro:config/client` inside a `<script>` tag would cause Rollup to fail with "failed to resolve import `virtual:astro:routes` from `virtual:astro:manifest`"

- [[ref]]([ref]) [`f74465a`]([ref]) Thanks a contributor! - Fixes an issue with the development server, where changes to the middleware weren't picked, and it required a full restart of the server.

- [[ref]]([ref]) [`198d31b`]([ref]) Thanks a contributor! - Fixes a bug where the the role `image` was incorrectly reported by audit tool bar.

- [[ref]]([ref]) [`278828c`]([ref]) Thanks a contributor! - Fixes cached assets failing to revalidate due to redirect check mishandling Not Modified responses.

- [[ref]]([ref]) [`2c1ae85`]([ref]) Thanks a contributor! - Fixes a case where invalid URLs would be generated in development when using font families with an oblique `style` and angles

- [[ref]]([ref]) [`87fd6a4`]([ref]) Thanks a contributor! - Warns on dev server startup when Vite 8 is detected at the top level of the user's project, and automatically adds a `"overrides": { "vite": "^7" }` entry to `package.json` when running `astro add cloudflare`. This prevents a `require_dist is not a function` crash caused by a Vite version split between Astro (requires Vite 7) and packages like `@tailwindcss/vite` that hoist Vite 8.

- Updated dependencies [[`10a1a5a`]([ref])]:
  - @astrojs/markdown-remark@7.1.0

## 6.0.8

### Patch Changes

- [[ref]]([ref]) [`6d182fe`]([ref]) Thanks a contributor! - Fixes a bug where Astro Actions didn't properly support nested object properties, causing problems when users used zod functions such as `superRefine` or `discriminatedUnion`.

- [[ref]]([ref]) [`e752170`]([ref]) Thanks a contributor! - Fixes a dev server hang on the first request when using the Cloudflare adapter

- [[ref]]([ref]) [`1fddff7`]([ref]) Thanks a contributor! - Fixes `Astro.rewrite()` failing when the target path contains duplicate slashes (e.g. `//about`). The duplicate slashes are now collapsed before URL parsing, preventing them from being interpreted as a protocol-relative URL.

## 6.0.7

### Patch Changes

- [[ref]]([ref]) [`acce5e8`]([ref]) Thanks a contributor! - Fixes a build regression in projects with multiple frontend integrations where `server:defer` server islands could fail at runtime when all pages are prerendered.

- [[ref]]([ref]) [`c93b4a0`]([ref]) Thanks a contributor! - Fix styles from dynamically imported components not being injected on first dev server load.

- [[ref]]([ref]) [`3e7a9d5`]([ref]) Thanks a contributor! - Fixes `renderMarkdown` in custom content loaders not resolving images in markdown content. Images referenced in markdown processed by `renderMarkdown` are now correctly optimized, matching the behavior of the built-in `glob()` loader.

- [[ref]]([ref]) [`1e6017f`]([ref]) Thanks a contributor! - Fixes an issue where `Astro.currentLocale` would always be the default locale instead of the actual one when using a dynamic route like `[locale].astro` or `[locale]/index.astro`. It now resolves to the correct locale from the URL.

- [[ref]]([ref]) [`1e6017f`]([ref]) Thanks a contributor! - Fixes an issue where visiting an invalid locale URL (e.g. `/asdf/`) would show the content of a dynamic `[locale]` page with a 404 status code, instead of showing your custom 404 page. Now, the correct 404 page is rendered when the locale in the URL doesn't match any configured locale.

- [[ref]]([ref]) [`1d84020`]([ref]) Thanks a contributor! - Fixes Cloudflare dev server islands with `prerenderEnvironment: 'node'` by sharing the serialized manifest encryption key across dev environments and routing server island requests through the SSR runtime.

- [[ref]]([ref]) [`9685e2d`]([ref]) Thanks a contributor! - Fixes an EventEmitter memory leak when serving static pages from Node.js middleware.

  When using the middleware handler, requests that were being passed on to Express / Fastify (e.g. static files / pre-rendered pages / etc.) weren't cleaning up socket listeners before calling `next()`, causing a memory leak warning. This fix makes sure to run the cleanup before calling `next()`.

## 6.0.6

### Patch Changes

- [[ref]]([ref]) [`2dca307`]([ref]) Thanks a contributor! - Fixes client hydration for components imported through Node.js subpath imports (`package.json#imports`, e.g. `#components/*`), for example when using the Cloudflare adapter in development.

- [[ref]]([ref]) [`6102ca2`]([ref]) Thanks a contributor! - Updates the `create astro` welcome message to highlight the graceful dev/preview server quit command rather than the kill process shortcut

- [[ref]]([ref]) [`7eddf22`]([ref]) Thanks a contributor! - fix(hmr): eagerly recompile on style-only change to prevent stale slots render

- [[ref]]([ref]) [`5201ed4`]([ref]) Thanks a contributor! - Fixes `InferLoaderSchema` type inference for content collections defined with a loader that includes a `schema`

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

- [[ref]]([ref]) [`a5e1acd`]([ref]) Thanks a contributor! - Fixes SSR dynamic routes with `.html` extension (e.g. `[slug].html.astro`) not working

- [[ref]]([ref]) [`d236245`]([ref]) Thanks a contributor! - Fixes an issue where HMR didn't correctly work on Windows when adding/changing/deleting routes in `pages/`.

- [[ref]]([ref]) [`98dfb61`]([ref]) Thanks a contributor! - Fix skew protection query params not being applied to island hydration `component-url` and `renderer-url`, and ensure query params are appended safely for asset URLs with existing search/hash parts.

- Updated dependencies []:
  - @astrojs/markdown-remark@7.0.1

## 6.0.5

### Patch Changes

- [[ref]]([ref]) [`b889231`]([ref]) Thanks a contributor! - Fix dev routing for `server:defer` islands when adapters opt into handling prerendered routes in Astro core. Server island requests are now treated as prerender-handler eligible so prerendered pages using `prerenderEnvironment: 'node'` can load island content without `400` errors.

- [[ref]]([ref]) [`765a887`]([ref]) Thanks a contributor! - Fixes `astro:actions` validation to check resolved routes, so projects using default static output with at least one `prerender = false` page or endpoint no longer fail during startup.

- [[ref]]([ref]) [`dcd2c8e`]([ref]) Thanks a contributor! - Avoid a `MaxListenersExceededWarning` during `astro dev` startup by increasing the shared Vite watcher listener limit when attaching content server listeners.

- [[ref]]([ref]) [`23d5244`]([ref]) Thanks a contributor! - Emit the `before-hydration` script chunk for the `client` Vite environment. The chunk was only emitted for `prerender` and `ssr` environments, causing a 404 when browsers tried to load it. This broke hydration for any integration using `injectScript('before-hydration', ...)`, including Lit SSR.

- [[ref]]([ref]) [`325901e`]([ref]) Thanks a contributor! - Fixes an issue where `<style>` tags inside SVG components weren't correctly tracked when enabling CSP.

- [[ref]]([ref]) [`c43ef8a`]([ref]) Thanks a contributor! - Ensure custom prerenderers are always torn down during build, even when `getStaticPaths()` throws.

- [[ref]]([ref]) [`1861fed`]([ref]) Thanks a contributor! - Fixes an issue where the build incorrectly leaked server entrypoint into the client environment, causing adapters to emit warnings during the build.

- [[ref]]([ref]) [`925252e`]([ref]) Thanks a contributor! - Fix a bug where `server:defer` could fail at runtime in prerendered pages for some adapters (including Cloudflare), causing errors like `serverIslandMap?.get is not a function`.

- [[ref]]([ref]) [`07c1002`]([ref]) Thanks a contributor! - Fixes JSON schema generation for content collection schemas that have differences between their input and output shapes.

- [[ref]]([ref]) [`759f946`]([ref]) Thanks a contributor! - Fix `Astro.url.pathname` for the root page when using `build.format: "file"` so it resolves to `/index.html` instead of `/.html` during builds.

## 6.0.4

### Patch Changes

- [[ref]]([ref]) [`920f10b`]([ref]) Thanks a contributor! - Prebundle `astro/toolbar` in dev when custom dev toolbar apps are registered, preventing re-optimization reloads that can hide or break the toolbar.

- [[ref]]([ref]) [`f47ac53`]([ref]) Thanks a contributor! - Fixes `redirectToDefaultLocale` producing a protocol-relative URL (`//locale`) instead of an absolute path (`/locale`) when `base` is `'/'`.

- [[ref]]([ref]) [`e0042f7`]([ref]) Thanks a contributor! - Fixes server islands (`server:defer`) not working when only used in prerendered pages with `output: 'server'`.

- [[ref]]([ref]) [`35841ed`]([ref]) Thanks a contributor! - Fix a dev server bug where newly created pages could miss layout-imported CSS until restart.

- [[ref]]([ref]) [`ce0669d`]([ref]) Thanks a contributor! - Fixes a warning when using `prefetchAll`

- [[ref]]([ref]) [`58f1d63`]([ref]) Thanks a contributor! - Fixes a bug where a directory at the project root sharing the same name as a page route would cause the dev server to return a 404 instead of serving the page.

- [[ref]]([ref]) [`76b3a5e`]([ref]) Thanks a contributor! - Update the unknown file extension error hint to recommend `vite.resolve.noExternal`, which is the correct Vite 7 config key.

## 6.0.3

### Patch Changes

- [[ref]]([ref]) [`b2bd27b`]([ref]) Thanks a contributor! - Improves Astro core's dev environment handling for prerendered routes by ensuring route/CSS updates and prerender middleware behavior work correctly across both SSR and prerender environments.

  This enables integrations that use Astro's prerender dev environment (such as Cloudflare with `prerenderEnvironment: 'node'`) to get consistent route matching and HMR behavior during development.

- [[ref]]([ref]) [`1cdaf9f`]([ref]) Thanks a contributor! - Fixes a regression where the the routes emitted by the `astro:build:done` hook didn't have the `distURL` array correctly populated.

- [[ref]]([ref]) [`ca76ff1`]([ref]) Thanks a contributor! - Hardens server island POST endpoint validation to use own-property checks for improved consistency

## 6.0.2

### Patch Changes

- [[ref]]([ref]) [`95e12a2`]([ref]) Thanks a contributor! - Fixes `return;` syntax not working in the frontmatter correctly in certain contexts

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`a4c0d0b`]([ref]) Thanks a contributor! - Fixes `astro add` so the tsconfig preview shows the actual pending changes before confirmation

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`ece667a`]([ref]) Thanks a contributor! - Removes `entryPoints` on `astro:build:ssr` hook (Integration API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-entrypoints-on-astrobuildssr-hook-integration-api))

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Deprecates `loadManifest()` and `loadApp()` from `astro/app/node` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-loadmanifest-and-loadapp-from-astroappnode-adapter-api))

- [[ref]]([ref]) [`f361730`]([ref]) Thanks a contributor! - Removes session `test` driver - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-session-test-driver))

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the v6 beta Adapter API only**: renames `entryType` to `entrypointResolution` and updates possible values

  Astro 6 introduced a way to let adapters have more control over the entrypoint by passing `entryType: 'self'` to `setAdapter()`. However during beta development, the name was unclear and confusing.

  `entryType` is now renamed to `entrypointResolution` and its possible values are updated:
  - `legacy-dynamic` becomes `explicit`.
  - `self` becomes `auto`.

  If you are building an adapter with v6 beta and specifying `entryType`, update it:

  ```diff
  setAdapter({
      // ...
  -    entryType: 'legacy-dynamic'
  +    entrypointResolution: 'explicit'
  })

  setAdapter({
      // ...
  -    entryType: 'self'
  +    entrypointResolution: 'auto'
  })
  ```

- [[ref]]([ref]) [`861b9cc`]([ref]) Thanks a contributor! - Removes the deprecated `emitESMImage()` function - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-emitesmimage))

- [[ref]]([ref]) [`f361730`]([ref]) Thanks a contributor! - Deprecates session driver string signature - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-session-driver-string-signature))

- [[ref]]([ref]) [`8780ff2`]([ref]) Thanks a contributor! - Adds support for converting SVGs to raster images (PNGs, WebP, etc) to the default Sharp image service - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-svg-rasterization))

- [[ref]]([ref]) [`ece667a`]([ref]) Thanks a contributor! - Removes `routes` on `astro:build:done` hook (Integration API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-routes-on-astrobuilddone-hook-integration-api))

- [[ref]]([ref]) [`33d6146`]([ref]) Thanks a contributor! - Throws an error when `getImage()` from `astro:assets` is called on the client - ([v6 upgrade guidance](https://v6.docs.astro.build/en/guides/upgrade-to/v6/#changed-getimage-throws-when-called-on-the-client))

- [[ref]]([ref]) [`9fdfd4c`]([ref]) Thanks a contributor! - Removes the old `app.render()` signature (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-old-apprender-signature-adapter-api))

- [[ref]]([ref]) [`0ff51df`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Zod v4 for schema validation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#zod-4))

- [[ref]]([ref]) [`d7889f7`]([ref]) Thanks a contributor! - Updates how schema types are inferred for content loaders with schemas (Loader API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-schema-types-are-inferred-instead-of-generated-content-loader-api))

- [[ref]]([ref]) [`ada2808`]([ref]) Thanks a contributor! - Removes support for CommonJS config files - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-support-for-commonjs-config-files))

- [[ref]]([ref]) [`9fdfd4c`]([ref]) Thanks a contributor! - Removes `prefetch()` `with` option - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-prefetch-with-option))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Removes support for routes with percent-encoded percent signs (e.g. `%25`) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-percent-encoding-in-routes))

- [[ref]]([ref]) [`b1d87ec`]([ref]) Thanks a contributor! - Deprecates `Astro` in `getStaticPaths()` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-astro-in-getstaticpaths))

- [[ref]]([ref]) [`d7889f7`]([ref]) Thanks a contributor! - Removes the option to define dynamic schemas in content loaders as functions and adds a new equivalent `createSchema()` property (Loader API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-schema-function-signature-content-loader-api))

- [[ref]]([ref]) [`049da87`]([ref]) Thanks a contributor! - Updates trailing slash behavior of endpoint URLs - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-endpoints-with-a-file-extension-cannot-be-accessed-with-a-trailing-slash))

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`55a1a91`]([ref]) Thanks a contributor! - Deprecates `import.meta.env.ASSETS_PREFIX` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-importmetaenvassets_prefix))

- [[ref]]([ref]) [`669ca5b`]([ref]) Thanks a contributor! - Changes the values allowed in `params` returned by `getStaticPaths()` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-getstaticpaths-cannot-return-params-of-type-number))

- [[ref]]([ref]) [`1118ac4`]([ref]) Thanks a contributor! - Changes TypeScript configuration - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-typescript-configuration))

- [[ref]]([ref]) [`df6d2d7`]([ref]) Thanks a contributor! - Removes the previously deprecated `Astro.glob()` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-astroglob))

- [[ref]]([ref]) [`beddfeb`]([ref]) Thanks a contributor! - Removes the ability to render Astro components in Vitest client environments - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-astro-components-cannot-be-rendered-in-vitest-client-environments-container-api))

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - Deprecates `createExports()` and `start()` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-createexports-and-start-adapter-api))

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Deprecates `NodeApp` from `astro/app/node` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-nodeapp-from-astroappnode-adapter-api))

- [[ref]]([ref]) [`9fdfd4c`]([ref]) Thanks a contributor! - Removes the `handleForms` prop for the `<ClientRouter />` component - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-handleforms-prop-for-the-clientrouter--component))

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`7c55f80`]([ref]) Thanks a contributor! - Adds frontmatter parsing support to `renderMarkdown` in content loaders. When markdown content includes frontmatter, it is now extracted and available in `metadata.frontmatter`, and excluded from the HTML output. This makes `renderMarkdown` behave consistently with the `glob` loader.

  ```js
  const loader = {
    name: 'my-loader',
    load: async ({ store, renderMarkdown }) => {
      const content = `---
  title: My Post
  ---
  
  # Hello World
  `;
      const rendered = await renderMarkdown(content);
      // rendered.metadata.frontmatter is now { title: 'My Post' }
      // rendered.html contains only the content, not the frontmatter
    },
  };
  ```

- [[ref]]([ref]) [`c69c7de`]([ref]) Thanks a contributor! - Removes the deprecated `<ViewTransitions />` component - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-viewtransitions--component))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Removes `RouteData.generate` from the Integration API - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-routedatagenerate-adapter-api))

- [[ref]]([ref]) [`4f11510`]([ref]) Thanks a contributor! - Changes the default routing configuration value of `i18n.routing.redirectToDefaultLocale` from `true` to `false` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-i18nroutingredirecttodefaultlocale-default-value))

- [[ref]]([ref]) [`73e8232`]([ref]) Thanks a contributor! - Deprecates exposed `astro:transitions` internals - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-exposed-astrotransitions-internals))

- [[ref]]([ref]) [`6f19ecc`]([ref]) Thanks a contributor! - Updates dependency `shiki` to v4

  Check [Shiki's upgrade guide](https://shiki.style/blog/v4).

- [[ref]]([ref]) [`010f773`]([ref]) Thanks a contributor! - Removes the `setManifestData` method from `App` and `NodeApp` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-appsetmanifestdata-adapter-api))

- [[ref]]([ref]) [`25fe093`]([ref]) Thanks a contributor! - Removes `rewrite()` from Actions context - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-rewrite-from-actions-context))

- [[ref]]([ref]) [`170f64e`]([ref]) Thanks a contributor! - Removes the `experimental.failOnPrerenderConflict` flag and replaces it with a new configuration option `prerenderConflictBehavior` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

- [[ref]]([ref]) [`95a1969`]([ref]) Thanks a contributor! - Deprecates `astro:schema` and `z` from `astro:content` in favor of `astro/zod` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-astroschema-and-z-from-astrocontent))

- [[ref]]([ref]) [`8d43b1d`]([ref]) Thanks a contributor! - Removes exposed `astro:actions` internals - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-exposed-astroactions-internals))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Changes the shape of `SSRManifest` properties and adds several new required properties in the Adapter API - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-ssrmanifest-interface-structure-adapter-api))

- [[ref]]([ref]) [`f7c9365`]([ref]) Thanks a contributor! - Allows `Astro.csp` and `context.csp` to be undefined instead of throwing errors when `csp: true` is not configured

  When using the experimental Content Security Policy feature in Astro 5.x, `context.csp` was always defined but would throw if `experimental.csp` was not enabled in the Astro config.

  For the stable version of this API in Astro 6, `context.csp` can now be undefined if CSP is not enabled and its methods will never throw.

  #### What should I do?

  If you were using experimental CSP runtime utilities, you must now access methods conditionally:

  ```diff
  -Astro.csp.insertDirective("default-src 'self'");
  +Astro.csp?.insertDirective("default-src 'self'");
  ```

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

- [[ref]]([ref]) [`aedbbd8`]([ref]) Thanks a contributor! - Changes how styles of responsive images are emitted - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-how-responsive-image-styles-are-emitted))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Changes integration hooks and HMR access patterns in the Integration API - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-integration-hooks-and-hmr-access-patterns-integration-api))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Removes the unused `astro:ssr-manifest` virtual module - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-astrossr-manifest-virtual-module-integration-api))

- [[ref]]([ref]) [`6f67c6e`]([ref]) Thanks a contributor! - Updates `import.meta.env` values to always be inlined - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-importmetaenv-values-are-always-inlined))

- [[ref]]([ref]) [`36a461b`]([ref]) Thanks a contributor! - Updates `<script>` and `<style>` tags to render in the order they are defined - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-script-and-style-tags-are-rendered-in-the-order-they-are-defined))

- [[ref]]([ref]) [`3bda3ce`]([ref]) Thanks a contributor! - Removes legacy content collection support - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-legacy-content-collections))

### Minor Changes

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Adds new optional properties to `setAdapter()` for adapter entrypoint handling in the Adapter API

  **Changes:**
  - New optional properties:
    - `entryType?: 'self' | 'legacy-dynamic'` - determines if the adapter provides its own entrypoint (`'self'`) or if Astro constructs one (`'legacy-dynamic'`, default)

  **Migration:** Adapter authors can optionally add these properties to support custom dev entrypoints. If not specified, adapters will use the legacy behavior.

- [[ref]]([ref]) [`4e7f3e8`]([ref]) Thanks a contributor! - Updates the internal logic during SSR by providing additional metadata for UI framework integrations.

- [[ref]]([ref]) [`3928b87`]([ref]) Thanks a contributor! - Adds a new optional `getRemoteSize()` method to the Image Service API.

  Previously, `inferRemoteSize()` had a fixed implementation that fetched the entire image to determine its dimensions.
  With this new helper function that extends `inferRemoteSize()`, you can now override or extend how remote image metadata is retrieved.

  This enables use cases such as:
  - Caching: Storing image dimensions in a database or local cache to avoid redundant network requests.
  - Provider APIs: Using a specific image provider's API (like Cloudinary or Vercel) to get dimensions without downloading the file.

  For example, you can add a simple cache layer to your existing image service:

  ```js
  const cache = new Map();

  const myService = {
    ...baseService,
    async getRemoteSize(url, imageConfig) {
      if (cache.has(url)) return cache.get(url);

      const result = await baseService.getRemoteSize(url, imageConfig);
      cache.set(url, result);
      return result;
    },
  };
  ```

  See the [Image Services API reference documentation](https://docs.astro.build/en/reference/image-service-reference/#getremotesize) for more information.

- [[ref]]([ref]) [`a164c77`]([ref]) Thanks a contributor! - Updates the Integration API to add `setPrerenderer()` to the `astro:build:start` hook, allowing adapters to provide custom prerendering logic.

  The new API accepts either an `AstroPrerenderer` object directly, or a factory function that receives the default prerenderer:

  ```js
  'astro:build:start': ({ setPrerenderer }) => {
    setPrerenderer((defaultPrerenderer) => ({
      name: 'my-prerenderer',
      async setup() {
        // Optional: called once before prerendering starts
      },
      async getStaticPaths() {
        // Returns array of { pathname: string, route: RouteData }
        return defaultPrerenderer.getStaticPaths();
      },
      async render(request, { routeData }) {
        // request: Request
        // routeData: RouteData
        // Returns: Response
      },
      async teardown() {
        // Optional: called after all pages are prerendered
      }
    }));
  }
  ```

  Also adds the `astro:static-paths` virtual module, which exports a `StaticPaths` class for adapters to collect all prerenderable paths from within their target runtime. This is useful when implementing a custom prerenderer that runs in a non-Node environment:

  ```js
  // In your adapter's request handler (running in target runtime)
  import { App } from 'astro/app';
  import { StaticPaths } from 'astro:static-paths';

  export function createApp(manifest) {
    const app = new App(manifest);

    return {
      async fetch(request) {
        const { pathname } = new URL(request.url);

        // Expose endpoint for prerenderer to get static paths
        if (pathname === '/__astro_static_paths') {
          const staticPaths = new StaticPaths(app);
          const paths = await staticPaths.getAll();
          return new Response(JSON.stringify({ paths }));
        }

        // Normal request handling
        return app.render(request);
      },
    };
  }
  ```

  See the [adapter reference](https://docs.astro.build/en/reference/adapter-reference/#custom-prerenderer) for more details on implementing a custom prerenderer.

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Adds a new `emitClientAsset` function to `astro/assets/utils` for integration authors. This function allows emitting assets that will be moved to the client directory during SSR builds, useful for assets referenced in server-rendered content that need to be available on the client.

  ```ts
  import { emitClientAsset } from 'astro/assets/utils';

  // Inside a Vite plugin's transform or load hook
  const handle = emitClientAsset(this, {
    type: 'asset',
    name: 'my-image.png',
    source: imageBuffer,
  });
  ```

- [[ref]]([ref]) [`ee7e53f`]([ref]) Thanks a contributor! - Updates the Adapter API to allow providing a `serverEntrypoint` when using `entryType: 'self'`

  Astro 6 introduced a new powerful yet simple Adapter API for defining custom server entrypoints. You can now call `setAdapter()` with the `entryType: 'self'` option and specify your custom `serverEntrypoint`:

  ```js
  export function myAdapter() {
    return {
      name: 'my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: 'my-adapter',
            entryType: 'self',
            serverEntrypoint: 'my-adapter/server.js',
            supportedAstroFeatures: {
              // ...
            },
          });
        },
      },
    };
  }
  ```

  If you need further customization at the Vite level, you can omit `serverEntrypoint` and instead specify your custom server entrypoint with [`vite.build.rollupOptions.input`](https://rollupjs.org/configuration-options/#input).

- [[ref]]([ref]) [`2de969d`]([ref]) Thanks a contributor! - Adds a new `clientAddress` option to the `createContext()` function

  Providing this value gives adapter and middleware authors explicit control over the client IP address. When not provided, accessing `clientAddress` throws an error consistent with other contexts where it is not set by the adapter.

  Additionally, both of the official Netlify and Vercel adapters have been updated to provide this information in their edge middleware.

  ```js
  import { createContext } from 'astro/middleware';

  createContext({
    clientAddress: context.headers.get('x-real-ip'),
  });
  ```

- [[ref]]([ref]) [`d339a18`]([ref]) Thanks a contributor! - Stabilizes the adapter feature `experimentalStatiHeaders`. If you were using this feature in any of the supported adapters, you'll need to change the name of the flag:

  ```diff
  export default defineConfig({
    adapter: netlify({
  -    experimentalStaticHeaders: true
  +    staticHeaders: true
    })
  })
  ```

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Exports new `createRequest()` and `writeResponse()` utilities from `astro/app/node`

  To replace the deprecated `NodeApp.createRequest()` and `NodeApp.writeResponse()` methods, the `astro/app/node` module now exposes new `createRequest()` and `writeResponse()` utilities. These can be used to convert a NodeJS `IncomingMessage` into a web-standard `Request` and stream a web-standard `Response` into a NodeJS `ServerResponse`:

  ```js
  import { createApp } from 'astro/app/entrypoint';
  import { createRequest, writeResponse } from 'astro/app/node';
  import { createServer } from 'node:http';

  const app = createApp();

  const server = createServer(async (req, res) => {
    const request = createRequest(req);
    const response = await app.render(request);
    await writeResponse(response, res);
  });
  ```

- [[ref]]([ref]) [`f9ee868`]([ref]) Thanks a contributor! - Adds a new `security.serverIslandBodySizeLimit` configuration option

  Server island POST endpoints now enforce a body size limit, similar to the existing `security.actionBodySizeLimit` for Actions. The new option defaults to `1048576` (1 MB) and can be configured independently.

  Requests exceeding the limit are rejected with a 413 response. You can customize the limit in your Astro config:

  ```js
  export default defineConfig({
    security: {
      serverIslandBodySizeLimit: 2097152, // 2 MB
    },
  });
  ```

- [[ref]]([ref]) [`a509941`]([ref]) Thanks a contributor! - Adds a new build-in font provider `npm` to access fonts installed as NPM packages

  You can now add web fonts specified in your `package.json` through Astro's type-safe Fonts API. The `npm` font provider allows you to add fonts either from locally installed packages in `node_modules` or from a CDN.

  Set `fontProviders.npm()` as your fonts provider along with the required `name` and `cssVariable` values, and add `options` as needed:

  ```js
  import { defineConfig, fontProviders } from 'astro/config';

  export default defineConfig({
    experimental: {
      fonts: [
        {
          name: 'Roboto',
          provider: fontProviders.npm(),
          cssVariable: '--font-roboto',
        },
      ],
    },
  });
  ```

  See the [NPM font provider reference documentation](https://docs.astro.build/en/reference/font-provider-reference/#npm) for more details.

- [[ref]]([ref]) [`32b4302`]([ref]) Thanks a contributor! - Adds a new experimental flag `queuedRendering` to enable a queue-based rendering engine

  The new engine is based on a two-pass process, where the first pass
  traverses the tree of components, emits an ordered queue, and then the queue is rendered.

  The new engine does not use recursion, and comes with two customizable options.

  Early benchmarks showed significant speed improvements and memory efficiency in big projects.

  #### Queue-rendered based

  The new engine can be enabled in your Astro config with `experimental.queuedRendering.enabled` set to `true`, and can be further customized with additional sub-features.

  ```js
  // astro.config.mjs
  export default defineConfig({
    experimental: {
      queuedRendering: {
        enabled: true,
      },
    },
  });
  ```

  #### Pooling

  With the new engine enabled, you now have the option to have a pool of nodes that can be saved and reused across page rendering. Node pooling has no effect when rendering pages on demand (SSR) because these rendering requests don't share memory. However, it can be very useful for performance when building static pages.

  ```js
  // astro.config.mjs
  export default defineConfig({
    experimental: {
      queuedRendering: {
        enabled: true,
        poolSize: 2000, // store up to 2k nodes to be reused across renderers
      },
    },
  });
  ```

  #### Content caching

  The new engine additionally unlocks a new `contentCache` option. This allows you to cache values of nodes during the rendering phase. This is currently a boolean feature with no further customization (e.g. size of cache) that uses sensible defaults for most large content collections:

  When disabled, the pool engine won't cache strings, but only types.

  ```js
  // astro.config.mjs
  export default defineConfig({
    experimental: {
      queuedRendering: {
        enabled: true,
        contentCache: true, // enable re-use of node values
      },
    },
  });
  ```

  For more information on enabling and using this feature in your project, see the [experimental queued rendering docs](https://docs.astro.build/en/reference/experimental-flags/queued-rendering/) for more details.

- [[ref]]([ref]) [`4cd3fe4`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to better setup types, by adding `./worker-configuration.d.ts` to tsconfig includes and a `generate-types` script to package.json

- [[ref]]([ref]) [`0dd9d00`]([ref]) Thanks a contributor! - Removes redundant `fetchpriority` attributes from the output of Astro’s `<Image>` component

  Previously, Astro would always include `fetchpriority="auto"` on images not using the `priority` attribute.
  However, this is the default value, so specifying it is redundant. This change omits the attribute by default.

- [[ref]]([ref]) [`89b6cdd`]([ref]) Thanks a contributor! - Removes the `experimental.fonts` flag and replaces it with a new configuration option `fonts` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Adds a new `middlewareMode` adapter feature to replace the previous `edgeMiddleware` option.

  This feature only impacts adapter authors. If your adapter supports `edgeMiddleware`, you should upgrade to the new `middlewareMode` option to specify the middleware mode for your adapter as soon as possible. The `edgeMiddleware` feature is deprecated and will be removed in a future major release.

  ```diff
  export default function createIntegration() {
    return {
      name: '@example/my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: '@example/my-adapter',
            serverEntrypoint: '@example/my-adapter/server.js',
            adapterFeatures: {
  -            edgeMiddleware: true
  +            middlewareMode: 'edge'
            }
          });
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`66449c9`]([ref]) Thanks a contributor! - Adds `preserveBuildClientDir` option to adapter features

  Adapters can now opt in to preserving the client/server directory structure for static builds by setting `preserveBuildClientDir: true` in their adapter features. When enabled, static builds will output files to `build.client` instead of directly to `outDir`.

  This is useful for adapters that require a consistent directory structure regardless of the build output type, such as deploying to platforms with specific file organization requirements.

  ```js
  // my-adapter/index.js
  export default function myAdapter() {
    return {
      name: 'my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: 'my-adapter',
            adapterFeatures: {
              buildOutput: 'static',
              preserveBuildClientDir: true,
            },
          });
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`7c55f80`]([ref]) Thanks a contributor! - Adds a `fileURL` option to `renderMarkdown` in content loaders, enabling resolution of relative image paths. When provided, relative image paths in markdown will be resolved relative to the specified file URL and included in `metadata.localImagePaths`.

  ```js
  const loader = {
    name: 'my-loader',
    load: async ({ store, renderMarkdown }) => {
      const content = `
  # My Post
  
  ![Local image](./image.png)
  `;
      // Provide a fileURL to resolve relative image paths
      const fileURL = new URL('./posts/my-post.md', import.meta.url);
      const rendered = await renderMarkdown(content, { fileURL });
      // rendered.metadata.localImagePaths now contains the resolved image path
    },
  };
  ```

- [[ref]]([ref]) [`aedbbd8`]([ref]) Thanks a contributor! - Adds support for responsive images when `security.csp` is enabled, out of the box.

  Astro's implementation of responsive image styles has been updated to be compatible with a configured Content Security Policy.

  Instead of, injecting style elements at runtime, Astro will now generate your styles at build time using a combination of `class=""` and `data-*` attributes. This means that your processed styles are loaded and hashed out of the box by Astro.

  If you were previously choosing between Astro's CSP feature and including responsive images on your site, you may now use them together.

- [[ref]]([ref]) [`d43841d`]([ref]) Thanks a contributor! - Adds a new `experimental.rustCompiler` flag to opt into the experimental Rust-based Astro compiler

  This experimental compiler is faster, provides better error messages, and generally has better support for modern JavaScript, TypeScript, and CSS features.

  After enabling in your Astro config, the `@astrojs/compiler-rs` package must also be installed into your project separately:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      rustCompiler: true,
    },
  });
  ```

  This new compiler is still in early development and may exhibit some differences compared to the existing Go-based compiler. Notably, this compiler is generally more strict in regard to invalid HTML syntax and may throw errors in cases where the Go-based compiler would have been more lenient. For example, unclosed tags (e.g. `<p>My paragraph`) will now result in errors.

  For more information about using this experimental feature in your project, especially regarding expected differences and limitations, please see the [experimental Rust compiler reference docs](https://docs.astro.build/en/reference/experimental-flags/rust-compiler/). To give feedback on the compiler, or to keep up with its development, see the [RFC for a new compiler for Astro]([ref]) for more information and discussion.

- [[ref]]([ref]) [`a257c4c`]([ref]) Thanks a contributor! - Passes collection name to live content loaders

  Live content collection loaders now receive the collection name as part of their parameters. This is helpful for loaders that manage multiple collections or need to differentiate behavior based on the collection being accessed.

  ```ts
  export function storeLoader({ field, key }) {
    return {
      name: 'store-loader',
      loadCollection: async ({ filter, collection }) => {
        // ...
      },
      loadEntry: async ({ filter, collection }) => {
        // ...
      },
    };
  }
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

- [[ref]]([ref]) [`89b6cdd`]([ref]) Thanks a contributor! - Adds a new Fonts API to provide first-party support for adding custom fonts in Astro.

  This feature allows you to use fonts from both your file system and several built-in supported providers (e.g. Google, Fontsource, Bunny) through a unified API. Keep your site performant thanks to sensible defaults and automatic optimizations including preloading and fallback font generation.

  To enable this feature, configure `fonts` with one or more fonts:

  ```js title="astro.config.mjs"
  import { defineConfig, fontProviders } from 'astro/config';

  export default defineConfig({
    fonts: [
      {
        provider: fontProviders.fontsource(),
        name: 'Roboto',
        cssVariable: '--font-roboto',
      },
    ],
  });
  ```

  Import and include the `<Font />` component with the required `cssVariable` property in the head of your page, usually in a dedicated `Head.astro` component or in a layout component directly:

  ```astro
  ---
  // src/layouts/Layout.astro
  import { Font } from 'astro:assets';
  ---

  <html>
    <head>
      <Font cssVariable="--font-roboto" preload />
    </head>
    <body>
      <slot />
    </body>
  </html>
  ```

  In any page rendered with that layout, including the layout component itself, you can now define styles with your font's `cssVariable` to apply your custom font.

  In the following example, the `<h1>` heading will have the custom font applied, while the paragraph `<p>` will not.

  ```astro
  ---
  // src/pages/example.astro
  import Layout from '../layouts/Layout.astro';
  ---

  <Layout>
    <h1>In a galaxy far, far away...</h1>

    <p>Custom fonts make my headings much cooler!</p>

    <style>
      h1 {
        font-family: var('--font-roboto');
      }
    </style>
  </Layout>
  ```

  Visit the updated [fonts guide](https://docs.astro.build/en/guides/fonts/) to learn more about adding custom fonts to your project.

- [[ref]]([ref]) [`9c282b5`]([ref]) Thanks a contributor! - Adds support for live content collections

  Live content collections are a new type of [content collection](https://docs.astro.build/en/guides/content-collections/) that fetch their data at runtime rather than build time. This allows you to access frequently updated data from CMSs, APIs, databases, or other sources using a unified API, without needing to rebuild your site when the data changes.

  #### Live collections vs build-time collections

  In Astro 5.0, the content layer API added support for adding diverse content sources to content collections. You can create loaders that fetch data from any source at build time, and then access it inside a page via `getEntry()` and `getCollection()`. The data is cached between builds, giving fast access and updates.

  However, there was no method for updating the data store between builds, meaning any updates to the data needed a full site deploy, even if the pages are rendered on demand. This meant that content collections were not suitable for pages that update frequently. Instead, these pages tended to access the APIs directly in the frontmatter. This worked, but it led to a lot of boilerplate, and meant users didn't benefit from the simple, unified API that content loaders offer. In most cases, users tended to individually create loader libraries shared between pages.

  Live content collections ([introduced experimentally in Astro 5.10](https://astro.build/blog/live-content-collections-deep-dive/)) solve this problem by allowing you to create loaders that fetch data at runtime, rather than build time. This means that the data is always up-to-date, without needing to rebuild the site.

  #### How to use

  To use live collections, create a new `src/live.config.ts` file (alongside your `src/content.config.ts` if you have one) to define your live collections with a live content loader using the new `defineLiveCollection()` function from the `astro:content` module:

  ```ts title="src/live.config.ts"
  import { defineLiveCollection } from 'astro:content';
  import { storeLoader } from '@mystore/astro-loader';

  const products = defineLiveCollection({
    loader: storeLoader({
      apiKey: process.env.STORE_API_KEY,
      endpoint: 'https://api.mystore.com/v1',
    }),
  });

  export const collections = { products };
  ```

  You can then use the `getLiveCollection()` and `getLiveEntry()` functions to access your live data, along with error handling (since anything can happen when requesting live data!):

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

  <h1>{product.data.title}</h1>
  <Content />
  ```

  #### Upgrading from experimental live collections

  If you were using the experimental feature, you must remove the `experimental.liveContentCollections` flag from your `astro.config.*` file:

  ```diff
   export default defineConfig({
     // ...
  -  experimental: {
  -    liveContentCollections: true,
  -  },
   });
  ```

  No other changes to your project code are required as long as you have been keeping up with Astro 5.x patch releases, which contained breaking changes to this experimental feature. If you experience problems with your live collections after upgrading to Astro v6 and removing this flag, please review the [Astro CHANGELOG from 5.10.2](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#5102) onwards for any potential updates you might have missed, or follow the [current v6 documentation for live collections](https://docs.astro.build/en/guides/content-collections/).

- [[ref]]([ref]) [`5b8f573`]([ref]) Thanks a contributor! - Adds a new optional `embeddedLangs` prop to the `<Code />` component to support languages beyond the primary `lang`

  This allows, for example, highlighting `.vue` files with a `<script setup lang="tsx">` block correctly:

  ```astro
  ---
  import { Code } from 'astro:components';

  const code = `
  <script setup lang="tsx">
  const Text = ({ text }: { text: string }) => <div>{text}</div>;
  </script>
  
  <template>
    <Text text="hello world" />
  </template>`;
  ---

  <Code {code} lang="vue" embeddedLangs={['tsx']} />
  ```

  See the [`<Code />` component documentation](https://docs.astro.build/en/guides/syntax-highlighting/#code-) for more details.

- [[ref]]([ref]) [`170f64e`]([ref]) Thanks a contributor! - Adds an option `prerenderConflictBehavior` to configure the behavior of conflicting prerendered routes

  By default, Astro warns you during the build about any conflicts between multiple dynamic routes that can result in the same output path. For example `/blog/[slug]` and `/blog/[...all]` both could try to prerender the `/blog/post-1` path. In such cases, Astro renders only the [highest priority route](https://docs.astro.build/en/guides/routing/#route-priority-order) for the conflicting path. This allows your site to build successfully, although you may discover that some pages are rendered by unexpected routes.

  With the new `prerenderConflictBehavior` configuration option, you can now configure this further:
  - `prerenderConflictBehavior: 'error'` fails the build
  - `prerenderConflictBehavior: 'warn'` (default) logs a warning and the highest-priority route wins
  - `prerenderConflictBehavior: 'ignore'` silently picks the highest-priority route when conflicts occur

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  +    prerenderConflictBehavior: 'error',
  });
  ```

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

- [[ref]]([ref]) [`08437d5`]([ref]) Thanks a contributor! - Adds two new experimental flags for a Route Caching API and further configuration-level Route Rules for controlling SSR response caching.

  Route caching gives you a platform-agnostic way to cache server-rendered responses, based on web standard cache headers. You set caching directives in your routes using `Astro.cache` (in `.astro` pages) or `context.cache` (in API routes and middleware), and Astro translates them into the appropriate headers or runtime behavior depending on your adapter. You can also define cache rules for routes declaratively in your config using `experimental.routeRules`, without modifying route code.

  This feature requires on-demand rendering. Prerendered pages are already static and do not use route caching.

  #### Getting started

  Enable the feature by configuring `experimental.cache` with a cache provider in your Astro config:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import node from '@astrojs/node';
  import { memoryCache } from 'astro/config';

  export default defineConfig({
    adapter: node({ mode: 'standalone' }),
    experimental: {
      cache: {
        provider: memoryCache(),
      },
    },
  });
  ```

  #### Using `Astro.cache` and `context.cache`

  In `.astro` pages, use `Astro.cache.set()` to control caching:

  ```astro
  ---
  // src/pages/index.astro
  Astro.cache.set({
    maxAge: 120, // Cache for 2 minutes
    swr: 60, // Serve stale for 1 minute while revalidating
    tags: ['home'], // Tag for targeted invalidation
  });
  ---

  <html>
    <body>Cached page</body>
  </html>
  ```

  In API routes and middleware, use `context.cache`:

  ```ts
  // src/pages/api/data.ts
  export function GET(context) {
    context.cache.set({
      maxAge: 300,
      tags: ['api', 'data'],
    });
    return Response.json({ ok: true });
  }
  ```

  #### Cache options

  `cache.set()` accepts the following options:
  - **`maxAge`** (number): Time in seconds the response is considered fresh.
  - **`swr`** (number): Stale-while-revalidate window in seconds. During this window, stale content is served while a fresh response is generated in the background.
  - **`tags`** (string[]): Cache tags for targeted invalidation. Tags accumulate across multiple `set()` calls within a request.
  - **`lastModified`** (Date): When multiple `set()` calls provide `lastModified`, the most recent date wins.
  - **`etag`** (string): Entity tag for conditional requests.

  Call `cache.set(false)` to explicitly opt out of caching for a request.

  Multiple calls to `cache.set()` within a single request are merged: scalar values use last-write-wins, `lastModified` uses most-recent-wins, and tags accumulate.

  #### Invalidation

  Purge cached entries by tag or path using `cache.invalidate()`:

  ```ts
  // Invalidate all entries tagged 'data'
  await context.cache.invalidate({ tags: ['data'] });

  // Invalidate a specific path
  await context.cache.invalidate({ path: '/api/data' });
  ```

  #### Config-level route rules

  Use `experimental.routeRules` to set default cache options for routes without modifying route code. Supports Nitro-style shortcuts for ergonomic configuration:

  ```js
  import { memoryCache } from 'astro/config';

  export default defineConfig({
    experimental: {
      cache: {
        provider: memoryCache(),
      },
      routeRules: {
        // Shortcut form (Nitro-style)
        '/api/*': { swr: 600 },

        // Full form with nested cache
        '/products/*': { cache: { maxAge: 3600, tags: ['products'] } },
      },
    },
  });
  ```

  Route patterns support static paths, dynamic parameters (`[slug]`), and rest parameters (`[...path]`). Per-route `cache.set()` calls merge with (and can override) the config-level defaults.

  You can also read the current cache state via `cache.options`:

  ```ts
  const { maxAge, swr, tags } = context.cache.options;
  ```

  #### Cache providers

  Cache behavior is determined by the configured **cache provider**. There are two types:
  - **CDN providers** set response headers (e.g. `CDN-Cache-Control`, `Cache-Tag`) and let the CDN handle caching. Astro strips these headers before sending the response to the client.
  - **Runtime providers** implement `onRequest()` to intercept and cache responses in-process, adding an `X-Astro-Cache` header (HIT/MISS/STALE) for observability.

  #### Built-in memory cache provider

  Astro includes a built-in, in-memory LRU runtime cache provider. Import `memoryCache` from `astro/config` to configure it.

  Features:
  - In-memory LRU cache with configurable max entries (default: 1000)
  - Stale-while-revalidate support
  - Tag-based and path-based invalidation
  - `X-Astro-Cache` response header: `HIT`, `MISS`, or `STALE`
  - Query parameter sorting for better hit rates (`?b=2&a=1` and `?a=1&b=2` hit the same entry)
  - Common tracking parameters (`utm_*`, `fbclid`, `gclid`, etc.) excluded from cache keys by default
  - `Vary` header support — responses that set `Vary` automatically get separate cache entries per variant
  - Configurable query parameter filtering via `query.exclude` (glob patterns) and `query.include` (allowlist)

  For more information on enabling and using this feature in your project, see the [Experimental Route Caching docs](https://docs.astro.build/en/reference/experimental-flags/route-caching/).
  For a complete overview and to give feedback on this experimental API, see the [Route Caching RFC]([ref]).

- [[ref]]([ref]) [`7be3308`]([ref]) Thanks a contributor! - Adds `streaming` option to the `createApp()` function in the Adapter API, mirroring the same functionality available when creating a new `App` instance

  An adapter's `createApp()` function now accepts `streaming` (defaults to `true`) as an option. HTML streaming breaks a document into chunks to send over the network and render on the page in order. This normally results in visitors seeing your HTML as fast as possible but factors such as network conditions and waiting for data fetches can block page rendering.

  HTML streaming helps with performance and generally provides a better visitor experience. In most cases, disabling streaming is not recommended.

  However, when you need to disable HTML streaming (e.g. your host only supports non-streamed HTML caching at the CDN level), you can opt out of the default behavior by passing `streaming: false` to `createApp()`:

  ```ts
  import { createApp } from 'astro/app/entrypoint';

  const app = createApp({ streaming: false });
  ```

  See more about [the `createApp()` function](https://docs.astro.build/en/reference/adapter-reference/#createapp) in the Adapter API reference.

### Patch Changes

- [[ref]]([ref]) [`c5ea720`]([ref]) Thanks a contributor! - Improves error message when a dynamic redirect destination does not match any existing route.

  Previously, configuring a redirect like `/categories/[category]` → `/categories/[category]/1` in static output mode would fail with a misleading "getStaticPaths required" error. Now, Astro detects this early and provides a clear error explaining that the destination does not match any existing route.

- [[ref]]([ref]) [`4fca170`]([ref]) Thanks a contributor! - Fixes an issue where CSS from unused components, when using content collections, could be incorrectly included between page navigations in development mode.

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the use of the Astro internal logger couldn't work with Cloudflare Vite plugin.

- [[ref]]([ref]) [`2c6484a`]([ref]) Thanks a contributor! - Fixes behavior when shortcuts are used before server is ready

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Improves JSDoc annotations for `AstroGlobal`, `AstroSharedContext` and `APIContext` types

- [[ref]]([ref]) [`7ac43c7`]([ref]) Thanks a contributor! - Improves `astro info` by supporting more operating systems when copying the information to the clipboard.

- [[ref]]([ref]) [`22db567`]([ref]) Thanks a contributor! - Improves zod union type error messages to show expected vs received types instead of generic "Invalid input"

- [[ref]]([ref]) [`caf5621`]([ref]) Thanks a contributor! - Fixes a bug that caused incorrect warnings of duplicate entries to be logged by the glob loader when editing a file

- [[ref]]([ref]) [`01db4f3`]([ref]) Thanks a contributor! - Improves the experience of working with experimental route caching in dev mode by replacing some errors with silent no-ops, avoiding the need to write conditional logic to handle different modes

  Adds a `cache.enabled` property to `CacheLike` so libraries can check whether caching is active without try/catch.

- [[ref]]([ref]) [`e14a51d`]([ref]) Thanks a contributor! - Removes types for the `astro:ssr-manifest` module, which was removed

- [[ref]]([ref]) [`9760404`]([ref]) Thanks a contributor! - Improves rendering by preserving `hidden="until-found"` value in attributes

- [[ref]]([ref]) [`7cac71b`]([ref]) Thanks a contributor! - Removes an exposed internal API of the preview server

- [[ref]]([ref]) [`d789452`]([ref]) Thanks a contributor! - Clear the route cache on content changes so slug pages reflect updated data during dev.

- [[ref]]([ref]) [`89cbcfa`]([ref]) Thanks a contributor! - Fixes styles missing in dev for prerendered pages when using Cloudflare adapter

- [[ref]]([ref]) [`957b9fe`]([ref]) Thanks a contributor! - Improves compatibility of the built-in image endpoint with runtimes that don't support CJS dependencies correctly

- [[ref]]([ref]) [`4c1a801`]([ref]) Thanks a contributor! - Reverts the support of Shiki with CSP. Unfortunately, after exhaustive tests, the highlighter can't be supported to cover all cases.

  Adds a warning when both Content Security Policy (CSP) and Shiki syntax highlighting are enabled, as they are incompatible due to Shiki's use of inline styles

- [[ref]]([ref]) [`cc3c46c`]([ref]) Thanks a contributor! - Fixes an issue where CSP headers were incorrectly injected in the development server.

- [[ref]]([ref]) [`c546563`]([ref]) Thanks a contributor! - Improves the `AstroAdapter` type and how legacy adapters are handled

- [[ref]]([ref]) [`18e0980`]([ref]) Thanks a contributor! - Prevents missing CSS when using both SSR and prerendered routes

- [[ref]]([ref]) [`f49a27f`]([ref]) Thanks a contributor! - Fixed an issue where queued rendering wasn't correctly re-using the saved nodes.

- [[ref]]([ref]) [`cb99214`]([ref]) Thanks a contributor! - Fixes an issue where the function `createShikiHighlighter` would always create a new Shiki highlighter instance. Now the function returns a cached version of the highlighter based on the Shiki options. This should improve the performance for sites that heavily rely on Shiki and code in their pages.

- [[ref]]([ref]) [`5520f89`]([ref]) Thanks a contributor! - Fixes a case where using the Fonts API with `netlify dev` wouldn't work because of query parameters

- [[ref]]([ref]) [`f6473fd`]([ref]) Thanks a contributor! - Improves `.astro` component SSR rendering performance by up to 2x.

  This includes several optimizations to the way that Astro generates and renders components on the server. These are mostly micro-optimizations, but they add up to a significant improvement in performance. Most pages will benefit, but pages with many components will see the biggest improvement, as will pages with lots of strings (e.g. text-heavy pages with lots of HTML elements).

- [[ref]]([ref]) [`e6e146c`]([ref]) Thanks a contributor! - Fixes action route handling to return 404 for requests to prototype method names like `constructor` or `toString` used as action paths

- [[ref]]([ref]) [`a93c81d`]([ref]) Thanks a contributor! - Fix dev reloads for content collection Markdown updates under Vite 7.

- [[ref]]([ref]) [`e0ac125`]([ref]) Thanks a contributor! - Prevents `vite.envPrefix` misconfiguration from exposing `access: "secret"` environment variables in client-side bundles. Astro now throws a clear error at startup if any `vite.envPrefix` entry matches a variable declared with `access: "secret"` in `env.schema`.

  For example, the following configuration will throw an error for `API_SECRET` because it's defined as `secret` its name matches `['PUBLIC_', 'API_']` defined in `env.schema`:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    env: {
      schema: {
        API_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
        API_URL: envField.string({ context: 'server', access: 'public', optional: true }),
      },
    },
    vite: {
      envPrefix: ['PUBLIC_', 'API_'],
    },
  });
  ```

- [[ref]]([ref]) [`999a7dd`]([ref]) Thanks a contributor! - Fixes font flash (FOUT) during ClientRouter navigation by preserving inline `<style>` elements and font preload links in the head during page transitions.

  Previously, `@font-face` declarations from the `<Font>` component were removed and re-inserted on every client-side navigation, causing the browser to re-evaluate them.

- [[ref]]([ref]) [`170ed89`]([ref]) Thanks a contributor! - Fix X-Forwarded-Proto validation when allowedDomains includes both protocol and hostname fields. The protocol check no longer fails due to hostname mismatch against the hardcoded test URL.

- [[ref]]([ref]) [`862d77b`]([ref]) Thanks a contributor! - Fixes i18n fallback middleware intercepting non-404 responses

  The fallback middleware was triggering for all responses with status >= 300, including legitimate 3xx redirects, 403 forbidden, and 5xx server errors. This broke auth flows and form submissions on localized server routes. The fallback now correctly only triggers for 404 (page not found) responses.

- [[ref]]([ref]) [`7150a2e`]([ref]) Thanks a contributor! - Fixes a build error when generating projects with 100k+ static routes.

- [[ref]]([ref]) [`a92333c`]([ref]) Thanks a contributor! - Fixes a build error when generating projects with a large number of static routes

- [[ref]]([ref]) [`9265546`]([ref]) Thanks a contributor! - Fixes hydration for framework components inside MDX when using `Astro.slots.render()`

  Previously, when multiple framework components with `client:*` directives were passed as named slots to an Astro component in MDX, only the first slot would hydrate correctly. Subsequent slots would render their HTML but fail to include the necessary hydration scripts.

- [[ref]]([ref]) [`074901f`]([ref]) Thanks a contributor! - Fixes a race condition where concurrent requests to dynamic routes in the dev server could produce incorrect params.

- [[ref]]([ref]) [`10b0422`]([ref]) Thanks a contributor! - Fixes `Astro.rewrite` returning 404 when rewriting to a URL with non-ASCII characters

  When rewriting to a path containing non-ASCII characters (e.g., `/redirected/héllo`), the route lookup compared encoded `distURL` hrefs against decoded pathnames, causing the comparison to always fail and resulting in a 404. This fix compares against the encoded pathname instead.

- [[ref]]([ref]) [`12ca621`]([ref]) Thanks a contributor! - Improves internal state retention for persisted elements during view transitions, especially avoiding WebGL context loss in Safari and resets of CSS transitions and iframes in modern Chromium and Firefox browsers

- [[ref]]([ref]) [`8983f17`]([ref]) Thanks a contributor! - Fixes an issue where the dev server would serve files like `/README.md` from the project root when they shouldn't be accessible. A new route guard middleware now blocks direct URL access to files that exist outside of `srcDir` and `publicDir`, returning a 404 instead.

- [[ref]]([ref]) [`829182b`]([ref]) Thanks a contributor! - Fixes server islands returning a 500 error in dev mode for adapters that do not set `adapterFeatures.buildOutput` (e.g. `@astrojs/netlify`)

- [[ref]]([ref]) [`573d188`]([ref]) Thanks a contributor! - Fixes a bug that caused `session.regenerate()` to silently lose session data

  Previously, regenerated session data was not saved under the new session ID unless `set()` was also called.

- [[ref]]([ref]) [`be1c87e`]([ref]) Thanks a contributor! - Fixes an issue where original (unoptimized) images from prerendered pages could be kept in the build output during SSR builds.

- [[ref]]([ref]) [`b47a4e1`]([ref]) Thanks a contributor! - Fixes a race condition in the content layer which could result in dropped content collection entries.

- [[ref]]([ref]) [`1a323e5`]([ref]) Thanks a contributor! - Fix regression where SVG images in content collection `image()` fields could not be rendered as inline components. This behavior is now restored while preserving the TLA deadlock fix.

- [[ref]]([ref]) [`5bc2b2c`]([ref]) Thanks a contributor! - Fixes a deadlock that occurred when using SVG images in content collections

- [[ref]]([ref]) [`9e16d63`]([ref]) Thanks a contributor! - Fixes content layer loaders that use dynamic imports

  Content collection loaders can now use `await import()` and `import.meta.glob()` to dynamically import modules during build. Previously, these would fail with "Vite module runner has been closed."

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the use of the `Code` component would result in an unexpected error.

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Fixes remote images `Etag` header handling by disabling internal cache

- [[ref]]([ref]) [`7e1e35a`]([ref]) Thanks a contributor! - Fixes `?raw` imports failing when used in both SSR and prerendered routes

- [[ref]]([ref]) [`94b4a46`]([ref]) Thanks a contributor! - Fixes `fit` defaults not being applied unless `layout` was also specified

- [[ref]]([ref]) [`e959698`]([ref]) Thanks a contributor! - Fixes an issue where warnings would be logged during the build using one of the official adapters

- [[ref]]([ref]) [`06261e0`]([ref]) Thanks a contributor! - Fixes a bug where the Astro, with the Cloudflare integration, couldn't correctly serve certain routes in the development server.

- [[ref]]([ref]) [`98ea30c`]([ref]) Thanks a contributor! - Add a default body size limit for server actions to prevent oversized requests from exhausting memory.

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Fixes an issue where the computed `clientAddress` was incorrect in cases of a Request header with multiple values. The `clientAddress` is now also validated to contain only characters valid in IP addresses, rejecting injection payloads.

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the new Astro v6 development server didn't log anything when navigating the pages.

- [[ref]]([ref]) [`22c48ba`]([ref]) Thanks a contributor! - Fixes a case where JSON schema generation would fail for unrepresentable types

- [[ref]]([ref]) [`d5a888b`]([ref]) Thanks a contributor! - Removes the `cssesc` dependency

  This CommonJS dependency could sometimes cause errors because Astro is ESM-only. It is now replaced with a built-in ESM-friendly implementation.

- [[ref]]([ref]) [`c5016fc`]([ref]) Thanks a contributor! - Removes an escape hatch that skipped attribute escaping for URL values containing `&`, ensuring all dynamic attribute values are consistently escaped

- [[ref]]([ref]) [`b6c64d1`]([ref]) Thanks a contributor! - Hardens the dev server by validating Sec-Fetch metadata headers to restrict cross-origin subresource requests

- [[ref]]([ref]) [`fabb710`]([ref]) Thanks a contributor! - Fixes cookie handling during error page rendering to ensure cookies set by middleware are consistently included in the response

- [[ref]]([ref]) [`e9a9cc6`]([ref]) Thanks a contributor! - Hardens error page response merging to ensure framing headers from the original response are not carried over to the rendered error page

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

- [[ref]]([ref]) [`02e24d9`]([ref]) Thanks a contributor! - Fixes CSRF origin check mismatch by passing the actual server listening port to `createRequest`, ensuring the constructed URL origin includes the correct port (e.g., `http://localhost:4321` instead of `http://localhost`). Also restricts `X-Forwarded-Proto` to only be trusted when `allowedDomains` is configured.

- [[ref]]([ref]) [`9d9699c`]([ref]) Thanks a contributor! - Hardens `clientAddress` resolution to respect `security.allowedDomains` for `X-Forwarded-For`, consistent with the existing handling of `X-Forwarded-Host`, `X-Forwarded-Proto`, and `X-Forwarded-Port`. The `X-Forwarded-For` header is now only used to determine `Astro.clientAddress` when the request's host has been validated against an `allowedDomains` entry. Without a matching domain, `clientAddress` falls back to the socket's remote address.

- [[ref]]([ref]) [`6328f1a`]([ref]) Thanks a contributor! - Hardens internal cookie parsing to use a null-prototype object consistently for the fallback path, aligning with how the cookie library handles parsed values

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Fixes images not working in development when using setups with port forwarding

- [[ref]]([ref]) [`2ba0db5`]([ref]) Thanks a contributor! - Fixes integration-injected scripts (e.g. Alpine.js via `injectScript()`) not being loaded in the dev server when using non-runnable environment adapters like `@astrojs/cloudflare`.

- [[ref]]([ref]) [`8dbdd8e`]([ref]) Thanks a contributor! - Makes `session.driver` optional in config schema, allowing adapters to provide default drivers

  Adapters like Cloudflare, Netlify, and Node provide default session drivers, so users can now configure session options (like `ttl`) without explicitly specifying a driver.

- [[ref]]([ref]) [`abca1eb`]([ref]) Thanks a contributor! - Fixes an issue where adding new pages weren't correctly shown when using the development server.

- [[ref]]([ref]) [`1ed07bf`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Upgrades `devalue` to v5.6.3

- [[ref]]([ref]) [`2f70bf1`]([ref]) Thanks a contributor! - Adds `legacy.collectionsBackwardsCompat` flag that restores v5 backwards compatibility behavior for legacy content collections - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#legacy-content-collections-backwards-compatibility))

  When enabled, this flag allows:
  - Collections defined without loaders (automatically get glob loader)
  - Collections with `type: 'content'` or `type: 'data'`
  - Config files located at `src/content/config.ts` (legacy location)
  - Legacy entry API: `entry.slug` and `entry.render()` methods
  - Path-based entry IDs instead of slug-based IDs

  ```js
  // astro.config.mjs
  export default defineConfig({
    legacy: {
      collectionsBackwardsCompat: true,
    },
  });
  ```

  This is a temporary migration helper for v6 upgrades. Migrate collections to the Content Layer API, then disable this flag.

- [[ref]]([ref]) [`58df907`]([ref]) Thanks a contributor! - Improves the JSDoc annotations for the `AstroAdapter` type

- [[ref]]([ref]) [`a9fd221`]([ref]) Thanks a contributor! - Fixes images not working in MDX when using the Cloudflare adapter in certain cases

- [[ref]]([ref]) [`a0234a3`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to use the latest valid `compatibility_date` in the wrangler config, if available

- [[ref]]([ref]) [`f125a73`]([ref]) Thanks a contributor! - Fixes certain aliases not working when using images in JSON files with the content layer

- [[ref]]([ref]) [`4db2089`]([ref]) Thanks a contributor! - Fixes the links to Astro Docs to match the v6 structure.

- [[ref]]([ref]) [`8d5f783`]([ref]) Thanks a contributor! - Reduces build memory by filtering routes per environment so each only builds the pages it needs

- [[ref]]([ref]) [`54e5cc4`]([ref]) Thanks a contributor! - fix: avoid creating unused images during build in Picture component

- [[ref]]([ref]) [`631aaed`]([ref]) Thanks a contributor! - Hardens URL pathname normalization to consistently handle backslash characters after decoding, ensuring middleware and router see the same canonical pathname

- [[ref]]([ref]) [`7ff7b11`]([ref]) Thanks a contributor! - Fixes a bug where the development server couldn't serve newly created new pages while the development server is running.

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Fixes the types of `createApp()` exported from `astro/app/entrypoint`

- [[ref]]([ref]) [`2a39c32`]([ref]) Thanks a contributor! - Don't log an error when there is no content config

- [[ref]]([ref]) [`4000aaa`]([ref]) Thanks a contributor! - Ensures that URLs with multiple leading slashes (e.g. `//admin`) are normalized to a single slash before reaching middleware, so that pathname checks like `context.url.pathname.startsWith('/admin')` work consistently regardless of the request URL format

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- [[ref]]([ref]) [`4592be5`]([ref]) Thanks a contributor! - Fixes an issue where API routes would overwrite public files during build. Public files now correctly take priority over generated routes in both dev and build modes.

- [[ref]]([ref]) [`faedcc4`]([ref]) Thanks a contributor! - Fixes a bug where some requests to the dev server didn't start with the leading `/`.

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Fixes an issue where the `add` command could accept any arbitrary value, leading the possible command injections. Now `add` and `--add` accepts
  values that are only acceptable npmjs.org names.

- [[ref]]([ref]) [`07f6610`]([ref]) Thanks a contributor! - Avoid bundling SSR renderers when only API endpoints are dynamic

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Reduces Astro’s install size by around 8 MB

- [[ref]]([ref]) [`918d394`]([ref]) Thanks a contributor! - Fixes an issue where a session ID from a cookie with no matching server-side data was accepted as-is. The session now generates a new ID when the cookie value has no corresponding storage entry.

- [[ref]]([ref]) [`3b4252a`]([ref]) Thanks a contributor! - Hardens config-based redirects with catch-all parameters to prevent producing protocol-relative URLs (e.g. `//example.com`) in the `Location` header

- [[ref]]([ref]) [`8939751`]([ref]) Thanks a contributor! - Fixes an issue where it wasn't possible to set `experimental.queuedRendering.poolSize` to `0`.

- [[ref]]([ref]) [`9d293c2`]([ref]) Thanks a contributor! - Fixes a case where `<script>` tags from components passed as slots to server islands were not included in the response

- [[ref]]([ref]) [`6c60b05`]([ref]) Thanks a contributor! - Fixes a case where setting `vite.server.allowedHosts: true` was turned into an invalid array

- [[ref]]([ref]) [`a4406b4`]([ref]) Thanks a contributor! - Fixes a case where `context.csp` was logging warnings in development that should be logged in production only

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Enables the ClientRouter to preserve the original hash part of the target URL during server side redirects.

- [[ref]]([ref]) [`53b125b`]([ref]) Thanks a contributor! - Fixes an issue where adding or removing `<style>` tags in Astro components would not visually update styles during development without restarting the development server.

- [[ref]]([ref]) [`dbf71c0`]([ref]) Thanks a contributor! - Fixes `inferSize` being kept in the HTML attributes of the emitted `<img>` when that option is used with an image that is not remote.

- [[ref]]([ref]) [`bf62b6f`]([ref]) Thanks a contributor! - Removes unintended logging

- [[ref]]([ref]) [`2ce9e74`]([ref]) Thanks a contributor! - Updates docs links to point to the stable release

- [[ref]]([ref]) [`14f37b8`]([ref]) Thanks a contributor! - Fixes a case where internal headers may leak when rendering error pages

- [[ref]]([ref]) [`6bab8c9`]([ref]) Thanks a contributor! - Fixes an issue where the internal performance timers weren't correctly updated to reflect new build pipeline.

- [[ref]]([ref]) [`5751d2b`]([ref]) Thanks a contributor! - Fixes a Windows-specific build issue when importing an Astro component with a `<script>` tag using an import alias.

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Fixes an issue where `.sql` files (and other non-asset module types) were incorrectly moved to the client assets folder during SSR builds, causing "no such module" errors at runtime.

  The `ssrMoveAssets` function now reads the Vite manifest to determine which files are actual client assets (CSS and static assets like images) and only moves those, leaving server-side module files in place.

- [[ref]]([ref]) [`8670a69`]([ref]) Thanks a contributor! - Fixes an issue where styles weren't correctly reloaded when using the `@astrojs/cloudflare` adapter.

- [[ref]]([ref]) [`d653b86`]([ref]) Thanks a contributor! - Improves Host header handling for SSR deployments behind proxies

- [[ref]]([ref]) [`5580372`]([ref]) Thanks a contributor! - Fixes wrangler config template in `astro add cloudflare` to use correct entrypoint and compatibility date

- [[ref]]([ref]) [`7038f07`]([ref]) Thanks a contributor! - Improves CLI styling

- [[ref]]([ref]) [`35bc814`]([ref]) Thanks a contributor! - Fixes an issue where allowlists were not being enforced when handling remote images

- [[ref]]([ref]) [`68770ef`]([ref]) Thanks a contributor! - Upgrade to @astrojs/compiler@3.0.0-beta

- [[ref]]([ref]) [`12adc55`]([ref]) Thanks a contributor! - Fixes an issue where the `astro:page-load` event did not fire on initial page loads.

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Fonts API only**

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

- [[ref]]([ref]) [`8c8aee6`]([ref]) Thanks a contributor! - Fixes an issue when importing using an import alias a file with a name matching a directory name.

- [[ref]]([ref]) [`f125a73`]([ref]) Thanks a contributor! - Fixes a vite warning log during builds when using npm

- [[ref]]([ref]) [`6f82aae`]([ref]) Thanks a contributor! - Fixes a regression where `build.serverEntry` stopped working as expected.

- [[ref]]([ref]) [`674b63f`]([ref]) Thanks a contributor! - Excludes `astro:*` and `virtual:astro:*` from client optimizeDeps in core. Needed for prefetch users since virtual modules are now in the dependency graph.

- [[ref]]([ref]) [`44daecf`]([ref]) Thanks a contributor! - Fixes form actions incorrectly auto-executing during error page rendering. When an error page (e.g. 404) is rendered, form actions from the original request are no longer executed, since the full request handling pipeline is not active.

- [[ref]]([ref]) [`a91da9f`]([ref]) Thanks a contributor! - Reverts changes made to TSConfig templates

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

- [[ref]]([ref]) [`9265546`]([ref]) Thanks a contributor! - Fixes scripts in components not rendering when a sibling `<Fragment slot="...">` exists but is unused

- Updated dependencies [[`bbb5811`]([ref]), [`4ebc1e3`]([ref]), [`cb99214`]([ref]), [`80f0225`]([ref]), [`727b0a2`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`1fa4177`]([ref]), [`7c55f80`]([ref]), [`cf6ea6b`]([ref]), [`6f19ecc`]([ref]), [`f94d3c5`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/markdown-remark@7.0.0
  - @astrojs/internal-helpers@0.8.0

## 6.0.0-beta.20

### Major Changes

- [[ref]]([ref]) [`33d6146`]([ref]) Thanks a contributor! - Throws an error when `getImage()` from `astro:assets` is called on the client - ([v6 upgrade guidance](https://v6.docs.astro.build/en/guides/upgrade-to/v6/#changed-getimage-throws-when-called-on-the-client))

### Minor Changes

- [[ref]]([ref]) [`4e7f3e8`]([ref]) Thanks a contributor! - Updates the internal logic during SSR by providing additional metadata for UI framework integrations.

- [[ref]]([ref]) [`2de969d`]([ref]) Thanks a contributor! - Adds a new `clientAddress` option to the `createContext()` function

  Providing this value gives adapter and middleware authors explicit control over the client IP address. When not provided, accessing `clientAddress` throws an error consistent with other contexts where it is not set by the adapter.

  Additionally, both of the official Netlify and Vercel adapters have been updated to provide this information in their edge middleware.

  ```js
  import { createContext } from 'astro/middleware';

  createContext({
    clientAddress: context.headers.get('x-real-ip'),
  });
  ```

- [[ref]]([ref]) [`f9ee868`]([ref]) Thanks a contributor! - Adds a new `security.serverIslandBodySizeLimit` configuration option

  Server island POST endpoints now enforce a body size limit, similar to the existing `security.actionBodySizeLimit` for Actions. The new option defaults to `1048576` (1 MB) and can be configured independently.

  Requests exceeding the limit are rejected with a 413 response. You can customize the limit in your Astro config:

  ```js
  export default defineConfig({
    security: {
      serverIslandBodySizeLimit: 2097152, // 2 MB
    },
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`7ac43c7`]([ref]) Thanks a contributor! - Improves `astro info` by supporting more operating systems when copying the information to the clipboard.

- [[ref]]([ref]) [`e0ac125`]([ref]) Thanks a contributor! - Prevents `vite.envPrefix` misconfiguration from exposing `access: "secret"` environment variables in client-side bundles. Astro now throws a clear error at startup if any `vite.envPrefix` entry matches a variable declared with `access: "secret"` in `env.schema`.

  For example, the following configuration will throw an error for `API_SECRET` because it's defined as `secret` its name matches `['PUBLIC_', 'API_']` defined in `env.schema`:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    env: {
      schema: {
        API_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
        API_URL: envField.string({ context: 'server', access: 'public', optional: true }),
      },
    },
    vite: {
      envPrefix: ['PUBLIC_', 'API_'],
    },
  });
  ```

- [[ref]]([ref]) [`4ebc1e3`]([ref]) Thanks a contributor! - Fixes an issue where the computed `clientAddress` was incorrect in cases of a Request header with multiple values. The `clientAddress` is now also validated to contain only characters valid in IP addresses, rejecting injection payloads.

- [[ref]]([ref]) [`e9a9cc6`]([ref]) Thanks a contributor! - Hardens error page response merging to ensure framing headers from the original response are not carried over to the rendered error page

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

- [[ref]]([ref]) [`02e24d9`]([ref]) Thanks a contributor! - Fixes CSRF origin check mismatch by passing the actual server listening port to `createRequest`, ensuring the constructed URL origin includes the correct port (e.g., `http://localhost:4321` instead of `http://localhost`). Also restricts `X-Forwarded-Proto` to only be trusted when `allowedDomains` is configured.

- [[ref]]([ref]) [`6328f1a`]([ref]) Thanks a contributor! - Hardens internal cookie parsing to use a null-prototype object consistently for the fallback path, aligning with how the cookie library handles parsed values

- [[ref]]([ref]) [`631aaed`]([ref]) Thanks a contributor! - Hardens URL pathname normalization to consistently handle backslash characters after decoding, ensuring middleware and router see the same canonical pathname

- [[ref]]([ref]) [`8939751`]([ref]) Thanks a contributor! - Fixes an issue where it wasn't possible to set `experimental.queuedRendering.poolSize` to `0`.

- [[ref]]([ref]) [`44daecf`]([ref]) Thanks a contributor! - Fixes form actions incorrectly auto-executing during error page rendering. When an error page (e.g. 404) is rendered, form actions from the original request are no longer executed, since the full request handling pipeline is not active.

- [[ref]]([ref]) [`a91da9f`]([ref]) Thanks a contributor! - Reverts changes made to TSConfig templates

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3
  - @astrojs/markdown-remark@7.0.0-beta.11

## 6.0.0-beta.19

### Patch Changes

- [[ref]]([ref]) [`f49a27f`]([ref]) Thanks a contributor! - Fixed an issue where queued rendering wasn't correctly re-using the saved nodes.

- [[ref]]([ref]) [`12ca621`]([ref]) Thanks a contributor! - Improves internal state retention for persisted elements during view transitions, especially avoiding WebGL context loss in Safari and resets of CSS transitions and iframes in modern Chromium and Firefox browsers

- [[ref]]([ref]) [`b6c64d1`]([ref]) Thanks a contributor! - Hardens the dev server by validating Sec-Fetch metadata headers to restrict cross-origin subresource requests

- [[ref]]([ref]) [`faedcc4`]([ref]) Thanks a contributor! - Fixes a bug where some requests to the dev server didn't start with the leading `/`.

- Updated dependencies [[`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.2
  - @astrojs/markdown-remark@7.0.0-beta.10

## 6.0.0-beta.18

### Major Changes

- [[ref]]([ref]) [`1118ac4`]([ref]) Thanks a contributor! - Changes TypeScript configuration - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-typescript-configuration))

- [[ref]]([ref]) [`6f19ecc`]([ref]) Thanks a contributor! - Updates dependency `shiki` to v4

  Check [Shiki's upgrade guide](https://shiki.style/blog/v4).

### Minor Changes

- [[ref]]([ref]) [`66449c9`]([ref]) Thanks a contributor! - Adds `preserveBuildClientDir` option to adapter features

  Adapters can now opt in to preserving the client/server directory structure for static builds by setting `preserveBuildClientDir: true` in their adapter features. When enabled, static builds will output files to `build.client` instead of directly to `outDir`.

  This is useful for adapters that require a consistent directory structure regardless of the build output type, such as deploying to platforms with specific file organization requirements.

  ```js
  // my-adapter/index.js
  export default function myAdapter() {
    return {
      name: 'my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: 'my-adapter',
            adapterFeatures: {
              buildOutput: 'static',
              preserveBuildClientDir: true,
            },
          });
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`08437d5`]([ref]) Thanks a contributor! - Adds two new experimental flags for a Route Caching API and further configuration-level Route Rules for controlling SSR response caching.

  Route caching gives you a platform-agnostic way to cache server-rendered responses, based on web standard cache headers. You set caching directives in your routes using `Astro.cache` (in `.astro` pages) or `context.cache` (in API routes and middleware), and Astro translates them into the appropriate headers or runtime behavior depending on your adapter. You can also define cache rules for routes declaratively in your config using `experimental.routeRules`, without modifying route code.

  This feature requires on-demand rendering. Prerendered pages are already static and do not use route caching.

  #### Getting started

  Enable the feature by configuring `experimental.cache` with a cache provider in your Astro config:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import node from '@astrojs/node';
  import { memoryCache } from 'astro/config';

  export default defineConfig({
    adapter: node({ mode: 'standalone' }),
    experimental: {
      cache: {
        provider: memoryCache(),
      },
    },
  });
  ```

  #### Using `Astro.cache` and `context.cache`

  In `.astro` pages, use `Astro.cache.set()` to control caching:

  ```astro
  ---
  // src/pages/index.astro
  Astro.cache.set({
    maxAge: 120, // Cache for 2 minutes
    swr: 60, // Serve stale for 1 minute while revalidating
    tags: ['home'], // Tag for targeted invalidation
  });
  ---

  <html>
    <body>Cached page</body>
  </html>
  ```

  In API routes and middleware, use `context.cache`:

  ```ts
  // src/pages/api/data.ts
  export function GET(context) {
    context.cache.set({
      maxAge: 300,
      tags: ['api', 'data'],
    });
    return Response.json({ ok: true });
  }
  ```

  #### Cache options

  `cache.set()` accepts the following options:
  - **`maxAge`** (number): Time in seconds the response is considered fresh.
  - **`swr`** (number): Stale-while-revalidate window in seconds. During this window, stale content is served while a fresh response is generated in the background.
  - **`tags`** (string[]): Cache tags for targeted invalidation. Tags accumulate across multiple `set()` calls within a request.
  - **`lastModified`** (Date): When multiple `set()` calls provide `lastModified`, the most recent date wins.
  - **`etag`** (string): Entity tag for conditional requests.

  Call `cache.set(false)` to explicitly opt out of caching for a request.

  Multiple calls to `cache.set()` within a single request are merged: scalar values use last-write-wins, `lastModified` uses most-recent-wins, and tags accumulate.

  #### Invalidation

  Purge cached entries by tag or path using `cache.invalidate()`:

  ```ts
  // Invalidate all entries tagged 'data'
  await context.cache.invalidate({ tags: ['data'] });

  // Invalidate a specific path
  await context.cache.invalidate({ path: '/api/data' });
  ```

  #### Config-level route rules

  Use `experimental.routeRules` to set default cache options for routes without modifying route code. Supports Nitro-style shortcuts for ergonomic configuration:

  ```js
  import { memoryCache } from 'astro/config';

  export default defineConfig({
    experimental: {
      cache: {
        provider: memoryCache(),
      },
      routeRules: {
        // Shortcut form (Nitro-style)
        '/api/*': { swr: 600 },

        // Full form with nested cache
        '/products/*': { cache: { maxAge: 3600, tags: ['products'] } },
      },
    },
  });
  ```

  Route patterns support static paths, dynamic parameters (`[slug]`), and rest parameters (`[...path]`). Per-route `cache.set()` calls merge with (and can override) the config-level defaults.

  You can also read the current cache state via `cache.options`:

  ```ts
  const { maxAge, swr, tags } = context.cache.options;
  ```

  #### Cache providers

  Cache behavior is determined by the configured **cache provider**. There are two types:
  - **CDN providers** set response headers (e.g. `CDN-Cache-Control`, `Cache-Tag`) and let the CDN handle caching. Astro strips these headers before sending the response to the client.
  - **Runtime providers** implement `onRequest()` to intercept and cache responses in-process, adding an `X-Astro-Cache` header (HIT/MISS/STALE) for observability.

  #### Built-in memory cache provider

  Astro includes a built-in, in-memory LRU runtime cache provider. Import `memoryCache` from `astro/config` to configure it.

  Features:
  - In-memory LRU cache with configurable max entries (default: 1000)
  - Stale-while-revalidate support
  - Tag-based and path-based invalidation
  - `X-Astro-Cache` response header: `HIT`, `MISS`, or `STALE`
  - Query parameter sorting for better hit rates (`?b=2&a=1` and `?a=1&b=2` hit the same entry)
  - Common tracking parameters (`utm_*`, `fbclid`, `gclid`, etc.) excluded from cache keys by default
  - `Vary` header support — responses that set `Vary` automatically get separate cache entries per variant
  - Configurable query parameter filtering via `query.exclude` (glob patterns) and `query.include` (allowlist)

  For more information on enabling and using this feature in your project, see the [Experimental Route Caching docs](https://docs.astro.build/en/reference/experimental-flags/route-caching/).
  For a complete overview and to give feedback on this experimental API, see the [Route Caching RFC]([ref]).

### Patch Changes

- [[ref]]([ref]) [`e6e146c`]([ref]) Thanks a contributor! - Fixes action route handling to return 404 for requests to prototype method names like `constructor` or `toString` used as action paths

- [[ref]]([ref]) [`862d77b`]([ref]) Thanks a contributor! - Fixes i18n fallback middleware intercepting non-404 responses

  The fallback middleware was triggering for all responses with status >= 300, including legitimate 3xx redirects, 403 forbidden, and 5xx server errors. This broke auth flows and form submissions on localized server routes. The fallback now correctly only triggers for 404 (page not found) responses.

- [[ref]]([ref]) [`829182b`]([ref]) Thanks a contributor! - Fixes server islands returning a 500 error in dev mode for adapters that do not set `adapterFeatures.buildOutput` (e.g. `@astrojs/netlify`)

- [[ref]]([ref]) [`573d188`]([ref]) Thanks a contributor! - Fixes a bug that caused `session.regenerate()` to silently lose session data

  Previously, regenerated session data was not saved under the new session ID unless `set()` was also called.

- [[ref]]([ref]) [`1a323e5`]([ref]) Thanks a contributor! - Fix regression where SVG images in content collection `image()` fields could not be rendered as inline components. This behavior is now restored while preserving the TLA deadlock fix.

- [[ref]]([ref]) [`c5016fc`]([ref]) Thanks a contributor! - Removes an escape hatch that skipped attribute escaping for URL values containing `&`, ensuring all dynamic attribute values are consistently escaped

- [[ref]]([ref]) [`fabb710`]([ref]) Thanks a contributor! - Fixes cookie handling during error page rendering to ensure cookies set by middleware are consistently included in the response

- [[ref]]([ref]) [`9d9699c`]([ref]) Thanks a contributor! - Hardens `clientAddress` resolution to respect `security.allowedDomains` for `X-Forwarded-For`, consistent with the existing handling of `X-Forwarded-Host`, `X-Forwarded-Proto`, and `X-Forwarded-Port`. The `X-Forwarded-For` header is now only used to determine `Astro.clientAddress` when the request's host has been validated against an `allowedDomains` entry. Without a matching domain, `clientAddress` falls back to the socket's remote address.

- [[ref]]([ref]) [`a9fd221`]([ref]) Thanks a contributor! - Fixes images not working in MDX when using the Cloudflare adapter in certain cases

- [[ref]]([ref]) [`4db2089`]([ref]) Thanks a contributor! - Fixes the links to Astro Docs to match the v6 structure.

- [[ref]]([ref]) [`4000aaa`]([ref]) Thanks a contributor! - Ensures that URLs with multiple leading slashes (e.g. `//admin`) are normalized to a single slash before reaching middleware, so that pathname checks like `context.url.pathname.startsWith('/admin')` work consistently regardless of the request URL format

- [[ref]]([ref]) [`918d394`]([ref]) Thanks a contributor! - Fixes an issue where a session ID from a cookie with no matching server-side data was accepted as-is. The session now generates a new ID when the cookie value has no corresponding storage entry.

- [[ref]]([ref]) [`3b4252a`]([ref]) Thanks a contributor! - Hardens config-based redirects with catch-all parameters to prevent producing protocol-relative URLs (e.g. `//example.com`) in the `Location` header

- [[ref]]([ref]) [`14f37b8`]([ref]) Thanks a contributor! - Fixes a case where internal headers may leak when rendering error pages

- Updated dependencies [[`6f19ecc`]([ref]), [`f94d3c5`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.9

## 6.0.0-beta.17

### Minor Changes

- [[ref]]([ref]) [`5b99e90`]([ref]) Thanks a contributor! - Adds a new `middlewareMode` adapter feature to replace the previous `edgeMiddleware` option.

  This feature only impacts adapter authors. If your adapter supports `edgeMiddleware`, you should upgrade to the new `middlewareMode` option to specify the middleware mode for your adapter as soon as possible. The `edgeMiddleware` feature is deprecated and will be removed in a future major release.

  ```diff
  export default function createIntegration() {
    return {
      name: '@example/my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: '@example/my-adapter',
            serverEntrypoint: '@example/my-adapter/server.js',
            adapterFeatures: {
  -            edgeMiddleware: true
  +            middlewareMode: 'edge'
            }
          });
        },
      },
    };
  }
  ```

### Patch Changes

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

- Updated dependencies [[`1fa4177`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.8

## 6.0.0-beta.16

### Minor Changes

- [[ref]]([ref]) [`0dd9d00`]([ref]) Thanks a contributor! - Removes redundant `fetchpriority` attributes from the output of Astro’s `<Image>` component

  Previously, Astro would always include `fetchpriority="auto"` on images not using the `priority` attribute.
  However, this is the default value, so specifying it is redundant. This change omits the attribute by default.

### Patch Changes

- [[ref]]([ref]) [`7150a2e`]([ref]) Thanks a contributor! - Fixes a build error when generating projects with 100k+ static routes.

- [[ref]]([ref]) [`5bc2b2c`]([ref]) Thanks a contributor! - Fixes a deadlock that occurred when using SVG images in content collections

- [[ref]]([ref]) [`d5a888b`]([ref]) Thanks a contributor! - Removes the `cssesc` dependency

  This CommonJS dependency could sometimes cause errors because Astro is ESM-only. It is now replaced with a built-in ESM-friendly implementation.

## 6.0.0-beta.15

### Minor Changes

- [[ref]]([ref]) [`32b4302`]([ref]) Thanks a contributor! - Adds a new experimental flag `queuedRendering` to enable a queue-based rendering engine

  The new engine is based on a two-pass process, where the first pass
  traverses the tree of components, emits an ordered queue, and then the queue is rendered.

  The new engine does not use recursion, and comes with two customizable options.

  Early benchmarks showed significant speed improvements and memory efficiency in big projects.

  #### Queue-rendered based

  The new engine can be enabled in your Astro config with `experimental.queuedRendering.enabled` set to `true`, and can be further customized with additional sub-features.

  ```js
  // astro.config.mjs
  export default defineConfig({
    experimental: {
      queuedRendering: {
        enabled: true,
      },
    },
  });
  ```

  #### Pooling

  With the new engine enabled, you now have the option to have a pool of nodes that can be saved and reused across page rendering. Node pooling has no effect when rendering pages on demand (SSR) because these rendering requests don't share memory. However, it can be very useful for performance when building static pages.

  ```js
  // astro.config.mjs
  export default defineConfig({
    experimental: {
      queuedRendering: {
        enabled: true,
        poolSize: 2000, // store up to 2k nodes to be reused across renderers
      },
    },
  });
  ```

  #### Content caching

  The new engine additionally unlocks a new `contentCache` option. This allows you to cache values of nodes during the rendering phase. This is currently a boolean feature with no further customization (e.g. size of cache) that uses sensible defaults for most large content collections:

  When disabled, the pool engine won't cache strings, but only types.

  ```js
  // astro.config.mjs
  export default defineConfig({
    experimental: {
      queuedRendering: {
        enabled: true,
        contentCache: true, // enable re-use of node values
      },
    },
  });
  ```

  For more information on enabling and using this feature in your project, see the [experimental queued rendering docs](https://docs.astro.build/en/reference/experimental-flags/queued-rendering/) for more details.

- [[ref]]([ref]) [`d43841d`]([ref]) Thanks a contributor! - Adds a new `experimental.rustCompiler` flag to opt into the experimental Rust-based Astro compiler

  This experimental compiler is faster, provides better error messages, and generally has better support for modern JavaScript, TypeScript, and CSS features.

  After enabling in your Astro config, the `@astrojs/compiler-rs` package must also be installed into your project separately:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      rustCompiler: true,
    },
  });
  ```

  This new compiler is still in early development and may exhibit some differences compared to the existing Go-based compiler. Notably, this compiler is generally more strict in regard to invalid HTML syntax and may throw errors in cases where the Go-based compiler would have been more lenient. For example, unclosed tags (e.g. `<p>My paragraph`) will now result in errors.

  For more information about using this experimental feature in your project, especially regarding expected differences and limitations, please see the [experimental Rust compiler reference docs](https://docs.astro.build/en/reference/experimental-flags/rust-compiler/). To give feedback on the compiler, or to keep up with its development, see the [RFC for a new compiler for Astro]([ref]) for more information and discussion.

### Patch Changes

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the use of the Astro internal logger couldn't work with Cloudflare Vite plugin.

- [[ref]]([ref]) [`e14a51d`]([ref]) Thanks a contributor! - Removes types for the `astro:ssr-manifest` module, which was removed

- [[ref]]([ref]) [`957b9fe`]([ref]) Thanks a contributor! - Improves compatibility of the built-in image endpoint with runtimes that don't support CJS dependencies correctly

- [[ref]]([ref]) [`4c1a801`]([ref]) Thanks a contributor! - Reverts the support of Shiki with CSP. Unfortunately, after exhaustive tests, the highlighter can't be supported to cover all cases.

  Adds a warning when both Content Security Policy (CSP) and Shiki syntax highlighting are enabled, as they are incompatible due to Shiki's use of inline styles

- [[ref]]([ref]) [`f6473fd`]([ref]) Thanks a contributor! - Improves `.astro` component SSR rendering performance by up to 2x.

  This includes several optimizations to the way that Astro generates and renders components on the server. These are mostly micro-optimizations, but they add up to a significant improvement in performance. Most pages will benefit, but pages with many components will see the biggest improvement, as will pages with lots of strings (e.g. text-heavy pages with lots of HTML elements).

- [[ref]]([ref]) [`999a7dd`]([ref]) Thanks a contributor! - Fixes font flash (FOUT) during ClientRouter navigation by preserving inline `<style>` elements and font preload links in the head during page transitions.

  Previously, `@font-face` declarations from the `<Font>` component were removed and re-inserted on every client-side navigation, causing the browser to re-evaluate them.

- [[ref]]([ref]) [`a92333c`]([ref]) Thanks a contributor! - Fixes a build error when generating projects with a large number of static routes

- [[ref]]([ref]) [`be1c87e`]([ref]) Thanks a contributor! - Fixes an issue where original (unoptimized) images from prerendered pages could be kept in the build output during SSR builds.

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the use of the `Code` component would result in an unexpected error.

- [[ref]]([ref]) [`98ea30c`]([ref]) Thanks a contributor! - Add a default body size limit for server actions to prevent oversized requests from exhausting memory.

- [[ref]]([ref]) [`30cd6db`]([ref]) Thanks a contributor! - Fixes an issue where the new Astro v6 development server didn't log anything when navigating the pages.

- [[ref]]([ref]) [`1ed07bf`]([ref]) Thanks [a contributor](https://github.com/apps/renovate)! - Upgrades `devalue` to v5.6.3

- [[ref]]([ref]) [`9d293c2`]([ref]) Thanks a contributor! - Fixes a case where `<script>` tags from components passed as slots to server islands were not included in the response

- [[ref]]([ref]) [`35bc814`]([ref]) Thanks a contributor! - Fixes an issue where allowlists were not being enforced when handling remote images

## 6.0.0-beta.14

### Patch Changes

- [[ref]]([ref]) [`d789452`]([ref]) Thanks a contributor! - Clear the route cache on content changes so slug pages reflect updated data during dev.

- [[ref]]([ref]) [`170ed89`]([ref]) Thanks a contributor! - Fix X-Forwarded-Proto validation when allowedDomains includes both protocol and hostname fields. The protocol check no longer fails due to hostname mismatch against the hardcoded test URL.

- [[ref]]([ref]) [`e959698`]([ref]) Thanks a contributor! - Fixes an issue where warnings would be logged during the build using one of the official adapters

## 6.0.0-beta.13

### Major Changes

- [[ref]]([ref]) [`84d6efd`]([ref]) Thanks a contributor! - Changes how styles applied to code blocks are emitted to support CSP - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-how-shiki-code-block-styles-are-emitted))

### Minor Changes

- [[ref]]([ref]) [`a509941`]([ref]) Thanks a contributor! - Adds a new build-in font provider `npm` to access fonts installed as NPM packages

  You can now add web fonts specified in your `package.json` through Astro's type-safe Fonts API. The `npm` font provider allows you to add fonts either from locally installed packages in `node_modules` or from a CDN.

  Set `fontProviders.npm()` as your fonts provider along with the required `name` and `cssVariable` values, and add `options` as needed:

  ```js
  import { defineConfig, fontProviders } from 'astro/config';

  export default defineConfig({
    experimental: {
      fonts: [
        {
          name: 'Roboto',
          provider: fontProviders.npm(),
          cssVariable: '--font-roboto',
        },
      ],
    },
  });
  ```

  See the [NPM font provider reference documentation](https://docs.astro.build/en/reference/font-provider-reference/#npm) for more details.

- [[ref]]([ref]) [`5b8f573`]([ref]) Thanks a contributor! - Adds a new optional `embeddedLangs` prop to the `<Code />` component to support languages beyond the primary `lang`

  This allows, for example, highlighting `.vue` files with a `<script setup lang="tsx">` block correctly:

  ```astro
  ---
  import { Code } from 'astro:components';

  const code = `
  <script setup lang="tsx">
  const Text = ({ text }: { text: string }) => <div>{text}</div>;
  </script>
  
  <template>
    <Text text="hello world" />
  </template>`;
  ---

  <Code {code} lang="vue" embeddedLangs={['tsx']} />
  ```

  See the [`<Code />` component documentation](https://docs.astro.build/en/guides/syntax-highlighting/#code-) for more details.

- [[ref]]([ref]) [`7be3308`]([ref]) Thanks a contributor! - Adds `streaming` option to the `createApp()` function in the Adapter API, mirroring the same functionality available when creating a new `App` instance

  An adapter's `createApp()` function now accepts `streaming` (defaults to `true`) as an option. HTML streaming breaks a document into chunks to send over the network and render on the page in order. This normally results in visitors seeing your HTML as fast as possible but factors such as network conditions and waiting for data fetches can block page rendering.

  HTML streaming helps with performance and generally provides a better visitor experience. In most cases, disabling streaming is not recommended.

  However, when you need to disable HTML streaming (e.g. your host only supports non-streamed HTML caching at the CDN level), you can opt out of the default behavior by passing `streaming: false` to `createApp()`:

  ```ts
  import { createApp } from 'astro/app/entrypoint';

  const app = createApp({ streaming: false });
  ```

  See more about [the `createApp()` function](https://docs.astro.build/en/reference/adapter-reference/#createapp) in the Adapter API reference.

### Patch Changes

- [[ref]]([ref]) [`9760404`]([ref]) Thanks a contributor! - Improves rendering by preserving `hidden="until-found"` value in attributes

- [[ref]]([ref]) [`58df907`]([ref]) Thanks a contributor! - Improves the JSDoc annotations for the `AstroAdapter` type

- [[ref]]([ref]) [`07f6610`]([ref]) Thanks a contributor! - Avoid bundling SSR renderers when only API endpoints are dynamic

- [[ref]]([ref]) [`a4406b4`]([ref]) Thanks a contributor! - Fixes a case where `context.csp` was logging warnings in development that should be logged in production only

- Updated dependencies [[`84d6efd`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.7

## 6.0.0-beta.12

### Major Changes

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Deprecates `loadManifest()` and `loadApp()` from `astro/app/node` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-loadmanifest-and-loadapp-from-astroappnode-adapter-api))

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the v6 beta Adapter API only**: renames `entryType` to `entrypointResolution` and updates possible values

  Astro 6 introduced a way to let adapters have more control over the entrypoint by passing `entryType: 'self'` to `setAdapter()`. However during beta development, the name was unclear and confusing.

  `entryType` is now renamed to `entrypointResolution` and its possible values are updated:
  - `legacy-dynamic` becomes `explicit`.
  - `self` becomes `auto`.

  If you are building an adapter with v6 beta and specifying `entryType`, update it:

  ```diff
  setAdapter({
      // ...
  -    entryType: 'legacy-dynamic'
  +    entrypointResolution: 'explicit'
  })

  setAdapter({
      // ...
  -    entryType: 'self'
  +    entrypointResolution: 'auto'
  })
  ```

- [[ref]]([ref]) [`9f21b24`]([ref]) Thanks a contributor! - Deprecates `createExports()` and `start()` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-createexports-and-start-adapter-api))

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Deprecates `NodeApp` from `astro/app/node` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-nodeapp-from-astroappnode-adapter-api))

- [[ref]]([ref]) [`aedbbd8`]([ref]) Thanks a contributor! - Changes how styles of responsive images are emitted - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-how-responsive-image-styles-are-emitted))

### Minor Changes

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Exports new `createRequest()` and `writeResponse()` utilities from `astro/app/node`

  To replace the deprecated `NodeApp.createRequest()` and `NodeApp.writeResponse()` methods, the `astro/app/node` module now exposes new `createRequest()` and `writeResponse()` utilities. These can be used to convert a NodeJS `IncomingMessage` into a web-standard `Request` and stream a web-standard `Response` into a NodeJS `ServerResponse`:

  ```js
  import { createApp } from 'astro/app/entrypoint';
  import { createRequest, writeResponse } from 'astro/app/node';
  import { createServer } from 'node:http';

  const app = createApp();

  const server = createServer(async (req, res) => {
    const request = createRequest(req);
    const response = await app.render(request);
    await writeResponse(response, res);
  });
  ```

- [[ref]]([ref]) [`aedbbd8`]([ref]) Thanks a contributor! - Adds support for responsive images when `security.csp` is enabled, out of the box.

  Astro's implementation of responsive image styles has been updated to be compatible with a configured Content Security Policy.

  Instead of, injecting style elements at runtime, Astro will now generate your styles at build time using a combination of `class=""` and `data-*` attributes. This means that your processed styles are loaded and hashed out of the box by Astro.

  If you were previously choosing between Astro's CSP feature and including responsive images on your site, you may now use them together.

### Patch Changes

- [[ref]]([ref]) [`2c6484a`]([ref]) Thanks a contributor! - Fixes behavior when shortcuts are used before server is ready

- [[ref]]([ref]) [`a93c81d`]([ref]) Thanks a contributor! - Fix dev reloads for content collection Markdown updates under Vite 7.

- [[ref]]([ref]) [`dfe2e22`]([ref]) Thanks a contributor! - Fixes the types of `createApp()` exported from `astro/app/entrypoint`

- [[ref]]([ref]) [`6c60b05`]([ref]) Thanks a contributor! - Fixes a case where setting `vite.server.allowedHosts: true` was turned into an invalid array

- [[ref]]([ref]) [`7038f07`]([ref]) Thanks a contributor! - Improves CLI styling

## 6.0.0-beta.11

### Major Changes

- [[ref]]([ref]) [`8780ff2`]([ref]) Thanks a contributor! - Adds support for converting SVGs to raster images (PNGs, WebP, etc) to the default Sharp image service - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-svg-rasterization))

### Minor Changes

- [[ref]]([ref]) [`ee7e53f`]([ref]) Thanks a contributor! - Updates the Adapter API to allow providing a `serverEntrypoint` when using `entryType: 'self'`

  Astro 6 introduced a new powerful yet simple Adapter API for defining custom server entrypoints. You can now call `setAdapter()` with the `entryType: 'self'` option and specify your custom `serverEntrypoint`:

  ```js
  export function myAdapter() {
    return {
      name: 'my-adapter',
      hooks: {
        'astro:config:done': ({ setAdapter }) => {
          setAdapter({
            name: 'my-adapter',
            entryType: 'self',
            serverEntrypoint: 'my-adapter/server.js',
            supportedAstroFeatures: {
              // ...
            },
          });
        },
      },
    };
  }
  ```

  If you need further customization at the Vite level, you can omit `serverEntrypoint` and instead specify your custom server entrypoint with [`vite.build.rollupOptions.input`](https://rollupjs.org/configuration-options/#input).

### Patch Changes

- [[ref]]([ref]) [`b47a4e1`]([ref]) Thanks a contributor! - Fixes a race condition in the content layer which could result in dropped content collection entries.

- [[ref]]([ref]) [`50c9129`]([ref]) Thanks a contributor! - Fixes a case where `build.serverEntry` would not be respected when using the new Adapter API

- [[ref]]([ref]) [`d653b86`]([ref]) Thanks a contributor! - Improves Host header handling for SSR deployments behind proxies

## 6.0.0-beta.10

### Minor Changes

- [[ref]]([ref]) [`3928b87`]([ref]) Thanks a contributor! - Adds a new optional `getRemoteSize()` method to the Image Service API.

  Previously, `inferRemoteSize()` had a fixed implementation that fetched the entire image to determine its dimensions.
  With this new helper function that extends `inferRemoteSize()`, you can now override or extend how remote image metadata is retrieved.

  This enables use cases such as:
  - Caching: Storing image dimensions in a database or local cache to avoid redundant network requests.
  - Provider APIs: Using a specific image provider's API (like Cloudinary or Vercel) to get dimensions without downloading the file.

  For example, you can add a simple cache layer to your existing image service:

  ```js
  const cache = new Map();

  const myService = {
    ...baseService,
    async getRemoteSize(url, imageConfig) {
      if (cache.has(url)) return cache.get(url);

      const result = await baseService.getRemoteSize(url, imageConfig);
      cache.set(url, result);
      return result;
    },
  };
  ```

  See the [Image Services API reference documentation](https://docs.astro.build/en/reference/image-service-reference/#getremotesize) for more information.

- [[ref]]([ref]) [`a164c77`]([ref]) Thanks a contributor! - Updates the Integration API to add `setPrerenderer()` to the `astro:build:start` hook, allowing adapters to provide custom prerendering logic.

  The new API accepts either an `AstroPrerenderer` object directly, or a factory function that receives the default prerenderer:

  ```js
  'astro:build:start': ({ setPrerenderer }) => {
    setPrerenderer((defaultPrerenderer) => ({
      name: 'my-prerenderer',
      async setup() {
        // Optional: called once before prerendering starts
      },
      async getStaticPaths() {
        // Returns array of { pathname: string, route: RouteData }
        return defaultPrerenderer.getStaticPaths();
      },
      async render(request, { routeData }) {
        // request: Request
        // routeData: RouteData
        // Returns: Response
      },
      async teardown() {
        // Optional: called after all pages are prerendered
      }
    }));
  }
  ```

  Also adds the `astro:static-paths` virtual module, which exports a `StaticPaths` class for adapters to collect all prerenderable paths from within their target runtime. This is useful when implementing a custom prerenderer that runs in a non-Node environment:

  ```js
  // In your adapter's request handler (running in target runtime)
  import { App } from 'astro/app';
  import { StaticPaths } from 'astro:static-paths';

  export function createApp(manifest) {
    const app = new App(manifest);

    return {
      async fetch(request) {
        const { pathname } = new URL(request.url);

        // Expose endpoint for prerenderer to get static paths
        if (pathname === '/__astro_static_paths') {
          const staticPaths = new StaticPaths(app);
          const paths = await staticPaths.getAll();
          return new Response(JSON.stringify({ paths }));
        }

        // Normal request handling
        return app.render(request);
      },
    };
  }
  ```

  See the [adapter reference](https://docs.astro.build/en/reference/adapter-reference/#custom-prerenderer) for more details on implementing a custom prerenderer.

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Adds a new `emitClientAsset` function to `astro/assets/utils` for integration authors. This function allows emitting assets that will be moved to the client directory during SSR builds, useful for assets referenced in server-rendered content that need to be available on the client.

  ```ts
  import { emitClientAsset } from 'astro/assets/utils';

  // Inside a Vite plugin's transform or load hook
  const handle = emitClientAsset(this, {
    type: 'asset',
    name: 'my-image.png',
    source: imageBuffer,
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`c5ea720`]([ref]) Thanks a contributor! - Improves error message when a dynamic redirect destination does not match any existing route.

  Previously, configuring a redirect like `/categories/[category]` → `/categories/[category]/1` in static output mode would fail with a misleading "getStaticPaths required" error. Now, Astro detects this early and provides a clear error explaining that the destination does not match any existing route.

- [[ref]]([ref]) [`10b0422`]([ref]) Thanks a contributor! - Fixes `Astro.rewrite` returning 404 when rewriting to a URL with non-ASCII characters

  When rewriting to a path containing non-ASCII characters (e.g., `/redirected/héllo`), the route lookup compared encoded `distURL` hrefs against decoded pathnames, causing the comparison to always fail and resulting in a 404. This fix compares against the encoded pathname instead.

- [[ref]]([ref]) [`a18d727`]([ref]) Thanks a contributor! - Fixes an issue where the `add` command could accept any arbitrary value, leading the possible command injections. Now `add` and `--add` accepts
  values that are only acceptable npmjs.org names.

- [[ref]]([ref]) [`840fbf9`]([ref]) Thanks a contributor! - Fixes an issue where `.sql` files (and other non-asset module types) were incorrectly moved to the client assets folder during SSR builds, causing "no such module" errors at runtime.

  The `ssrMoveAssets` function now reads the Vite manifest to determine which files are actual client assets (CSS and static assets like images) and only moves those, leaving server-side module files in place.

- [[ref]]([ref]) [`68770ef`]([ref]) Thanks a contributor! - Upgrade to @astrojs/compiler@3.0.0-beta

- Updated dependencies [[`a164c77`]([ref]), [`a18d727`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.1
  - @astrojs/markdown-remark@7.0.0-beta.6

## 6.0.0-beta.9

### Patch Changes

- [[ref]]([ref]) [`cc3c46c`]([ref]) Thanks a contributor! - Fixes an issue where CSP headers were incorrectly injected in the development server.

- [[ref]]([ref]) [`c546563`]([ref]) Thanks a contributor! - Improves the `AstroAdapter` type and how legacy adapters are handled

- [[ref]]([ref]) [`bf62b6f`]([ref]) Thanks a contributor! - Removes unintended logging

## 6.0.0-beta.8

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

- [[ref]]([ref]) [`4fca170`]([ref]) Thanks a contributor! - Fixes an issue where CSS from unused components, when using content collections, could be incorrectly included between page navigations in development mode.

- [[ref]]([ref]) [`54e5cc4`]([ref]) Thanks a contributor! - fix: avoid creating unused images during build in Picture component

- [[ref]]([ref]) [`53b125b`]([ref]) Thanks a contributor! - Fixes an issue where adding or removing `<style>` tags in Astro components would not visually update styles during development without restarting the development server.

- Updated dependencies [[`80f0225`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.5

## 6.0.0-beta.7

### Minor Changes

- [[ref]]([ref]) [`4cd3fe4`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to better setup types, by adding `./worker-configuration.d.ts` to tsconfig includes and a `generate-types` script to package.json

- [[ref]]([ref]) [`a257c4c`]([ref]) Thanks a contributor! - Passes collection name to live content loaders

  Live content collection loaders now receive the collection name as part of their parameters. This is helpful for loaders that manage multiple collections or need to differentiate behavior based on the collection being accessed.

  ```ts
  export function storeLoader({ field, key }) {
    return {
      name: 'store-loader',
      loadCollection: async ({ filter, collection }) => {
        // ...
      },
      loadEntry: async ({ filter, collection }) => {
        // ...
      },
    };
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`5520f89`]([ref]) Thanks a contributor! - Fixes a case where using the Fonts API with `netlify dev` wouldn't work because of query parameters

- [[ref]]([ref]) [`9e16d63`]([ref]) Thanks a contributor! - Fixes content layer loaders that use dynamic imports

  Content collection loaders can now use `await import()` and `import.meta.glob()` to dynamically import modules during build. Previously, these would fail with "Vite module runner has been closed."

- [[ref]]([ref]) [`a0234a3`]([ref]) Thanks a contributor! - Updates `astro add cloudflare` to use the latest valid `compatibility_date` in the wrangler config, if available

- [[ref]]([ref]) [`dbf71c0`]([ref]) Thanks a contributor! - Fixes `inferSize` being kept in the HTML attributes of the emitted `<img>` when that option is used with an image that is not remote.

- Updated dependencies [[`240c317`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.0
  - @astrojs/markdown-remark@7.0.0-beta.4

## 6.0.0-beta.6

### Major Changes

- [[ref]]([ref]) [`7c55f80`]([ref]) Thanks a contributor! - Adds frontmatter parsing support to `renderMarkdown` in content loaders. When markdown content includes frontmatter, it is now extracted and available in `metadata.frontmatter`, and excluded from the HTML output. This makes `renderMarkdown` behave consistently with the `glob` loader.

  ```js
  const loader = {
    name: 'my-loader',
    load: async ({ store, renderMarkdown }) => {
      const content = `---
  title: My Post
  ---
  
  # Hello World
  `;
      const rendered = await renderMarkdown(content);
      // rendered.metadata.frontmatter is now { title: 'My Post' }
      // rendered.html contains only the content, not the frontmatter
    },
  };
  ```

### Minor Changes

- [[ref]]([ref]) [`89b6cdd`]([ref]) Thanks a contributor! - Removes the `experimental.fonts` flag and replaces it with a new configuration option `fonts` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

- [[ref]]([ref]) [`7c55f80`]([ref]) Thanks a contributor! - Adds a `fileURL` option to `renderMarkdown` in content loaders, enabling resolution of relative image paths. When provided, relative image paths in markdown will be resolved relative to the specified file URL and included in `metadata.localImagePaths`.

  ```js
  const loader = {
    name: 'my-loader',
    load: async ({ store, renderMarkdown }) => {
      const content = `
  # My Post
  
  ![Local image](./image.png)
  `;
      // Provide a fileURL to resolve relative image paths
      const fileURL = new URL('./posts/my-post.md', import.meta.url);
      const rendered = await renderMarkdown(content, { fileURL });
      // rendered.metadata.localImagePaths now contains the resolved image path
    },
  };
  ```

- [[ref]]([ref]) [`89b6cdd`]([ref]) Thanks a contributor! - Adds a new Fonts API to provide first-party support for adding custom fonts in Astro.

  This feature allows you to use fonts from both your file system and several built-in supported providers (e.g. Google, Fontsource, Bunny) through a unified API. Keep your site performant thanks to sensible defaults and automatic optimizations including preloading and fallback font generation.

  To enable this feature, configure `fonts` with one or more fonts:

  ```js title="astro.config.mjs"
  import { defineConfig, fontProviders } from 'astro/config';

  export default defineConfig({
    fonts: [
      {
        provider: fontProviders.fontsource(),
        name: 'Roboto',
        cssVariable: '--font-roboto',
      },
    ],
  });
  ```

  Import and include the `<Font />` component with the required `cssVariable` property in the head of your page, usually in a dedicated `Head.astro` component or in a layout component directly:

  ```astro
  ---
  // src/layouts/Layout.astro
  import { Font } from 'astro:assets';
  ---

  <html>
    <head>
      <Font cssVariable="--font-roboto" preload />
    </head>
    <body>
      <slot />
    </body>
  </html>
  ```

  In any page rendered with that layout, including the layout component itself, you can now define styles with your font's `cssVariable` to apply your custom font.

  In the following example, the `<h1>` heading will have the custom font applied, while the paragraph `<p>` will not.

  ```astro
  ---
  // src/pages/example.astro
  import Layout from '../layouts/Layout.astro';
  ---

  <Layout>
    <h1>In a galaxy far, far away...</h1>

    <p>Custom fonts make my headings much cooler!</p>

    <style>
      h1 {
        font-family: var('--font-roboto');
      }
    </style>
  </Layout>
  ```

  Visit the updated [fonts guide](https://docs.astro.build/en/guides/fonts/) to learn more about adding custom fonts to your project.

### Patch Changes

- [[ref]]([ref]) [`7ff7b11`]([ref]) Thanks a contributor! - Fixes a bug where the development server couldn't serve newly created new pages while the development server is running.

- [[ref]]([ref]) [`4592be5`]([ref]) Thanks a contributor! - Fixes an issue where API routes would overwrite public files during build. Public files now correctly take priority over generated routes in both dev and build modes.

- Updated dependencies [[`7c55f80`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.3

## 6.0.0-beta.5

### Patch Changes

- [[ref]]([ref]) [`18e0980`]([ref]) Thanks a contributor! - Prevents missing CSS when using both SSR and prerendered routes

- [[ref]]([ref]) [`7e1e35a`]([ref]) Thanks a contributor! - Fixes `?raw` imports failing when used in both SSR and prerendered routes

## 6.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`89cbcfa`]([ref]) Thanks a contributor! - Fixes styles missing in dev for prerendered pages when using Cloudflare adapter

- [[ref]]([ref]) [`8983f17`]([ref]) Thanks a contributor! - Fixes an issue where the dev server would serve files like `/README.md` from the project root when they shouldn't be accessible. A new route guard middleware now blocks direct URL access to files that exist outside of `srcDir` and `publicDir`, returning a 404 instead.

## 6.0.0-beta.3

### Patch Changes

- [[ref]]([ref]) [`cb99214`]([ref]) Thanks a contributor! - Fixes an issue where the function `createShikiHighlighter` would always create a new Shiki highlighter instance. Now the function returns a cached version of the highlighter based on the Shiki options. This should improve the performance for sites that heavily rely on Shiki and code in their pages.

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- Updated dependencies [[`cb99214`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.2

## 6.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`ada2808`]([ref]) Thanks a contributor! - Removes support for CommonJS config files - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-support-for-commonjs-config-files))

- [[ref]]([ref]) [`f7c9365`]([ref]) Thanks a contributor! - Allows `Astro.csp` and `context.csp` to be undefined instead of throwing errors when `csp: true` is not configured

  When using the experimental Content Security Policy feature in Astro 5.x, `context.csp` was always defined but would throw if `experimental.csp` was not enabled in the Astro config.

  For the stable version of this API in Astro 6, `context.csp` can now be undefined if CSP is not enabled and its methods will never throw.

  #### What should I do?

  If you were using experimental CSP runtime utilities, you must now access methods conditionally:

  ```diff
  -Astro.csp.insertDirective("default-src 'self'");
  +Astro.csp?.insertDirective("default-src 'self'");
  ```

### Patch Changes

- [[ref]]([ref]) [`8dbdd8e`]([ref]) Thanks a contributor! - Makes `session.driver` optional in config schema, allowing adapters to provide default drivers

  Adapters like Cloudflare, Netlify, and Node provide default session drivers, so users can now configure session options (like `ttl`) without explicitly specifying a driver.

- [[ref]]([ref]) [`abca1eb`]([ref]) Thanks a contributor! - Fixes an issue where adding new pages weren't correctly shown when using the development server.

- [[ref]]([ref]) [`6bab8c9`]([ref]) Thanks a contributor! - Fixes an issue where the internal performance timers weren't correctly updated to reflect new build pipeline.

- [[ref]]([ref]) [`8670a69`]([ref]) Thanks a contributor! - Fixes an issue where styles weren't correctly reloaded when using the `@astrojs/cloudflare` adapter.

- [[ref]]([ref]) [`12adc55`]([ref]) Thanks a contributor! - Fixes an issue where the `astro:page-load` event did not fire on initial page loads.

- [[ref]]([ref]) [`6f82aae`]([ref]) Thanks a contributor! - Fixes a regression where `build.serverEntry` stopped working as expected.

## 6.0.0-beta.1

### Patch Changes

- Updated dependencies [[`bbb5811`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-beta.1

## 6.0.0-beta.0

### Patch Changes

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Improves JSDoc annotations for `AstroGlobal`, `AstroSharedContext` and `APIContext` types

- [[ref]]([ref]) [`9265546`]([ref]) Thanks a contributor! - Fixes hydration for framework components inside MDX when using `Astro.slots.render()`

  Previously, when multiple framework components with `client:*` directives were passed as named slots to an Astro component in MDX, only the first slot would hydrate correctly. Subsequent slots would render their HTML but fail to include the necessary hydration scripts.

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Fixes remote images `Etag` header handling by disabling internal cache

- [[ref]]([ref]) [`06261e0`]([ref]) Thanks a contributor! - Fixes a bug where the Astro, with the Cloudflare integration, couldn't correctly serve certain routes in the development server.

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Fixes images not working in development when using setups with port forwarding

- [[ref]]([ref]) [`2f70bf1`]([ref]) Thanks a contributor! - Adds `legacy.collectionsBackwardsCompat` flag that restores v5 backwards compatibility behavior for legacy content collections - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#legacy-content-collections-backwards-compatibility))

  When enabled, this flag allows:
  - Collections defined without loaders (automatically get glob loader)
  - Collections with `type: 'content'` or `type: 'data'`
  - Config files located at `src/content/config.ts` (legacy location)
  - Legacy entry API: `entry.slug` and `entry.render()` methods
  - Path-based entry IDs instead of slug-based IDs

  ```js
  // astro.config.mjs
  export default defineConfig({
    legacy: {
      collectionsBackwardsCompat: true,
    },
  });
  ```

  This is a temporary migration helper for v6 upgrades. Migrate collections to the Content Layer API, then disable this flag.

- [[ref]]([ref]) [`8c8aee6`]([ref]) Thanks a contributor! - Fixes an issue when importing using an import alias a file with a name matching a directory name.

- [[ref]]([ref]) [`9265546`]([ref]) Thanks a contributor! - Fixes scripts in components not rendering when a sibling `<Fragment slot="...">` exists but is unused

## 6.0.0-alpha.5

### Patch Changes

- [[ref]]([ref]) [`caf5621`]([ref]) Thanks a contributor! - Fixes a bug that caused incorrect warnings of duplicate entries to be logged by the glob loader when editing a file

- [[ref]]([ref]) [`8d5f783`]([ref]) Thanks a contributor! - Reduces build memory by filtering routes per environment so each only builds the pages it needs

- [[ref]]([ref]) [`2a39c32`]([ref]) Thanks a contributor! - Don't log an error when there is no content config

- [[ref]]([ref]) [`5751d2b`]([ref]) Thanks a contributor! - Fixes a Windows-specific build issue when importing an Astro component with a `<script>` tag using an import alias.

## 6.0.0-alpha.4

### Major Changes

- [[ref]]([ref]) [`beddfeb`]([ref]) Thanks a contributor! - Removes the ability to render Astro components in Vitest client environments - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-astro-components-cannot-be-rendered-in-vitest-client-environments-container-api))

### Patch Changes

- [[ref]]([ref]) [`22db567`]([ref]) Thanks a contributor! - Improves zod union type error messages to show expected vs received types instead of generic "Invalid input"

## 6.0.0-alpha.3

### Major Changes

- [[ref]]([ref]) [`f361730`]([ref]) Thanks a contributor! - Removes session `test` driver - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-session-test-driver))

- [[ref]]([ref]) [`f361730`]([ref]) Thanks a contributor! - Deprecates session driver string signature - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-session-driver-string-signature))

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

- [[ref]]([ref]) [`5580372`]([ref]) Thanks a contributor! - Fixes wrangler config template in `astro add cloudflare` to use correct entrypoint and compatibility date

- [[ref]]([ref]) [`674b63f`]([ref]) Thanks a contributor! - Excludes `astro:*` and `virtual:astro:*` from client optimizeDeps in core. Needed for prefetch users since virtual modules are now in the dependency graph.

## 6.0.0-alpha.2

### Patch Changes

- [[ref]]([ref]) [`22c48ba`]([ref]) Thanks a contributor! - Fixes a case where JSON schema generation would fail for unrepresentable types

- [[ref]]([ref]) [`f125a73`]([ref]) Thanks a contributor! - Fixes certain aliases not working when using images in JSON files with the content layer

- [[ref]]([ref]) [`f125a73`]([ref]) Thanks a contributor! - Fixes a vite warning log during builds when using npm

## 6.0.0-alpha.1

### Major Changes

- [[ref]]([ref]) [`0ff51df`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Zod v4 for schema validation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#zod-4))

- [[ref]]([ref]) [`d7889f7`]([ref]) Thanks a contributor! - Updates how schema types are inferred for content loaders with schemas (Loader API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-schema-types-are-inferred-instead-of-generated-content-loader-api))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Removes support for routes with percent-encoded percent signs (e.g. `%25`) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-percent-encoding-in-routes))

- [[ref]]([ref]) [`d7889f7`]([ref]) Thanks a contributor! - Removes the option to define dynamic schemas in content loaders as functions and adds a new equivalent `createSchema()` property (Loader API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-schema-function-signature-content-loader-api))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Removes `RouteData.generate` from the Integration API - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-routedatagenerate-adapter-api))

- [[ref]]([ref]) [`73e8232`]([ref]) Thanks a contributor! - Deprecates exposed `astro:transitions` internals - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-exposed-astrotransitions-internals))

- [[ref]]([ref]) [`010f773`]([ref]) Thanks a contributor! - Removes the `setManifestData` method from `App` and `NodeApp` (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-appsetmanifestdata-adapter-api))

- [[ref]]([ref]) [`170f64e`]([ref]) Thanks a contributor! - Removes the `experimental.failOnPrerenderConflict` flag and replaces it with a new configuration option `prerenderConflictBehavior` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

- [[ref]]([ref]) [`95a1969`]([ref]) Thanks a contributor! - Deprecates `astro:schema` and `z` from `astro:content` in favor of `astro/zod` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-astroschema-and-z-from-astrocontent))

- [[ref]]([ref]) [`8d43b1d`]([ref]) Thanks a contributor! - Removes exposed `astro:actions` internals - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-exposed-astroactions-internals))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Changes the shape of `SSRManifest` properties and adds several new required properties in the Adapter API - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-ssrmanifest-interface-structure-adapter-api))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Changes integration hooks and HMR access patterns in the Integration API - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-integration-hooks-and-hmr-access-patterns-integration-api))

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Removes the unused `astro:ssr-manifest` virtual module - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-astrossr-manifest-virtual-module-integration-api))

### Minor Changes

- [[ref]]([ref]) [`141c4a2`]([ref]) Thanks a contributor! - Adds new optional properties to `setAdapter()` for adapter entrypoint handling in the Adapter API

  **Changes:**
  - New optional properties:
    - `entryType?: 'self' | 'legacy-dynamic'` - determines if the adapter provides its own entrypoint (`'self'`) or if Astro constructs one (`'legacy-dynamic'`, default)

  **Migration:** Adapter authors can optionally add these properties to support custom dev entrypoints. If not specified, adapters will use the legacy behavior.

- [[ref]]([ref]) [`170f64e`]([ref]) Thanks a contributor! - Adds an option `prerenderConflictBehavior` to configure the behavior of conflicting prerendered routes

  By default, Astro warns you during the build about any conflicts between multiple dynamic routes that can result in the same output path. For example `/blog/[slug]` and `/blog/[...all]` both could try to prerender the `/blog/post-1` path. In such cases, Astro renders only the [highest priority route](https://docs.astro.build/en/guides/routing/#route-priority-order) for the conflicting path. This allows your site to build successfully, although you may discover that some pages are rendered by unexpected routes.

  With the new `prerenderConflictBehavior` configuration option, you can now configure this further:
  - `prerenderConflictBehavior: 'error'` fails the build
  - `prerenderConflictBehavior: 'warn'` (default) logs a warning and the highest-priority route wins
  - `prerenderConflictBehavior: 'ignore'` silently picks the highest-priority route when conflicts occur

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  +    prerenderConflictBehavior: 'error',
  });
  ```

- [[ref]]([ref]) [`95c40f7`]([ref]) Thanks a contributor! - Removes the `experimental.csp` flag and replaces it with a new configuration option `security.csp` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#experimental-flags))

## 6.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`ece667a`]([ref]) Thanks a contributor! - Removes `entryPoints` on `astro:build:ssr` hook (Integration API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-entrypoints-on-astrobuildssr-hook-integration-api))

- [[ref]]([ref]) [`861b9cc`]([ref]) Thanks a contributor! - Removes the deprecated `emitESMImage()` function - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-emitesmimage))

- [[ref]]([ref]) [`ece667a`]([ref]) Thanks a contributor! - Removes `routes` on `astro:build:done` hook (Integration API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-routes-on-astrobuilddone-hook-integration-api))

- [[ref]]([ref]) [`9fdfd4c`]([ref]) Thanks a contributor! - Removes the old `app.render()` signature (Adapter API) - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-old-apprender-signature-adapter-api))

- [[ref]]([ref]) [`9fdfd4c`]([ref]) Thanks a contributor! - Removes `prefetch()` `with` option - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-prefetch-with-option))

- [[ref]]([ref]) [`b1d87ec`]([ref]) Thanks a contributor! - Deprecates `Astro` in `getStaticPaths()` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-astro-in-getstaticpaths))

- [[ref]]([ref]) [`049da87`]([ref]) Thanks a contributor! - Updates trailing slash behavior of endpoint URLs - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-endpoints-with-a-file-extension-cannot-be-accessed-with-a-trailing-slash))

- [[ref]]([ref]) [`727b0a2`]([ref]) Thanks a contributor! - Updates Markdown heading ID generation - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation))

- [[ref]]([ref]) [`55a1a91`]([ref]) Thanks a contributor! - Deprecates `import.meta.env.ASSETS_PREFIX` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#deprecated-importmetaenvassets_prefix))

- [[ref]]([ref]) [`669ca5b`]([ref]) Thanks a contributor! - Changes the values allowed in `params` returned by `getStaticPaths()` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-getstaticpaths-cannot-return-params-of-type-number))

- [[ref]]([ref]) [`df6d2d7`]([ref]) Thanks a contributor! - Removes the previously deprecated `Astro.glob()` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-astroglob))

- [[ref]]([ref]) [`9fdfd4c`]([ref]) Thanks a contributor! - Removes the `handleForms` prop for the `<ClientRouter />` component - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-handleforms-prop-for-the-clientrouter--component))

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`c69c7de`]([ref]) Thanks a contributor! - Removes the deprecated `<ViewTransitions />` component - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-viewtransitions--component))

- [[ref]]([ref]) [`4f11510`]([ref]) Thanks a contributor! - Changes the default routing configuration value of `i18n.routing.redirectToDefaultLocale` from `true` to `false` - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-i18nroutingredirecttodefaultlocale-default-value))

- [[ref]]([ref]) [`25fe093`]([ref]) Thanks a contributor! - Removes `rewrite()` from Actions context - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-rewrite-from-actions-context))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

- [[ref]]([ref]) [`6f67c6e`]([ref]) Thanks a contributor! - Updates `import.meta.env` values to always be inlined - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-importmetaenv-values-are-always-inlined))

- [[ref]]([ref]) [`36a461b`]([ref]) Thanks a contributor! - Updates `<script>` and `<style>` tags to render in the order they are defined - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#changed-script-and-style-tags-are-rendered-in-the-order-they-are-defined))

- [[ref]]([ref]) [`3bda3ce`]([ref]) Thanks a contributor! - Removes legacy content collection support - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#removed-legacy-content-collections))

### Minor Changes

- [[ref]]([ref]) [`9c282b5`]([ref]) Thanks a contributor! - Adds support for live content collections

  Live content collections are a new type of [content collection](https://docs.astro.build/en/guides/content-collections/) that fetch their data at runtime rather than build time. This allows you to access frequently updated data from CMSs, APIs, databases, or other sources using a unified API, without needing to rebuild your site when the data changes.

  #### Live collections vs build-time collections

  In Astro 5.0, the content layer API added support for adding diverse content sources to content collections. You can create loaders that fetch data from any source at build time, and then access it inside a page via `getEntry()` and `getCollection()`. The data is cached between builds, giving fast access and updates.

  However, there was no method for updating the data store between builds, meaning any updates to the data needed a full site deploy, even if the pages are rendered on demand. This meant that content collections were not suitable for pages that update frequently. Instead, these pages tended to access the APIs directly in the frontmatter. This worked, but it led to a lot of boilerplate, and meant users didn't benefit from the simple, unified API that content loaders offer. In most cases, users tended to individually create loader libraries shared between pages.

  Live content collections ([introduced experimentally in Astro 5.10](https://astro.build/blog/live-content-collections-deep-dive/)) solve this problem by allowing you to create loaders that fetch data at runtime, rather than build time. This means that the data is always up-to-date, without needing to rebuild the site.

  #### How to use

  To use live collections, create a new `src/live.config.ts` file (alongside your `src/content.config.ts` if you have one) to define your live collections with a live content loader using the new `defineLiveCollection()` function from the `astro:content` module:

  ```ts title="src/live.config.ts"
  import { defineLiveCollection } from 'astro:content';
  import { storeLoader } from '@mystore/astro-loader';

  const products = defineLiveCollection({
    loader: storeLoader({
      apiKey: process.env.STORE_API_KEY,
      endpoint: 'https://api.mystore.com/v1',
    }),
  });

  export const collections = { products };
  ```

  You can then use the `getLiveCollection()` and `getLiveEntry()` functions to access your live data, along with error handling (since anything can happen when requesting live data!):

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

  <h1>{product.data.title}</h1>
  <Content />
  ```

  #### Upgrading from experimental live collections

  If you were using the experimental feature, you must remove the `experimental.liveContentCollections` flag from your `astro.config.*` file:

  ```diff
   export default defineConfig({
     // ...
  -  experimental: {
  -    liveContentCollections: true,
  -  },
   });
  ```

  No other changes to your project code are required as long as you have been keeping up with Astro 5.x patch releases, which contained breaking changes to this experimental feature. If you experience problems with your live collections after upgrading to Astro v6 and removing this flag, please review the [Astro CHANGELOG from 5.10.2](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#5102) onwards for any potential updates you might have missed, or follow the [current v6 documentation for live collections](https://docs.astro.build/en/guides/content-collections/).

### Patch Changes

- Updated dependencies [[`727b0a2`]([ref])]:
  - @astrojs/markdown-remark@7.0.0-alpha.0

- [[ref]]([ref]) [`9cd5b87`]([ref]) Thanks a contributor! - Fixes scripts in components not rendering when a sibling `<Fragment slot="...">` exists but is unused
