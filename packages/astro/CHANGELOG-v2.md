## 2.10.14

### Patch Changes

- [[ref]]([ref]) [`52606a390`]([ref]) Thanks a contributor! - fix: View Transition: swap attributes of document's root element

## 2.10.13

### Patch Changes

- [[ref]]([ref]) [`582132328`]([ref]) Thanks a contributor! - Displays a new config error if `outDir` is placed within `publicDir`.

- [[ref]]([ref]) [`fddd4dc71`]([ref]) Thanks a contributor! - ViewTransitions: Fixes in the client-side router

- [[ref]]([ref]) [`cfc465dde`]([ref]) Thanks a contributor! - View Transitions: self link (`href=""`) does not trigger page reload

- [[ref]]([ref]) [`95120efbe`]([ref]) Thanks a contributor! - Fix missing type for `imageConfig` export from `astro:assets`

- [[ref]]([ref]) [`273335cb0`]([ref]) Thanks a contributor! - Fix Astro components parent-child render order

- [[ref]]([ref]) [`9142178b1`]([ref]) Thanks a contributor! - Fix: The scrolling behavior of ViewTransitions is now more similar to the expected browser behavior

- [[ref]]([ref]) [`179796405`]([ref]) Thanks a contributor! - Make typing of `defineCollection` more permissive to support advanced union and intersection types

## 2.10.12

### Patch Changes

- [[ref]]([ref]) [`04caa99c4`]([ref]) Thanks a contributor! - Fixed an issue where data entries' id included backslashes instead of forward slashes on Windows.

## 2.10.11

### Patch Changes

- [[ref]]([ref]) [`97c8760d7`]([ref]) Thanks a contributor! - Fix 404 response leading to an infinite loop when there is no 404 page.

## 2.10.10

### Patch Changes

- [[ref]]([ref]) [`b12c8471f`]([ref]) Thanks a contributor! - Do not throw Error when users pass an object with a "type" property

- [[ref]]([ref]) [`7177f7579`]([ref]) Thanks a contributor! - Ensure dotfiles are cleaned during static builds

- [[ref]]([ref]) [`fa6b68a77`]([ref]) Thanks a contributor! - Improve fidelity of time stats when running `astro build`

- [[ref]]([ref]) [`097a8e4e9`]([ref]) Thanks a contributor! - Fix a handful of edge cases with prerendered 404/500 pages

- [[ref]]([ref]) [`1f6497c33`]([ref]) Thanks a contributor! - Open to configured `base` when `astro dev --open` runs

- [[ref]]([ref]) [`0e0fa605d`]([ref]) Thanks a contributor! - ViewTransition: bug fix for lost scroll position in browser history

- [[ref]]([ref]) [`b290f0a99`]([ref]) Thanks a contributor! - On back navigation only animate view transitions that were animated going forward.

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

- [[ref]]([ref]) [`da6e3da1c`]([ref]) Thanks a contributor! - fix: reinsert attribute to specify direction of ViewTransition (forward / back)

## 2.10.9

### Patch Changes

- [[ref]]([ref]) [`56e7c5177`]([ref]) Thanks a contributor! - Handle `<noscript>` tags in `<head>` during ViewTransitions

## 2.10.8

### Patch Changes

- [[ref]]([ref]) [`c19987df0`]([ref]) Thanks a contributor! - Fix AstroConfigSchema type export

- [[ref]]([ref]) [`560e45924`]([ref]) Thanks a contributor! - Stream request body instead of buffering it in memory.

- [[ref]]([ref]) [`afc45af20`]([ref]) Thanks a contributor! - Add support for non-awaited imports to the Image component and `getImage`

- [[ref]]([ref]) [`d1f7143f9`]([ref]) Thanks a contributor! - Add second type argument to the AstroGlobal type to type Astro.self. This change will ultimately allow our editor tooling to provide props completions and intellisense for `<Astro.self />`

- [[ref]]([ref]) [`3e46634fd`]([ref]) Thanks a contributor! - `astro add` now passes down `--save-prod`, `--save-dev`, `--save-exact`, and `--no-save` flags for installation

- [[ref]]([ref]) [`a12027b6a`]([ref]) Thanks a contributor! - Removed extra double quotes from computed style in shiki code component

## 2.10.7

### Patch Changes

- [[ref]]([ref]) [`4a145c4c7`]([ref]) Thanks a contributor! - Treat same pathname with different search params as different page

## 2.10.6

### Patch Changes

- [[ref]]([ref]) [`1b8d30209`]([ref]) Thanks a contributor! - Ensure dev server restarts respect when `base` is removed

- [[ref]]([ref]) [`405913cdf`]([ref]) Thanks a contributor! - Prevent script re-evaluation on page transition

- [[ref]]([ref]) [`87d4b1843`]([ref]) Thanks a contributor! - Fix a bug where the middleware entry point was passed to integrations even though the configuration `build.excludeMiddleware` was set to `false`.

- [[ref]]([ref]) [`c23377caa`]([ref]) Thanks a contributor! - Always return a new array instance from `getCollection` in prod

- [[ref]]([ref]) [`86bee2812`]([ref]) Thanks a contributor! - Links with hash marks now trigger view transitions if they lead to a different page. Links to the same page do not trigger view transitions.

## 2.10.5

### Patch Changes

- [[ref]]([ref]) [`5b1e39ef6`]([ref]) Thanks a contributor! - Move hoisted script analysis optimization behind the `experimental.optimizeHoistedScript` option

## 2.10.4

### Patch Changes

- [[ref]]([ref]) [`16161afb2`]([ref]) Thanks a contributor! - Fixed `EndpointOutput` types with `{ encoding: 'binary' }`

- [[ref]]([ref]) [`79376f842`]([ref]) Thanks a contributor! - Fix quadratic quote escaping in nested data in island props

- [[ref]]([ref]) [`58b121d42`]([ref]) Thanks a contributor! - Support Bun by adjusting how `@babel/plugin-transform-react-jsx` is imported.

## 2.10.3

### Patch Changes

- [[ref]]([ref]) [`8e5a27b48`]([ref]) Thanks a contributor! - Ensure injectRoute is properly handled in `build` as well as `dev`

## 2.10.2

### Patch Changes

- [[ref]]([ref]) [`a00cfb894`]([ref]) Thanks a contributor! - Fix race condition when performing swap for fallback

- [[ref]]([ref]) [`6cd7290d2`]([ref]) Thanks a contributor! - Fix filename generation for `.astro` pages

- [[ref]]([ref]) [`9d0070095`]([ref]) Thanks a contributor! - Fix: missing CSS import when 404 server Response redirects to a custom 404 page.

- [[ref]]([ref]) [`a4a637c8f`]([ref]) Thanks a contributor! - Fix inline root resolve logic

- [[ref]]([ref]) [`c2682a17c`]([ref]) Thanks a contributor! - Ensure that injected routes from `node_modules` are properly detected

## 2.10.1

### Patch Changes

- [[ref]]([ref]) [`6035bb35f`]([ref]) Thanks a contributor! - Properly handle routing when multiple slashes are present in the request by collapsing them to a single `/`

- [[ref]]([ref]) [`4b6deda36`]([ref]) Thanks a contributor! - Export createTransitionScope for the runtime

- Updated dependencies [[`6035bb35f`]([ref])]:
  - @astrojs/internal-helpers@0.1.2

## 2.10.0

### Minor Changes

- [[ref]]([ref]) [`41afb8405`]([ref]) Thanks a contributor! - Persistent DOM and Islands in Experimental View Transitions

  With `viewTransitions: true` enabled in your Astro config's experimental section, pages using the `<ViewTransition />` routing component can now access a new `transition:persist` directive.

  With this directive, you can keep the state of DOM elements and islands on the old page when transitioning to the new page.

  For example, to keep a video playing across page navigation, add `transition:persist` to the element:

  ```astro
  <video controls="" autoplay="" transition:persist>
    <source
      src="https://ia804502.us.archive.org/33/items/GoldenGa1939_3/GoldenGa1939_3_512kb.mp4"
      type="video/mp4"
    />
  </video>
  ```

  This `<video>` element, with its current state, will be moved over to the next page (if the video also exists on that page).

  Likewise, this feature works with any client-side framework component island. In this example, a counter's state is preserved and moved to the new page:

  ```astro
  <Counter count={5} client:load transition:persist />
  ```

  See our [View Transitions Guide](https://docs.astro.build/en/guides/view-transitions/#maintaining-state) to learn more on usage.

### Patch Changes

- [[ref]]([ref]) [`c00b6f0c4`]([ref]) Thanks a contributor! - Fixes an issue that prevents importing `'astro/app'`

- [[ref]]([ref]) [`1f0ee494a`]([ref]) Thanks a contributor! - Prevent integration hooks from re-triggering if the server restarts on config change, but the config fails to load.

- [[ref]]([ref]) [`00cb28f49`]([ref]) Thanks a contributor! - Improve sourcemap generation and performance

- [[ref]]([ref]) [`c264be349`]([ref]) Thanks a contributor! - fix for [ref] by setting state in page navigation (view transitions)

- [[ref]]([ref]) [`e1e958a75`]([ref]) Thanks a contributor! - Fix: ignore `.json` files nested in subdirectories within content collection directories starting with an `_` underscore.

## 2.9.7

### Patch Changes

- [[ref]]([ref]) [`298dbb89f`]([ref]) Thanks a contributor! - Refactor `404` and `500` route handling for consistency and improved prerendering support

- [[ref]]([ref]) [`9e2203847`]([ref]) Thanks a contributor! - Fix incorrect build path logging for 404.astro pages.

- [[ref]]([ref]) [`5c5da8d2f`]([ref]) Thanks a contributor! - Add logging for when JSON.parse fails within hydrate func

- [[ref]]([ref]) [`0b8375fe8`]([ref]) Thanks a contributor! - Fix streaming Astro components

- [[ref]]([ref]) [`89d015db6`]([ref]) Thanks a contributor! - Check for `getStaticPaths` only if the file has the `.astro` extension.

- [[ref]]([ref]) [`ebf7ebbf7`]([ref]) Thanks a contributor! - Refactor and improve Astro config loading flow

## 2.9.6

### Patch Changes

- [[ref]]([ref]) [`861f10eaf`]([ref]) Thanks a contributor! - Properly serialize redirect config for SSR

## 2.9.5

### Patch Changes

- [[ref]]([ref]) [`e50f64675`]([ref]) Thanks a contributor! - Fix head propagation for MDX components

- [[ref]]([ref]) [`2275c7d56`]([ref]) Thanks a contributor! - Allow to return a redirect in dev mode when the original route is not present in the file system.

- [[ref]]([ref]) [`49a4b2820`]([ref]) Thanks a contributor! - Scroll position restoration with ViewTransitions router

## 2.9.4

### Patch Changes

- [[ref]]([ref]) [`31c4031ba`]([ref]) Thanks a contributor! - Fix `astro:assets` not working on Windows in build when using Squoosh

- [[ref]]([ref]) [`5161cf919`]([ref]) Thanks a contributor! - Adds an `astro:beforeload` event for the dark mode use-case

- [[ref]]([ref]) [`59b556232`]([ref]) Thanks a contributor! - Upgrade compiler to bring in Image view transition support

- [[ref]]([ref]) [`267487e63`]([ref]) Thanks a contributor! - Prevent navigation on hash change

- [[ref]]([ref]) [`b063a2d8a`]([ref]) Thanks a contributor! - Fix `astro:assets` endpoint not working in dev and SSR if `experimental.assets` was enabled by an integration (such as Starlight)

- [[ref]]([ref]) [`d5f526b33`]([ref]) Thanks a contributor! - Fix some global state related to `astro:assets` not getting cleaned out properly in SSR with no pre-rendered pages

- [[ref]]([ref]) [`7dbcbc86b`]([ref]) Thanks a contributor! - Fixes head propagation regression

## 2.9.3

### Patch Changes

- [[ref]]([ref]) [`0f677c009`]([ref]) Thanks a contributor! - Refactor Astro rendering to write results directly. This improves the rendering performance for all Astro files.

- [[ref]]([ref]) [`188eeddd4`]([ref]) Thanks a contributor! - Execute scripts when navigating to a new page.

  When navigating to a new page with client-side navigation, scripts are executed (and re-executed) so that any new scripts on the incoming page are run and the DOM can be updated.

  However, `type=module` scripts never re-execute in Astro, and will not do so in client-side routing. To support cases where you want to modify the DOM, a new `astro:load` event listener been added:

  ```js
  document.addEventListener('astro:load', () => {
    updateTheDOMSomehow();
  });
  ```

## 2.9.2

### Patch Changes

- [[ref]]([ref]) [`3567afac4`]([ref]) Thanks a contributor! - Fix rendering TextEncoder encoding error regression

- [[ref]]([ref]) [`1792737da`]([ref]) Thanks a contributor! - Fix SharedImageService's types not properly reflecting that image services hooks can be async

- [[ref]]([ref]) [`da7f1128b`]([ref]) Thanks a contributor! - Fix missing `referrerpolicy` on ScriptHTMLAttributes

- [[ref]]([ref]) [`0c9959704`]([ref]) Thanks a contributor! - Update Vite to 4.4

## 2.9.1

### Patch Changes

- [[ref]]([ref]) [`274e67532`]([ref]) Thanks a contributor! - Fixes case where there is FOUC caused by stylesheets not loaded

- [[ref]]([ref]) [`e52852628`]([ref]) Thanks a contributor! - Fix parsing image assets from a Markdown line along with other markup.

- [[ref]]([ref]) [`c2d6cfd0c`]([ref]) Thanks a contributor! - Prevent animations when prefers-reduced-motion

- [[ref]]([ref]) [`201d32dcf`]([ref]) Thanks a contributor! - Trigger full page refresh on back nav from page without VT enabled

## 2.9.0

### Minor Changes

- [[ref]]([ref]) [`ec745d689`]([ref]) Thanks a contributor! - Redirects configuration

  This change moves the `redirects` configuration out of experimental. If you were previously using experimental redirects, remove the following experimental flag:

  ```js
  experimental: {
    redirects: true,
  }
  ```

  If you have been waiting for stabilization before using redirects, now you can do so. Check out [the docs on redirects](https://docs.astro.build/en/core-concepts/routing/#redirects) to learn how to use this built-in feature.

- [[ref]]([ref]) [`3a6e42e19`]([ref]) Thanks a contributor! - Improved hoisted script bundling

  Astro's static analysis to determine which `<script>` tags to bundle together just got a little smarter!

  Astro create bundles that optimize script usage between pages and place them in the head of the document so that they are downloaded as early as possible. One limitation to Astro's existing approach has been that you could not dynamically use hoisted scripts. Each page received the same, all-inclusive bundle whether or not every script was needed on that page.

  Now, Astro has improved the static analysis to take into account the actual imports used.

  For example, Astro would previously bundle the `<script>`s from both the `<Tab>` and `<Accordion>` component for the following library that re-exports multiple components:

  **@matthewp/my-astro-lib**

  ```js
  export { default as Tabs } from './Tabs.astro';
  export { default as Accordion } from './Accordion.astro';
  ```

  Now, when an Astro page only uses a single component, Astro will send only the necessary script to the page. A page that only imports the `<Accordion>` component will not receive any `<Tab>` component's scripts:

  ```astro
  ---
  import { Accordion } from '@matthewp/my-astro-lib';
  ---
  ```

  You should now see more efficient performance with Astro now supporting this common library re-export pattern.

- [[ref]]([ref]) [`6a12fcecb`]([ref]) Thanks a contributor! - Built-in View Transitions Support (experimental)

  Astro now supports [view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/) through the new `<ViewTransitions />` component and the `transition:animate` (and associated) directives. View transitions are a great fit for content-oriented sites, and we see it as the best path to get the benefits of client-side routing (smoother transitions) without sacrificing the more simple mental model of MPAs.

  Enable support for view transitions in Astro 2.9 by adding the experimental flag to your config:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    experimental: {
      viewTransitions: true,
    },
  });
  ```

  This enables you to use the new APIs added.

  #### <ViewTransitions />

  This is a component which acts as the _router_ for transitions between pages. Add it to the `<head>` section of each individual page where transitions should occur _in the client_ as you navigate away to another page, instead of causing a full page browser refresh. To enable support throughout your entire app, add the component in some common layout or component that targets the `<head>` of every page.

  **CommonHead.astro**

  ```astro
  ---
  import { ViewTransitions } from 'astro:transitions';
  ---

  <meta charset="utf-8" />
  <title>{Astro.props.title}</title>
  <ViewTransitions />
  ```

  With only this change, your app will now route completely in-client. You can then add transitions to individual elements using the `transition:animate` directive.

  #### Animations

  Add `transition:animate` to any element to use Astro's built-in animations.

  ```astro
  <header transition:animate="slide"></header>
  ```

  In the above, Astro's `slide` animation will cause the `<header>` element to slide out to the left, and then slide in from the right when you navigate away from the page.

  You can also customize these animations using any CSS animation properties, for example, by specifying a duration:

  ```astro
  ---
  import { slide } from 'astro:transition';
  ---

  <header transition:animate={slide({ duration: 200 })}></header>
  ```

  #### Continue learning

  Check out the [client-side routing docs](https://docs.astro.build/en/guides/client-side-routing/) to learn more.

### Patch Changes

- [[ref]]([ref]) [`019b797bf`]([ref]) Thanks a contributor! - Fix redirects map object-form value validation

- [[ref]]([ref]) [`d78db48ac`]([ref]) Thanks a contributor! - Fix absolute path handling when passing `root`, `srcDir`, `publicDir`, `outDir`, `cacheDir`, `build.client`, and `build.server` configs in Windows

- [[ref]]([ref]) [`d088351f5`]([ref]) Thanks a contributor! - Update warning when `getStaticPaths` is detected but a route is not prerendered.

## 2.8.5

### Patch Changes

- [[ref]]([ref]) [`72bbfac97`]([ref]) Thanks a contributor! - Fix `status` code for custom `404` and `500` pages in the dev server

- [[ref]]([ref]) [`d401866f9`]([ref]) Thanks a contributor! - Fix loading of `/404.astro` page when dynamic route returns 404

- [[ref]]([ref]) [`4f6b5ae2b`]([ref]) Thanks a contributor! - Fix Markdoc integration not being able to import `emitESMImage` from Astro

- [[ref]]([ref]) [`06c255716`]([ref]) Thanks a contributor! - Fix route matching behavior when `getStaticPaths` result includes hyphenated params

## 2.8.4

### Patch Changes

- [[ref]]([ref]) [`cc8e9de88`]([ref]) Thanks a contributor! - Throw an error when `build.split` is set to `true` but `output` isn't set to `"server"`.

- [[ref]]([ref]) [`1a6f833c4`]([ref]) Thanks a contributor! - Handle inlining non-string boolean environment variables

- [[ref]]([ref]) [`cc0f81c04`]([ref]) Thanks a contributor! - Fix not being able to build on Vercel Edge when `astro:assets` was enabled even when using a non-Node image service

## 2.8.3

### Patch Changes

- [[ref]]([ref]) [`af5827d4f`]([ref]) Thanks a contributor! - Fix `astro:assets` not respecting EXIF rotation

- [[ref]]([ref]) [`213e10991`]([ref]) Thanks a contributor! - Fix for allowing the root path / as a redirect

- [[ref]]([ref]) [`213e10991`]([ref]) Thanks a contributor! - Fix static redirects preferred over dynamic regular routes

- [[ref]]([ref]) [`4b82e55cf`]([ref]) Thanks a contributor! - Add support for using `.svg` files with `astro:assets`'s base services. The SVGs will NOT be processed and will be return as-is, however, proper attributes, alt enforcement etc will all work correctly.

## 2.8.2

### Patch Changes

- [[ref]]([ref]) [`86e19c7cf`]([ref]) Thanks a contributor! - Allow our Response wrapper to be cloneable

## 2.8.1

### Patch Changes

- [[ref]]([ref]) [`904921cbe`]([ref]) Thanks a contributor! - Ignore content .json files prefixed with underscores (regression)

- [[ref]]([ref]) [`3669e2d27`]([ref]) Thanks a contributor! - Add a fallback label if `astro info` command can't determine the package manager used.

- [[ref]]([ref]) [`831dfd151`]([ref]) Thanks a contributor! - Filter out `astro` from integration peer dependencies when running `astro add`

## 2.8.0

### Minor Changes

- [[ref]]([ref]) [`9e5fafa2b`]([ref]) Thanks a contributor! - The `astro/middleware` module exports a new utility called `trySerializeLocals`.

  This utility can be used by adapters to validate their `locals` before sending it
  to the Astro middleware.

  This function will throw a runtime error if the value passed is not serializable, so
  consumers will need to handle that error.

- [[ref]]([ref]) [`9e5fafa2b`]([ref]) Thanks a contributor! - Astro exposes the middleware file path to the integrations in the hook `astro:build:ssr`

  ```ts
  // myIntegration.js
  import type { AstroIntegration } from 'astro';
  function integration(): AstroIntegration {
    return {
      name: 'fancy-astro-integration',
      hooks: {
        'astro:build:ssr': ({ middlewareEntryPoint }) => {
          if (middlewareEntryPoint) {
            // do some operations
          }
        },
      },
    };
  }
  ```

  The `middlewareEntryPoint` is only defined if the user has created an Astro middleware.

- [[ref]]([ref]) [`6e9c29579`]([ref]) Thanks a contributor! - Adds a new command `astro info`, useful for sharing debugging information about your current environment when you need help!

  ```shell
  astro info
  ```

  Output

  ```
  Astro version            v2.6.6
  Package manager          pnpm
  Platform                 darwin
  Architecture             arm64
  Adapter                  @astrojs/vercel/serverless
  Integrations             None
  ```

- [[ref]]([ref]) [`9e5fafa2b`]([ref]) Thanks a contributor! - The `astro/middleware` module exports a new API called `createContext`.

  This a low-level API that adapters can use to create a context that can be consumed by middleware functions.

- [[ref]]([ref]) [`9e5fafa2b`]([ref]) Thanks a contributor! - Introduced a new build option for SSR, called `build.excludeMiddleware`.

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    build: {
      excludeMiddleware: true,
    },
  });
  ```

  When enabled, the code that belongs to be middleware **won't** be imported
  by the final pages/entry points. The user is responsible for importing it and
  calling it manually.

### Patch Changes

- [[ref]]([ref]) [`9e5fafa2b`]([ref]) Thanks a contributor! - Correctly track the middleware during the SSR build.

## 2.7.4

### Patch Changes

- [[ref]]([ref]) [`47b756e3e`]([ref]) Thanks a contributor! - Batch async iterator buffering to reduce numbers of calls to `setTimeout`

- [[ref]]([ref]) [`5ffdec758`]([ref]) Thanks a contributor! - Fix style crawling logic for CSS HMR

## 2.7.3

### Patch Changes

- [[ref]]([ref]) [`9e2426f75`]([ref]) Thanks a contributor! - Default registry logic to fall back to NPM if registry command fails (sorry, Bun users!)

- [[ref]]([ref]) [`cdc28326c`]([ref]) Thanks a contributor! - Fix bug when using `define:vars` with a `style` object

- [[ref]]([ref]) [`19c2d43ea`]([ref]) Thanks a contributor! - Add `Props` generic for `APIRoute` type

- [[ref]]([ref]) [`2172dd4f0`]([ref]) Thanks a contributor! - Fix serialization of `undefined` in framework component props

- [[ref]]([ref]) [`1170877b5`]([ref]) Thanks a contributor! - Update registry logic, improving edge cases (http support, redirects, registries ending with '/')

## 2.7.2

### Patch Changes

- [[ref]]([ref]) [`6dfd7081b`]([ref]) Thanks a contributor! - Fix error stacktrace from Vite SSR runtime

- [[ref]]([ref]) [`83016795e`]([ref]) Thanks a contributor! - Simplify nested hydration flow

- [[ref]]([ref]) [`d3247851f`]([ref]) Thanks a contributor! - Pass `compressHTML` setting to server adapters

- [[ref]]([ref]) [`a3928016c`]([ref]) Thanks a contributor! - Fix CSS error line offset

- [[ref]]([ref]) [`2726098bc`]([ref]) Thanks a contributor! - Replaces the instance of `setTimeout()` in the runtime to use `queueMicrotask()`, to resolve limitations on Cloudflare Workers.

- [[ref]]([ref]) [`f4fea3b02`]([ref]) Thanks a contributor! - Correctly emit pre-rendered pages when `build.split` is set to `true`

## 2.7.1

### Patch Changes

- [[ref]]([ref]) [`601403744`]([ref]) Thanks a contributor! - Fix the URL that belongs to `entryPoints` in the hook `astro:build:ssr`. The paths were created with the wrong output directory.

- [[ref]]([ref]) [`869197aaf`]([ref]) Thanks a contributor! - Fix missing styles for Markdoc files in development

- [[ref]]([ref]) [`2b7539952`]([ref]) Thanks a contributor! - Remove `slash` package

- [[ref]]([ref]) [`478cd9d8f`]([ref]) Thanks a contributor! - Allow astro to be installed underneath a folder with leading slashes

- [[ref]]([ref]) [`57e603038`]([ref]) Thanks a contributor! - Handle esbuild 0.18 changes

- [[ref]]([ref]) [`f359d77b1`]([ref]) Thanks a contributor! - Prevent accidental inclusion of page CSS in dev mode

- Updated dependencies [[`2b7539952`]([ref])]:
  - @astrojs/internal-helpers@0.1.1

## 2.7.0

### Minor Changes

- [[ref]]([ref]) [`76fcdb84d`]([ref]) Thanks a contributor! - Remove legacy handling for MDX content collections. Ensure you are using `@astrojs/mdx` v0.18 or above.

- [[ref]]([ref]) [`8e2923cc6`]([ref]) Thanks a contributor! - `Astro.locals` is now exposed to the adapter API. Node Adapter can now pass in a `locals` object in the SSR handler middleware.

- [[ref]]([ref]) [`459b5bd05`]([ref]) Thanks a contributor! - Shipped a new SSR build configuration mode: `split`.
  When enabled, Astro will "split" the single `entry.mjs` file and instead emit a separate file to render each individual page during the build process.

  These files will be emitted inside `dist/pages`, mirroring the directory structure of your page files in `src/pages/`, for example:

  ```
  ├── pages
  │   ├── blog
  │   │   ├── entry._slug_.astro.mjs
  │   │   └── entry.about.astro.mjs
  │   └── entry.index.astro.mjs
  ```

  To enable, set `build.split: true` in your Astro config:

  ```js
  // src/astro.config.mjs
  export default defineConfig({
    output: 'server',
    adapter: node({
      mode: 'standalone',
    }),
    build: {
      split: true,
    },
  });
  ```

- [[ref]]([ref]) [`459b5bd05`]([ref]) Thanks a contributor! - The Astro hook `astro:build:ssr` now receives a new option in their payload, called `entryPoints`.

  `entryPoints` is defined as a `Map<RouteData, URL>`, where `RouteData` represents the information of a Astro route and `URL` is the path to the physical file emitted at the end of the build.

  ```ts
  export function integration(): AstroIntegration {
    return {
      name: 'my-integration',
      hooks: {
        'astro:build:ssr': ({ entryPoints }) => {
          // do something with `entryPoints`
        },
      },
    };
  }
  ```

### Patch Changes

- [[ref]]([ref]) [`30bb36371`]([ref]) Thanks a contributor! - Fix `astro:build:setup` hook `updateConfig` utility, where the configuration wasn't correctly updated when the hook was fired.

- [[ref]]([ref]) [`3943fa390`]([ref]) Thanks a contributor! - Fix an issue related to the documentation. Destructure the argument of the function to customize the Astro dev server based on the command run.

- [[ref]]([ref]) [`7877a06d8`]([ref]) Thanks a contributor! - Update internal types for more stable builds for Astro maintainers.

- [[ref]]([ref]) [`e314a04bf`]([ref]) Thanks a contributor! - Correctly emit the middleware code during the build phase. The file emitted is now `dist/middleware.mjs`

- [[ref]]([ref]) [`33cdc8622`]([ref]) Thanks a contributor! - Ensure injected `/_image` endpoint for image optimization is not prerendered on hybrid output.

## 2.6.6

### Patch Changes

- [[ref]]([ref]) [`2b34fc492`]([ref]) Thanks a contributor! - Correctly type the option `server.open`

- [[ref]]([ref]) [`89a483520`]([ref]) Thanks a contributor! - Fix telemetry reporting for integrations that return an array

## 2.6.5

### Patch Changes

- [[ref]]([ref]) [`bb644834e`]([ref]) Thanks a contributor! - Simplify telemetry Vite version detection

- [[ref]]([ref]) [`d2020c29c`]([ref]) Thanks a contributor! - Fix edge case where injected routes would cause builds to fail in a PNPM workspace

## 2.6.4

### Patch Changes

- [[ref]]([ref]) [`42baf62e7`]([ref]) Thanks a contributor! - Fixed `RedirectConfig` type definition

- [[ref]]([ref]) [`1c7b63595`]([ref]) Thanks a contributor! - Fix missing stacktraces for Zod errors

## 2.6.3

### Patch Changes

- [[ref]]([ref]) [`491c2db42`]([ref]) Thanks a contributor! - Improve error message for unsupported Zod transforms from the content config.

- [[ref]]([ref]) [`0a8d178c9`]([ref]) Thanks a contributor! - Raise error when multiple content collection entries have the same slug

## 2.6.2

### Patch Changes

- [[ref]]([ref]) [`52f0480d1`]([ref]) Thanks a contributor! - Fixed a bug that threw an Exception when spreading potentially undefined values as HTML attributes

- [[ref]]([ref]) [`e3271f8c1`]([ref]) Thanks a contributor! - Add readable error message for invalid dynamic routes.

- [[ref]]([ref]) [`e6bff651f`]([ref]) Thanks a contributor! - Fix Zod errors getting flagged as configuration errors

- [[ref]]([ref]) [`bbcf69e7b`]([ref]) Thanks a contributor! - Fix for experimental redirects in dev mode

- [[ref]]([ref]) [`1430ffb47`]([ref]) Thanks a contributor! - Fixes issue where Astro doesn't respect custom npm registry settings during project creation

## 2.6.1

### Patch Changes

- [[ref]]([ref]) [`8034edd9e`]([ref]) Thanks a contributor! - Fix [Object AsyncGenerator] appearing in markup for Markdoc documents

## 2.6.0

### Minor Changes

- [[ref]]([ref]) [`57f8d14c0`]([ref]) Thanks a contributor! - Experimental redirects support

  This change adds support for the redirects RFC, currently in stage 3: [ref]

  Now you can specify redirects in your Astro config:

  ```js
  import { defineConfig } from 'astro/config';

  export defineConfig({
    redirects: {
      '/blog/old-post': '/blog/new-post'
    }
  });
  ```

  You can also specify spread routes using the same syntax as in file-based routing:

  ```js
  import { defineConfig } from 'astro/config';

  export defineConfig({
    redirects: {
      '/blog/[...slug]': '/articles/[...slug]'
    }
  });
  ```

  By default Astro will build HTML files that contain the `<meta http-equiv="refresh">` tag. Adapters can also support redirect routes and create configuration for real HTTP-level redirects in production.

- [[ref]]([ref]) [`414eb19d2`]([ref]) Thanks a contributor! - Remove experimental flag for custom client directives

- [[ref]]([ref]) [`b5213654b`]([ref]) Thanks a contributor! - Update base `tsconfig.json` template with `allowJs: true` to provide a better relaxed experience for users unfamiliar with TypeScript. `allowJs` is still set to `false` (its default value) when using the `strictest` preset.

- [[ref]]([ref]) [`e3b8c6296`]([ref]) Thanks a contributor! - The Inline Stylesheets RFC is now stable!

  You can now control how Astro bundles your css with a configuration change:

  ```ts
  export default defineConfig({
      ...
      build: {
          inlineStylesheets: "auto"
      }
      ...
  })
  ```

  The options:
  - `inlineStylesheets: "never"`: This is the behavior you are familiar with. Every stylesheet is external, and added to the page via a `<link>` tag. Default.
  - `inlineStylesheets: "auto"`: Small stylesheets are inlined into `<style>` tags and inserted into `<head>`, while larger ones remain external.
  - `inlineStylesheets: "always"`: Every style required by the page is inlined.

  As always, css files in the `public` folder are not affected.

- [[ref]]([ref]) [`39403c32f`]([ref]) Thanks a contributor! - Unflags support for `output: 'hybrid'` mode, which enables pre-rendering by default. The additional `experimental.hybridOutput` flag can be safely removed from your configuration.

- [[ref]]([ref]) [`101f03209`]([ref]) Thanks a contributor! - Remove experimental flag for the middleware

### Patch Changes

- [[ref]]([ref]) [`a7e2b37ff`]([ref]) Thanks a contributor! - Fix HTML component type causing an error when imported in the editor

- [[ref]]([ref]) [`dd1a6b6c9`]([ref]) Thanks a contributor! - Fix cookies not being set by middleware

- [[ref]]([ref]) [`d72cfa7ca`]([ref]) Thanks a contributor! - Fix nested astro-island hydration race condition

- [[ref]]([ref]) [`144813f73`]([ref]) Thanks a contributor! - Fix injected scripts not injected to injected routes

- [[ref]]([ref]) [`890a2bc98`]([ref]) Thanks a contributor! - remove the white space after the doctype according to the property compressHTML

## 2.5.7

### Patch Changes

- [[ref]]([ref]) [`6e27f2f6d`]([ref]) Thanks a contributor! - Node adapter fallbacks to `:authority` http2 pseudo-header when `host` is nullish.

- [[ref]]([ref]) [`96ae37eb0`]([ref]) Thanks a contributor! - Fix `getViteConfig` and Vitest setup with content collections

- [[ref]]([ref]) [`fea306936`]([ref]) Thanks a contributor! - Render arrays of components in parallel

- [[ref]]([ref]) [`5156c4f90`]([ref]) Thanks a contributor! - fix: build fail upon have 'process.env' in \*.md file.

- [[ref]]([ref]) [`9e7366567`]([ref]) Thanks a contributor! - Fix: ignore `.json` files within content collection directories starting with an `_` underscore.

- [[ref]]([ref]) [`339529fc8`]([ref]) Thanks a contributor! - Bring back improved style and script handling across content collection files. This addresses bugs found in a previous release to `@astrojs/markdoc`.

## 2.5.6

### Patch Changes

- [[ref]]([ref]) [`8b041bf57`]([ref]) Thanks a contributor! - Refactor how pages are emitted during the internal bundling. Now each
  page is emitted as a separate entry point.

- [[ref]]([ref]) [`6c7df28ab`]([ref]) Thanks a contributor! - Fix CSS deduping and missing chunks

- [[ref]]([ref]) [`ee2aca80a`]([ref]) Thanks a contributor! - Prioritize dynamic prerendered routes over dynamic server routes

- [[ref]]([ref]) [`7851f9258`]([ref]) Thanks a contributor! - Detect `mdx` files using their full extension

- [[ref]]([ref]) [`bef3a75db`]([ref]) Thanks a contributor! - Remove the auto-generated `$entry` variable for Markdoc entries. To access frontmatter as a variable, you can pass `entry.data` as a prop where you render your content:

  ```astro
  ---
  import { getEntry } from 'astro:content';

  const entry = await getEntry('docs', 'why-markdoc');
  const { Content } = await entry.render();
  ---

  <Content frontmatter={entry.data} />
  ```

- [[ref]]([ref]) [`52af9ad18`]([ref]) Thanks a contributor! - Add error message if `Astro.glob` is called outside of an Astro file

- [[ref]]([ref]) [`f5063d0a0`]([ref]) Thanks a contributor! - Fix content collection build errors for empty collections or underscore files of type `.json`.

- [[ref]]([ref]) [`cf621340b`]([ref]) Thanks a contributor! - fix miss a head when the templaterender has a promise

- [[ref]]([ref]) [`2bda7fb0b`]([ref]) Thanks a contributor! - fix: add astro-static-slot to the list of inert tags in astro css

- [[ref]]([ref]) [`af3c5a2e2`]([ref]) Thanks a contributor! - Use `AstroError` for `Astro.glob` errors

- [[ref]]([ref]) [`f2f18b440`]([ref]) Thanks a contributor! - The `src` property returned by ESM importing images with `astro:assets` is now an absolute path, unlocking support for importing images outside the project.

- Updated dependencies [[`bf63f615f`]([ref])]:
  - @astrojs/webapi@2.2.0

## 2.5.5

### Patch Changes

- [[ref]]([ref]) [`904131aec`]([ref]) Thanks a contributor! - fix a bug when Fragment is as a slot

- [[ref]]([ref]) [`57e65d247`]([ref]) Thanks a contributor! - Fix: revert Markdoc asset bleed changes. Production build issues were discovered that deserve a different fix.

## 2.5.4

### Patch Changes

- [[ref]]([ref]) [`4ce8bf7c6`]([ref]) Thanks a contributor! - Make vite-plugin-content-virtual-mod run `getEntrySlug` 10 at a time to prevent `EMFILE: too many open files` error

- [[ref]]([ref]) [`626dd41d0`]([ref]) Thanks a contributor! - Move generation of renderers code into their own file

- [[ref]]([ref]) [`92d1f017e`]([ref]) Thanks a contributor! - Remove restriction around serialisable data for `Astro.locals`

- [[ref]]([ref]) [`2ca94269e`]([ref]) Thanks a contributor! - Add types for `import.meta.env.ASSETS_PREFIX` and `import.meta.env.SITE`

- [[ref]]([ref]) [`5b6a0312a`]([ref]) Thanks a contributor! - value of var can be undefined when using `define:vars`

- [[ref]]([ref]) [`79ba74832`]([ref]) Thanks a contributor! - Prevent Vite watching on Astro config load

## 2.5.3

### Patch Changes

- [[ref]]([ref]) [`f558a9e20`]([ref]) Thanks a contributor! - Improve style and script handling across content collection files. This addresses style bleed present in `@astrojs/markdoc` v0.1.0

- [[ref]]([ref]) [`b41963b77`]([ref]) Thanks a contributor! - Render 404 page content when a `Response` with status 404 is returned from a page

## 2.5.2

### Patch Changes

- [[ref]]([ref]) [`ba0636240`]([ref]) Thanks a contributor! - Fixed an issue where scripts that weren't safe to inline were inlined.

- [[ref]]([ref]) [`8f418d13c`]([ref]) Thanks a contributor! - fix no matched path when using `getStaticPaths` without `prerender` export.

## 2.5.1

### Patch Changes

- [[ref]]([ref]) [`72f686a68`]([ref]) Thanks a contributor! - Fix routes created by `injectRoute` for SSR

- [[ref]]([ref]) [`319a0a7a0`]([ref]) Thanks a contributor! - Emit middleware as an entrypoint during build

- [[ref]]([ref]) [`852d59a8d`]([ref]) Thanks a contributor! - Emit pages as dynamic import chunks during the build

- [[ref]]([ref]) [`530fb9ebe`]([ref]) Thanks a contributor! - Add route information when warning of `getStaticPaths()` ignored

- [[ref]]([ref]) [`3257dd289`]([ref]) Thanks a contributor! - Fix unnecessary warning showing on start when a collection folder was empty. The warning was also enhanced to add more information about possible causes.

## 2.5.0

### Minor Changes

- [[ref]]([ref]) [`e186ecc5e`]([ref]) Thanks a contributor! - Render sibling components in parallel

- [[ref]]([ref]) [`c6d7ebefd`]([ref]) Thanks a contributor! - Content collections now support data formats including JSON and YAML. You can also create relationships, or references, between collections to pull information from one collection entry into another. Learn more on our [updated Content Collections docs](https://docs.astro.build/en/guides/content-collections/).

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

- [[ref]]([ref]) [`73ec6f6c1`]([ref]) Thanks a contributor! - Integrations can add new `client:` directives through the `astro:config:setup` hook's `addClientDirective()` API. To enable this API, the user needs to set `experimental.customClientDirectives` to `true` in their config.

  ```js
  import { defineConfig } from 'astro/config';
  import onClickDirective from 'astro-click-directive';

  export default defineConfig({
    integrations: [onClickDirective()],
    experimental: {
      customClientDirectives: true,
    },
  });
  ```

  ```js
  export default function onClickDirective() {
    return {
      hooks: {
        'astro:config:setup': ({ addClientDirective }) => {
          addClientDirective({
            name: 'click',
            entrypoint: 'astro-click-directive/click.js',
          });
        },
      },
    };
  }
  ```

  ```astro
  <Counter client:click />
  ```

  The client directive file (e.g. `astro-click-directive/click.js`) should export a function of type `ClientDirective`:

  ```ts
  import type { ClientDirective } from 'astro';

  const clickDirective: ClientDirective = (load, opts, el) => {
    window.addEventListener(
      'click',
      async () => {
        const hydrate = await load();
        await hydrate();
      },
      { once: true },
    );
  };

  export default clickDirective;
  ```

- [[ref]]([ref]) [`763ff2d1e`]([ref]) Thanks a contributor! - Adds an opt-in way to minify the HTML output.

  Using the `compressHTML` option Astro will remove whitespace from Astro components. This only applies to components written in `.astro` format and happens in the compiler to maximize performance. You can enable with:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    compressHTML: true,
  });
  ```

  Compression occurs both in development mode and in the final build.

- [[ref]]([ref]) [`c1669c001`]([ref]) Thanks a contributor! - Added `Polymorphic` type helper to `astro/types` to easily create polymorphic components:

  ```astro
  ---
  import { HTMLTag, Polymorphic } from 'astro/types';

  type Props<Tag extends HTMLTag> = Polymorphic<{ as: Tag }>;

  const { as: Tag, ...props } = Astro.props;
  ---

  <Tag {...props} />
  ```

- [[ref]]([ref]) [`3d525efc9`]([ref]) Thanks a contributor! - Prevent removal of nested slots within islands

  This change introduces a new flag that renderers can add called `supportsAstroStaticSlot`. What this does is let Astro know that the render is sending `<astro-static-slot>` as placeholder values for static (non-hydrated) slots which Astro will then remove.

  This change is completely backwards compatible, but fixes bugs caused by combining ssr-only and client-side framework components like so:

  ```astro
  <Component>
    <div>
      <Component client:load>
        <span>Nested</span>
      </Component>
    </div>
  </Component>
  ```

### Patch Changes

- [[ref]]([ref]) [`4516d7b22`]([ref]) Thanks a contributor! - Fix image services not being usable on Edge runtimes

- [[ref]]([ref]) [`914c439bc`]([ref]) Thanks a contributor! - Escape closing script tag with `define:vars`

- [[ref]]([ref]) [`e9fc2c221`]([ref]) Thanks a contributor! - Added warning message when using unsupported file extensions in pages/

- [[ref]]([ref]) [`075eee08f`]([ref]) Thanks a contributor! - Fix middleware for API endpoints that use `Response`, and log a warning for endpoints that don't use `Response`.

- [[ref]]([ref]) [`fc52681ba`]([ref]) Thanks a contributor! - Fix formatting in the `NoMatchingRenderer` error message.

- [[ref]]([ref]) [`fb84622af`]([ref]) Thanks a contributor! - Generate heading `id`s and populate the `headings` property for all Markdoc files

- [[ref]]([ref]) [`cada10a46`]([ref]) Thanks a contributor! - Throw an error when unknown experimental keys are present

- [[ref]]([ref]) [`cd410c5eb`]([ref]) Thanks a contributor! - Fix double prepended forward slash in SSR

- [[ref]]([ref]) [`410428672`]([ref]) Thanks a contributor! - Fix imports using ?raw and ?url not working when `experimental.assets` is enabled

- Updated dependencies [[`826e02890`]([ref])]:
  - @astrojs/markdown-remark@2.2.1

## 2.4.5

### Patch Changes

- [[ref]]([ref]) [`c87d42e76`]([ref]) Thanks a contributor! - Remove 'paths' requirement for tsconfig path aliasing

- [[ref]]([ref]) [`4f1073a6a`]([ref]) Thanks a contributor! - Fix astro:assets interfering with SSR query params ending with image extensions

## 2.4.4

### Patch Changes

- [[ref]]([ref]) [`48395c815`]([ref]) Thanks a contributor! - Fix `/_image` endpoint not being prefixed with the `base` path in build SSR

- [[ref]]([ref]) [`630f8c8ef`]([ref]) Thanks a contributor! - Add fast lookups for content collection entries when using `getEntryBySlug()`. This generates a lookup map to ensure O(1) retrieval.

## 2.4.3

### Patch Changes

- [[ref]]([ref]) [`c00997033`]([ref]) Thanks a contributor! - Fix `astro:assets` SSR error

- [[ref]]([ref]) [`157357e1f`]([ref]) Thanks a contributor! - fix middleware typing export for "moduleResolution: node"

## 2.4.2

### Patch Changes

- [[ref]]([ref]) [`1d4db68e6`]([ref]) Thanks a contributor! - Fix types from `astro/client` not working properly due to `client-base.d.ts` being a non-ambient declaration file

- [[ref]]([ref]) [`e9f0dd9b4`]([ref]) Thanks a contributor! - Call `next()` without return anything should work, with a warning

## 2.4.1

### Patch Changes

- [[ref]]([ref]) [`71332cf96`]([ref]) Thanks a contributor! - Move sharpImageService and squooshImageService functions to `astro/config` so they can be imported

## 2.4.0

### Minor Changes

- [[ref]]([ref]) [`818252acd`]([ref]) Thanks a contributor! - Generated optimized images are now cached inside the `node_modules/.astro/assets` folder. The cached images will be used to avoid doing extra work and speed up subsequent builds.

- [[ref]]([ref]) [`80e3d4d3d`]([ref]) Thanks a contributor! - Implement Inline Stylesheets RFC as experimental

- [[ref]]([ref]) [`3326492b9`]([ref]) Thanks a contributor! - Implements a new class-based scoping strategy

  This implements the [Scoping RFC]([ref]), providing a way to opt in to increased style specificity for Astro component styles.

  This prevents bugs where global styles override Astro component styles due to CSS ordering and the use of element selectors.

  To enable class-based scoping, you can set it in your config:

  ```js
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    scopedStyleStrategy: 'class',
  });
  ```

  Note that the 0-specificity `:where` pseudo-selector is still the default strategy. The intent is to change `'class'` to be the default in 3.0.

- [[ref]]([ref]) [`cac4a321e`]([ref]) Thanks a contributor! - Support `<Code inline />` to output inline code HTML (no `pre` tag)

- [[ref]]([ref]) [`831b67cdb`]([ref]) Thanks a contributor! - Implements a new experimental middleware in Astro.

  The middleware is available under the following experimental flag:

  ```js
  export default defineConfig({
    experimental: {
      middleware: true,
    },
  });
  ```

  Or via CLI, using the new argument `--experimental-middleware`.

  Create a file called `middleware.{js,ts}` inside the `src` folder, and
  export a `onRequest` function.

  From `astro/middleware`, use the `defineMiddleware` utility to take advantage of type-safety, and use
  the `sequence` utility to chain multiple middleware functions.

  Example:

  ```ts
  import { defineMiddleware, sequence } from 'astro/middleware';

  const redirects = defineMiddleware((context, next) => {
    if (context.request.url.endsWith('/old-url')) {
      return context.redirect('/new-url');
    }
    return next();
  });

  const minify = defineMiddleware(async (context, next) => {
    const response = await next();
    const minifiedHtml = await minifyHtml(response.text());
    return new Response(minifiedHtml, {
      status: 200,
      headers: response.headers,
    });
  });

  export const onRequest = sequence(redirects, minify);
  ```

- [[ref]]([ref]) [`49514e4ce`]([ref]) Thanks a contributor! - Upgrade shiki to v0.14.1. This updates the shiki theme colors and adds the theme name to the `pre` tag, e.g. `<pre class="astro-code github-dark">`.

### Patch Changes

- [[ref]]([ref]) [`0883fd487`]([ref]) Thanks a contributor! - Ensure multiple cookies set in dev result in multiple set-cookie headers

- Updated dependencies [[`49514e4ce`]([ref])]:
  - @astrojs/markdown-remark@2.2.0

## 2.3.4

### Patch Changes

- [[ref]]([ref]) [`a8a319aef`]([ref]) Thanks a contributor! - Fix `astro-entry` error on build with multiple JSX frameworks

- [[ref]]([ref]) [`a695e44ae`]([ref]) Thanks a contributor! - Fix getImage type

- [[ref]]([ref]) [`367e61776`]([ref]) Thanks a contributor! - Changed where various parts of the build pipeline look to decide if a page should be prerendered. They now exclusively consider PageBuildData, allowing integrations to participate in the decision.

- [[ref]]([ref]) [`77270cc2c`]([ref]) Thanks a contributor! - Avoid removing leading slash for `build.assetsPrefix` value in the build output

- [[ref]]([ref]) [`895fa07d8`]([ref]) Thanks a contributor! - Inline `process.env` boolean values (`0`, `1`, `true`, `false`) during the build. This helps with DCE and allows for better `export const prerender` detection.

- [[ref]]([ref]) [`72c6bf01f`]([ref]) Thanks a contributor! - Fix content render imports flow

- [[ref]]([ref]) [`e5bd084c0`]([ref]) Thanks a contributor! - Update allowed Sharp versions to support 0.32.0

## 2.3.3

### Patch Changes

- [[ref]]([ref]) [`a98df9374`]([ref]) Thanks a contributor! - Support custom 404s added via `injectRoute` or as `src/pages/404.html`

- [[ref]]([ref]) [`50975f2ea`]([ref]) Thanks a contributor! - Placeholders for slots are cleaned in HTML String that is rendered

- [[ref]]([ref]) [`ebae1eaf8`]([ref]) Thanks a contributor! - Update `experimental.assets`'s `image.service` configuration to allow for a config option in addition to an entrypoint

- [[ref]]([ref]) [`dc062f669`]([ref]) Thanks a contributor! - Update `astro check` to use version 1.0.0 of the Astro language server

- Updated dependencies [[`ac57b5549`]([ref])]:
  - @astrojs/telemetry@2.1.1
  - @astrojs/webapi@2.1.1

## 2.3.2

### Patch Changes

- [[ref]]([ref]) [`b89042553`]([ref]) Thanks a contributor! - Fix tsconfig alias baseUrl handling for "." and ".." imports

## 2.3.1

### Patch Changes

- [[ref]]([ref]) [`4c7ba4da0`]([ref]) Thanks a contributor! - Fix Astro.params does not contain path parameter from URL with non-English characters.

- [[ref]]([ref]) [`b6154d2d5`]([ref]) Thanks a contributor! - Fix hoisted scripts path for linked package Astro components

- [[ref]]([ref]) [`1f2699461`]([ref]) Thanks a contributor! - Fixes bug with assetsPrefix not being prepended to component-url and renderer-url in astro islands when using SSR mode.

- [[ref]]([ref]) [`edabf01b4`]([ref]) Thanks a contributor! - Upgrade to Vite 4.3

- [[ref]]([ref]) [`0afff3274`]([ref]) Thanks a contributor! - Disable Vite optimizer for sync and config loading. Improve first page load time for warm server startup.

## 2.3.0

### Minor Changes

- [[ref]]([ref]) [`8539eb164`]([ref]) Thanks a contributor! - Support tsconfig aliases in CSS `@import`

### Patch Changes

- [[ref]]([ref]) [`a9c22994e`]([ref]) Thanks a contributor! - Correctly generate directories for assets when users customise the output via rollup options.

- [[ref]]([ref]) [`948a6d7be`]([ref]) Thanks a contributor! - Fix unnecessary warning when using images inside the `src/content` folder with `experimental.assets`

- Updated dependencies [[`2511d58d5`]([ref])]:
  - @astrojs/markdown-remark@2.1.4

## 2.2.3

### Patch Changes

- [[ref]]([ref]) [`6c09ac03b`]([ref]) Thanks a contributor! - Properly include the needed WASM files for the Squoosh service for Netlify and Vercel in SSR

- [[ref]]([ref]) [`f882bc163`]([ref]) Thanks a contributor! - Fix sourcemap warnings when using Content Collections and MDX with the `vite.build.sourcemap` option

- [[ref]]([ref]) [`76dd53e3f`]([ref]) Thanks a contributor! - Fix fallback content showing unexpectedly in some cases

- [[ref]]([ref]) [`7653cf9e9`]([ref]) Thanks a contributor! - Fix CSS chunking and deduping between multiple Astro files and framework components

## 2.2.2

### Patch Changes

- [[ref]]([ref]) [`60c16db6f`]([ref]) Thanks a contributor! - Fix check CLI fs load fallback behaviour

- [[ref]]([ref]) [`c12ca5ece`]([ref]) Thanks a contributor! - Force error overlay direction to be LTR

## 2.2.1

### Patch Changes

- [[ref]]([ref]) [`72fed684a`]([ref]) Thanks a contributor! - Exporting the ImageFunction in astro:content and grouping it under a SchemaContext

- [[ref]]([ref]) [`45bff6fcc`]([ref]) Thanks a contributor! - Allow `import.meta.env` values of `0`, `1`, `true`, and `false` to be used for `export const prerender` statements

- [[ref]]([ref]) [`52d7a4a01`]([ref]) Thanks a contributor! - Updated types to match newer Vite versions

- [[ref]]([ref]) [`9e88e0f23`]([ref]) Thanks a contributor! - Fix: remove old `slug()` type from `defineCollection()` helper

- [[ref]]([ref]) [`fa84f1a7d`]([ref]) Thanks a contributor! - Support streaming inside of slots

- [[ref]]([ref]) [`a98f6f418`]([ref]) Thanks a contributor! - Prevent body head content injection in MDX when using layout

- [[ref]]([ref]) [`7f74326b7`]([ref]) Thanks a contributor! - Fix `astro:server:setup` middlewares not applying. This resolves an issue with the Partytown integration in dev.

## 2.2.0

### Minor Changes

- [[ref]]([ref]) [`a1108e037`]([ref]) Thanks a contributor! - Move `image()` to come from `schema` instead to fix it not working with refine and inside complex types

  **Migration**:

  Remove the `image` import from `astro:content`, and instead use a function to generate your schema, like such:

  ```ts
  import { defineCollection, z } from 'astro:content';

  defineCollection({
    schema: ({ image }) =>
      z.object({
        image: image().refine((img) => img.width >= 200, {
          message: 'image too small',
        }),
      }),
  });
  ```

- [[ref]]([ref]) [`ff0430786`]([ref]) Thanks a contributor! - Add `build.assetsPrefix` option for CDN support. If set, all Astro-generated asset links will be prefixed with it. For example, setting it to `https://cdn.example.com` would generate `https://cdn.example.com/_astro/penguin.123456.png` links.

  Also adds `import.meta.env.ASSETS_PREFIX` environment variable that can be used to manually create asset links not handled by Astro.

### Patch Changes

- [[ref]]([ref]) [`489dd8d69`]([ref]) Thanks a contributor! - Fix `getViteConfig` return type

- [[ref]]([ref]) [`a1a4f45b5`]([ref]) Thanks a contributor! - Fix remote images in Markdown throwing errors when using `experimental.assets`

- [[ref]]([ref]) [`8b88e4cf1`]([ref]) Thanks a contributor! - Improved error message when an error was encountered while generating types

- [[ref]]([ref]) [`d54cbe413`]([ref]) Thanks a contributor! - Better errors for when response is already sent

  This adds clearer error messaging when a Response has already been sent to the browser and the developer attempts to use:
  - Astro.cookies.set
  - Astro.redirect

- [[ref]]([ref]) [`4c347ab51`]([ref]) Thanks a contributor! - Fix content-type header being wrong in dev on images from `astro:assets`

- [[ref]]([ref]) [`2f2e572e9`]([ref]) Thanks a contributor! - Added more types and utilities exports related to `astro:assets` to help building custom image components and image services

- [[ref]]([ref]) [`7116c021a`]([ref]) Thanks a contributor! - Upgrade to Vite 4.2

- Updated dependencies [[`a1a4f45b5`]([ref])]:
  - @astrojs/markdown-remark@2.1.3

## 2.1.9

### Patch Changes

- [[ref]]([ref]) [`c0b7864a4`]([ref]) Thanks a contributor! - Fix: avoid calling `astro:server:setup` integration hook in production

- [[ref]]([ref]) [`5e33c51a9`]([ref]) Thanks a contributor! - Fix next and previous links for index routes when using pagination

- [[ref]]([ref]) [`c2d4ae1cb`]([ref]) Thanks a contributor! - Dynamically import check command to improve startup speed and prevent Astro from crashing due to language-server stuff

- [[ref]]([ref]) [`08e92f4f8`]([ref]) Thanks a contributor! - Fix incorrect path to file in error overlay on Win

- [[ref]]([ref]) [`f0b732d32`]([ref]) Thanks a contributor! - Improve error handling when using `astro:assets`

- [[ref]]([ref]) [`a0bdf4ce2`]([ref]) Thanks a contributor! - Fix multiple Image / getImage calls with the same image causing multiple duplicate images to be generated

- [[ref]]([ref]) [`c04ea0d43`]([ref]) Thanks a contributor! - Fix InferGetStaticParamsType and InferGetStaticPropsType not working when getStaticPaths wasn't async

- [[ref]]([ref]) [`46ecf4662`]([ref]) Thanks a contributor! - Remove unnecessary `.wasm` files inside build output when possible

## 2.1.8

### Patch Changes

- [[ref]]([ref]) [`1f783e320`]([ref]) Thanks a contributor! - Prevent frontmatter errors from crashing the dev server

- [[ref]]([ref]) [`2e92e9aa9`]([ref]) Thanks a contributor! - Add an additional check for `null` on the `req.body` check in `NodeApp.render`.

- [[ref]]([ref]) [`adecda7d6`]([ref]) Thanks a contributor! - add new flag with open for dev and preview

- [[ref]]([ref]) [`386336441`]([ref]) Thanks a contributor! - Invalidates cache when changing serviceEntryPoint

- [[ref]]([ref]) [`7c439868a`]([ref]) Thanks a contributor! - Simplify Markdoc configuration with a new `markdoc.config.mjs` file. This lets you import Astro components directly to render as Markdoc tags and nodes, without the need for the previous `components` property. This new configuration also unlocks passing variables to your Markdoc from the `Content` component ([see the new docs](https://docs.astro.build/en/guides/integrations-guide/markdoc/#pass-markdoc-variables)).

  ## Migration

  Move any existing Markdoc config from your `astro.config` to a new `markdoc.config.mjs` file at the root of your project. This should be applied as a default export, with the optional `defineMarkdocConfig()` helper for autocomplete in your editor.

  This example configures an `aside` Markdoc tag. Note that components should be imported and applied to the `render` attribute _directly,_ instead of passing the name as a string:

  ```js
  // markdoc.config.mjs
  import { defineMarkdocConfig } from '@astrojs/markdoc/config';
  import Aside from './src/components/Aside.astro';

  export default defineMarkdocConfig({
    tags: {
      aside: {
        render: Aside,
      },
    },
  });
  ```

  You should also remove the `components` prop from your `Content` components. Since components are imported into your config directly, this is no longer needed.

  ```diff
  ---
  - import Aside from '../components/Aside.astro';
  import { getEntryBySlug } from 'astro:content';

  const entry = await getEntryBySlug('docs', 'why-markdoc');
  const { Content } = await entry.render();
  ---

  <Content
  - components={{ Aside }}
  />
  ```

- [[ref]]([ref]) [`25cd3e574`]([ref]) Thanks a contributor! - Fixes an attribute naming mismatch in the definition for <link> elements in astro.JSX

- [[ref]]([ref]) [`4bf87c64f`]([ref]) Thanks a contributor! - Throw better error when a dynamic endpoint without additional extensions is prerendered with `undefined` params.

- [[ref]]([ref]) [`fc0ed9c53`]([ref]) Thanks a contributor! - Fix images not having the proper path when using `base`

## 2.1.7

### Patch Changes

- [[ref]]([ref]) [`b7194103e`]([ref]) Thanks a contributor! - Updated to fix the Node SSR fails on POST with Express JSON middleware

- [[ref]]([ref]) [`cfcf2e2ff`]([ref]) Thanks a contributor! - Support automatic image optimization for Markdoc images when using `experimental.assets`. You can [follow our Assets guide](https://docs.astro.build/en/guides/assets/#enabling-assets-in-your-project) to enable this feature in your project. Then, start using relative or aliased image sources in your Markdoc files for automatic optimization:

  ```md
  <!--Relative paths-->

  ![The Milky Way Galaxy](../assets/galaxy.jpg)

  <!--Or configured aliases-->

  ![Houston smiling and looking cute](~/assets/houston-smiling.jpg)
  ```

- [[ref]]([ref]) [`45da39a86`]([ref]) Thanks a contributor! - Fix --mode flag for builds

- [[ref]]([ref]) [`7daef9a29`]([ref]) Thanks a contributor! - Avoid implicit head injection when a head is in the tree

## 2.1.6

### Patch Changes

- [[ref]]([ref]) [`9caf2a9cc`]([ref]) Thanks a contributor! - Fix failed `astro sync` call when running `astro check`. This change also reverts alias support in CSS styles.

- [[ref]]([ref]) [`d338b6f74`]([ref]) Thanks a contributor! - Update frontmatter assets to be relative to the current file instead of `src/assets`

## 2.1.5

### Patch Changes

- [[ref]]([ref]) [`7f7a8504b`]([ref]) Thanks a contributor! - Fix using optimized images in Markdown not working

- [[ref]]([ref]) [`38e6ec21e`]([ref]) Thanks a contributor! - Fix tsconfig alias regression

- [[ref]]([ref]) [`f42f47dc6`]([ref]) Thanks a contributor! - Allow access to content collection entry information (including parsed frontmatter and the entry slug) from your Markdoc using the `$entry` variable:

  ```mdx
  ---
  title: Hello Markdoc!
  ---

  # {% $entry.data.title %}
  ```

- Updated dependencies [[`7f7a8504b`]([ref])]:
  - @astrojs/markdown-remark@2.1.2

## 2.1.4

### Patch Changes

- [[ref]]([ref]) [`04dddd783`]([ref]) Thanks a contributor! - Fix images having the wrong width and height when using the new astro:assets features if both dimensions were provided

- [[ref]]([ref]) [`ea9b3dd72`]([ref]) Thanks a contributor! - Support tsconfig aliases in styles

- [[ref]]([ref]) [`bf024cb34`]([ref]) Thanks a contributor! - don't finish the action of the copy before removing all files.

- [[ref]]([ref]) [`22955b895`]([ref]) Thanks a contributor! - Fix Invalid Input error when trying to use a custom Image Service

- [[ref]]([ref]) [`f413446a8`]([ref]) Thanks a contributor! - Fix image() type to be compatible with ImageMetadata

- [[ref]]([ref]) [`90e5f87d0`]([ref]) Thanks a contributor! - Vendor `image-size` to fix CJS-related issues

- [[ref]]([ref]) [`388190102`]([ref]) Thanks a contributor! - Simplify internal resolver in dev

- [[ref]]([ref]) [`035c0c4df`]([ref]) Thanks a contributor! - Fix Image component and `getImage` not handling images from public correctly

- [[ref]]([ref]) [`f112c12b1`]([ref]) Thanks a contributor! - Fix plugin apply args when filtering

- [[ref]]([ref]) [`689884251`]([ref]) Thanks a contributor! - fix: Add missing --watch flag for astro check when running astro check --help

- [[ref]]([ref]) [`fa132e35c`]([ref]) Thanks a contributor! - Properly handle empty markdown files in content collections

- [[ref]]([ref]) [`f5fddafc2`]([ref]) Thanks a contributor! - Add a `validateOptions` hook to the Image Service API in order to set default options and validate the passed options

- [[ref]]([ref]) [`283734525`]([ref]) Thanks a contributor! - Update tsconfig.json templates to ignore TypeScript 5.0 deprecations for the moment

- [[ref]]([ref]) [`66858f1f2`]([ref]) Thanks a contributor! - Fix overflow title in error message

- [[ref]]([ref]) [`6c465e958`]([ref]) Thanks a contributor! - Fix prerendered 404 page handling in SSR

- Updated dependencies [[`90e5f87d0`]([ref]), [`f5fddafc2`]([ref])]:
  - @astrojs/markdown-remark@2.1.1

## 2.1.3

### Patch Changes

- [[ref]]([ref]) [`acf78c5e2`]([ref]) Thanks a contributor! - Fix various inaccuracies with types related to the new Assets features:
  - getConfiguredImageService wasn't present on the astro:assets types.
  - ImageMetadata wasn't exported
  - Fixed wrong module declaration for `avif`, `heic` and `heif` files.
  - Add missing module declaration for SVGs imports

- [[ref]]([ref]) [`04e624d06`]([ref]) Thanks a contributor! - Treeshake exported client components that are not imported

- [[ref]]([ref]) [`cc90d7219`]([ref]) Thanks a contributor! - Added a warning when trying to use `experimental.assets` with a not compatible adapter

- [[ref]]([ref]) [`a9a6ae298`]([ref]) Thanks a contributor! - Fix images defined in content collections schemas not working

- [[ref]]([ref]) [`6a7cf0712`]([ref]) Thanks a contributor! - Prevent astro:content from depending on Node builtins

- [[ref]]([ref]) [`bfd67ea74`]([ref]) Thanks a contributor! - Remove use of createRequire breaking non-Node hosts.

- [[ref]]([ref]) [`f6eddffa0`]([ref]) Thanks a contributor! - Add caching to `getCollection()` queries for faster SSG production builds

- [[ref]]([ref]) [`c63874090`]([ref]) Thanks a contributor! - Improve content collection error formatting:
  - Bold the collection and entry that failed
  - Consistently list the frontmatter key at the start of every error
  - Rich errors for union types

- [[ref]]([ref]) [`d637d1ea5`]([ref]) Thanks a contributor! - Fix `@astrojs/prism` edgecase with strict package managers

- [[ref]]([ref]) [`637f9bc72`]([ref]) Thanks a contributor! - Fix `env.d.ts` changing types wrongly on every restart when `experimental.assets` is enabled

- [[ref]]([ref]) [`77a046e88`]([ref]) Thanks a contributor! - Add default `.npmrc` file when adding the Lit integration through `astro add lit` and using `pnpm`.

## 2.1.2

### Patch Changes

- [[ref]]([ref]) [`ec0455352`]([ref]) Thanks a contributor! - In dev, load assets relative to the root

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`05fc7ae54`]([ref]) Thanks a contributor! - Add support for ESM importing SVGs when using `astro:assets`

- [[ref]]([ref]) [`cf0198316`]([ref]) Thanks a contributor! - Document `image.service` configuration option

- [[ref]]([ref]) [`964d55246`]([ref]) Thanks a contributor! - Prevent HTML-escape of raw strings in `<script>` and `<style>` tags of Astro JSX

- [[ref]]([ref]) [`65c07ce1b`]([ref]) Thanks a contributor! - Fixes ESM imported assets to be root relative

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`b087b83fe`]([ref]) Thanks a contributor! - Add getStaticPaths type helpers to infer params and props

- [[ref]]([ref]) [`694918a56`]([ref]) Thanks a contributor! - Add a new experimental flag (`experimental.assets`) to enable our new core Assets story.

  This unlocks a few features:
  - A new built-in image component and JavaScript API to transform and optimize images.
  - Relative images with automatic optimization in Markdown.
  - Support for validating assets using content collections.
  - and more!

  See [Assets (Experimental)](https://docs.astro.build/en/guides/assets/) on our docs site for more information on how to use this feature!

- [[ref]]([ref]) [`a20610609`]([ref]) Thanks a contributor! - Expose the manifest to plugins via the astro:ssr-manifest virtual module

- [[ref]]([ref]) [`a4a74ab70`]([ref]) Thanks a contributor! - Add `--help` to various commands: `check`, `sync`, `dev`, `preview`, and `build`

- [[ref]]([ref]) [`75921b3cd`]([ref]) Thanks a contributor! - Added a new `--watch` flag to the command `astro check`

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- [[ref]]([ref]) [`fec583909`]([ref]) Thanks a contributor! - Introduce the (experimental) `@astrojs/markdoc` integration. This unlocks Markdoc inside your Content Collections, bringing support for Astro and UI components in your content. This also improves Astro core internals to make Content Collections extensible to more file types in the future.

  You can install this integration using the `astro add` command:

  ```
  astro add markdoc
  ```

  [Read the `@astrojs/markdoc` documentation](https://docs.astro.build/en/guides/integrations-guide/markdoc/) for usage instructions, and browse the [new `with-markdoc` starter](https://astro.new/with-markdoc) to try for yourself.

- Updated dependencies [[`694918a56`]([ref]), [`afbbc4d5b`]([ref])]:
  - @astrojs/markdown-remark@2.1.0
  - @astrojs/telemetry@2.1.0
  - @astrojs/webapi@2.1.0

## 2.0.18

### Patch Changes

- [[ref]]([ref]) [`cd8469947`]([ref]) Thanks a contributor! - Remove redundant comments when `astro add` update `astro.config.mjs`

- [[ref]]([ref]) [`e0844852d`]([ref]) Thanks a contributor! - Prevent `?inline` and `?raw` css query suffixes from injecting style tags in development

- Updated dependencies [[`0abd1d3e4`]([ref])]:
  - @astrojs/webapi@2.0.3

## 2.0.17

### Patch Changes

- [[ref]]([ref]) [`45501c531`]([ref]) Thanks a contributor! - Teardown compiler after Vite build to free up memory when rendering pages

- [[ref]]([ref]) [`ee8b2a067`]([ref]) Thanks a contributor! - Run astro sync in build mode

- [[ref]]([ref]) [`02a7266e3`]([ref]) Thanks a contributor! - Fix regression that caused some stateful Vite plugins to assume they were running in `dev` mode during the `build` and vice versa.

- [[ref]]([ref]) [`95164bfdd`]([ref]) Thanks a contributor! - Add warning when using headers and encoding in endpoints in SSR

## 2.0.16

### Patch Changes

- [[ref]]([ref]) [`d94aae776`]([ref]) Thanks a contributor! - Fixes cases where head is injected in body when using Astro.slots.render()

- Updated dependencies [[`5aa6580f7`]([ref])]:
  - @astrojs/webapi@2.0.2
  - @astrojs/telemetry@2.0.1

## 2.0.15

### Patch Changes

- [[ref]]([ref]) [`5e26bc891`]([ref]) Thanks a contributor! - Updated Undici to 5.20.0. This fixes a security issue and handling of cookies in certain cases in dev

- [[ref]]([ref]) [`a156ecbb7`]([ref]) Thanks a contributor! - Warn about setting the `allowJs` compiler option only when the `content` directory exists.

- [[ref]]([ref]) [`ccd72e6bb`]([ref]) Thanks a contributor! - fix [ref]

- [[ref]]([ref]) [`504c7bacb`]([ref]) Thanks a contributor! - Fix internal `getSetCookie` usage for `undici@5.20.x`

- [[ref]]([ref]) [`63dda6ded`]([ref]) Thanks a contributor! - Correctly emit mode when passing `node` to the command `astro add`

- [[ref]]([ref]) [`f91a7f376`]([ref]) Thanks a contributor! - Ensure prefixed underscore ignores only child paths of the content directory.

## 2.0.14

### Patch Changes

- [[ref]]([ref]) [`d9474d467`]([ref]) Thanks a contributor! - Bump Vite to 4.1

- [[ref]]([ref]) [`933c651fb`]([ref]) Thanks a contributor! - Do not transform `--camelCase` custom properties to `--camel-case` when they're in a `style` attribute.

  This bug fix is backwards-compatible because we will emit both `--camelCase` and `--camel-case` temporarily. This behavior will be removed in a future version of Astro.

- Updated dependencies [[`bb1801013`]([ref])]:
  - @astrojs/webapi@2.0.1

## 2.0.13

### Patch Changes

- [[ref]]([ref]) [`ef5cea4dc`]([ref]) Thanks a contributor! - Deno SSR with prerender=true complains about invalid URL scheme

- [[ref]]([ref]) [`2fec47848`]([ref]) Thanks a contributor! - Fix: prevent dev server hanging for `getCollection()` calls within a layout when using the `layout` prop

## 2.0.12

### Patch Changes

- [[ref]]([ref]) [`deacd5443`]([ref]) Thanks a contributor! - Fix: run integration setup hooks during `astro sync`

- [[ref]]([ref]) [`1c678f7eb`]([ref]) Thanks a contributor! - Fix hydrate loading path to prevent multiple instance loaded for circular imports

- [[ref]]([ref]) [`c397be324`]([ref]) Thanks a contributor! - Add support for `.js/.mjs` file extensions for Content Collections configuration file.

## 2.0.11

### Patch Changes

- [[ref]]([ref]) [`79783fc01`]([ref]) Thanks a contributor! - Fix head injection in body with slots.render() and head buffering

- [[ref]]([ref]) [`baa2dbb3b`]([ref]) Thanks a contributor! - Fix: internal content collection error on spaces in file name

- [[ref]]([ref]) [`8b7cb64da`]([ref]) Thanks a contributor! - Preserve `--root` CLI flag when restarting dev server

## 2.0.10

### Patch Changes

- [[ref]]([ref]) [`436bd0934`]([ref]) Thanks a contributor! - Fixes the first-page value of `url.prev` when paginating a spread route at the root

- [[ref]]([ref]) [`a9bdd9cc4`]([ref]) Thanks a contributor! - Fixes usage of Code component in Vercel

- [[ref]]([ref]) [`938ad514c`]([ref]) Thanks a contributor! - Ensure base configuration appended to content collection styles

- [[ref]]([ref]) [`c75d319ee`]([ref]) Thanks a contributor! - Fix `border` and `frame` attribute types on `TableHTMLAttributes` interface

- [[ref]]([ref]) [`6fa6025b3`]([ref]) Thanks a contributor! - Allow binary data to be returned from api routes in SSG

- [[ref]]([ref]) [`3390cb844`]([ref]) Thanks a contributor! - Fix head injection misplacement with Astro.slots.render()

## 2.0.9

### Patch Changes

- [[ref]]([ref]) [`8bbdcf17d`]([ref]) Thanks a contributor! - Take dynamic import into account in CSS ordering

- [[ref]]([ref]) [`ec2f2a31d`]([ref]) Thanks a contributor! - Show content config errors in overlay, instead of stopping the dev server.

## 2.0.8

### Patch Changes

- [[ref]]([ref]) [`c0e4b1df9`]([ref]) Thanks a contributor! - Fix mixed usage of aliases and relative for client hydration

## 2.0.7

### Patch Changes

- [[ref]]([ref]) [`f6fc662c3`]([ref]) Thanks a contributor! - Prevent ?inline and ?raw CSS from being bundled as CSS

- [[ref]]([ref]) [`592386b75`]([ref]) Thanks a contributor! - Moved pagination error to AstroErrorData

- [[ref]]([ref]) [`1b591a143`]([ref]) Thanks a contributor! - Respect `vite.build.emptyOutDir` setting during `astro build`

- [[ref]]([ref]) [`bf8d7366a`]([ref]) Thanks a contributor! - Ensure vite config (aliases, custom modules, etc) is respected when loading the content collection config

- [[ref]]([ref]) [`ec38a8921`]([ref]) Thanks a contributor! - Implement client:only functionality in Lit and add lit to the client:only warning

- [[ref]]([ref]) [`f20a85b64`]([ref]) Thanks a contributor! - Fix outdated error message in `paginate()` function.

- [[ref]]([ref]) [`9f22ac3d0`]([ref]) Thanks a contributor! - Content collections: Fix accidental "use underscore to ignore" logs for `.DS_Store` files and underscored directory names.

- [[ref]]([ref]) [`cee70f5c6`]([ref]) Thanks a contributor! - Fix returning hex / base64 images from endpoints not working in dev

- [[ref]]([ref]) [`ac7fb04d6`]([ref]) Thanks a contributor! - Fix sourcemap generation when scanning files

- [[ref]]([ref]) [`d1f5611fe`]([ref]) Thanks a contributor! - Fix MDX related head placement bugs

  This fixes a variety of head content placement bugs (such as page `<link>`) related to MDX, especially when used in content collections. Issues fixed:
  - Head content being placed in the body instead of the head.
  - Head content missing when rendering an MDX component from within a nested Astro component.

- [[ref]]([ref]) [`2189170be`]([ref]) Thanks a contributor! - Fix hoisted script propagation in content collection pages

- [[ref]]([ref]) [`32abe49bd`]([ref]) Thanks a contributor! - Fix polyfills not being available in certain cases

## 2.0.6

### Patch Changes

- [[ref]]([ref]) [`9bec6bc41`]([ref]) Thanks a contributor! - Fixes head contents being placed in body in MDX components

## 2.0.5

### Patch Changes

- [[ref]]([ref]) [`9793f19ec`]([ref]) Thanks a contributor! - Error overlay will now show the error's `cause` if available.

- [[ref]]([ref]) [`f91615f5c`]([ref]) Thanks a contributor! - \* safeguard against TextEncode.encode(HTMLString) [errors on vercel edge]
  - safeguard against html.replace when html is undefined

- [[ref]]([ref]) [`2fb72c887`]([ref]) Thanks a contributor! - Apply MDX `components` export when rendering as a content collection entry

## 2.0.4

### Patch Changes

- [[ref]]([ref]) [`41e97158b`]([ref]) Thanks a contributor! - Improve error handling when an Astro component is rendered manually

- [[ref]]([ref]) [`e779c6242`]([ref]) Thanks a contributor! - Improve error handling when top-level `return` is present

## 2.0.3

### Patch Changes

- [[ref]]([ref]) [`b4432cd6b`]([ref]) Thanks a contributor! - Fix: Astro component scripts now load in development when using MDX + Content Collections

- [[ref]]([ref]) [`98a4a914b`]([ref]) Thanks a contributor! - Remove `rawContent()` and `compiledContent()` from MDX import types

- [[ref]]([ref]) [`071e1dee7`]([ref]) Thanks a contributor! - Ensure CSS injections properly when using multiple layouts

- [[ref]]([ref]) [`322e059d0`]([ref]) Thanks a contributor! - Fix undefined `remarkPluginFrontmatter` after calling `render` method

- [[ref]]([ref]) [`b994f6f35`]([ref]) Thanks a contributor! - Makes the `AstroCookies` type available as an import from the main "astro" package

- [[ref]]([ref]) [`12c68343c`]([ref]) Thanks a contributor! - Update `getCollection()` filter to support type guards _or_ unknown values

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`b53e0717b`]([ref]) Thanks a contributor! - Fixes a dev server edge case where prerender + getStaticPaths would not 404 on an unmatched route

- [[ref]]([ref]) [`60b32d585`]([ref]) Thanks a contributor! - Fix `Astro.url.protocol` when using the @astrojs/node SSR adapter with HTTPS

- [[ref]]([ref]) [`883e0cc29`]([ref]) Thanks a contributor! - improve error message: change @astrojs/solid to @astrojs/solid-js

- [[ref]]([ref]) [`dabce6b8c`]([ref]) Thanks a contributor! - Add type guard support to filters on `getCollection()`

- [[ref]]([ref]) [`aedf23f85`]([ref]) Thanks a contributor! - Fix custom theme handling for `<Code>` component

- Updated dependencies [[`7abb1e905`]([ref])]:
  - @astrojs/markdown-remark@2.0.1

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`f4c71e5eb`]([ref]) Thanks a contributor! - Fix usage of logger in Vercel Edge

  This protects against usage of `process` global in shimmed environments.

- [[ref]]([ref]) [`46b6e1426`]([ref]) Thanks a contributor! - Fix Content Collections not loading config file when there are spaces in the folder tree

- [[ref]]([ref]) [`02549b8ce`]([ref]) Thanks a contributor! - Correctly detect Node.js version

## 2.0.0

> **Note**
> This is a detailed changelog of all changes in Astro v2.
> See our [upgrade guide](https://docs.astro.build/en/guides/upgrade-to/v2/) for an overview of steps needed to upgrade an existing project.

### Major Changes

- [[ref]]([ref]) [`e2019be6f`]([ref]) Thanks a contributor! - Give remark and rehype plugins access to user frontmatter via frontmatter injection. This means `data.astro.frontmatter` is now the _complete_ Markdown or MDX document's frontmatter, rather than an empty object.

  This allows plugin authors to modify existing frontmatter, or compute new properties based on other properties. For example, say you want to compute a full image URL based on an `imageSrc` slug in your document frontmatter:

  ```ts
  export function remarkInjectSocialImagePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
      frontmatter.socialImageSrc = new URL(frontmatter.imageSrc, 'https://my-blog.com/').pathname;
    };
  }
  ```

  When using Content Collections, you can access this modified frontmatter using the `remarkPluginFrontmatter` property returned when rendering an entry.

  **Migration instructions**

  Plugin authors should now **check for user frontmatter when applying defaults.**

  For example, say a remark plugin wants to apply a default `title` if none is present. Add a conditional to check if the property is present, and update if none exists:

  ```diff
  export function remarkInjectTitlePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
  +    if (!frontmatter.title) {
        frontmatter.title = 'Default title';
  +    }
    }
  }
  ```

  This differs from previous behavior, where a Markdown file's frontmatter would _always_ override frontmatter injected via remark or rehype.

- [[ref]]([ref]) [`05caf445d`]([ref]) Thanks a contributor! - Remove deprecated Markdown APIs from Astro v0.X. This includes `getHeaders()`, the `.astro` property for layouts, and the `rawContent()` and `compiledContent()` error messages for MDX.

- [[ref]]([ref]) [`49ab4f231`]([ref]) Thanks a contributor! - Remove proload to load the Astro config. It will now use NodeJS and Vite to load the config only.

- [[ref]]([ref]) [`8fb28648f`]([ref]) Thanks a contributor! - The previously experimental features `--experimental-error-overlay` and `--experimental-prerender`, both added in v1.7.0, are now the default.

  You'll notice that the error overlay during `astro dev` has a refreshed visual design and provides more context for your errors.

  The `prerender` feature is now enabled by default when using `output: 'server'`. To prerender a particular page, add `export const prerender = true` to your frontmatter.

  > **Warning**
  > Integration authors that previously relied on the exact structure of Astro's v1.0 build output may notice some changes to our output file structure. Please test your integrations to ensure compatibility.
  > Users that have configured a custom `vite.build.rollupOptions.output.chunkFileNames` should ensure that their Astro project is configured as an ESM Node project. Either include `"type": "module"` in your root `package.json` file or use the `.mjs` extension for `chunkFileNames`.

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`259a539d7`]([ref]) Thanks a contributor! - Removes support for astroFlavoredMarkdown

  In 1.0 Astro moved the old Astro Flavored Markdown (also sometimes called Components in Markdown) to a legacy feature. This change removes the `legacy.astroFlavoredMarkdown` option completely.

  In 2.0 this feature will not be available in Astro at all. We recommend migration to MDX for those were still using this feature in 1.x.

- [[ref]]([ref]) [`304823811`]([ref]) Thanks a contributor! - Content collections: Introduce a new `slug` frontmatter field for overriding the generated slug. This replaces the previous `slug()` collection config option from Astro 1.X and the 2.0 beta.

  When present in a Markdown or MDX file, this will override the generated slug for that entry.

  ```diff
  # src/content/blog/post-1.md
  ---
  title: Post 1
  + slug: post-1-custom-slug
  ---
  ```

  Astro will respect this slug in the generated `slug` type and when using the `getEntryBySlug()` utility:

  ```astro
  ---
  import { getEntryBySlug } from 'astro:content';

  // Retrieve `src/content/blog/post-1.md` by slug with type safety
  const post = await getEntryBySlug('blog', 'post-1-custom-slug');
  ---
  ```

  **Migration**

  If you relied on the `slug()` config option, you will need to move all custom slugs to `slug` frontmatter properties in each collection entry.

  Additionally, Astro no longer allows `slug` as a collection schema property. This ensures Astro can manage the `slug` property for type generation and performance. Remove this property from your schema and any relevant `slug()` configuration:

  ```diff
  const blog = defineCollection({
    schema: z.object({
  -   slug: z.string().optional(),
    }),
  - slug({ defaultSlug, data }) {
  -   return data.slug ?? defaultSlug;
  - },
  })
  ```

- [[ref]]([ref]) [`302e0ef8f`]([ref]) Thanks a contributor! - Default preview host to `localhost` instead of `127.0.0.1`. This allows the static server and integration preview servers to serve under ipv6.

- [[ref]]([ref]) [`dd56c1941`]([ref]) Thanks a contributor! - Remove MDX Fragment hack. This was used by `@astrojs/mdx` to access the `Fragment` component, but isn't required anymore since `@astrojs/mdx` v0.12.1.

- [[ref]]([ref]) [`9963c6e4d`]([ref]) & [[ref]]([ref]) [`c4b0cb8bf`]([ref]) Thanks a contributor and a contributor! - **Breaking Change**: client assets are built to an `_astro` directory in the build output directory. Previously these were built to various locations, including `assets/`, `chunks/` and the root of build output.

  You can control this location with the new `build` configuration option named `assets`.

- [[ref]]([ref]) [`be901dc98`]([ref]) Thanks a contributor! - Rename `getEntry` to `getEntryBySlug`

  This change moves `getEntry` to `getEntryBySlug` and accepts a slug rather than an id.

  In order to improve support in `[id].astro` routes, particularly in SSR where you do not know what the id of a collection is. Using `getEntryBySlug` instead allows you to map the `[id]` param in your route to the entry. You can use it like this:

  ```astro
  ---
  import { getEntryBySlug } from 'astro:content';

  const entry = await getEntryBySlug('docs', Astro.params.id);

  if (!entry) {
    return new Response(null, {
      status: 404,
    });
  }
  ---

  <!-- You have an entry! Use it! -->
  ```

- [[ref]]([ref]) [`f6cf92b48`]([ref]) Thanks a contributor! - Upgrade to Vite 4. Please see its [migration guide](https://vite.dev/guide/migration.html) for more information.

- [[ref]]([ref]) [`16c7d0bfd`]([ref]) Thanks a contributor! - Remove outdated Vue info log. Remove `toString` support for `RenderTemplateResult`.

- [[ref]]([ref]) [`a9c292026`]([ref]) & [[ref]]([ref]) [`93e633922`]([ref]) Thanks a contributor! - Refine Markdown and MDX configuration options for ease-of-use.
  - **Markdown**
    - **Replace the `extendDefaultPlugins` option** with a `gfm` boolean and a `smartypants` boolean. These are enabled by default, and can be disabled to remove GitHub-Flavored Markdown and SmartyPants.

    - Ensure GitHub-Flavored Markdown and SmartyPants are applied whether or not custom `remarkPlugins` or `rehypePlugins` are configured. If you want to apply custom plugins _and_ remove Astro's default plugins, manually set `gfm: false` and `smartypants: false` in your config.

  - **Migrate `extendDefaultPlugins` to `gfm` and `smartypants`**

    You may have disabled Astro's built-in plugins (GitHub-Flavored Markdown and Smartypants) with the `extendDefaultPlugins` option. This has now been split into 2 flags to disable each plugin individually:
    - `markdown.gfm` to disable GitHub-Flavored Markdown
    - `markdown.smartypants` to disable SmartyPants

    ```diff
    // astro.config.mjs
    import { defineConfig } from 'astro/config';

    export default defineConfig({
      markdown: {
    -   extendDefaultPlugins: false,
    +   smartypants: false,
    +   gfm: false,
      }
    });
    ```

    Additionally, applying remark and rehype plugins **no longer disables** `gfm` and `smartypants`. You will need to opt-out manually by setting `gfm` and `smartypants` to `false`.

  - **MDX**
    - Support _all_ Markdown configuration options (except `drafts`) from your MDX integration config. This includes `syntaxHighlighting` and `shikiConfig` options to further customize the MDX renderer.

    - Simplify `extendPlugins` to an `extendMarkdownConfig` option. MDX options will default to their equivalent in your Markdown config. By setting `extendMarkdownConfig` to false, you can "eject" to set your own syntax highlighting, plugins, and more.

  - **Migrate MDX's `extendPlugins` to `extendMarkdownConfig`**

    You may have used the `extendPlugins` option to manage plugin defaults in MDX. This has been replaced by 3 flags:
    - `extendMarkdownConfig` (`true` by default) to toggle Markdown config inheritance. This replaces the `extendPlugins: 'markdown'` option.
    - `gfm` (`true` by default) and `smartypants` (`true` by default) to toggle GitHub-Flavored Markdown and SmartyPants in MDX. This replaces the `extendPlugins: 'defaults'` option.

- [[ref]]([ref]) [`a3a7fc929`]([ref]) Thanks a contributor! - Remove `style.postcss` Astro config. Refactor tailwind integration to configure through `vite` instead. Also disables `autoprefixer` in dev.

- [[ref]]([ref]) [`52209ca2a`]([ref]) Thanks a contributor! - Baseline the experimental `contentCollections` flag. You're free to remove this from your astro config!

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  - experimental: { contentCollections: true }
  })

  ```

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove deprecated `Astro` global APIs, including `Astro.resolve`, `Astro.fetchContent`, and `Astro.canonicalURL`.
  - **`Astro.resolve`**

    You can resolve asset paths using `import` instead. For example:

    ```astro
    ---
    import 'style.css';
    import imageUrl from './image.png';
    ---

    <img src={imageUrl} />
    ```

    See the [v0.25 migration guide](https://docs.astro.build/en/migrate/#deprecated-astroresolve) for more information.

  - **`Astro.fetchContent`**

    Use `Astro.glob` instead to fetch markdown files, or migrate to the [Content Collections](https://docs.astro.build/en/guides/content-collections/) feature.

    ```js
    let allPosts = await Astro.glob('./posts/*.md');
    ```

  - **`Astro.canonicalURL`**

    Use `Astro.url` instead to construct the canonical URL.

    ```js
    const canonicalURL = new URL(Astro.url.pathname, Astro.site);
    ```

- [[ref]]([ref]) [`899214298`]([ref]) Thanks a contributor! - A trailing slash will not be automatically appended to `import.meta.env.SITE`. Instead, it will be the value of the `site` config as is. This may affect usages of `${import.meta.env.SITE}image.png`, which will need to be updated accordingly.

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `buildConfig` option parameter from integration `astro:build:start` hook in favour of the `build.config` option in the `astro:config:setup` hook.

  ```js
  export default function myIntegration() {
    return {
      name: 'my-integration',
      hooks: {
        'astro:config:setup': ({ updateConfig }) => {
          updateConfig({
            build: {
              client: '...',
              server: '...',
              serverEntry: '...',
            },
          });
        },
      },
    };
  }
  ```

- [[ref]]([ref]) [`1ca81c16b`]([ref]) Thanks a contributor! - Remove unused exports

### Minor Changes

- [[ref]]([ref]) [`a342a486c`]([ref]) Thanks a contributor! - The fallback Svelte preprocessor will only be applied if a custom `preprocess` option is not passed to the `svelte()` integration option, or in the `svelte.config.js` file.

  To support IDE autocompletion, or if you're migrating from `@astrojs/svelte` v1, you can create a `svelte.config.js` file with:

  ```js
  import { vitePreprocess } from '@astrojs/svelte';

  export default {
    preprocess: vitePreprocess(),
  };
  ```

  This file will also be generated by `astro add svelte` by default.

- [[ref]]([ref]) [`c2180746b`]([ref]) Thanks a contributor! - Move generated content collection types to a `.astro` directory. This replaces the previously generated `src/content/types.generated.d.ts` file.

  If you're using Git for version control, we recommend ignoring this generated directory by adding `.astro` to your .gitignore.

  Astro will also generate the [TypeScript reference path](https://www.typescriptlang.org/docs/handbook/triple-slash-directives.html#-reference-path-) to include `.astro` types in your project. This will update your project's `src/env.d.ts` file, or write one if none exists.

- [[ref]]([ref]) [`840412128`]([ref]) Thanks a contributor! - Allow Zod objects, unions, discriminated unions, intersections, and transform results as content collection schemas.

  #### Migration

  Astro requires a `z.object(...)` wrapper on all content collection schemas. Update your content collections config like so:

  ```diff
  // src/content/config.ts
  import { z, defineCollection } from 'astro:content';

  const blog = defineCollection({
  - schema: {
  + schema: z.object({
    ...
  })
  ```

- [[ref]]([ref]) [`1f49cddf9`]([ref]) Thanks a contributor! - Generate content types when running `astro check`

- [[ref]]([ref]) [`2303f9514`]([ref]) Thanks a contributor! - Add support for serving well-known URIs with the @astrojs/node SSR adapter

### Patch Changes

- [[ref]]([ref]) [`16dc36a87`]([ref]) Thanks a contributor! - Remove legacy compiler error handling

- [[ref]]([ref]) [`01f3f463b`]([ref]) Thanks a contributor! - Fix edge case with bundle generation by emitting a single chunk for pages

- [[ref]]([ref]) [`ae8a012a7`]([ref]) Thanks a contributor! - Upgrade compiler and handle breaking changes

- [[ref]]([ref]) [`cf2de5422`]([ref]) Thanks a contributor! - Persist CLI flags when restarting the dev server

- [[ref]]([ref]) [`ce5c5dbd4`]([ref]) Thanks a contributor! - Add a theme toggle button to the error overlay

- [[ref]]([ref]) [`ec09bb664`]([ref]) Thanks a contributor! - Simplify HMR handling

- [[ref]]([ref]) [`665a2c222`]([ref]) Thanks a contributor! - Better handle content type generation failures:
  - Generate types when content directory is empty
  - Log helpful error when running `astro sync` without a content directory
  - Avoid swallowing `config.ts` syntax errors from Vite

- [[ref]]([ref]) [`f7aa1ec25`]([ref]) Thanks a contributor! - Fix Lit slotted content

- [[ref]]([ref]) [`4987d6f44`]([ref]) Thanks a contributor! - Handle custom injected entry files during build

- [[ref]]([ref]) [`55cea0a9d`]([ref]) Thanks a contributor! - Fix `prerender` when used with `getStaticPaths`

- [[ref]]([ref]) [`e818cc046`]([ref]) Thanks a contributor! - Fix importing client-side components with alias

- [[ref]]([ref]) [`8c100a6fe`]([ref]) Thanks a contributor! - Handle server restart from Vite plugins

- [[ref]]([ref]) [`116d8835c`]([ref]) Thanks a contributor! - Fix for hoisted scripts in project with spaces in the file path

- [[ref]]([ref]) [`7325df412`]([ref]) Thanks a contributor! - Fix duplicate CSS in dev mode when `vite.css.devSourcemap` is provided

- [[ref]]([ref]) [`2a5786419`]([ref]) Thanks a contributor! - Add error location during build for user-generated errors

- [[ref]]([ref]) [`4a1cabfe6`]([ref]) Thanks a contributor! - Cleanup dependencies

- [[ref]]([ref]) [`a8d3e7924`]([ref]) Thanks a contributor! - Fix CLI node version check

- [[ref]]([ref]) [`fa8c131f8`]([ref]) Thanks a contributor! - Add helpful error message when the MDX integration is missing.

- [[ref]]([ref]) [`64b8082e7`]([ref]) Thanks a contributor! - Update `@astrojs/compiler` to `v1.0.0`

- [[ref]]([ref]) [`23dc9ea96`]([ref]) Thanks a contributor! - Fix `Code.astro` shiki css class replace logic

- [[ref]]([ref]) [`63a6ceb38`]([ref]) Thanks a contributor! - Fix route matching when path includes special characters

- [[ref]]([ref]) [`5fd9208d4`]([ref]) Thanks a contributor! - Update compiler to 1.0.1

- [[ref]]([ref]) [`3a00ecb3e`]([ref]) Thanks a contributor! - Respect `vite.envPrefix` if provided

- [[ref]]([ref]) [`b66d7195c`]([ref]) Thanks a contributor! - Enable `skipLibCheck` by default

- Updated dependencies [[`93e633922`]([ref]), [`e2019be6f`]([ref]), [`1f92d64ea`]([ref]), [`12f65a4d5`]([ref]), [`46ecd5de3`]([ref]), [`16107b6a1`]([ref]), [`c55fbcb8e`]([ref]), [`a9c292026`]([ref]), [`1f92d64ea`]([ref]), [`52209ca2a`]([ref]), [`7572f7402`]([ref])]:
  - @astrojs/markdown-remark@2.0.0
  - @astrojs/telemetry@2.0.0
  - @astrojs/webapi@2.0.0

## 2.0.0-beta.4

<details>
<summary>See changes in 2.0.0-beta.4</summary>

### Major Changes

- [[ref]]([ref]) [`304823811`]([ref]) Thanks a contributor! - Content collections: Introduce a new `slug` frontmatter field for overriding the generated slug. This replaces the previous `slug()` collection config option from Astro 1.X and the 2.0 beta.

  When present in a Markdown or MDX file, this will override the generated slug for that entry.

  ```diff
  # src/content/blog/post-1.md
  ---
  title: Post 1
  + slug: post-1-custom-slug
  ---
  ```

  Astro will respect this slug in the generated `slug` type and when using the `getEntryBySlug()` utility:

  ```astro
  ---
  import { getEntryBySlug } from 'astro:content';

  // Retrieve `src/content/blog/post-1.md` by slug with type safety
  const post = await getEntryBySlug('blog', 'post-1-custom-slug');
  ---
  ```

  #### Migration

  If you relied on the `slug()` config option, you will need to move all custom slugs to `slug` frontmatter properties in each collection entry.

  Additionally, Astro no longer allows `slug` as a collection schema property. This ensures Astro can manage the `slug` property for type generation and performance. Remove this property from your schema and any relevant `slug()` configuration:

  ```diff
  const blog = defineCollection({
    schema: z.object({
  -   slug: z.string().optional(),
    }),
  - slug({ defaultSlug, data }) {
  -   return data.slug ?? defaultSlug;
  - },
  })
  ```

### Patch Changes

- [[ref]]([ref]) [`4987d6f44`]([ref]) Thanks a contributor! - Handle custom injected entry files during build

- [[ref]]([ref]) [`7325df412`]([ref]) Thanks a contributor! - Fix duplicate CSS in dev mode when `vite.css.devSourcemap` is provided

- [[ref]]([ref]) [`a8d3e7924`]([ref]) Thanks a contributor! - Fix CLI node version check

- [[ref]]([ref]) [`5fd9208d4`]([ref]) Thanks a contributor! - Update compiler to 1.0.1

- Updated dependencies [[`46ecd5de3`]([ref])]:
  - @astrojs/webapi@2.0.0-beta.1

</details>

## 2.0.0-beta.3

<details>
<summary>See changes in 2.0.0-beta.3</summary>

### Major Changes

- [[ref]]([ref]) [`05caf445d`]([ref]) Thanks a contributor! - Remove deprecated Markdown APIs from Astro v0.X. This includes `getHeaders()`, the `.astro` property for layouts, and the `rawContent()` and `compiledContent()` error messages for MDX.

- [[ref]]([ref]) [`be901dc98`]([ref]) Thanks a contributor! - Move getEntry to getEntryBySlug

  This change moves `getEntry` to `getEntryBySlug` and accepts a slug rather than an id.

  In order to improve support in `[id].astro` routes, particularly in SSR where you do not know what the id of a collection is. Using `getEntryBySlug` instead allows you to map the `[id]` param in your route to the entry. You can use it like this:

  ```astro
  ---
  import { getEntryBySlug } from 'astro:content';

  const entry = await getEntryBySlug('docs', Astro.params.id);

  if (!entry) {
    return new Response(null, {
      status: 404,
    });
  }
  ---

  <!-- You have an entry! Use it! -->
  ```

- [[ref]]([ref]) [`899214298`]([ref]) Thanks a contributor! - A trailing slash will not be automatically appended to `import.meta.env.SITE`. Instead, it will be the value of the `site` config as is. This may affect usages of `${import.meta.env.SITE}image.png`, which will need to be updated accordingly.

- [[ref]]([ref]) [`1ca81c16b`]([ref]) Thanks a contributor! - Remove unused exports

### Minor Changes

- [[ref]]([ref]) [`a342a486c`]([ref]) Thanks a contributor! - The fallback Svelte preprocessor will only be applied if a custom `preprocess` option is not passed to the `svelte()` integration option, or in the `svelte.config.js` file.

  To support IDE autocompletion, or if you're migrating from `@astrojs/svelte` v1, you can create a `svelte.config.js` file with:

  ```js
  import { vitePreprocess } from '@astrojs/svelte';

  export default {
    preprocess: vitePreprocess(),
  };
  ```

  This file will also be generated by `astro add svelte` by default.

### Patch Changes

- [[ref]]([ref]) [`16dc36a87`]([ref]) Thanks a contributor! - Remove legacy compiler error handling

- [[ref]]([ref]) [`ce5c5dbd4`]([ref]) Thanks a contributor! - Add a theme toggle button to the error overlay

- [[ref]]([ref]) [`e818cc046`]([ref]) Thanks a contributor! - Fix importing client-side components with alias

- [[ref]]([ref]) [`8c100a6fe`]([ref]) Thanks a contributor! - Handle server restart from Vite plugins

- [[ref]]([ref]) [`64b8082e7`]([ref]) Thanks a contributor! - Update `@astrojs/compiler` to `v1.0.0`

- [[ref]]([ref]) [`3a00ecb3e`]([ref]) Thanks a contributor! - Respect `vite.envPrefix` if provided

- [[ref]]([ref]) [`b66d7195c`]([ref]) Thanks a contributor! - Enable `skipLibCheck` by default

</details>

## 2.0.0-beta.2

<details>
<summary>See changes in 2.0.0-beta.2</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`302e0ef8f`]([ref]) Thanks a contributor! - Default preview host to `localhost` instead of `127.0.0.1`. This allows the static server and integration preview servers to serve under ipv6.

- [[ref]]([ref]) [`c4b0cb8bf`]([ref]) Thanks a contributor! - **Breaking Change**: client assets are built to an `_astro` directory in the build output directory. Previously these were built to various locations, including `assets/`, `chunks/` and the root of build output.

  You can control this location with the new `build` configuration option named `assets`.

- [[ref]]([ref]) [`52209ca2a`]([ref]) Thanks a contributor! - Baseline the experimental `contentCollections` flag. You're free to remove this from your astro config!

  ```diff
  import { defineConfig } from 'astro/config';

  export default defineConfig({
  - experimental: { contentCollections: true }
  })
  ```

### Minor Changes

- [[ref]]([ref]) [`c2180746b`]([ref]) Thanks a contributor! - Move generated content collection types to a `.astro` directory. This replaces the previously generated `src/content/types.generated.d.ts` file.

  If you're using Git for version control, we recommend ignoring this generated directory by adding `.astro` to your .gitignore.

  Astro will also generate the [TypeScript reference path](https://www.typescriptlang.org/docs/handbook/triple-slash-directives.html#-reference-path-) to include `.astro` types in your project. This will update your project's `src/env.d.ts` file, or write one if none exists.

- [[ref]]([ref]) [`840412128`]([ref]) Thanks a contributor! - Allow Zod objects, unions, discriminated unions, intersections, and transform results as content collection schemas.

  #### Migration

  Astro requires a `z.object(...)` wrapper on all content collection schemas. Update your content collections config like so:

  ```diff
  // src/content/config.ts
  import { z, defineCollection } from 'astro:content';

  const blog = defineCollection({
  - schema: {
  + schema: z.object({
    ...
  })
  ```

- [[ref]]([ref]) [`1f49cddf9`]([ref]) Thanks a contributor! - Generate content types when running `astro check`

- [[ref]]([ref]) [`2303f9514`]([ref]) Thanks a contributor! - Add support for serving well-known URIs with the @astrojs/node SSR adapter

### Patch Changes

- [[ref]]([ref]) [`01f3f463b`]([ref]) Thanks a contributor! - Fix edge case with bundle generation by emitting a single chunk for pages

- [[ref]]([ref]) [`ae8a012a7`]([ref]) Thanks a contributor! - Upgrade compiler and handle breaking changes

- [[ref]]([ref]) [`cf2de5422`]([ref]) Thanks a contributor! - Persist CLI flags when restarting the dev server

- [[ref]]([ref]) [`ec09bb664`]([ref]) Thanks a contributor! - Simplify HMR handling

- [[ref]]([ref]) [`665a2c222`]([ref]) Thanks a contributor! - Better handle content type generation failures:
  - Generate types when content directory is empty
  - Log helpful error when running `astro sync` without a content directory
  - Avoid swallowing `config.ts` syntax errors from Vite

- [[ref]]([ref]) [`f7aa1ec25`]([ref]) Thanks a contributor! - Fix Lit slotted content

- [[ref]]([ref]) [`4a1cabfe6`]([ref]) Thanks a contributor! - Cleanup dependencies

- [[ref]]([ref]) [`23dc9ea96`]([ref]) Thanks a contributor! - Fix `Code.astro` shiki css class replace logic

- [[ref]]([ref]) [`63a6ceb38`]([ref]) Thanks a contributor! - Fix route matching when path includes special characters

- Updated dependencies [[`1f92d64ea`]([ref]), [`12f65a4d5`]([ref]), [`16107b6a1`]([ref]), [`c55fbcb8e`]([ref]), [`1f92d64ea`]([ref]), [`52209ca2a`]([ref]), [`7572f7402`]([ref])]:
  - @astrojs/telemetry@2.0.0-beta.0
  - @astrojs/markdown-remark@2.0.0-beta.2
  - @astrojs/webapi@2.0.0-beta.0

</details>

## 2.0.0-beta.1

<details>
<summary>See changes in 2.0.0-beta.1</summary>

### Major Changes

- [[ref]]([ref]) [`49ab4f231`]([ref]) Thanks a contributor! - Remove proload to load the Astro config. It will now use NodeJS and Vite to load the config only.

- [[ref]]([ref]) [`259a539d7`]([ref]) Thanks a contributor! - Removes support for astroFlavoredMarkdown

  In 1.0 Astro moved the old Astro Flavored Markdown (also sometimes called Components in Markdown) to a legacy feature. This change removes the `legacy.astroFlavoredMarkdown` option completely.

  In 2.0 this feature will not be available in Astro at all. We recommend migration to MDX for those were still using this feature in 1.x.

- [[ref]]([ref]) [`a3a7fc929`]([ref]) Thanks a contributor! - Remove `style.postcss` Astro config. Refactor tailwind integration to configure through `vite` instead. Also disables `autoprefixer` in dev.

### Minor Changes

- [[ref]]([ref]) [`93e633922`]([ref]) Thanks a contributor! - Introduce a `smartypants` flag to opt-out of Astro's default SmartyPants plugin.

  ```js
  {
    markdown: {
      smartypants: false,
    }
  }
  ```

  #### Migration

  You may have disabled Astro's built-in plugins (GitHub-Flavored Markdown and Smartypants) with the `extendDefaultPlugins` option. This has now been split into 2 flags to disable each plugin individually:
  - `markdown.gfm` to disable GitHub-Flavored Markdown
  - `markdown.smartypants` to disable SmartyPants

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    markdown: {
  -   extendDefaultPlugins: false,
  +   smartypants: false,
  +   gfm: false,
    }
  });
  ```

### Patch Changes

- [[ref]]([ref]) [`55cea0a9d`]([ref]) Thanks a contributor! - Fix `prerender` when used with `getStaticPaths`

- [[ref]]([ref]) [`116d8835c`]([ref]) Thanks a contributor! - Fix for hoisted scripts in project with spaces in the file path

- [[ref]]([ref]) [`2a5786419`]([ref]) Thanks a contributor! - Add error location during build for user-generated errors

- [[ref]]([ref]) [`fa8c131f8`]([ref]) Thanks a contributor! - Add helpful error message when the MDX integration is missing.

- Updated dependencies [[`93e633922`]([ref])]:
  - @astrojs/markdown-remark@2.0.0-beta.1

</details>

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`e2019be6f`]([ref]) Thanks a contributor! - Give remark and rehype plugins access to user frontmatter via frontmatter injection. This means `data.astro.frontmatter` is now the _complete_ Markdown or MDX document's frontmatter, rather than an empty object.

  This allows plugin authors to modify existing frontmatter, or compute new properties based on other properties. For example, say you want to compute a full image URL based on an `imageSrc` slug in your document frontmatter:

  ```ts
  export function remarkInjectSocialImagePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
      frontmatter.socialImageSrc = new URL(frontmatter.imageSrc, 'https://my-blog.com/').pathname;
    };
  }
  ```

  #### Content Collections - new `remarkPluginFrontmatter` property

  We have changed _inject_ frontmatter to _modify_ frontmatter in our docs to improve discoverability. This is based on support forum feedback, where "injection" is rarely the term used.

  To reflect this, the `injectedFrontmatter` property has been renamed to `remarkPluginFrontmatter`. This should clarify this plugin is still separate from the `data` export Content Collections expose today.

  #### Migration instructions

  Plugin authors should now **check for user frontmatter when applying defaults.**

  For example, say a remark plugin wants to apply a default `title` if none is present. Add a conditional to check if the property is present, and update if none exists:

  ```diff
  export function remarkInjectTitlePlugin() {
    return function (tree, file) {
      const { frontmatter } = file.data.astro;
  +    if (!frontmatter.title) {
        frontmatter.title = 'Default title';
  +    }
    }
  }
  ```

  This differs from previous behavior, where a Markdown file's frontmatter would _always_ override frontmatter injected via remark or rehype.

- [[ref]]([ref]) [`8fb28648f`]([ref]) Thanks a contributor! - The previously experimental features `--experimental-error-overlay` and `--experimental-prerender`, both added in v1.7.0, are now the default.

  You'll notice that the error overlay during `astro dev` has a refreshed visual design and provides more context for your errors.

  The `prerender` feature is now enabled by default when using `output: 'server'`. To prerender a particular page, add `export const prerender = true` to your frontmatter.

  > **Warning**
  > Integration authors that previously relied on the exact structure of Astro's v1.0 build output may notice some changes to our output file structure. Please test your integrations to ensure compatibility.
  > Users that have configured a custom `vite.build.rollupOptions.output.chunkFileNames` should ensure that their Astro project is configured as an ESM Node project. Either include `"type": "module"` in your root `package.json` file or use the `.mjs` extension for `chunkFileNames`.

- [[ref]]([ref]) [`dd56c1941`]([ref]) Thanks a contributor! - Remove MDX Fragment hack. This was used by `@astrojs/mdx` to access the `Fragment` component, but isn't require anymore since `@astrojs/mdx` v0.12.1.

- [[ref]]([ref]) [`f6cf92b48`]([ref]) Thanks a contributor! - Upgrade to Vite 4. Please see its [migration guide](https://vite.dev/guide/migration.html) for more information.

- [[ref]]([ref]) [`16c7d0bfd`]([ref]) Thanks a contributor! - Remove outdated Vue info log. Remove `toString` support for `RenderTemplateResult`.

- [[ref]]([ref]) [`a9c292026`]([ref]) Thanks a contributor! - Refine Markdown and MDX configuration options for ease-of-use.

  #### Markdown
  - **Remove `remark-smartypants`** from Astro's default Markdown plugins.
  - **Replace the `extendDefaultPlugins` option** with a simplified `gfm` boolean. This is enabled by default, and can be disabled to remove GitHub-Flavored Markdown.
  - Ensure GitHub-Flavored Markdown is applied whether or not custom `remarkPlugins` or `rehypePlugins` are configured. If you want to apply custom plugins _and_ remove GFM, manually set `gfm: false` in your config.

  #### MDX
  - Support _all_ Markdown configuration options (except `drafts`) from your MDX integration config. This includes `syntaxHighlighting` and `shikiConfig` options to further customize the MDX renderer.
  - Simplify `extendDefaults` to an `extendMarkdownConfig` option. MDX options will default to their equivalent in your Markdown config. By setting `extendMarkdownConfig` to false, you can "eject" to set your own syntax highlighting, plugins, and more.

  #### Migration

  To preserve your existing Markdown and MDX setup, you may need some configuration changes:

  ##### Smartypants manual installation

  [Smartypants](https://github.com/silvenon/remark-smartypants) has been removed from Astro's default setup. If you rely on this plugin, [install `remark-smartypants`](https://github.com/silvenon/remark-smartypants#installing) and apply to your `astro.config.*`:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  + import smartypants from 'remark-smartypants';

  export default defineConfig({
    markdown: {
  +   remarkPlugins: [smartypants],
    }
  });
  ```

  ##### Migrate `extendDefaultPlugins` to `gfm`

  You may have disabled Astro's built-in plugins (GitHub-Flavored Markdown and Smartypants) with the `extendDefaultPlugins` option. Since Smartypants has been removed, this has been renamed to `gfm`.

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';

  export default defineConfig({
    markdown: {
  -   extendDefaultPlugins: false,
  +   gfm: false,
    }
  });
  ```

  Additionally, applying remark and rehype plugins **no longer disables** `gfm`. You will need to opt-out manually by setting `gfm` to `false`.

  ##### Migrate MDX's `extendPlugins` to `extendMarkdownConfig`

  You may have used the `extendPlugins` option to manage plugin defaults in MDX. This has been replaced by 2 flags:
  - `extendMarkdownConfig` (`true` by default) to toggle Markdown config inheritance. This replaces the `extendPlugins: 'markdown'` option.
  - `gfm` (`true` by default) to toggle GitHub-Flavored Markdown in MDX. This replaces the `extendPlugins: 'defaults'` option.

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove deprecated `Astro` global APIs, including `Astro.resolve`, `Astro.fetchContent`, and `Astro.canonicalURL`.

  #### `Astro.resolve`

  You can resolve asset paths using `import` instead. For example:

  ```astro
  ---
  import 'style.css';
  import imageUrl from './image.png';
  ---

  <img src={imageUrl} />
  ```

  See the [v0.25 migration guide](https://docs.astro.build/en/migrate/#deprecated-astroresolve) for more information.

  #### `Astro.fetchContent`

  Use `Astro.glob` instead to fetch markdown files, or migrate to the [Content Collections](https://docs.astro.build/en/guides/content-collections/) feature.

  ```js
  let allPosts = await Astro.glob('./posts/*.md');
  ```

  #### `Astro.canonicalURL`

  Use `Astro.url` instead to construct the canonical URL.

  ```js
  const canonicalURL = new URL(Astro.url.pathname, Astro.site);
  ```

- [[ref]]([ref]) [`5eba34fcc`]([ref]) Thanks a contributor! - Remove `buildConfig` option parameter from integration `astro:build:start` hook in favour of the `build.config` option in the `astro:config:setup` hook.

  ```js
  export default function myIntegration() {
    return {
      name: 'my-integration',
      hooks: {
        'astro:config:setup': ({ updateConfig }) => {
          updateConfig({
            build: {
              client: '...',
              server: '...',
              serverEntry: '...',
            },
          });
        },
      },
    };
  }
  ```

### Patch Changes

- Updated dependencies [[`e2019be6f`]([ref]), [`a9c292026`]([ref])]:
  - @astrojs/markdown-remark@2.0.0-beta.0

</details>

## 1.x.x

For changelogs for Astro v1, check out the [Astro v1 changelog](https://code.example.com/withastro/astro/blob/main/packages/astro/CHANGELOG-v1.md)

## 0.X

For older changelog entries -- including all v0.X, v1.0 Beta, and v1.0 Release Candidate versions -- check out [the v0.X changelog](https://code.example.com/withastro/astro/blob/astro%401.0.0/packages/astro/CHANGELOG.md).
