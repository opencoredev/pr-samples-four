## [3.0.11]([ref]) (2021-04-01)

### Bug Fixes

- **compiler-sfc:** fix wrong scopeId for nested `<script setup>` components ([7f7dcc9]([ref]))
- **runtime-core:** fix render function + optimized slot edge case ([[ref]]([ref])) ([995d76b]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix v-on object kebab-case event emit matching ([c1cd42e]([ref])), closes [[ref]]([ref])

## [3.0.10]([ref]) (2021-03-31)

### Bug Fixes

- **compiler-core:** allow PascalCase dynamic component tag usage ([[ref]]([ref])) ([555b016]([ref])), closes [[ref]]([ref])
- **compiler-core:** properly transform replaced nodes ([[ref]]([ref])) ([0fe567a]([ref]))
- **compiler-sfc:** do not resolve assets from setup bindings ([f5827fd]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **compiler-sfc:** fix function scope variable declaration marking ([69b4727]([ref]))
- **compiler-sfc:** fix missing whitespace issue in srcsets ([[ref]]([ref])) ([42b68c7]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** support proper type arguments for defineEmit helper ([bb8cdca]([ref])), closes [[ref]]([ref])
- **reactivity:** should not trigger when setting value to same proxy ([[ref]]([ref])) ([c61e767]([ref]))
- **runtime-core:** avoid unmount teleport's children multiple times ([[ref]]([ref])) ([3736496]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix dev fragment root flag check ([9cf7525]([ref]))
- **runtime-dom:** fix event listeners call in firefox <= 53 ([[ref]]([ref])) ([33ba0e3]([ref])), closes [[ref]]([ref])
- **ssr:** fix scopeId inheritance across mixed parent chain ([5e54081]([ref])), closes [[ref]]([ref])
- **types:** add a type-only differentiator to assist Mixin's type infer ([[ref]]([ref])) ([5db2b14]([ref])), closes [[ref]]([ref])
- **types/tsx:** make JSX.Element extend VNode ([[ref]]([ref])) ([4f26835]([ref]))

### Performance Improvements

- **compiler-sfc:** skip srcset transform if all candidates are external ([b39208c]([ref]))
- **runtime-core:** optimize the performance of getTypeIndex ([[ref]]([ref])) ([2e50acf]([ref]))

## [3.0.9]([ref]) (2021-03-27)

### Bug Fixes

- **compiler-core:** fix slot source location ([[ref]]([ref])) ([e752bdd]([ref]))
- **runtime-core:** fix kebab-case prop required warning ([2121c32]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** remove dev-only props property from setup context for consistency ([[ref]]([ref])) ([4549e65]([ref]))
- ensure backwards compat for pre-compiled sfc components ([37c1709]([ref])), closes [[ref]]([ref])

## [3.0.8]([ref]) (2021-03-26)

### Bug Fixes

- **compiler:** properly bail stringfication for nested slot elements ([f74b16c]([ref]))
- **compiler-core:** allow unicode to appear in identifiers ([[ref]]([ref])) ([ebedccc]([ref])), closes [[ref]]([ref])
- **compiler-core:** avoid generating useless createVNode helper ([[ref]]([ref])) ([7715c49]([ref])), closes [[ref]]([ref])
- **compiler-core:** detect v-if branch root with comment as dev fragment ([[ref]]([ref])) ([4bf7ba1]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix the detection of forwarded slots with v-if or v-for ([[ref]]([ref])) ([602b58e]([ref])), closes [[ref]]([ref])
- **compiler-core:** should not condense whitespace in RCDATA text mode ([[ref]]([ref])) ([b4b8215]([ref])), closes [[ref]]([ref])
- **compiler-dom:** stringifyStatic should remove attribute bindings with `null` value ([[ref]]([ref])) ([ca6aa01]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** scope Id should not be attached to a contributor breakpoint rules ([[ref]]([ref])) ([6cb9475]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** should not rewrite scope variable ([[ref]]([ref])) ([bbc5fe6]([ref])), closes [[ref]]([ref])
- **compiler-ssr:** keep the order of imports expression for the fallback branch of SSR ([[ref]]([ref])) ([49f4072]([ref])), closes [[ref]]([ref])
- **component:** prioritize registered component over implicit self-reference via filename ([abd129d]([ref])), closes [[ref]]([ref])
- **hydration:** handle camel-case tag name when performing match assertion ([[ref]]([ref])) ([9036f88]([ref])), closes [[ref]]([ref])
- **KeepAlive:** adapt keepalive for ssr ([[ref]]([ref])) ([e8e9b00]([ref])), closes [[ref]]([ref])
- **reactivity:** ensure computed can be wrapped by readonly ([41e02f0]([ref])), closes [[ref]]([ref])
- **reactivity:** ensure that shallow and normal proxies are tracked separately (close [[ref]]([ref])) ([[ref]]([ref])) ([22cc4a7]([ref]))
- **reactivity:** fix shallow readonly behavior for collections ([[ref]]([ref])) ([68de9f4]([ref])), closes [[ref]]([ref])
- **rumtime-core:** custom dom props should be cloned when cloning a hoisted DOM ([[ref]]([ref])) ([5dbe834]([ref])), closes [[ref]]([ref])
- **runtime-core:** cache props default values to avoid unnecessary watcher trigger ([[ref]]([ref])) ([44166b4]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure only skip unflushed job ([[ref]]([ref])) ([bf34e33]([ref]))
- **runtime-core:** fix async component ref handling ([[ref]]([ref])) ([7562e72]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix erroneous emits warnings w/ mixins ([60d777d]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix warning for absent props ([[ref]]([ref])) ([86ceef4]([ref])), closes [[ref]]([ref])
- **runtime-core:** handle error in async setup ([[ref]]([ref])) ([d668d48]([ref]))
- **runtime-core:** handle error in async watchEffect ([[ref]]([ref])) ([eb1fae6]([ref]))
- **runtime-core:** should call chained mixins and extends ([[ref]]([ref])) ([b58bb16]([ref])), closes [[ref]]([ref])
- **runtime-core:** should not cache property access during data() invocation ([[ref]]([ref])) ([6e88156]([ref])), closes [[ref]]([ref])
- **runtime-core:** should not track deps in pre flush watcher callbacks ([d5824b9]([ref])), closes [[ref]]([ref])
- **runtime-core:** the select tag's multiple prop should be set before the children mounting ([[ref]]([ref])) ([2451dd8]([ref])), closes [[ref]]([ref])
- **runtime-dom:** support mounting app to svg container ([[ref]]([ref])) ([8ffcde2]([ref])), closes [[ref]]([ref])
- **ssr:** ensure async setup error handling work with suspense during ssr ([2e71f07]([ref]))
- **ssr:** fix memory leak when vnode component render throws error ([da944cb]([ref])), closes [[ref]]([ref])
- **ssr:** properly update currentRenderingInstance state during ssr ([8c3c14a]([ref])), closes [[ref]]([ref])
- **ssr:** respect render function from extends/mixins in ssr ([[ref]]([ref])) ([0a583d5]([ref])), closes [[ref]]([ref])
- **ssr:** watchEffect onInvalidate runner initialization ([[ref]]([ref])) ([e4b5fcc]([ref])), closes [[ref]]([ref])
- **ssr/hydration:** handle ending empty text node ([[ref]]([ref])) ([420c8f4]([ref])), closes [[ref]]([ref])
- **teleport:** targetAnchor should also be removed when unmounted ([[ref]]([ref])) ([21d1288]([ref]))
- **Teleport:** component with multi roots should be removed when unmounted ([[ref]]([ref])) ([7769513]([ref])), closes [[ref]]([ref])
- **Teleport:** fallback to non-optimized mode when HRM performing updates ([[ref]]([ref])) ([9cb21d0]([ref])), closes [[ref]]([ref])
- **transition:** toggling branches with in-out mode should be transitioned correctly ([[ref]]([ref])) ([67a0290]([ref])), closes [[ref]]([ref])
- **types:** allow style to be an array in JSX ([[ref]]([ref])) ([13c9d2c]([ref]))
- **types:** union function prop ([[ref]]([ref])) ([3755e60]([ref])), closes [[ref]]([ref])
- **types:** unwrap refs on public instance data ([[ref]]([ref])) ([2b588cf]([ref])), closes [[ref]]([ref])
- **types/jsx:** llow tabindex to be a string ([[ref]]([ref])) ([e4a5712]([ref]))
- add display name for suspense component ([[ref]]([ref])) ([3b3a9a1]([ref]))

### Performance Improvements

- support only attaching slot scope ids when necessary ([02cbbb7]([ref]))

## [3.0.7]([ref]) (2021-03-01)

### Bug Fixes

- **compiler-sfc:** handle more edge cases in default rewrite ([1dedc19]([ref]))
- **deps:** pin Rollup to 2.38 ([34f354b]([ref])), closes [[ref]]([ref])
- **runtime-core:** properties in methods should be writable and enumerable in DEV ([[ref]]([ref])) ([e3568ba]([ref])), closes [[ref]]([ref])
- **scheduler:** ensure updates are always inserted in ascending id order ([[ref]]([ref])) ([45fae9d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **v-show:** v-show takes higher priority than style attribute ([[ref]]([ref])) ([5ad4036]([ref])), closes [[ref]]([ref])
- init devtools after feature flag checks ([d0ea745]([ref]))

### Performance Improvements

- **reactivity:** only call Set.add if doesn't already have value ([[ref]]([ref])) ([9cd9883]([ref]))

## [3.0.6]([ref]) (2021-02-24)

### Bug Fixes

- **compiler-core:** do not mark v-for as stable on const bindings ([734c65b]([ref])), closes [[ref]]([ref])
- **compiler-dom:** ensure global build filename matches the one defined in package.json (close [[ref]]([ref])) ([[ref]]([ref])) ([96b6433]([ref]))
- **compiler-dom:** fix cdn entries ([fcb6c89]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **compiler-sfc:** compiler blank srcset ([[ref]]([ref])) ([9dc816d]([ref]))
- **compiler-sfc:** removeSpecifier issue when removing initial imports (script-setup) ([[ref]]([ref])) ([6d762a8]([ref]))
- **compiler-sfc:** the empty lang attribute should be treated as no lang specified ([[ref]]([ref])) ([6d5b623]([ref]))
- **compiler-sfc:** transformAssetUrls.base should not affect known module requests ([2ea9867]([ref]))
- **compiler-sfc:** treat const reactive() bindings as mutable ([03360ce]([ref]))
- **compiler-ssr:** avoid duplicated asset imports merged from component slot client branch ([c69f4ea]([ref])), closes [[ref]]([ref])
- **devtools:** init devtools in production ([[ref]]([ref])) ([4d9bcb7]([ref]))
- **devtools:** send instance to devtools when it's mounted instead of created ([4fecb27]([ref]))
- **docs:** change reference to passed deadline ([[ref]]([ref])) ([de7f9d1]([ref]))
- **hmr:** deep clone reused hoisted trees during dev ([5a7a1b8]([ref])), closes [[ref]]([ref])
- **runtime-core:** align $parent/$root with the template ref when using expose ([[ref]]([ref])) ([f43a3b0]([ref]))
- **runtime-core:** allow overriding properties other than props ([[ref]]([ref])) ([73117f6]([ref]))
- **runtime-core:** check the DEV_ROOT_FRAGMENT flag correctly in the dev environment ([[ref]]([ref])) ([347a879]([ref]))
- **runtime-core:** component methods should override global properties in DEV ([[ref]]([ref])) ([2587f36]([ref]))
- **runtime-core:** ensure app instance can be garbage collected after unmount (close [[ref]]([ref])) ([[ref]]([ref])) ([60e05ef]([ref]))
- **runtime-core:** instanceWatch should pass `this.proxy` to source as the first argument ([[ref]]([ref])) ([ec8fd10]([ref]))
- **runtime-dom:** ensure readonly type prop on textarea is handled patched as attribute ([[ref]]([ref])) ([c5d147c]([ref])), closes [[ref]]([ref])
- kebab-case events are attached correctly on web components, see [[ref]]([ref]) ([[ref]]([ref])) ([b302cbb]([ref]))
- **types:** extract the correct props type for the DateConstructor ([[ref]]([ref])) ([48f0d29]([ref]))
- ensure all published packages contain a LICENCE file (close [[ref]]([ref])) ([[ref]]([ref])) ([6a48d23]([ref]))
- remove superfluous spaces when normalizing class ([[ref]]([ref])) ([4b55142]([ref]))
- **runtime-dom:** enable set form attr to null on form-elements ([[ref]]([ref])) ([[ref]]([ref])) ([f262438]([ref]))
- **toRef:** ref created from union typed prop can't be used in watch ([[ref]]([ref])) ([4ca4666]([ref]))
- should prefix `ShadowRoot` with `window.` ([[ref]]([ref])) ([97d6f1a]([ref]))

### Features

- remove useless option in KeepAlive ([[ref]]([ref])) ([bd1240c]([ref]))
- **compiler-core:** support `BigInt` in template ([[ref]]([ref])) ([c9f94fa]([ref]))
- **compiler-sfc:** upgrade to postcss 8 ([[ref]]([ref])) ([49bc2e4]([ref]))
- **runtime-core:** improve render context warning ([[ref]]([ref])) ([288ae0a]([ref]))
- **runtime-core:** props type support `BigInt` ([[ref]]([ref])) ([ffd5288]([ref]))

### Performance Improvements

- **reactivity:** should not track `__isVue` ([[ref]]([ref])) ([dd02cf3]([ref]))

## [3.0.5]([ref]) (2020-12-30)

**Note:** this release contains a type-only change that requires TypeScript 4.0+, which
may cause build issues in projects still using TS 3.x.

### Bug Fixes

- **compiler-core:** fix missing createVNode import on nested v-for ([ad4d391]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** should keep template nodes with no content ([[ref]]([ref])) ([5b9b37f]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** support transforming asset urls with full base url. ([[ref]]([ref])) ([db786b1]([ref]))
- **runtime-core:** component mount anchor memory leak ([[ref]]([ref])) ([3867bb4]([ref])), closes [[ref]]([ref])
- **runtime-core:** skip patchBlockChildren if n1.dynamicChildren is null ([[ref]]([ref])) ([c59897c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-dom:** support mounting app on ShadowRoot ([[ref]]([ref])) ([b2189ba]([ref])), closes [[ref]]([ref])
- **ssr:** properly handle ssr empty slot and fallback ([88f6b33]([ref]))
- **transition:** ensure manual style manipulation in transition leave hooks work ([cbaa380]([ref])), closes [[ref]]([ref])
- **transition:** ensure styles from \*-leave-active trigger transition ([[ref]]([ref])) ([3f8f9b6]([ref])), closes [[ref]]([ref])

### Features

- **devtools:** send instance ([3626ff0]([ref]))

## [3.0.4]([ref]) (2020-12-02)

### Bug Fixes

- **async-component:** forward refs on async component wrapper ([64d4681]([ref])), closes [[ref]]([ref])
- **attr-fallthrough:** ensure consistent attr fallthrough for root fragments with comments ([3bc2914]([ref])), closes [[ref]]([ref])
- **build:** enable safari10 option for terser ([[ref]]([ref])) ([20a704f]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix scope var reference check for v-on expressions ([9db7095]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix unintended imports in esm-bundler builds ([55d99d7]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **compiler-core:** transform kebab case props to camelcase on slots ([[ref]]([ref])) ([ef59a30]([ref])), closes [[ref]]([ref])
- **compiler-core/v-on:** handle falsy values when caching v-on handlers ([e4f09c1]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** fix parsing error when `lang=""` is used on plain element ([[ref]]([ref])) ([5f2a853]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** named imports from .vue file should not be treated as constant ([085bbd5]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** should not remove import statements with no specifier when compiling script setup ([43eab92]([ref]))
- **compiler-ssr:** generate correct children for transition-group ([a5d6f80]([ref])), closes [[ref]]([ref])
- **compiler-ssr:** handle v-model checkbox with true-value binding ([fe5428d]([ref]))
- **compiler-ssr:** should not render key/ref bindings in ssr ([5b62662]([ref]))
- **provide:** support symbols in applyOptions ([[ref]]([ref])) ([7a1a782]([ref])), closes [[ref]]([ref])
- **reactivity:** ensure readonly on plain arrays doesn't track array methods. ([[ref]]([ref])) ([3470308]([ref])), closes [[ref]]([ref])
- **reactivity:** ensure add/set on reactive collections return the proxy ([[ref]]([ref])) ([6e46a57]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure keep-alive deep-watches include/explude props ([[ref]]([ref])) ([421205d]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure watchers are always registered to correct instance owner ([[ref]]([ref])) ([735af1c]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix emit listener check on kebab-case events ([[ref]]([ref])) ([3532b2b]([ref])), closes [[ref]]([ref])
- **runtime-core:** handle static node move in production ([bf16a57]([ref]))
- **runtime-core:** remove static node in production mode ([[ref]]([ref])) ([2a9ba0c]([ref])), closes [[ref]]([ref])
- **runtime-core:** should pause tracking when initializing legacy options ([[ref]]([ref])) ([0ff2a4f]([ref])), closes [[ref]]([ref])
- **runtime-core:** skip functional components in public $parent chain traversal ([53f4885]([ref])), closes [[ref]]([ref])
- **runtime-dom:** attribute should be removed with nullish values ([[ref]]([ref])) ([fb6b9f8]([ref])), closes [[ref]]([ref])
- **script-setup:** ensure useContext() return valid context ([73cdb9d]([ref]))
- **slots:** dynamically named slots should be keyed by name ([2ab8c41]([ref])), closes [[ref]]([ref])
- **slots:** should render fallback content when slot content contains no valid nodes ([[ref]]([ref])) ([ce4915d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **suspense:** fix nested async child toggle inside already resolved suspense ([cf7f1db]([ref])), closes [[ref]]([ref])
- **teleport:** Teleport into SVG elements ([[ref]]([ref])) ([cd92836]([ref])), closes [[ref]]([ref])
- **transition:** avoid invoking stale transition end callbacks ([eaf8a67]([ref])), closes [[ref]]([ref])
- **transition:** respect rules in \*-leave-from transition class ([[ref]]([ref])) ([e2618a6]([ref])), closes [[ref]]([ref])
- **types:** fix ToRefs type on union value types ([e315d84]([ref])), closes [[ref]]([ref])
- **v-model:** avoid mutation when using Set models + fix multi select Set model update ([f2b0a8e]([ref]))
- **v-model:** respect checkbox true-value/false-value on initial render ([48f00c0]([ref])), closes [[ref]]([ref])
- **v-show:** ensure v-show conflict with inline string style binding ([3cd30c5]([ref])), closes [[ref]]([ref])
- allow hmr in all builds ([46d80f4]([ref])), closes [[ref]]([ref])

### Features

- **sfc:** allow sfcs to recursively self-reference in template via name inferred from filename ([67d1aac]([ref]))

## [3.0.3]([ref]) (2020-11-25)

### Bug Fixes

- **compiler-core/compiler-sfc:** handle destructure assignment expressions ([4c6078c]([ref]))
- **compiler-sfc:** fix script setup ts helpers ([6e3abc8]([ref]))
- **hmr:** fix updates for imported but not yet rendered components ([9c23ddf]([ref]))
- **runtime-core:** components with static props and slots should not be force updated ([51e43e0]([ref]))
- **runtime-core:** ensure scheduler queue is always non-null ([[ref]]([ref])) ([af95604]([ref]))
- **runtime-dom:** use correct import source ([f28ca55]([ref]))
- **style-vars:** apply css vars in post flush effect ([3a6b120]([ref]))
- handle case of ref declaration without initial value ([8485cd4]([ref]))
- **types:** ensure correct type for toRef and toRefs on existing refs ([8e20375]([ref]))

### Experimental Features

> Note: support for experimental features in SFCs have been updated according to changes in ongoing RFCs. This release may break existing usage of such experimental features.

- **compiler-sfc:** compileScript inline render function mode ([886ed76]([ref]))
- **compiler-sfc:** new script setup implementation ([556560f]([ref]))
- **compiler-sfc:** new SFC css variable injection implementation ([41bb7fa]([ref]))
- **compiler-sfc:** support kebab-case components in `<script setup>` sfc template ([3f99e23]([ref]))
- **runtime-core:** explicit expose API ([0e59770]([ref]))

### Reverts

- Revert "wip: allow scriptCompiled to be cached on sfc descriptor" ([9db4288]([ref]))

## [3.0.2]([ref]) (2020-10-20)

### Bug Fixes

- **compiler:** stringify values on v-text ([[ref]]([ref])) ([314ab2c]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix multiline member expression check ([[ref]]([ref])) ([6d2a1cb]([ref])), closes [[ref]]([ref])
- **reactivity:** track length on for in iteration on Array ([0e5a3c4]([ref])), closes [[ref]]([ref])
- **runtime-core:** avoid mutating EMPTY_ARR when setting dev root ([[ref]]([ref])) ([edd49dc]([ref])), closes [[ref]]([ref])
- **runtime-core:** avoid object prototype keys in property access cache ([[ref]]([ref])) ([ba881f9]([ref]))
- **runtime-core:** fix component .once listener logic ([4bbb2b2]([ref]))
- **runtime-core:** non-stable Fragment should always unmount its children ([[ref]]([ref])) ([fff62e2]([ref])), closes [[ref]]([ref])
- **runtime-core:** prevent self-injection ([[ref]]([ref])) ([111d04f]([ref])), closes [[ref]]([ref])
- **suspense:** fix suspense nested child updates in template mode ([0227b4a]([ref])), closes [[ref]]([ref])
- **types:** h support for resolveComponent ([[ref]]([ref])) ([1f2a652]([ref])), closes [[ref]]([ref])
- **v-model:** built in modifiers support on component ([[ref]]([ref])) ([128ec46]([ref])), closes [[ref]]([ref])

### Features

- **compile-core:** handle falsy dynamic args for v-on and v-bind ([[ref]]([ref])) ([052a621]([ref])), closes [[ref]]([ref])

## [3.0.1]([ref]) (2020-10-15)

### Bug Fixes

- **compiler-core:** allow spaces between if-else branches ([[ref]]([ref])) ([89c5909]([ref])), closes [[ref]]([ref])
- **compiler-core:** consistently remove comment nodes for pre tags in production ([f411924]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix v-if key injection with v-on object syntax ([[ref]]([ref])) ([692197b]([ref])), closes [[ref]]([ref])
- **compiler-core:** make v-once work with v-if/else-if/else ([[ref]]([ref])) ([9499871]([ref])), closes [[ref]]([ref])
- **compiler-ssr:** fix SSR issue when dynamic and static class co-exist ([[ref]]([ref])) ([8539c0b]([ref]))
- **hmr:** full diff props for non-sfc component ([[ref]]([ref])) ([e78915a]([ref]))
- **reactivity:** should add allowRecurse to the effect ([[ref]]([ref])) ([ea1f87e]([ref])), closes [[ref]]([ref])
- **reactivity:** should not trigger watch on computed ref when value is unchanged ([390589e]([ref])), closes [[ref]]([ref])
- **reactivity:** use resetTracking instead of enableTracking ([[ref]]([ref])) ([7cc09ca]([ref]))
- **runtime-core:** ensure this context for $nextTick callback ([5c3e8e9]([ref])), closes [[ref]]([ref])
- **runtime-core:** error handling for created/beforeCreate hooks ([b392fe4]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix directive merging on component root ([4d1ebb5]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix duplicated unmount traversal in optimized mode ([376883d]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix provide function data access in extends/mixins ([f06518a]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix SSR memory leak due to props normalization cache ([a66e53a]([ref])), closes [[ref]]([ref])
- **runtime-core:** make errorCaptured return value handling consistent with Vue 2 ([[ref]]([ref])) ([4d20ac8]([ref])), closes [[ref]]([ref])
- **runtime-core:** use consistent camelCase event casing for render functions ([[ref]]([ref])) ([62f2617]([ref])), closes [[ref]]([ref])
- **runtime-core:** vnode.el is null in watcher after rerendering ([[ref]]([ref])) ([28d5fd7]([ref])), closes [[ref]]([ref])
- **runtime-core/template-refs:** do not reset refs object before updates ([25d53f0]([ref])), closes [[ref]]([ref])
- **runtime-dom:** v-model should support number modifier with select tag ([[ref]]([ref])) ([d744b8a]([ref])), closes [[ref]]([ref])
- **sfc/style-vars:** should attach css vars while `subtree` changed ([[ref]]([ref])) ([408a8ca]([ref])), closes [[ref]]([ref])
- **teleport:** proper children traversal when teleport is block root ([2ae3b26]([ref])), closes [[ref]]([ref])
- **teleport:** should only force remove teleport when not disabled ([b0931dc]([ref])), closes [[ref]]([ref])
- **types:** avoid DefineComponent defaulting to any ([6aa2256]([ref])), closes [[ref]]([ref])
- **types:** fix using tuple type as EmitsOptions ([[ref]]([ref])) ([5dbd6b3]([ref])), closes [[ref]]([ref])
- **v-for:** handle and warn when `v-for` receives non-integer range number ([[ref]]([ref])) ([02f355e]([ref])), closes [[ref]]([ref])
- **v-model:** avoid clearing IME compose state on updates ([[ref]]([ref])) ([fbd198f]([ref])), closes [[ref]]([ref])
- **v-model:** ensure initial value is set after other attributes ([54ed759]([ref])), closes [[ref]]([ref])

### Features

- custom formatters ([6ba7ba4]([ref]))

### Performance Improvements

- **runtime-dom/vModel:** remove looseHas if model is Set ([[ref]]([ref])) ([6a554fe]([ref]))
- do not enable hmr in non-browser envs ([cf2c9f6]([ref]))

# [3.0.0]([ref]) (2020-09-18)

# [3.0.0-rc.13]([ref]) (2020-09-18)

### Bug Fixes

- **hmr:** make hmr working with class components ([[ref]]([ref])) ([422f05e]([ref]))
- **reactivity:** avoid length mutating array methods causing infinite updates ([[ref]]([ref])) ([f316a33]([ref])), closes [[ref]]([ref])
- **suspense:** should discard unmount effects of invalidated pending branch ([5bfcad1]([ref]))
- **types:** component instance inference without props ([[ref]]([ref])) ([57bdaa2]([ref]))

### Code Refactoring

- watch APIs default to trigger pre-flush ([49bb447]([ref])), closes [/[ref]](https://github.com//[ref])

### Features

- **runtime-core:** support using inject() inside props default functions ([58c31e3]([ref]))
- **watch:** support dot-delimited path in watch option ([1c9a0b3]([ref]))

### BREAKING CHANGES

- watch APIs now default to use `flush: 'pre'` instead of
  `flush: 'post'`. This change affects `watch`, `watchEffect`, the `watch` component option, and `this.$watch`. See ([49bb447]([ref])) for more details.

# [3.0.0-rc.12]([ref]) (2020-09-16)

### Bug Fixes

- **reactivity:** effect should only recursively self trigger with explicit options ([3810de7]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure root stable fragments inherit elements for moving ([bebd44f]([ref])), closes [[ref]]([ref])
- **runtime-core:** should still do full traverse of stable fragment children in dev + hmr ([dd40ad8]([ref]))
- **runtime-core/async-component:** fix error component when there are no error handlers ([c7b4a37]([ref])), closes [[ref]]([ref])
- **types/tsx:** optional props from Mixin/Extends are treated as required ([[ref]]([ref])) ([89e9ab8]([ref]))

### Features

- **compiler-sfc:** `additionalData` support for css preprocessors ([[ref]]([ref])) ([066d514]([ref]))

# [3.0.0-rc.11]([ref]) (2020-09-15)

### Bug Fixes

- **compiler-core:** fix prefixing for `<template v-for>` key expressions ([be946ea]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix v-if block handling for components that fail to resolve ([a096a58]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** should extract comment for import or type declarations ([[ref]]([ref])) ([05df696]([ref])), closes [[ref]]([ref])
- **compiler-ssr:** correct the variable name generated by the generator ([[ref]]([ref])) ([aa8dc9a]([ref]))
- **compiler-ssr/teleport:** correct the target prop of teleport ([[ref]]([ref])) ([7455dca]([ref]))
- **inject:** fix support for inject option default function ([d472461]([ref])), closes [[ref]]([ref])
- **keep-alive:** should use onMounted and onUpdated to invoke cacheSubtree ([[ref]]([ref])) ([890ca8a]([ref]))
- **KeepAlive:** when exclude prop change, it should prune cache that not matched ([[ref]]([ref])) ([98cc1f9]([ref]))
- **reactivity:** `toRef` should not wrap a `ref` ([[ref]]([ref])) ([d4bf9bc]([ref]))
- should be able to parse decorators in script lang="ts" & jsx ([[ref]]([ref])) ([273d19a]([ref]))
- **reactivity:** add NaN prop on Array should not trigger length dependency. ([[ref]]([ref])) ([0d4910a]([ref]))
- **reactivity:** revert ac81dcf ([5f40539]([ref])), closes [[ref]]([ref])
- **reactivity:** should trigger collection's write-function correctly on non-reactive keys ([[ref]]([ref])) ([fcf9b2c]([ref]))
- inherit `el` for static nodes inside keyed `template` fragment ([[ref]]([ref])) ([a32870a]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix priority of option merging ([[ref]]([ref])) ([95c07d8]([ref]))
- **runtime-core:** warn reserved prefix for setup return properties and ensure consistent dev/prod behavior ([fa7ab0a]([ref])), closes [[ref]]([ref])
- **runtime-core/inject:** handle optional `from` option in inject object config ([[ref]]([ref])) ([313dd06]([ref]))
- **runtime-core/refs:** handle multiple merged refs for dynamic component with vnode ([612eb67]([ref])), closes [[ref]]([ref])
- **sfc:** fix scoped style regression for child component with single root + comment ([6dbc6c4]([ref])), closes [[ref]]([ref])
- **types:** properly infer return type from async setup ([[ref]]([ref])) ([24fcf6a]([ref])), closes [[ref]]([ref])

### Features

- update Suspense usage ([[ref]]([ref])) ([5ae7380]([ref]))
- **compiler-sfc:** support `additionalData` option in `compileStyle` when processing sass ([[ref]]([ref])) ([9377352]([ref]))
- **runtime-dom:** allow native Set as v-model checkbox source ([[ref]]([ref])) ([cf1b6c6]([ref]))

### Performance Improvements

- should not trigger child update if changed prop is declared emit listener ([124c385]([ref])), closes [[ref]]([ref])

### Reverts

- Revert "refactor(runtime-core): add a contributor for instance.proxy ([ref])" ([ref]) ([09a939d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])

# [3.0.0-rc.10]([ref]) (2020-09-02)

### Bug Fixes

- **devtools:** make el extra properties non-enumerable ([7fd3436]([ref]))
- **runtime-core:** enable block tracking when normalizing plain element with slot children ([[ref]]([ref])) ([5b82c48]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure consistent $options merge behavior with 2.x ([[ref]]([ref])) ([706b52a]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** fix props/emits resolving with global mixins ([8ed0b34]([ref])), closes [[ref]]([ref])
- **runtime-core:** openBlock() should not be tracked when block tracking is disabled ([ad93fa4]([ref]))
- **runtime-core:** v-model listeners that already exists on the component should not be merged ([[ref]]([ref])) ([63f1f18]([ref])), closes [[ref]]([ref])
- **sfc/scoped-style:** inherit scopeId through nested HOCs with inheritAttrs: false ([c0427b4]([ref])), closes [[ref]]([ref])
- **types:** fix `this` type of `this.$watch` ([[ref]]([ref])) ([aa757e8]([ref]))
- **v-once:** fix v-once usage with v-if and v-for ([52e45a9]([ref])), closes [[ref]]([ref])

### Features

- **compiler-sfc:** analyze script bindings ([[ref]]([ref])) ([4421c00]([ref]))
- **devtools:** expose vnode and component on elements ([38ca7e8]([ref]))
- **ssr:** serverPrefetch ([c73b4a0]([ref]))

### Performance Improvements

- **reactivity:** no need to proxy has/ownKeys for readonly objects ([691a4b9]([ref]))

# [3.0.0-rc.9]([ref]) (2020-08-26)

### Bug Fixes

- **runtime-core:** class and style should be properly normalized in cloneVNode ([[ref]]([ref])) ([9153fc2]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix resolving assets from mixins and extends ([0cb7f7f]([ref])), closes [[ref]]([ref])
- **runtime-core:** properly call lifecycle hooks in chained mixins & extends ([[ref]]([ref])) ([6df0e73]([ref])), closes [[ref]]([ref])

### Performance Improvements

- **reactivity:** add existing index or non-integer prop on Array should not trigger length dependency ([[ref]]([ref])) ([d5c4f6e]([ref]))
- **reactivity:** avoid triggering Map.has twice on non-reactive keys ([[ref]]([ref])) ([97bc30e]([ref]))

# [3.0.0-rc.8]([ref]) (2020-08-25)

### Bug Fixes

- **devtools:** unmountApp not behind compile flag ([6eb7fd8]([ref]))
- **hmr:** properly force hmr full component props update ([499bc0b]([ref])), closes [[ref]]([ref])
- **keep-alive:** should remove wrapped version of injected keep alive hooks ([[ref]]([ref])) ([1ea2400]([ref]))
- **reactivity:** fix iOS 12 JSON.stringify error on reactive objects ([016ba11]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix data merge order for mixins/extends ([c15311c]([ref])), closes [[ref]]([ref])
- **runtime-core/scheduler:** handle nested flushPostFlushCbs calls ([36fa42a]([ref])), closes [[ref]]([ref])
- **runtime-dom:** avoid setting unchanged input value ([[ref]]([ref])) ([1d55454]([ref])), closes [[ref]]([ref])
- **ssr:** invoke directive created hook during hydration ([57642fa]([ref]))
- **types:** relax ComponentPublicInstanceConstructor type for class components ([[ref]]([ref])) ([67b6e0f]([ref]))
- **watch:** traverse refs in deep watch ([[ref]]([ref])) ([10293c7]([ref])), closes [[ref]]([ref])

### Features

- **devtools:** catch events ([23233dc]([ref]))
- **devtools:** expose setupState target object ([31b99a9]([ref]))
- **directives:** introduce `created` custom directive hook and ensure ([11804fe]([ref])), closes [[ref]]([ref])
- **runtime-core:** support variadic children in `h` for simple JSX compat ([54d06ec]([ref])), closes [[ref]]([ref])

# [3.0.0-rc.7]([ref]) (2020-08-21)

### Bug Fixes

- **compiler-core:** should attach key to single element child of `<template v-for>` ([[ref]]([ref])) ([69cfed6]([ref]))
- **reactivity:** unwrap non-index accessed refs on reactive arrays ([[ref]]([ref])) ([3c05f8b]([ref])), closes [[ref]]([ref])
- **runtime-core:** correctly track dynamic nodes in renderSlot ([[ref]]([ref])) ([7ffb79c]([ref]))
- **runtime-core:** disable block tracking when calling compiled slot function in template expressions ([f02e2f9]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **teleport:** only inherit el for non-patched nodes ([d4cc7b2]([ref])), closes [[ref]]([ref])

### Performance Improvements

- **reactivity:** improve ref performance by using class-based implementation ([[ref]]([ref])) ([07919e0]([ref]))

# [3.0.0-rc.6]([ref]) (2020-08-19)

### Bug Fixes

- **codeframe:** Added Math.max to prevent RangeError ([[ref]]([ref])) ([b14f4a5]([ref])), closes [[ref]]([ref])
- **compiler-core:** generate NEED_PATCH flag for element with vnode hooks ([24041b7]([ref]))
- **compiler-core:** v-if key error should only be checking same key on different branches ([de0c8a7]([ref]))
- **compiler-sfc:** custom blocks sourcemap ([[ref]]([ref])) ([619efd9]([ref]))
- **keep-alive:** fix activated hook invocation on nested components ([[ref]]([ref])) ([233d191]([ref])), closes [[ref]]([ref])
- **reactivity:** accept subtypes of collections ([[ref]]([ref])) ([d005b57]([ref]))
- **reactivity:** effect should still check sync self-trigger ([ac81dcf]([ref]))
- **reactivity:** readonly+reactive collection should also expose readonly+reactive values ([ed43810]([ref])), closes [[ref]]([ref])
- **reactivity:** use isExtensible instead of isFrozen ([[ref]]([ref])) ([2787c34]([ref])), closes [[ref]]([ref])
- **runtime-core:** avoid manual slot invocation in template expressions interfering with block tracking ([791eff3]([ref])), closes [[ref]]([ref])
- **runtime-core:** check if the key is string on undefined property warning ([[ref]]([ref])) ([ce78eac]([ref]))
- **runtime-core:** fix beforeUpdate call timing to allow state mutation ([1eb6067]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix Object props validation for objects with custom toStringTag ([6ccd9ac]([ref])), closes [[ref]]([ref])
- **runtime-core:** separate null vs. non-null ref value updates ([[ref]]([ref])) ([3991ff0]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** should correctly call `beforeEnter` inside `Suspense` ([[ref]]([ref])) ([bc6f252]([ref])), closes [[ref]]([ref])
- **runtime-core/scheduler:** allow component render functions to trigger itself ([611437a]([ref])), closes [[ref]]([ref])
- **runtime-core/scheduler:** only allow watch callbacks to be self-triggering ([09702e9]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core/scheduler:** prevent duplicate queue ([[ref]]([ref])) ([b2a9142]([ref]))
- **runtime-core/scheduler:** sort postFlushCbs to ensure refs are set before lifecycle hooks ([[ref]]([ref])) ([caccec3]([ref])), closes [[ref]]([ref])
- **runtime-dom:** fix v-on same computed handler on multiple elements ([1c967fc]([ref])), closes [[ref]]([ref])
- **runtime-dom:** patch `form` as an attribute ([[ref]]([ref])) ([00683fc]([ref])), closes [[ref]]([ref])
- **runtime-dom:** style binding multi value support ([0cd98c3]([ref])), closes [[ref]]([ref])
- **runtome-core:** do not cache property access in beforeCreate hook ([f6afe70]([ref])), closes [[ref]]([ref])
- **teleport:** always inherit root DOM nodes on patch ([[ref]]([ref])) ([517c2b8]([ref])), closes [[ref]]([ref])
- **transition:** transition should accept multiple handlers on same event ([48576e5]([ref])), closes [[ref]]([ref])
- **types:** handling PropType<Function> with default value ([[ref]]([ref])) ([c2913d5]([ref])), closes [[ref]]([ref])
- **types/jsx:** update innerHTML property in jsx typing ([[ref]]([ref])) ([b984d47]([ref]))
- **watch:** allow handler to be a string ([[ref]]([ref])) ([b5f91ff]([ref])), closes [[ref]]([ref])
- **watch:** exhaust pre-flush watchers + avoid duplicate render by pre-flush watchers ([a0e34ce]([ref])), closes [[ref]]([ref])
- **watch:** pre-flush watcher watching props should trigger before component update ([d4c17fb]([ref])), closes [[ref]]([ref])
- **watch:** should trigger watcher callback on triggerRef when watching ref source ([fce2689]([ref])), closes [[ref]]([ref])

### Features

- **compiler-core:** add `comments` parser option ([[ref]]([ref])) ([62b9d02]([ref]))
- **reactivity:** return array when calling `toRefs` on array ([[ref]]([ref])) ([4172fdb]([ref])), closes [[ref]]([ref])
- **runtime-core:** pass current props to prop default value functions ([0d508e9]([ref])), closes [[ref]]([ref])

# [3.0.0-rc.5]([ref]) (2020-07-28)

### Bug Fixes

- **build:** fix component resolution when disabling options API ([a75b8a2]([ref])), closes [[ref]]([ref])
- **compiler-core:** always compile Teleport and Suspense as blocks ([fbf865d]([ref]))
- **compiler-core:** prevent generating invalid code for v-bind with empty expression ([[ref]]([ref])) ([d452723]([ref]))
- **compiler-core/v-on:** only cache empty handler when the option is used ([5fbd1f4]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** `less` and `stylus` output deps path is absolute p… ([[ref]]([ref])) ([578f25c]([ref]))
- **compiler-sfc:** fix rewrite named export default ([[ref]]([ref])) ([452edb7]([ref]))
- **hmr:** should update el for `HYDRATE_EVENTS` patchFlags node ([[ref]]([ref])) ([de62cc0]([ref]))
- **reactivity:** avoid tracking internal symbols in has trap ([7edfdf7]([ref])), closes [[ref]]([ref])
- **reactivity:** fix ref mutation debugger event values ([b7ef38b]([ref]))
- **runtime-core:** dev root resolution should differentiate user comments vs v-if comments ([355c052]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix scheduler dedupe when not flushing ([4ef5c8d]([ref]))
- **runtime-core:** respect render function from mixins ([354d79c]([ref])), closes [[ref]]([ref])
- **runtime-core:** scheduler should allow intentional self triggering effects ([c27dfe1]([ref])), closes [[ref]]([ref])
- **runtime-core:** use correct container for moving `Teleport` content ([[ref]]([ref])) ([04a4eba]([ref]))
- **style-vars:** fix css vars on component with suspense as root ([[ref]]([ref])) ([07ece2e]([ref]))
- **v-model:** enable v-model type detection on custom elements ([0b3b1cf]([ref]))
- runtime compilation marker should be applied in exposed compile function ([b3b65b4]([ref]))
- **transition:** should call transition hooks inside already resolved suspense ([[ref]]([ref])) ([2a633c8]([ref])), closes [[ref]]([ref])
- **v-model:** allow v-model usage on declared custom elements ([71c3c6e]([ref])), closes [[ref]]([ref])

### Features

- **reactivity:** `proxyRefs` method and `ShallowUnwrapRefs` type ([[ref]]([ref])) ([aa06b10]([ref]))
- **sfc:** support resolving template components from `<script setup>` exports ([6f5d840]([ref]))
- support delimiters option for runtime compilation ([ba17c87]([ref])), closes [[ref]]([ref])

### BREAKING CHANGES

- **reactivity:** template auto ref unwrapping are now applied shallowly,
  i.e. only at the root level. See [ref] for
  more details.

# [3.0.0-rc.4]([ref]) (2020-07-21)

### Bug Fixes

- **deps:** move @babel/types back to dependencies ([11c2ad4]([ref]))

# [3.0.0-rc.3]([ref]) (2020-07-21)

### Bug Fixes

- **build:** make transition tree-shakeable again ([ad199e1]([ref]))
- **compiler-sfc:** `<style vars scoped>` prefixing should only apply to pre-transform source ([4951d43]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** use correct importer with `useCssVars` ([[ref]]([ref])) ([6f148d0]([ref]))
- **runtime-core:** do not use bail patchFlag on cloned vnodes ([6390ddf]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix attr fallthrough on compiled framgent w/ single static element + comments ([1af3531]([ref]))
- **v-model:** v-model listeners should not fallthrough to plain element root ([c852bf1]([ref])), closes [[ref]]([ref])
- **watch:** fix watching reactive array ([[ref]]([ref])) ([288b4ea]([ref])), closes [[ref]]([ref])

### Features

- **compiler-core/internal:** add `onContextCreated` option to `generate` ([[ref]]([ref])) ([615dccd]([ref]))
- **runtime-core:** respect function name when using `defineComponent` function shorthand ([[ref]]([ref])) ([304830a]([ref]))
- provide ability to overwrite feature flags in esm-bundler builds ([54727f9]([ref]))
- **computed:** add readonly flag if no setter is provided ([[ref]]([ref])) ([dabdc5e]([ref]))

# [3.0.0-rc.2]([ref]) (2020-07-19)

### Bug Fixes

- **compiler-core:** fix v-if + v-for on `<template>` ([af7e100]([ref])), closes [[ref]]([ref])
- **compiler-core/v-on:** fix codegen for event handler with newlines ([[ref]]([ref])) ([f9826fa]([ref]))
- **compiler-sfc:** use `filename` from options when compile styl preprocessor ([[ref]]([ref])) ([0526e5d]([ref]))
- **keep-alive:** handle "0" as cache key ([[ref]]([ref])) ([2deb0c7]([ref])), closes [[ref]]([ref])
- **runtime-core/hmr:** only use cloneNode mount optimization in prod ([4655d69]([ref])), closes [[ref]]([ref])
- **watch:** callback not called when using `flush:sync` ([[ref]]([ref])) ([8facaef]([ref]))

# [3.0.0-rc.1]([ref]) (2020-07-17)

### Bug Fixes

- **watch:** post flush watchers should not fire when component is unmounted ([341b30c]([ref])), closes [[ref]]([ref])

### Features

- **types:** deny unknown attributes on component by default ([[ref]]([ref])) ([5d8a64d]([ref])), closes [[ref]]([ref])
- **types:** expose `DeepReadonly` type ([[ref]]([ref])) ([527c2c8]([ref]))
- Initial devtools support ([[ref]]([ref])) ([568b6db]([ref]))

# [3.0.0-beta.24]([ref]) (2020-07-16)

### Bug Fixes

- **compiler-sfc:** fix preprocessor filename access ([9cb29ee]([ref]))

# [3.0.0-beta.23]([ref]) (2020-07-16)

### Bug Fixes

- **compiler-sfc:** fix `useCssVars` codegen ([9b5ff2b]([ref]))
- **compiler-sfc:** prohibit src usage for `<script setup>` + do not ([af4b0c2]([ref]))
- **runtime-dom:** unref when setting `useCssVars` ([44e6da1]([ref]))
- **slots:** properly force update on forwarded slots ([aab99ab]([ref])), closes [[ref]]([ref])

### Features

- **compiler-sfc:** export dependencies for css and css preprocessors ([[ref]]([ref])) ([e41d831]([ref]))

### Performance Improvements

- **runtime-core:** avoid duplicate `postFlushCb` invocation ([165068d]([ref])), closes [[ref]]([ref])

# [3.0.0-beta.22]([ref]) (2020-07-15)

### Bug Fixes

- **compiler-core:** generate incremental keys for `v-if/else-if/else` chains ([[ref]]([ref])) ([64c7b2f]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** `<script setup>` warning ([9146cc4]([ref]))
- **hmr:** fix hmr updates for reused hoisted trees ([5f61aa0]([ref]))
- **runtime-core:** do not call transition enter hooks when mounting in suspense ([[ref]]([ref])) ([246ec5c]([ref])), closes [[ref]]([ref])
- **v-model:** handle more edge cases in `looseEqual()` ([[ref]]([ref])) ([fe1b27b]([ref]))

### Features

- **types/reactivity:** use `DeepReadonly` type for `readonly` return type ([[ref]]([ref])) ([b772bba]([ref])), closes [[ref]]([ref])

# [3.0.0-beta.21]([ref]) (2020-07-14)

### Bug Fixes

- **compiler-dom:** fix v-on `.left` `.right` modifier handling ([6b63ba2]([ref]))
- **runtime-core:** avoid `scopeId` as attr for slot nodes with same `scopeId` ([[ref]]([ref])) ([583a1c7]([ref])), closes [[ref]]([ref])
- **runtime-core/emits:** merge emits options from mixins/extends ([ba3b3cd]([ref])), closes [[ref]]([ref])
- **runtime-dom:** remove attrs with nullish values ([cb6a091]([ref])), closes [[ref]]([ref])
- **runtime-dom/v-on:** only block event handlers based on attach timestamp ([8b320cc]([ref])), closes [[ref]]([ref])
- **slots:** differentiate dynamic/static compiled slots ([65beba9]([ref])), closes [[ref]]([ref])
- **v-on:** capitalize dynamic event names ([9152a89]([ref]))
- **v-on:** refactor DOM event options modifier handling ([380c679]([ref])), closes [[ref]]([ref])

### Features

- ssr support for `<style vars>` ([b9595e6]([ref]))
- **compiler-sfc:** `<script setup>` support (experimental) ([4c43d4e]([ref]))
- **compiler-sfc:** `<style vars>` CSS variable injection ([bd5c3b9]([ref]))
- **compiler-sfc:** allow using :deep, :global & :slotted for short in `<style scoped>` ([f3cc41f]([ref]))
- **runtime-dom:** useCssVars ([9f706a9]([ref]))

# [3.0.0-beta.20]([ref]) (2020-07-08)

### Bug Fixes

- **compiler-core/v-on:** bail caching for member expression handlers on components ([87c2a1e]([ref])), closes [[ref]]([ref])
- **compiler-dom:** should ignore and warn side effect tags like script and style ([5e52f4e]([ref]))
- **runtime-core:** should allow v-model listeners to fallthrough, but ignore for warning ([903e8f6]([ref])), closes [[ref]]([ref])

### Features

- **types:** expose `WritableComputedRef` ([[ref]]([ref])) ([220db9b]([ref]))

# [3.0.0-beta.19]([ref]) (2020-07-07)

### Bug Fixes

- **compiler-core:** add `\r` to accepted chars after end tag name ([[ref]]([ref])) ([64e2f46]([ref])), closes [[ref]]([ref])
- **keep-alive:** fix keep-alive with scopeId/fallthrough attrs ([d86b01b]([ref])), closes [[ref]]([ref])
- **runtime-core/template-ref:** template ref used in the same template should trigger update ([36b6b4f]([ref])), closes [[ref]]([ref])
- **runtime-dom:** should set `<input list="...">` as attribute ([441c236]([ref])), closes [[ref]]([ref])
- **runtime-dom/style:** fix `patchStyle` on falsy next value ([[ref]]([ref])) ([77538ec]([ref])), closes [[ref]]([ref])
- **ssr:** support dynamic components that resolve to element or vnode ([41db49d]([ref])), closes [[ref]]([ref])
- **types/tsx:** add `JSX.IntrinsicAttributes` definition ([[ref]]([ref])) ([a5b4332]([ref])), closes [[ref]]([ref])
- **v-model:** consistent nullish value handling with 2.x ([[ref]]([ref])) ([425335c]([ref])), closes [[ref]]([ref])
- **v-model:** should ignore compiled v-model listeners in attr fallthrough ([6dd59ee]([ref])), closes [[ref]]([ref])
- **watch:** stop instance-bound watchers in post render queue ([58b0706]([ref])), closes [[ref]]([ref])

# [3.0.0-beta.18]([ref]) (2020-07-02)

### Bug Fixes

- **runtime-core:** avoid accidental access of `Object.prototype` properties ([f3e9c1b]([ref]))
- ensure vnode hooks are called consistently regardless of keep-alive ([4e8e689]([ref]))
- **runtime-core:** pass unmount into initial mount patch prop ([2bdb5c1]([ref]))
- **runtime-dom:** allow force updating value bindings for controlled inputs ([b3536d8]([ref])), closes [[ref]]([ref])
- **slots:** make compiled slot marker non-enumerable ([062835d]([ref])), closes [[ref]]([ref])

### Features

- **runtime-core:** support creating vnode from existing vnode ([c9629f2]([ref]))

# [3.0.0-beta.17]([ref]) (2020-06-30)

### Bug Fixes

- **runtime-dom:** allow force updating value bindings for controlled inputs ([b3536d8]([ref])), closes [[ref]]([ref])
- **slots:** make compiled slot marker non-enumerable ([062835d]([ref])), closes [[ref]]([ref])

# [3.0.0-beta.16]([ref]) (2020-06-29)

### Bug Fixes

- **BaseTransition:** collect correct children with slot passthrough in `Transition` ([[ref]]([ref])) ([d4cd128]([ref])), closes [[ref]]([ref])
- **BaseTransition:** fix `BaseTransition` delayed leave with mode `in-out` ([[ref]]([ref])) ([2ff8dca]([ref])), closes [[ref]]([ref])
- **compiler-core:** ignore comment nodes in transition children ([e52b7cd]([ref])), closes [[ref]]([ref])
- **compiler-core:** should not prefix object method ([[ref]]([ref])) ([35dbef2]([ref]))
- **compiler-core:** skip empty expressions when validating expressions in browser mode ([afb231e]([ref]))
- **compiler-core/v-on:** pass noninitial arguments in cached event handlers ([[ref]]([ref])) ([7e28173]([ref]))
- **compiler-sfc:** `transformAssetUrl` should ignore inline data url ([[ref]]([ref])) ([90c285c]([ref]))
- **runtime-core:** always check props presence in public instance proxy ([e0d19a6]([ref])), closes [[ref]]([ref])
- **runtime-core:** `cloneVNode` should preserve correct ctx instance when normalizing ref ([be69bee]([ref])), closes [[ref]]([ref])
- **runtime-core:** component root should inherit `scopeId` from `VNode` ([f3f94e4]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix component name inference in warnings ([e765d81]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix parent el update on nested HOC self-update ([[ref]]([ref])) ([6c8bfa1]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix `scopeId` inheritance for component inside slots ([978d952]([ref]))
- **runtime-core:** handle patch flag de-op from cloned vnode ([0dd5cde]([ref])), closes [[ref]]([ref])
- **runtime-core:** properly capitalize v-on object keys ([[ref]]([ref])) ([250eb4a]([ref]))
- **runtime-core:** should remove no longer present camelCase props ([[ref]]([ref])) ([1c4e1b6]([ref])), closes [[ref]]([ref])
- **slots:** filter out compiler marker from resolved slots ([70ea76a]([ref])), closes [[ref]]([ref])
- **ssr:** fix ssr scopeId on component root ([afe13e0]([ref]))
- **ssr:** handle fallthrough attrs in ssr compile output ([d5dbd27]([ref]))
- **transition:** enter/leave hook timing consistency with v2 ([bf84ac8]([ref])), closes [[ref]]([ref])
- **transition:** fix appear hooks handling ([7ae70ea]([ref]))
- **transition:** fix css:false with hooks with no explicit done callback ([9edbc27]([ref])), closes [[ref]]([ref])
- **transition:** fix dom transition cancel hooks not being called ([acd3156]([ref]))
- **transition-group:** vue 2 compatible handling of transition-group w/ multiple v-for children ([86d3972]([ref])), closes [[ref]]([ref])
- **types:** ensure correct public props interface for `defineComponent` instance type ([2961e14]([ref])), closes [[ref]]([ref])
- **types:** export `ComponentOptionsMixin` ([[ref]]([ref])) ([68e2d6c]([ref]))
- **types:** should unwrap array -> object -> ref ([82b28a5]([ref]))
- **v-show:** fix v-show unmount with falsy value ([[ref]]([ref])) ([d7beea0]([ref])), closes [[ref]]([ref])

### Features

- **runtime-core:** expose version on app instance ([056cac9]([ref])), closes [[ref]]([ref])
- **ssr:** `renderToStream` ([[ref]]([ref])) ([6bc0e0a]([ref]))

### Performance Improvements

- **compiler-core:** treat v-for with constant exp as a stable fragment ([[ref]]([ref])) ([8a2cf21]([ref]))
- **reactivity:** should not track `__v_isRef` ([[ref]]([ref])) ([c43a6e6]([ref]))
- **ssr:** avoid unnecessary await ticks when unrolling sync buffers ([30584bc]([ref]))

# [3.0.0-beta.15]([ref]) (2020-06-12)

### Bug Fixes

- **build:** retain main vue package side effect for compiler registration ([dc986ad]([ref])), closes [[ref]]([ref])
- **compiler-core:** allow multiline expression on v-model and v-on ([[ref]]([ref])) ([958b6c8]([ref]))
- **compiler-core:** bail static stringfication even threshold is met ([[ref]]([ref])) ([64ec8bf]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix parsing for directive with dynamic argument containing dots ([0d26413]([ref]))
- **compiler-core:** support static slot names containing dots for 2.x compat ([825ec15]([ref])), closes [[ref]]([ref])
- **hmr:** force full update on nested child components ([[ref]]([ref])) ([8f2a748]([ref]))
- **reactivity:** fix toRaw for objects prototype inheriting reactive ([10bb34b]([ref])), closes [[ref]]([ref])
- **runtime-core:** should pass instance to patchProp on mount for event error handling ([[ref]]([ref])) ([aac9b03]([ref])), closes [[ref]]([ref])
- **runtime-core:** track access to $attrs ([6abac87]([ref])), closes [[ref]]([ref])
- always treat spellcheck and draggable as attributes ([4492b88]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix prod whitespace/comment removal ([f3623e4]([ref])), closes [[ref]]([ref])
- **compiler-dom:** add tfoot,caption,col element on bail stringification ([[ref]]([ref])) ([fbaf52a]([ref]))
- **compiler-dom:** bail stringification on table elements ([a938b61]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **compiler-sfc:** asset url transform should ignore direct hash urls ([5ddd9d2]([ref]))
- **compiler-ssr:** should escape template string interpolation chars in generated code ([5f15d9a]([ref]))
- **hmr:** force full update in child component on slot update ([2408a65]([ref]))
- **reactivity:** replaced ref in reactive object should be tracked ([[ref]]([ref])) ([80e1693]([ref]))
- **reactivity:** shallowReactive collection to not-readonly ([[ref]]([ref])) ([c97d1ba]([ref]))
- **runtime-core:** default value for function type prop ([[ref]]([ref])) ([d437a01]([ref])), closes [[ref]]([ref])
- **runtime-core:** mount children before setting element props ([8084156]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** respect props from mixins and extends ([2417a0c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** use array destructuring instead of object for edge compat ([[ref]]([ref])) ([4a5021e]([ref])), closes [[ref]]([ref])
- **runtime-dom:** compatibility for cases where event.timeStamp is 0 ([[ref]]([ref])) ([90c3532]([ref])), closes [[ref]]([ref])
- **ssr:** fix unintended error on `Teleport` hydration mismatch ([[ref]]([ref])) ([c463a71]([ref])), closes [[ref]]([ref])
- **types:** add RawSlots in h signature ([[ref]]([ref])) ([cab769f]([ref]))
- bail stringification for slots ([9b5d13e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **ssr:** should set ref on hydration ([0a7932c]([ref]))
- run ci ([6b889e7]([ref]))

### Features

- **compiler:** better warning for invalid expressions in function/browser mode ([e29f0b3]([ref])), closes [[ref]]([ref])
- **runtime-core:** add inheritRef option + make `<transition>` & `<keep-alive>` inherit refs ([38f2d23]([ref]))
- **types:** adjust type exports for manual render function and tooling usage ([e4dc03a]([ref])), closes [[ref]]([ref])
- **types:** mixins/extends support in TypeScript ([[ref]]([ref])) ([d3c436a]([ref]))
- **types:** support typing directive value via generic argument ([[ref]]([ref])) ([419b86d]([ref])), closes [[ref]]([ref])
- **types:** update to TypeScript 3.9 ([[ref]]([ref])) ([97dedeb]([ref]))

### Performance Improvements

- only patch string style when value has changed ([[ref]]([ref])) ([d4e9b19]([ref])), closes [[ref]]([ref])
- optimize LRU access in keep-alive ([[ref]]([ref])) ([1f2926a]([ref]))

# [3.0.0-beta.14]([ref]) (2020-05-18)

### Bug Fixes

- **compiler-dom:** should bail stringification on runtime constant regardless of position ([dd2bfb5]([ref])), closes [[ref]]([ref])
- **reactivity:** shallowReactive for collections ([[ref]]([ref])) ([488e2bc]([ref])), closes [[ref]]([ref])
- **runtime-dom:** event handlers with modifiers should get all event arguments ([[ref]]([ref])) ([ab86b19]([ref]))
- **Transition:** fix validate duration ([[ref]]([ref])) ([d73a508]([ref]))
- **v-model:** should not trigger updates during input composition ([[ref]]([ref])) ([83b7158]([ref]))

### Features

- **watch:** support directly watching reactive object in multiple sources with deep default ([[ref]]([ref])) ([ba62ccd]([ref]))

# [3.0.0-beta.13]([ref]) (2020-05-17)

### Features

- improve static content stringification ([d965bb6]([ref]))

# [3.0.0-beta.12]([ref]) (2020-05-11)

### Bug Fixes

- **hmr:** static child traversal should only affect elements ([2bc6a8c]([ref]))

# [3.0.0-beta.11]([ref]) (2020-05-11)

### Bug Fixes

- **hmr:** always force full child component props update in HMR mode ([1b946c8]([ref]))
- **hmr:** ensure static nodes inherit DOM element in hmr mode ([66c5a55]([ref])), closes [[ref]]([ref])
- **runtime-core:** should not take unmount children fast path for v-for fragments ([5b8883a]([ref])), closes [[ref]]([ref])
- **transition:** should reset enter class after appear ([[ref]]([ref])) ([697de07]([ref]))

### Features

- **runtime-core:** expose isVNode ([a165d82]([ref]))

# [3.0.0-beta.10]([ref]) (2020-05-07)

### Bug Fixes

- **compiler:** warn against v-bind with empty attribute value ([675330b]([ref])), closes [[ref]]([ref])
- **compiler-dom:** bail static stringfication on non-attr bindings ([304ab8c]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** should not transform external asset url with ([d662118]([ref]))
- **compiler-sfc:** template with alt lang should be parsed as raw text ([d10835a]([ref])), closes [[ref]]([ref])
- **reactivity:** fix `__proto__` access on proxy objects ([[ref]]([ref])) ([037fa07]([ref]))
- **reactivity:** use correct thisArg for collection method callbacks ([[ref]]([ref])) ([e08f6f0]([ref]))
- **runtime-dom/style:** normalize string when merging styles ([[ref]]([ref])) ([2d9f136]([ref]))

### Code Refactoring

- **compiler/types:** convert compiler options documentation to jsdoc ([e58beec]([ref]))

### Features

- **compiler-sfc:** improve sfc source map generation ([698c8d3]([ref]))
- **types:** re-expose trasnformVNodeArgs ([40166a8]([ref]))

### Performance Improvements

- **compiler-sfc:** improve asset url transform efficiency ([c5dcfe1]([ref]))
- **compiler-sfc:** only add character mapping if not whitespace ([2f69167]([ref]))

### BREAKING CHANGES

- **compiler/types:** `getTextMode` compiler option signature has changed from

  ```ts
  ;(tag: string, ns: string, parent: ElementNode | undefined) => TextModes
  ```

  to

  ```ts
  ;(node: ElementNode, parent: ElementNode | undefined) => TextModes
  ```

# [3.0.0-beta.9]([ref]) (2020-05-04)

### Bug Fixes

- **compiler:** bail stringification on runtime constant expressions ([f9a3766]([ref]))
- **transitionGroup:** fix transition children resolving condition ([f05aeea]([ref]))

### Features

- **compiler-sfc:** support transforming absolute asset urls ([6a0be88]([ref]))

### BREAKING CHANGES

- **compiler-sfc:** `@vue/compiler-sfc`'s `transformAssetUrlsBase` option
  has been removed. It is merged into `trasnformAssetUrls` which now also
  accepts the format of

  ```ts
  {
    base?: string
    includeAbsolute?: string
    tags?: { [name: string]: string[] }
  }
  ```

# [3.0.0-beta.8]([ref]) (2020-05-04)

### Bug Fixes

- **hmr:** handle cases where instances with same id having different definitions ([01b7e90]([ref]))
- **reactivity:** avoid polluting Object prototype ([f40f3a0]([ref]))
- **reactivity:** check own property for existing proxy of target ([6be2b73]([ref])), closes [[ref]]([ref])
- **transitionGroup:** inner children should skip comment node ([[ref]]([ref])) ([26a50ce]([ref]))
- **types/reactivity:** fix ref type inference on nested reactive properties with .value ([bc1f097]([ref])), closes [[ref]]([ref])

### Features

- **shared:** support Map and Set in toDisplayString ([3c60d40]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **types:** re-expose resolve asset utitlies and registerRuntimeCompiler in type definitions ([64ef7c7]([ref])), closes [[ref]]([ref])
- **watch:** support directly watching reactive object with deep default ([6b33cc4]([ref])), closes [[ref]]([ref])

# [3.0.0-beta.7]([ref]) (2020-05-02)

### Bug Fixes

- **warn:** cast symbols to strings ([[ref]]([ref])) ([71a942b]([ref]))

### Features

- **compiler-sfc:** add transformAssetUrlsBase option ([36972c2]([ref]))
- **types:** re-expose `withDirectives` as public type ([583ba0c]([ref]))

# [3.0.0-beta.6]([ref]) (2020-05-01)

### Bug Fixes

- **compiler-core:** hoist pure annotations should apply to all nested calls ([c5e7d8b]([ref]))
- **compiler-core:** hoisted vnode calls and scoped id calls should be marked pure ([cad25d9]([ref]))
- **compiler-ssr:** handle comments codegen + refactor ssr codegen transform ([6c60ce1]([ref]))
- **runtime-core:** avoid infinite warning loop for isRef check on component public proxy ([6233608]([ref])), closes [[ref]]([ref])
- **runtime-core:** cloned vnodes with extra props should de-opt ([08bf7e3]([ref]))
- **runtime-core:** fix slot fragment bail check ([ac6a6f1]([ref]))
- **runtime-core:** should call Suspense fallback unmount hook ([[ref]]([ref])) ([8b85aae]([ref])), closes [[ref]]([ref])
- **runtime-core:** should catch dom prop set TypeErrors ([98bee59]([ref])), closes [[ref]]([ref])
- **runtime-dom:** should not coerce nullish values to empty strings for non-string dom props ([20bc7ba]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
- **ssr:** fix escape and handling for raw Text, Comment and Static vnodes ([5b09e74]([ref]))
- **teleport:** teleport should always be tracked as dynamic child for unmount ([7f23555]([ref])), closes [[ref]]([ref])
- **types:** augment ref unwrap bail types in appropriate packages ([b40fcbc]([ref]))

### Code Refactoring

- **types:** mark internal API exports and exclude from d.ts ([c9bf7de]([ref]))

### Features

- **runtime-core:** warn against user properties with reserved prefixes ([1bddeea]([ref]))

### Performance Improvements

- instance public proxy should never be observed ([11f38d8]([ref]))

### BREAKING CHANGES

- **types:** Internal APIs are now excluded from type declarations.

# [3.0.0-beta.5]([ref]) (2020-04-30)

### Bug Fixes

- **compiler-ssr:** avoid unnecessary withCtx import ([08b4e88]([ref]))
- **hmr:** support hmr for static nodes ([386b093]([ref]))
- **hydration:** fix text mismatch warning ([e087b4e]([ref]))
- **keep-alive:** do not invoke onVnodeBeforeUnmount if is KeepAlive component ([[ref]]([ref])) ([239270c]([ref]))
- **transition-group:** should collect raw children with Fragment ([[ref]]([ref])) ([8ed3455]([ref])), closes [[ref]]([ref])
- **warning:** always check for component instance presence when formatting traces ([a0e2c12]([ref]))

### Features

- **runtime-core:** export queuePostFlushCb ([[ref]]([ref])) ([ba240eb]([ref]))

### types

- use more consistent naming for apiWatch type exports ([892fb6d]([ref]))

### BREAKING CHANGES

- Some watch API types are renamed.

  - `BaseWatchOptions` -> `WatchOptionsBase`
  - `StopHandle` -> `WatchStopHandle`

# [3.0.0-beta.4]([ref]) (2020-04-24)

### Bug Fixes

- **compiler-core:** dynamic component should always be made blocks ([7d0ab33]([ref])), closes [[ref]]([ref])
- **runtime-core:** dynamic component should support falsy values without warning ([ded92f9]([ref]))
- **runtime-core:** fix dynamic node tracking in dynamic component that resolves to plain elements ([dcf2458]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix key/ref resolution for cloneVNode ([d7379c7]([ref])), closes [[ref]]([ref])
- **runtime-core:** mixin options that rely on this context should be deferred ([ff4d1fc]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** only infer component name for object components ([e422b8b]([ref])), closes [[ref]]([ref])
- **slots:** compiled slot fallback should be functions ([[ref]]([ref])) ([2b19965]([ref])), closes [[ref]]([ref])
- **types:** fix ref(false) type to Ref<boolean> ([[ref]]([ref])) ([0bdd889]([ref]))
- **types:** make return type of `defineComponent` assignable to `Component` type ([[ref]]([ref])) ([f3a9b51]([ref])), closes [[ref]]([ref])

### Features

- **compiler-sfc:** add preprocessCustomRequire option ([20d425f]([ref]))
- **compiler-sfc:** built-in support for css modules ([fa216a0]([ref]))
- **reactivity:** add triggerRef API ([2acf3e8]([ref]))
- **types:** expose `ToRefs` type ([[ref]]([ref])) ([28b4c31]([ref]))

### Performance Improvements

- **reactivity:** ref should not trigger if value did not change ([b0d4df9]([ref])), closes [[ref]]([ref])

# [3.0.0-beta.3]([ref]) (2020-04-20)

### Bug Fixes

- **runtime-core:** should not cast prop value if prop did not change ([171cfa4]([ref])), closes [[ref]]([ref])
- **warn:** fix component name inference in warning trace ([0278992]([ref]))

### Features

- **build:** provide more specific warnings for runtime compilation ([e954ba2]([ref])), closes [[ref]]([ref])
- **runtime-core:** improve warning for extraneous event listeners ([[ref]]([ref])) ([cebad64]([ref])), closes [[ref]]([ref])
- **runtime-core:** more specific warning for failed v-on fallthrough ([ab844fd]([ref])), closes [[ref]]([ref])
- **warn:** infer anonymous component named based on resolve name ([dece610]([ref]))

### Performance Improvements

- **core:** use `startsWith` instead of `indexOf` ([[ref]]([ref])) ([054ccec]([ref]))

# [3.0.0-beta.2]([ref]) (2020-04-17)

### Bug Fixes

- **runtime-core:** fix user attached public instance properties that start with "$" ([d7ca1c5]([ref]))
- **watch:** fix deep watchers on refs containing primitives ([[ref]]([ref])) ([99fd158]([ref]))

### Features

- **types:** expose `ComponentCustomOptions` for declaring custom options ([c0adb67]([ref]))
- **types:** expose `ExtractPropTypes` ([[ref]]([ref])) ([4cf5e07]([ref]))
- **types** add `ComponentCustomProperties` interface ([[ref]]([ref])) ([be21cfb]([ref]))

# [3.0.0-beta.1]([ref]) (2020-04-16)

### Bug Fixes

- **reactivity:** remove Symbol.observable ([[ref]]([ref])) ([4d014dc]([ref]))

### Code Refactoring

- **reactivity:** adjust APIs ([09b4202]([ref]))

### Features

- **runtime-core:** skip emit warn if has equivalent onXXX prop ([0709380]([ref]))

### Performance Improvements

- **runtime-core:** use raw context on component options init ([bfd6744]([ref]))

### BREAKING CHANGES

- **reactivity:** Reactivity APIs adjustments:

* `readonly` is now non-tracking if called on plain objects.
  `lock` and `unlock` have been removed. A `readonly` proxy can no
  longer be directly mutated. However, it can still wrap an already
  reactive object and track changes to the source reactive object.

* `isReactive` now only returns true for proxies created by `reactive`,
  or a `readonly` proxy that wraps a `reactive` proxy.

* A new utility `isProxy` is introduced, which returns true for both
  reactive or readonly proxies.

* `markNonReactive` has been renamed to `markRaw`.

# [3.0.0-alpha.13]([ref]) (2020-04-15)

### Bug Fixes

- **compiler-core:** should not generate CLASS/STYLE patch flags on components ([a6e2b10]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix kebab-case props update ([7cbf684]([ref])), closes [[ref]]([ref])
- **runtime-core:** should resolve value instead of delete for dynamic props with options ([c80b857]([ref]))
- **runtime-dom:** fix patching for attributes starting with `on` ([6eb3399]([ref])), closes [[ref]]([ref])
- **runtime-dom:** should patch svg innerHtml ([[ref]]([ref])) ([27b5c71]([ref]))
- **runtime-dom/v-on:** support event.stopImmediatePropagation on multiple listeners ([d45e475]([ref])), closes [[ref]]([ref])
- **scheduler:** sort jobs before flushing ([78977c3]([ref])), closes [[ref]]([ref]) [/[ref]](https://github.com//[ref])
- **types:** UnwrapRef should bail on DOM element types ([[ref]]([ref])) ([33ccfc0]([ref])), closes [[ref]]([ref])

### Code Refactoring

- **reactivity:** remove stale API `markReadonly` ([e8a866e]([ref]))
- **runtime-core:** remove emit return value ([55566e8]([ref]))

### Features

- **reactivity:** add support for `customRef` API ([b83c580]([ref]))
- **reactivity:** add support for `toRef` API ([486dc18]([ref]))
- **runtime-core:** detect and warn against components made reactive ([2e06f5b]([ref])), closes [[ref]]([ref])
- **runtime-core:** warn async data() ([3e7bb7d]([ref]))

### Reverts

- Revert "feat(reactivity): add effect to public api ([ref])" ([ref]) ([9e9d264]([ref])), closes [[ref]]([ref]) [[ref]]([ref])

### BREAKING CHANGES

- **reactivity:** `markReadonly` has been removed.
- **runtime-dom:** Only props starting with `on` followed by an uppercase
  letter or a non-letter character are considered event listeners.
- **runtime-core:** this.$emit() and setupContext.emit() no longer
  return values. For logic that relies on return value of listeners,
  the listener should be declared as an `onXXX` prop and be called
  directly. This still allows the parent component to pass in
  a handler using `v-on`, since `v-on:foo` internally compiles
  to `onFoo`.

      ref: [ref]

# [3.0.0-alpha.12]([ref]) (2020-04-08)

### Bug Fixes

- **compiler:** should not condense `&nbsp;` ([8c17535]([ref])), closes [[ref]]([ref])
- **compiler:** should only strip leading newline directly in pre tag ([be666eb]([ref]))
- **compiler:** support full range of entity decoding in browser builds ([1f6e72b]([ref]))
- **compiler-core:** elements with dynamic keys should be forced into blocks ([d531686]([ref])), closes [[ref]]([ref])
- **reactivity:** track reactive keys in raw collection types ([5dcc645]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix globalProperties in check on instance render proxy ([c28a919]([ref]))
- **runtime-core:** set fragment root children should also update dynamicChildren ([[ref]]([ref])) ([a27e9ee]([ref])), closes [[ref]]([ref])
- **runtime-dom:** fix getModelAssigner order in vModelCheckbox ([[ref]]([ref])) ([da1fb7a]([ref]))
- **runtime-dom:** support native onxxx handlers ([2302dea]([ref])), closes [[ref]]([ref])
- **slots:** should update compiled dynamic slots ([8444078]([ref]))
- **transition:** fix dynamic transition update on nested HOCs ([b8da8b2]([ref]))
- **transition:** should ship props declarations in production ([4227831]([ref]))
- **types:** accept generic Component type in h() ([c1d5928]([ref])), closes [[ref]]([ref])
- **v-model:** handle dynamic assigners and array assigners ([f42d11e]([ref])), closes [[ref]]([ref])

### Features

- **asyncComponent:** add `onError` option for defineAsyncComponent ([e804463]([ref]))
- **runtime-core:** improve component public instance proxy inspection ([899287a]([ref]))

### BREAKING CHANGES

- **compiler:** compiler options have been adjusted.
  - new option `decodeEntities` is added.
  - `namedCharacterReferences` option has been removed.
  - `maxCRNameLength` option has been removed.
- **asyncComponent:** `retryWhen` and `maxRetries` options for
  `defineAsyncComponent` has been replaced by the more flexible `onError`
  option, per [ref]

# [3.0.0-alpha.11]([ref]) (2020-04-04)

### Bug Fixes

- **compiler:** fix pre tag whitespace handling ([7f30cb5]([ref])), closes [[ref]]([ref])
- **compiler-core/slots:** should support on-component named slots ([a022b63]([ref]))
- **compiler-sfc:** always use offset for template block sourcemaps ([[ref]]([ref])) ([db50009]([ref]))
- **inject:** allow default value to be `undefined` ([[ref]]([ref])) ([94562da]([ref])), closes [[ref]]([ref])
- **portal:** portal should always remove its children when unmounted ([16cd8ee]([ref]))
- **reactivity:** scheduled effect should not execute if stopped ([0764c33]([ref])), closes [[ref]]([ref])
- **runtime-core:** support attr merging on child with root level comments ([e42cb54]([ref])), closes [[ref]]([ref])
- **runtime-dom:** v-cloak should be removed after compile on the root element ([[ref]]([ref])) ([0ed147d]([ref])), closes [[ref]]([ref])
- **runtime-dom:** properly support creating customized built-in element ([b1d0b04]([ref]))
- **transition:** warn only when there is more than one rendered child ([[ref]]([ref])) ([37b1dc8]([ref]))
- **types:** allow use PropType with Function ([[ref]]([ref])) ([026eb72]([ref])), closes [[ref]]([ref])
- **types:** export missing types from runtime-core ([[ref]]([ref])) ([412ec86]([ref]))
- **types/reactivity:** add generics constraint for markNonReactive ([f3b6559]([ref])), closes [[ref]]([ref])

### Code Refactoring

- **runtime-core:** adjust attr fallthrough behavior ([21bcdec]([ref]))
- rename `<portal>` to `<teleport>` ([eee5095]([ref]))
- **runtime-core:** rename `createAsyncComponent` to `defineAsyncComponent` ([[ref]]([ref])) ([ebc5873]([ref]))

### Features

- **asyncComponent:** retry support ([c01930e]([ref]))
- **compiler-core:** export `transformElement` from compiler-core ([[ref]]([ref])) ([20f4965]([ref]))
- **compiler-core:** support v-is ([b8ffbff]([ref]))
- **portal:** hydration support for portal disabled mode ([b74bab2]([ref]))
- **portal:** SSR support for multi portal shared target ([e866434]([ref]))
- **portal:** SSR support for portal disabled prop ([9ed9bf3]([ref]))
- **portal:** support disabled prop ([8ce3da0]([ref]))
- **portal:** support multiple portal appending to same target ([aafb880]([ref]))
- **reactivity:** add effect to public api ([[ref]]([ref])) ([6fba241]([ref]))
- **runtime-core:** config.performance tracing support ([e93e426]([ref]))
- **runtime-core:** emits validation and warnings ([c7c3a6a]([ref]))
- **runtime-core:** failed component resolution should fallback to native element ([cb31eb4]([ref]))
- **runtime-core:** support app.config.globalProperties ([27873db]([ref]))
- **runtime-core:** type and attr fallthrough support for emits option ([bf473a6]([ref]))
- **templateRef:** should work with direct reactive property ([449ab03]([ref])), closes [[ref]]([ref])
- **templateRef:** support template ref for all vnode types ([55b364d]([ref]))

### BREAKING CHANGES

- **runtime-core:** attribute fallthrough behavior has been adjusted
  according to [ref]
- `<portal>` has been renamed to `<teleport>`.

  `target` prop is also renamed to `to`, so the new usage will be:

  ```html
  <Teleport to="#modal-layer" :disabled="isMobile">
    <div class="modal">hello</div>
  </Teleport>
  ```

  The primary reason for the renaming is to avoid potential naming
  conflict with [native portals](https://wicg.github.io/portals/).

- **asyncComponent:** async component `error` and `loading` options have been
  renamed to `errorComponent` and `loadingComponent` respectively.
- **runtime-core:** `createAsyncComponent` has been renamed to `defineAsyncComponent` for consistency with `defineComponent`.

# [3.0.0-alpha.10]([ref]) (2020-03-24)

### Bug Fixes

- fix option merge global mixins presence check ([10ad965]([ref]))
- **compiler-core:** assign patchFlag for template v-if fragment ([a1da9c2]([ref])), closes [[ref]]([ref])
- **compiler-core:** support interpolation in RCDATA mode (e.g. textarea) ([0831b98]([ref]))
- **keep-alive:** should update re-activated component with latest props ([1237387]([ref]))
- **reactivity:** should not observe frozen objects ([1b2149d]([ref])), closes [[ref]]([ref])
- **reactivity:** should not trigger map keys iteration when keys did not change ([45ba06a]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix boolean props validation ([3b282e7]([ref]))
- **runtime-dom:** invalid lineGradient svg tag ([[ref]]([ref])) ([d425818]([ref])), closes [[ref]]([ref])
- **TransitionGroup:** ignore comment node when warn (fix[[ref]]([ref])) ([[ref]]([ref])) ([0dba5d4]([ref]))
- do not drop SFC runtime behavior code in global builds ([4c1a193]([ref])), closes [[ref]]([ref])
- dynamic component fallback to native element ([f529dbd]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix component proxy props presence check ([b3890a9]([ref])), closes [[ref]]([ref])
- **suspense:** clear effects on suspense resolve ([ebc1ca8]([ref]))
- **transition:** fix duration prop validation ([0dc2478]([ref])), closes [[ref]]([ref])

### Features

- **asyncComponent:** SSR/hydration support for async component ([cba2f1a]([ref]))
- **runtime-core:** async component support ([c3bb316]([ref]))
- **runtime-core:** support `config.optionMergeStrategies` ([528621b]([ref]))
- add hook for transforming h's arguments ([[ref]]([ref])) ([b7d1e0f]([ref]))

### Performance Improvements

- **transform-vif:** don't need to createBlock for a component ([[ref]]([ref])) ([a3601e9]([ref]))

# [3.0.0-alpha.9]([ref]) (2020-03-16)

### Bug Fixes

- **build:** remove **RUNTIME_COMPILE** flag ([206640a]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix property shorthand detection ([586e5bb]([ref])), closes [[ref]]([ref])
- **compiler-ssr:** fix input w/ v-bind="obj" codegen ([3b40fc5]([ref]))
- **compiler-ssr:** should pass necessary tag names for dynamic v-bind ([a46f3b3]([ref]))
- **runtime-core:** always set invalid vnode type ([[ref]]([ref])) ([28a9bee]([ref]))
- **runtime-core:** empty boolean props ([[ref]]([ref])) ([c7ae269]([ref])), closes [[ref]]([ref])
- **runtime-core:** pass instance proxy as data() argument ([[ref]]([ref])) ([d9dd1d8]([ref]))
- **runtime-dom:** patch xlink attribute ([[ref]]([ref])) ([d318576]([ref]))
- simplify and use correct ctx in withCtx ([4dc8ffc]([ref]))
- **runtime-core:** pass prev value to hostPatchProp ([[ref]]([ref])) ([cd34603]([ref])), closes [[ref]]([ref])
- **runtime-core:** should allow empty string and 0 as valid vnode key ([[ref]]([ref])) ([54a0e93]([ref]))
- **types:** app.component should accept defineComponent return type ([[ref]]([ref])) ([1e9d131]([ref])), closes [[ref]]([ref])

### Code Refactoring

- **runtime-core:** adjust patchProp value arguments order ([ca5f39e]([ref]))

### Features

- **compiler-core:** wrap slot functions with render context ([ecd7ce6]([ref]))
- **compiler-sfc:** add ssr option ([3b2d236]([ref]))
- **runtime-core:** add special property to get class component options ([[ref]]([ref])) ([dd17fa1]([ref]))
- **runtime-core:** implement RFC-0020 ([bb7fa3d]([ref]))
- **runtime-core:** set context for manual slot functions as well ([8a58dce]([ref]))
- **server-renderer:** render suspense in vnode mode ([[ref]]([ref])) ([589aeb4]([ref]))
- **ssr:** compiler-ssr support for Suspense ([80c625d]([ref]))
- **ssr:** hide comment anchors during hydration in dev mode ([cad5bcc]([ref]))
- **ssr:** improve fragment mismatch handling ([60ed4e7]([ref]))
- **ssr:** support getSSRProps for vnode directives ([c450ede]([ref]))
- **ssr/suspense:** suspense hydration ([a3cc970]([ref]))
- **types:** export `ErrorTypes` ([[ref]]([ref])) ([760c3e0]([ref]))

### Reverts

- Revert "refactor(directives): remove binding.instance" ([2370166]([ref]))

### BREAKING CHANGES

- **runtime-core:** data no longer supports object format (per RFC-0020)
- **runtime-core:** `RendererOptions.patchProp` arguments order has changed

  The `prevValue` and `nextValue` position has been swapped to keep it
  consistent with other functions in the renderer implementation. This
  only affects custom renderers using the `createRenderer` API.

# [3.0.0-alpha.8]([ref]) (2020-03-06)

### Bug Fixes

- **directives:** ignore invalid directive hooks ([7971b04]([ref])), closes [[ref]]([ref])
- **portal:** fix portal placeholder text ([4397528]([ref]))
- **reactivity:** allow effect trigger inside no-track execution contexts ([274f81c]([ref])), closes [[ref]]([ref])
- **reactivity:** Map/Set identity methods should work even if raw value contains reactive entries ([cc69fd7]([ref])), closes [[ref]]([ref])
- **reactivity:** should not trigger length dependency on Array delete ([a306658]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure inherited attrs update on optimized child root ([6810d14]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **slots:** fix conditional slot ([3357ff4]([ref])), closes [[ref]]([ref])
- **ssr:** fix ssr on-the-fly compilation + slot fallback branch helper injection ([3be3785]([ref]))

### Code Refactoring

- **runtime-core:** adjust attr fallthrough behavior ([e1660f4]([ref])), closes [[ref]]([ref])
- **runtime-core:** revert setup() result reactive conversion ([e67f655]([ref]))

### Features

- **compiler-core:** switch to @babel/parser for expression parsing ([8449a97]([ref]))
- **compiler-ssr:** compile portal ([[ref]]([ref])) ([d8ed0e7]([ref]))
- **ssr:** hydration mismatch handling ([91269da]([ref]))

### BREAKING CHANGES

- **runtime-core:** adjust attr fallthrough behavior

  Updated per pending RFC [ref]

  - Implicit fallthrough now by default only applies for a whitelist
    of attributes (class, style, event listeners, a11y attributes, and
    data attributes).

  - Fallthrough is now applied regardless of whether the component has

- **runtime-core:** revert setup() result reactive conversion

  Revert 6b10f0c & a840e7d. The motivation of the original change was
  avoiding unnecessary deep conversions, but that can be achieved by
  explicitly marking values non-reactive via `markNonReactive`.

  Removing the reactive conversion behavior leads to an usability
  issue in that plain objects containing refs (which is what most
  composition functions will return), when exposed as a nested
  property from `setup()`, will not unwrap the refs in templates. This
  goes against the "no .value in template" intuition and the only
  workaround requires users to manually wrap it again with `reactive()`.

  So in this commit we are reverting to the previous behavior where
  objects returned from `setup()` are implicitly wrapped with
  `reactive()` for deep ref unwrapping.

# [3.0.0-alpha.7]([ref]) (2020-02-26)

### Bug Fixes

- **renderSlot:** set slot render as a STABLE_FRAGMENT ([[ref]]([ref])) ([8cb0b83]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix slot fallback + slots typing ([4a5b91b]([ref])), closes [[ref]]([ref])
- **runtime-core:** make watchEffect ignore deep option ([[ref]]([ref])) ([19a799c]([ref]))
- **runtime-core:** set appContext.provides to Object.create(null) ([[ref]]([ref])) ([04f83fa]([ref]))
- **template-explorer:** rename watch -> watchEffect ([[ref]]([ref])) ([59393dd]([ref]))
- **template-ref:** fix string template refs inside slots ([3eab143]([ref]))
- **types:** ref value type unwrapping should happen at creation time ([d4c6957]([ref]))
- **types:** shallowRef should not unwrap value type ([3206e5d]([ref]))

### Code Refactoring

- **directives:** remove binding.instance ([52cc7e8]([ref]))

### BREAKING CHANGES

- **directives:** custom directive bindings no longer expose instance

  This is a rarely used property that creates extra complexity in
  ensuring it points to the correct instance. From a design
  perspective, a custom directive should be scoped to the element and
  data it is bound to and should not have access to the entire
  instance in the first place.

# [3.0.0-alpha.6]([ref]) (2020-02-22)

### Bug Fixes

- **compiler-core:** should alias name in helperString ([[ref]]([ref])) ([7b987d9]([ref])), closes [[ref]]([ref])
- **compiler-dom:** properly stringify class/style bindings when hoisting static strings ([1b9b235]([ref]))
- **reactivity:** should trigger all effects when array length is mutated ([[ref]]([ref])) ([5fac655]([ref]))
- **sfc:** inherit parent scopeId on child root ([[ref]]([ref])) ([9547c2b]([ref]))
- **types:** improve ref typing, close [[ref]]([ref]) ([627b9df]([ref]))
- **types:** update setup binding unwrap types for 6b10f0c ([a840e7d]([ref])), closes [[ref]]([ref])

### Code Refactoring

- preserve refs in reactive arrays ([775a7c2]([ref])), closes [[ref]]([ref])

### Features

- **reactivity:** expose unref and shallowRef ([e9024bf]([ref]))
- **runtime-core:** add watchEffect API ([99a2e18]([ref]))

### Performance Improvements

- **effect:** optimize effect trigger for array length mutation ([[ref]]([ref])) ([76c7f54]([ref]))
- **reactivity:** only trigger all effects on Array length mutation if new length is shorter than old length ([33622d6]([ref]))

### BREAKING CHANGES

- **runtime-core:** replace `watch(fn, options?)` with `watchEffect`

  The `watch(fn, options?)` signature has been replaced by the new
  `watchEffect` API, which has the same usage and behavior. `watch`
  now only supports the `watch(source, cb, options?)` signature.

- **reactivity:** reactive arrays no longer unwraps contained refs

  When reactive arrays contain refs, especially a mix of refs and
  plain values, Array prototype methods will fail to function
  properly - e.g. sort() or reverse() will overwrite the ref's value
  instead of moving it (see [ref]).

  Ensuring correct behavior for all possible Array methods while
  retaining the ref unwrapping behavior is exceedingly complicated; In
  addition, even if Vue handles the built-in methods internally, it
  would still break when the user attempts to use a 3rd party utility
  function (e.g. lodash) on a reactive array containing refs.

  After this commit, similar to other collection types like Map and
  Set, Arrays will no longer automatically unwrap contained refs.

  The usage of mixed refs and plain values in Arrays should be rare in
  practice. In cases where this is necessary, the user can create a
  computed property that performs the unwrapping.

# [3.0.0-alpha.5]([ref]) (2020-02-18)

### Bug Fixes

- **compiler:** fix v-for fragment openBlock argument ([12fcf9a]([ref]))
- **compiler-core:** fix keep-alive when used in templates ([ade07c6]([ref])), closes [[ref]]([ref])
- **compiler-core:** only check is prop on `<component>` ([78c4f32]([ref]))
- **compiler-core:** relax error on unknown entities ([730d329]([ref])), closes [[ref]]([ref])
- **compiler-core:** should apply text transform to if branches ([e0f3c6b]([ref])), closes [[ref]]([ref])
- **compiler-core:** should not hoist element with cached + merged event handlers ([5455e8e]([ref]))
- **compiler-dom:** fix duplicated transforms ([9e51297]([ref]))
- **compiler-sfc:** handle empty nodes with src attribute ([[ref]]([ref])) ([2d56dfd]([ref]))
- **compiler-ssr:** import helpers from correct packages ([8f6b669]([ref]))
- **computed:** support arrow function usage for computed option ([2fb7a63]([ref])), closes [[ref]]([ref])
- **reactivity:** avoid cross-component dependency leaks in setup() ([d9d63f2]([ref]))
- **reactivity:** effect should handle self dependency mutations ([e8e6772]([ref]))
- **reactivity:** trigger iteration effect on Map.set ([e1c9153]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure renderCache always exists ([8383e54]([ref]))
- **runtime-core:** fix keep-alive tree-shaking ([5b43764]([ref]))
- **runtime-core:** fix ShapeFlags tree shaking ([0f67aa7]([ref]))
- **runtime-core:** handle component updates with only class/style bindings ([35d91f4]([ref]))
- **runtime-core:** render context set should not unwrap reactive values ([27fbfbd]([ref]))
- **runtime-core:** rework vnode hooks handling ([cfadb98]([ref])), closes [[ref]]([ref])
- **runtime-core:** should not return early on text patchFlag ([778f3a5]([ref]))
- **runtime-core/scheduler:** avoid duplicate updates of child component ([8a87074]([ref]))
- **runtime-core/scheduler:** invalidate job ([[ref]]([ref])) ([fe9da2d]([ref]))
- **runtime-core/watch:** trigger watcher with undefined as initial value ([[ref]]([ref])) ([5742a0b]([ref])), closes [[ref]]([ref])
- **runtime-dom/ssr:** properly handle xlink and boolean attributes ([e6e2c58]([ref]))
- **ssr:** avoid hard-coded ssr checks in cjs builds ([bc07e95]([ref]))
- **ssr:** fix class/style rendering + ssrRenderComponent export name ([688ad92]([ref]))
- **ssr:** render components returning render function from setup ([[ref]]([ref])) ([4669215]([ref]))
- **transition-group:** handle multiple move-classes ([[ref]]([ref])) ([5495c70]([ref])), closes [[ref]]([ref])
- **types:** app.component should accept defineComponent return type ([57ee5df]([ref])), closes [[ref]]([ref])
- **types:** ensure correct oldValue typing based on lazy option ([c6a9787]([ref])), closes [[ref]]([ref])
- **v-on:** transform click.right and click.middle modifiers ([028f748]([ref])), closes [[ref]]([ref])
- remove effect from public API ([4bc4cb9]([ref])), closes [[ref]]([ref])
- **v-model:** should use dynamic directive on input with dynamic v-bind ([1f2de9e]([ref]))

### Code Refactoring

- **watch:** adjust watch API behavior ([9571ede]([ref]))

### Features

- **compiler:** mark hoisted trees with patchFlag ([175f8aa]([ref]))
- **compiler:** warn invalid children for transition and keep-alive ([4cc39e1]([ref]))
- **compiler-core:** support mode: cjs in codegen ([04da2a8]([ref]))
- **compiler-core/v-on:** support a contributor usage for vnode hooks ([571ed42]([ref]))
- **compiler-dom:** handle constant expressions when stringifying static content ([8b7c162]([ref]))
- **compiler-dom/runtime-dom:** stringify eligible static trees ([27913e6]([ref]))
- **reactivity:** add shallowReactive function ([[ref]]([ref])) ([7f38c1e]([ref]))
- **runtime-core/reactivity:** expose shallowReactive ([[ref]]([ref])) ([21944c4]([ref]))
- **server-renderer:** support on-the-fly template compilation ([[ref]]([ref])) ([6d10a6c]([ref]))
- **ssr:** render portals ([[ref]]([ref])) ([e495fa4]([ref]))
- **ssr:** support portal hydration ([70dc3e3]([ref]))
- **ssr:** useSSRContext ([fd03149]([ref]))

### Performance Improvements

- prevent renderer hot functions being inlined by minifiers ([629ee75]([ref]))
- **reactivity:** better computed tracking ([[ref]]([ref])) ([8874b21]([ref]))

### BREAKING CHANGES

- **watch:** `watch` behavior has been adjusted.

  - When using the `watch(source, callback, options?)` signature, the
    callback now fires lazily by default (consistent with 2.x
    behavior).

    Note that the `watch(effect, options?)` signature is still eager,
    since it must invoke the `effect` immediately to collect
    dependencies.

  - The `lazy` option has been replaced by the opposite `immediate`
    option, which defaults to `false`. (It's ignored when using the
    effect signature)

  - Due to the above changes, the `watch` option in Options API now
    behaves exactly the same as 2.x.

  - When using the effect signature or `{ immediate: true }`, the
    initial execution is now performed synchronously instead of
    deferred until the component is mounted. This is necessary for
    certain use cases to work properly with `async setup()` and
    Suspense.

    The side effect of this is the immediate watcher invocation will
    no longer have access to the mounted DOM. However, the watcher can
    be initiated inside `onMounted` to retain previous behavior.

# [3.0.0-alpha.4]([ref]) (2020-01-27)

### Bug Fixes

- **reactivity:** Array methods relying on identity should work with raw values ([aefb7d2]([ref]))
- **runtime-core:** instance should not expose non-declared props ([2884831]([ref]))
- **runtime-dom:** should not access document in non-browser env ([48152bc]([ref])), closes [[ref]]([ref])
- **v-model/emit:** update:camelCase events should trigger kebab case equivalent ([2837ce8]([ref])), closes [[ref]]([ref])

### Code Refactoring

- adjust `createApp` related API signatures ([c07751f]([ref]))
- remove implicit reactive() call on renderContext ([6b10f0c]([ref]))

### Performance Improvements

- **ssr:** avoid unnecessary async overhead ([297282a]([ref]))

### BREAKING CHANGES

- object returned from `setup()` are no longer implicitly
  passed to `reactive()`.

  The renderContext is the object returned by `setup()` (or a new object
  if no setup() is present). Before this change, it was implicitly passed
  to `reactive()` for ref unwrapping. But this has the side effect of
  unnecessary deep reactive conversion on properties that should not be
  made reactive (e.g. computed return values and injected non-reactive
  objects), and can lead to performance issues.

  This change removes the `reactive()` call and instead performs a
  shallow ref unwrapping at the render proxy level. The breaking part is
  when the user returns an object with a plain property from `setup()`,
  e.g. `return { count: 0 }`, this property will no longer trigger
  updates when mutated by a in-template event handler. Instead, explicit
  refs are required.

  This also means that any objects not explicitly made reactive in
  `setup()` will remain non-reactive. This can be desirable when
  exposing heavy external stateful objects on `this`.

- `createApp` API has been adjusted.

  - `createApp()` now accepts the root component, and optionally a props
    object to pass to the root component.
  - `app.mount()` now accepts a single argument (the root container)
  - `app.unmount()` no longer requires arguments.

  New behavior looks like the following:

  ```js
  const app = createApp(RootComponent)
  app.mount('#app')
  app.unmount()
  ```

# [3.0.0-alpha.3]([ref]) (2020-01-22)

### Bug Fixes

- Suspense should include into dynamic children ([[ref]]([ref])) ([ec63623]([ref])), closes [[ref]]([ref])
- **compiler-core:** avoid override user keys when injecting branch key ([[ref]]([ref])) ([aca2c2a]([ref]))
- **compiler-core:** force `<svg>` into blocks for correct runtime isSVG ([f2ac28b]([ref]))
- **compiler-sfc:** only transform relative asset URLs ([[ref]]([ref])) ([c71ca35]([ref]))
- **dom:** fix `<svg>` and `<foreignObject>` mount and updates ([4f06eeb]([ref]))
- **runtime-core:** condition for parent node check should be any different nodes ([c35fea3]([ref])), closes [[ref]]([ref])
- **runtime-core:** isSVG check should also apply for patch branch ([035b656]([ref])), closes [[ref]]([ref])
- **runtime-core:** should not warn unused attrs when accessed via setup context ([751d838]([ref])), closes [[ref]]([ref])
- **transition:** handle multiple transition classes ([[ref]]([ref])) ([[ref]]([ref])) ([98d50d8]([ref]))

### Features

- **runtime-core:** emit now returns array of return values from all triggered handlers ([e81c8a3]([ref])), closes [[ref]]([ref])
- **runtime-core:** support app.unmount(container) ([[ref]]([ref])) ([04ac6c4]([ref])), closes [[ref]]([ref])

# [3.0.0-alpha.2]([ref]) (2020-01-13)

### Bug Fixes

- **compiler/v-on:** handle multiple statements in v-on handler (close [[ref]]([ref])) ([137893a]([ref]))
- **compiler/v-slot:** handle implicit default slot mixed with named slots ([2ac4b72]([ref]))
- **reactivity:** should delete observe value ([[ref]]([ref])) ([63a6563]([ref])), closes [[ref]]([ref])
- **runtime-core:** allow classes to be passed as plugins ([[ref]]([ref])) ([8f616a8]([ref]))
- **runtime-core:** should preserve props casing when component has no declared props ([bb6a346]([ref])), closes [[ref]]([ref])
- **runtime-core/renderer:** fix v-if toggle inside blocks ([2e9726e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core/vnode:** should not render boolean values in vnode children (close [[ref]]([ref])) ([84dc5a6]([ref]))
- **types:** components options should accept components defined with defineComponent ([[ref]]([ref])) ([74baea1]([ref]))
- **watch:** remove recorded effect on manual stop ([[ref]]([ref])) ([453e688]([ref]))

# [3.0.0-alpha.1]([ref]) (2020-01-02)

### Bug Fixes

- **runtime-core:** pass options to plugins ([[ref]]([ref])) ([4d20981]([ref]))
- **sfc:** treat custom block content as raw text ([d6275a3]([ref]))
- mounting new children ([7d436ab]([ref]))
- **core:** clone mounted hoisted vnodes on patch ([47a6a84]([ref]))
- **fragment:** perform direct remove when removing fragments ([2fdb499]([ref]))

### Features

- **hmr:** root instance reload ([eda495e]([ref]))

### Performance Improvements

- **compiler-core:** simplify `advancePositionWithMutation` ([[ref]]([ref])) ([ad2a0bd]([ref]))

# [3.0.0-alpha.0]([ref]) (2019-12-20)

For changes between 2.x and 3.0 up to this release, please refer to merged RFCs [here]([ref]).
