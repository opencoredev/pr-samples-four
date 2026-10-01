# astro

## 7.3.5

### Patch Changes

- [[ref]]([ref]) [`2b8b2e8`]([ref]) Thanks a contributor! - Adds a new container function called `renderComponent()`, which renders Astro components with inlined styles and scripts.
  
  Users must import the component with the new `?container` query string:
  
  ```js
  import { experimental_AstroContainer } from "astro/container";
  import TodoList from "../components/TodoList.astro?container";
  
  const container = await experimental_AstroContainer.create();
  
  const _string = container.renderComponent(TodoList);
  ```

## 7.3.4

### Patch Changes

- [[ref]]([ref]) [`40896ac`]([ref]) Thanks a contributor! - Fixes incremental builds repeatedly rendering unchanged pages when modules or compiled CSS reference bundled assets.

- [[ref]]([ref]) [`cf5d72f`]([ref]) Thanks a contributor! - Improves the `astro check` error shown for TypeScript 7. The command now explains that TypeScript 7 is not currently supported and provides instructions for experimentally type-checking Astro files with TypeScript 7.1 and `@astrojs/ts-content-mapper`.

- [[ref]]([ref]) [`795a7e4`]([ref]) Thanks a contributor! - Fix double-escaped ampersands in Markdown image `alt` and `title` attributes. The `__ASTRO_IMAGE_` round-trip now decodes the numeric (`&#x26;`) and named (`&amp;`) character references the Markdown processors emit, so an `&` in an alt or title is escaped exactly once in the final HTML instead of twice.

- [[ref]]([ref]) [`0429805`]([ref]) Thanks a contributor! - Fix three error names that did not match their documented reference. `MissingLocale`, `MissingIndexForInternationalization` and `NoManifestAvailable` reported names ending in `Error` in the dev overlay, while their error reference pages are published under the unsuffixed names, so the name shown to users could not be found in the docs.

- [[ref]]([ref]) [`2245837`]([ref]) Thanks a contributor! - Fixes the dev server re-evaluating the whole server module graph on every request. The `astro:head-metadata` plugin invalidated its component metadata virtual module from its own `transform` hook, so each evaluation of that module scheduled the next one. Adapters that run requests outside Vite's module runner, such as `@astrojs/cloudflare`, paid for a full re-evaluation of the server graph on every request for the lifetime of the process.

- [[ref]]([ref]) [`43657c4`]([ref]) Thanks a contributor! - Fixes domain-based i18n routing to respect `security.allowedDomains` when selecting a locale from request host headers

- [[ref]]([ref]) [`8a53a8b`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes `image.responsiveStyles` emitting invalid `object-position` CSS values for same-axis keyword pairs (`top bottom`, `left right`, etc.)

- [[ref]]([ref]) [`c08252d`]([ref]) Thanks a contributor! - Runs `astro dev` and `astro preview` in the foreground when an AI agent is detected on Windows, allowing the agent to manage the process lifetime. Pass `--background` explicitly to request an Astro-managed background process. Agent-inferred backgrounding remains enabled on other platforms.
- Updated dependencies [[`3fd16ee`]([ref]), [`8358d59`]([ref])]:
  - @astrojs/markdown-satteri@0.4.2

## 7.3.3

### Patch Changes

- [[ref]]([ref]) [`504333c`]([ref]) Thanks a contributor! - Refactors internal version handling to use a smaller, ESM-native dependency

- [[ref]]([ref]) [`0bc5715`]([ref]) Thanks a contributor! - Returns appropriate 400 and 404 responses from the image endpoint for invalid and missing local image paths

- [[ref]]([ref]) [`b2222fc`]([ref]) Thanks a contributor! - Fixes `Astro.preferredLocaleList` returning an empty list when a locale is configured with the object form (`{ path, codes }`) and the browser sends the code with different casing or an underscore, such as `en-US` matching a configured `en-us`

- [[ref]]([ref]) [`394ff79`]([ref]) Thanks a contributor! - Fixes `astro preview --ignore-lock` (and `astro dev --ignore-lock`) being refused when run from an AI agent environment. The flag now starts the server in the foreground instead of erroring, since agent detection only inferred background mode and was never explicitly requested. An explicit `--background` combined with `--ignore-lock` still errors.

- [[ref]]([ref]) [`3277927`]([ref]) Thanks a contributor! - Fixes TypeScript autocompletion for `getImage()` to suggest all available predefined options.

- [[ref]]([ref]) [`3277927`]([ref]) Thanks a contributor! - Fixes a type error in `getImage()` options that allowed passing both `widths` and `densities` at the same time.

- [[ref]]([ref]) [`2637ed1`]([ref]) Thanks a contributor! - Improves rendering performance

- [[ref]]([ref]) [`2fc7ce9`]([ref]) Thanks a contributor! - Fixes a WebAssembly error when importing `astro:actions` in tests that run under `@cloudflare/vitest-pool-workers`

- [[ref]]([ref]) [`1b5a234`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes trailing-slash redirect response body pointing to the incoming URL instead of the redirect target. The `location` header was correct, but the HTML body (`<meta http-equiv="refresh">`, `<title>`, and `<a>` tag) contained the original request path without the trailing-slash correction or query string.

- [[ref]]([ref]) [`eaf70fa`]([ref]) Thanks a contributor! - Fixes custom dev toolbar apps losing their UI after client-side navigation with `<ClientRouter />`.

- [[ref]]([ref]) [`558b301`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes prerendered Cloudflare pages rendering as `[object Object]` when `nodejs_compat` is enabled in `wrangler.toml`

- [[ref]]([ref]) [`ba08e35`]([ref]) Thanks a contributor! - Fixes a regression in `astro dev` where writes outside the module graph (for example, `@astrojs/cloudflare`'s `.wrangler/state` files) invalidated the middleware on every request, causing repeated SSR reloads. Such writes no longer invalidate the middleware.

- [[ref]]([ref]) [`ae837db`]([ref]) Thanks a contributor! - Updates `svgo` to `4.0.2` to resolve a security advisory

- [[ref]]([ref]) [`dbbf10e`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a one-time page reload shortly after the first load on cold dev-server starts when a project has framework components imported from MDX content entries. MDX files are now included in the dev dependency pre-bundling scan, so their framework dependencies are bundled up front instead of being discovered (and reloaded for) at runtime.

- [[ref]]([ref]) [`4e8ad9a`]([ref]) Thanks a contributor! - Improves dev server startup time. The content config and dev server app module graphs now begin compiling during server creation without blocking the server from listening. Request handling waits for the shared setup result when needed, cutting `astro dev` ready time by roughly a third on projects with a content config.

- [[ref]]([ref]) [`9838049`]([ref]) Thanks a contributor! - Improves the diagnostics of some Astro errors.

- [[ref]]([ref]) [`0e5478d`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes SVG `<style>` elements nested inside `<defs>` or other container elements not being hashed for CSP

- [[ref]]([ref]) [`80f9f1d`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes `experimental.incrementalBuild` restoring pages with stale CSS after a preprocessor partial changes or missing original images referenced by restored pages

- [[ref]]([ref]) [`8ae6b46`]([ref]) Thanks a contributor! - Fixes a bug where the dev server stripped the configured `base` from URLs that only share a prefix with it. With `base: '/s'`, requests to `/src/...` were rewritten to `/rc/...` and failed, breaking those pages during development.

- [[ref]]([ref]) [`cfccafa`]([ref]) Thanks a contributor! - Improves JSDoc for fonts api

- [[ref]]([ref]) [`dbbf10e`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes CSS HMR for framework components rendered through content entries after `ClientRouter` navigation

- [[ref]]([ref]) [`0b4dc3a`]([ref]) Thanks a contributor! - Improves serialization of transition animation values in generated CSS

- [[ref]]([ref]) [`30ef3cb`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes content collection HMR not updating prerendered pages when an adapter enables a separate prerender environment (e.g. `@astrojs/cloudflare` with `prerenderEnvironment: 'node'`)

- [[ref]]([ref]) [`312ab49`]([ref]) Thanks a contributor! - Fixes redirect targets being corrupted when a dynamic route parameter value contains `$` replacement patterns like `$&`

- [[ref]]([ref]) [`e294953`]([ref]) Thanks a contributor! - Fixes a bug where the `glob()` content loader kept stale entries in the data store after the last file in a collection was deleted. Empty collections are now pruned correctly, and the file watcher is registered in dev so the first file added to an empty collection is picked up without a restart.

- [[ref]]([ref]) [`750b4db`]([ref]) Thanks a contributor! - Pre-bundles renderer server entrypoints and the default console logger during dev so they are included in the initial optimization pass, preventing a mid-request re-optimization that could crash the dev server on Cloudflare (workerd).

## 7.3.2

### Patch Changes

- [[ref]]([ref]) [`a548223`]([ref]) Thanks a contributor! - Fixes `<script>`/`<style>` rendering in MDX so that only literal content (including content injected by remark/rehype plugins) is treated as trusted markup. A dynamic value passed as a `<script>`/`<style>` child (e.g. `<script>{value}</script>`) is now escaped like any other element's content instead of being rendered raw. Use `set:html` to explicitly opt a dynamic value back into raw rendering.

- [[ref]]([ref]) [`c1a6a89`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes the dev toolbar returning a 504 "Outdated Optimize Dep" error when a workspace-linked package imports a dependency that Vite's initial scan did not discover

- [[ref]]([ref]) [`42e9188`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes i18n fallback routing replacing the first substring match instead of the actual locale segment, which mangled paths like `/energy/en/about` into `/esergy/en/about`

- [[ref]]([ref]) [`4b92ddc`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes sessions breaking in dev mode with the Cloudflare adapter when middleware is present

- Updated dependencies [[`a548223`]([ref])]:
  - @astrojs/markdown-satteri@0.4.1

## 7.3.1

### Patch Changes

- [[ref]]([ref]) [`0389640`]([ref]) Thanks a contributor! - Fixes an error that prevented projects using `astro:assets` from starting or building

## 7.3.0

### Minor Changes

- [[ref]]([ref]) [`ce7c91f`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Adds `--ignore-lock` flag to `astro preview`, allowing multiple preview servers to run simultaneously on different ports. This is useful for E2E testing workflows (e.g., Playwright) that need to run several preview servers at once.

- [[ref]]([ref]) [`c0b6581`]([ref]) Thanks a contributor! - Adds a `logger` parameter to image services hooks

  Custom image services now receive Astro's runtime logger as an extra argument. Messages logged with it are routed through the destination configured in `logger` and respect your log level, instead of being written straight to the console:

  ```ts
  import type { LocalImageService } from 'astro';

  const service: LocalImageService = {
    // ...
    async transform(inputBuffer, transform, imageConfig, logger) {
      logger.warn(`Could not optimize "${transform.src}". Passing it through unchanged.`);
      return { data: inputBuffer, format: 'png' };
    },
  };
  ```

  Astro's built-in Sharp service now uses this logger for the warnings it emits when it encounters an unexpected or unsupported source format.

- [[ref]]([ref]) [`c0b6581`]([ref]) Thanks a contributor! - Adds `logger` to the context object passed to cache providers

  Custom cache providers now receive Astro's runtime logger on the context passed to `onRequest()`. Messages logged with it are routed through the destination configured in `logger` and respect your log level, instead of being written straight to the console:

  ```ts
  import type { CacheProvider } from 'astro';

  const provider: CacheProvider = {
    name: 'my-cache',
    async onRequest({ request, url, logger }, next) {
      logger.warn(`Skipping cache for ${url.pathname} because the response sets a cookie.`);
      return next();
    },
    // ...
  };
  ```

  Astro's built-in `memoryCache()` provider now uses this logger for the warnings it emits when it skips caching a response that sets cookies, and when a background revalidation fails.

### Patch Changes

- [[ref]]([ref]) [`c0b6581`]([ref]) Thanks a contributor! - Updates Astro's remaining internal warnings and errors to be written through the configured logger instead of directly to the console, when possible

- [[ref]]([ref]) [`e747cba`]([ref]) Thanks a contributor! - Fixes the memory cache provider to skip responses with `Vary: Cookie` or `Vary: *`

- [[ref]]([ref]) [`916b738`]([ref]) Thanks a contributor! - Improves build performance for sites with a large number of pages coming from a large amount of different modules.

- [[ref]]([ref]) [`15e2deb`]([ref]) Thanks a contributor! - Adds concurrent rendering support for `experimental.incrementalBuild`, including when using `@astrojs/cloudflare`

  Incremental builds no longer disable caching when `build.concurrency` is greater than `1`. Projects that set `build.concurrency: 1` to keep the cache enabled can remove that workaround. Cloudflare builds also reduce serialization overhead for large prerendered pages.

- [[ref]]([ref]) [`21c34a6`]([ref]) Thanks a contributor! - Fixes missing styles, links, and scripts from content collection entries rendered inside server islands

- [[ref]]([ref]) [`3193988`]([ref]) Thanks a contributor! - Fixes i18n fallback routes being generated with a corrupted path when the locale code also appears at the start of a later path segment. A page such as `src/pages/en/enterprise.astro` with `fallback: { es: 'en' }` produced the route `/es/esterprise` instead of `/es/enterprise`, so the fallback never matched the intended URL. Only the leading locale segment is rewritten now.

## 7.2.10

### Patch Changes

- [[ref]]([ref]) [`f8e9458`]([ref]) Thanks a contributor! - Fixes `@astrojs/markdown-remark` being pinned to an exact version.

- [[ref]]([ref]) [`10c7e63`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes SSR manifest placeholder not being replaced when the server build is minified, which caused a runtime `Invalid URL` crash at server boot

- [[ref]]([ref]) [`2548abf`]([ref]) Thanks a contributor! - Fixes a case where the logger was improperly initialized at runtime in dev.

- [[ref]]([ref]) [`76eff3d`]([ref]) Thanks a contributor! - Fixes browser heuristic caching for cached responses that include `Last-Modified` or `ETag` validators

- [[ref]]([ref]) [`413a6e7`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes prerender conflict warnings to correctly identify the route that first rendered a duplicate pathname, instead of misattributing the conflict to an unrelated route that merely matches the URL pattern

- [[ref]]([ref]) [`f7191cc`]([ref]) Thanks a contributor! - Fixes Markdown images in content collections rendering an empty `srcset` attribute when no responsive candidates are generated.

- [[ref]]([ref]) [`157c500`]([ref]) Thanks a contributor! - Fixes a bug where editing a content collection entry during `astro dev` on Windows kept serving stale content until the dev server was restarted. The data store now notifies the dev server directly after each write instead of relying only on the file watcher, which can miss the atomic rename that commits the write on some platforms.

- Updated dependencies [[`f8e9458`]([ref]), [`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0
  - @astrojs/markdown-satteri@0.4.0

## 7.2.9

### Patch Changes

- [[ref]]([ref]) [`b441180`]([ref]) Thanks a contributor! - Fixes importing `.html` files not being typed outside of `.astro` files

- [[ref]]([ref]) [`32e8b44`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a crash when requesting `/index.html` against a dynamic page route like `[slug].astro`

- [[ref]]([ref]) [`c35448e`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes SSR manifest containing stale `entryModules` references to prerender-only chunks that no longer exist in the final build output

- [[ref]]([ref]) [`eb87a23`]([ref]) Thanks a contributor! - Fixes `set:text` escaping in MDX script and style elements

## 7.2.8

### Patch Changes

- [[ref]]([ref]) [`ecb4082`]([ref]) Thanks a contributor! - Updates the minimum supported version of Sharp to 0.35.4

- [[ref]]([ref]) [`db7c53b`]([ref]) Thanks a contributor! - Replaces the internal `find-process` dependency with a smaller, lighter alternative

## 7.2.7

### Patch Changes

- [[ref]]([ref]) [`55d38c8`]([ref]) Thanks a contributor! - Deserializes each route once when loading the SSR manifest

- [[ref]]([ref]) [`023b48b`]([ref]) Thanks a contributor! - Fixes route selection for normalized request paths in adapter and development request handling

- [[ref]]([ref]) [`633855b`]([ref]) Thanks a contributor! - Updates generated and default Cloudflare `compatibility_date` values to match the installed runtime and requires Wrangler `^4.125.0`

- [[ref]]([ref]) [`ae26d18`]([ref]) Thanks a contributor! - Fixes `rewrite()` and `next(payload)` for GET and HEAD requests with host-provided bodies

- [[ref]]([ref]) [`a0d2fe3`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes the experimental `svgOptimizer` not generating unique per-file ID prefixes when using SVGO's `prefixIds` plugin

## 7.2.6

### Patch Changes

- [[ref]]([ref]) [`29af6da`]([ref]) Thanks a contributor! - Fixes a bug where `new FetchState(request)` could fail in development when server dependencies were optimized

## 7.2.5

### Patch Changes

- [[ref]]([ref]) [`5f419e2`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a bug where `experimental_getFontFileURL()` rejected valid font URLs when using the Cloudflare adapter

- [[ref]]([ref]) [`493796b`]([ref]) Thanks a contributor! - Skips no-op pathname writes when normalizing SSR request URLs

- [[ref]]([ref]) [`bd374b7`]([ref]) Thanks a contributor! - Updates deprecation messages target from Astro 7 to 8

- [[ref]]([ref]) [`dac1768`]([ref]) Thanks a contributor! - Fixes session ID validation to reject non-UUID cookie values before using them as storage keys

- [[ref]]([ref]) [`84eb7e7`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes `--mode`, `--site`, `--base`, `--out-dir`, `--verbose`, `--silent`, and `--open` flags being silently dropped when using `astro dev --background` or `astro preview --background`

- [[ref]]([ref]) [`d035290`]([ref]) Thanks a contributor! - Fixes `content-modules.mjs` not removing entries for deleted or renamed content files, which could cause Vite to attempt to resolve non-existent modules

  As part of this fix, `#moduleImports` is now fully rebuilt from `deferredRender` entries before every write, so a module import added only through the public `addModuleImport()` API without a corresponding `deferredRender` entry in the store will no longer be preserved across writes.

- [[ref]]([ref]) [`adc750f`]([ref]) Thanks a contributor! - Fixes `Astro.preferredLocale` and `Astro.preferredLocaleList` ignoring `Accept-Language` quality values when they are absent or `0`. An entry without an explicit `q=` now correctly counts as quality `1.0` (per RFC 7231) and an entry with `q=0` is treated as not acceptable, so the highest-quality locale is selected regardless of header order.

- [[ref]]([ref]) [`660991c`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes build errors showing wrong file location, missing line:col, and misleading hints when a plugin error (e.g. from MDX) is wrapped by Vite's build error

- [[ref]]([ref]) [`60b14ff`]([ref]) Thanks a contributor! - Fixes a type error when passing an image from a content collection `image()` schema to a component or `<Image />`. The schema returned by `image()` was missing the `apng` format, so it no longer matched the type of an imported image.

- [[ref]]([ref]) [`d483125`]([ref]) Thanks a contributor! - Fixes an issue where Astro CSP support didn't correctly handle cases `"unsafe-inline"` resource. Now when `"unsafe-inline"`, Astro won't emit hashes for the directive specified.

- [[ref]]([ref]) [`0fc5f65`]([ref]) Thanks a contributor! - Fixes a regression in the content collections that could cause images to not be resolved

- [[ref]]([ref]) [`aa33b44`]([ref]) Thanks a contributor! - Fixes `memoryCache()` storing responses that set cookies through `Astro.cookies` or `Astro.session`

- [[ref]]([ref]) [`6661fbe`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes `server:defer` crashing the dev server with "undefined is not a function" when a deferred component imports from `astro:i18n`

- [[ref]]([ref]) [`dd0e3ac`]([ref]) Thanks a contributor! - Fixes a regression where `transition:persist` stopped working for `<audio>` and `<video>` elements.

- [[ref]]([ref]) [`fe1d16d`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Adds support for importing `.apng` files as image metadata for use with standard `<img>` elements. Astro's image components reject APNG files to avoid removing their animation

- [[ref]]([ref]) [`8797754`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes i18n `fallbackType: "rewrite"` returning 500 instead of 404 when the fallback locale also has no matching static path for a prerendered dynamic route

- [[ref]]([ref]) [`99d3d3d`]([ref]) Thanks a contributor! - Bumps the Astro compiler to the latest version. [Changelog]([ref]).

- [[ref]]([ref]) [`3578d45`]([ref]) Thanks a contributor! - Improves the performance of the Astro CLI in local by enabling Node's module compilation cache.

- [[ref]]([ref]) [`2043e4f`]([ref]) Thanks a contributor! - Fixes incremental builds serving cached HTML that references stale CSS filenames after a stylesheet-only edit

- [[ref]]([ref]) [`3d50dfd`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes the dev server refusing to start in Docker containers after a restart due to PID reuse in the lock file check

- [[ref]]([ref]) [`bbda94d`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes a build failure when defining `vite.environments.ssr` in the Astro config. User-provided environment config for `ssr`, `prerender`, or `client` is now properly deep-merged with Astro's internal environment settings instead of silently breaking the server entry naming.

- [[ref]]([ref]) [`0874da8`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes the `glob()` content loader failing to load files with colons in their names (e.g., `Guide: Architecture.md`)

- Updated dependencies [[`0762a83`]([ref]), [`0c99615`]([ref])]:
  - @astrojs/markdown-satteri@0.3.8

## 7.2.4

### Patch Changes

- [[ref]]([ref]) [`a90ff66`]([ref]) Thanks a contributor! - Fixes builds hanging when an image file is malformed

- [[ref]]([ref]) [`05763a0`]([ref]) Thanks a contributor! - Fixes base path stripping to respect path-segment boundaries. With a configured `base` such as `/docs`, a request like `/docs-archive/page` is no longer treated as being under the base, so routing and `context.url.pathname` now agree on the same pathname.

- [[ref]]([ref]) [`70b449d`]([ref]) Thanks a contributor! - Fixes `astro build` throwing `TypeError: Missing parameter` for dynamic routes when `build.format: 'preserve'` and `trailingSlash: 'always'` are used together. Stripping the framework-injected `.html` suffix dropped the trailing slash that the compiled route pattern requires, so the route no longer matched itself and its params resolved as empty.

- [[ref]]([ref]) [`771b0a9`]([ref]) Thanks a contributor! - Fixes `Astro.site` always being `undefined` when rendering components via the Container API, even when `site` is set in `astroConfig`

- Updated dependencies [[`05763a0`]([ref]), [`bc171af`]([ref])]:
  - @astrojs/internal-helpers@0.10.4
  - @astrojs/markdown-satteri@0.3.7
  - @astrojs/markdown-remark@7.2.4

## 7.2.3

### Patch Changes

- [[ref]]([ref]) [`97140b2`]([ref]) Thanks a contributor! - Fixes an issue where Astro could run out of memory when `experimental.collectionStorage` is set to `chunked` and there are multiple concurrent updates to the same collection.

- [[ref]]([ref]) [`51723b1`]([ref]) Thanks a contributor! - Fixes the dev server sometimes matching against stale routes after pages were added, removed, or renamed, requiring a dev server restart to pick up the change

- [[ref]]([ref]) [`51723b1`]([ref]) Thanks a contributor! - Fixes the composable request helpers (`astro/fetch`) throwing an error when used on a request that had been rewritten with `Astro.rewrite()` or `next()`

- [[ref]]([ref]) [`51723b1`]([ref]) Thanks a contributor! - Refactors Astro's internal server-side request handling. This is an internal change: all documented public APIs, including `App` and `NodeApp`, keep their existing signatures and behavior.

  The undocumented internal `app.pipeline` property and the `AppPipeline` export from `astro/app` have been removed. Adapters that used `app.pipeline.getLogger()` to wait for the configured log destination can call the new `app.getLogger()` instead.

  As a result of this refactor, `new FetchState(request)` from `astro/fetch` now works anywhere inside a built Astro server — including custom `src/fetch.ts` entrypoints — without the request needing to first pass through `app.render()`. Previously this threw an error, breaking patterns like the Cloudflare adapter's advanced custom-worker setup.

- [[ref]]([ref]) [`c3b9aed`]([ref]) Thanks a contributor! - Fixes a link in font providers JSDoc annotations

- [[ref]]([ref]) [`e28d227`]([ref]) Thanks a contributor! - Fixes several documentation issues related to the JSDoc for configuration options.

  - When hovering over the `server` and `fonts` options, the JSDoc for the nested options was displayed instead of the JSDoc for the top-level property.
  - Two i18n configuration options were being used incorrectly in the examples.
  - The indentation of some code blocks was broken on hover.

- [[ref]]([ref]) [`2066f39`]([ref]) Thanks a contributor! - Fixes a crash when a request arrives with a malformed port in the `Host` header (for example `example.com:65536` or `example.com:8080:8080`). Such a host made the constructed request URL invalid, and the fallback that was meant to recover reused the same invalid host and threw again. The request URL now degrades to a host the server controls when the incoming host cannot be parsed, so the request is handled instead of erroring.

- [[ref]]([ref]) [`9f15609`]([ref]) Thanks a contributor! - Fixes a dev server error where an SSR full reload triggered by a third-party Vite plugin (such as `@tailwindcss/vite`) could fail with `Failed to load url astro:server-app.js`

- [[ref]]([ref]) [`51723b1`]([ref]) Thanks a contributor! - Improves error handling for custom log destinations. When the configured logger fails to load, Astro now reports the error and continues with the default console logger instead of failing the first request.

- [[ref]]([ref]) [`cf29bec`]([ref]) Thanks a contributor! - Fixes `getCollection()` and `getEntry()` throwing `DataCloneError` when a collection schema transform returns a `Temporal.PlainDate` or other class instance.

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3
  - @astrojs/markdown-remark@7.2.3
  - @astrojs/markdown-satteri@0.3.6

## 7.2.2

### Patch Changes

- [[ref]]([ref]) [`9bc3207`]([ref]) Thanks a contributor! - Fixes component styles rendered from content entries remaining stale until a second save when an adapter uses Astro's fallback development environment

- [[ref]]([ref]) [`2267eee`]([ref]) Thanks a contributor! - Fixes incremental builds dropping optimized images for cached pages when using a `collectStaticImages` prerenderer (e.g. `@astrojs/cloudflare` with compile-time image optimization)

- [[ref]]([ref]) [`4cdf128`]([ref]) Thanks a contributor! - Fixes intermittent `ImageNotFound` errors during build on projects with many images. The build now limits concurrent image file reads to avoid exhausting OS file descriptors (EMFILE) and retries transient I/O errors with backoff. Non-transient errors are no longer silently swallowed.

- [[ref]]([ref]) [`2378221`]([ref]) Thanks a contributor! - Fixes `prerenderConflictBehavior` not applying to content collection duplicate ID warnings in the `glob()` and `file()` loaders. Setting it to `'error'` now throws during content sync, and `'ignore'` suppresses the warning.

- [[ref]]([ref]) [`90c6ea4`]([ref]) Thanks a contributor! - Fixes the Fonts API breaking `experimental.incrementalBuild` caching by embedding a build-local, randomly-assigned server port in generated code used for the dependency hash

- [[ref]]([ref]) [`fd1d9ee`]([ref]) Thanks a contributor! - Fixes incremental builds becoming prohibitively slow for sites with many pages or content entries that share a large dependency graph.

- [[ref]]([ref]) [`93beecc`]([ref]) Thanks a contributor! - Prevents files in directories whose names start with `pages` from being treated as page routes

- [[ref]]([ref]) [`09f0dc7`]([ref]) Thanks a contributor! - Fixes `astro dev` refusing to start after a Docker container restart when an unrelated process reuses the PID from a persisted lock file. Astro now checks the process command across platforms, so stale lock files are cleaned up and `--force` does not signal the unrelated process.

## 7.2.1

### Patch Changes

- [[ref]]([ref]) [`7133730`]([ref]) Thanks a contributor! - Fixes CSS hot module replacement after navigating between pages with `ClientRouter`

- [[ref]]([ref]) [`4ada248`]([ref]) Thanks a contributor! - Fixes a CSP violation when using both `security.csp` and `experimental.clientPrerender` with `data-astro-prefetch` links. The dynamically injected `<script type="speculationrules">` now uses a static `"source": "document"` approach with a CSS selector, producing a deterministic payload that is hashed and included in the CSP `script-src` directive at build time.

- [[ref]]([ref]) [`89e4647`]([ref]) Thanks a contributor! - Fixes middleware HMR not responding to changes in imported modules. Previously, only direct edits to the middleware file would trigger a reload.

- [[ref]]([ref]) [`bd2c1a5`]([ref]) Thanks a contributor! - Fixes a regression where content collection `reference()` fields silently accepted entry IDs that don't exist, such as an ID that doesn't match a loader's slugified version of it. Astro now logs an error for references that point to a missing entry after all loaders finish syncing.

- [[ref]]([ref]) [`97b0cc7`]([ref]) Thanks a contributor! - Improves Markdown options documentation with links to the Markdown guide and official processors.

- [[ref]]([ref]) [`4328c73`]([ref]) Thanks a contributor! - Fixes an issue where requests handled by the dev prerender environment (e.g. `/_image` with `@astrojs/cloudflare`'s `prerenderEnvironment: 'node'`) returned a 500 when a prerendered catch-all route existed, because non-prerendered route modules were imported in an environment where their runtime-specific APIs are unavailable

- [[ref]]([ref]) [`722eed6`]([ref]) Thanks a contributor! - Fixes `<video>` and `<audio>` elements being non-functional after navigating via view transitions (`<ClientRouter />`)

- [[ref]]([ref]) [`3a890d2`]([ref]) Thanks a contributor! - Fixes `experimental.incrementalBuild` re-rendering unchanged routes that import more than one asset. The route's dependency hash depended on the order the assets finished building, so two builds of identical sources could produce different hashes. The hash is now based on the file name each asset resolves to.

- [[ref]]([ref]) [`fba468c`]([ref]) Thanks a contributor! - Improves `getCollection()` and `getEntry()` performance for entries without local image references

- [[ref]]([ref]) [`16e0d9d`]([ref]) Thanks a contributor! - Fixes a build error caused by hash collisions in generated content collection image import identifiers

## 7.2.0

### Minor Changes

- [[ref]]([ref]) [`0224a3a`]([ref]) Thanks a contributor! - Adds the `astro preview --background` flag to start preview servers as background processes.

  This makes preview servers easier to manage from scripts and AI coding agents because the command returns after the server is ready instead of keeping the terminal attached to the long-running process.

  ```sh
  astro preview --background
  ```

  When a preview server is running in the background, you can inspect or stop it with new `astro preview` subcommands:

  ```sh
  astro preview status
  astro preview logs
  astro preview logs --follow
  astro preview stop
  ```

  If Astro detects that `astro preview` is being run by an AI coding agent, background mode is enabled automatically. This matches the existing behavior for `astro dev`, allowing agents to continue working after the preview server starts while still receiving the server URL and process ID.

  To opt out of automatic background mode for preview servers, set `ASTRO_PREVIEW_BACKGROUND=0` before running `astro preview`.

- [[ref]]([ref]) [`7f94895`]([ref]) Thanks a contributor! - Adds support for paths relative to your project root in `logger.entrypoint`

  Previously, pointing `logger.entrypoint` at a custom log handler living in your own project required building an absolute `URL`. You can now write the path directly:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    logger: {
  -    entrypoint: new URL('./src/logger.js', import.meta.url),
  +    entrypoint: './src/logger.js',
    },
  });
  ```

  Paths starting with `./` or `../` are resolved against your project root. Package specifiers such as `@org/astro-logger`, absolute paths, and `URL` entrypoints keep working as before.

- [[ref]]([ref]) [`961bbe5`]([ref]) Thanks a contributor! - Widens the `AstroPrerenderer` `render()` return type so prerenderers can report incremental-build metadata

  A prerenderer's `render()` may now resolve to either a `Response` (as before) or a `PrerenderResult` object that pairs the response with the content entries and optimized-image transforms the page resolved. This lets prerenderers that render out of process (for example, in an adapter's runtime like workerd) report those dependencies back to the build, so [incremental static builds](https://docs.astro.build/en/reference/experimental-flags/incremental-build/) can track and replay them for skipped pages.

  ```ts
  import type { AstroPrerenderer, PrerenderResult } from 'astro';

  const prerenderer: AstroPrerenderer = {
    name: 'my-adapter:prerenderer',
    getStaticPaths,
    async render(request, { routeData }): Promise<PrerenderResult> {
      const { response, metadata } = await renderInRuntime(request, routeData);
      return { response, metadata };
    },
  };
  ```

  This is a non-breaking widening: prerenderers that return a bare `Response` continue to work unchanged, and in-process prerenderers can keep returning a `Response` since the build collects their metadata directly.

- [[ref]]([ref]) [`90c98ae`]([ref]) Thanks a contributor! - Adds `session: false` in `astro.config` to opt out of session support. Projects that do not set `session: false` see no behavior change.

  ```js title="astro.config.mjs"
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    session: false,
  });
  ```

  The session runtime and dependencies (`unstorage`) are now tree-shaken out of the SSR bundle for any project where no session driver is wired via:

  - `session: false`
  - no `session` config at all
  - a `session` config without a driver

  Useful for serverless/edge runtimes where cold-start parse time is sensitive.

- [[ref]]([ref]) [`961bbe5`]([ref]) Thanks a contributor! - Adds experimental support for incremental static builds with `experimental.incrementalBuild`.

  When enabled, Astro can skip regenerating static pages from dynamic routes when both the page's module dependencies and its data cache key are unchanged from the previous build. This currently applies to pages returned from `getStaticPaths()` that include a `cacheKey`.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      incrementalBuild: true,
    },
  });
  ```

  Return a `cacheKey` for each generated page from `getStaticPaths()`:

  ```astro
  ---
  export async function getStaticPaths() {
    const posts = await fetchPosts();

    return posts.map((post) => ({
      params: { slug: post.slug },
      props: { post },
      cacheKey: post.digest,
    }));
  }
  ---
  ```

  For incremental builds to skip rendering in CI, Astro's cache directory must be preserved between builds. Astro empties the output directory on each build and restores skipped pages from the cache directory, so only that directory needs to persist. For the default config, cache and restore `node_modules/.astro/` before running `astro build`.

  See the [experimental incremental static builds](https://docs.astro.build/en/reference/experimental-flags/incremental-build/) documentation for more information.

- [[ref]]([ref]) [`961bbe5`]([ref]) Thanks a contributor! - Adds the optional `digest` property to content collection entries.

  Loaders can provide an opaque digest value that changes when an entry changes. This is now reflected in the `CollectionEntry` type returned by `getCollection()` and `getEntry()`, making it easier to detect content changes without re-hashing large entry bodies.

  ```astro
  ---
  import { getCollection } from 'astro:content';

  const posts = await getCollection('blog');

  for (const post of posts) {
    console.log(post.digest);
  }
  ---
  ```

  The property is optional because not every loader provides a digest. See [incremental static builds](https://docs.astro.build/en/reference/experimental-flags/incremental-build/) for how `digest` can be used as a `cacheKey`.

### Patch Changes

- [[ref]]([ref]) [`5a5337e`]([ref]) Thanks a contributor! - Improves `logger.entrypoint` reference docs

- [[ref]]([ref]) [`d52a787`]([ref]) Thanks a contributor! - Fixes `astro dev` crashing with `Invalid URL` when `--host` is set to a specific non-loopback address

  Vite only reports a `local` URL for loopback hosts. When the dev server was started with `--host <custom-address>` bound to a specific non-loopback address (a LAN or Tailscale IP, for example), the URL was reported under `network` and `local` was empty, so writing the dev lock file threw `Invalid URL` and killed a server that had already started successfully.

  The lock file URL now falls back to the network URL, and a server that exposes no URL at all is left untracked rather than being taken down by lock file bookkeeping.

- [[ref]]([ref]) [`296248c`]([ref]) Thanks a contributor! - Fixes `fontProviders.googleicons()` returning the full icon font (~3.9MB) instead of only the requested glyphs when multiple `experimental.glyphs` are specified

- [[ref]]([ref]) [`ef45de1`]([ref]) Thanks a contributor! - Fixes `Astro.url.pathname` for non-index pages when using `build.format: 'preserve'`. Previously, a page like `src/pages/about-me.astro` would output to `dist/about-me.html` but `Astro.url.pathname` would incorrectly return `/about-me/` instead of `/about-me.html`.

- [[ref]]([ref]) [`0089f83`]([ref]) Thanks a contributor! - Fixes a Content Layer build crash that could occur when another dependency causes an older version of `neotraverse` to be hoisted to the project root

- [[ref]]([ref]) [`116f700`]([ref]) Thanks a contributor! - Fixes cookies set via `Astro.cookies.set()` inside a custom `404.astro` or `500.astro` error page being silently dropped from the final response

- [[ref]]([ref]) [`3ea55ce`]([ref]) Thanks a contributor! - Supports the `devEngines` field in package.json when detecting the package manager for install commands

- [[ref]]([ref]) [`e4e2037`]([ref]) Thanks a contributor! - Fixes `popover` being rendered as `popover="true"`/`popover="false"` on custom elements (tag names containing a hyphen). Per the Popover API, the attribute only accepts `"auto"`, `"manual"`, or being absent, so boolean values are now always rendered as a bare `popover` attribute (or omitted), regardless of the tag name.

## 7.1.6

### Patch Changes

- [[ref]]([ref]) [`ff97b86`]([ref]) Thanks a contributor! - Fixes concurrent static builds failing to generate i18n rewrite fallbacks for dynamic routes

- [[ref]]([ref]) [`296e1b0`]([ref]) Thanks a contributor! - Fixes stale dev CSS after editing component style blocks and CSS files in dev

- [[ref]]([ref]) [`bbc1ec9`]([ref]) Thanks a contributor! - Adds a feature to `experimental.collectionStorage` that allows to change the size of chunks.

  For example, you can reduce the size of chunks to 1MB:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      collectionStorage: {
        type: 'chunked',
        chunkSize: 1024 * 1024,
      },
    },
  });
  ```

- [[ref]]([ref]) [`5214663`]([ref]) Thanks a contributor! - Bumps the Astro compiler to the latest version. [Changelog]([ref]).

## 7.1.5

### Patch Changes

- [[ref]]([ref]) [`7613030`]([ref]) Thanks a contributor! - Fixes a bug where an error while finalizing a request could prevent a response from being sent

- [[ref]]([ref]) [`f61ba9c`]([ref]) Thanks a contributor! - Fixes a case where a custom `logger.entrypoint` failed to load at runtime in a built server bundle.

- [[ref]]([ref]) [`e614b7b`]([ref]) Thanks a contributor! - Fixes action path resolution so that properties of a resolved action function are not treated as routable path segments

- [[ref]]([ref]) [`c775c1f`]([ref]) Thanks a contributor! - Fixes a bug where the custom 404 (or 500) page was not rendered when a middleware rewrite targeted a route that returned an empty 404/500 response, and a blank page was returned instead

- [[ref]]([ref]) [`c895b12`]([ref]) Thanks a contributor! - Updates dependency `js-yaml` to v4.3.0

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2
  - @astrojs/markdown-remark@7.2.2
  - @astrojs/markdown-satteri@0.3.5

## 7.1.4

### Patch Changes

- [[ref]]([ref]) [`d4f266d`]([ref]) Thanks a contributor! - Fixes duplicate CSS files being emitted in server output when a prerendered page and a server-rendered page share the same styles (e.g. a shared layout importing Tailwind). The prerender and SSR environments each emitted their own copy of the same stylesheet (`index.X.css` and `_..Y.css`); the SSR build now reuses the CSS asset filename from the prerender build when the stylesheet is backed by the same CSS source modules, so only a single file is emitted.

- [[ref]]([ref]) [`4dc590c`]([ref]) Thanks a contributor! - Adds the missing `background` prop to the `<Image />` and `<Picture />` component types. The prop already worked at runtime, but was absent from the types, causing `astro check` to report that `background` does not exist on the component props

- [[ref]]([ref]) [`0fc519d`]([ref]) Thanks a contributor! - Fixes missing scoped styles for child components inside `client:only` islands in production builds

- [[ref]]([ref]) [`f1448de`]([ref]) Thanks a contributor! - Fixes session runtime errors being silently swallowed by `console.error` instead of routing through Astro's logger

- [[ref]]([ref]) [`f1448de`]([ref]) Thanks a contributor! - Fixes a session being left in a partial state after a storage failure during `session.regenerate()`, preventing unnecessary storage reads on subsequent operations

- [[ref]]([ref]) [`82bf7e2`]([ref]) Thanks a contributor! - Prevents a visible terminal window from popping up on Windows when the dev server runs in background mode. The detached child process is now spawned with `windowsHide: true`, so console-subsystem grandchildren (such as `workerd.exe`) no longer get a new focus-stealing window allocated by Windows Terminal.

- [[ref]]([ref]) [`eaa1fb0`]([ref]) Thanks a contributor! - Fixes the `glob()` loader watcher so negation patterns like `!docs/drafts/**` correctly exclude files during development, matching the behavior of the initial scan. Previously, negations were treated as independent matchers, causing unrelated files (including `.astro/data-store.json`) to be ingested as collection entries

- [[ref]]([ref]) [`704e570`]([ref]) Thanks a contributor! - Fixes TypeScript path aliases from `tsconfig.json` not resolving in `astro.config.ts`

## 7.1.3

### Patch Changes

- [[ref]]([ref]) [`630b382`]([ref]) Thanks a contributor! - Fixes image optimization during `astro build` using too many parallel processes in CPU-limited containers. Builds now respect the container's CPU limit, reducing peak memory usage and avoiding out-of-memory crashes.
  </content>
  </invoke>

## 7.1.2

### Patch Changes

- [[ref]]([ref]) [`a5f7230`]([ref]) Thanks a contributor! - Updates dependency `cookie` to v2. Cookie values made entirely of URL-safe characters are no longer percent-encoded in `Set-Cookie` headers; encoded values round-trip exactly as before.

- [[ref]]([ref]) [`a89c137`]([ref]) Thanks a contributor! - Fixes a bug where mutated `Astro.locals` during the request lifecycle are lost and not passed to custom error pages (`404.astro`/`500.astro`)

- [[ref]]([ref]) [`91992ef`]([ref]) Thanks a contributor! - Prevents an unhandled promise rejection from the prefetch `fetch` fallback. In WebKit (Safari), `<link rel="prefetch">` is unsupported, so prefetch uses the `fetch()` fallback; on a flaky connection that fetch rejects with `TypeError: Load failed`, and because the promise was not awaited or caught, it surfaced as an unhandled rejection to the page's global error handlers. The best-effort prefetch now swallows the failure with `.catch()`.

## 7.1.1

### Patch Changes

- [[ref]]([ref]) [`4b03702`]([ref]) Thanks a contributor! - Fixes encoded request paths being routed incorrectly when using domain-based i18n

## 7.1.0

### Minor Changes

- [[ref]]([ref]) [`5f4dc03`]([ref]) Thanks a contributor! - Adds a new `deferRender` option to the `glob()` content loader

  When set to `true`, renderable entries (such as Markdown) are not rendered during content sync. Instead, rendering is deferred until the entry is actually rendered in a page, using the same on-demand path that `.mdx` files already use.

  This reduces memory usage during `astro build` for large collections whose rendered output is much larger than the source — for example, Markdown that uses heavy rehype plugins like `rehype-katex`. Such builds could previously run out of memory while storing the eagerly-rendered HTML for every entry.

  ```js
  // src/content.config.ts
  import { defineCollection } from 'astro:content';
  import { glob } from 'astro/loaders';

  const docs = defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/docs', deferRender: true }),
  });
  ```

  By default `deferRender` is `false`, preserving the existing behavior of rendering entries eagerly during sync so their rendered HTML can be cached across builds.

- [[ref]]([ref]) [`30698a2`]([ref]) Thanks a contributor! - Adds a new experimental `collectionStorage` option for controlling how the content layer persists its data store

  By default, Astro serializes the entire content layer data store to a single file (`.astro/data-store.json`). For very large content collections, this file can grow large enough to hit platform file-size limits.

  Set `experimental.collectionStorage: 'chunked'` to instead split the data store across many smaller, content-addressed files inside a `.astro/data-store/` directory, described by a manifest:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      collectionStorage: 'chunked',
    },
  });
  ```

  Because each part file is named by a hash of its contents, unchanged parts keep the same name across builds and are not rewritten, and identical parts are deduplicated. The default value is `'single-file'`, which preserves the current behavior.

- [[ref]]([ref]) [`44c4989`]([ref]) Thanks a contributor! - Adds support for the more specific CSP directives `script-src-elem`, `script-src-attr`, `style-src-elem`, and `style-src-attr` through a new `kind` option.

  Previously, [`CSP`](https://docs.astro.build/en/reference/configuration-reference/#securitycsp) was only scoped to generic `script-src`/`style-src` directives. Now each source or hash can be scoped to a narrower directive — for example, to allow inline `style` attributes (such as those from `define:vars` or Shiki) without loosening the policy for your `<style>` and `<link>` elements.

  #### Scoping sources and hashes in your config

  Each entry in `resources` and `hashes` can be an object with a `kind` property. Depending on whether you use `scriptDirective` or `styleDirective`, `"element"` targets `script-src-elem` or `style-src-elem`, `"attribute"` targets `script-src-attr` or `style-src-attr`, and `"default"` (the same as a bare string or hash) targets `script-src` or `style-src`.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    security: {
      csp: {
        scriptDirective: {
          resources: [{ resource: 'https://cdn.example.com', kind: 'element' }],
        },
        styleDirective: {
          resources: [{ resource: "'unsafe-inline'", kind: 'attribute' }],
        },
      },
    },
  });
  ```

  #### Scoping at runtime

  The same `kind` option is available on the runtime CSP API, where the existing methods now also accept an object:

  ```js
  ctx.csp.insertScriptResource({ resource: 'https://cdn.example.com', kind: 'element' });
  ctx.csp.insertStyleResource({ resource: "'unsafe-inline'", kind: 'attribute' });
  ```

- [[ref]]([ref]) [`84814d4`]([ref]) Thanks a contributor! - Adds a new `format()` option to the [`paginate`](https://docs.astro.build/en/reference/routing-reference/#paginate) utility. The `format()` option is a function that accepts the current URL of the page, and returns a new URL.

  For example, when your host only supports URLs using the `.html` extension, you can use `format()` to add it to the generated URLs:

  ```astro
  ---
  export async function getStaticPaths({ paginate }) {
    // Load your data with fetch(), getCollection(), etc.
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=150`);
    const result = await response.json();
    const allPokemon = result.results;

    // Return a paginated collection of paths for all items
    return paginate(allPokemon, {
      pageSize: 10,
      format: (url) => `${url}.html`,
    });
  }

  const { page } = Astro.props;
  ---
  ```

- [[ref]]([ref]) [`7db6420`]([ref]) Thanks a contributor! - Adds a `--ignore-lock` flag to `astro dev` for starting a dev server without checking or writing the lock file, so it can run alongside an already-running dev server for the same project.

  The new instance is not tracked by `astro dev stop`, `astro dev status`, or `astro dev logs`. `--ignore-lock` cannot be combined with `--background` (or an auto-detected AI agent environment, which runs dev servers in the background automatically) or `--force`, since those rely on the lock file.

  ```shell
  astro dev --ignore-lock
  ```

- [[ref]]([ref]) [`16de021`]([ref]) Thanks a contributor! - Allows passing URL entrypoints when configuring the logger

  Matching other APIs like session drivers or font providers, the logger entrypoint can now be a URL:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    logger: {
      entrypoint: new URL('./logger.js', import.meta.url),
    },
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`4407483`]([ref]) Thanks a contributor! - Fixes the JSON logger crashing with `process is not defined` in non-Node runtimes like Cloudflare's workerd. The JSON logger now uses `console.log`/`console.error` instead of `process.stdout`/`process.stderr`, matching the pattern already used by the console logger.

- [[ref]]([ref]) [`186a1e7`]([ref]) Thanks a contributor! - Fixes a case where an integration could not update the logger with `updateConfig()`

- [[ref]]([ref]) [`d9f99e1`]([ref]) Thanks a contributor! - Fixes element-specific CSP directives to preserve the existing behavior of configured script and style resources

- [[ref]]([ref]) [`b2d1b3e`]([ref]) Thanks a contributor! - Fixes dev server returning 404 for `?url` imported assets when accessed via browser navigation

- [[ref]]([ref]) [`ed71eaf`]([ref]) Thanks a contributor! - Removes an unused and undocumented generic from the `AstroLoggerDestination` type

- [[ref]]([ref]) [`092da56`]([ref]) Thanks a contributor! - Hardens generated transition styles, development metadata, and server island URLs when embedding dynamic values

## 7.0.9

### Patch Changes

- [[ref]]([ref]) [`a249317`]([ref]) Thanks a contributor! - Fixes the first browser visit after `astro dev` starts triggering an immediate full page reload

- [[ref]]([ref]) [`a94d4a5`]([ref]) Thanks a contributor! - Fixes an issue where a client island could permanently fail to hydrate if the first attempt to load its component failed. Islands now reliably recover from transient import failures, which previously did not work for React components during `astro dev`.

## 7.0.8

### Patch Changes

- [[ref]]([ref]) [`3f4efc5`]([ref]) Thanks a contributor! - Fixes `astro preview --open` not opening a browser when using an adapter with a custom preview entrypoint, such as `@astrojs/cloudflare`

- [[ref]]([ref]) [`e2e319d`]([ref]) Thanks a contributor! - Exposes the `AstroRuntimeLogger` interface to allow users to properly type the logger functions at runtime.

- [[ref]]([ref]) [`025cc74`]([ref]) Thanks a contributor! - Fixes `astro dev --force` not replacing an already-running dev server

- [[ref]]([ref]) [`2bba277`]([ref]) Thanks a contributor! - Updates the Astro compiler to the latest version, which fixes many regressions. Refer to the [changelog]([ref]) for more details.

- [[ref]]([ref]) [`79a41e0`]([ref]) Thanks a contributor! - Improves rendering performance for pages with many component instances, such as repeated MDX `<Content />` components.

- Updated dependencies [[`64b0d66`]([ref])]:
  - @astrojs/markdown-satteri@0.3.4

## 7.0.7

### Patch Changes

- [[ref]]([ref]) [`23a4120`]([ref]) Thanks a contributor! - Fixes CSS module scoped-name hash mismatch in `astro dev` when using `vite.css.transformer: 'lightningcss'` with content collections. Previously, a component importing a CSS module and rendered via content collection `render()` would get different class name hashes in the element and the injected `<style>` tag, causing styles not to apply.

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Fixes a dev server memory leak which caused Node.js to emit warnings in the console.

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Fixes a dev server crash when a `.html` or `/index.html` suffixed request (such as those `netlify dev` probes as pretty-URL fallbacks) matched a dynamic endpoint route, causing a `TypeError: Missing parameter` error

- [[ref]]([ref]) [`cebc404`]([ref]) Thanks a contributor! - Fixes a bug where CSS `@import` rules could end up mid-stylesheet after inline CSS chunks were merged during build, causing browsers to silently ignore them

- [[ref]]([ref]) [`4298883`]([ref]) Thanks a contributor! - Fixes a build regression that could leave unresolved preload markers in inlined scripts with external dynamic imports

- Updated dependencies [[`4298883`]([ref]), [`4298883`]([ref])]:
  - @astrojs/telemetry@3.3.3

## 7.0.6

### Patch Changes

- [[ref]]([ref]) [`79aa99c`]([ref]) Thanks a contributor! - Fixes a false deprecation warning for `markdown.gfm` and `markdown.smartypants` when using the Container API

- [[ref]]([ref]) [`f94280d`]([ref]) Thanks a contributor! - Fixes route generation throwing "Missing parameter" (or silently dropping the segment) when a dynamic param's value is `0`. The generator used truthy checks instead of checking for `undefined`, so `paginate(posts, { params: { categoryId: 0 } })` would crash even though `0` is a perfectly valid param value.

- [[ref]]([ref]) [`6f11739`]([ref]) Thanks a contributor! - Fixes missing CSS for virtual style modules (e.g., responsive image layout styles) in dev mode when JavaScript is disabled

- [[ref]]([ref]) [`0b30b35`]([ref]) Thanks a contributor! - Fixes the `security.checkOrigin` check so it is applied consistently to Astro Actions and on-demand endpoints, regardless of how the request pipeline is composed. Previously, the origin check could be skipped in the composable `astro/hono` pipeline depending on the order of the `middleware()` primitive (or when it was omitted).

- [[ref]]([ref]) [`8c3579b`]([ref]) Thanks a contributor! - Fixes missing `render()` type overload for live collection entries. Previously, calling `render()` on a `LiveDataEntry` produced a TypeScript error when using only `live.config.ts` without a `content.config.ts`.

- [[ref]]([ref]) [`4208297`]([ref]) Thanks a contributor! - Fixes `astro check` failing to find `@astrojs/check` and `typescript` when astro is installed in a directory outside the project tree (e.g. pnpm virtual store)

- [[ref]]([ref]) [`b428648`]([ref]) Thanks a contributor! - Fixes island component paths so that extensionless imports (e.g. `import { Counter } from '../components/Counter'`) resolve to the real file on disk, matching Vite's extension order and directory `index` resolution. This makes the `include`/`exclude` options of JSX renderer integrations (React, Preact, Solid) match components imported without a file extension, and removes the spurious React 19 "Invalid hook call" warning logged on every request in dev when `include` was set alongside another JSX renderer

- [[ref]]([ref]) [`2aeaa44`]([ref]) Thanks a contributor! - Fixes a bug where `<Picture inferSize>` with a remote image could fail with `FailedToFetchRemoteImageDimensions` when the image server rate-limits requests (e.g. HTTP 429). Remote dimensions are now resolved once per render instead of once per output format.

- [[ref]]([ref]) [`5240e26`]([ref]) Thanks a contributor! - Hardens the handling of attribute rendering when using with custom elements.

- [[ref]]([ref]) [`429bd62`]([ref]) Thanks a contributor! - Fixes a crash when using Astro's `getViteConfig` with Vitest browser mode (e.g., Storybook vitest runner). Astro now skips dev server setup inside Vitest, preventing errors.

- [[ref]]([ref]) [`14524c0`]([ref]) Thanks a contributor! - Fixes a regression where a `<script>` inside a component rendered through `Astro.slots.render()` was hoisted out of its original position instead of staying next to its component content

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1
  - @astrojs/markdown-remark@7.2.1
  - @astrojs/markdown-satteri@0.3.3

## 7.0.5

### Patch Changes

- [[ref]]([ref]) [`9c05ba4`]([ref]) Thanks a contributor! - Fixes an error that could occur after the dev server restarts when using an adapter such as `@astrojs/cloudflare`, where a request would fail with a `500` referencing a missing pre-bundled dependency:

  ```
  The file does not exist at "node_modules/.vite/deps_ssr/astro_compiler-runtime.js?v=6419660d" which is in the optimize deps directory. The dependency might be incompatible with the dep optimizer. Try adding it to `optimizeDeps.exclude`.
  ```

- [[ref]]([ref]) [`c6d254d`]([ref]) Thanks a contributor! - Refactors path alias resolution to use Vite's native `tsconfigPaths` option

  This is an internal change with no expected impact on user projects. Astro now defers tsconfig and jsconfig `paths` alias resolution to Vite, keeping a small fallback for a few CSS cases Vite does not yet handle.

- [[ref]]([ref]) [`72e29bd`]([ref]) Thanks a contributor! - Fixes an issue where the ClientRouter wipes head elements after page transitions if the `<head>` contains a `server:defer` component.

- [[ref]]([ref]) [`257505e`]([ref]) Thanks a contributor! - Fixes a bug where `<style>` tags from components such as a content collection's `Content` could be silently dropped from the output when an `await` appeared before the component in an `.astro` file's markup.

- [[ref]]([ref]) [`a7352fd`]([ref]) Thanks a contributor! - Fixes the background dev server failing to start when `astro` is hoisted outside the project's `node_modules` (for example bun workspaces). The background process is now spawned from Astro's own resolved location instead of a path assumed under the project root.

- [[ref]]([ref]) [`581d171`]([ref]) Thanks a contributor! - Fixes prefetch not working for links inside `server:defer` components

## 7.0.4

### Patch Changes

- [[ref]]([ref]) [`7ba0bb1`]([ref]) Thanks a contributor! - Ensures transition directive values are HTML-escaped when rendered on hydrated islands

- [[ref]]([ref]) [`dc5e52f`]([ref]) Thanks a contributor! - Fixes trailing slash handling for dynamic file endpoints in dev mode. Dynamic file endpoints (e.g., `src/pages/api/[name].json.ts`) with `trailingSlash: "always"` incorrectly required a trailing slash in dev mode, returning 404 for `/api/bar.json` and 200 for `/api/bar.json/`.

- [[ref]]([ref]) [`23f9446`]([ref]) Thanks a contributor! - Fixed a bug where the development toolbar did not output a warning even though the implicit ARIA role and the manually specified role were duplicated.

- [[ref]]([ref]) [`d5fbee8`]([ref]) Thanks a contributor! - Adds support for [`sharp` v0.35]([ref]). pnpm users no longer need to approve `sharp`'s build script (see [`allowBuilds`](https://pnpm.io/settings#allowbuilds)) when on v0.35.

- [[ref]]([ref]) [`5970ef4`]([ref]) Thanks a contributor! - Fixes `getCollection()` returning empty in dev mode for large content collections (500k+ entries)

- [[ref]]([ref]) [`799e5cd`]([ref]) Thanks a contributor! - Upgrades the Rust compiler to the latest, which fixes some bugs. Refer to its [changelog]([ref]) for more information.

- [[ref]]([ref]) [`da8b573`]([ref]) Thanks a contributor! - Hardens forwarded header handling so the internal request helper validates `X-Forwarded-Host` against `security.allowedDomains` before trusting `X-Forwarded-For` for `clientAddress`. Previously it only checked that the header was present, which was inconsistent with the public `createRequest` helper. This aligns both code paths; behavior is unchanged for correctly configured proxies.

## 7.0.3

### Patch Changes

- [[ref]]([ref]) [`24d2c9e`]([ref]) Thanks a contributor! - Fixes a bug where an error thrown inside one route's `getStaticPaths()` would prevent other valid routes from being matched in dev mode

- [[ref]]([ref]) [`8f4a3db`]([ref]) Thanks a contributor! - Fixes HMR for action files during development. Editing files in `src/actions/` now takes effect on the next request without requiring a dev server restart.

- [[ref]]([ref]) [`fb0ab02`]([ref]) Thanks a contributor! - Fixes localized custom error pages in i18n projects so routes like `/pt/404` are used for missing localized pages and return the correct status code

## 7.0.2

### Patch Changes

- Updated dependencies [[`3b5e994`]([ref])]:
  - @astrojs/markdown-satteri@0.3.2

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`ccceda3`]([ref]) Thanks a contributor! - Fixes `astro dev` incorrectly starting in background mode for Warp terminal users. Hybrid environments like Warp are no longer treated as AI agents for auto-background detection.

- [[ref]]([ref]) [`164df87`]([ref]) Thanks a contributor! - Fixes `astro dev --background --host` not listing the network addresses. The background server start output and `astro dev status` now show every exposed network URL, matching the foreground dev server.

- [[ref]]([ref]) [`d785b9d`]([ref]) Thanks a contributor! - Fixes responsive image CSS overriding user styles defined inside CSS `@layer` blocks. The generated image styles are now wrapped in `@layer astro.images`, ensuring they have lower cascade priority than user-defined layers.

- [[ref]]([ref]) [`1a61386`]([ref]) Thanks a contributor! - Fixes `astro dev --background` failing on Windows with "Failed to spawn background dev server process"

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

- [[ref]]([ref]) [`57ead0d`]([ref]) Thanks a contributor! - Makes `'jsx'` the default value for `compressHTML`

  Astro now strips whitespace from your HTML using JSX rules by default, the same way frameworks like React do. Whitespace and line breaks around elements are removed, but meaningful whitespace within a single line — like a space between two inline elements — is preserved. To keep a space that would otherwise be removed, write it explicitly in your source, for example with `{" "}`.

  This can change rendered output where whitespace between inline elements was previously meaningful. To keep Astro's earlier behavior, set `compressHTML: true` for HTML-aware compression, or `compressHTML: false` to preserve all whitespace.

- [[ref]]([ref]) [`c63e7e4`]([ref]) Thanks a contributor! - Adds background dev server management for AI coding agents.

  When an AI coding agent is detected, `astro dev` now automatically starts the dev server as a detached background process. This prevents the dev server from blocking the agent's terminal and allows it to continue working while the server runs.

  A lock file (`.astro/dev.json`) is written when the dev server starts, recording the server's URL, port, and PID. This prevents duplicate servers from being started for the same project.

  #### New flag and subcommands
  - `astro dev --background` — Start the dev server as a background process (this is what runs automatically when an agent is detected).
  - `astro dev stop` — Stop a running background dev server.
  - `astro dev status` — Check if a dev server is running and display its URL, PID, and uptime.
  - `astro dev logs` — View logs from a background dev server. Use `--follow` (`-f`) to stream new output as it's written.

  These allow you to start and manage dev servers programmatically and were designed with AI coding agents in mind.

  #### What should I do?

  No action is required. If you are not using an AI coding agent, `astro dev` behaves exactly as before. If you are using an agent, background mode is enabled automatically — the agent will receive the server URL and PID, and can use `astro dev stop` to shut it down.

  To opt out of automatic background mode when an agent is detected, set the environment variable `ASTRO_DEV_BACKGROUND=0` before running `astro dev`.

- [[ref]]([ref]) [`0606073`]([ref]) Thanks a contributor! - Removes the `@astrojs/db` package as it is no longer maintained.

  The `@astrojs/db` package were deprecated in v6.4.5 and is now removed. This means the `astro db`, `astro login`, `astro logout`, `astro link`, and `astro init` CLI commands have also been removed.

  If you were using Astro DB in your project, remove `@astrojs/db` from your project's dependencies and replace it with one of the following alternatives:
  - **Node.js built-in SQLite**: Node.js now includes a built-in [`node:sqlite`](https://nodejs.org/api/sqlite.html) module (available since Node.js v22.5.0). This is a good option if you are using the Node.js adapter and were using `@astrojs/db` for local SQLite storage.
  - **[Drizzle ORM](https://orm.drizzle.team/)**: If you were using `@astrojs/db` for its Drizzle-based schema and query API, you can use Drizzle directly with any supported database.
  - **Other database libraries**: Use any database library that suits your deployment platform (e.g. [Turso](https://turso.tech/), [PlanetScale](https://planetscale.com/), [Neon](https://neon.tech/)).

- [[ref]]([ref]) [`c30a778`]([ref]) Thanks a contributor! - Replaces the Go compiler with a Rust-based version.

  The Rust-based Astro compiler (`@astrojs/compiler-rs`) is now the default compiler. This new compiler is faster and more reliable, leading to faster build times and iteration cycles during development.

  This new compiler is more strict regarding invalid syntax. For example, unclosed HTML tags will now throw an error instead of being ignored. It also does not attempt to correct semantically invalid HTML anymore, instead leaving it to the browser to handle, similar to other tools or `document.write()` in JavaScript.

  The previous Go-based compiler has been removed, along with the `experimental.rustCompiler` flag used to opt into the Rust compiler. If you were setting `experimental.rustCompiler` in your `astro.config.mjs`, you can now remove it. No other action is required.

- [[ref]]([ref]) [`6650ec2`]([ref]) Thanks a contributor! - Makes Sätteri the default Markdown processor

  Astro now renders `.md` files with `satteri()` from `@astrojs/markdown-satteri`, its native Markdown pipeline, instead of the remark/rehype pipeline. `@astrojs/markdown-remark` is no longer installed by default.

  To keep using the remark/rehype pipeline, install `@astrojs/markdown-remark` and set it as your processor:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import { unified } from '@astrojs/markdown-remark';

  export default defineConfig({
    markdown: {
      processor: unified(),
    },
  });
  ```

  The deprecated `markdown.remarkPlugins`, `markdown.rehypePlugins`, and `markdown.remarkRehype` options still work, but now require `@astrojs/markdown-remark` to be used.

- [[ref]]([ref]) [`3b7d76e`]([ref]) Thanks a contributor! - Enables advanced routing by default.

  The advanced routing feature introduced behind a flag in [v6.3.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#630) is no longer experimental and is now enabled by default.

  This gives full control over how requests flow through your application, with first-class support for frameworks like Hono.

  Advanced routing now uses `src/fetch.ts` as default entrypoint instead of `src/app.ts`.

  If you were previously using this feature without a custom entrypoint, please configure `fetchFile` or rename your entrypoint to `src/fetch.ts`, and then remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental {
  -    advancedRouting: true,
    },
  +  fetchFile: 'app.ts' // optional, you only need this if you cannot rename your entrypoint.
  });
  ```

  `fetchFile` is now a top-level config option instead of being nested under `experimental.advancedRouting`. If you were using a custom entrypoint, please update your Astro config to move its configuration:

  ```diff
  // astro.config.mjs
  export default defineConfig({
  -  experimental: {
  -    advancedRouting: {
  -      fetchFile: 'my-custom-entrypoint.ts',
  -    },
  -  },
  +  fetchFile: 'my-custom-entrypoint.ts',
  })
  ```

  You can also set `fetchFile: null` to disable the entrypoint if you are using `src/fetch.ts` for another purpose, or don’t need advanced routing features.

  If you have been waiting for stabilization before using advanced routing, you can now do so.

  Please see [the advanced routing guide in docs](https://docs.astro.build/en/guides/routing/#advanced-routing) for more about this feature.

- [[ref]]([ref]) [`10229f7`]([ref]) Thanks a contributor! - Removes deprecated APIs exported from `astro:transitions`.

  In Astro 6.x, some helpers available in `astro:transitions` and `astro:transitions/client` were deprecated.

  In Astro 7.0, the following APIs can no longer be used in your project:
  - `TRANSITION_BEFORE_PREPARATION`
  - `TRANSITION_AFTER_PREPARATION`
  - `TRANSITION_BEFORE_SWAP`
  - `TRANSITION_AFTER_SWAP`
  - `TRANSITION_PAGE_LOAD`
  - `isTransitionBeforePreparationEvent()`
  - `isTransitionBeforeSwapEvent()`
  - `createAnimationScope()`

  #### What should I do?

  Remove any occurrence of `createAnimationScope()`:

  ```diff
  -import { createAnimationScope } from 'astro:transitions';
  ```

  Replace any occurrence of the other APIs using the lifecycle event names directly:

  ```diff
  -import {
  -	TRANSITION_AFTER_SWAP,
  -	isTransitionBeforePreparationEvent,
  -} from 'astro:transitions/client';

  -console.log(isTransitionBeforePreparationEvent(event));
  +console.log(event.type === 'astro:before-preparation');

  -console.log(TRANSITION_AFTER_SWAP);
  +console.log('astro:after-swap');
  ```

  Learn more about all utilities available in the [View Transitions Router API Reference](https://docs.astro.build/en/reference/modules/astro-transitions/).

### Minor Changes

- [[ref]]([ref]) [`57dcc31`]([ref]) Thanks a contributor! - Exposes `getFetchState()` from `astro/hono` as a public API

  The `getFetchState()` function retrieves or lazily creates a `FetchState` from a Hono context object. This allows third-party packages to build Hono middleware that interacts with Astro's per-request state, giving the `astro/hono` API the same extensibility as `astro/fetch`.

  ```ts
  import { Hono } from 'hono';
  import { getFetchState, pages } from 'astro/hono';

  const app = new Hono();

  app.use(async (context, next) => {
    const state = getFetchState(context);
    state.locals.message = 'Hello from custom middleware';
    await next();
  });

  app.use(pages());

  export default app;
  ```

- [[ref]]([ref]) [`300641e`]([ref]) Thanks a contributor! - Adds a `subset` field to the `FontData` type exposed via `fontData` from `astro:assets`. When using multiple font subsets (e.g., `subsets: ["latin", "korean"]`), each font data entry now includes the subset name, making it possible to distinguish between font entries for different subsets that share the same weight and style.

- [[ref]]([ref]) [`f864a80`]([ref]) Thanks a contributor! - The custom logger feature introduced behind a flag in [v6.2.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#620) is no longer experimental and is available for general use.

  This feature provides better control over Astro's logging infrastructure by allowing you to replace the default console output with custom logging implementations (e.g., structured JSON). This is particularly useful for on-demand rendering when connecting to log aggregation services such as Kibana, Logstash, CloudWatch, Grafana, or Loki.

  Astro provides three built-in log handlers (`json`, `node`, and `console`), and you can also create your own.

  #### JSON logging

  ```js
  import { defineConfig, logHandlers } from 'astro/config';

  export default defineConfig({
    logger: logHandlers.json({
      pretty: true,
      level: 'warn',
    }),
  });
  ```

  #### Custom logger

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    logger: {
      entrypoint: '@org/custom-logger',
    },
  });
  ```

  Additionally, `context.logger` is now always available in API routes and middleware, even without a custom logger configured.

  If you were previously using this feature, please remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  -  experimental: {
  -    logger: {
  -      entrypoint: '@org/custom-logger',
  -    },
  -  },
  +  logger: {
  +    entrypoint: '@org/custom-logger',
  +  },
  });
  ```

  If you have been waiting for stabilization before using custom loggers, you can now do so.

  Please see the [Logger docs](https://docs.astro.build/en/reference/configuration-reference/#logger) for more about this feature.

- [[ref]]([ref]) [`0d6d644`]([ref]) Thanks a contributor! - Removes the setting `experimental.queuedRendering`. The new rendering engine is now stable and replaces the old one.

  As part of the stabilization, the queued rendering has been improved, and some features have been removed:
  - The construction of the queue has been removed, instead now Astro uses a streaming approach where components are rendered and flushed as they are encountered.
  - The node polling feature has been removed because it doesn't yield concrete savings.
  - The content cache has been descoped, and how only tag names are cached.
    If you were previously using this experimental feature, you must remove this experimental flag from your configuration as it no longer exists:

  ```diff
  // astro.config.mjs
  import { defineConfig } from "astro/config";

  export default defineConfig({
    experimental: {
  -    queuedRendering: {}
    }
  });
  ```

- [[ref]]([ref]) [`f95e58e`]([ref]) Thanks a contributor! - Stabilizes route caching, removing the `experimental.cache` and `experimental.routeRules` flags and replacing them with the top-level `cache` and `routeRules` configuration options.

  Route caching, introduced experimentally in v6.0.0, is now stable. It gives you a platform-agnostic way to cache responses from [on-demand rendered](https://docs.astro.build/en/guides/on-demand-rendering/) pages and endpoints, based on standard HTTP caching semantics.

  Update your config to move `cache` and `routeRules` out of the `experimental` block:

  ```diff
  // astro.config.mjs
  import { defineConfig, memoryCache } from 'astro/config';

  export default defineConfig({
  -  experimental: {
  -    cache: {
  -      provider: memoryCache(),
  -    },
  -    routeRules: {
  -      '/blog/[...path]': { maxAge: 300, swr: 60 },
  -    },
  -  },
  +  cache: {
  +    provider: memoryCache(),
  +  },
  +  routeRules: {
  +    '/blog/[...path]': { maxAge: 300, swr: 60 },
  +  },
  });
  ```

  Set caching directives in your routes with `Astro.cache` (in `.astro` pages) or `context.cache` (in API routes and middleware), and Astro translates them into the appropriate headers or runtime behavior depending on your configured cache provider. You can also define cache rules for routes declaratively in your config using `routeRules`, without modifying route code.

  See the [route caching guide](https://docs.astro.build/en/guides/caching/) for more information.

### Patch Changes

- [[ref]]([ref]) [`1f07343`]([ref]) Thanks a contributor! - Removes `state.provide()`, `state.resolve()`, `state.finalizeAll()`, and `App.Providers` from the public advanced routing API. These context provider extension points are now internal-only. If you were using them in an integration, use `locals` to share per-request state instead.

- [[ref]]([ref]) [`c0f33ed`]([ref]) Thanks a contributor! - Harden the limits on the number of decoding on the URL.

- [[ref]]([ref]) [`1e000e2`]([ref]) Thanks a contributor! - Improves the warning when accessing `Astro.session` without session storage configured. The `session` property is now always defined on the context object, and accessing it without configuration logs a helpful message instead of silently returning `undefined`.

- [[ref]]([ref]) [`9a53f77`]([ref]) Thanks a contributor! - Adds shared helper utilities for CDN cache provider authors for [route caching](https://docs.astro.build/en/guides/caching/)

  Exports `astro/cache/provider-utils` with helpers for building platform-specific cache-control headers, generating path-based invalidation tags, and normalizing invalidation options. These are used internally by the first-party Netlify, Vercel, and Cloudflare cache providers.

- [[ref]]([ref]) [`e84ebc0`]([ref]) Thanks a contributor! - Improves build performance by removing an unfiltered transform hook from the `astro:head-metadata-build` plugin. Head propagation modules are now identified by their module ID (`?astroPropagatedAssets`) instead of scanning every module's source code.

- [[ref]]([ref]) [`4c4a91c`]([ref]) Thanks a contributor! - Fixes a bug where the advanced routing `astro/hono` / `astro/fetch` `pages()` handler returned the host framework's default `Internal Server Error` response instead of rendering the custom `500.astro` page when a page threw during render. Unmatched requests with a prerendered (or absent) custom 404 page now render the 404 error page instead of failing the same way.

- [[ref]]([ref]) [`5e340d7`]([ref]) Thanks a contributor! - Fixes a bug where the advanced routing `astro/hono` / `astro/fetch` `middleware()` handler returned the host framework's default `Internal Server Error` response instead of rendering the custom `500.astro` page when middleware threw. Unmatched requests with a prerendered (or absent) custom 404 page now render the 404 error page instead of failing the same way. Errors surfaced through `next` (the host framework's downstream chain) still propagate to the host's own error handler.

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Fixes `--port` flag being ignored after a Vite-triggered server restart (e.g. when a `.env` file changes)

- [[ref]]([ref]) [`b074a37`]([ref]) Thanks a contributor! - Fixes the custom `500.astro` page receiving an empty `error` prop when the error originated in middleware.

- [[ref]]([ref]) [`04547ec`]([ref]) Thanks a contributor! - Fixes a spurious `Astro.request.headers` warning on prerendered pages when `security.allowedDomains` is configured. The internal `allowedDomains` header validation now skips prerendered routes, since they use synthetic requests with no real headers.

- [[ref]]([ref]) [`deaaf3f`]([ref]) Thanks a contributor! - Removes the warning that Astro does not support vite v8, since Astro v7 does support vite v8

- [[ref]]([ref]) [`9a53f77`]([ref]) Thanks a contributor! - Passes the `Request` object to `CacheProvider.setHeaders()` for [route caching](https://docs.astro.build/en/guides/caching/)

  Cache providers now receive the incoming `Request` as a second argument to `setHeaders(options, request)`. This allows CDN providers to read the request URL, headers, and other properties when generating cache response headers, for example to auto-tag responses with their pathname for path-based invalidation.

- [[ref]]([ref]) [`637a1b6`]([ref]) Thanks a contributor! - Fixes internal Astro headers leaking from direct `pages()` handler responses

- [[ref]]([ref]) [`3cf76c0`]([ref]) Thanks a contributor! - Fixes Vite and Rolldown build warnings

- [[ref]]([ref]) [`ee079d4`]([ref]) Thanks a contributor! - Fixes an issue where i18n domains would return 404 when `trailingSlash` is set to `never`.

- Updated dependencies [[`7e7ab87`]([ref]), [`ff7b718`]([ref]), [`241250b`]([ref])]:
  - @astrojs/markdown-satteri@0.3.1

## 7.0.0-beta.6

### Minor Changes

- [[ref]]([ref]) [`f95e58e`]([ref]) Thanks a contributor! - Stabilizes route caching, removing the `experimental.cache` and `experimental.routeRules` flags and replacing them with the top-level `cache` and `routeRules` configuration options.

  Route caching, introduced experimentally in v6.0.0, is now stable. It gives you a platform-agnostic way to cache responses from [on-demand rendered](https://docs.astro.build/en/guides/on-demand-rendering/) pages and endpoints, based on standard HTTP caching semantics.

  Update your config to move `cache` and `routeRules` out of the `experimental` block:

  ```diff
  // astro.config.mjs
  import { defineConfig, memoryCache } from 'astro/config';

  export default defineConfig({
  -  experimental: {
  -    cache: {
  -      provider: memoryCache(),
  -    },
  -    routeRules: {
  -      '/blog/[...path]': { maxAge: 300, swr: 60 },
  -    },
  -  },
  +  cache: {
  +    provider: memoryCache(),
  +  },
  +  routeRules: {
  +    '/blog/[...path]': { maxAge: 300, swr: 60 },
  +  },
  });
  ```

  Set caching directives in your routes with `Astro.cache` (in `.astro` pages) or `context.cache` (in API routes and middleware), and Astro translates them into the appropriate headers or runtime behavior depending on your configured cache provider. You can also define cache rules for routes declaratively in your config using `routeRules`, without modifying route code.

  See the [route caching guide](https://docs.astro.build/en/guides/caching/) for more information.

### Patch Changes

- [[ref]]([ref]) [`3cf76c0`]([ref]) Thanks a contributor! - Fixes Vite and Rolldown build warnings

- Updated dependencies [[`7e7ab87`]([ref])]:
  - @astrojs/markdown-satteri@0.3.1-beta.2

## 7.0.0-beta.5

### Major Changes

- [[ref]]([ref]) [`57ead0d`]([ref]) Thanks a contributor! - Makes `'jsx'` the default value for `compressHTML`

  Astro now strips whitespace from your HTML using JSX rules by default, the same way frameworks like React do. Whitespace and line breaks around elements are removed, but meaningful whitespace within a single line — like a space between two inline elements — is preserved. To keep a space that would otherwise be removed, write it explicitly in your source, for example with `{" "}`.

  This can change rendered output where whitespace between inline elements was previously meaningful. To keep Astro's earlier behavior, set `compressHTML: true` for HTML-aware compression, or `compressHTML: false` to preserve all whitespace.

### Patch Changes

- [[ref]]([ref]) [`c0f33ed`]([ref]) Thanks a contributor! - Harden the limits on the number of decoding on the URL.

- [[ref]]([ref]) [`e84ebc0`]([ref]) Thanks a contributor! - Improves build performance by removing an unfiltered transform hook from the `astro:head-metadata-build` plugin. Head propagation modules are now identified by their module ID (`?astroPropagatedAssets`) instead of scanning every module's source code.

- [[ref]]([ref]) [`4c4a91c`]([ref]) Thanks a contributor! - Fixes a bug where the advanced routing `astro/hono` / `astro/fetch` `pages()` handler returned the host framework's default `Internal Server Error` response instead of rendering the custom `500.astro` page when a page threw during render. Unmatched requests with a prerendered (or absent) custom 404 page now render the 404 error page instead of failing the same way.

- [[ref]]([ref]) [`5e340d7`]([ref]) Thanks a contributor! - Fixes a bug where the advanced routing `astro/hono` / `astro/fetch` `middleware()` handler returned the host framework's default `Internal Server Error` response instead of rendering the custom `500.astro` page when middleware threw. Unmatched requests with a prerendered (or absent) custom 404 page now render the 404 error page instead of failing the same way. Errors surfaced through `next` (the host framework's downstream chain) still propagate to the host's own error handler.

- [[ref]]([ref]) [`b074a37`]([ref]) Thanks a contributor! - Fixes the custom `500.astro` page receiving an empty `error` prop when the error originated in middleware.

- [[ref]]([ref]) [`637a1b6`]([ref]) Thanks a contributor! - Fixes internal Astro headers leaking from direct `pages()` handler responses

## 7.0.0-beta.4

### Major Changes

- [[ref]]([ref]) [`6650ec2`]([ref]) Thanks a contributor! - Makes Sätteri the default Markdown processor

  Astro now renders `.md` files with `satteri()` from `@astrojs/markdown-satteri`, its native Markdown pipeline, instead of the remark/rehype pipeline. `@astrojs/markdown-remark` is no longer installed by default.

  To keep using the remark/rehype pipeline, install `@astrojs/markdown-remark` and set it as your processor:

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import { unified } from '@astrojs/markdown-remark';

  export default defineConfig({
    markdown: {
      processor: unified(),
    },
  });
  ```

  The deprecated `markdown.remarkPlugins`, `markdown.rehypePlugins`, and `markdown.remarkRehype` options still work, but now require `@astrojs/markdown-remark` to be used.

### Patch Changes

- [[ref]]([ref]) [`04547ec`]([ref]) Thanks a contributor! - Fixes a spurious `Astro.request.headers` warning on prerendered pages when `security.allowedDomains` is configured. The internal `allowedDomains` header validation now skips prerendered routes, since they use synthetic requests with no real headers.

## 7.0.0-beta.3

### Major Changes

- [[ref]]([ref]) [`0606073`]([ref]) Thanks a contributor! - Removes the `astro db`, `astro login`, `astro logout`, `astro link`, and `astro init` CLI commands.

  The `@astrojs/db` package is now deprecated. We recommend using a database client (Drizzle, Kysely, etc.) directly instead.

- [[ref]]([ref]) [`3b7d76e`]([ref]) Thanks a contributor! - Enables advanced routing by default.

  The advanced routing feature introduced behind a flag in [v6.3.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#630) is no longer experimental and is now enabled by default.

  This gives full control over how requests flow through your application, with first-class support for frameworks like Hono.

  Advanced routing now uses `src/fetch.ts` as default entrypoint instead of `src/app.ts`.

  If you were previously using this feature without a custom entrypoint, please configure `fetchFile` or rename your entrypoint to `src/fetch.ts`, and then remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental {
  -    advancedRouting: true,
    },
  +  fetchFile: 'app.ts' // optional, you only need this if you cannot rename your entrypoint.
  });
  ```

  `fetchFile` is now a top-level config option instead of being nested under `experimental.advancedRouting`. If you were using a custom entrypoint, please update your Astro config to move its configuration:

  ```diff
  // astro.config.mjs
  export default defineConfig({
  -  experimental: {
  -    advancedRouting: {
  -      fetchFile: 'my-custom-entrypoint.ts',
  -    },
  -  },
  +  fetchFile: 'my-custom-entrypoint.ts',
  })
  ```

  You can also set `fetchFile: null` to disable the entrypoint if you are using `src/fetch.ts` for another purpose, or don’t need advanced routing features.

  If you have been waiting for stabilization before using advanced routing, you can now do so.

  Please see [the advanced routing guide in docs](https://docs.astro.build/en/guides/routing/#advanced-routing) for more about this feature.

### Minor Changes

- [[ref]]([ref]) [`57dcc31`]([ref]) Thanks a contributor! - Exposes `getFetchState()` from `astro/hono` as a public API

  The `getFetchState()` function retrieves or lazily creates a `FetchState` from a Hono context object. This allows third-party packages to build Hono middleware that interacts with Astro's per-request state, giving the `astro/hono` API the same extensibility as `astro/fetch`.

  ```ts
  import { Hono } from 'hono';
  import { getFetchState, pages } from 'astro/hono';

  const app = new Hono();

  app.use(async (context, next) => {
    const state = getFetchState(context);
    state.locals.message = 'Hello from custom middleware';
    await next();
  });

  app.use(pages());

  export default app;
  ```

- [[ref]]([ref]) [`300641e`]([ref]) Thanks a contributor! - Adds a `subset` field to the `FontData` type exposed via `fontData` from `astro:assets`. When using multiple font subsets (e.g., `subsets: ["latin", "korean"]`), each font data entry now includes the subset name, making it possible to distinguish between font entries for different subsets that share the same weight and style.

- [[ref]]([ref]) [`f864a80`]([ref]) Thanks a contributor! - The custom logger feature introduced behind a flag in [v6.2.0](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG.md#620) is no longer experimental and is available for general use.

  This feature provides better control over Astro's logging infrastructure by allowing you to replace the default console output with custom logging implementations (e.g., structured JSON). This is particularly useful for on-demand rendering when connecting to log aggregation services such as Kibana, Logstash, CloudWatch, Grafana, or Loki.

  Astro provides three built-in log handlers (`json`, `node`, and `console`), and you can also create your own.

  #### JSON logging

  ```js
  import { defineConfig, logHandlers } from 'astro/config';

  export default defineConfig({
    logger: logHandlers.json({
      pretty: true,
      level: 'warn',
    }),
  });
  ```

  #### Custom logger

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    logger: {
      entrypoint: '@org/custom-logger',
    },
  });
  ```

  Additionally, `context.logger` is now always available in API routes and middleware, even without a custom logger configured.

  If you were previously using this feature, please remove the experimental flag from your Astro config:

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  -  experimental: {
  -    logger: {
  -      entrypoint: '@org/custom-logger',
  -    },
  -  },
  +  logger: {
  +    entrypoint: '@org/custom-logger',
  +  },
  });
  ```

  If you have been waiting for stabilization before using custom loggers, you can now do so.

  Please see the [Logger docs](https://docs.astro.build/en/reference/configuration-reference/#logger) for more about this feature.

- [[ref]]([ref]) [`0d6d644`]([ref]) Thanks a contributor! - Removes the setting `experimental.queuedRendering`. The new rendering engine is now stable and replaces the old one.

  As part of the stabilization, the queued rendering has been improved, and some features have been removed:
  - The construction of the queue has been removed, instead now Astro uses a streaming approach where components are rendered and flushed as they are encountered.
  - The node polling feature has been removed because it doesn't yield concrete savings.
  - The content cache has been descoped, and how only tag names are cached.
    If you were previously using this experimental feature, you must remove this experimental flag from your configuration as it no longer exists:

  ```diff
  // astro.config.mjs
  import { defineConfig } from "astro/config";

  export default defineConfig({
    experimental: {
  -    queuedRendering: {}
    }
  });
  ```

## 7.0.0-alpha.2

### Major Changes

- [[ref]]([ref]) [`c63e7e4`]([ref]) Thanks a contributor! - Adds background dev server management for AI coding agents.

  When an AI coding agent is detected, `astro dev` now automatically starts the dev server as a detached background process. This prevents the dev server from blocking the agent's terminal and allows it to continue working while the server runs.

  A lock file (`.astro/dev.json`) is written when the dev server starts, recording the server's URL, port, and PID. This prevents duplicate servers from being started for the same project.

  #### New flag and subcommands
  - `astro dev --background` — Start the dev server as a background process (this is what runs automatically when an agent is detected).
  - `astro dev stop` — Stop a running background dev server.
  - `astro dev status` — Check if a dev server is running and display its URL, PID, and uptime.
  - `astro dev logs` — View logs from a background dev server. Use `--follow` (`-f`) to stream new output as it's written.

  These allow you to start and manage dev servers programmatically and were designed with AI coding agents in mind.

  #### What should I do?

  No action is required. If you are not using an AI coding agent, `astro dev` behaves exactly as before. If you are using an agent, background mode is enabled automatically — the agent will receive the server URL and PID, and can use `astro dev stop` to shut it down.

  To opt out of automatic background mode when an agent is detected, set the environment variable `ASTRO_DEV_BACKGROUND=0` before running `astro dev`.

- [[ref]]([ref]) [`10229f7`]([ref]) Thanks a contributor! - Removes deprecated APIs exported from `astro:transitions`.

  In Astro 6.x, some helpers available in `astro:transitions` and `astro:transitions/client` were deprecated.

  In Astro 7.0, the following APIs can no longer be used in your project:
  - `TRANSITION_BEFORE_PREPARATION`
  - `TRANSITION_AFTER_PREPARATION`
  - `TRANSITION_BEFORE_SWAP`
  - `TRANSITION_AFTER_SWAP`
  - `TRANSITION_PAGE_LOAD`
  - `isTransitionBeforePreparationEvent()`
  - `isTransitionBeforeSwapEvent()`
  - `createAnimationScope()`

  #### What should I do?

  Remove any occurrence of `createAnimationScope()`:

  ```diff
  -import { createAnimationScope } from 'astro:transitions';
  ```

  Replace any occurrence of the other APIs using the lifecycle event names directly:

  ```diff
  -import {
  -	TRANSITION_AFTER_SWAP,
  -	isTransitionBeforePreparationEvent,
  -} from 'astro:transitions/client';

  -console.log(isTransitionBeforePreparationEvent(event));
  +console.log(event.type === 'astro:before-preparation');

  -console.log(TRANSITION_AFTER_SWAP);
  +console.log('astro:after-swap');
  ```

  Learn more about all utilities available in the [View Transitions Router API Reference](https://docs.astro.build/en/reference/modules/astro-transitions/).

### Patch Changes

- [[ref]]([ref]) [`1f07343`]([ref]) Thanks a contributor! - Removes `state.provide()`, `state.resolve()`, `state.finalizeAll()`, and `App.Providers` from the public advanced routing API. These context provider extension points are now internal-only. If you were using them in an integration, use `locals` to share per-request state instead.

- [[ref]]([ref]) [`1e000e2`]([ref]) Thanks a contributor! - Improves the warning when accessing `Astro.session` without session storage configured. The `session` property is now always defined on the context object, and accessing it without configuration logs a helpful message instead of silently returning `undefined`.

- [[ref]]([ref]) [`ebeb830`]([ref]) Thanks a contributor! - Fixes `Astro.request.url` not reflecting validated `X-Forwarded-Proto`/`X-Forwarded-Host` headers when `security.allowedDomains` is configured. Previously, only `Astro.url` was updated with the forwarded origin while `Astro.request.url` retained the socket-derived URL, causing the two to diverge behind TLS-terminating proxies.

## 7.0.0-alpha.1

### Patch Changes

- [[ref]]([ref]) [`deaaf3f`]([ref]) Thanks a contributor! - Removes the warning that Astro does not support vite v8, since Astro v7 does support vite v8

## 7.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

- [[ref]]([ref]) [`c30a778`]([ref]) Thanks a contributor! - Replaces the Go compiler with a Rust-based version.

  The Rust-based Astro compiler (`@astrojs/compiler-rs`) is now the default compiler. This new compiler is faster and more reliable, leading to faster build times and iteration cycles during development.

  This new compiler is more strict regarding invalid syntax. For example, unclosed HTML tags will now throw an error instead of being ignored. It also does not attempt to correct semantically invalid HTML anymore, instead leaving it to the browser to handle, similar to other tools or `document.write()` in JavaScript.

  The previous Go-based compiler has been removed, along with the `experimental.rustCompiler` flag used to opt into the Rust compiler. If you were setting `experimental.rustCompiler` in your `astro.config.mjs`, you can now remove it. No other action is required.

### Patch Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Fixes `--port` flag being ignored after a Vite-triggered server restart (e.g. when a `.env` file changes)

- [[ref]]([ref]) [`ee079d4`]([ref]) Thanks a contributor! - Fixes an issue where i18n domains would return 404 when `trailingSlash` is set to `never`.
