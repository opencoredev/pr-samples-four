## [3.5.31]([ref]) (2026-03-25)


### Bug Fixes

* **compiler-sfc:** allow Node.js subpath imports patterns in asset urls ([[ref]]([ref])) ([95c3356]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support template literal as defineModel name ([[ref]]([ref])) ([bd7eef0]([ref])), closes [[ref]]([ref])
* **reactivity:** normalize toRef property keys before dep lookup + improve types ([[ref]]([ref])) ([1bb28d0]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** invalidate detached v-for memo vnodes after unmount ([[ref]]([ref])) ([560def4]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** preserve nullish event handlers in mergeProps ([[ref]]([ref])) ([5725222]([ref]))
* **runtime-core:** prevent merging model listener when value is null or undefined ([[ref]]([ref])) ([b39e032]([ref]))
* **runtime-dom:** defer teleport mount/update until suspense resolves ([[ref]]([ref])) ([88ed045]([ref])), closes [[ref]]([ref])
* **runtime-dom:** handle activeElement check in Shadow DOM for v-model ([[ref]]([ref])) ([959ded2]([ref]))
* **server-renderer:** cleanup component effect scopes after SSR render ([[ref]]([ref])) ([862f11e]([ref]))
* **suspense:** avoid unmount activeBranch twice if wrapped in transition ([[ref]]([ref])) ([908c6ad]([ref])), closes [[ref]]([ref])
* **suspense:** update suspense vnode's el during branch self-update ([[ref]]([ref])) ([a2c1700]([ref])), closes [[ref]]([ref])
* **transition:** skip enter guard while hmr updating ([[ref]]([ref])) ([be0a2f1]([ref])), closes [[ref]]([ref])
* **types:** prevent shallowReactive marker from leaking into value unions ([[ref]]([ref])) ([3b561db]([ref])), closes [[ref]]([ref])



## [3.5.30]([ref]) (2026-03-09)


### Bug Fixes

* **compat:** add `entities` to @vue/compat deps to fix CJS edge cases ([[ref]]([ref])) ([e725a67]([ref])), closes [[ref]]([ref])
* **custom-element:** ensure child component styles are injected in correct order before parent styles ([[ref]]([ref])) ([1398bf8]([ref])), closes [[ref]]([ref])
* **custom-element:** properly locate parent when slotted in shadow dom ([[ref]]([ref])) ([f06c81a]([ref])), closes [[ref]]([ref])
* **custom-element:** should properly patch as props for vue custom elements ([[ref]]([ref])) ([740983e]([ref])), closes [[ref]]([ref])
* **reactivity:** avoid duplicate raw/proxy entries in Set.add ([[ref]]([ref])) ([d943612]([ref]))
* **reactivity:** fix reduce on reactive arrays to preserve reactivity ([[ref]]([ref])) ([16ef165]([ref])), closes [[ref]]([ref])
* **reactivity:** handle `Set` with initial reactive values edge case ([[ref]]([ref])) ([5dc27ca]([ref])), closes [[ref]]([ref])
* **runtime-core:** warn about negative number in v-for ([[ref]]([ref])) ([9438cc5]([ref]))
* **ssr:** prevent watch from firing after async setup await ([[ref]]([ref])) ([6cda71d]([ref])), closes [[ref]]([ref])
* **types:** make generics with runtime props in defineComponent work (fix [[ref]]([ref])) ([[ref]]([ref])) ([cea3cf7]([ref])), closes [[ref]]([ref])
* **types:** narrow useAttrs class/style typing for TSX ([[ref]]([ref])) ([bbb8977]([ref])), closes [[ref]]([ref])



## [3.5.29]([ref]) (2026-02-24)


### Bug Fixes

* **runtime-core:** prevent instance leak in withAsyncContext ([[ref]]([ref])) ([702284f]([ref])), closes [[ref]]([ref])
* **server-renderer:** render className as escaped string ([[ref]]([ref])) ([da6690c]([ref]))
* **transition:** prevent enter if leave is in progress ([[ref]]([ref])) ([df059f8]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.5.28]([ref]) (2026-02-09)


### Bug Fixes

* **transition:** avoid unexpected `cancelled` parameter in transition `done` callback ([[ref]]([ref])) ([6798853]([ref]))
* **compiler-sfc:** add resolution trying for `.mts/.cts` files ([[ref]]([ref])) ([c09d41f]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** no params were generated when using withDefaults ([[ref]]([ref])) ([b0a1f05]([ref])), closes [[ref]]([ref])
* **reactivity:** add `__v_skip` flag to `EffectScope` to prevent reactive conversion ([[ref]]([ref])) ([48b7552]([ref])), closes [[ref]]([ref])
* **runtime-core:** avoid retaining el on cached text vnodes during static traversal ([[ref]]([ref])) ([4ace79a]([ref])), closes [[ref]]([ref])
* **runtime-core:** prevent child component updates when style remains unchanged ([[ref]]([ref])) ([57866b5]([ref])), closes [[ref]]([ref])
* **runtime-core:** properly handle async component update before resolve ([[ref]]([ref])) ([e71c26c]([ref])), closes [[ref]]([ref])
* **runtime-dom:** handle null/undefined handler in withModifiers ([[ref]]([ref])) ([261de54]([ref])), closes [[ref]]([ref])
* **teleport:** properly handling disabled teleport target anchor ([[ref]]([ref])) ([d7bcd85]([ref])), closes [[ref]]([ref])
* **transition-group:** correct move translation under scale via element rect ([[ref]]([ref])) ([0243a79]([ref])), closes [[ref]]([ref])
* **useTemplateRef:** don't update setup ref for useTemplateRef key ([[ref]]([ref])) ([fc40ca0]([ref])), closes [[ref]]([ref])



## [3.5.27]([ref]) (2026-01-19)


### Bug Fixes

* **compile-sfc:** correctly handle variable shadowing in for loop for `defineProps` destructuring. ([[ref]]([ref])) ([6a1bb50]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle indexed access types in declare global blocks ([[ref]]([ref])) ([e4091fe]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** use correct scope when resolving indexed access types from external files ([[ref]]([ref])) ([f0f0a21]([ref])), closes [[ref]]([ref])
* **reactivity:** collection iteration should inherit iterator instance methods ([[ref]]([ref])) ([3c8b2fc]([ref])), closes [[ref]]([ref])
* **runtime-core:** skip patching reserved props for custom elements ([[ref]]([ref])) ([19cc7e2]([ref])), closes [[ref]]([ref])
* **server-renderer:** use ssrRenderClass helper for className attribute ([[ref]]([ref])) ([a4708f3]([ref]))
* **ssr:** handle v-bind modifiers during render attrs ([[ref]]([ref])) ([c2f5964]([ref])), closes [[ref]]([ref])



## [3.5.26]([ref]) (2025-12-18)


### Bug Fixes

* **compat:** fix compat handler of draggable ([[ref]]([ref])) ([ed85953]([ref])), closes [[ref]]([ref])
* **compat:** handle v-model deprecation warning with missing appContext ([[ref]]([ref])) ([945a543]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** demote const reactive bindings used in v-model ([[ref]]([ref])) ([e24ff7d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-ssr:** handle ssr attr fallthrough when preserve whitespace ([[ref]]([ref])) ([4783118]([ref])), closes [[ref]]([ref])
* **hmr:** handle cached text node update ([[ref]]([ref])) ([69ce3c7]([ref])), closes [[ref]]([ref])
* **keep-alive:** use resolved component name for async components in cache pruning ([[ref]]([ref])) ([dfe667c]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure correct anchor el for deeper unresolved async components ([[ref]]([ref])) ([f5b3bf2]([ref])), closes [[ref]]([ref])
* **runtime-core:** handle patch stable fragment edge case ([[ref]]([ref])) ([94aeb64]([ref])), closes [[ref]]([ref])
* **runtime-core:** pass component instance to flushPreFlushCbs on unmount ([[ref]]([ref])) ([e857e12]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **compiler-core:** use binary-search to get line and column ([[ref]]([ref])) ([1904053]([ref]))



## [3.5.25]([ref]) (2025-11-24)


### Bug Fixes

* **compiler:** share logic for comments and whitespace ([[ref]]([ref])) ([2214f7a]([ref]))
* **provide:** warn when using `provide` after mounting ([[ref]]([ref])) ([247b2c2]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** correctly wrap iterated array items to preserve their readonly status ([[ref]]([ref])) ([301020b]([ref]))
* **reactivity:** toRef edge cases for ref unwrapping ([[ref]]([ref])) ([0d2357e]([ref]))
* **runtime-core:** keep options API typing intact when expose is used ([[ref]]([ref])) ([8f82f23]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **suspense:** defer clearing fallback vnode el in case it has dirs ([[ref]]([ref])) ([c0f63dd]([ref])), closes [[ref]]([ref])



## [3.5.24]([ref]) (2025-11-07)


### Reverts

* Revert "fix(compiler-core): correctly handle ts type assertions in expression…" ([ref]) ([11ec51a]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.5.23]([ref]) (2025-11-06)


### Bug Fixes

* **compiler-core:** correctly handle ts type assertions in expressions ([[ref]]([ref])) ([e6544ac]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix v-bind shorthand handling for in-DOM templates ([[ref]]([ref])) ([b3cca26]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** resolve numeric literals and template literals without expressions as static property key ([[ref]]([ref])) ([75d44c7]([ref]))
* **compiler-ssr:** textarea with v-text directive SSR ([[ref]]([ref])) ([006a0c1]([ref]))
* **compiler:** using guard instead of non-nullish assertion ([[ref]]([ref])) ([dcc6f36]([ref]))
* **custom-element:** batch custom element prop patching ([[ref]]([ref])) ([c13e674]([ref])), closes [[ref]]([ref])
* **custom-element:** optimize slot retrieval to avoid duplicates ([[ref]]([ref])) ([84ca349]([ref])), closes [[ref]]([ref])
* **hydration:** avoid mismatch during hydrate text with newlines in interpolation ([[ref]]([ref])) ([6cbdf78]([ref])), closes [[ref]]([ref])
* **runtime-core:** pass props and children to loadingComponent ([[ref]]([ref])) ([40c4b2a]([ref]))
* **runtime-dom:** ensure iframe sandbox is handled as an attribute to prevent unintended behavior ([[ref]]([ref])) ([5689884]([ref])), closes [[ref]]([ref])
* **suspense:** clear placeholder and fallback el after resolve to enable GC ([[ref]]([ref])) ([f411c66]([ref]))
* **transition-group:** use offsetLeft and offsetTop instead of getBoundingClientRect  to avoid transform scale affect animation ([[ref]]([ref])) ([dc4dd59]([ref])), closes [[ref]]([ref])
* **v-model:** handle number modifier on change ([[ref]]([ref])) ([8fbe48f]([ref])), closes [[ref]]([ref])



## [3.5.22]([ref]) (2025-09-25)


### Bug Fixes

* **compiler-core:** identifiers in switch-case should not be inferred as references ([[ref]]([ref])) ([5953c9f]([ref]))
* **compiler-dom:** nodes with v-once shouldn't be stringified ([[ref]]([ref])) ([95c1975]([ref]))
* **compiler-sfc:** add support for `@vue-ignore` in runtime type resolution ([[ref]]([ref])) ([ba7f7f9]([ref]))
* **compiler-sfc:** enhance inferRuntimeType to support TSMappedType with indexed access ([[ref]]([ref])) ([e388f1a]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** ensure css custom properties do not start with a digit ([[ref]]([ref])) ([9c27951]([ref]))
* **compiler-sfc:** ensure props bindings register before compiling template ([[ref]]([ref])) ([abd5638]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** ensure v-show has a higher priority in SSR ([[ref]]([ref])) ([836b829]([ref])), closes [[ref]]([ref])
* **custom-element:** properly mount multiple Teleports in custom element component w/ shadowRoot false ([[ref]]([ref])) ([5e1e791]([ref])), closes [[ref]]([ref])
* **custom-element:** set prop runs pending mutations before disconnect ([[ref]]([ref])) ([c4a88cd]([ref])), closes [[ref]]([ref])
* **custom-element:** use `PatchFlags.BAIL` for slot when props are present ([[ref]]([ref])) ([5358bca]([ref])), closes [[ref]]([ref])
* **reactivity:** respect readonly during ref unwrapping ([[ref]]([ref])) ([aba7fed]([ref])), closes [[ref]]([ref])
* **reactivity:** update iterator to check for completion instead of value presence ([[ref]]([ref])) ([2078f8b]([ref]))
* **runtime-core:** simplify block-tracking disabling in `h` helper ([[ref]]([ref])) ([75220c7]([ref]))
* **transition-group:** run `forceReflow` on the correct document (fix [[ref]]([ref])) ([[ref]]([ref])) ([1be5ddf]([ref]))
* **types:** more precise types for Events and added missing definitions ([[ref]]([ref])) ([8bb8fb2]([ref]))
* **types:** set dom stub type to `never` instead of `{}` ([[ref]]([ref])) ([8620a61]([ref])), closes [[ref]]([ref])
* **types:** widen directive arg type from string to any ([[ref]]([ref])) ([4b71706]([ref])), closes [[ref]]([ref])


### Features

* **custom-element:** allow specifying additional options for `shadowRoot` in custom elements ([[ref]]([ref])) ([47e628d]([ref])), closes [[ref]]([ref])


### Reverts

* Revert "fix(hmr): prevent __VUE_HMR_RUNTIME__ from being overwritten by vue runtime in 3rd-party libraries" ([ref]) ([6b68f72]([ref])), closes [[ref]]([ref])



## [3.5.21]([ref]) (2025-09-02)


### Bug Fixes

* **compiler-core:** force dynamic slots when slot referencing scope vars ([[ref]]([ref])) ([99d54b2]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** check lang before attempt to compile script ([[ref]]([ref])) ([55922ff]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support `${configDir}` in paths for TypeScript 5.5+ ([[ref]]([ref])) ([8696e34]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support global augments with named exports ([[ref]]([ref])) ([35da3c6]([ref]))
* **custom-element:** prevent defineCustomElement from mutating the options object ([[ref]]([ref])) ([e322436]([ref]))
* **hmr:** prevent `__VUE_HMR_RUNTIME__` from being overwritten by vue runtime in 3rd-party libraries ([[ref]]([ref])) ([1392734]([ref])), closes [[ref]]([ref])
* **hmr:** prevent update unmounting component during HMR reload ([[ref]]([ref])) ([ef20b86]([ref])), closes [[ref]]([ref])
* **runtime-core:** disable tracking block in h function ([[ref]]([ref])) ([8f6b505]([ref])), closes [[ref]]([ref])
* **runtime-core:** use separate emits caches for components and mixins ([[ref]]([ref])) ([15fc75f]([ref]))
* **Suspence:** handle Suspense + KeepAlive HMR updating edge case ([[ref]]([ref])) ([5d75a17]([ref])), closes [[ref]]([ref])
* **Teleport:** hydrate disabled Teleport with undefined target ([[ref]]([ref])) ([00978f7]([ref])), closes [[ref]]([ref])
* **templateRef:** prevent unnecessary set ref on dynamic ref change or component unmount ([[ref]]([ref])) ([93ba107]([ref])), closes [[ref]]([ref])
* **watch:** use maximum depth for duplicates ([[ref]]([ref])) ([f2699a5]([ref]))


### Performance Improvements

* improve regexp performance with non-capturing groups ([[ref]]([ref])) ([1e8b65a]([ref]))



## [3.5.20]([ref]) (2025-08-25)


### Bug Fixes

* **runtime-dom:** add name to vShow for prop mismatch check ([[ref]]([ref])) ([1031e8d]([ref])), closes [[ref]]([ref]) re-fix [[ref]]([ref]) revert [[ref]]([ref]) 



## [3.5.19]([ref]) (2025-08-21)


### Bug Fixes

* **compiler-core:** adjacent v-else should cause a compiler error ([[ref]]([ref])) ([911e670]([ref])), closes [[ref]]([ref])
* **compiler-core:** prevent cached array children from retaining detached dom nodes ([[ref]]([ref])) ([7f60ef8]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** improve type inference for generic type aliases types ([[ref]]([ref])) ([d9dd628]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** throw mismatched script langs error before invoking babel ([[ref]]([ref])) ([0562548]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** disable v-memo transform in ssr vdom fallback branch ([[ref]]([ref])) ([0a202d8]([ref])), closes [[ref]]([ref])
* **devtools:** clear performance measures ([[ref]]([ref])) ([c875019]([ref])), closes [[ref]]([ref])
* **hmr:** prevent updating unmounting component during HMR rerender ([[ref]]([ref])) ([6e5143d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hydration:** also set vShow name if `__FEATURE_PROD_HYDRATION_MISMATCH_DETAILS__` flag is enabled ([[ref]]([ref])) ([439e1a5]([ref])), closes [[ref]]([ref])
* **reactivity:** warn on nested readonly ref update during unwrapping ([[ref]]([ref])) ([1498821]([ref]))
* **runtime-core:** avoid setting direct ref of useTemplateRef in dev ([[ref]]([ref])) ([4a2953f]([ref]))
* **runtime-core:** improve consistency of `PublicInstanceProxyHandlers.has` ([[ref]]([ref])) ([d7283f3]([ref]))
* **suspense:** don't immediately resolve suspense on last dep unmount ([[ref]]([ref])) ([a871315]([ref])), closes [[ref]]([ref])
* **transition:** handle KeepAlive + transition leaving edge case ([[ref]]([ref])) ([3190b17]([ref])), closes [[ref]]([ref])



## [3.5.18]([ref]) (2025-07-23)


### Bug Fixes

* **compiler-core:** avoid cached text vnodes retaining detached DOM nodes ([[ref]]([ref])) ([00695a5]([ref])), closes [[ref]]([ref])
* **compiler-core:** avoid self updates of `v-pre` ([[ref]]([ref])) ([21b685a]([ref]))
* **compiler-core:** identifiers in function parameters should not be inferred as references ([[ref]]([ref])) ([9b02923]([ref]))
* **compiler-core:** recognize empty string as non-identifier ([[ref]]([ref])) ([ce93339]([ref]))
* **compiler-core:** transform empty `v-bind` dynamic argument content correctly ([[ref]]([ref])) ([d3af67e]([ref]))
* **compiler-sfc:** transform empty srcset w/ includeAbsolute: true ([[ref]]([ref])) ([d8e40ef]([ref])), closes [[ref]]([ref])
* **css-vars:** nullish v-bind in style should not lead to unexpected inheritance ([[ref]]([ref])) ([c85f1b5]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **custom-element:** ensure exposed methods are accessible from custom elements by making them enumerable ([[ref]]([ref])) ([90573b0]([ref])), closes [[ref]]([ref])
* **hydration:** prevent lazy hydration for updated components ([[ref]]([ref])) ([a9269c6]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure correct anchor el for unresolved async components ([[ref]]([ref])) ([7f29943]([ref])), closes [[ref]]([ref])
* **slots:** refine internal key checking to support slot names starting with an underscore ([[ref]]([ref])) ([c5f7db1]([ref])), closes [[ref]]([ref])
* **ssr:** ensure empty slots render as a comment node in Transition ([[ref]]([ref])) ([8cfc10a]([ref])), closes [[ref]]([ref])



## [3.5.17]([ref]) (2025-06-18)


### Bug Fixes

* **compat:** allow v-model built in modifiers on component ([[ref]]([ref])) ([cb14b86]([ref])), closes [[ref]]([ref])
* **compile-sfc:** handle mapped types work with omit and pick ([[ref]]([ref])) ([4eb46e4]([ref])), closes [[ref]]([ref])
* **compiler-core:** do not increase newlines in `InEntity` state ([[ref]]([ref])) ([f05a8d6]([ref]))
* **compiler-core:** ignore whitespace when matching adjacent v-if ([[ref]]([ref])) ([10ebcef]([ref])), closes [[ref]]([ref])
* **compiler-core:** prevent comments from blocking static node hoisting  ([[ref]]([ref])) ([55dad62]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** improved type resolution for function type aliases ([[ref]]([ref])) ([f3479aa]([ref])), closes [[ref]]([ref])
* **custom-element:** ensure configureApp is applied to async component ([[ref]]([ref])) ([5ba1afb]([ref])), closes [[ref]]([ref])
* **custom-element:** prevent injecting child styles if shadowRoot is false ([[ref]]([ref])) ([73055d8]([ref])), closes [[ref]]([ref])
* **reactivity:** add `__v_skip` flag to `Dep` to prevent reactive conversion ([[ref]]([ref])) ([e8d8f5f]([ref])), closes [[ref]]([ref])
* **runtime-core:** unset old ref during patching when new ref is absent ([[ref]]([ref])) ([47ddf98]([ref])), closes [[ref]]([ref])
* **slots:** make cache indexes marker non-enumerable ([[ref]]([ref])) ([919c447]([ref])), closes [[ref]]([ref])
* **ssr:** handle initial selected state for select with v-model + v-for/v-if option ([[ref]]([ref])) ([1552095]([ref])), closes [[ref]]([ref])
* **types:** typo of `vOnce` and `vSlot` ([[ref]]([ref])) ([762fae4]([ref]))



## [3.5.16]([ref]) (2025-05-29)


### Reverts

* Revert "fix(compiler-sfc): add scoping tag to trailing universal selector" ([ref]) ([19f23b1]([ref])), closes [[ref]]([ref])
* Revert "fix(compiler-sfc): add error handling for defineModel() without variable" ([ref]) ([42f879f]([ref])), closes [[ref]]([ref])



## [3.5.15]([ref]) (2025-05-26)


### Bug Fixes

* **compat:** ensure false value on input retains value attribute ([[ref]]([ref])) ([1a66474]([ref])), closes [[ref]]([ref])
* **compat:** should not warn COMPILER_V_BIND_OBJECT_ORDER when using v-bind together with v-for ([[ref]]([ref])) ([93949e6]([ref])), closes [[ref]]([ref])
* **compile-sfc:** handle inline template source map in prod build ([[ref]]([ref])) ([89edc6c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-core:** ensure mapping is added only if node source is available ([[ref]]([ref])) ([d37a2ac]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-dom:** improve HTML nesting validation to allow any child element within template tag ([[ref]]([ref])) ([163b365]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** add error handling for defineModel() without variable assignment ([[ref]]([ref])) ([00734af]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** add scoping tag to trailing universal selector ([[ref]]([ref])) ([949df80]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** improve type inference for TSTypeAliasDeclaration with better runtime type detection ([[ref]]([ref])) ([cf5a5e0]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** simulate `allowArbitraryExtensions` on resolving type ([[ref]]([ref])) ([f7ce5ae]([ref])), closes [[ref]]([ref])
* **custom-element:** allow injecting values ​​from app context in nested elements ([[ref]]([ref])) ([b991075]([ref])), closes [[ref]]([ref])
* **custom-element:** ensure proper remount and prevent redundant slot parsing with shadowRoot false ([[ref]]([ref])) ([1d41d4d]([ref])), closes [[ref]]([ref])
* **custom-element:** preserve appContext during update ([[ref]]([ref])) ([013749e]([ref])), closes [[ref]]([ref])
* **custom-element:** properly resolve props for sync component defs ([[ref]]([ref])) ([a683c80]([ref])), closes [[ref]]([ref])
* **hydration:** handle transition appear hydration edge case ([[ref]]([ref])) ([35aeae7]([ref])), closes [[ref]]([ref])
* **hydration:** skip lazy hydration for patched components ([[ref]]([ref])) ([80055fd]([ref])), closes [[ref]]([ref])
* **suspense:** handle edge case in patching list nodes within Suspense ([[ref]]([ref])) ([772b008]([ref])), closes [[ref]]([ref])
* **teleport:** handle deferred teleport updates before and after mount ([[ref]]([ref])) ([d15dce3]([ref])), closes [[ref]]([ref])
* **types:** avoid merging component instance into `$props` in `ComponentInstance` ([[ref]]([ref])) ([f44feed]([ref])), closes [[ref]]([ref])
* **types:** exclude `undefined` from inferred prop types with default values ([[ref]]([ref])) ([5179d32]([ref])), closes [[ref]]([ref])
* **watch:** update `oldValue` before running `cb` to prevent stale value ([[ref]]([ref])) ([c69c4bb]([ref])), closes [[ref]]([ref])



## [3.5.14]([ref]) (2025-05-15)


### Bug Fixes

* **compat:** correct deprecation message for v-bind.sync usage ([[ref]]([ref])) ([466b30f]([ref])), closes [[ref]]([ref])
* **compiler-core:** remove slot cache from parent renderCache during unmounting ([[ref]]([ref])) ([5d166f3]([ref]))
* **compiler-sfc:** fix scope handling for props destructure in function parameters and catch clauses ([8e34357]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** treat the return value of `useTemplateRef` as a definite ref ([[ref]]([ref])) ([8ae1122]([ref]))
* **compiler:** fix spelling error in domTagConfig ([[ref]]([ref])) ([388295b]([ref]))
* **customFormatter:** properly accessing ref value during debugger ([[ref]]([ref])) ([fdbd026]([ref]))
* **hmr/teleport:** adjust static children traversal for HMR in dev mode ([[ref]]([ref])) ([5e37dd0]([ref])), closes [[ref]]([ref])
* **hmr:** avoid hydration for hmr root reload ([[ref]]([ref])) ([1f98a9c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hmr:** avoid hydration for hmr updating ([[ref]]([ref])) ([9c4dbbc]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** ensure markRaw objects are not reactive ([[ref]]([ref])) ([295b5ec]([ref])), closes [[ref]]([ref])
* **reactivity:** ensure multiple effectScope on() and off() calls maintains correct active scope ([22dcbf3]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** should not recompute if computed does not track reactive data ([[ref]]([ref])) ([0b23fd2]([ref])), closes [[ref]]([ref])
* **runtime-core:**  stop tracking deps in setRef during unmount ([[ref]]([ref])) ([016c472]([ref]))
* **runtime-core:**  update __vnode of static nodes when patching along the optimized path ([[ref]]([ref])) ([b3ecee3]([ref]))
* **runtime-core:** inherit comment nodes during block patch in production build  ([[ref]]([ref])) ([6264505]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** prevent unmounted vnode from being inserted during transition leave ([[ref]]([ref])) ([d6a6ec1]([ref])), closes [[ref]]([ref])
* **runtime-core:** respect immutability for readonly reactive arrays in `v-for` ([[ref]]([ref])) ([3f27c58]([ref])), closes [[ref]]([ref])
* **runtime-dom:** always treat autocorrect as attribute ([[ref]]([ref])) ([1499135]([ref])), closes [[ref]]([ref])
* **slots:** properly warn if slot invoked in setup ([[ref]]([ref])) ([9196222]([ref])), closes [[ref]]([ref])
* **ssr:** properly init slots during ssr rendering ([[ref]]([ref])) ([2206cd2]([ref])), closes [[ref]]([ref])
* **transition:** fix KeepAlive with transition out-in mode behavior in production ([[ref]]([ref])) ([343c891]([ref])), closes [[ref]]([ref])
* **TransitionGroup:** reset prevChildren to prevent memory leak ([[ref]]([ref])) ([8b848cb]([ref])), closes [[ref]]([ref])
* **types:** allow return any for Options API lifecycle hooks ([[ref]]([ref])) ([06310e8]([ref]))
* **types:** the directive's modifiers should be optional ([[ref]]([ref])) ([10e54dc]([ref]))
* **typos:** fix comments referencing transformElement.ts ([[ref]]([ref]))[ci-skip] ([11c053a]([ref]))


### Features

* **types:** add type TemplateRef ([[ref]]([ref])) ([636a861]([ref]))



## [3.5.13]([ref]) (2024-11-15)


### Bug Fixes

* **compiler-core:** handle v-memo + v-for with functional key ([[ref]]([ref])) ([99009ee]([ref])), closes [[ref]]([ref])
* **compiler-dom:** properly stringify template string style ([[ref]]([ref])) ([2d78539]([ref])), closes [[ref]]([ref])
* **custom-element:** avoid triggering mutationObserver when relecting props ([352bc88]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **deps:** update dependency postcss to ^8.4.48 ([[ref]]([ref])) ([b5ff930]([ref]))
* **hydration:** the component vnode's el should be updated when a mismatch occurs. ([[ref]]([ref])) ([a20a4cb]([ref])), closes [[ref]]([ref])
* **reactivity:** avoid unnecessary watcher effect removal from inactive scope ([2193284]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** release nested effects/scopes on effect scope stop ([[ref]]([ref])) ([bee2f5e]([ref])), closes [[ref]]([ref])
* **runtime-dom:** set css vars before user onMounted hooks ([2d5c5e2]([ref])), closes [[ref]]([ref])
* **runtime-dom:** set css vars on update to handle child forcing reflow in onMount ([[ref]]([ref])) ([c4312f9]([ref]))
* **ssr:** avoid updating subtree of async component if it is resolved ([[ref]]([ref])) ([da7ad5e]([ref])), closes [[ref]]([ref])
* **ssr:** ensure v-text updates correctly with custom directives in SSR output ([[ref]]([ref])) ([1f75d4e]([ref])), closes [[ref]]([ref])
* **ssr:** handle initial selected state for select with v-model + v-for option ([[ref]]([ref])) ([4f8d807]([ref])), closes [[ref]]([ref])
* **teleport:** handle deferred teleport update before mounted ([[ref]]([ref])) ([8bff142]([ref])), closes [[ref]]([ref])
* **templateRef:** set ref on cached async component which wrapped in KeepAlive ([[ref]]([ref])) ([983eb50]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **test:** update snapshot ([[ref]]([ref])) ([828d4a4]([ref]))
* **Transition:** fix transition memory leak edge case ([[ref]]([ref])) ([660132d]([ref])), closes [[ref]]([ref])
* **transition:** reflow before leave-active class after leave-from ([[ref]]([ref])) ([4b479db]([ref])), closes [[ref]]([ref])
* **types:** defineEmits w/ interface declaration ([[ref]]([ref])) ([1022eab]([ref])), closes [[ref]]([ref])
* **v-once:** setting hasOnce to current block only when in v-once ([[ref]]([ref])) ([37300fc]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **reactivity:** do not track inner key `__v_skip`` ([[ref]]([ref])) ([d637bd6]([ref]))
* **runtime-core:** use feature flag for call to resolveMergedOptions ([[ref]]([ref])) ([1755ac0]([ref]))



## [3.5.12]([ref]) (2024-10-11)


### Bug Fixes

* **compiler-dom:** avoid stringify option with null value ([[ref]]([ref])) ([f6d9926]([ref])), closes [[ref]]([ref])
* **compiler-sfc:**  do not skip TSInstantiationExpression when transforming props destructure ([[ref]]([ref])) ([d3ecde8]([ref]))
* **compiler-sfc:** use sass modern api if available and avoid deprecation warning ([[ref]]([ref])) ([4474c11]([ref]))
* **compiler:** clone loc to `ifNode` ([[ref]]([ref])) ([cde2c06]([ref])), closes [[ref]]([ref])
* **custom-element:** properly remove hyphenated attribute ([[ref]]([ref])) ([e16e9a7]([ref])), closes [[ref]]([ref])
* **defineModel:** handle kebab-case model correctly ([[ref]]([ref])) ([c0418a3]([ref])), closes [[ref]]([ref])
* **deps:** update dependency monaco-editor to ^0.52.0 ([[ref]]([ref])) ([f7cbea2]([ref]))
* **hydration:** provide compat fallback for idle callback hydration strategy ([[ref]]([ref])) ([1ae545a]([ref]))
* **reactivity:** trigger reactivity for Map key `undefined` ([[ref]]([ref])) ([7ad289e]([ref])), closes [[ref]]([ref])
* **runtime-core:** allow symbol values for slot prop key ([[ref]]([ref])) ([d9d4d4e]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix required prop check false positive for kebab-case edge cases  ([[ref]]([ref])) ([9da1ac1]([ref])), closes [[ref]]([ref])
* **runtime-dom:** prevent unnecessary updates in v-model checkbox when value is unchanged ([[ref]]([ref])) ([ea943af]([ref])), closes [[ref]]([ref])
* **teleport:** handle disabled teleport with updateCssVars ([[ref]]([ref])) ([76a8223]([ref])), closes [[ref]]([ref])
* **transition/ssr:** make transition appear work with Suspense in SSR ([[ref]]([ref])) ([f1a4f67]([ref])), closes [[ref]]([ref])
* **types:** ensure `this.$props` type does not include `string` ([[ref]]([ref])) ([704173e]([ref])), closes [[ref]]([ref])
* **types:** retain union type narrowing with defaults applied ([[ref]]([ref])) ([05685a9]([ref])), closes [[ref]]([ref])
* **useId:** ensure useId consistency when using serverPrefetch ([[ref]]([ref])) ([b4d3534]([ref])), closes [[ref]]([ref])
* **watch:** watchEffect clean-up with SSR ([[ref]]([ref])) ([b094c72]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **reactivity:** avoid unnecessary recursion in removeSub ([[ref]]([ref])) ([ec917cf]([ref]))



## [3.5.11]([ref]) (2024-10-03)


### Bug Fixes

* **compiler-sfc:** do not skip `TSSatisfiesExpression` when transforming props destructure ([[ref]]([ref])) ([2328b05]([ref])), closes [[ref]]([ref])
* **reactivity:** prevent overwriting `next` property during batch processing ([[ref]]([ref])) ([d3f5e6e]([ref])), closes [[ref]]([ref])
* **scheduler:** job ordering when the post queue is flushing ([[ref]]([ref])) ([577edca]([ref]))
* **types:** correctly infer `TypeProps` when it is `any` ([[ref]]([ref])) ([57315ab]([ref])), closes [[ref]]([ref])
* **types:** should not intersect `PublicProps` with `Props` ([[ref]]([ref])) ([6f85894]([ref]))
* **types:** infer the first generic type of `Ref` correctly ([[ref]]([ref])) ([c97bb84]([ref]))



## [3.5.10]([ref]) (2024-09-27)


### Bug Fixes

* **custom-element:** properly set kebab-case props on Vue custom elements ([ea3efa0]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** fix nested batch edge case ([93c95dd]([ref]))
* **reactivity:** only clear notified flags for computed in first batch iteration ([aa9ef23]([ref])), closes [[ref]]([ref])
* **types/ref:** handle nested refs in UnwrapRef ([[ref]]([ref])) ([e2c19c2]([ref])), closes [[ref]]([ref])



## [3.5.9]([ref]) (2024-09-26)


### Bug Fixes

* **reactivity:** fix property dep removal regression ([6001e5c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** fix recursive sync watcher on computed edge case ([10ff159]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** avoid rendering plain object as VNode ([[ref]]([ref])) ([cb34b28]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** make useId() always return a string ([a177092]([ref]))
* **types:** correct type inference of union event names ([[ref]]([ref])) ([4da6881]([ref]))
* **vue:** properly cache runtime compilation ([[ref]]([ref])) ([fa0ba24]([ref]))



## [3.5.8]([ref]) (2024-09-22)


### Bug Fixes

* **reactivity:** do not remove dep from depsMap when cleaning up deps of computed ([[ref]]([ref])) ([0267a58]([ref]))



## [3.5.7]([ref]) (2024-09-20)


### Bug Fixes

* **compile-core:** fix v-model with newlines edge case ([[ref]]([ref])) ([6224288]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** initialize scope with null prototype object ([[ref]]([ref])) ([215e154]([ref]))
* **hydration:** avoid observing non-Element node ([[ref]]([ref])) ([7257e6a]([ref])), closes [[ref]]([ref])
* **reactivity:** do not remove dep from depsMap when unsubbed by computed ([960706e]([ref]))
* **reactivity:** fix dev-only memory leak by updating dep.subsHead on sub removal ([5c8b76e]([ref])), closes [[ref]]([ref])
* **reactivity:** fix memory leak from dep instances of garbage collected objects ([235ea47]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** fix triggerRef call on ObjectRefImpl returned by toRef ([[ref]]([ref])) ([b030c8b]([ref])), closes [[ref]]([ref])
* **scheduler:** ensure recursive jobs can't be queued twice ([[ref]]([ref])) ([d18d6aa]([ref]))
* **ssr:** don't render comments in TransitionGroup ([[ref]]([ref])) ([a2f6ede]([ref])), closes [[ref]]([ref])
* **transition:** respect `duration` setting even when it is `0` ([[ref]]([ref])) ([f927a4a]([ref]))
* **types:** correct type inference of all-optional props ([[ref]]([ref])) ([9eca65e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])


### Performance Improvements

* **hydration:** avoid observer if element is in viewport ([[ref]]([ref])) ([e075dfa]([ref]))



## [3.5.6]([ref]) (2024-09-16)


### Bug Fixes

* **compile-dom:** should be able to stringify mathML ([[ref]]([ref])) ([85c138c]([ref]))
* **compiler-sfc:** preserve old behavior when using withDefaults with destructure ([8492c3c]([ref])), closes [[ref]]([ref])
* **reactivity:** avoid exponential perf cost and reduce call stack depth for deeply chained computeds ([[ref]]([ref])) ([c74bb8c]([ref])), closes [[ref]]([ref])
* **reactivity:** rely on dirty check only when computed has deps ([[ref]]([ref])) ([aa5dafd]([ref])), closes [[ref]]([ref])
* **watch:** `once` option should be ignored by watchEffect ([[ref]]([ref])) ([49fa673]([ref]))
* **watch:** unwatch should be callable during SSR ([[ref]]([ref])) ([2d6adf7]([ref])), closes [[ref]]([ref])



## [3.5.5]([ref]) (2024-09-13)


### Bug Fixes

* **compiler-core:** fix handling of delimiterOpen in VPre ([[ref]]([ref])) ([706d4ac]([ref])), closes [[ref]]([ref])
* **compiler-dom:** fix stringify static edge for partially eligible chunks in cached parent ([1d99d61]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-dom:** should ignore leading newline in `<textarea>` per spec ([3c4bf76]([ref]))
* **compiler-sfc:** nested css supports atrule and comment ([[ref]]([ref])) ([0e7bc71]([ref])), closes [[ref]]([ref])
* **custom-element:** handle nested customElement mount w/ shadowRoot false ([[ref]]([ref])) ([f2d8019]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hmr:** reload async child wrapped in Suspense + KeepAlive ([[ref]]([ref])) ([10a2c60]([ref])), closes [[ref]]([ref])
* **hydration:** fix mismatch of leading newline in `<textarea>` and `<pre>` ([a5f3c2e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** properly clean up deps, fix memory leak ([8ea5d6d]([ref])), closes [[ref]]([ref])
* **runtime-core:** properly update async component nested in KeepAlive ([[ref]]([ref])) ([7fe6c79]([ref])), closes [[ref]]([ref])
* **TransitionGroup:** not warn unkeyed text children with whitespece preserve ([[ref]]([ref])) ([7571f20]([ref])), closes [[ref]]([ref])



## [3.5.4]([ref]) (2024-09-10)


### Bug Fixes

* **compiler-sfc:** correct scoped injection for nesting selector ([[ref]]([ref])) ([b1de75e]([ref])), closes [[ref]]([ref])
* **reactivity:** fix markRaw error on already marked object ([[ref]]([ref])) ([67d6596]([ref])), closes [[ref]]([ref])
* Revert "fix: Revert "fix(reactivity): self-referencing computed should refresh"" ([e596378]([ref]))
* **runtime-core:** handle shallow reactive arrays in renderList correctly ([[ref]]([ref])) ([ced59ab]([ref])), closes [[ref]]([ref])
* **types:** correctly infer `TypeEmits` with both tuple and function syntax ([[ref]]([ref])) ([dad6738]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **reactivity:** trigger deps directly instead of storing in an array first ([[ref]]([ref])) ([f80d447]([ref]))



## [3.5.3]([ref]) (2024-09-06)


### Bug Fixes

* **hydration:** check __asyncHydrate presence for vue3-lazy-hydration compat ([[ref]]([ref])) ([8e6c337]([ref])), closes [[ref]]([ref])
* Revert "fix(reactivity): self-referencing computed should refresh" ([35c760f]([ref]))
* **ssr:** respect app.config.warnHandler during ssr ([bf3d9a2]([ref])), closes [[ref]]([ref])
* **Transition:** handle KeepAlive child unmount in Transition out-in mode ([[ref]]([ref])) ([6b7901d]([ref])), closes [[ref]]([ref])
* **useId:** make generated IDs selector compatible ([babfb4c]([ref])), closes [[ref]]([ref])



## [3.5.2]([ref]) (2024-09-05)


### Bug Fixes

* **reactivity:** make toRaw work on proxies created by proxyRef ([46c3ab1]([ref]))
* **reactivity:** pass oldValue to computed getter ([[ref]]([ref])) ([98864a7]([ref])), closes [[ref]]([ref])
* **reactivity:** prevent endless recursion in computed getters ([[ref]]([ref])) ([716275d]([ref]))
* **reactivity:** self-referencing computed should refresh ([e84c4a6]([ref])), closes [/[ref]](https://github.com//[ref])
* **scheduler:** prevent duplicate jobs being queued ([[ref]]([ref])) ([df56cc5]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **suspense:** avoid updating anchor if activeBranch has not been rendered to the actual container ([[ref]]([ref])) ([3c0d531]([ref])), closes [[ref]]([ref])
* **Transition:** handle KeepAlive child unmount in Transition out-in mode ([[ref]]([ref])) ([3116553]([ref])), closes [[ref]]([ref])
* **types:** add HTMLDialogElement missing close event ([[ref]]([ref])) ([3634f7a]([ref]))
* **types:** added name attribute support to details tag ([[ref]]([ref])) ([c74176e]([ref])), closes [[ref]]([ref])
* **types:** fix defineComponent props inference when setup() has explicit annotation ([fca20a3]([ref])), closes [[ref]]([ref])
* **useTemplateRef:** properly fix readonly warning in dev and ensure prod behavior consistency ([9b7797d]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])


### Features

* **compiler-core:** parse modifiers as expression to provide location data ([[ref]]([ref])) ([3f13203]([ref]))



## [3.5.1]([ref]) (2024-09-04)


### Bug Fixes

* **build:** improve built-in components treeshakability ([4eee630]([ref]))
* **reactivity:** handle non-array arguments in reactive `concat` method ([[ref]]([ref])) ([475977a]([ref])), closes [[ref]]([ref])
* **Transition:** avoid applying transition hooks on comment vnode ([[ref]]([ref])) ([51912f8]([ref])), closes [[ref]]([ref])
* **types:** avoid using intersection type in `Readonly<...>` to fix JSDoc emit ([[ref]]([ref])) ([7518bc1]([ref]))
* **useTemplateRef:** fix readonly warning when useTemplateRef has same variable name as template ref ([bc63df0]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



# [3.5.0]([ref]) (2024-09-03)

## Aggregated Features List for 3.5 (alpha to stable)

### Reactivity

- **reactivity**: Refactor reactivity system to use version counting and doubly-linked list tracking ([[ref]]([ref])) ([05eb4e0]([ref]))
- **reactivity**: Optimize array tracking ([[ref]]([ref])) ([70196a4]([ref]))
- **compiler-sfc:** enable reactive props destructure by default ([d2dac0e]([ref]))
- **reactivity:** `onEffectCleanup` API ([2cc5615]([ref])), closes [[ref]]([ref])
- **reactivity:** add `failSilently` argument for `onScopeDispose` ([9a936aa]([ref]))
- **reactivity/watch:** base `watch`, `getCurrentWatcher`, and `onWatcherCleanup` ([[ref]]([ref])) ([205e5b5]([ref]))
- **reactivity/watch:** add pause/resume for ReactiveEffect, EffectScope, and WatchHandle ([[ref]]([ref])) ([267093c]([ref]))
- **watch:** support passing number to `deep` option to control the watch depth ([[ref]]([ref])) ([22f7d96]([ref]))
- **types:** export `MultiWatchSources` type ([[ref]]([ref])) ([998dca5]([ref]))
- **types:** allow computed getter and setter types to be unrelated ([[ref]]([ref])) ([a01675e]([ref])), closes [[ref]]([ref])

### SSR

- **runtime-core:** `useId()` and `app.config.idPrefix` ([[ref]]([ref])) ([73ef156]([ref]))
- **hydration:** lazy hydration strategies for async components ([[ref]]([ref])) ([d14a11c]([ref]))
- **hydration:** support suppressing hydration mismatch via data-allow-mismatch ([94fb2b8]([ref]))

### Custom Element

- **custom-element:** `useHost()` helper ([775103a]([ref]))
- **custom-element:** `useShadowRoot()` helper ([5a1a89b]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **custom-element:** expose `this.$host` in Options API ([1ef8f46]([ref]))
- **custom-element:** inject child components styles to custom element shadow root ([[ref]]([ref])) ([56c76a8]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
- **custom-element:** support configurable app instance in defineCustomElement ([6758c3c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **custom-element:** support css `:host` selector by applying css vars on host element ([[ref]]([ref])) ([03a9ea2]([ref])), closes [[ref]]([ref])
- **custom-element:** support emit with options ([e181bff]([ref])), closes [[ref]]([ref])
- **custom-element:** support expose on customElement ([[ref]]([ref])) ([af838c1]([ref])), closes [[ref]]([ref])
- **custom-element:** support `nonce` option for injected style tags ([bb4a02a]([ref])), closes [[ref]]([ref])
- **custom-element:** support passing custom-element-specific options via 2nd argument of defineCustomElement ([60a88a2]([ref]))
- **custom-element:** support `shadowRoot: false` in `defineCustomElement()` ([37d2ce5]([ref])), closes [[ref]]([ref]) [[ref]]([ref])

### Teleport

- **teleport:** support deferred Teleport ([[ref]]([ref])) ([59a3e88]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **teleport/transition:** support directly nesting Teleport inside Transition ([[ref]]([ref])) ([0e6e3c7]([ref])), closes [[ref]]([ref])

### Misc

- **runtime-core:** `useTemplateRef()` ([3ba70e4]([ref]))
- **runtime-core:** add `app.onUnmount()` for registering cleanup functions ([[ref]]([ref])) ([582a3a3]([ref])), closes [[ref]]([ref])
- **runtime-core:** add `app.config.throwUnhandledErrorInProduction` ([f476b7f]([ref])), closes [[ref]]([ref])
- **runtime-dom:** Trusted Types compatibility ([[ref]]([ref])) ([6d4eb94]([ref]))
- **compiler-core:** support `Symbol` global in template expressions ([[ref]]([ref])) ([a501a85]([ref]))
- **types:** export more emit related types ([[ref]]([ref])) ([189573d]([ref]))
* **types:** add loading prop to iframe ([[ref]]([ref])) ([d86fe0e]([ref]))

### Internals

- **reactivity:** store value cache on CustomRefs impls ([[ref]]([ref])) ([e044b6e]([ref]))
- **types:** provide internal options for directly using user types in language tools ([[ref]]([ref])) ([75c8cf6]([ref]))
- **types:** provide internal options for using refs type in language tools ([[ref]]([ref])) ([5ffd1a8]([ref]))



## Bug Fixes

* **compiler-sfc:** fix import usage check for kebab-case same name shorthand binding ([0f7c0e5]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **cssVars:** correctly escape double quotes in SSR ([[ref]]([ref])) ([7b5b6e0]([ref])), closes [[ref]]([ref])
* **deps:** update dependency postcss to ^8.4.44 ([[ref]]([ref])) ([cb843e0]([ref]))
* **hydration:** escape css var name to avoid mismatch ([[ref]]([ref])) ([ca12e77]([ref])), closes [[ref]]([ref])
* **hydration:** handle text nodes with 0 during hydration ([[ref]]([ref])) ([c756da2]([ref])), closes [[ref]]([ref])
* **reactivity:** correctly handle method calls on user-extended arrays ([[ref]]([ref])) ([9817c80]([ref])), closes [[ref]]([ref])
* **runtime-dom:** avoid unnecessary prop patch for checkbox ([[ref]]([ref])) ([c3ce9fe]([ref])), closes [[ref]]([ref])
* **runtime-dom:** prevent unnecessary DOM update from v-model ([[ref]]([ref])) ([b1be9bd]([ref])), closes [[ref]]([ref])
* **server-renderer:** Fix call to serverPrefetch in server renderer with an async setup ([[ref]]([ref])) ([6039e25]([ref]))
* **server-renderer:** render `className` during SSR ([[ref]]([ref])) ([52cdb0f]([ref]))
* **types/defineModel:** allow getter and setter types to be unrelated ([[ref]]([ref])) ([fe07f70]([ref])), closes [[ref]]([ref])



# [3.5.0-rc.1]([ref]) (2024-08-29)


### Bug Fixes

* **compiler-sfc:** skip circular tsconfig project reference ([[ref]]([ref])) ([9c4c2e5]([ref])), closes [[ref]]([ref])
* **custom-element:** handle keys set on custom elements ([[ref]]([ref])) ([f1d1831]([ref])), closes [[ref]]([ref])
* **deps:** update dependency monaco-editor to ^0.51.0 ([[ref]]([ref])) ([434f8a9]([ref]))
* **keep-alive:**  reset keep alive flag when the component is removed from include ([[ref]]([ref])) ([29c321b]([ref])), closes [[ref]]([ref])
* **reactivity:** avoid infinite recursion when mutating ref wrapped in reactive ([313e4bf]([ref])), closes [[ref]]([ref])
* **reactivity:** ensure watcher with once: true are properly removed from effect scope  ([[ref]]([ref])) ([fbc0c42]([ref]))
* **runtime-dom:** setting innerHTML when patching props should go through trusted types ([d875de5]([ref]))
* **types:** GlobalDirective / GlobalComponents should not be records ([42e8df6]([ref]))



# [3.5.0-beta.3]([ref]) (2024-08-20)


### Bug Fixes

* **reactivity:** extended methods respect reactive ([[ref]]([ref])) ([9de1d10]([ref])), closes [[ref]]([ref])
* **runtime-core:** correct type inference for PascalCase emits ([[ref]]([ref])) ([d7d0371]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure suspense content inherit scopeId ([[ref]]([ref])) ([ac2a410]([ref])), closes [[ref]]([ref])
* **runtime-core:** pre jobs without an id should run first ([[ref]]([ref])) ([b332f80]([ref]))
* **ssr:** apply ssr props to the the fallback vnode-based branch in ssr ([[ref]]([ref])) ([98b83e8]([ref])), closes [[ref]]([ref])
* **types/custom-element:** `defineCustomElement` with required props ([[ref]]([ref])) ([5e0f6d5]([ref]))
* **types:** strip non-prop default values from return type of withDefaults ([[ref]]([ref])) ([44973bb]([ref])), closes [[ref]]([ref])
* **watch:** handle errors in computed used as watch source ([[ref]]([ref])) ([8bcaad4]([ref])), closes [[ref]]([ref])


### Features

* **reactivity:** base `watch`, `getCurrentWatcher`, and `onWatcherCleanup` ([[ref]]([ref])) ([205e5b5]([ref]))


### Performance Improvements

* **runtime-core:** use `apply` to avoid spreading. ([[ref]]([ref])) ([bb6babc]([ref]))



# [3.5.0-beta.2]([ref]) (2024-08-15)


### Bug Fixes

* **build:** revert entities to 4.5 to avoid runtime resolution errors ([e9e0815]([ref])), closes [[ref]]([ref])
* **compiler-core:** use ast-based check for function expressions when possible ([5861229]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix prefixIdentifier default value ([3d6f015]([ref]))
* **compiler-sfc:** handle keyof operator with index object ([[ref]]([ref])) ([fe00815]([ref]))
* **custom-element:** keep instance.isCE for backwards compat ([e19fc27]([ref]))
* **deps:** update dependency postcss to ^8.4.41 ([[ref]]([ref])) ([4c4e12a]([ref]))
* **keep-alive:** ensure include/exclude regexp work with global flag ([[ref]]([ref])) ([3653bc0]([ref]))
* **reactivity:** ensure extended method arguments are not lost ([[ref]]([ref])) ([4085def]([ref])), closes [[ref]]([ref])
* **reactivity:** sync watch should be executed correctly ([[ref]]([ref])) ([3bda3e8]([ref])), closes [[ref]]([ref])
* **types/computed:** ensure type safety for `WritableComputedRef` ([[ref]]([ref])) ([5cf5a16]([ref]))
* **types:** add fallback stub for DOM types when DOM lib is absent ([[ref]]([ref])) ([fee6697]([ref]))


### Features

* **deprecated:** remove deprecated parseExpressions option ([[ref]]([ref])) ([4e7d5db]([ref]))



# [3.5.0-beta.1]([ref]) (2024-08-08)


### Bug Fixes

* **custom-element:** delay mounting of custom elements with async parent ([37ccb9b]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **custom-element:** delete prop on attribute removal ([506c4c5]([ref])), closes [[ref]]([ref])
* **custom-element:** ignore scoped id ([7f2c505]([ref]))
* **custom-element:** reflect prop default value on custom element ([63689ed]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **custom-element:** support early-set domProps for async custom elements ([a07e7bf]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **types/custome-element:** `defineCustomElement` props inference with array emits ([[ref]]([ref])) ([e94b01b]([ref])), closes [[ref]]([ref])
* **types:** allow using InjectionKey as valid property key ([321d807]([ref])), closes [[ref]]([ref])


### Features

* **custom-element:** expose this.$host in Options API ([1ef8f46]([ref]))
* **custom-element:** inject child components styles to custom element shadow root ([[ref]]([ref])) ([56c76a8]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **custom-element:** support configurable app instance in defineCustomElement ([6758c3c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **custom-element:** support css `:host` selector by applying css vars on host element ([[ref]]([ref])) ([03a9ea2]([ref])), closes [[ref]]([ref])
* **custom-element:** support emit with options ([e181bff]([ref])), closes [[ref]]([ref])
* **custom-element:** support for expose on customElement ([[ref]]([ref])) ([af838c1]([ref])), closes [[ref]]([ref])
* **custom-element:** support nonce option for injected style tags ([bb4a02a]([ref])), closes [[ref]]([ref])
* **custom-element:** support passing custom-element-specific options via 2nd argument of defineCustomElement ([60a88a2]([ref]))
* **custom-element:** support shadowRoot: false in defineCustomElement() ([37d2ce5]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **custom-element:** useHost() helper ([775103a]([ref]))
* **custom-element:** useShadowRoot() helper ([5a1a89b]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hydration:** allow fine tuning of lazy hydration strategy triggers ([[ref]]([ref])) ([261c8b1]([ref]))
* **reactivity/watch:** add pause/resume for ReactiveEffect, EffectScope, and WatchHandle ([[ref]]([ref])) ([267093c]([ref]))
* **reactivity:** store value cache on CustomRefs impls ([[ref]]([ref])) ([e044b6e]([ref]))
* **runtime-dom:** Trusted Types compatibility ([[ref]]([ref])) ([6d4eb94]([ref]))
* support specifying allowed keys via generic argument in useTemplateRef() ([1fbfa69]([ref]))
* **types:** allow computed getter and setter types to be unrelated ([[ref]]([ref])) ([a01675e]([ref])), closes [[ref]]([ref])
* **types:** export `MultiWatchSources` type ([[ref]]([ref])) ([998dca5]([ref]))
* **types:** provide internal options for using refs type in language tools ([[ref]]([ref])) ([5ffd1a8]([ref]))
* **watch:** support passing number to `deep` option to control the watch depth ([[ref]]([ref])) ([22f7d96]([ref]))



# [3.5.0-alpha.5]([ref]) (2024-07-31)


### Features

* **hydration:** support suppressing hydration mismatch via data-allow-mismatch ([94fb2b8]([ref]))
* lazy hydration strategies for async components ([[ref]]([ref])) ([d14a11c]([ref]))



# [3.5.0-alpha.4]([ref]) (2024-07-24)

### Bug Fixes

* **suspense/hydration:** fix hydration timing of async component inside suspense ([1b8e197]([ref])), closes [[ref]]([ref])
* **useId:** properly mark async boundary for already resolved async component ([cd28172]([ref]))



# [3.5.0-alpha.3]([ref]) (2024-07-19)


### Bug Fixes

* **build:** enable SSR branches in esm-browser builds ([b14cd9a]([ref]))
* **compiler-core:** change node hoisting to caching per instance ([[ref]]([ref])) ([cd0ea0d]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** should properly walk destructured props when reactive destructure is not enabled ([0fd6193]([ref])), closes [[ref]]([ref])
* **types:** respect props with default on instance type when using __typeProps ([96e4738]([ref]))


### Features

* **runtime-core:** useTemplateRef() ([3ba70e4]([ref]))
* **runtime-core:** useId() and app.config.idPrefix ([[ref]]([ref])) ([73ef156]([ref]))
* **runtime-core:** add app.config.throwUnhandledErrorInProduction ([f476b7f]([ref])), closes [[ref]]([ref])
* **teleport:** support deferred Teleport ([[ref]]([ref])) ([59a3e88]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-core:** support `Symbol` global in template expressions ([[ref]]([ref])) ([a501a85]([ref]))
* **types:** export more emit related types ([[ref]]([ref])) ([189573d]([ref]))



# [3.5.0-alpha.2]([ref]) (2024-05-04)


### Bug Fixes

* **types:** fix app.component() typing with inline defineComponent ([908f70a]([ref])), closes [[ref]]([ref])
* **types:** fix compat with generated types that rely on CreateComponentPublicInstance ([c146186]([ref])), closes [[ref]]([ref])
* **types:** props in defineOptions type should be optional ([124c4ca]([ref])), closes [[ref]]([ref])


### Features

* **runtime-core:** add app.onUnmount() for registering cleanup functions ([[ref]]([ref])) ([582a3a3]([ref])), closes [[ref]]([ref])



# [3.5.0-alpha.1]([ref]) (2024-04-29)


### Bug Fixes

* **reactivity:** fix call sequence of ontrigger in effect ([[ref]]([ref])) ([28841fe]([ref]))


### Features

* **compiler-sfc:** enable reactive props destructure by default ([d2dac0e]([ref]))
* **reactivity:** `onEffectCleanup` API ([2cc5615]([ref])), closes [[ref]]([ref])
* **reactivity:** add failSilently argument for onScopeDispose ([9a936aa]([ref]))
* **transition:** support directly nesting Teleport inside Transition ([[ref]]([ref])) ([0e6e3c7]([ref])), closes [[ref]]([ref])
* **types:** provide internal options for directly using user types in language tools ([[ref]]([ref])) ([75c8cf6]([ref]))


### Performance Improvements

* **reactivity:** optimize array tracking ([[ref]]([ref])) ([70196a4]([ref])), closes [[ref]]([ref])



## Previous Changelogs

### 3.4.x (2023-10-28 - 2024-08-15)

See [3.4 changelog](./changelogs/CHANGELOG-3.4.md)

### 3.3.x (2023-02-05 - 2023-12-29)

See [3.3 changelog](./changelogs/CHANGELOG-3.3.md)

### 3.2.x (2021-07-16 - 2023-02-02)

See [3.2 changelog](./changelogs/CHANGELOG-3.2.md)

### 3.1.x (2021-05-08 - 2021-07-16)

See [3.1 changelog](./changelogs/CHANGELOG-3.1.md)

### 3.0.x (2019-12-20 - 2021-04-01)

See [3.0 changelog](./changelogs/CHANGELOG-3.0.md)
