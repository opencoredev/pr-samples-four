# @astrojs/solid-js

## 7.0.2

### Patch Changes

- [[ref]]([ref]) [`5462b81`]([ref]) Thanks a contributor! - Fixes a build crash when a Solid island imports a package that ships pre-compiled browser artifacts via the `exports.solid` condition (e.g. `@kobalte/core`). Solid ecosystem packages are now bundled in non-client environments so that Vite resolves the correct export condition during prerendering.

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`0142964`]([ref]) Thanks a contributor! - Fix `@astrojs/solid-js` incorrectly claiming Svelte 5 components compiled with the newer `$$renderer` prop (instead of the legacy `$$payload`). Projects mixing Solid and Svelte could see Svelte components silently rendered as empty strings by the Solid renderer.

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

### Minor Changes

- [[ref]]([ref]) [`4585fe5`]([ref]) Thanks a contributor! - Replaces the import entrypoint of `getContainerRenderer()`

  A new `container-renderer` entrypoint exporting `getContainerRenderer()` has been added to the following integrations: React, Preact, Svelte, SolidJS, Vue, and MDX. This prevents bundlers from trying to bundle unrelated exports from the package root when only the Container API is used.

  If you are using the Container API, update your import statements to use the new entrypoint. The following example updates the `getContainerRenderer()` import for React:

  ```diff
  - import { getContainerRenderer } from '@astrojs/react';
  + import { getContainerRenderer } from '@astrojs/react/container-renderer';
  ```

  Importing `getContainerRenderer()` from the package root still works, but is now deprecated and logs a warning.

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 7.0.0-beta.2

### Minor Changes

- [[ref]]([ref]) [`4585fe5`]([ref]) Thanks a contributor! - Replaces the import entrypoint of `getContainerRenderer()`

  A new `container-renderer` entrypoint exporting `getContainerRenderer()` has been added to the following integrations: React, Preact, Svelte, SolidJS, Vue, and MDX. This prevents bundlers from trying to bundle unrelated exports from the package root when only the Container API is used.

  If you are using the Container API, update your import statements to use the new entrypoint. The following example updates the `getContainerRenderer()` import for React:

  ```diff
  - import { getContainerRenderer } from '@astrojs/react';
  + import { getContainerRenderer } from '@astrojs/react/container-renderer';
  ```

  Importing `getContainerRenderer()` from the package root still works, but is now deprecated and logs a warning.

## 7.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 7.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 6.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 6.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 6.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

## 5.1.3

### Patch Changes

- [[ref]]([ref]) [`3d55c5d`]([ref]) Thanks a contributor! - Adds support for client hydration in `getContainerRenderer()`

  The `getContainerRenderer()` function is exported by Astro framework integrations to simplify the process of rendering framework components when using the experimental Container API inside a Vite or Vitest environment. This update adds the client hydration entrypoint to the returned object, enabling client-side interactivity for components rendered using this function. Previously this required users to manually call `container.addClientRenderer()` with the appropriate client renderer entrypoint.

  See [the `container-with-vitest` demo](https://code.example.com/withastro/astro/blob/main/examples/container-with-vitest/test/ReactWrapper.test.ts) for a usage example, and [the Container API documentation](https://docs.astro.build/en/reference/container-reference/#renderers-option) for more information on using framework components with the experimental Container API.

## 5.1.2

### Patch Changes

- [[ref]]([ref]) [`e3175d9`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 5.1.1

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 5.1.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

## 5.0.10

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 5.0.9

### Patch Changes

- [[ref]]([ref]) [`5dd2d3f`]([ref]) Thanks a contributor! - Removes unused code

## 5.0.8

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

## 5.0.7

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 5.0.6

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

## 5.0.5

### Patch Changes

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

## 5.0.4

### Patch Changes

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

## 5.0.3

### Patch Changes

- [[ref]]([ref]) [`ea603ae`]([ref]) Thanks a contributor! - Adds a warning message when multiple JSX-based UI frameworks are being used without either the `include` or `exclude` property being set on the integration.

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`c7642fb`]([ref]) Thanks a contributor! - Adds the client entrypoint to `optimizeDeps.include`

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates Vite dependency to v6 to match Astro v5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates vite-plugin-solid to handle Vite 6

## 5.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates Vite dependency to v6 to match Astro v5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates vite-plugin-solid to handle Vite 6

## 4.4.4

### Patch Changes

- [[ref]]([ref]) [`8a46e80`]([ref]) Thanks a contributor! - Resolve `vite` peer dependency problem for strict package managers like **Yarn in PnP mode**.

## 4.4.3

### Patch Changes

- [[ref]]([ref]) [`9fc2ab8`]([ref]) Thanks a contributor! - Handles checking Svelte 5 component functions to avoid processing them as Solid components

## 4.4.2

### Patch Changes

- [[ref]]([ref]) [`082f450`]([ref]) Thanks a contributor! - Fix view transition state persistence

## 4.4.1

### Patch Changes

- [[ref]]([ref]) [`7adb350`]([ref]) Thanks a contributor! - Prevents throwing errors when checking if a component is a Solid component in runtime

## 4.4.0

### Minor Changes

- [[ref]]([ref]) [`4385bf7`]([ref]) Thanks a contributor! - Adds a new function called `addServerRenderer` to the Container API. Use this function to manually store renderers inside the instance of your container.

  This new function should be preferred when using the Container API in environments like on-demand pages:

  ```ts
  import type { APIRoute } from 'astro';
  import { experimental_AstroContainer } from 'astro/container';
  import reactRenderer from '@astrojs/react/server.js';
  import vueRenderer from '@astrojs/vue/server.js';
  import ReactComponent from '../components/button.jsx';
  import VueComponent from '../components/button.vue';

  // MDX runtime is contained inside the Astro core
  import mdxRenderer from 'astro/jsx/server.js';

  // In case you need to import a custom renderer
  import customRenderer from '../renderers/customRenderer.js';

  export const GET: APIRoute = async (ctx) => {
    const container = await experimental_AstroContainer.create();
    container.addServerRenderer({ renderer: reactRenderer });
    container.addServerRenderer({ renderer: vueRenderer });
    container.addServerRenderer({ renderer: customRenderer });
    // You can pass a custom name too
    container.addServerRenderer({
      name: 'customRenderer',
      renderer: customRenderer,
    });
    const vueComponent = await container.renderToString(VueComponent);
    return await container.renderToResponse(Component);
  };
  ```

## 4.3.0

### Minor Changes

- [[ref]]([ref]) [`803dd80`]([ref]) Thanks a contributor! - The integration now exposes a function called `getContainerRenderer`, that can be used inside the Container APIs to load the relative renderer.

  ```js
  import { experimental_AstroContainer as AstroContainer } from 'astro/container';
  import ReactWrapper from '../src/components/ReactWrapper.astro';
  import { loadRenderers } from 'astro:container';
  import { getContainerRenderer } from '@astrojs/react';

  test('ReactWrapper with react renderer', async () => {
    const renderers = await loadRenderers([getContainerRenderer()]);
    const container = await AstroContainer.create({
      renderers,
    });
    const result = await container.renderToString(ReactWrapper);

    expect(result).toContain('Counter');
    expect(result).toContain('Count: <!-- -->5');
  });
  ```

## 4.2.0

### Minor Changes

- [[ref]]([ref]) [`7179930`]([ref]) Thanks a contributor! - Adds a `devtools` option

  You can enable the [official Solid Devtools](https://github.com/thetarnav/solid-devtools) while working in development mode by setting `devtools: true` in your `solid()` integration config and adding `solid-devtools` to your project dependencies:

  ```bash
  npm install solid-devtools
  # yarn add solid-devtools
  # pnpm add solid-devtools
  ```

  ```js
  import { defineConfig } from 'astro/config';
  import solid from '@astrojs/solid-js';

  export default defineConfig({
    integrations: [solid({ devtools: true })],
  });
  ```

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`2e4d110a876efc4ddcdeda403259317d1cbb742d`]([ref]) Thanks a contributor! - Upgrades `vite-plugin-solid` to `^2.8.0`

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`37021044dd4382a9b214f89b7c221bf1c93f3e7d`]([ref]) Thanks a contributor! - Render SolidJS components using [`renderToStringAsync`](https://www.solidjs.com/docs/latest#rendertostringasync).

  This changes the renderer of SolidJS components from `renderToString` to `renderToStringAsync`. It also injects the actual SolidJS hydration script generated by [`generateHydrationScript`](https://www.solidjs.com/guides/server#hydration-script), so that [`Suspense`](https://www.solidjs.com/docs/latest#suspense), [`ErrorBoundary`](https://www.solidjs.com/docs/latest#errorboundary) and similar components can be hydrated correctly.

  The server render phase will now wait for Suspense boundaries to resolve instead of always rendering the Suspense fallback.

  If you use the APIs [`createResource`](https://www.solidjs.com/docs/latest#createresource) or [`lazy`](https://www.solidjs.com/docs/latest#lazy), their functionalities will now be executed on the server side, not just the client side.

  This increases the flexibility of the SolidJS integration. Server-side components can now safely fetch remote data, call async Astro server functions like `getImage()` or load other components dynamically. Even server-only components that do not hydrate in the browser will benefit.

  It is very unlikely that a server-only component would have used the Suspense feature until now, so this should not be a breaking change for server-only components.

  This could be a breaking change for components that meet the following conditions:
  - The component uses Suspense APIs like `Suspense`, `lazy` or `createResource`, and
  - The component is mounted using a _hydrating_ directive:
    - `client:load`
    - `client:idle`
    - `client:visible`
    - `client:media`

  These components will now first try to resolve the Suspense boundaries on the server side instead of the client side.

  If you do not want Suspense boundaries to be resolved on the server (for example, if you are using createResource to do an HTTP fetch that relies on a browser-side cookie), you may consider:
  - changing the template directive to `client:only` to skip server side rendering completely
  - use APIs like [isServer](https://www.solidjs.com/docs/latest/api#isserver) or `onMount()` to detect server mode and render a server fallback without using Suspense.

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`72b26daf694b213918f02d0fcbf90ab5b7ebc31f`]([ref]) Thanks a contributor! - Improves compatibility with the [Qwik adapter](https://github.com/QwikDev/astro)

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`a525d5db1`]([ref]) Thanks a contributor! - Fix hydration in Solid renderer

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`519a1c4e8`]([ref]) Thanks a contributor! - New `include` and `exclude` config options

  The Solid integration now has new `include` and `exclude` config options. Use these if you want to use Solid alongside another JSX framework; include specifies files to be compiled for Solid and `exclude` does the opposite.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Automatically unmount islands when `astro:unmount` is fired

## 3.0.0-rc.4

### Patch Changes

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Automatically unmount islands when `astro:unmount` is fired

## 3.0.0-rc.3

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

## 3.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`5b4b78245`]([ref]) Thanks a contributor! - Update `babel-preset-solid` dependency to `^1.7.7`

## 3.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`519a1c4e8`]([ref]) Thanks a contributor! - New `include` and `exclude` config options

  The Solid integration now has new `include` and `exclude` config options. Use these if you want to use Solid alongside another JSX framework; include specifies files to be compiled for Solid and `exclude` does the opposite.

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 2.2.1

### Patch Changes

- [[ref]]([ref]) [`5b4b78245`]([ref]) Thanks a contributor! - Update `babel-preset-solid` dependency to `^1.7.7`

## 2.2.0

### Minor Changes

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

- [[ref]]([ref]) [`2994bc52d`]([ref]) Thanks a contributor! - Always build edge/worker runtime with Vite `webworker` SSR target

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`b6797fc85`]([ref]) Thanks a contributor! - Allow Solid ecosystem packages to not need special export map configuration. By default Solid is now treated as an external package in SSR, so any other dependent packages will receive the same instance.

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`8c80e78dd`]([ref]) Thanks a contributor! - Bump vitefu for peerDep warning with Vite 4

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`1c7eef308`]([ref]) Thanks a contributor! - Update READMEs for consistency

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

</details>

## 1.2.3

### Patch Changes

- [[ref]]([ref]) [`3ae2a961b`]([ref]) Thanks a contributor! - Respect Vite user config for third-party packages config handling

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`c98c5aa0a`]([ref]) Thanks a contributor! - Improve third-party solid packages config handling

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`0173c2b2d`]([ref]) Thanks a contributor! - Suppress warnings for dependency crawling

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`f7fcdfe62`]([ref]) Thanks a contributor! - Auto ssr.noExternal solidjs dependencies

## 1.1.1

### Patch Changes

- [[ref]]([ref]) [`2dc582ac5`]([ref]) Thanks a contributor! - adjusting the build settings for cloudflare (reverting back to platform browser over neutral)
  adjusting the ssr settings for solidjs (to build for node)

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`824a2addd`]([ref]) Thanks a contributor! - Update solid to 1.5

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`31f9c0bf0`]([ref]) Thanks a contributor! - Roll back supported Node engines

## 0.4.0

### Minor Changes

- [[ref]]([ref]) [`b48767985`]([ref]) Thanks a contributor! - Rollback supported `node@16` version. Minimum versions are now `node@14.20.0` or `node@16.14.0`.

## 0.3.1

### Patch Changes

- [[ref]]([ref]) [`bf5d1cc1e`]([ref]) Thanks a contributor! - Integration README fixes

## 0.3.0

### Minor Changes

- [[ref]]([ref]) [`1cc5b7890`]([ref]) Thanks a contributor! - Update supported `node` versions. Minimum versions are now `node@14.20.0` or `node@16.16.0`.

## 0.2.1

### Patch Changes

- [[ref]]([ref]) [`b012ee55`]([ref]) Thanks a contributor! - [astro add] Support adapters and third party packages

* [`515e8765`]([ref]) Thanks a contributor! - Update peerDependencies to "solid@^1.4.3"

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`7373d61c`]([ref]) Thanks a contributor! - Add support for passing named slots from `.astro` => framework components.

  Each `slot` is be passed as a top-level prop. For example:

  ```jsx
  // From .astro
  <Component>
    <h2 slot="title">Hello world!</h2>
    <h2 slot="slot-with-dash">Dash</h2>
    <div>Default</div>
  </Component>;

  // For .jsx
  export default function Component({ title, slotWithDash, children }) {
    return (
      <>
        <div id="title">{title}</div>
        <div id="slot-with-dash">{slotWithDash}</div>
        <div id="main">{children}</div>
      </>
    );
  }
  ```

## 0.1.4

### Patch Changes

- [[ref]]([ref]) [`2b35650b`]([ref]) Thanks a contributor! - Fix newline characters in SolidJS JSX attributes (ex: multiline CSS classes)

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`e9a77d86`]([ref]) Thanks a contributor! - Update client hydration to check for `ssr` attribute. Requires `astro@^1.0.0-beta.36`.

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`5e28b790`]([ref]) Thanks a contributor! - Fix location of SolidJS pre-hydration code

## 0.1.1

### Patch Changes

- [`815d62f1`]([ref]) Thanks a contributor! - no changes.

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`13b782f4`]([ref]) Thanks a contributor! - Improve nested hydration with Solid

## 0.0.4-beta.0

### Patch Changes

- [[ref]]([ref]) [`13b782f4`]([ref]) Thanks a contributor! - Improve nested hydration with Solid

## 0.0.3

### Patch Changes

- [[ref]]([ref]) [`71c12b90`]([ref]) Thanks a contributor! - Correct package name in README. Package is `@astrojs/solid-js`, not `@astrojs/solid`.

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`6b004363`]([ref]) Thanks a contributor! - Add README across Astro built-in integrations

* [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site

## 0.0.2-next.0

### Patch Changes

- [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site
