## [3.3.13]([ref]) (2023-12-19)


### Bug Fixes

* **compiler-core:** fix v-on with modifiers on inline expression of undefined ([[ref]]([ref])) ([bae79dd]([ref])), closes [[ref]]([ref])
* **runtime-dom:** cache event handlers by key/modifiers ([[ref]]([ref])) ([04d2c05]([ref])), closes [[ref]]([ref])
* **types:** extract properties from extended collections ([[ref]]([ref])) ([24b1c1d]([ref])), closes [[ref]]([ref])



## [3.3.12]([ref]) (2023-12-16)


### Bug Fixes

* **hydration:** handle appear transition before patch props ([[ref]]([ref])) ([e70f4c4]([ref])), closes [[ref]]([ref])
* **sfc/cssVars:** fix loss of CSS v-bind variables when setting inline style with string value ([[ref]]([ref])) ([0a387df]([ref])), closes [[ref]]([ref])
* **ssr:** fix suspense hydration of fallback content ([[ref]]([ref])) ([60415b5]([ref]))
* **types:** add `xmlns:xlink` to `SVGAttributes` ([[ref]]([ref])) ([0d61b42]([ref])), closes [[ref]]([ref])
* **types:** fix `shallowRef` type error ([[ref]]([ref])) ([9a57158]([ref]))
* **types:** support for generic keyof slots ([[ref]]([ref])) ([213eba4]([ref]))



## [3.3.11]([ref]) (2023-12-08)


### Bug Fixes

* **custom-element:** correctly handle number type props in prod ([[ref]]([ref])) ([d74d364]([ref]))
* **reactivity:** fix mutation on user proxy of reactive Array ([6ecbd5c]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **runtime-dom:** fix width and height prop check condition ([5b00286]([ref])), closes [[ref]]([ref])
* **shared:** handle Map with symbol keys in toDisplayString ([[ref]]([ref])) ([364821d]([ref])), closes [[ref]]([ref])
* **shared:** handle more Symbol cases in toDisplayString ([983d45d]([ref]))
* **Suspense:** properly get anchor when mount fallback vnode ([[ref]]([ref])) ([b700328]([ref])), closes [[ref]]([ref])
* **types:** ref() return type should not be any when initial value is any ([[ref]]([ref])) ([cdac121]([ref]))
* **watch:** should not fire pre watcher on child component unmount ([[ref]]([ref])) ([6784f0b]([ref])), closes [[ref]]([ref])



## [3.3.10]([ref]) (2023-12-04)


### Bug Fixes

* **app:** prevent template from being cached between apps with different options ([[ref]]([ref])) ([ec71585]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** avoid passing forEach index to genMap ([f12db7f]([ref]))
* **compiler-sfc:** deindent pug/jade templates ([6345197]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** fix :where and :is selector in scoped mode with multiple selectors ([[ref]]([ref])) ([c3e2c55]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** generate more treeshaking friendly code ([[ref]]([ref])) ([8d74ca0]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support inferring generic types ([[ref]]([ref])) ([eb5e307]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support resolving components from props ([[ref]]([ref])) ([7cbcee3]([ref]))
* **compiler-sfc:** throw error when failing to load TS during type resolution ([[ref]]([ref])) ([4936d2e]([ref]))
* **cssVars:** cssVar names should be double-escaped when generating code for ssr ([[ref]]([ref])) ([5199a12]([ref])), closes [[ref]]([ref])
* **deps:** update compiler to ^7.23.4 ([[ref]]([ref])) ([31f6ebc]([ref]))
* **runtime-core:** Suspense get anchor properly in Transition ([[ref]]([ref])) ([65f3fe2]([ref])), closes [[ref]]([ref])
* **runtime-dom:** set width/height with units as attribute ([[ref]]([ref])) ([bfc1838]([ref]))
* **ssr:** avoid computed being accidentally cached before server render ([[ref]]([ref])) ([30d5d93]([ref])), closes [[ref]]([ref])
* **types:** expose emits as props in functional components ([[ref]]([ref])) ([887e54c]([ref]))
* **types:** fix reactive collection types ([[ref]]([ref])) ([ad27473]([ref])), closes [[ref]]([ref])
* **types:** improve return type withKeys and withModifiers ([[ref]]([ref])) ([43c3cfd]([ref]))


### Performance Improvements

* optimize on* prop check ([38aaa8c]([ref]))
* **runtime-dom:** cache modifier wrapper functions ([da4a4fb]([ref])), closes [[ref]]([ref])
* **v-on:** constant handlers with modifiers should not be treated as dynamic ([4d94ebf]([ref]))



## [3.3.9]([ref]) (2023-11-25)


### Bug Fixes

* **compiler-core:** avoid rewriting scope variables in inline for loops ([[ref]]([ref])) ([a2d810e]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix `resolveParserPlugins` decorators check ([[ref]]([ref])) ([9d0eba9]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** consistently escape type-only prop names ([[ref]]([ref])) ([3e08d24]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** malformed filename on windows using path.posix.join() ([[ref]]([ref])) ([f18a174]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** support `:is` and `:where` selector in scoped css rewrite ([[ref]]([ref])) ([3227e50]([ref]))
* **compiler-sfc:** support resolve extends interface for defineEmits ([[ref]]([ref])) ([9e1b74b]([ref])), closes [[ref]]([ref])
* **hmr/transition:** fix kept-alive component inside transition disappearing after hmr ([[ref]]([ref])) ([d11e978]([ref])), closes [[ref]]([ref])
* **hydration:** force hydration for v-bind with .prop modifier ([364f319]([ref])), closes [[ref]]([ref])
* **hydration:** properly hydrate indeterminate prop ([34b5a5d]([ref])), closes [[ref]]([ref])
* **reactivity:** clear method on readonly collections should return undefined ([[ref]]([ref])) ([657476d]([ref]))
* **reactivity:** onCleanup also needs to be cleaned ([[ref]]([ref])) ([73fd810]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** hydration `__vnode` missing for devtools ([[ref]]([ref])) ([5156ac5]([ref]))
* **types:** allow falsy value types in `StyleValue` ([[ref]]([ref])) ([17aa92b]([ref])), closes [[ref]]([ref])
* **types:** defineCustomElement using defineComponent return type with emits ([[ref]]([ref])) ([5d932a8]([ref])), closes [[ref]]([ref])
* **types:** fix `unref` and `toValue` when input union type contains ComputedRef ([[ref]]([ref])) ([176d476]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **types:** fix instance type when props type is incompatible with setup returned type ([[ref]]([ref])) ([0e1e8f9]([ref])), closes [[ref]]([ref])
* **types:** fix shallowRef return type with union value type ([[ref]]([ref])) ([7c44800]([ref])), closes [[ref]]([ref])
* **types:** more precise types for class bindings ([[ref]]([ref])) ([46e3374]([ref]))
* **types:** remove optional properties from defineProps return type ([[ref]]([ref])) ([94c049d]([ref])), closes [[ref]]([ref])
* **types:** return type of withDefaults should be readonly ([[ref]]([ref])) ([f15debc]([ref]))
* **types:** revert class type restrictions ([5d077c8]([ref])), closes [[ref]]([ref])
* **types:** update jsx type definitions ([[ref]]([ref])) ([58e2a94]([ref]))
* **types:** widen ClassValue type ([2424013]([ref]))
* **v-model:** avoid overwriting number input with same value ([[ref]]([ref])) ([40f4b77]([ref])), closes [[ref]]([ref])
* **v-model:** unnecessary value binding error should apply to dynamic instead of static binding ([2859b65]([ref])), closes [[ref]]([ref])



## [3.3.8]([ref]) (2023-11-06)


### Bug Fixes

* **compile-sfc:** support `Error` type in `defineProps` ([[ref]]([ref])) ([a989345]([ref]))
* **compiler-core:** known global should be shadowed by local variables in expression rewrite ([[ref]]([ref])) ([a75d1c5]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix dynamic directive arguments usage check for slots ([[ref]]([ref])) ([b39fa1f]([ref])), closes [[ref]]([ref])
* **deps:** update dependency @vue/repl to ^2.6.2 ([[ref]]([ref])) ([5cef325]([ref]))
* **deps:** update dependency @vue/repl to ^2.6.3 ([[ref]]([ref])) ([176d590]([ref]))
* **hydration:** fix tagName access error on comment/text node hydration mismatch ([dd8a0cf]([ref])), closes [[ref]]([ref])
* **types:** avoid exposing lru-cache types in generated dts ([462aeb3]([ref])), closes [[ref]]([ref])
* **warn:** avoid warning on empty children with Suspense ([[ref]]([ref])) ([405f345]([ref]))



## [3.3.7]([ref]) (2023-10-24)


### Bug Fixes

* **compiler-sfc:** avoid gen useCssVars when targeting SSR ([[ref]]([ref])) ([c568778]([ref])), closes [[ref]]([ref])
* **compiler-ssr:**  proper scope analysis for ssr vnode slot fallback ([[ref]]([ref])) ([e09c26b]([ref])), closes [[ref]]([ref])
* correctly resolve types from relative paths on Windows ([[ref]]([ref])) ([089d36d]([ref])), closes [[ref]]([ref])
* **hmr:** fix hmr error for hoisted children array in v-for ([7334376]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** assigning array.length while observing a symbol property ([[ref]]([ref])) ([e9e2778]([ref]))
* **scheduler:** ensure jobs are in the correct order ([[ref]]([ref])) ([a8f6638]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration mismatch for disabled teleport at component root ([[ref]]([ref])) ([d8990fc]([ref])), closes [[ref]]([ref])
* **Suspense:** calling hooks before the transition finishes ([[ref]]([ref])) ([00de3e6]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **transition/ssr:** make transition appear work with SSR ([[ref]]([ref])) ([5ea8a8a]([ref])), closes [[ref]]([ref])
* **types:** fix ComponentCustomProps augmentation ([[ref]]([ref])) ([7374e93]([ref])), closes [[ref]]([ref])
* **types:** improve `h` overload to support union of string and component ([[ref]]([ref])) ([16ecb44]([ref])), closes [[ref]]([ref])



## [3.3.6]([ref]) (2023-10-20)


### Bug Fixes

* **compiler-sfc:** model name conflict ([[ref]]([ref])) ([df81da8]([ref]))
* **compiler-sfc:** support asset paths containing spaces ([[ref]]([ref])) ([36c99a9]([ref]))
* **compiler-ssr:** fix missing scopeId on server-rendered TransitionGroup ([[ref]]([ref])) ([61c1357]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** fix ssr compile error for select with non-option children ([[ref]]([ref])) ([cdb2e72]([ref])), closes [[ref]]([ref])
* **runtime-core:** delete stale slots which are present but undefined ([[ref]]([ref])) ([75b8722]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix error when using cssvars with disabled teleport ([[ref]]([ref])) ([8f0472c]([ref])), closes [[ref]]([ref])
* **teleport:** ensure descendent component would be unmounted correctly ([[ref]]([ref])) ([4162311]([ref])), closes [[ref]]([ref])
* **types:** support contenteditable="plaintext-only" ([[ref]]([ref])) ([26ca89e]([ref]))


### Performance Improvements

* replace Map/Set with WeakMap/WeakSet ([[ref]]([ref])) ([712f96d]([ref]))



## [3.3.5]([ref]) (2023-10-20)


### Bug Fixes

* add isGloballyWhitelisted back, but deprecated ([[ref]]([ref])) ([63dfe8e]([ref])), closes [[ref]]([ref])
* **build:** disable useDefineForClassFields in esbuild ([[ref]]([ref])) ([6d14fa8]([ref]))
* **compat:** return value of vue compat set() ([[ref]]([ref])) ([e3c2d69]([ref]))
* **compiler-sfc:** don't hoist props and emit ([[ref]]([ref])) ([24db951]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** don't registerTS when bundling for browsers ([[ref]]([ref])) ([6f45f76]([ref]))
* **compiler-sfc:** fix using imported ref as template ref during dev ([[ref]]([ref])) ([776ebf2]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle dynamic directive arguments in template usage check ([[ref]]([ref])) ([e404a69]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** ignore style v-bind in double slash comments ([[ref]]([ref])) ([381b497]([ref]))
* **compiler-sfc:** pass options directly to stylus ([[ref]]([ref])) ([d6446a6]([ref]))
* **compiler-sfc:** support resolve multiple re-export /w same source type name ([[ref]]([ref])) ([4fa8da8]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** typo in experimental feature warnings ([[ref]]([ref])) ([fd1a3f9]([ref]))
* **deps:** update dependency monaco-editor to ^0.44.0 ([[ref]]([ref])) ([8611874]([ref]))
* **deps:** update playground ([[ref]]([ref])) ([c8566a2]([ref]))
* **playground:** fix github button style ([[ref]]([ref])) ([5ee992c]([ref]))
* **runtime-core:** swap client/server debug labels ([[ref]]([ref])) ([8f311c6]([ref]))
* **ssr:** render correct initial selected state for select with v-model ([[ref]]([ref])) ([201c46d]([ref])), closes [[ref]]([ref])
* **ssr:** reset current instance if setting up options component errors ([[ref]]([ref])) ([020851e]([ref])), closes [[ref]]([ref])
* **teleport:** handle target change while disabled ([[ref]]([ref])) ([140a89b]([ref])), closes [[ref]]([ref])
* **transition:** handle possible auto value for transition/animation durations ([96c76fa]([ref])), closes [[ref]]([ref])
* **types/jsx:** add `inert` attribute and missing `hidden` values ([[ref]]([ref])) ([ceb0732]([ref]))
* **types/jsx:** add missing loading attr for img element ([[ref]]([ref])) ([68d6b43]([ref]))
* **types:** correct withDefaults return type for boolean prop with undefined default value ([[ref]]([ref])) ([f07cb18]([ref]))
* **types:** ensure nextTick return type reflect correct Promise value ([[ref]]([ref])) ([6a22b1f]([ref]))
* **types:** support correct types for style on svg elements ([[ref]]([ref])) ([364dc53]([ref]))


### Performance Improvements

* **compiler-sfc:** lazy require typescript ([d2c3d8b]([ref]))
* **custom-element:** cancel `MutationObserver` listener when disconnected ([[ref]]([ref])) ([24d98f0]([ref]))
* mark `defineComponent` as side-effects-free ([[ref]]([ref])) ([438027c]([ref]))



## [3.3.4]([ref]) (2023-05-18)


### Bug Fixes

* **build:** ensure correct typing for node esm ([d621d4c]([ref]))
* **build:** fix __DEV__ flag replacement edge case ([8b7c04b]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle imported types from default exports ([5aec717]([ref])), closes [[ref]]([ref])



## [3.3.3]([ref]) (2023-05-18)


### Bug Fixes

* avoid regex s flag for old browsers ([91f1c62]([ref])), closes [[ref]]([ref])
* **build:** fix dev flag replacement in esm-builder builds ([[ref]]([ref])) ([003836f]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** don't hoist regexp literial ([[ref]]([ref])) ([8ec73a3]([ref]))
* **compiler-sfc:** fix props destructing default value type checking with unresolved type ([[ref]]([ref])) ([f69dbab]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix type import from path aliased vue file ([fab9c72]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle ts files with relative imports with .js extension ([b36addd]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** parses correctly when inline mode is off ([[ref]]([ref])) ([ecbd42a]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support defineEmits type reference with unions ([[ref]]([ref])) ([b133e0f]([ref])), closes [[ref]]([ref])
* **types:** support generic usage with withDefaults + defineProps ([[ref]]([ref])) ([216f269]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



## [3.3.2]([ref]) (2023-05-12)


### Bug Fixes

* **compiler-core:** treat floating point numbers as constants ([8dc8cf8]([ref])), closes [[ref]]([ref])
* **compiler-dom:** do not throw in production on side effect tags ([c454b9d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** fix regression on props destructure when transform is not enabled ([f25bd37]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle prop keys that need escaping ([[ref]]([ref])) ([690ef29]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** properly parse d.ts files when resolving types ([aa1e77d]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** raise specific warning for failed extends and allow ignoring extends ([8235072]([ref])), closes [[ref]]([ref])



## [3.3.1]([ref]) (2023-05-11)


### Bug Fixes

* **suspense:** handle nested sync suspense for hydration ([a3f5485]([ref]))



# [3.3.0 Rurouni Kenshin]([ref]) (2023-05-11)

- For a detailed walkthrough of the new features in 3.3, please read the [release blog post](https://blog.vuejs.org/posts/vue-3-3).

- Features and deprecations listed here are aggregated from the beta and alpha releases. For full chronological history, bug fixes, and other minor features, please consult the individual logs of the 3.3 beta and alpha releases.

## Features

* **sfc:** support imported types in SFC macros ([[ref]]([ref]))
* **types/slots:** support slot presence / props type checks via `defineSlots` macro and `slots` option ([[ref]]([ref])) ([5a2f5d5]([ref]))
* **sfc:** support more ergonomic defineEmits type syntax ([[ref]]([ref])) ([8876dcc]([ref]))
* **sfc:** introduce `defineModel` macro and `useModel` helper ([[ref]]([ref])) ([14f3d74]([ref]))
* **reactivity:** improve support of getter usage in reactivity APIs ([[ref]]([ref])) ([59e8284]([ref]))
* **compiler-sfc:** add defineOptions macro ([[ref]]([ref])) ([bcf5841]([ref]))
* **types/jsx:** support jsxImportSource, avoid global JSX conflict ([[ref]]([ref])) ([d0b7ef3]([ref]))
* **dx:** improve readability of displayed types for props ([4c9bfd2]([ref]))
* **app:** app.runWithContext() ([[ref]]([ref])) ([869f3fb]([ref]))
* hasInjectionContext() for libraries ([[ref]]([ref])) ([5510ce3]([ref]))
* allow accessing console in template ([[ref]]([ref])) ([fe76224]([ref])), closes [[ref]]([ref])
* **suspense:** introduce suspensible option for `<Suspense>` ([[ref]]([ref])) ([cb37d0b]([ref])), closes [[ref]]([ref])
* **compiler-dom:** treat inert as boolean attribute ([[ref]]([ref])) ([918ec8a]([ref])), closes [[ref]]([ref])
* **types:** add slots types for built-in components ([[ref]]([ref])) ([3cb4dc9]([ref]))
* **types:** provide ExtractPublicPropTypes utility type ([bff63c5]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** expose parseCache ([4576548]([ref])), closes [[ref]]([ref])

## Deprecations

* **deprecation:** deprecate a contributor hooks in favor of vue: prefix ([5f0394a]([ref]))
* **deprecation:** deprecate v-is directive ([bbd8301]([ref]))
* **deprecation:** unwrap injected refs in Options API by default, deprecate app.config.unwrapInjectedRefs ([526fa3b]([ref]))

# [3.3.0-beta.5]([ref]) (2023-05-08)


### Bug Fixes

* **build:** retain defineComponent() treeshakability in Rollup ([c2172f3]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** enable props destructure when reactivity transform option is enabled ([862edfd]([ref]))
* **compiler-sfc:** fix built-in type resolving in external files ([6b194bc]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** transform destructured props when reactivity transform option is enabled ([[ref]]([ref])) ([287bd99]([ref]))
* **runtime-core:** ensure defineComponent name in extraOptions takes higher priority ([b2be75b]([ref]))
* **runtime-dom:** check attribute value when setting option value ([[ref]]([ref])) ([4495373]([ref])), closes [[ref]]([ref])
* **suspense:** fix nested suspensible suspense with no asyn deps ([e147512]([ref])), closes [[ref]]([ref])
* **types:** remove short syntax support in defineSlots() ([1279b17]([ref]))



# [3.3.0-beta.4]([ref]) (2023-05-05)


### Bug Fixes

* **runtime-core:** handle template ref with number values ([[ref]]([ref])) ([1b1242f]([ref])), closes [[ref]]([ref])
* **types:** retain compatibility for provide() usage with explicit type parameter ([038cd83]([ref]))


### Features

* **compiler-dom:** treat inert as boolean attribute ([[ref]]([ref])) ([918ec8a]([ref])), closes [[ref]]([ref])
* **types:** add slots types for built-in components ([[ref]]([ref])) ([3cb4dc9]([ref]))
* **types:** provide ExtractPublicPropTypes utility type ([bff63c5]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



# [3.3.0-beta.3]([ref]) (2023-05-01)


### Bug Fixes

* **compiler-core:** handle slot argument parsing edge case ([b434d12]([ref]))
* **hmr:** keep slots proxy mutable for hmr ([c117d9c]([ref])), closes [[ref]]([ref])
* **types:** fix provide type checking for ref value ([de87e6e]([ref])), closes [[ref]]([ref])


### Features

* **compiler-sfc:** expose parseCache ([4576548]([ref])), closes [[ref]]([ref])



# [3.3.0-beta.2]([ref]) (2023-04-25)


### Bug Fixes

* **compiler-sfc:** avoid all hard errors when inferring runtime type ([2d9f6f9]([ref]))
* **compiler-sfc:** normalize windows paths when resolving types ([[ref]]([ref])) ([29da504]([ref]))
* **compiler-sfc:** props bindings should not override user declared bindings ([433a58c]([ref])), closes [[ref]]([ref])


### Features

* **compiler-sfc:** support project references when resolving types ([1c0be5c]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **compiler-sfc:** infer ref binding type for more built-in methods ([a370e80]([ref]))



# [3.3.0-beta.1]([ref]) (2023-04-21)


### Features

* allow accessing console in template ([[ref]]([ref])) ([fe76224]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** improve utility type Partial and Required ([[ref]]([ref])) ([1d1d728]([ref]))
* **deprecation:** deprecate a contributor hooks in favor of vue: prefix ([5f0394a]([ref]))
* **deprecation:** deprecate v-is directive ([bbd8301]([ref]))
* **deprecation:** unwrap injected refs in Options API by default, deprecate app.config.unwrapInjectedRefs ([526fa3b]([ref]))
* **suspense:** introduce suspensible option for `<Suspense>` ([[ref]]([ref])) ([cb37d0b]([ref])), closes [[ref]]([ref])



# [3.3.0-alpha.13]([ref]) (2023-04-20)


### Bug Fixes

* **compiler-sfc:** handle type merging + fix namespace access when inferring type ([d53e157]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** normalize filename when invalidating cache ([9b5a34b]([ref]))
* **hmr:** always traverse static children in dev ([f17a82c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hmr:** force update cached slots during HMR ([94fa67a]([ref])), closes [[ref]]([ref]) [[ref]]([ref])


### Features

* **compiler-sfc:** support dynamic imports when resolving types ([4496456]([ref]))
* **compiler-sfc:** support export * when resolving types ([7c3ca3c]([ref]))
* **compiler-sfc:** support ExtractPropTypes when resolving types ([50c0bbe]([ref])), closes [[ref]]([ref])
* hasInjectionContext() for libraries ([[ref]]([ref])) ([5510ce3]([ref]))



# [3.3.0-alpha.12]([ref]) (2023-04-18)


### Bug Fixes

* **compiler:** fix expression codegen for literal const bindings in non-inline mode ([0f77a2b]([ref]))



# [3.3.0-alpha.11]([ref]) (2023-04-17)


### Bug Fixes

* **compiler-sfc:** normalize windows paths when resolving types ([271df09]([ref]))



# [3.3.0-alpha.10]([ref]) (2023-04-17)


### Bug Fixes

* **hmr:** invalidate cached props/emits options on hmr ([4b5b384]([ref]))
* **runtime-core:** properly merge props and emits options from mixins ([[ref]]([ref])) ([c94ef02]([ref])), closes [[ref]]([ref])


### Features

* **compiler-sfc:** expose type import deps on compiled script block ([8d8ddd6]([ref]))
* **compiler-sfc:** expose type resolve APIs ([f22e32e]([ref]))
* **compiler-sfc:** mark props destructure as experimental and require explicit opt-in ([6b13e04]([ref]))
* **compiler-sfc:** support intersection and union types in macros ([d1f973b]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support limited built-in utility types in macros ([1cfab4c]([ref]))
* **compiler-sfc:** support mapped types, string types & template type in macros ([fb8ecc8]([ref]))
* **compiler-sfc:** support namespace members type in macros ([5ff40bb]([ref]))
* **compiler-sfc:** support relative imported types in macros ([8aa4ea8]([ref]))
* **compiler-sfc:** support resolving type imports from modules ([3982bef]([ref]))
* **compiler-sfc:** support specifying global types for sfc macros ([4e028b9]([ref])), closes [/[ref]](https://github.com//[ref])
* **compiler-sfc:** support string indexed type in macros ([3f779dd]([ref]))
* **compiler-sfc:** support string/number indexed types in macros ([760755f]([ref]))


### Performance Improvements

* **compiler:** use source-map-js ([19e17a9]([ref]))



# [3.3.0-alpha.9]([ref]) (2023-04-08)


### Bug Fixes

* **compiler-sfc:** accept `StringLiteral` node in `defineEmit` tuple syntax ([[ref]]([ref])) ([3ccbea0]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix binding type for constants when hoistStatic is disabled ([[ref]]([ref])) ([f7f4624]([ref]))
* **compiler-sfc:** skip empty `defineOptions` and support TypeScript type assertions ([[ref]]([ref])) ([9557529]([ref]))
* **compiler-ssr:** disable v-once transform in ssr vdom fallback branch ([05f94cf]([ref])), closes [[ref]]([ref])
* **types:** improve defineProps return type with generic arguments ([91a931a]([ref]))
* **types:** more public type argument order fix ([af563bf]([ref]))
* **types:** retain type parameters order for public types ([bdf557f]([ref]))


### Features

* **app:** app.runWithContext() ([[ref]]([ref])) ([869f3fb]([ref]))
* **sfc:** introduce `defineModel` macro and `useModel` helper ([[ref]]([ref])) ([14f3d74]([ref]))


### Reverts

* Revert "chore: remove unused args passed to ssrRender" ([b117b88]([ref]))



# [3.3.0-alpha.8]([ref]) (2023-04-04)


### Bug Fixes

* **compiler-sfc:** check binding is prop before erroring ([f3145a9]([ref])), closes [[ref]]([ref])



# [3.3.0-alpha.7]([ref]) (2023-04-03)


### Bug Fixes

* **compiler-dom:** handle newlines when evaluating constants during stringification ([[ref]]([ref])) ([5261085]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** use dynamic defaults merging for methods with computed keys ([482f2e3]([ref])), closes [[ref]]([ref])


### Features

* **compiler-sfc:** codegen support for defineEmits() short syntax (followup of [[ref]]([ref])) ([ef73ea5]([ref]))
* **compiler-sfc:** support arbitrary expression as withDefaults argument ([fe61944]([ref])), closes [[ref]]([ref])
* **reactivity:** improve support of getter usage in reactivity APIs ([[ref]]([ref])) ([59e8284]([ref]))
* **sfc:** revert withDefaults() deprecation ([4af5d1b]([ref]))
* **sfc:** support more ergonomic defineEmits type syntax ([[ref]]([ref])) ([8876dcc]([ref]))
* **types/slots:** support slot presence / props type checks via `defineSlots` macro and `slots` option ([[ref]]([ref])) ([5a2f5d5]([ref]))



# [3.3.0-alpha.6]([ref]) (2023-03-30)


### Bug Fixes

* **compiler-core:** check if expression is constant ([[ref]]([ref])) ([77686cf]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix codegen for literal const in non-inline mode ([6bda4b6]([ref]))
* **compiler-sfc:** allow `<script>` with lang='js' ([[ref]]([ref])) ([9f5e20c]([ref]))
* **compiler-sfc:** avoid codegen conflict with user variable named `expose` ([[ref]]([ref])) ([c839129]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** disallow `expose` property in `defineOptions` ([[ref]]([ref])) ([93f7729]([ref]))
* **compiler-sfc:** fix defineExpose() codegen regression from [[ref]]([ref]) ([a94072d]([ref]))
* **compiler-sfc:** fix edge case of default export call with no args ([[ref]]([ref])) ([d60e58c]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix function default value handling w/ props destructure ([e10a89e]([ref]))
* **compiler-sfc:** handle more TS built-in utilities in defineProps inference ([4355d24]([ref]))
* **compiler-sfc:** infer function prop type from type literal w/ callable signature ([[ref]]([ref])) ([3a7572c]([ref]))
* **compiler-sfc:** infer object type for empty type literal ([1a04fba]([ref]))
* **compiler-sfc:** infer runtime type in defineProps ([[ref]]([ref])) ([ba4cec3]([ref]))
* **compiler-sfc:** infer TS Extract&Exclude runtime type ([[ref]]([ref])) ([6391daf]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** infer TSIntersectionType in defineProps ([[ref]]([ref])) ([151a8ad]([ref]))
* **compiler-sfc:** properly handle unknown types in runtime prop inference ([5fb406e]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** properly remove comma of multiple macros in the same declaration ([[ref]]([ref])) ([336a3d7]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** rewrite default export with AST analysis instead of regex ([[ref]]([ref])) ([701b95f]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** unwrap TS node for defineProps ([[ref]]([ref])) ([1b69d5f]([ref]))
* **compiler-sfc:** use prependLeft to handle CSSVars ([[ref]]([ref])) ([139104b]([ref]))
* **jsx-runtime:** fix automatic runtime implementation ([[ref]]([ref])) ([5838950]([ref]))
* **jsx-runtime:** handle keys ([[ref]]([ref])) ([ff60b93]([ref]))
* **types/jsx:** jsx-runtime types for global JSX namespace registration ([[ref]]([ref])) ([0f73f39]([ref]))
* **types/jsx:** move JSX DOM types back to `@vue/runtime-dom` ([[ref]]([ref])) ([ffe679c]([ref]))
* **types/jsx:** remove $slots children override ([28e30c8]([ref]))
* **types:** revert jsx global removal (to be removed in 3.4) ([e224922]([ref]))


### Features

* **compiler-core:** support parsing `const` modifier in type parameters ([[ref]]([ref])) ([b7bd50f]([ref]))
* **compiler-sfc:** add defineOptions macro ([[ref]]([ref])) ([bcf5841]([ref]))
* **compiler-sfc:** enable reactive props destructure by default ([[ref]]([ref])) ([ba9c2ae]([ref]))
* **compiler-sfc:** improve runtime props inference for enum ([eded947]([ref]))
* **compiler-sfc:** support generating variable instead of default export in compileScript ([71635be]([ref]))
* **compiler-sfc:** support module string names syntax ([[ref]]([ref])) ([0002567]([ref]))
* **compiler-sfc:** hoist literal constants for script ([[ref]]([ref])) ([7def8b1]([ref])), closes [[ref]]([ref])
* **runtime-core:** add skipCheck for prop ([[ref]]([ref])) ([63ad77f]([ref]))
* **sfc:** deprecate reactivity transform ([efb54e7]([ref]))
* **types:** `defineComponent()` with generics support ([[ref]]([ref])) ([d77557c]([ref])), closes [[ref]]([ref])


### BREAKING CHANGES

* **types:** The type of `defineComponent()` when passing in a function has changed. This overload signature is rarely used in practice and the breakage will be minimal, so repurposing it to something more useful should be worth it.



# [3.3.0-alpha.5]([ref]) (2023-03-26)

### Bug Fixes

* **runtime-core:** support `getCurrentInstance` across multiple builds of Vue ([8d2d5bf]([ref]))
* **types:** ensure defineProps with generics return correct types ([c288c7b]([ref]))


### Features

* **dx:** improve readability of displayed types for props ([4c9bfd2]([ref]))
* **types/jsx:** support jsxImportSource, avoid global JSX conflict ([[ref]]([ref])) ([d0b7ef3]([ref]))

### Note on JSX Types Change

* In the next minor (3.4), Vue no longer registers the global `JSX` namespace by default. This is necessary to avoid global namespace collision with React so that TSX of both libs can co-exist in the same project. This should not affect SFC-only users with latest version of Volar.

  For TSX users, it is suggested to set [jsxImportSource](https://www.typescriptlang.org/tsconfig#jsxImportSource) to `'vue'` in `tsconfig.json` after upgrading to 3.3, or opt-in per file with `/* a contributor vue */`. This will allow you to opt-in to the new behavior now and upgrade seamlessly when 3.4 releases.

  If there is code that depends on the presence of the global `JSX` namespace,  you can retain the exact pre-3.4 global behavior by explicitly referencing `vue/jsx`, which registers the global `JSX` namespace.

  Note that the planned change in 3.4 is a type-only breaking change in a minor release, which adheres to our [release policy](https://vuejs.org/about/releases.html#semantic-versioning-edge-cases).

# [3.3.0-alpha.4]([ref]) (2023-02-06)


### Bug Fixes

* **build:** fix const enum w/ number values ([92bb189]([ref]))



# [3.3.0-alpha.3]([ref]) (2023-02-06)


### Bug Fixes

* **build:** avoid const enum conflicts ([d1181ad]([ref]))



# [3.3.0-alpha.2]([ref]) (2023-02-05)


### Bug Fixes

* **build:** fix dev flag replacement in esm-bundler builds ([5851eaa]([ref]))



# [3.3.0-alpha.1]([ref]) (2023-02-05)


### Bug Fixes

* **build:** ensure BaseTransition functions can be tree-shaken ([3a6f5eb]([ref]))
