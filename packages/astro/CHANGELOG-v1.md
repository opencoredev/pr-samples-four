## 1.9.2

### Patch Changes

- [[ref]]([ref]) [`6a31433ed`]([ref]) Thanks a contributor! - Fix Lit slotted content

## 1.9.1

### Patch Changes

- [`adad7e966`]([ref]) Thanks a contributor! - Fix for hoisted scripts in project with spaces in the file path

## 1.9.0

### Minor Changes

- [[ref]]([ref]) [`bf210f784`]([ref]) Thanks a contributor! - Correctly handle spaces and capitalization in `src/content/` file names. This introduces github-slugger for slug generation to ensure slugs are usable by `getStaticPaths`. Changes:
  - Resolve spaces and capitalization: `collection/Entry With Spaces.md` becomes `collection/entry-with-spaces`.
  - Truncate `/index` paths to base URL: `collection/index.md` becomes `collection`

### Patch Changes

- [[ref]]([ref]) [`fe316be86`]([ref]) Thanks a contributor! - Do not add base path to a hoisted script body

- [[ref]]([ref]) [`c2844a79c`]([ref]) Thanks a contributor! - Add preact and sitemap integration to config load external list

- [[ref]]([ref]) [`3aa3e00a6`]([ref]) Thanks a contributor! - Fix `import.meta.env.DEV` always being set to `true` when using Content Collections

## 1.8.0

### Minor Changes

- [[ref]]([ref]) [`d72da5290`]([ref]) Thanks a contributor! - Add `astro sync` CLI command for type generation

### Patch Changes

- [[ref]]([ref]) [`9674cf56c`]([ref]) Thanks a contributor! - Remove stray `console.log` from content collections error message

- [[ref]]([ref]) [`0b5098758`]([ref]) Thanks a contributor! - Use acorn to postprocess Astro globs

- [[ref]]([ref]) [`853081d1c`]([ref]) Thanks a contributor! - Prevent relative image paths in `src/content/`

- [[ref]]([ref]) [`f8f576829`]([ref]) Thanks a contributor! - Fix code generation quotes handling

- [[ref]]([ref]) [`376f67011`]([ref]) Thanks a contributor! - Add `server.headers` typing

- Updated dependencies [[`853081d1c`]([ref]), [`2c65b433b`]([ref])]:
  - @astrojs/markdown-remark@1.2.0

## 1.7.2

### Patch Changes

- [[ref]]([ref]) [`62580ed07`]([ref]) Thanks a contributor! - Fix "Maximum call stack size exceeded" error in vite-plugin-head-propagation

- [[ref]]([ref]) [`d5aff85db`]([ref]) Thanks a contributor! - Fix static build regression where chunks would not be generated

- [[ref]]([ref]) [`1ac1ed86e`]([ref]) Thanks a contributor! - Fix `client:only` imports with `"importsNotUsedAsValues": "error"` tsconfig

## 1.7.1

### Patch Changes

- [[ref]]([ref]) [`33dcaa05b`]([ref]) Thanks a contributor! - Fix error message when using Content Collections and an out-of-date `@astrojs/mdx` integration

## 1.7.0

### Minor Changes

- [[ref]]([ref]) [`d2960984c`]([ref]) Thanks a contributor! - Introduces the **experimental** Prerender API.

  > **Note**
  > This API is not yet stable and is subject to possible breaking changes!
  - Deploy an Astro server without sacrificing the speed or cacheability of static HTML.
  - The Prerender API allows you to statically prerender specific `pages/` at build time.

  **Usage**
  - First, run `astro build --experimental-prerender` or enable `experimental: { prerender: true }` in your `astro.config.mjs` file.
  - Then, include `export const prerender = true` in any file in the `pages/` directory that you wish to prerender.

- [[ref]]([ref]) [`31ec84797`]([ref]) Thanks a contributor! - Add a new error overlay designed by a contributor! This new overlay should be much more informative, clearer, astro-y, and prettier than the previous one.

- [[ref]]([ref]) [`5ec0f6ed5`]([ref]) Thanks a contributor! - Introduce Content Collections experimental API
  - Organize your Markdown and MDX content into easy-to-manage collections.
  - Add type safety to your frontmatter with schemas.
  - Generate landing pages, static routes, and SSR endpoints from your content using the collection query APIs.

- [[ref]]([ref]) [`dced4a8a2`]([ref]) Thanks a contributor! - Add `server.headers` option

- [[ref]]([ref]) [`6b156dd3b`]([ref]) Thanks a contributor! - Allow setting domain when deleting cookies

### Patch Changes

- [[ref]]([ref]) [`d85ec7484`]([ref]) Thanks a contributor! - Sanitize dynamically rendered tags to strip out any attributes

## 1.6.15

### Patch Changes

- [[ref]]([ref]) [`b2f0210c4`]([ref]) Thanks a contributor! - Include base in 'page' stage injected scripts

- [[ref]]([ref]) [`02bb0a1cc`]([ref]) Thanks a contributor! - Update `@astrojs/compiler` to latest

- [[ref]]([ref]) [`2bd23e454`]([ref]) Thanks a contributor! - Updated magic-string to 0.27.0

## 1.6.14

### Patch Changes

- [[ref]]([ref]) [`9082a850e`]([ref]) Thanks a contributor! - Exclude astro from Vite optimization

- [[ref]]([ref]) [`4f7f20616`]([ref]) Thanks a contributor! - Fix redirect() typing to allow all redirection status codes.

- [[ref]]([ref]) [`05915fec0`]([ref]) Thanks a contributor! - Low-level head propagation

  This adds low-level head propagation ability within the Astro runtime. This is not really usable within an Astro app at the moment, but provides the APIs necessary for `renderEntry` to do head propagation.

- [[ref]]([ref]) [`1aeabe417`]([ref]) Thanks a contributor! - Fix Astro.params not having values when using base in SSR

- [[ref]]([ref]) [`795f00f73`]([ref]) Thanks a contributor! - Use accumulated sort order when order production CSS

- [[ref]]([ref]) [`2c836b9d1`]([ref]) Thanks a contributor! - Error reporting fails on undefined error index

- [[ref]]([ref]) [`8f3f67c96`]([ref]) Thanks a contributor! - Removed premature optimization

## 1.6.13

### Patch Changes

- [[ref]]([ref]) [`f536a34e5`]([ref]) Thanks a contributor! - Dedupe Astro package when resolving

- [[ref]]([ref]) [`f536a34e5`]([ref]) Thanks a contributor! - Refactor Astro compile flow

- [[ref]]([ref]) [`58188e053`]([ref]) Thanks a contributor! - Refactor and remove esbuild dependency

- [[ref]]([ref]) [`3c44033e4`]([ref]) Thanks a contributor! - Added a warning in build when trying to hydrate an Astro component

## 1.6.12

### Patch Changes

- [[ref]]([ref]) [`731e99df8`]([ref]) Thanks a contributor! - Narrow type of `Params`, as its values cannot be numbers

- [[ref]]([ref]) [`c13775279`]([ref]) Thanks a contributor! - Fix astro preview not working on Windows

- [[ref]]([ref]) [`ca01a71eb`]([ref]) Thanks a contributor! - Refactor internal plugins code

- [[ref]]([ref]) [`57888e069`]([ref]) Thanks a contributor! - Fix linked Astro library style HMR

- [[ref]]([ref]) [`5e693c214`]([ref]) Thanks a contributor! - Prevent inlining SCSS partials in dev

- [[ref]]([ref]) [`1a3923da7`]([ref]) Thanks a contributor! - Optimize JSX import source detection

## 1.6.11

### Patch Changes

- [[ref]]([ref]) [`936c1e411`]([ref]) Thanks a contributor! - Add missing `fetchpriority` attribute to img, link, script and iframe elements

- [[ref]]([ref]) [`4b188132e`]([ref]) Thanks a contributor! - Correctly transform third-party JSX files

- [[ref]]([ref]) [`f5ed630bc`]([ref]) Thanks a contributor! - Use Vite's resolve to resolve paths for client:only

## 1.6.10

### Patch Changes

- [[ref]]([ref]) [`1ab505855`]([ref]) Thanks a contributor! - Fix regression with loading .ts in .mjs config

- [[ref]]([ref]) [`ff35b4759`]([ref]) Thanks a contributor! - Fix JSX tagging for anonymous higher-order components default export

- [[ref]]([ref]) [`b22ba1c03`]([ref]) Thanks a contributor! - Fix preview --host in Node.js 18

- [[ref]]([ref]) [`a9f7ff966`]([ref]) Thanks a contributor! - Prevent dev from crashing when there are errors in template

## 1.6.9

### Patch Changes

- [[ref]]([ref]) [`9f80a4046`]([ref]) Thanks a contributor! - Fix Code component usage in Vercel

- [[ref]]([ref]) [`3c5cb6948`]([ref]) Thanks a contributor! - Fix: [ref]

- [[ref]]([ref]) [`a278c7ae6`]([ref]) Thanks a contributor! - Restart dev server on package.json changes

- [[ref]]([ref]) [`40226dd14`]([ref]) Thanks a contributor! - Uses vite to load astro.config.ts files

## 1.6.8

### Patch Changes

- [[ref]]([ref]) [`f9104354b`]([ref]) Thanks a contributor! - Fix regression causing nested arrays in `getStaticPaths`'s return value to throw an error

- [[ref]]([ref]) [`f3181b5ad`]([ref]) Thanks a contributor! - Fix .html.astro file routing in dev

- [[ref]]([ref]) [`9eee0f016`]([ref]) Thanks a contributor! - Properly support trailingSlash: never with a base

- [[ref]]([ref]) [`3ae2a961b`]([ref]) Thanks a contributor! - Respect Vite user config for third-party packages config handling

- [[ref]]([ref]) [`bee8c14af`]([ref]) Thanks a contributor! - Prefer the `base` config rather than site config for creating URLs for links and scripts.

- [[ref]]([ref]) [`e385076ef`]([ref]) Thanks a contributor! - Upgrade `@astrojs/compiler`, fixes regression with `body` handling when `head` contains a Component node

## 1.6.7

### Patch Changes

- [[ref]]([ref]) [`b3d936ac2`]([ref]) Thanks a contributor! - Updated the CSS naming algorithm to prevent clashes

- [[ref]]([ref]) [`ae41f25e1`]([ref]) Thanks a contributor! - Consistent Markdown frontmatter typing (`MarkdownAstroData["frontmatter"]` in particular was `object` before)

## 1.6.6

### Patch Changes

- [[ref]]([ref]) [`a780f2595`]([ref]) Thanks a contributor! - Improved error messages descriptions and hints to be more informative

- [[ref]]([ref]) [`688f8e4bc`]([ref]) Thanks a contributor! - Allow dynamic segments in injected routes

- [[ref]]([ref]) [`7e19e8b30`]([ref]) Thanks a contributor! - Prevent jsx throws from hanging server

- [[ref]]([ref]) [`bcd0f8f8c`]([ref]) Thanks a contributor! - 404 when not using subpath for items in public in dev

  Previously if using a base like `base: '/subpath/` you could load things from the root, which would break in prod. Now you must include the subpath.

- [[ref]]([ref]) [`03a8f89d5`]([ref]) Thanks a contributor! - Upgrade `@astrojs/compiler` to latest

- [[ref]]([ref]) [`0dcdc6fb1`]([ref]) Thanks a contributor! - Update Astro language-server to 0.28.3

## 1.6.5

### Patch Changes

- [[ref]]([ref]) [`88c1bbe3a`]([ref]) Thanks a contributor! - Fix omitted island hydration scripts in slots

- [[ref]]([ref]) [`a79a37cad`]([ref]) Thanks a contributor! - Improve environment variable handling performance

## 1.6.4

### Patch Changes

- [[ref]]([ref]) [`b2b291d29`]([ref]) Thanks a contributor! - Handle base configuration in adapters

  This allows adapters to correctly handle `base` configuration. Internally Astro now matches routes when the URL includes the `base`.

  Adapters now also have access to the `removeBase` method which will remove the `base` from a pathname. This is useful to look up files for static assets.

- [[ref]]([ref]) [`97e2b6ad7`]([ref]) Thanks a contributor! - Changes slow astro cli imports to dynamic

- [[ref]]([ref]) [`4af4d8fa0`]([ref]) Thanks a contributor! - Prevent overcaching .astro HMR changes

- [[ref]]([ref]) [`f6add3924`]([ref]) Thanks a contributor! - Fixes regression with config file restarts

- [[ref]]([ref]) [`247eb7411`]([ref]) Thanks a contributor! - have not founded style when srcDir was root

## 1.6.3

### Patch Changes

- [[ref]]([ref]) [`c7b9b14a1`]([ref]) Thanks a contributor! - Surface astro.config errors to the user

- [[ref]]([ref]) [`0d27c4a2b`]([ref]) Thanks a contributor! - Fixed memleak caused by project dir names containing '.md' or '.mdx'

- [[ref]]([ref]) [`74759cf78`]([ref]) Thanks a contributor! - Allow 200 response for endpoints in build

- [[ref]]([ref]) [`126cd8e83`]([ref]) Thanks a contributor! - Include missing `class:list` within `HTMLAttributes` type

- [[ref]]([ref]) [`1cc067052`]([ref]) Thanks a contributor! - Refactor CSS preprocessing handling

- [[ref]]([ref]) [`c77a6cbe3`]([ref]) Thanks a contributor! - HMR - Improved error recovery

  This improves error recovery for HMR. Now when the dev server finds itself in an error state (because a route contained an error), it will recover from that state and refresh the page when the user has corrected the mistake.

## 1.6.2

### Patch Changes

- [[ref]]([ref]) [`7d678c9ed`]([ref]) Thanks a contributor! - Upgrade `@astrojs/compiler` to 0.29.x

- Updated dependencies [[`b6a478f37`]([ref])]:
  - @astrojs/webapi@1.1.1

## 1.6.1

### Patch Changes

- [[ref]]([ref]) [`7f8987085`]([ref]) Thanks a contributor! - Support rendering `@motionone/solid` components

- [[ref]]([ref]) [`26ff42905`]([ref]) Thanks a contributor! - Fix not included file extension in `url` metadata for newly added markdown files

- [[ref]]([ref]) [`8c83359e3`]([ref]) Thanks a contributor! - Fix missing types.d.ts in npm package

- [[ref]]([ref]) [`a609a8937`]([ref]) Thanks a contributor! - Upgrade Vite to 3.2

- [[ref]]([ref]) [`d64d5b9b5`]([ref]) Thanks a contributor! - Improve error messages related to CSS and compiler errors

- [[ref]]([ref]) [`a609a8937`]([ref]) Thanks a contributor! - Allow importing public files in SSR

## 1.6.0

### Minor Changes

- [[ref]]([ref]) [`0bf0758fb`]([ref]) Thanks a contributor! - Add `astro/types` entrypoint. These utilities can be used for common prop type patterns.

  ## `HTMLAttributes`

  If you would like to extend valid HTML attributes for a given HTML element, you may use the provided `HTMLAttributes` type—it accepts an element name and returns the valid HTML attributes for that element name.

  ```ts
  import { HTMLAttributes } from 'astro/types';
  interface Props extends HTMLAttributes<'a'> {
    myProp?: string;
  }
  ```

- [[ref]]([ref]) [`4a8a346ca`]([ref]) Thanks a contributor! - Add support for markdown files with the following extensions:
  - `.markdown`
  - `.mdown`
  - `.mkdn`
  - `.mkd`
  - `.mdwn`

- [[ref]]([ref]) [`ddf2f8390`]([ref]) Thanks a contributor! - Add support for `--base` CLI argument, which will override the [`base`](https://docs.astro.build/en/reference/configuration-reference/#base) set in your `astro.config.mjs` file.

  ```
  astro --site https://astro.build --base /docs
  ```

### Patch Changes

- [[ref]]([ref]) [`3d99fdd1e`]([ref]) Thanks a contributor! - Improve Astro libraries config handling

## 1.5.3

### Patch Changes

- [[ref]]([ref]) [`1c477dd8d`]([ref]) Thanks a contributor! - Fix `.css?raw` usage

- [[ref]]([ref]) [`1c477dd8d`]([ref]) Thanks a contributor! - Update `@astrojs/compiler` and use the new `resolvePath` option. This allows removing much of the runtime code, which should improve rendering performance for Astro and MDX pages.

- [[ref]]([ref]) [`8728ee0b9`]([ref]) Thanks a contributor! - `astro add` no longer automatically installs optional peer dependencies

## 1.5.2

### Patch Changes

- [[ref]]([ref]) [`430e0346c`]([ref]) Thanks a contributor! - Use `fs.promises.rm` to remove node deprecation warning

- [[ref]]([ref]) [`9745009ae`]([ref]) Thanks a contributor! - Fixes index page with build.format=file

- [[ref]]([ref]) [`500acb3c1`]([ref]) Thanks a contributor! - Throws when using Response.redirect in SSG mode

## 1.5.1

### Patch Changes

- [[ref]]([ref]) [`0edfdd325`]([ref]) Thanks a contributor! - Ensure CLI flags override function-style server config

- [[ref]]([ref]) [`ef0c54316`]([ref]) Thanks a contributor! - Support spread parameters for server endpoints

- [[ref]]([ref]) [`ddfbef5ac`]([ref]) Thanks a contributor! - Fix `astro add` trying to add lines from extended configurations when adding frameworks

- [[ref]]([ref]) [`6f9a88b31`]([ref]) Thanks a contributor! - Fix jsconfig.json aliases not working anymore after 1.5.0

- [[ref]]([ref]) [`90b715d5c`]([ref]) Thanks a contributor! - Fix Astro-in-MDX dashes in slot attr

- [[ref]]([ref]) [`f684e9d36`]([ref]) Thanks a contributor! - Separate type definitions for built-in HTML elements and custom elements. Helpful when implementing an "as" prop similar to [styled-components](https://styled-components.com/docs/api#as-polymorphic-prop).

- [[ref]]([ref]) [`ce01225a7`]([ref]) Thanks a contributor! - Fix types not working properly when using `moduleResolution: 'node16'`

- [[ref]]([ref]) [`5923dd77c`]([ref]) Thanks a contributor! - api routes: adding cookies to the response, also when returning a simple result

- [[ref]]([ref]) [`49a8d18b4`]([ref]) Thanks a contributor! - Fix `astro add` pnpm command

## 1.5.0

### Minor Changes

- [[ref]]([ref]) [`e55af8a23`]([ref]) Thanks a contributor! - # Adapter support for `astro preview`

  Adapters are now about to support the `astro preview` command via a new integration option. The Node.js adapter `@astrojs/node` is the first of the built-in adapters to gain support for this. What this means is that if you are using `@astrojs/node` you can new preview your SSR app by running:

  ```shell
  npm run preview
  ```

  ## Adapter API

  We will be updating the other first party Astro adapters to support preview over time. Adapters can opt-in to this feature by providing the `previewEntrypoint` via the `setAdapter` function in `astro:config:done` hook. The Node.js adapter's code looks like this:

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

- [[ref]]([ref]) [`ebd364e39`]([ref]) Thanks a contributor! - ## New properties for API routes

  In API routes, you can now get the `site`, `generator`, `url`, `clientAddress`, `props`, and `redirect` fields on the APIContext, which is the first parameter passed to an API route. This was done to make the APIContext more closely align with the `Astro` global in .astro pages.

  For example, here's how you might use the `clientAddress`, which is the user's IP address, to selectively allow users.

  ```js
  export function post({ clientAddress, request, redirect }) {
    if (!allowList.has(clientAddress)) {
      return redirect('/not-allowed');
    }
  }
  ```

  Check out the docs for more information on the newly available fields: https://docs.astro.build/en/core-concepts/endpoints/#server-endpoints-api-routes

- [[ref]]([ref]) [`0ea6187f9`]([ref]) Thanks a contributor! - Added support for updating TypeScript settings automatically when using `astro add`

  The `astro add` command will now automatically update your `tsconfig.json` with the proper TypeScript settings needed for the chosen frameworks.

  For instance, typing `astro add solid` will update your `tsconfig.json` with the following settings, per [Solid's TypeScript guide](https://www.solidjs.com/guides/typescript):

  ```json
  {
    "compilerOptions": {
      "jsx": "preserve",
      "jsxImportSource": "solid-js"
    }
  }
  ```

- [[ref]]([ref]) [`a5e3ecc80`]([ref]) Thanks a contributor! - - Added `isRestart` and `addWatchFile` to integration step `isRestart`.
  - Restart dev server automatically when tsconfig changes.

- [[ref]]([ref]) [`ebd364e39`]([ref]) Thanks a contributor! - ## Support passing a custom status code for Astro.redirect

  New in this minor is the ability to pass a status code to `Astro.redirect`. By default it uses `302` but now you can pass another code as the second argument:

  ```astro
  ---
  // This page was moved
  return Astro.redirect('/posts/new-post-name', 301);
  ---
  ```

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

### Patch Changes

- [[ref]]([ref]) [`baf88ee9e`]([ref]) Thanks a contributor! - Skip JSX tagging for export statements with source

- [[ref]]([ref]) [`44ea0c6d9`]([ref]) Thanks a contributor! - Upgrade Astro compiler to 0.27.1

- [[ref]]([ref]) [`f7fcdfe62`]([ref]) Thanks a contributor! - Support strict dependency install for libraries with JSX

- [[ref]]([ref]) [`1e2799243`]([ref]) Thanks a contributor! - Update Astro.cookies.set types to allow booleans and numbers

  Note that booleans and numbers were already allowed, they just were not allowed by the type definitions.

## 1.4.7

### Patch Changes

- [[ref]]([ref]) [`d7bfb144b`]([ref]) Thanks a contributor! - preventing multiple doctype injection into html documents

- [[ref]]([ref]) [`b1964e9e1`]([ref]) Thanks a contributor! - Shared state in Preact components with signals

  This makes it possible to share client state between Preact islands via signals.

  For example, you can create a signals in an Astro component and then pass it to multiple islands:

  ```astro
  ---
  // Component Imports
  import Counter from '../components/Counter';
  import { signal } from '@preact/signals';
  const count = signal(0);
  ---

  <Count count={count} />
  <Count count={count} />
  ```

- [[ref]]([ref]) [`38fdb4ca6`]([ref]) Thanks a contributor! - New algorithm for shorter CSS bundle names

## 1.4.6

### Patch Changes

- [[ref]]([ref]) [`ffbe4e71e`]([ref]) Thanks a contributor! - Fixes getViteConfig from astro/config

## 1.4.5

### Patch Changes

- [[ref]]([ref]) [`1f890b336`]([ref]) Thanks a contributor! - Ensure dynamic tags have their slot instructions yielded

- [[ref]]([ref]) [`61d26f335`]([ref]) Thanks a contributor! - Fix: import.meta.env.BASE_URL will be '/' in client loaded component on dev mode

- [[ref]]([ref]) [`c733d4fb8`]([ref]) Thanks a contributor! - Support Astro.slots.render for mdx

- [[ref]]([ref]) [`a6bb2694b`]([ref]) Thanks a contributor! - Refactor hydration path handling

- [[ref]]([ref]) [`4f73b98ae`]([ref]) Thanks a contributor! - Fixes a bug that logged route cache warnings in `astro dev`

- [[ref]]([ref]) [`37cb2fc02`]([ref]) Thanks a contributor! - fix object styles not escaped

- [[ref]]([ref]) [`8f9791d84`]([ref]) Thanks a contributor! - Upgrade Astro compiler to 0.26.0

## 1.4.4

### Patch Changes

- [[ref]]([ref]) [`e6a881081`]([ref]) Thanks a contributor! - Final perf fix from 1.3.0 regression

  A regression in rendering perf happened in 1.3.0. This is the final fix for the underlying issue.

## 1.4.3

### Patch Changes

- [[ref]]([ref]) [`ee8dd424f`]([ref]) Thanks a contributor! - Fix perf regression in SSR

- [[ref]]([ref]) [`5bcd76e3a`]([ref]) Thanks a contributor! - Refactor ViteConfigWithSSR type

## 1.4.2

### Patch Changes

- [[ref]]([ref]) [`9898088c0`]([ref]) Thanks a contributor! - Prevent hydration mismatch in streaming SSR

- [[ref]]([ref]) [`cf2bba1e4`]([ref]) Thanks a contributor! - Fix MDX error handling, preventing a memory leak

## 1.4.1

### Patch Changes

- [[ref]]([ref]) [`7690849a8`]([ref]) Thanks a contributor! - Fix module definition of Markdown and MDX files not being available outside Astro files

## 1.4.0

### Minor Changes

- [[ref]]([ref]) [`01c1aaa00`]([ref]) Thanks a contributor! - Order Astro styles last, to override imported styles

  This fixes CSS ordering so that imported styles are placed _higher_ than page/component level styles. This means that if you do:

  ```astro
  ---
  import '../styles/global.css';
  ---

  <style>
    body {
      background: limegreen;
    }
  </style>
  ```

  The `<style>` defined in this component will be placed _below_ the imported CSS. When compiled for production this will result in something like this:

  ```css
  /* /src/styles/global.css */
  body {
    background: blue;
  }

  /* /src/pages/index.astro */
  body:where(.astro-12345) {
    background: limegreen;
  }
  ```

  Given Astro's 0-specificity hashing, this change effectively makes it so that Astro styles "win" when they have the same specificity as global styles.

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

- [[ref]]([ref]) [`fd9d323a6`]([ref]) Thanks a contributor! - Support Vue JSX

- [[ref]]([ref]) [`ff7ba0ee0`]([ref]) Thanks a contributor! - Prevent multiple rendering of head content

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

- [[ref]]([ref]) [`87a7cf48e`]([ref]) Thanks a contributor! - Hoist hydration scripts out of slot templates

- Updated dependencies [[`812658ad2`]([ref]), [`812658ad2`]([ref])]:
  - @astrojs/markdown-remark@1.1.3
  - @astrojs/telemetry@1.0.1

## 1.3.1

### Patch Changes

- [[ref]]([ref]) [`42fe8e0c7`]([ref]) Thanks a contributor! - use const instead of let for define:vars

- [[ref]]([ref]) [`90c207299`]([ref]) Thanks a contributor! - add warning for post routes called when output is not server

- [[ref]]([ref]) [`49ca9e129`]([ref]) Thanks a contributor! - Fix TS errors when not using skipLibCheck

- [[ref]]([ref]) [`3389f0ce9`]([ref]) Thanks a contributor! - Prevent the root folder from being deleted during the build

- [[ref]]([ref]) [`4b092269c`]([ref]) Thanks a contributor! - copy assets even if outDir is out of process.cwd()

- [[ref]]([ref]) [`ee5fdeffd`]([ref]) Thanks a contributor! - append .html to the file URL in case build.format says file

- [[ref]]([ref]) [`03e8b750a`]([ref]) Thanks a contributor! - check if class:list's value is defined before converting

- [[ref]]([ref]) [`83ed1cc1f`]([ref]) Thanks a contributor! - Prevent /undefined catch-all routes in dev

- [[ref]]([ref]) [`6a1a17dd2`]([ref]) Thanks a contributor! - Allow HMR for internal e2e tests

- [[ref]]([ref]) [`17dbc6701`]([ref]) Thanks a contributor! - Fix slashes for paths containing non-ASCII characters on Windows

- [[ref]]([ref]) [`edb7bead6`]([ref]) Thanks a contributor! - add support for changing mode via CLI

- [[ref]]([ref]) [`b99f9902b`]([ref]) Thanks a contributor! - remove all the ssr generated folders in static build if only empty

- Updated dependencies [[`5e4c5252b`]([ref])]:
  - @astrojs/webapi@1.1.0

## 1.3.0

### Minor Changes

- [[ref]]([ref]) [`b0cc93996`]([ref]) Thanks a contributor! - Adds a new "astro:build:generated" hook that runs after SSG builds finish but **before** build artifacts are cleaned up. This is a very specific use case, "astro:build:done" is probably what you're looking for.

- [[ref]]([ref]) [`a961aa3c2`]([ref]) Thanks a contributor! - astro-island now correctly passes Uint8Array/Uint16Array/Uint32Array

- [[ref]]([ref]) [`73f215df7`]([ref]) Thanks a contributor! - Allows Responses to be passed to set:html

  This expands the abilities of `set:html` to ultimate service this use-case:

  ```astro
  <div set:html={fetch('/legacy-post.html')} />
  ```

  This means you can take a legacy app that has been statically generated to HTML and directly consume that HTML within your templates. As is always the case with `set:html`, this should only be used on trusted content.

  To make this possible, you can also pass several other types into `set:html` now:
  - `Response` objects, since that is what fetch() returns:
    ```astro
    <div
      set:html={
        new Response('<span>Hello world</span>', {
          headers: { 'content-type': 'text/html' },
        })
      }
    />
    ```
  - `ReadableStream`s:
    ```astro
    <div
      set:html={
        new ReadableStream({
          start(controller) {
            controller.enqueue(`<span>read me</span>`);
            controller.close();
          },
        })
      }
    />
    ```
  - `AsyncIterable`s:
    ```astro
    <div
      set:html={(async function* () {
        for await (const num of [1, 2, 3, 4, 5]) {
          yield `<li>${num}</li>`;
        }
      })()}
    />
    ```
  - `Iterable`s (non-async):
    ```astro
    <div
      set:html={(function* () {
        for (const num of [1, 2, 3, 4, 5]) {
          yield `<li>${num}</li>`;
        }
      })()}
    />
    ```

### Patch Changes

- [[ref]]([ref]) [`29b29e6a8`]([ref]) Thanks a contributor! - Update vite-jsx-plugin for jsx export

- [[ref]]([ref]) [`baae1b3fd`]([ref]) Thanks a contributor! - Update `astro check` to latest version of the language server

- [[ref]]([ref]) [`a0619f086`]([ref]) Thanks a contributor! - Refactor server url logs

## 1.2.8

### Patch Changes

- [[ref]]([ref]) [`be9eaa069`]([ref]) Thanks a contributor! - Allow override `vite.build.target`

- [[ref]]([ref]) [`a49bc2f02`]([ref]) Thanks a contributor! - fix parsing integration names with astro add command

- [[ref]]([ref]) [`518e8f7e2`]([ref]) Thanks a contributor! - Allow passing promises to set:html

- [[ref]]([ref]) [`44fa37818`]([ref]) Thanks a contributor! - Remove explicit `Transfer-Encoding: chunked` header from streaming responses

- [[ref]]([ref]) [`f53d97d56`]([ref]) Thanks a contributor! - replaces hard-coded `minify` values with `vite.build.minify`

- Updated dependencies [[`df54595a8`]([ref])]:
  - @astrojs/markdown-remark@1.1.2

## 1.2.7

### Patch Changes

- [[ref]]([ref]) [`cf5ed5f3a`]([ref]) Thanks a contributor! - Update Vite 3.1.3

- [[ref]]([ref]) [`8f9463e07`]([ref]) Thanks a contributor! - Fixes client:only CSS in Svelte components

## 1.2.6

### Patch Changes

- [[ref]]([ref]) [`f3a81d82f`]([ref]) Thanks a contributor! - Internal refactor

## 1.2.5

### Patch Changes

- [[ref]]([ref]) [`9a59e24e0`]([ref]) Thanks a contributor! - Ensure before-hydration is only loaded when used

- [[ref]]([ref]) [`fc885eaea`]([ref]) Thanks a contributor! - Read jsxImportSource from tsconfig

## 1.2.4

### Patch Changes

- [[ref]]([ref]) [`13ca686ea`]([ref]) Thanks a contributor! - Handle builds with outDir outside of current working directory

- [[ref]]([ref]) [`c5e134d03`]([ref]) Thanks a contributor! - Fix console.error filtering

- [[ref]]([ref]) [`cf8a7e933`]([ref]) Thanks a contributor! - Allow file uploads in dev server

- [[ref]]([ref]) [`1bedb9427`]([ref]) Thanks a contributor! - Support Vite 3.1

- [[ref]]([ref]) [`f1efd88dd`]([ref]) Thanks a contributor! - Upgrade to Vite 3.1

- [[ref]]([ref]) [`005d5bacd`]([ref]) Thanks a contributor! - Allow custom 404 route to handle API route missing methods

## 1.2.3

### Patch Changes

- [[ref]]([ref]) [`6efafa4b0`]([ref]) Thanks a contributor! - Use import order to sort CSS in the build

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`5b6173fd0`]([ref]) Thanks a contributor! - Properly show an error message when a renderer is not properly configured

- [[ref]]([ref]) [`0dba3b6f3`]([ref]) Thanks a contributor! - Makes the dev server more resilient to crashes

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`d28f7013c`]([ref]) Thanks a contributor! - Fix: [astro add] Apply fetch polyfill before running

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`d1e695914`]([ref]) Thanks a contributor! - astro add - move configuration updates to final step

- [[ref]]([ref]) [`255636cc7`]([ref]) Thanks a contributor! - Allow specifying custom encoding when using a non-html route. Only option before was 'utf-8' and now that is just the default.

- [[ref]]([ref]) [`c706d845e`]([ref]) Thanks a contributor! - Restart dev server when config file is added, updated, or removed

### Patch Changes

- [[ref]]([ref]) [`b85d05a84`]([ref]) Thanks a contributor! - Fix missing CSS in client:only in child packages

## 1.1.8

### Patch Changes

- [[ref]]([ref]) [`63e49c3b6`]([ref]) Thanks a contributor! - Prevent locking up when encountering invalid CSS

- [[ref]]([ref]) [`919df13b9`]([ref]) Thanks a contributor! - Fixes regression introduced in [[ref]]([ref]) with better cyclic reference detection

- [[ref]]([ref]) [`cc242d3af`]([ref]) Thanks a contributor! - Fix `tsc` compilation errors when `skipLibCheck` wasn't enabled

- [[ref]]([ref]) [`9290b2414`]([ref]) Thanks a contributor! - Fix framework components on Vercel Edge

- [[ref]]([ref]) [`f27ca6ab3`]([ref]) Thanks a contributor! - Fix client-side scripts reloads on dev server in windows

## 1.1.7

### Patch Changes

- [[ref]]([ref]) [`98f242cdc`]([ref]) Thanks a contributor! - Add cyclic ref detection when serializing props

- [[ref]]([ref]) [`6d845c353`]([ref]) Thanks a contributor! - Fix bug with using `assert` as import identifier

- [[ref]]([ref]) [`d31e72c3b`]([ref]) Thanks a contributor! - Fix for components, declared with JSXMemberExpression nodes, that failed to hydrate due to incomplete 'component-export' metadata

## 1.1.6

### Patch Changes

- [[ref]]([ref]) [`eb1862b4e`]([ref]) Thanks a contributor! - Improve third-party Astro package support

- [[ref]]([ref]) [`307b7b97c`]([ref]) Thanks a contributor! - Remove regression when there is duplicate client/server CSS

- [[ref]]([ref]) [`29a5fdc15`]([ref]) Thanks a contributor! - Correctly escape paths in file names

- [[ref]]([ref]) [`0068afb87`]([ref]) Thanks a contributor! - Ensure SSR module is loaded before testing if it's CSS in dev

## 1.1.5

### Patch Changes

- [[ref]]([ref]) [`36dee7169`]([ref]) Thanks a contributor! - Fix error when no JSX renderer configured

## 1.1.4

### Patch Changes

- [[ref]]([ref]) [`16814dc71`]([ref]) Thanks a contributor! - Move ast-types as dev dependency

- [[ref]]([ref]) [`f018e365c`]([ref]) Thanks a contributor! - Add docs link to "missing adapter" error msg

## 1.1.3

### Patch Changes

- [[ref]]([ref]) [`b92c24f40`]([ref]) Thanks a contributor! - Update `astro add` to list official integrations & adapters with same organisation we use in docs

* [[ref]]([ref]) [`9ad307a9f`]([ref]) Thanks a contributor! - Remove unused CSS for `client:load` components

## 1.1.2

### Patch Changes

- [[ref]]([ref]) [`a2e8e76c3`]([ref]) Thanks a contributor! - Upgraded Shiki to v0.11.1

- [[ref]]([ref]) [`2d2e38e47`]([ref]) Thanks a contributor! - Remove hardcoded Vite middleware handling

- [[ref]]([ref]) [`2f05f5d30`]([ref]) Thanks a contributor! - Include trailingSlash in astro:build:done hook

  This change ensures that the `pages` provided in the `astro:build:done` hook conform to the `trailingSlash` and `build.format` configs.

- [[ref]]([ref]) [`046bfd908`]([ref]) Thanks a contributor! - Skip clean SSR output if page generation fails

- [[ref]]([ref]) [`bb71be78d`]([ref]) Thanks a contributor! - Update "Add an Adapter" help heading to "Add an SSR Adapter"

- [[ref]]([ref]) [`69b640b87`]([ref]) Thanks a contributor! - Fix "failed to load for SSR" on styles when using tailwind

- [[ref]]([ref]) [`ca28d7578`]([ref]) Thanks a contributor! - Add missing `slot` attributes to SVG definitions

- [[ref]]([ref]) [`d431fbe4e`]([ref]) - fix import in the config type declarations

- Updated dependencies [[`a2e8e76c3`]([ref])]:
  - @astrojs/markdown-remark@1.1.1

## 1.1.1

### Patch Changes

- [[ref]]([ref]) [`4e1af3f0e`]([ref]) Thanks a contributor! - Fix `import-meta.d.ts` not being included in the npm package

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`cd154e447`]([ref]) Thanks a contributor! - Make Astro.url match the build.format configuration during the build

* [[ref]]([ref]) [`d4cd7a59f`]([ref]) Thanks a contributor! - Update Markdown type signature to match new markdown plugin,and update top-level layout props for better alignment

- [[ref]]([ref]) [`ac0321824`]([ref]) Thanks a contributor! - Add "extends" to markdown plugin config to preserve Astro defaults

* [[ref]]([ref]) [`839097c84`]([ref]) Thanks a contributor! - Makes remark-rehype options available in astro.config.mjs

- [[ref]]([ref]) [`fcc36ac90`]([ref]) Thanks a contributor! - Make type definitions available through package.json exports

### Patch Changes

- [[ref]]([ref]) [`9874c7bf4`]([ref]) Thanks a contributor! - Update `astro check` to use latest version of the Astro language server

* [[ref]]([ref]) [`77ce6be30`]([ref]) Thanks a contributor! - Add tsconfig templates for users to extend from

- [[ref]]([ref]) [`1f42c0791`]([ref]) Thanks a contributor! - Fix `tsc` not being able to find Vite's import.meta types on Linux

* [[ref]]([ref]) [`78e06c8ec`]([ref]) Thanks a contributor! - Production build logging - Only log `[code].html` instead of `[code]/index.html` for 404 and 500 routes

* Updated dependencies [[`ac0321824`]([ref]), [`839097c84`]([ref])]:
  - @astrojs/markdown-remark@1.1.0

## 1.1.0-next.0

### Minor Changes

- [[ref]]([ref]) [`cd154e447`]([ref]) Thanks a contributor! - Make Astro.url match the build.format configuration during the build

* [[ref]]([ref]) [`d4cd7a59f`]([ref]) Thanks a contributor! - Update Markdown type signature to match new markdown plugin,and update top-level layout props for better alignment

- [[ref]]([ref]) [`ac0321824`]([ref]) Thanks a contributor! - Add "extends" to markdown plugin config to preserve Astro defaults

* [[ref]]([ref]) [`839097c84`]([ref]) Thanks a contributor! - Makes remark-rehype options available in astro.config.mjs

- [[ref]]([ref]) [`fcc36ac90`]([ref]) Thanks a contributor! - Make type definitions available through package.json exports

### Patch Changes

- [[ref]]([ref]) [`77ce6be30`]([ref]) Thanks a contributor! - Add tsconfig templates for users to extend from

- Updated dependencies [[`ac0321824`]([ref]), [`839097c84`]([ref])]:
  - @astrojs/markdown-remark@1.1.0-next.0

## 1.0.9

### Patch Changes

- [[ref]]([ref]) [`9490f0e22`]([ref]) Thanks a contributor! - Include styles imported by hoisted scripts

* [[ref]]([ref]) [`8a2d6958f`]([ref]) Thanks a contributor! - Fix load `base` option in build

- [[ref]]([ref]) [`a38a56829`]([ref]) Thanks a contributor! - Bump @astrojs/compiler dependency

* [[ref]]([ref]) [`467108730`]([ref]) Thanks a contributor! - Remove optional chaining in astro-island

- [[ref]]([ref]) [`78334b976`]([ref]) Thanks a contributor! - Fixes regression with JSX in Solid library

* [[ref]]([ref]) [`aa555932b`]([ref]) Thanks a contributor! - Support `vite.build.cssCodeSplit: false` option

- [[ref]]([ref]) [`85646918a`]([ref]) Thanks a contributor! - Refactor CSS preprocess and deps HMR

* [[ref]]([ref]) [`47e71ae8f`]([ref]) Thanks a contributor! - Added an error message when the second argument of Astro.slots.render is not an array

## 1.0.8

### Patch Changes

- [[ref]]([ref]) [`baa2ddd01`]([ref]) Thanks a contributor! - Warn hydration directive for Astro components in JSX

* [[ref]]([ref]) [`b2e976f39`]([ref]) Thanks a contributor! - Fix config types to allow falsy values in integrations list, to match docs

- [[ref]]([ref]) [`8164fa6f1`]([ref]) Thanks a contributor! - Fix warning when using hooks inside the react components not exported as a function declaration

* [[ref]]([ref]) [`df4e99928`]([ref]) Thanks a contributor! - Add "waiting for X integration" log for long-running integration hooks

- [[ref]]([ref]) [`dc42f2c00`]([ref]) Thanks a contributor! - astro add - Fix third-party npm orgs, i.e. `@example/integration`

* [[ref]]([ref]) [`ca0c7e8b8`]([ref]) Thanks a contributor! - Allow arbitrary strings on the target attribute

- [[ref]]([ref]) [`27ac6a03a`]([ref]) Thanks a contributor! - Deterministic CSS ordering

  This makes our CSS link order deterministic. It uses CSS depth; that is how deeply a module import the CSS comes from, in order to determine which CSS is page-level vs. component-level CSS.

  This is intended to match dev ordering where, because we do not bundle, the page-level CSS always comes after component-level.

* [[ref]]([ref]) [`f40065f51`]([ref]) Thanks a contributor! - Ensure index pages are generated on paginated results

## 1.0.7

### Patch Changes

- [[ref]]([ref]) [`39088e11d`]([ref]) Thanks a contributor! - Bump Vite to 3.0.9

* [[ref]]([ref]) [`aa5118e85`]([ref]) Thanks a contributor! - Allow user config to set `markdown.drafts` option

- [[ref]]([ref]) [`500332a42`]([ref]) Thanks a contributor! - Refactor static build config merge

* [[ref]]([ref]) [`77b068086`]([ref]) Thanks a contributor! - Preserve all error stack lines

- [[ref]]([ref]) [`a70f69a06`]([ref]) Thanks a contributor! - Refactor JSX build plugin, improve performance

* [[ref]]([ref]) [`beed20be4`]([ref]) Thanks a contributor! - Provide correct MIME type for dynamic endpoint routes in dev

- [[ref]]([ref]) [`5e82f6c24`]([ref]) Thanks a contributor! - Fixes race condition between directives being defined

## 1.0.6

### Patch Changes

- [[ref]]([ref]) [`45fdbc465`]([ref]) Thanks a contributor! - Use TextEncoder instead of Buffer.byteLength() for Deno compatibility

* [[ref]]([ref]) [`b55f76c1c`]([ref]) Thanks a contributor! - Fix double injecting of head content in md pages

- [[ref]]([ref]) [`0274b8d47`]([ref]) Thanks a contributor! - Updates routing logic to allow multiple routes to match the same URL in SSR

* [[ref]]([ref]) [`166b3b8a5`]([ref]) Thanks a contributor! - Fix MDXLayoutProps type signature for linting

## 1.0.5

### Patch Changes

- [[ref]]([ref]) [`1d3a0a16f`]([ref]) Thanks a contributor! - Revert "Ensure hydration scripts inside of slots render ASAP ([ref])" to fix Svelte integration bug

* [[ref]]([ref]) [`73f367c77`]([ref]) Thanks a contributor! - Prevent preview if 'output: server' is configured

## 1.0.4

### Patch Changes

- [[ref]]([ref]) [`f7afdb889`]([ref]) Thanks a contributor! - Align MD with MDX on layout props and "glob" import results:
  - Add `Content` to MDX
  - Add `file` and `url` to MDX frontmatter (layout import only)
  - Update glob types to reflect differences (lack of `rawContent` and `compiledContent`)

* [[ref]]([ref]) [`8f845ca95`]([ref]) Thanks a contributor! - Prevents automatic trailingSlash appending on getStaticPaths produced pages

- [[ref]]([ref]) [`c21810068`]([ref]) Thanks a contributor! - Ensure hydration scripts inside of slots render ASAP

* [[ref]]([ref]) [`c0992e1fe`]([ref]) Thanks a contributor! - Fix bug where Astro's server runtime would end up in the browser

- [[ref]]([ref]) [`24d2f7a6e`]([ref]) Thanks a contributor! - Properly handle hydration for namespaced components

* [[ref]]([ref]) [`3ca905174`]([ref]) Thanks a contributor! - [astro add] Set `output: 'server'` when adding adapter

## 1.0.3

### Patch Changes

- [[ref]]([ref]) [`a9baa45af`]([ref]) Thanks a contributor! - Fix Astro client scripts sourcemap 404

* [[ref]]([ref]) [`42fd6936c`]([ref]) Thanks a contributor! - Handle "not found" imports without throwing an "Invalid URL" error

- [[ref]]([ref]) [`0022f46b5`]([ref]) Thanks a contributor! - Fix build output adding `/index.html` at the end of endpoints route

* [[ref]]([ref]) [`7127b1bb3`]([ref]) Thanks a contributor! - Make third-party integration names nicer when using `astro add`

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`714a8399e`]([ref]) Thanks a contributor! - Return 404 status code for 404.astro in SSR

* [[ref]]([ref]) [`561a34d91`]([ref]) Thanks a contributor! - Properly invalidate Astro modules when a child script updates in HMR

- [[ref]]([ref]) [`c38e7f189`]([ref]) Thanks a contributor! - Remove dev server during build

* [[ref]]([ref]) [`f8e385339`]([ref]) Thanks a contributor! - Bump Vite to 3.0.5

- [[ref]]([ref]) [`e918b3883`]([ref]) Thanks a contributor! - `astro add` now supports `-y`

## 1.0.1

### Patch Changes

- [`3a7f2385e`]([ref]) Thanks a contributor! - Add rawContent and compiledContent to MD layout props

## 1.0.0

> Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

> **Note**
> If you need help migrating an existing Astro project to the new Astro v1.0, check out our updated [Migration Guide](https://docs.astro.build/en/migrate/) and [full documentation website](https://docs.astro.build/).
