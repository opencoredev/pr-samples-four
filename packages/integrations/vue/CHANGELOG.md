# @astrojs/vue

## 7.0.3

### Patch Changes

- [[ref]]([ref]) [`7a6e7f7`]([ref]) Thanks [a contributor](https://github.com/apps/astro-factory)! - Fixes Vue render-function components failing to build when `@astrojs/react` is also enabled. React's renderer `check` no longer crashes on non-React object components, and Vue's `check` now recognizes `defineComponent()` components that use a `setup` function returning a render function.

## 7.0.2

### Patch Changes

- [[ref]]([ref]) [`023e7be`]([ref]) Thanks a contributor! - Fix dev server crashes when Vue devtools are enabled with Vite 8.

## 7.0.1

### Patch Changes

- [[ref]]([ref]) [`02b73b0`]([ref]) Thanks a contributor! - Fixes an issue where the `peerDependencies` field used incorrect dependencies.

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

### Patch Changes

- Updated dependencies [[`cafec4e`]([ref]), [`cafec4e`]([ref]), [`c30a778`]([ref]), [`ee079d4`]([ref])]:
  - astro@7.0.0-alpha.0

## 6.0.1

### Patch Changes

- [[ref]]([ref]) [`6f8f0bc`]([ref]) Thanks a contributor! - Updates the Astro `peerDependencies#astro` to be `6.0.0`.

## 6.0.0

### Major Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Minor Changes

- [[ref]]([ref]) [`0317e99`]([ref]) Thanks a contributor! - Updates `@vitejs/plugin-vue` to v6, `@vitejs/plugin-vue-jsx` to v5, and `vite-plugin-vue-devtools` to v8. No changes are needed from users.

### Patch Changes

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Adds support for arbitrary HTML attributes on Vue components

- [[ref]]([ref]) [`31074fc`]([ref]) Thanks a contributor! - Fixes an issue where using the Vue integration with the Cloudflare adapter resulted in some runtime errors.

## 6.0.0-beta.1

### Minor Changes

- [[ref]]([ref]) [`0317e99`]([ref]) Thanks a contributor! - Updates `@vitejs/plugin-vue` to v6, `@vitejs/plugin-vue-jsx` to v5, and `vite-plugin-vue-devtools` to v8. No changes are needed from users.

## 6.0.0-beta.0

### Patch Changes

- [[ref]]([ref]) [`6feb0d7`]([ref]) Thanks a contributor! - Adds support for arbitrary HTML attributes on Vue components

## 6.0.0-alpha.1

### Patch Changes

- [[ref]]([ref]) [`31074fc`]([ref]) Thanks a contributor! - Fixes an issue where using the Vue integration with the Cloudflare adapter resulted in some runtime errors.

## 6.0.0-alpha.0

### Major Changes

- [[ref]]([ref]) [`ecb0b98`]([ref]) Thanks a contributor! - Astro v6.0 upgrades to Vite v7.0 as the development server and production bundler - ([v6 upgrade guidance](https://docs.astro.build/en/guides/upgrade-to/v6/#vite-70))

### Patch Changes

- Updated dependencies [[`ece667a`]([ref]), [`861b9cc`]([ref]), [`ece667a`]([ref]), [`9fdfd4c`]([ref]), [`91780cf`]([ref]), [`9fdfd4c`]([ref]), [`b1d87ec`]([ref]), [`049da87`]([ref]), [`727b0a2`]([ref]), [`55a1a91`]([ref]), [`669ca5b`]([ref]), [`df6d2d7`]([ref]), [`9fdfd4c`]([ref]), [`e131261`]([ref]), [`c69c7de`]([ref]), [`666d5a7`]([ref]), [`4f11510`]([ref]), [`25fe093`]([ref]), [`9c282b5`]([ref]), [`ecb0b98`]([ref]), [`6f67c6e`]([ref]), [`36a461b`]([ref]), [`3bda3ce`]([ref])]:
  - astro@6.0.0-alpha.0

## 5.1.4

### Patch Changes

- [[ref]]([ref]) [`12eb4cd`]([ref]) Thanks a contributor! - Adds support for arbitrary HTML attributes on Vue components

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

## 5.0.13

### Patch Changes

- [[ref]]([ref]) [`c3e80c2`]([ref]) Thanks a contributor! - update vite to latest version for fixing CVE

## 5.0.12

### Patch Changes

- [[ref]]([ref]) [`e1cd1ae`]([ref]) Thanks a contributor! - Fixes SSR renderer type

## 5.0.11

### Patch Changes

- [[ref]]([ref]) [`a19a185`]([ref]) Thanks a contributor! - Improves type-safety of renderers

## 5.0.10

### Patch Changes

- [[ref]]([ref]) [`3752519`]([ref]) Thanks a contributor! - update vite to latest version to fix CVE

- [[ref]]([ref]) [`360cb91`]([ref]) Thanks a contributor! - Updates vite to the latest version

## 5.0.9

### Patch Changes

- [[ref]]([ref]) [`ff9d69e`]([ref]) Thanks a contributor! - update `vite` to the latest version

## 5.0.8

### Patch Changes

- [[ref]]([ref]) [`a98ae5b`]([ref]) Thanks a contributor! - Updates the dependency `vite` to the latest.

## 5.0.7

### Patch Changes

- [[ref]]([ref]) [`3842ce5`]([ref]) Thanks a contributor! - Fixes a case where the compiler could not be resolved automatically

## 5.0.6

### Patch Changes

- [[ref]]([ref]) [`cf30880`]([ref]) Thanks a contributor! - Upgrades Vite

## 5.0.5

### Patch Changes

- [[ref]]([ref]) [`ea603ae`]([ref]) Thanks a contributor! - Adds a warning message when multiple JSX-based UI frameworks are being used without either the `include` or `exclude` property being set on the integration.

## 5.0.4

### Patch Changes

- [[ref]]([ref]) [`8809b85`]([ref]) Thanks a contributor! - Fixes an issue where TypeScript couldn't infer the correct types of the `server.mjs` file

## 5.0.3

### Patch Changes

- [[ref]]([ref]) [`739dbfb`]([ref]) Thanks a contributor! - Upgrades Vite to pin esbuild

## 5.0.2

### Patch Changes

- [[ref]]([ref]) [`7dc2fca`]([ref]) Thanks a contributor! - fix vite peer dependency issue for vue integration

## 5.0.1

### Patch Changes

- [[ref]]([ref]) [`4f2fd0a`]([ref]) Thanks a contributor! - Fixes compatibility with Astro 5

## 5.0.0

### Major Changes

- [[ref]]([ref]) [`cb5d3ae`]([ref]) Thanks a contributor! - Updates peer dependency range to support Astro 5

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates Vite dependency to v6 to match Astro v5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

### Patch Changes

- [[ref]]([ref]) [`81b0bf5`]([ref]) Thanks a contributor! - New release to include changes from 4.5.2

## 5.0.0-beta.3

### Major Changes

- [[ref]]([ref]) [`9f44019`]([ref]) Thanks a contributor! - Updates Vite dependency to v6 to match Astro v5

### Minor Changes

- [[ref]]([ref]) [`827093e`]([ref]) Thanks a contributor! - Drops node 21 support

## 5.0.0-beta.1

### Patch Changes

- [`81b0bf5`]([ref]) Thanks a contributor! - New release to include changes from 4.5.2

## 5.0.0-beta.0

### Major Changes

- [[ref]]([ref]) [`cb5d3ae`]([ref]) Thanks a contributor! - Updates peer dependency range to support Astro 5

## 5.0.0-alpha.0

### Patch Changes

- Updated dependencies [[`b6fbdaa`]([ref]), [`89bab1e`]([ref]), [`d74617c`]([ref]), [`e90f559`]([ref]), [`2df49a6`]([ref]), [`8a53517`]([ref])]:
  - astro@5.0.0-alpha.0

## 4.5.3

### Patch Changes

- [[ref]]([ref]) [`8a46e80`]([ref]) Thanks a contributor! - Resolve `vite` peer dependency problem for strict package managers like **Yarn in PnP mode**.

## 4.5.2

### Patch Changes

- [[ref]]([ref]) [`f9dd942`]([ref]) Thanks a contributor! - Fixes a case where IDs generated by `useId()` (introduced in Vue 3.5) would not be unique between islands

- [[ref]]([ref]) [`af8401e`]([ref]) Thanks a contributor! - Fixes an Reference Error that occurred during client transitions

## 4.5.1

### Patch Changes

- [[ref]]([ref]) [`b75bfc8`]([ref]) Thanks a contributor! - Fix vue islands keeping their state when using view transition persistence

## 4.5.0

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

## 4.4.0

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

## 4.3.0

### Minor Changes

- [[ref]]([ref]) [`b92de22`]([ref]) Thanks a contributor! - Updates the `devtools` type to allow passing `VueDevToolsOptions`

  For more customization, you can pass options that the [Vue DevTools Vite Plugin](https://devtools-next.vuejs.org/guide/vite-plugin#options) supports. (Note: `appendTo` is not supported.) For example, you can set `launchEditor` to your preferred editor if you are not using Visual Studio Code:

  ```js title="astro.config.mjs"
  import { defineConfig } from 'astro/config';
  import vue from '@astrojs/vue';

  export default defineConfig({
    // ...
    integrations: [
      vue({
        devtools: { launchEditor: 'webstorm' },
      }),
    ],
  });
  ```

## 4.2.0

### Minor Changes

- [[ref]]([ref]) [`082abb8`]([ref]) Thanks a contributor! - Adds a `devtools` option

  You can enable the [official Vue DevTools](https://devtools-next.vuejs.org/) while working in development mode by setting `devtools:true` in your `vue()` integration config:

  ```js
  import { defineConfig } from 'astro/config';
  import vue from '@astrojs/vue';

  export default defineConfig({
    integrations: [vue({ devtools: true })],
  });
  ```

## 4.1.0

### Minor Changes

- [[ref]]([ref]) [`683d51a5eecafbbfbfed3910a3f1fbf0b3531b99`]([ref]) Thanks a contributor! - Deprecate support for versions of Node.js older than `v18.17.1` for Node.js 18, older than `v20.0.3` for Node.js 20, and the complete Node.js v19 release line.

  This change is in line with Astro's [Node.js support policy](https://docs.astro.build/en/upgrade-astro/#support).

## 4.0.11

### Patch Changes

- [[ref]]([ref]) [`4ea042c38839783fb42e8261d89d7c7149892518`]([ref]) Thanks a contributor! - Removes unused `jsxTransformOptions` and `jsxImportSource` options from the renderer config

## 4.0.10

### Patch Changes

- [[ref]]([ref]) [`b3028caecf1a96310e2ee7a65075a81c231d87be`]([ref]) Thanks a contributor! - Remove the unnecessary and deprecated @vue/server-renderer package from the ssr.external vite config

## 4.0.9

### Patch Changes

- [[ref]]([ref]) [`ee07e62942eb07532bd70365c7dd3ca2e4a18064`]([ref]) Thanks a contributor! - Fixes using images from public inside Vue components not working correctly

## 4.0.8

### Patch Changes

- [[ref]]([ref]) [`a1bb5fea552ce65585f49ecb6701733c48d117f9`]([ref]) Thanks a contributor! - Fixes `class` property hydration error

- [[ref]]([ref]) [`a1c31665cbc48bfdf4885112b427db48ecc48276`]([ref]) Thanks a contributor! - Fixes a bug that caused styles referenced by `appEntrypoint` to be excluded from the build

## 4.0.7

### Patch Changes

- [[ref]]([ref]) [`e496b2e3b84b673b81c872dad9a6b3f9dd32396a`]([ref]) Thanks a contributor! - Fixes support for async `appEntrypoint`

## 4.0.6

### Patch Changes

- [[ref]]([ref]) [`1baf0b0d3cbd0564954c2366a7278794fad6726e`]([ref]) Thanks a contributor! - Updates README

## 4.0.5

### Patch Changes

- [[ref]]([ref]) [`e83b5095f`]([ref]) Thanks a contributor! - Upgrades vite to latest

## 4.0.4

### Patch Changes

- [[ref]]([ref]) [`a5db8d2ad`]([ref]) Thanks a contributor! - Simplifies `appEntrypoint` handling

## 4.0.3

### Patch Changes

- [[ref]]([ref]) [`1b4e91898`]([ref]) Thanks a contributor! - Updates NPM package to refer to the stable Astro version instead of a beta.

## 4.0.2

### Patch Changes

- [[ref]]([ref]) [`b832cd190`]([ref]) Thanks a contributor! - Fixes issue with `appEntrypoint` when running `astro dev`

## 4.0.1

### Patch Changes

- [[ref]]([ref]) [`4d4e34d45`]([ref]) Thanks a contributor! - Prevents Astro from crashing when no default function is exported from the `appEntrypoint`. Now, the entrypoint will be ignored with a warning instead.

## 4.0.0

### Patch Changes

- [[ref]]([ref]) [`1c48ed286`]([ref]) Thanks a contributor! - Adds Vite 5 support. There are no breaking changes from Astro. Check the [Vite migration guide](https://vite.dev/guide/migration.html) for details of the breaking changes from Vite instead.

## 4.0.0-beta.0

### Patch Changes

- [[ref]]([ref]) [`1c48ed286`]([ref]) Thanks a contributor! - Adds Vite 5 support. There are no breaking changes from Astro. Check the [Vite migration guide](https://vite.dev/guide/migration.html) for details of the breaking changes from Vite instead.

- Updated dependencies [[`abf601233`]([ref]), [`6201bbe96`]([ref]), [`cdabf6ef0`]([ref]), [`1c48ed286`]([ref]), [`37697a2c5`]([ref]), [`bd0c2e9ae`]([ref]), [`0fe3a7ed5`]([ref]), [`710be505c`]([ref]), [`153a5abb9`]([ref])]:
  - astro@4.0.0-beta.0

## 3.0.4

### Patch Changes

- [[ref]]([ref]) [`14e586cc7`]([ref]) Thanks a contributor! - Adds editor support for Vue non setup script blocks and Vue 3.3 generics.

## 3.0.3

### Patch Changes

- [[ref]]([ref]) [`c77f55d9c`]([ref]) Thanks a contributor! - Fixes an issue where Astro slot names were being rendered as attributes in components. Astro slot names will no longer be sent as props to framework components.

## 3.0.2

### Patch Changes

- [[ref]]([ref]) [`65c7bd149`]([ref]) Thanks a contributor! - Fix Vue component HMR when updating the script tag

- Updated dependencies [[`5ea6ee0ed`]([ref]), [`5c888c10b`]([ref]), [`ad2bb9155`]([ref]), [`326e17893`]([ref])]:
  - astro@3.3.3

## 3.0.1

### Patch Changes

- [[ref]]([ref]) [`6f60da805`]([ref]) Thanks a contributor! - Add provenance statement when publishing the library from CI

- Updated dependencies [[`6f60da805`]([ref]), [`d78806dfe`]([ref]), [`d1c75fe15`]([ref]), [`aa265d730`]([ref]), [`78adbc443`]([ref]), [`21e0757ea`]([ref]), [`357270f2a`]([ref])]:
  - astro@3.2.3

## 3.0.0

### Major Changes

- [[ref]]([ref]) [`d0679a666`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Automatically unmount islands when `astro:unmount` is fired

- Updated dependencies [[`d0679a666`]([ref]), [`db39206cb`]([ref]), [`adf9fccfd`]([ref]), [`0c7b42dc6`]([ref]), [`46c4c0e05`]([ref]), [`364d861bd`]([ref]), [`2484dc408`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`c2c71d90c`]([ref]), [`cd2d7e769`]([ref]), [`80f1494cd`]([ref]), [`e45f30293`]([ref]), [`c0de7a7b0`]([ref]), [`65c354969`]([ref]), [`3c3100851`]([ref]), [`34cb20021`]([ref]), [`a824863ab`]([ref]), [`44f7a2872`]([ref]), [`1048aca55`]([ref]), [`be6bbd2c8`]([ref]), [`9e021a91c`]([ref]), [`7511a4980`]([ref]), [`c37632a20`]([ref]), [`acf652fc1`]([ref]), [`42785c7b7`]([ref]), [`8450379db`]([ref]), [`dbc97b121`]([ref]), [`7d2f311d4`]([ref]), [`2540feedb`]([ref]), [`ea7ff5177`]([ref]), [`68efd4a8b`]([ref]), [`7bd1b86f8`]([ref]), [`036388f66`]([ref]), [`519a1c4e8`]([ref]), [`1f58a7a1b`]([ref]), [`2ae9d37f0`]([ref]), [`a8f35777e`]([ref]), [`70f34f5a3`]([ref]), [`5208a3c8f`]([ref]), [`84af8ed9d`]([ref]), [`f003e7364`]([ref]), [`ffc9e2d3d`]([ref]), [`732111cdc`]([ref]), [`0f637c71e`]([ref]), [`33b8910cf`]([ref]), [`8a5b0c1f3`]([ref]), [`148e61d24`]([ref]), [`e79e3779d`]([ref]), [`632579dc2`]([ref]), [`3674584e0`]([ref]), [`1db4e92c1`]([ref]), [`e7f872e91`]([ref]), [`16f09dfff`]([ref]), [`4477bb41c`]([ref]), [`55c10d1d5`]([ref]), [`3e834293d`]([ref]), [`96beb883a`]([ref]), [`997a0db8a`]([ref]), [`80f1494cd`]([ref]), [`0f0625504`]([ref]), [`e1ae56e72`]([ref]), [`f32d093a2`]([ref]), [`f01eb585e`]([ref]), [`b76c166bd`]([ref]), [`a87cbe400`]([ref]), [`866ed4098`]([ref]), [`767eb6866`]([ref]), [`32669cd47`]([ref])]:
  - astro@3.0.0

## 3.0.0-rc.2

### Patch Changes

- [[ref]]([ref]) [`1f58a7a1b`]([ref]) Thanks a contributor! - Automatically unmount islands when `astro:unmount` is fired

- Updated dependencies [[`0c7b42dc6`]([ref]), [`9e021a91c`]([ref]), [`1f58a7a1b`]([ref]), [`1db4e92c1`]([ref])]:
  - astro@3.0.0-rc.9

## 3.0.0-rc.1

### Major Changes

- [[ref]]([ref]) [`6011d52d3`]([ref]) Thanks a contributor! - Astro 3.0 Release Candidate

### Patch Changes

- Updated dependencies [[`adf9fccfd`]([ref]), [`582132328`]([ref]), [`81545197a`]([ref]), [`6011d52d3`]([ref]), [`be6bbd2c8`]([ref]), [`42785c7b7`]([ref]), [`95120efbe`]([ref]), [`2ae9d37f0`]([ref]), [`f003e7364`]([ref]), [`732111cdc`]([ref]), [`33b8910cf`]([ref]), [`e79e3779d`]([ref]), [`179796405`]([ref]), [`a87cbe400`]([ref]), [`767eb6866`]([ref])]:
  - astro@3.0.0-rc.5

## 3.0.0-beta.0

### Major Changes

- [`1eae2e3f7`]([ref]) Thanks a contributor! - Remove support for Node 16. The lowest supported version by Astro and all integrations is now v18.14.1. As a reminder, Node 16 will be deprecated on the 11th September 2023.

### Patch Changes

- Updated dependencies [[`1eae2e3f7`]([ref]), [`76ddef19c`]([ref]), [`9b4f70a62`]([ref]), [`3fdf509b2`]([ref]), [`2f951cd40`]([ref]), [`c022a4217`]([ref]), [`67becaa58`]([ref]), [`bc37331d8`]([ref]), [`dfc2d93e3`]([ref]), [`3dc1ca2fa`]([ref]), [`1be84dfee`]([ref]), [`35f01df79`]([ref]), [`3fdf509b2`]([ref]), [`78de801f2`]([ref]), [`59d6e569f`]([ref]), [`7723c4cc9`]([ref]), [`fb5cd6b56`]([ref]), [`631b9c410`]([ref])]:
  - astro@3.0.0-beta.0

## 2.2.1

### Patch Changes

- [[ref]]([ref]) [`1c77779dd`]([ref]) Thanks a contributor! - Fix `astro-static-slot` hydration mismatch error

- Updated dependencies [[`8b041bf57`]([ref]), [`6c7df28ab`]([ref]), [`ee2aca80a`]([ref]), [`7851f9258`]([ref]), [`bef3a75db`]([ref]), [`52af9ad18`]([ref]), [`f5063d0a0`]([ref]), [`cf621340b`]([ref]), [`2bda7fb0b`]([ref]), [`af3c5a2e2`]([ref]), [`f2f18b440`]([ref])]:
  - astro@2.5.6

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

- Updated dependencies [[`4516d7b22`]([ref]), [`e186ecc5e`]([ref]), [`c6d7ebefd`]([ref]), [`914c439bc`]([ref]), [`e9fc2c221`]([ref]), [`075eee08f`]([ref]), [`719002ca5`]([ref]), [`fc52681ba`]([ref]), [`fb84622af`]([ref]), [`cada10a46`]([ref]), [`cd410c5eb`]([ref]), [`73ec6f6c1`]([ref]), [`410428672`]([ref]), [`763ff2d1e`]([ref]), [`c1669c001`]([ref]), [`3d525efc9`]([ref])]:
  - astro@2.5.0

## 2.1.1

### Patch Changes

- [[ref]]([ref]) [`d59e511d1`]([ref]) Thanks a contributor! - Supporting the top of the await syntax sugar for Vue in the template's setup

- Updated dependencies [[`489dd8d69`]([ref]), [`a1a4f45b5`]([ref]), [`a1108e037`]([ref]), [`8b88e4cf1`]([ref]), [`d54cbe413`]([ref]), [`4c347ab51`]([ref]), [`ff0430786`]([ref]), [`2f2e572e9`]([ref]), [`7116c021a`]([ref])]:
  - astro@2.2.0

## 2.1.0

### Minor Changes

- [[ref]]([ref]) [`afbbc4d5b`]([ref]) Thanks a contributor! - Updated compilation settings to disable downlevelling for Node 14

### Patch Changes

- Updated dependencies [[`fec583909`]([ref]), [`b087b83fe`]([ref]), [`694918a56`]([ref]), [`a20610609`]([ref]), [`a4a74ab70`]([ref]), [`75921b3cd`]([ref]), [`afbbc4d5b`]([ref])]:
  - astro@2.1.0

## 2.0.1

### Patch Changes

- [[ref]]([ref]) [`1c7eef308`]([ref]) Thanks a contributor! - Update READMEs for consistency

- Updated dependencies [[`b4432cd6b`]([ref]), [`98a4a914b`]([ref]), [`071e1dee7`]([ref]), [`322e059d0`]([ref]), [`b994f6f35`]([ref]), [`12c68343c`]([ref])]:
  - astro@2.0.3

## 2.0.0

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`f6cf92b48`]([ref]) Thanks a contributor! - Upgrade to Vite 4. Please see its [migration guide](https://vite.dev/guide/migration.html) for more information.

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`93e633922`]([ref]), [`16dc36a87`]([ref]), [`01f3f463b`]([ref]), [`e2019be6f`]([ref]), [`05caf445d`]([ref]), [`49ab4f231`]([ref]), [`a342a486c`]([ref]), [`8fb28648f`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ce5c5dbd4`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`259a539d7`]([ref]), [`f7aa1ec25`]([ref]), [`4987d6f44`]([ref]), [`304823811`]([ref]), [`302e0ef8f`]([ref]), [`55cea0a9d`]([ref]), [`dd56c1941`]([ref]), [`9963c6e4d`]([ref]), [`be901dc98`]([ref]), [`f6cf92b48`]([ref]), [`e818cc046`]([ref]), [`8c100a6fe`]([ref]), [`116d8835c`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`7325df412`]([ref]), [`16c7d0bfd`]([ref]), [`a9c292026`]([ref]), [`2a5786419`]([ref]), [`4a1cabfe6`]([ref]), [`a8d3e7924`]([ref]), [`fa8c131f8`]([ref]), [`64b8082e7`]([ref]), [`c4b0cb8bf`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`a3a7fc929`]([ref]), [`52209ca2a`]([ref]), [`5fd9208d4`]([ref]), [`5eba34fcc`]([ref]), [`899214298`]([ref]), [`3a00ecb3e`]([ref]), [`5eba34fcc`]([ref]), [`2303f9514`]([ref]), [`1ca81c16b`]([ref]), [`b66d7195c`]([ref])]:
  - astro@2.0.0

## 2.0.0-beta.1

<details>
<summary>See changes in 2.0.0-beta.1</summary>

### Major Changes

- [[ref]]([ref]) [`1f92d64ea`]([ref]) Thanks a contributor! - Remove support for Node 14. Minimum supported Node version is now >=16.12.0

- [[ref]]([ref]) [`7572f7402`]([ref]) Thanks a contributor! - Make astro a `peerDependency` of integrations

  This marks `astro` as a `peerDependency` of several packages that are already getting `major` version bumps. This is so we can more properly track the dependency between them and what version of Astro they are being used with.

### Patch Changes

- Updated dependencies [[`01f3f463b`]([ref]), [`1f92d64ea`]([ref]), [`c2180746b`]([ref]), [`ae8a012a7`]([ref]), [`cf2de5422`]([ref]), [`ec09bb664`]([ref]), [`665a2c222`]([ref]), [`f7aa1ec25`]([ref]), [`302e0ef8f`]([ref]), [`840412128`]([ref]), [`1f49cddf9`]([ref]), [`4a1cabfe6`]([ref]), [`c4b0cb8bf`]([ref]), [`23dc9ea96`]([ref]), [`63a6ceb38`]([ref]), [`52209ca2a`]([ref]), [`2303f9514`]([ref])]:
  - astro@2.0.0-beta.2

</details>

## 2.0.0-beta.0

<details>
<summary>See changes in 2.0.0-beta.0</summary>

### Major Changes

- [[ref]]([ref]) [`f6cf92b48`]([ref]) Thanks a contributor! - Upgrade to Vite 4. Please see its [migration guide](https://vite.dev/guide/migration.html) for more information.

</details>

## 1.2.2

### Patch Changes

- [[ref]]([ref]) [`50ecb3005`]([ref]) Thanks a contributor! - Add primevue as an external Vue package

## 1.2.1

### Patch Changes

- [[ref]]([ref]) [`850cc19fd`]([ref]) Thanks a contributor! - Automatically add `vuetify` to `vite.ssr.noExternal`

## 1.2.0

### Minor Changes

- [[ref]]([ref]) [`d25f54cb9`]([ref]) Thanks a contributor! - Add support for the `appEntrypoint` option, which accepts a root-relative path to an app entrypoint. The default export of this file should be a function that accepts a Vue `App` instance prior to rendering. This opens up the ability to extend the `App` instance with [custom Vue plugins](https://vuejs.org/guide/reusability/plugins.html).

  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  import vue from '@astrojs/vue';

  export default defineConfig({
    integrations: [
      vue({
        appEntrypoint: '/src/pages/_app',
      }),
    ],
  });
  ```

  ```ts
  // src/pages/_app.ts
  import type { App } from 'vue';
  import i18nPlugin from '../plugins/i18n';

  export default function setup(app: App) {
    app.use(i18nPlugin, {/* options */});
  }
  ```

## 1.1.0

### Minor Changes

- [[ref]]([ref]) [`fd9d323a6`]([ref]) Thanks a contributor! - Support Vue JSX

### Patch Changes

- [[ref]]([ref]) [`812658ad2`]([ref]) Thanks a contributor! - Add missing dependencies, support strict dependency installation (e.g. pnpm)

## 1.0.2

### Patch Changes

- [[ref]]([ref]) [`b0ee81d0a`]([ref]) Thanks a contributor! - Fix Vue `script setup` with other renderers applied

## 1.0.1

### Patch Changes

- [[ref]]([ref]) [`f08ca005e`]([ref]) Thanks a contributor! - Mark vueperslides as a default noExternal

## 1.0.0

### Major Changes

- [`04ad44563`]([ref]) - > Astro v1.0 is out! Read the [official announcement post](https://astro.build/blog/astro-1/).

  **No breaking changes**. This package is now officially stable and compatible with `astro@1.0.0`!

## 0.5.0

### Minor Changes

- [[ref]]([ref]) [`04070c0c1`]([ref]) Thanks a contributor! - Bump to Vite 3!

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

* [[ref]]([ref]) [`f9ed77bb`]([ref]) Thanks a contributor! - Add entrypoints for editor support for Vue and Svelte (destined to be used by our language server)

## 0.2.0

### Minor Changes

- [[ref]]([ref]) [`7373d61c`]([ref]) Thanks a contributor! - Adds support for passing named slots from `.astro` => framework components.

  Inside your components, use the built-in `slot` API as you normally would.

## 0.1.5

### Patch Changes

- [[ref]]([ref]) [`e9a77d86`]([ref]) Thanks a contributor! - Update client hydration to check for `ssr` attribute. Requires `astro@^1.0.0-beta.36`.

## 0.1.4

### Patch Changes

- [[ref]]([ref]) [`ce6d7982`]([ref]) Thanks a contributor! - Fix a vite peer dependency bug

## 0.1.3

### Patch Changes

- [`0c6bbee4`]([ref]) Thanks a contributor! - Republishing. No changes from v0.1.2.

## 0.1.2

### Patch Changes

- [[ref]]([ref]) [`44e294c9`]([ref]) Thanks a contributor! - `@astrojs/vue` integration supports custom vue compiler options

## 0.1.1

### Patch Changes

- [`815d62f1`]([ref]) Thanks a contributor! - no changes.

## 0.1.0

### Minor Changes

- [[ref]]([ref]) [`9d7a4b59`]([ref]) Thanks a contributor! - Welcome to the Astro v1.0.0 Beta! Read the [official announcement](https://astro.build/blog/astro-1-beta-release/) for more details.

## 0.0.2

### Patch Changes

- [[ref]]([ref]) [`6b004363`]([ref]) Thanks a contributor! - Add README across Astro built-in integrations

* [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site

## 0.0.2-next.0

### Patch Changes

- [[ref]]([ref]) [`3b621f7a`]([ref]) Thanks a contributor! - Adds keywords to the official integrations to support discoverability on Astro's Integrations site
