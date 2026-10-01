# @astrojs/react

## 7.0.0

### Major Changes

- [[ref]]([ref]) [`e5b0ac4`]([ref]) Thanks a contributor! - Migrates the React integration to `@vitejs/plugin-react` v6, using Oxc for JSX and Fast Refresh. Removes the `babel` integration option; projects with custom Babel transforms must configure `@rolldown/plugin-babel` under `vite.plugins` instead.
  
  Adds an opt-in `compiler` option for the Oxc-based React Compiler. Install `oxc-transform-react` and enable it in your Astro config:
  
  ```js
  import react from '@astrojs/react';
  
  export default {
    integrations: [react({ compiler: true })],
  };
  ```
  
  The compiler memoizes client components and hooks. Server rendering is not compiled. The target defaults to the installed React major version; React 17 and 18 projects also need `react-compiler-runtime` installed. Pass an options object to configure the compiler, for example `compiler: { compilationMode: 'annotation' }`. The integration's `include` and `exclude` options apply, and dependencies and Astro files are excluded.
  
  ## Migrating custom Babel transforms
  
  The integration uses `@vitejs/plugin-react` v6 and Oxc for JSX and Fast Refresh. The `babel` integration option has been removed in this major release.
  
  If you use custom Babel transforms, install `@rolldown/plugin-babel` and `@babel/core`, keeping your existing Babel plugins and presets installed:
  
  ```sh
  pnpm add -D @rolldown/plugin-babel @babel/core
  ```
  
  Move your Babel plugins and presets from `react({ babel: ... })` to `babel()` in `vite.plugins`. For example, migrate a project using `babel-plugin-styled-components` from:
  
  ```js
  import react from '@astrojs/react';
  import { defineConfig } from 'astro/config';
  
  export default defineConfig({
    integrations: [react({ babel: { plugins: ['babel-plugin-styled-components'] } })],
  });
  ```
  
  To:
  
  ```js
  import react from '@astrojs/react';
  import babel from '@rolldown/plugin-babel';
  import { defineConfig } from 'astro/config';
  
  export default defineConfig({
    integrations: [react()],
    vite: {
      plugins: [
        babel({
          plugins: ['babel-plugin-styled-components'],
        }),
      ],
    },
  });
  ```
  
  This also works with `react({ compiler: true })`. Babel runs before Oxc transforms TypeScript and JSX. The Babel plugin automatically enables parsing for `.jsx`, `.ts`, and `.tsx` files. It does not load `babel.config.js` or `.babelrc` files; pass the options directly to `babel()`. The old `babel` callback is not supported; use the plugin's [`overrides` and preset hooks](https://github.com/rolldown/plugins/tree/main/packages/babel#options) for conditional transforms.
  
  Do not enable `babel-plugin-react-compiler` on the same components as the Oxc compiler.

## 6.0.6

### Patch Changes

- [[ref]]([ref]) [`7a6e7f7`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes Vue render-function components failing to build when `@astrojs/react` is also enabled. React's renderer `check` no longer crashes on non-React object components, and Vue's `check` now recognizes `defineComponent()` components that use a `setup` function returning a render function.

## 6.0.5

### Patch Changes

- Updated dependencies [[`f8e9458`]([ref])]:
  - @astrojs/internal-helpers@0.11.0

## 6.0.4

### Patch Changes

- Updated dependencies [[`05763a0`]([ref])]:
  - @astrojs/internal-helpers@0.10.4

## 6.0.3

### Patch Changes

- Updated dependencies [[`8c193f6`]([ref])]:
  - @astrojs/internal-helpers@0.10.3

## 6.0.2

### Patch Changes

- Updated dependencies [[`c895b12`]([ref])]:
  - @astrojs/internal-helpers@0.10.2

## 6.0.1

### Patch Changes

- Updated dependencies [[`eb6f97e`]([ref])]:
  - @astrojs/internal-helpers@0.10.1

## 6.0.0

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

## 6.0.0-beta.2

### Minor Changes

- [[ref]]([ref]) [`4585fe5`]([ref]) Thanks a contributor! - Replaces the import entrypoint of `getContainerRenderer()`

  A new `container-renderer` entrypoint exporting `getContainerRenderer()` has been added to the following integrations: React, Preact, Svelte, SolidJS, Vue, and MDX. This prevents bundlers from trying to bundle unrelated exports from the package root when only the Container API is used.

  If you are using the Container API, update your import statements to use the new entrypoint. The following example updates the `getContainerRenderer()` import for React:

  ```diff
  - import { getContainerRenderer } from '@astrojs/react';
  + import { getContainerRenderer } from '@astrojs/react/container-renderer';
  ```

  Importing `getContainerRenderer()` from the package root still works, but is now deprecated and logs a warning.

## 6.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`241250b`]([ref]) Thanks a contributor! - Triggers beta prereleases for packages that are still on alpha

## 6.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`cafec4e`]([ref]) Thanks a contributor! - Upgrade to Vite v8

## 5.0.7

### Patch Changes

- [[ref]]([ref]) [`17a0fbd`]([ref]) Thanks a contributor! - Bumps `devalue` dependency to v5.8.1

## 5.0.6

### Patch Changes

- Updated dependencies [[`f732f3c`]([ref])]:
  - @astrojs/internal-helpers@0.10.0

## 5.0.5

### Patch Changes

- Updated dependencies [[`d365c97`]([ref])]:
  - @astrojs/internal-helpers@0.9.1

## 5.0.4

### Patch Changes

- Updated dependencies [[`99464ed`]([ref]), [`f3485c3`]([ref])]:
  - @astrojs/internal-helpers@0.9.0

## 5.0.3

### Patch Changes

- [[ref]]([ref]) [`a2b9eeb`]([ref]) Thanks a contributor! - Fix React 19 "Float" mechanism injecting <link rel="preload"> into Astro islands instead of the <head>. This PR adds a filter to @astrojs/react to strip these auto-generated resource from the island's HTML output, ensuring valid HTML structure.

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`a8a926e`]([ref]) Thanks a contributor! - Fix React hydration errors when using conditional slot rendering

- [[ref]]([ref]) [`f771f75`]([ref]) Thanks a contributor! - Fixes hydration mismatch when using `experimentalReactChildren`

- [[ref]]([ref]) [`769265b`]([ref]) Thanks a contributor! - Refactors to improve the performance of rendering static HTML content in React

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`d3c7de9`]([ref]) Thanks a contributor! - Removes temporary support for Node >=20.19.1 because Stackblitz now uses Node 22 by default

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Minor Changes

- [[ref]]([ref]) [`72f7960`]([ref]) Thanks a contributor! - Update `@vitejs/plugin-react` to v5.

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

- [[ref]]([ref]) [`4e7f3e8`]([ref]) Thanks a contributor! - Improves how React components are identified when setting the `include` and/or `exclude` options in projects where multiple JSX frameworks are used together

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref]), [`a164c77`]([ref]), [`cf6ea6b`]([ref]), [`a18d727`]([ref]), [`240c317`]([ref]), [`745e632`]([ref])]:
  - @astrojs/internal-helpers@0.8.0

## 5.0.0-beta.4

### Patch Changes

- [[ref]]([ref]) [`4e7f3e8`]([ref]) Thanks a contributor! - Improves how React components are identified when setting the `include` and/or `exclude` options in projects where multiple JSX frameworks are used together

- Updated dependencies [[`4ebc1e3`]([ref]), [`4e7f3e8`]([ref])]:
  - @astrojs/internal-helpers@0.8.0-beta.3

## 5.0.0-beta.3

### Minor Changes

- [[ref]]([ref]) [`72f7960`]([ref]) Thanks a contributor! - Update `@vitejs/plugin-react` to v5.

## 5.0.0-beta.2

### Patch Changes

- [[ref]]([ref]) [`11efb05`]([ref]) Thanks a contributor! - Lower the Node version requirement to allow running on Stackblitz until it supports v22

## 5.0.0-beta.1

### Patch Changes

- [[ref]]([ref]) [`bbb5811`]([ref]) Thanks a contributor! - Update to Astro 6 beta

## 5.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`e131261`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 22.12.0 - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#node-22))

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

## 4.4.2

### Patch Changes

- [[ref]]([ref]) [`3d55c5d`]([ref]) Thanks a contributor! - Adds support for client hydration in `getContainerRenderer()`

  The `getContainerRenderer()` function is exported by Astro framework integrations to simplify the process of rendering framework components when using the experimental Container API inside a Vite or Vitest environment. This update adds the client hydration entrypoint to the returned object, enabling client-side interactivity for components rendered using this function. Previously this required users to manually call `container.addClientRenderer()` with the appropriate client renderer entrypoint.

  See [the `container-with-vitest` demo](https://code.example.com/withastro/astro/blob/main/examples/container-with-vitest/test/ReactWrapper.test.ts) for a usage example, and [the Container API documentation](https://docs.astro.build/en/reference/container-reference/#renderers-option) for more information on using framework components with the experimental Container API.

## 4.4.1

### Patch Changes

- [[ref]]([ref]) [`e3175d9`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 4.4.0

### Minor Changes

- [[ref]]([ref]) [`f75f446`]([ref]) Thanks a contributor! - Stabilizes the formerly experimental `getActionState()` and `withState()` functions introduced in `@astrojs/react` v3.4.0 used to integrate Astro Actions with [React 19's `useActionState()` hook](https://react.dev/reference/react/useActionState).

  This example calls a `like` action that accepts a `postId` and returns the number of likes. Pass this action to the `withState()` function to apply progressive enhancement info, and apply to `useActionState()` to track the result:

  ```
  import { actions } from 'astro:actions';
  import { withState } from '@astrojs/react/actions';
  import { useActionState } from 'react';

  export function Like({ postId }: { postId: string }) {
    const [state, action, pending] = useActionState(
      withState(actions.like),
      0, // initial likes
    );

    return (
      <form action={action}>
        <input type="hidden" name="postId" value={postId} />
        <button disabled={pending}>{state} ❤️</button>
      </form>
    );
  }
  ```

  You can also access the state stored by `useActionState()` from your action handler. Call `getActionState()` with the API context, and optionally apply a type to the result:

  ```
  import { defineAction } from 'astro:actions';
  import { z } from 'astro:schema';
  import { getActionState } from '@astrojs/react/actions';

  export const server = {
    like: defineAction({
      input: z.object({
        postId: z.string(),
      }),
      handler: async ({ postId }, ctx) => {
        const currentLikes = getActionState<number>(ctx);
        // write to database
        return currentLikes + 1;
      },
    }),
  };
  ```

  If you were previously using this experimental feature, you will need to update your code to use the new stable exports:

  ```diff
  // src/components/Form.jsx
  import { actions } from 'astro:actions';
  -import { experimental_withState } from '@astrojs/react/actions';
  +import { withState } from '@astrojs/react/actions';
  import { useActionState } from "react";
  ```

  ```diff
  // src/actions/index.ts
  import { defineAction, type SafeResult } from 'astro:actions';
  import { z } from 'astro:schema';
  -import { experimental_getActionState } from '@astrojs/react/actions';
  +import { getActionState } from '@astrojs/react/actions';
  ```

## 4.3.1

### Patch Changes

- [[ref]]([ref]) [`c24a8f4`]([ref]) Thanks a contributor! - Updates `vite` version to fix CVE

## 4.3.0

### Minor Changes

- [[ref]]([ref]) [`3c3b492`]([ref]) Thanks a contributor! - Increases minimum Node.js version to 18.20.8

  Node.js 18 has now reached end-of-life and should not be used. For now, Astro will continue to support Node.js 18.20.8, which is the final LTS release of Node.js 18, as well as Node.js 20 and Node.js 22 or later. We will drop support for Node.js 18 in a future release, so we recommend upgrading to Node.js 22 as soon as possible. See Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support) for more details.

  :warning: **Important note for users of Cloudflare Pages**: The current build image for Cloudflare Pages uses Node.js 18.17.1 by default, which is no longer supported by Astro. If you are using Cloudflare Pages you should [override the default Node.js version](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions) to Node.js 22. This does not affect users of Cloudflare Workers, which uses Node.js 22 by default.

## 4.2.7

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 4.2.6

### Patch Changes

- [[ref]]([ref]) [`e1cd1ae`]([ref]) Thanks a contributor! - Fixes SSR renderer type

## 4.2.5

### Patch Changes

- [[ref]]([ref]) [`a19a185`]([ref]) Thanks a contributor! - Improves type-safety of renderers

## 4.2.4

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

## 4.2.3

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 4.2.2

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

## 4.2.1

### Patch Changes

- [[ref]]([ref]) [`80926fa`]([ref]) Thanks a contributor! - Updates `esbuild` and `vite` to the latest to avoid false positives audits warnings caused by `esbuild`.

## 4.2.0

### Minor Changes

- [[ref]]([ref]) [`3c90d8f`]([ref]) Thanks a contributor! - Adds experimental support for disabling streaming

  This is useful to support libraries that are not compatible with streaming such as some CSS-in-JS libraries. To disable streaming for all React components in your project, set `experimentalDisableStreaming: true` as a configuration option for `@astrojs/react`:

  ```diff
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import react from '@astrojs/react';

  export default defineConfig({
    integrations: [
      react({
  +      experimentalDisableStreaming: true,
      }),
    ],
  });
  ```

## 4.1.6

### Patch Changes

- [[ref]]([ref]) [`80c6801`]([ref]) Thanks a contributor! - Removes hardcoded `ssr.external: ['react-dom/server', 'react-dom/client']` config that causes issues with adapters that bundle all dependencies (e.g. Cloudflare). These externals should already be inferred by default by Vite when deploying to a server environment.

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

## 4.1.5

### Patch Changes

- [[ref]]([ref]) [`ea603ae`]([ref]) Thanks a contributor! - Adds a warning message when multiple JSX-based UI frameworks are being used without either the `include` or `exclude` property being set on the integration.

## 4.1.4

### Patch Changes

- [[ref]]([ref]) [`c7642fb`]([ref]) Thanks a contributor! - Removes react-specific entrypoints in `optimizeDeps.include` and rely on `@vitejs/plugin-react` to add

## 4.1.3

### Patch Changes

- [[ref]]([ref]) [`51ab7b5`]([ref]) Thanks a contributor! - Supports checking for React 19 components

## 4.1.2

### Patch Changes

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 4.1.1

### Patch Changes

- [[ref]]([ref]) [`391df0e`]([ref]) Thanks a contributor! - Preoptimize React compiler runtime

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`97c9265`]([ref]) Thanks a contributor! - Add React 19 stable to peer dependencies

## 4.0.0

### Major Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates Vite dependency to v6 to match Astro v5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

- [[ref]]([ref]) [`14feaf3`]([ref]) Thanks a contributor! - Changes the generated URL query param from `_astroAction` to `_action` when submitting a form using Actions. This avoids leaking the framework name into the URL bar, which may be considered a security issue.

## 4.0.0-beta.2

### Major Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates Vite dependency to v6 to match Astro v5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

## 3.7.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`14feaf3`]([ref]) Thanks a contributor! - Changes the generated URL query param from `_astroAction` to `_action` when submitting a form using Actions. This avoids leaking the framework name into the URL bar, which may be considered a security issue.

## 3.6.3

### Patch Changes

- [[ref]]([ref]) [`8a46e80`]([ref]) Thanks a contributor! - Resolve `vite` peer dependency problem for strict package managers like **Yarn in PnP mode**.

## 3.6.2

### Patch Changes

- [[ref]]([ref]) [`7adb350`]([ref]) Thanks a contributor! - Prevents throwing errors when checking if a component is a React component in runtime

## 3.6.1

### Patch Changes

- [[ref]]([ref]) [`1c3265a`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Actions API only.** Install the latest `@astrojs/react` integration as well if you're using React 19 features.

  Make `.safe()` the default return value for actions. This means `{ data, error }` will be returned when calling an action directly. If you prefer to get the data while allowing errors to throw, chain the `.orThrow()` modifier.

  ```ts
  import { actions } from 'astro:actions';

  // Before
  const { data, error } = await actions.like.safe();
  // After
  const { data, error } = await actions.like();

  // Before
  const newLikes = await actions.like();
  // After
  const newLikes = await actions.like.orThrow();
  ```

  ## Migration

  To migrate your existing action calls:
  - Remove `.safe` from existing _safe_ action calls
  - Add `.orThrow` to existing _unsafe_ action calls

- [[ref]]([ref]) [`84189b6`]([ref]) Thanks a contributor! - **BREAKING CHANGE to the experimental Actions API only.** Install the latest `@astrojs/react` integration as well if you're using React 19 features.

  Updates the Astro Actions fallback to support `action={actions.name}` instead of using `getActionProps().` This will submit a form to the server in zero-JS scenarios using a search parameter:

  ```astro
  ---
  import { actions } from 'astro:actions';
  ---

  <form action={actions.logOut}>
    <!--output: action="?_astroAction=logOut"-->
    <button>Log Out</button>
  </form>
  ```

  You may also construct form action URLs using string concatenation, or by using the `URL()` constructor, with an action's `.queryString` property:

  ```astro
  ---
  import { actions } from 'astro:actions';

  const confirmationUrl = new URL('/confirmation', Astro.url);
  confirmationUrl.search = actions.queryString;
  ---

  <form method="POST" action={confirmationUrl.pathname}>
    <button>Submit</button>
  </form>
  ```

  ## Migration

  `getActionProps()` is now deprecated. To use the new fallback pattern, remove the `getActionProps()` input from your form and pass your action function to the form `action` attribute:

  ```diff
  ---
  import {
    actions,
  - getActionProps,
  } from 'astro:actions';
  ---

  + <form method="POST" action={actions.logOut}>
  - <form method="POST">
  - <input {...getActionProps(actions.logOut)} />
    <button>Log Out</button>
  </form>
  ```

## 3.6.0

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

## 3.5.0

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

## 3.4.0

### Minor Changes

- [[ref]]([ref]) [`8ca7c73`]([ref]) Thanks a contributor! - Adds two new functions `experimental_getActionState()` and `experimental_withState()` to support [the React 19 `useActionState()` hook](https://react.dev/reference/react/useActionState) when using Astro Actions. This introduces progressive enhancement when calling an Action with the `withState()` utility.

  This example calls a `like` action that accepts a `postId` and returns the number of likes. Pass this action to the `experimental_withState()` function to apply progressive enhancement info, and apply to `useActionState()` to track the result:

  ```tsx
  import { actions } from 'astro:actions';
  import { experimental_withState } from '@astrojs/react/actions';

  export function Like({ postId }: { postId: string }) {
    const [state, action, pending] = useActionState(
      experimental_withState(actions.like),
      0, // initial likes
    );

    return (
      <form action={action}>
        <input type="hidden" name="postId" value={postId} />
        <button disabled={pending}>{state} ❤️</button>
      </form>
    );
  }
  ```

  You can also access the state stored by `useActionState()` from your action `handler`. Call `experimental_getActionState()` with the API context, and optionally apply a type to the result:

  ```ts
  import { defineAction, z } from 'astro:actions';
  import { experimental_getActionState } from '@astrojs/react/actions';

  export const server = {
    like: defineAction({
      input: z.object({
        postId: z.string(),
      }),
      handler: async ({ postId }, ctx) => {
        const currentLikes = experimental_getActionState<number>(ctx);
        // write to database
        return currentLikes + 1;
      },
    }),
  };
  ```

## 3.3.4

### Patch Changes

- [[ref]]([ref]) [`4d16381`]([ref]) Thanks a contributor! - Fixes incorrect `peerDependencies` for `@types/react` and `@types/react-dom`

## 3.3.3

### Patch Changes

- [[ref]]([ref]) [`d47baa4`]([ref]) Thanks a contributor! - Updates package to support React 19 beta

## 3.3.2

### Patch Changes

- [[ref]]([ref]) [`fd7a9ed`]([ref]) Thanks a contributor! - Removes using deprecated `ReactDOMServer.renderToStaticNodeStream` API

## 3.3.1

### Patch Changes

- [[ref]]([ref]) [`f6bddd3`]([ref]) Thanks a contributor! - Fix Redoc usage in React integration

## 3.3.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

## 3.2.0

### Minor Changes

- [[ref]]([ref]) [`14f1d49a10541fecc4c10def8a094322442ccf23`]([ref]) Thanks a contributor! - Expose Babel config for @astro/react.

## 3.1.1

### Patch Changes

- [[ref]]([ref]) [`195f51f82a44df32be73865949aabee0d46ffe61`]([ref]) Thanks a contributor! - Mark a contributortailwind/react as noExternal

## 3.1.0

### Minor Changes

- [[ref]]([ref]) [`9cd84bd19b92fb43ae48809f575ee12ebd43ea8f`]([ref]) Thanks a contributor! - Changes the default behavior of `transition:persist` to update the props of persisted islands upon navigation. Also adds a new view transitions option `transition:persist-props` (default: `false`) to prevent props from updating as needed.

  Islands which have the `transition:persist` property to keep their state when using the `<ViewTransitions />` router will now have their props updated upon navigation. This is useful in cases where the component relies on page-specific props, such as the current page title, which should update upon navigation.

  For example, the component below is set to persist across navigation. This component receives a `products` props and might have some internal state, such as which filters are applied:

  ```astro
  <ProductListing transition:persist products={products} />
  ```

  Upon navigation, this component persists, but the desired `products` might change, for example if you are visiting a category of products, or you are performing a search.

  Previously the props would not change on navigation, and your island would have to handle updating them externally, such as with API calls.

  With this change the props are now updated, while still preserving state.

  You can override this new default behavior on a per-component basis using `transition:persist-props=true` to persist both props and state during navigation:

  ```astro
  <ProductListing transition:persist-props="true" products={products} />
  ```

## 3.0.10

### Patch Changes

- [[ref]]([ref]) [`20ca3154fb37049cbcd51b06d9fa2ef25ac25a36`]([ref]) Thanks a contributor! - Fixes an issue where passing void elements (img, etc..) did not work with the `experimentalReactChildren` option enabled

## 3.0.9

### Patch Changes

- [[ref]]([ref]) [`72b26daf694b213918f02d0fcbf90ab5b7ebc31f`]([ref]) Thanks a contributor! - Improves compatibility with the [Qwik adapter](https://github.com/QwikDev/astro)

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 3.0.8

### Patch Changes

- [[ref]]([ref]) [`7eb9fe8a7`]([ref]) Thanks a contributor! - Prevents unsupported `forwardRef` components created by Preact from being rendered by React

- [[ref]]([ref]) [`e83b5095f`]([ref]) Thanks a contributor! - Upgrades vite to latest

## 3.0.7

### Patch Changes

- [[ref]]([ref]) [`1c48ed286`]([ref]) Thanks a contributor! - Adds Vite 5 support. There are no breaking changes from Astro. Check the [Vite migration guide](https://vite.dev/guide/migration.html) for details of the breaking changes from Vite instead.

## 3.0.7-beta.0

### Patch Changes

- [[ref]]([ref]) [`1c48ed286`]([ref]) Thanks a contributor! - Adds Vite 5 support. There are no breaking changes from Astro. Check the [Vite migration guide](https://vite.dev/guide/migration.html) for details of the breaking changes from Vite instead.

## 3.0.6

### Patch Changes

- [[ref]]([ref]) [`af43fb517`]([ref]) Thanks a contributor! - Fixes an issue where slotting self-closing elements (img, br, hr) into react components with `experimentalReactChildren` enabled led to an error.

## 3.0.5

### Patch Changes

- [[ref]]([ref]) [`ac5633b8f`]([ref]) Thanks a contributor! - Uses `node:stream` during server rendering for compatibility with Cloudflare

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`4dee38711`]([ref]) Thanks a contributor! - Fixes client hydration in islands when using experimentalReactChildren

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`85fe213fe`]([ref]) Thanks a contributor! - Update `experimentalReactChildren` behavior to support void tags

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`67e834859`]([ref]) Thanks a contributor! - Fix React dev mode using a base

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

- [[ref]]([ref]) [`519a1c4e8`]([ref]) Thanks a contributor! - Support for React Refresh

  The React integration now fully supports React Refresh and is backed by `@vitejs/plugin-react`.

  Also included in this change are new `include` and `exclude` config options. Use these if you want to use React alongside another JSX framework; include specifies files to be compiled for React and `exclude` does the opposite.

### Patch Changes

- [[ref]]([ref]) [`4bd2fac8d`]([ref]) Thanks a contributor! - Publish missing `vnode-children.js` file

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Automatically unmount islands when `astro:unmount` is fired

- Updated dependencies [[`d0679a666`]([ref]), [`2aa6d8ace`]([ref]), [`6011d52d3`]([ref])]:
  - @astrojs/internal-helpers@0.2.0

## 3.0.0-rc.6

### Patch Changes

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Automatically unmount islands when `astro:unmount` is fired

## 3.0.0-rc.5

### Patch Changes

- [[ref]]([ref]) [`4bd2fac8d`]([ref]) Thanks a contributor! - Publish missing `vnode-children.js` file

## 3.0.0-rc.4

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- Updated dependencies [[`6011d52d3`]([ref])]:
  - @astrojs/internal-helpers@0.2.0-rc.2

## 3.0.0-beta.3

### Minor Changes

- [[ref]]([ref]) [`16a3fdf93`]([ref]) Thanks a contributor! - Optionally parse React slots as React children.

  This adds a new configuration option for the React integration `experimentalReactChildren`:

  ```js
  export default {
    integrations: [
      react({
        experimentalReactChildren: true,
      }),
    ],
  };
  ```

  With this enabled, children passed to React from Astro components via the default slot are parsed as React components.

  This enables better compatibility with certain React components which manipulate their children.

## 3.0.0-beta.2

### Patch Changes

- Updated dependencies [[`2aa6d8ace`]([ref])]:
  - @astrojs/internal-helpers@0.2.0-beta.1

## 3.0.0-beta.1

### Major Changes

- [[ref]]([ref]) [`519a1c4e8`]([ref]) Thanks a contributor! - Support for React Refresh

  The React integration now fully supports React Refresh and is backed by `@vitejs/plugin-react`.

  Also included in this change are new `include` and `exclude` config options. Use these if you want to use React alongside another JSX framework; include specifies files to be compiled for React and `exclude` does the opposite.

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

## 2.3.2

### Patch Changes

- [[ref]]([ref]) [`531cc3e49`]([ref]) Thanks a contributor! - Fix missing package file regression

## 2.3.1

### Patch Changes

- [[ref]]([ref]) [`8c0a4ed10`]([ref]) Thanks a contributor! - Fix missing export for new `experimentalReactChildren` option

## 2.3.0

### Minor Changes

- [[ref]]([ref]) [`16a3fdf93`]([ref]) Thanks a contributor! - Optionally parse React slots as React children.

  This adds a new configuration option for the React integration `experimentalReactChildren`:

  ```js
  export default {
    integrations: [
      react({
        experimentalReactChildren: true,
      }),
    ],
  };
  ```

  With this enabled, children passed to React from Astro components via the default slot are parsed as React components.

  This enables better compatibility with certain React components which manipulate their children.

## 2.2.2

### Patch Changes

- [[ref]]([ref]) [`da517d405`]([ref]) Thanks a contributor! - fix a bug where react identifierPrefix was set to null for client:only components causing React.useId to generate ids prefixed with null

## 2.2.1

### Patch Changes

- [[ref]]([ref]) [`1c77779dd`]([ref]) Thanks a contributor! - Fix `astro-static-slot` hydration mismatch error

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

- [[ref]]([ref]) [`826e02890`]([ref]) Thanks a contributor! - Specify `"files"` field to only publish necessary files

## 2.1.3

### Patch Changes

- [[ref]]([ref]) [`ca329bbca`]([ref]) Thanks a contributor! - Prevent ID collisions in React.useId

## 2.1.2

### Patch Changes

- [[ref]]([ref]) [`649d70934`]([ref]) Thanks a contributor! - Automatically configure redoc

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`fc71c3f18`]([ref]) Thanks a contributor! - Update React README to reference the [new React docs](https://react.dev)

- [[ref]]([ref]) [`239b9a2fb`]([ref]) Thanks a contributor! - Add use-immer as a noExternal module

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

## 2.0.2

### Patch Changes

- [[ref]]([ref]) [`1c7eef308`]([ref]) Thanks a contributor! - Update READMEs for consistency

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`9d4bfc76e`]([ref]) Thanks a contributor! - Support passing `children` as props to a React component

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

</details>

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`0b1241431`]([ref]) Thanks a contributor! - remove unnecessary `ReactDOM.renderToString` operation

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`ddfbef5ac`]([ref]) Thanks a contributor! - Add `@types/` packages as peerDependencies

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`6efeaeb39`]([ref]) Thanks a contributor! - Add support for mui

  This adds support for [mui](https://mui.com/) through configuration. Users will now not need to configure this library to get it to work.

## 1.1.4

### Patch Changes

- [[ref]]([ref]) [`8d059faae`]([ref]) Thanks a contributor! - Prevent errors in React components from crashing the dev server

## 1.1.3

### Patch Changes

- [[ref]]([ref]) [`c271ed35e`]([ref]) Thanks a contributor! - Only pass through children prop if there are children

## 1.1.2

### Patch Changes

- [[ref]]([ref]) [`5986517b4`]([ref]) Thanks a contributor! - Prevent decoder from leaking

- [[ref]]([ref]) [`9290b2414`]([ref]) Thanks a contributor! - Fix framework components on Vercel Edge

## 1.1.1

### Patch Changes

- [[ref]]([ref]) [`9adb7cca3`]([ref]) Thanks a contributor! - Add vite-ignore comment to suppress unknown import warnings

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`243525b15`]([ref]) Thanks a contributor! - Uses startTransition on React roots

  This prevents hydration from blocking the main thread when multiple islands are rendering at the same time.

## 1.1.0-next.0

### Minor Changes

- [[ref]]([ref]) [`243525b15`]([ref]) Thanks a contributor! - Uses startTransition on React roots

  This prevents hydration from blocking the main thread when multiple islands are rendering at the same time.

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.4.3

### Patch Changes

- [[ref]]([ref]) [`8eb3a8c6d`]([ref]) Thanks a contributor! - Allows using React with automatic imports alongside MDX

## 0.4.2

### Patch Changes

- [[ref]]([ref]) [`31f9c0bf0`]([ref]) Thanks a contributor! - Roll back supported Node engines

## 0.4.1

### Patch Changes

- [[ref]]([ref]) [`d6dfef0ca`]([ref]) Thanks a contributor! - Removes @babel/core peerDependency warning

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

## 0.1.3

### Patch Changes

- [[ref]]([ref]) [`e9a77d86`]([ref]) Thanks a contributor! - Update client hydration to check for `ssr` attribute. Requires `astro@^1.0.0-beta.36`.

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`678c2b75`]([ref]) Thanks a contributor! - Fix: remove hydration failures on React v18 by exposing the "client" directive from Astro core.

## 0.1.1

### Patch Changes

- [[ref]]([ref]) [`ae9ac5cb`]([ref]) Thanks a contributor! - Allows using React.lazy, Suspense in SSR and with hydration

## 0.1.0

### Minor Changes

- [`e425f896`]([ref]) Thanks a contributor! - Add support for React v18

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`6b004363`]([ref]) Thanks a contributor! - Add README across Astro built-in integrations

* [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site

## 0.0.2-next.0

### Patch Changes

- [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site
