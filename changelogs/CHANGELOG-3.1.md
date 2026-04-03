## [3.1.5]([ref]) (2021-07-16)

### Bug Fixes

- **compat:** fix props check for v-model compat warning ([[ref]]([ref])) ([f3e15f6]([ref]))
- **compat:** fix v3 compiled fn detection in production ([8dbad83]([ref]))
- **compiler:** Addressed infinite loop in compiler ([[ref]]([ref])) ([e00aa56]([ref])), closes [[ref]]([ref])
- **compiler-core:** fix forwarded slots detection on template slots ([[ref]]([ref])) ([c23153d]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** duplicated injected css var with repeated vars in style ([[ref]]([ref])) ([2901050]([ref]))
- **compiler-sfc:** should not rewrite ref sugar identifiers in types ([6fad209]([ref])), closes [[ref]]([ref])
- **reactivity:** call array subclass methods ([[ref]]([ref])) ([1cfe290]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **ref:** should not trigger when setting value to same proxy ([[ref]]([ref])) ([08f504c]([ref]))
- **runtime-core:** enter optimized mode for component as root ([68365b9]([ref])), closes [[ref]]([ref])
- **runtime-dom:** capture errors when setting value for IDL ([[ref]]([ref])) ([3756270]([ref])), closes [[ref]]([ref])
- **runtime-dom:** remove class attribute on nullish values ([7013e8f]([ref])), closes [[ref]]([ref])
- **sfc:** fix `<script setup>` async context preservation logic ([03e2684]([ref])), closes [[ref]]([ref])
- **sfc:** fix style variables injection on static vnode ([[ref]]([ref])) ([6a0c7cd]([ref])), closes [[ref]]([ref])
- **sfc:** only enable jsx parser plugin when explicitly using tsx ([5df7dfc]([ref])), closes [[ref]]([ref])
- **type:** infer parent as `this` on `nextTick` function ([[ref]]([ref])) ([18911ab]([ref])), closes [[ref]]([ref])
- **v-model:** handle mutations of v-model bound array/sets ([2937530]([ref])), closes [[ref]]([ref])
- **v-model:** support calling methods in v-model expression ([5af718b]([ref])), closes [[ref]]([ref])
- **v-on:** proper member exp detection for bracket assignment ([395572b]([ref])), closes [[ref]]([ref])
- **v-on:** properly detect member expressions with optional chaining ([963085d]([ref])), closes [[ref]]([ref])

## [3.1.4]([ref]) (2021-07-02)

### Bug Fixes

- **build:** avoid using async/await syntax ([438754a]([ref]))
- **build:** fix generated code containing unprocessed class field syntax ([2788154]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **codegen:** ensure valid types in generated code when using global directives ([a44d528]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** fix parse-only mode when there is no script setup block ([253ca27]([ref]))
- **runtime-core:** add useAttrs and useSlots export ([[ref]]([ref])) ([735ada1]([ref]))
- **runtime-core:** fix instance accessed via $parent chain when using expose() ([[ref]]([ref])) ([12cf9f4]([ref]))

## [3.1.3]([ref]) (2021-07-01)

### Bug Fixes

- **compiler-core:** properly exit self-closing pre tag ([d2df28d]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** avoid script setup marker showing up in devtools ([211793d]([ref]))
- **compiler-sfc:** fix defineProps() call on imported identifier ([691d354]([ref]))
- **compiler-sfc:** fix defineProps/defineEmits usage in multi-variable declarations ([62c1b2f]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** fix script setup hidden flag codegen ([a5a66c5]([ref]))
- **compiler-sfc:** support method signature in defineProps ([afdd2f2]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** support TS runtime enum in `<script setup>` ([1ffd48a]([ref]))
- **runtime-core:** add missing serverPrefetch hook error string ([[ref]]([ref])) ([d069796]([ref]))
- **runtime-core:** fix mounting of detached static vnode ([fded1e8]([ref])), closes [[ref]]([ref])
- **runtime-dom:** fix static node content caching edge cases ([ba89ca9]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
- **sfc:** allow variables that start with \_ or $ in `<script setup>` ([0b8b576]([ref]))
- **ssr:** ensure behavior consistency between prod/dev when mounting SSR app to empty containers ([33708e8]([ref])), closes [[ref]]([ref])
- **ssr:** properly hydrate non-string value bindings ([34d4991]([ref])), closes [[ref]]([ref])
- **types:** improve type of unref() ([127ed1b]([ref])), closes [[ref]]([ref])
- defineExpose type definition and runtime warning ([1675b6d]([ref]))
- prevent withAsyncContext currentInstance leak in edge cases ([9ee41e1]([ref]))

### Features

- **compiler-sfc:** compileScript parseOnly mode ([601a290]([ref]))
- **expose:** always expose $ instance properties on child refs ([b0203a3]([ref]))
- **sfc:** add `defineEmits` and deprecate `defineEmit` ([[ref]]([ref])) ([a137da8]([ref]))
- **sfc:** auto restore current instance after await statements in async setup() ([0240e82]([ref]))
- **sfc:** change `<script setup>` directive resolution to require v prefix ([d35e0b1]([ref])), closes [[ref]]([ref])
- **sfc:** defineExpose ([be2b1d3]([ref]))
- **sfc:** make ref sugar disabled by default ([96cc335]([ref]))
- **sfc:** remove `<template inherit-attrs>` support ([6f6f0cf]([ref]))
- **sfc:** support referenced types for defineEmits ([2973b6c]([ref]))
- **sfc:** support using declared interface or type alias with defineProps() ([2f91db3]([ref]))
- **sfc:** useAttrs + useSlots ([63e9e2e]([ref]))
- **sfc:** withDefaults helper ([4c5844a]([ref]))
- **sfc-playground:** support lang=ts ([be0f614]([ref]))
- **sfc/types:** make `<script setup>` helper types available globally ([004bd18]([ref]))
- **types:** support IDE renaming for props ([[ref]]([ref])) ([81e69b2]([ref]))
- **types/ide:** support find definition for jsx tags, events ([[ref]]([ref])) ([8ed3ed6]([ref]))

## [3.1.2]([ref]) (2021-06-22)

### Bug Fixes

- **compiler-core:** improve member expression check ([bc100c5]([ref])), closes [[ref]]([ref])
- **compiler-core/compat:** fix is prop usage on components ([08e9322]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** rewriteDefault support multiline ([[ref]]([ref])) ([b228abb]([ref]))
- **compiler-ssr:** fix attr fallthrough for transition/keep-alive as template root ([9f6f8b3]([ref])), closes [[ref]]([ref])
- **devtools:** expose root instance ([2b52d5d]([ref]))
- **runtime-core:** bind default function of inject to instance ([[ref]]([ref])) ([db1dc1c]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix multiple .once event handlers on same component ([[ref]]([ref])) ([011dee8]([ref])), closes [[ref]]([ref])
- **Suspense:** emit initial fallback and pending events ([[ref]]([ref])) ([ab6e927]([ref])), closes [[ref]]([ref])
- **Suspense:** fallback should work with transition ([[ref]]([ref])) ([43e2a72]([ref])), closes [[ref]]([ref])
- **watch:** fix watch option merging from mixins ([9b607fe]([ref])), closes [[ref]]([ref])

### Performance Improvements

- improve static content insertion perf ([4de5d24]([ref])), closes [[ref]]([ref])

## [3.1.1]([ref]) (2021-06-07)

### Bug Fixes

- **compat:** update cjs dist file names ([[ref]]([ref])) ([434ea30]([ref]))

# [3.1.0]([ref]) (2021-06-07)

### Features

- [Migration Build](https://v3-migration.vuejs.org/migration-build.html)
- **compiler-core:** whitespace handling strategy ([dee3d6a]([ref]))
- support component-level `compilerOptions` when using runtime compiler ([ce0bbe0]([ref]))
- **config:** support configuring runtime compiler via `app.config.compilerOptions` ([091e6d6]([ref]))
- support casting plain element to component via is="vue:xxx" ([af9e699]([ref]))
- **devtools:** improved KeepAlive support ([03ae300]([ref]))
- **devtools:** performance events ([f7c54ca]([ref]))
- onServerPrefetch ([[ref]]([ref])) ([349eb0f]([ref]))

### Performance Improvements

- only trigger `$attrs` update when it has actually changed ([5566d39]([ref]))
- **compiler:** skip unnecessary checks when parsing end tag ([048ac29]([ref]))
- avoid deopt for props/emits normalization when global mixins are used ([51d2be2]([ref]))

### Deprecations

- `app.config.isCustomElement` has been deprecated and should be now nested under `app.config.compilerOptions`. [[Docs](https://v3.vuejs.org/api/application-config.html#compileroptions)]
- `delimiters` component option has been deprecated and should now be nested under the `compilerOptions` component option. [[Docs](https://v3.vuejs.org/api/options-misc.html#compileroptions)]
- `v-is` has been deprecated in favor of `is="vue:xxx"` [[Docs](https://v3.vuejs.org/api/special-attributes.html#is)]

### Minor Breaking Changes

- `this.$props` and the `props` object passed to `setup()` now always contain all the keys for declared props, even for props that are absent ([4fe4de0]([ref])). This has always been the behavior in Vue 2 and is therefore considered a fix (see reasoning in [[ref]]([ref])). However, this could break Vue 3 code that relied on the keys for prop absence checks. The workaround is to use a Symbol default value for props that need absence checks:

  ```js
  const isAbsent = Symbol()

  export default {
    props: {
      foo: { default: isAbsent }
    },
    setup(props) {
      if (props.foo === isAbsent) {
        // foo is absent
      }
    }
  }
  ```

- `optionMergeStrategies` functions no longer receive
  the component instance as the 3rd argument. The argument was technically
  internal in Vue 2 and only used for generating warnings, and should not
  be needed in userland code. This removal enables much more efficient
  caching of option merging.

### Bug Fixes

- **compat:** revert private properties on $options in comapt mode ([ad844cf]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix fragment update inside de-opt slots ([5bce2ae]([ref])), closes [[ref]]([ref])

* **compat:** fix deep data merge with extended constructor ([c7efb96]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix style injection when using normal script + setup ([8b94464]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix template expression assignment codegen for script setup let refs ([[ref]]([ref])) ([2c7bd42]([ref])), closes [[ref]]([ref])
* **runtime-core:** align option merge behavior with Vue 2 ([e2ca67b]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-dom/v-model:** only set selectedIndex when the value changes ([[ref]]([ref])) ([ecd97ee]([ref]))
* **suspense:** fix suspense regression for errored template component ([44996d1]([ref])), closes [[ref]]([ref])
* **watch:** avoid traversing objects that are marked non-reactive ([9acc9a1]([ref]))
* **compiler-core:** improve the isMemberExpression function ([[ref]]([ref])) ([9b2e894]([ref]))
* **compiler-dom:** fix in-browser attribute value decoding w/ html tags ([6690372]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** correctly remove parens used for wrapping ([[ref]]([ref])) ([6bfb50a]([ref])), closes [[ref]]([ref])
* **reactivity:** ensure computed always expose value ([03a7a73]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** fix cases of reused children arrays in render functions ([[ref]]([ref])) ([a641eb2]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix resolving inheritAttrs from mixins ([[ref]]([ref])) ([d6607c9]([ref])), closes [[ref]]([ref])
* **runtime-core:** should disable tracking inside directive lifecycle hooks ([[ref]]([ref])) ([ff50e8d]([ref]))
* **runtime-core:** stricter compat root mount check ([32e2133]([ref]))
* **runtime-dom:** should remove attribute when binding `null` to `value` ([[ref]]([ref])) ([e3f5dcb]([ref]))
* **suspense:** fix suspense patching in optimized mode ([9f24195]([ref])), closes [[ref]]([ref])
* **transition:** fix higher order transition components with merged listeners ([071986a]([ref])), closes [[ref]]([ref])
* **keep-alive:** include/exclude should work with async component ([[ref]]([ref])) ([9e3708c]([ref])), closes [[ref]]([ref])
* **runtime-core:** properly check forwarded slots type ([[ref]]([ref])) ([e8ddf86]([ref])), closes [[ref]]([ref])
* **runtime-core:** should not track dynamic children when the user calls a compiled slot inside template expression ([[ref]]([ref])) ([2010607]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core/teleport:** ensure the nested teleport can be unmounted correctly ([[ref]]([ref])) ([4e3f82f]([ref])), closes [[ref]]([ref])
* **scheduler:** handle preFlush cb queued inside postFlush cb ([b57e995]([ref])), closes [[ref]]([ref])
* **ssr:** handle hydrated async component unmounted before resolve ([b46a4dc]([ref])), closes [[ref]]([ref])
* **watch:** should not leak this context to setup watch getters ([1526f94]([ref])), closes [[ref]]([ref])
* **compat:** avoid accidentally delete the modelValue prop ([[ref]]([ref])) ([4f17be7]([ref]))
* **compat:** enum coercion warning ([[ref]]([ref])) ([f01aadf]([ref]))
* **compiler-core:** fix whitespace management for slots with whitespace: 'preserve' ([[ref]]([ref])) ([47da921]([ref])), closes [[ref]]([ref])
* **compiler-dom:** comments in the v-if branches should be ignored when used in Transition ([[ref]]([ref])) ([7c74feb]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support tsx in setup script ([[ref]]([ref])) ([01e8ba8]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** disable hoisting in compiler-ssr ([3ef1fcc]([ref])), closes [[ref]]([ref])
* **devtools:** send update to component owning the slot ([1355ee2]([ref]))
* **runtime-core:** avoid double-setting props when casting ([0255be2]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** avoid the proxy object polluting the slots of the internal instance ([[ref]]([ref])) ([4ce0df6]([ref])), closes [[ref]]([ref])
* **types:** declared prop keys should always exist in `props` argument ([[ref]]([ref])) ([9b160b9]([ref]))
* **types/reactivity:** error TS4058 caused by `RefSymbol` ([[ref]]([ref])) ([90aa835]([ref]))
* **compat:** correctly merge lifecycle hooks when using Vue.extend ([[ref]]([ref])) ([2bfb8b5]([ref])), closes [[ref]]([ref])
* **compiler-core:** bail out to array children when the element has custom directives + only one text child node ([[ref]]([ref])) ([a56ab14]([ref]))
* **compat:** handle and warn config.optionMergeStrategies ([94e69fd]([ref]))
* **compiler-core:** preserve comment content in production when comments option is enabled ([e486254]([ref]))
* **hmr:** don't remove \_\_file key from component type ([9db3cbb]([ref]))
* **hydration:** fix update before async component is hydrated ([[ref]]([ref])) ([c8d9683]([ref])), closes [[ref]]([ref])
* **reactivity:** fix tracking for readonly + reactive Map ([[ref]]([ref])) ([5036c51]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure declare prop keys are always present ([4fe4de0]([ref])), closes [[ref]]([ref])
* **runtime-core:** watching multiple sources: computed ([[ref]]([ref])) ([e7300eb]([ref])), closes [[ref]]([ref])
* **Teleport:** avoid changing the reference of vnode.dynamicChildren ([[ref]]([ref])) ([43f7815]([ref])), closes [[ref]]([ref])
* **watch:** avoid traversing non-plain objects ([62b8f4a]([ref]))
* **watch:** this.$watch should support watching keypath ([870f2a7]([ref]))

# [3.1.0-beta.7]([ref]) (2021-06-02)

### Bug Fixes

- **compat:** fix deep data merge with extended constructor ([c7efb96]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** fix style injection when using normal script + setup ([8b94464]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** fix template expression assignment codegen for script setup let refs ([[ref]]([ref])) ([2c7bd42]([ref])), closes [[ref]]([ref])
- **runtime-core:** align option merge behavior with Vue 2 ([e2ca67b]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-dom/v-model:** only set selectedIndex when the value changes ([[ref]]([ref])) ([ecd97ee]([ref]))
- **suspense:** fix suspense regression for errored template component ([44996d1]([ref])), closes [[ref]]([ref])
- **watch:** avoid traversing objects that are marked non-reactive ([9acc9a1]([ref]))

### Code Refactoring

- adjust component options merge cache strategy ([1e35a86]([ref]))

### Performance Improvements

- avoid deopt for props/emits normalization when global mixins are used ([51d2be2]([ref]))

### BREAKING CHANGES

- optionMergeStrategies functions no longer receive
  the component instance as the 3rd argument. The argument was technically
  internal in Vue 2 and only used for generating warnings, and should not
  be needed in userland code. This removal enables much more efficient
  caching of option merging.

# [3.1.0-beta.6]([ref]) (2021-05-28)

### Bug Fixes

- **compiler-core:** improve the isMemberExpression function ([[ref]]([ref])) ([9b2e894]([ref]))
- **compiler-dom:** fix in-browser attribute value decoding w/ html tags ([6690372]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** correctly remove parens used for wrapping ([[ref]]([ref])) ([6bfb50a]([ref])), closes [[ref]]([ref])
- **reactivity:** ensure computed always expose value ([03a7a73]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** fix cases of reused children arrays in render functions ([[ref]]([ref])) ([a641eb2]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix resolving inheritAttrs from mixins ([[ref]]([ref])) ([d6607c9]([ref])), closes [[ref]]([ref])
- **runtime-core:** should disable tracking inside directive lifecycle hooks ([[ref]]([ref])) ([ff50e8d]([ref]))
- **runtime-core:** stricter compat root mount check ([32e2133]([ref]))
- **runtime-dom:** should remove attribute when binding `null` to `value` ([[ref]]([ref])) ([e3f5dcb]([ref]))
- **suspense:** fix suspense patching in optimized mode ([9f24195]([ref])), closes [[ref]]([ref])
- **transition:** fix higher order transition components with merged listeners ([071986a]([ref])), closes [[ref]]([ref])

# [3.1.0-beta.5]([ref]) (2021-05-26)

### Bug Fixes

- **keep-alive:** include/exclude should work with async component ([[ref]]([ref])) ([9e3708c]([ref])), closes [[ref]]([ref])
- **runtime-core:** properly check forwarded slots type ([[ref]]([ref])) ([e8ddf86]([ref])), closes [[ref]]([ref])
- **runtime-core:** should not track dynamic children when the user calls a compiled slot inside template expression ([[ref]]([ref])) ([2010607]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core/teleport:** ensure the nested teleport can be unmounted correctly ([[ref]]([ref])) ([4e3f82f]([ref])), closes [[ref]]([ref])
- **scheduler:** handle preFlush cb queued inside postFlush cb ([b57e995]([ref])), closes [[ref]]([ref])
- **ssr:** handle hydrated async component unmounted before resolve ([b46a4dc]([ref])), closes [[ref]]([ref])
- **watch:** should not leak this context to setup watch getters ([1526f94]([ref])), closes [[ref]]([ref])

# [3.1.0-beta.4]([ref]) (2021-05-24)

### Bug Fixes

- **compat:** avoid accidentally delete the modelValue prop ([[ref]]([ref])) ([4f17be7]([ref]))
- **compat:** enum coercion warning ([[ref]]([ref])) ([f01aadf]([ref]))
- **compiler-core:** fix whitespace management for slots with whitespace: 'preserve' ([[ref]]([ref])) ([47da921]([ref])), closes [[ref]]([ref])
- **compiler-dom:** comments in the v-if branches should be ignored when used in Transition ([[ref]]([ref])) ([7c74feb]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** support tsx in setup script ([[ref]]([ref])) ([01e8ba8]([ref])), closes [[ref]]([ref])
- **compiler-ssr:** disable hoisting in compiler-ssr ([3ef1fcc]([ref])), closes [[ref]]([ref])
- **devtools:** send update to component owning the slot ([1355ee2]([ref]))
- **runtime-core:** avoid double-setting props when casting ([0255be2]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **runtime-core:** avoid the proxy object polluting the slots of the internal instance ([[ref]]([ref])) ([4ce0df6]([ref])), closes [[ref]]([ref])
- **types:** declared prop keys should always exist in `props` argument ([[ref]]([ref])) ([9b160b9]([ref]))
- **types/reactivity:** error TS4058 caused by `RefSymbol` ([[ref]]([ref])) ([90aa835]([ref]))

### Features

- **devtools:** performance events ([f7c54ca]([ref]))

# [3.1.0-beta.3]([ref]) (2021-05-12)

### Bug Fixes

- **compat:** correctly merge lifecycle hooks when using Vue.extend ([[ref]]([ref])) ([2bfb8b5]([ref])), closes [[ref]]([ref])
- **compiler-core:** bail out to array children when the element has custom directives + only one text child node ([[ref]]([ref])) ([a56ab14]([ref]))

# [3.1.0-beta.2]([ref]) (2021-05-08)

### Bug Fixes

- **compat:** handle and warn config.optionMergeStrategies ([94e69fd]([ref]))

# [3.1.0-beta.1]([ref]) (2021-05-08)

### Bug Fixes

- **compiler-core:** preserve comment content in production when comments option is enabled ([e486254]([ref]))
- **hmr:** don't remove \_\_file key from component type ([9db3cbb]([ref]))
- **hydration:** fix update before async component is hydrated ([[ref]]([ref])) ([c8d9683]([ref])), closes [[ref]]([ref])
- **reactivity:** fix tracking for readonly + reactive Map ([[ref]]([ref])) ([5036c51]([ref])), closes [[ref]]([ref])
- **runtime-core:** ensure declare prop keys are always present ([4fe4de0]([ref])), closes [[ref]]([ref])
- **runtime-core:** watching multiple sources: computed ([[ref]]([ref])) ([e7300eb]([ref])), closes [[ref]]([ref])
- **Teleport:** avoid changing the reference of vnode.dynamicChildren ([[ref]]([ref])) ([43f7815]([ref])), closes [[ref]]([ref])
- **watch:** avoid traversing non-plain objects ([62b8f4a]([ref]))
- **watch:** this.$watch should support watching keypath ([870f2a7]([ref]))

### Features

- onServerPrefetch ([[ref]]([ref])) ([349eb0f]([ref]))
- support component-level `compilerOptions` when using runtime compiler ([ce0bbe0]([ref]))
- **compiler-core:** whitespace handling strategy ([dee3d6a]([ref]))
- **config:** support configuring runtime compiler via `app.config.compilerOptions` ([091e6d6]([ref]))
- **devtools:** improved KeepAlive support ([03ae300]([ref]))
- support casting plain element to component via is="vue:xxx" ([af9e699]([ref]))

### Performance Improvements

- only trigger $attrs update when it has actually changed ([5566d39]([ref]))
- **compiler:** skip unnecessary checks when parsing end tag ([048ac29]([ref]))
