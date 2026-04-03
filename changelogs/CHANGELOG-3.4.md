## [3.4.38]([ref]) (2024-08-15)


### Bug Fixes

* **build:** revert entities to 4.5 to avoid runtime resolution errors ([f349af7]([ref])), closes [[ref]]([ref])
* **compiler-core:** use ast-based check for function expressions when possible ([236cac3]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle keyof operator with index object ([[ref]]([ref])) ([74d26db]([ref]))
* **types:** add fallback stub for DOM types when DOM lib is absent ([[ref]]([ref])) ([4db0085]([ref]))



## [3.4.37]([ref]) (2024-08-08)


### Bug Fixes

* **compiler-core:** use `isProp.arg.loc` instead of `isProp.loc` ([[ref]]([ref])) ([236fb7a]([ref]))
* **custom-element:** fix custom-element double render on immediate prop change ([978ff3c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **defineModel:** detect changes respect custom getter and setter ([[ref]]([ref])) ([e042888]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **keep-alive:** avoid cache suspense comment root ([[ref]]([ref])) ([a917c05]([ref]))
* **keep-alive:** fix render error in cached is undefined ([[ref]]([ref])) ([81351dc]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* Revert "fix(types/ref): allow getter and setter types to be unrelated ([[ref]]([ref]))" ([b1abac0]([ref]))
* Revert "fix(types/ref): correct type inference for nested refs ([[ref]]([ref]))" ([3a56315]([ref]))
* **runtime-core:** fix warning for missing event handler ([[ref]]([ref])) ([e359ff0]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** prioritize using the provides from currentApp in nested createApp ([[ref]]([ref])) ([7e75de0]([ref])), closes [[ref]]([ref])
   * Note: this change will break `inject` calls inside Pinia stores that expects to be able to inject provided values from the component using the store. This is expected because the usage is relying on previously incorrect behavior.
* **runtime-dom:** apply css vars before mount ([[ref]]([ref])) ([fdc2a31]([ref])), closes [[ref]]([ref])
* **ssr:** ensure content is valid when rendering normal slot ([[ref]]([ref])) ([6c90324]([ref])), closes [[ref]]([ref])
* **types/ref:** correct type inference for nested refs ([[ref]]([ref])) ([536f623]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **types:** allow `DirectiveArguments` third parameter to accept undefined ([[ref]]([ref])) ([1058ce8]([ref]))



## [3.4.36]([ref]) (2024-08-06)

### Bug Fixes

* **compiler-core:** fix expression transform for try...catch block params ([077a1ae]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-core:** properly handle for loop variable declarations in expression transforms ([67bb820]([ref])), ref [[ref]]([ref])
* **compiler-ssr:** don't render v-if comments in TransitionGroup + static tag ([[ref]]([ref])) ([275354c]([ref])), closes [[ref]]([ref])
* **hydration:** force hydrate custom element dynamic props ([7d473b7]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** respect textContent/innerHTML from getSSRProps in optimized SSR output ([79602f9]([ref])), closes [[ref]]([ref])
* **types/withDefaults:** ensure default values of type `any` do not include `undefined` ([[ref]]([ref])) ([4592b63]([ref]))



## [3.4.35]([ref]) (2024-07-31)


### Bug Fixes

* **teleport/ssr:** fix Teleport hydration regression due to targetStart anchor addition ([7b18cdb]([ref]))
* **teleport/ssr:** ensure targetAnchor and targetStart not null during hydration ([[ref]]([ref])) ([12667da]([ref])), closes [[ref]]([ref])
* **types/ref:** allow getter and setter types to be unrelated ([[ref]]([ref])) ([e0b2975]([ref]))


### Performance Improvements

* **runtime-core:** improve efficiency of normalizePropsOptions ([[ref]]([ref])) ([5680142]([ref])), closes [[ref]]([ref])



## [3.4.34]([ref]) (2024-07-24)

* **defineModel:** correct update with multiple changes in same tick ([[ref]]([ref])) ([a18f1ec]([ref])), closes [[ref]]([ref])



## [3.4.33]([ref]) (2024-07-19)


### Bug Fixes

* **runtime-dom:** handle undefined values in v-html ([[ref]]([ref])) ([5df67e3]([ref]))



## [3.4.32]([ref]) (2024-07-17)


### Bug Fixes

* **build:** use consistent minify options from previous terser config ([789675f]([ref]))
* **compiler-sfc:** correctly resolve type annotation for declared function ([[ref]]([ref])) ([b287aee]([ref])), closes [[ref]]([ref])
* **defineModel:** force local update when setter results in same emitted value ([de174e1]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hmr:** hmr reload should work with async component ([[ref]]([ref])) ([c8b9794]([ref]))
* **hydration:** fix tracking of reactive style objects in production ([c10e40a]([ref])), closes [[ref]]([ref])
* **hydration:** handle consectuvie text nodes during hydration ([f44c3b3]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** ensure `unref` correctly resolves type for `ShallowRef` ([[ref]]([ref])) ([a509e30]([ref])), closes [[ref]]([ref])
* **reactivity:** shallowReactive map "unwraps" the nested refs ([[ref]]([ref])) ([50ddafe]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** avoid recursive warning ([3ee7b4c]([ref])), closes [[ref]]([ref])
* **runtime-core:** bail manually rendered compiler slot fragments in all cases ([3d34f40]([ref])), closes [[ref]]([ref])
* **runtime-core:** do not emit when defineModel ref is set with same value ([[ref]]([ref])) ([f1bb0ae]([ref])), closes [[ref]]([ref])
* **runtime-core:** errors during component patch should be caught by error handlers ([ee0248a]([ref]))
* **runtime-core:** force diff slot fallback content and provided content ([d76dd9c]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** more edge case fix for manually rendered compiled slot ([685e3f3]([ref])), closes [[ref]]([ref])
* **runtime-core:** use separate prop caches for components and mixins ([[ref]]([ref])) ([b0aa234]([ref])), closes [[ref]]([ref])
* **runtime-dom:** properly handle innerHTML unmount into new children ([[ref]]([ref])) ([3e9e32e]([ref])), closes [[ref]]([ref])
* **teleport:** skip teleported nodes when locating patch anchor ([8655ced]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **v-model:** component v-model modifiers trim and number when cases don't match ([[ref]]([ref])) ([7fb6eb8]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **v-once:** properly unmount v-once cached trees ([d343a0d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])


### Performance Improvements

* **server-renderer:** avoid unnecessary checks in `createBuffer` ([[ref]]([ref])) ([fc205bf]([ref]))
* **server-renderer:** optimize `unrollBuffer` by avoiding promises ([[ref]]([ref])) ([05779a7]([ref]))



## [3.4.31]([ref]) (2024-06-28)


### Bug Fixes

* **compiler-core:** handle inline comments with undefined bindings ([[ref]]([ref])) ([746352a]([ref])), closes [[ref]]([ref])
* **shared:** unwrap refs in toDisplayString ([[ref]]([ref])) ([0126cff]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])


### Reverts

* Revert "fix(reactivity): avoid infinite loop when render access a side effect computed ([[ref]]([ref]))" ([e0df985]([ref]))
* Revert "fix(reactivity): fix side effect computed dirty level ([ref])" ([6c303ea]([ref])), closes [[ref]]([ref])



## [3.4.30]([ref]) (2024-06-22)

**Note: this release contains a fix ([ref]) that requires `vue-tsc` to also be updated in sync to ^2.0.22. See [ref]**

### Bug Fixes

* **compiler-core:** should not remove slot node with `v-else` ([[ref]]([ref])) ([e102670]([ref]))
* **hydration:** fix css vars hydration mismatch false positive on attr-fallthrough ([[ref]]([ref])) ([7ad67ce]([ref])), closes [[ref]]([ref])
* **hydration:** skip prop mismatch check for directives that mutate DOM in created ([3169c91]([ref])), closes [[ref]]([ref])
* **reactivity:** fix side effect computed dirty level ([[ref]]([ref])) ([3bd79e3]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** ensure unmount dynamic components in optimized mode ([[ref]]([ref])) ([220fe24]([ref])), closes [[ref]]([ref])
* **runtime-core:** update devtool __vnode on patch, avoid memory leak during dev ([a959781]([ref])), closes [[ref]]([ref])
* **runtime-dom:** ensure only symbols are explicitly stringified during attribute patching ([[ref]]([ref])) ([a2e35d6]([ref])), closes [[ref]]([ref])
* **runtime-dom:** prevent setting state as attribute for custom elements ([[ref]]([ref])) ([8ae4c29]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **reactivity:** cache tracking value ([[ref]]([ref])) ([7936dae]([ref]))



## [3.4.29]([ref]) (2024-06-14)


### Bug Fixes

* **build:** fix accidental inclusion of runtime-core in server-renderer cjs build ([11cc12b]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix missing scope for extends error message ([4ec387b]([ref]))
* **compiler-sfc:** fix parsing of mts, d.mts, and mtsx files ([a476692]([ref]))
* **compiler-sfc:** support a contributor comment on more type sources ([a23e99b]([ref]))
* **custom-element:** support same direct setup function signature in defineCustomElement ([7c8b126]([ref])), closes [[ref]]([ref])
* **reactivity:** avoid infinite loop when render access a side effect computed ([[ref]]([ref])) ([8296e19]([ref])), closes [[ref]]([ref])



## [3.4.28]([ref]) (2024-06-14)


### Bug Fixes

* **compat:** correctly transform non-identifier expressions in legacy filter syntax ([[ref]]([ref])) ([07b3c4b]([ref])), closes [[ref]]([ref])
* **compat:** ensure proper handling of render function from SFC using Vue.extend ([[ref]]([ref])) ([c73847f]([ref])), closes [[ref]]([ref])
* **compat:** only warn ATTR_FALSE_VALUE when enabled ([04729ba]([ref])), closes [[ref]]([ref])
* **compile-sfc:** register props destructure rest id as setup bindings ([[ref]]([ref])) ([b2b5f57]([ref])), closes [[ref]]([ref])
* **compile-sfc:** Support project reference with folder,  ([[ref]]([ref])) ([bdeac37]([ref])), closes [[ref]]([ref])
* **compiler-core:** allow unicode to appear in simple identifiers ([[ref]]([ref])) ([3ea9644]([ref])), closes [[ref]]([ref])
* **compiler-core:** change v-for key type to match Object.keys ([[ref]]([ref])) ([9fead52]([ref])), closes [[ref]]([ref])
* **compiler-core:** emit TS-compatible function declaration when requested ([[ref]]([ref])) ([5d25850]([ref]))
* **compiler-core:** fix :key shorthand on v-for ([[ref]]([ref])) ([29425df]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-core:** make `ForIteratorExpression`'s `returns` property optional ([[ref]]([ref])) ([5b8c1af]([ref]))
* **compiler-core:** should set `<math>` tag as block to retain MathML namespace after patching ([[ref]]([ref])) ([87c5443]([ref]))
* **compiler-core:** v-for expression missing source with spaces should emit error ([[ref]]([ref])) ([b9ca202]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** improve type resolving for the keyof operator ([[ref]]([ref])) ([293cf4e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** support as keyword with template literal types ([[ref]]([ref])) ([2594b1d]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support type resolve for keyof for intersection & union types ([[ref]]([ref])) ([495263a]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** throw error when import macro as alias ([[ref]]([ref])) ([34a97ed]([ref]))
* correct the type of `<details>`'s `onToggle` event handler ([[ref]]([ref])) ([fd18ce7]([ref])), closes [[ref]]([ref])
* **custom-element:** disconnect MutationObserver in nextTick in case that custom elements are moved ([[ref]]([ref])) ([bbb5be2]([ref])), closes [[ref]]([ref])
* **custom-elements:** compatibility of createElement in older versions of Chrome ([[ref]]([ref])) ([a88295d]([ref])), closes [[ref]]([ref])
* **hmr:** avoid infinite recursion when reloading hmr components ([[ref]]([ref])) ([36bd9b0]([ref])), closes [[ref]]([ref])
* **hydration:** log hydration error even when using async components ([[ref]]([ref])) ([5afc76c]([ref])), closes [[ref]]([ref])
* **KeepAlive:** properly cache nested Suspense subtree ([[ref]]([ref])) ([07764fe]([ref]))
* **npm:** explicitly add `@vue/reactivity` as dependency of `@vue/runtime-dom` ([[ref]]([ref])) ([ec424f6]([ref]))
* **reactivity:** pass oldValue in debug info when triggering refs ([[ref]]([ref])) ([3b0a56a]([ref])), closes [[ref]]([ref])
* **runtime-core:** avoid traversing static children for vnodes w/ PatchFlags.BAIL ([[ref]]([ref])) ([b557d3f]([ref])), closes [[ref]]([ref])
* **runtime-core:** do not fire mount/activated hooks if unmounted before mounted ([[ref]]([ref])) ([aa156ed]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** ensure suspense creates dep component's render effect with correct optimized flag ([[ref]]([ref])) ([c521f95]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix missed updates when passing text vnode to `<component :is>` ([[ref]]([ref])) ([b310ec3]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix stale v-memo after v-if toggle ([[ref]]([ref])) ([edf2638]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix Transition for components with root-level v-if  ([[ref]]([ref])) ([ef2e737]([ref])), closes [[ref]]([ref])
* **runtime-dom:** also set attribute for form element state ([537a571]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-dom:** support Symbol for input value bindings  ([[ref]]([ref])) ([188f3ae]([ref])), closes [[ref]]([ref])
* **shared:** ensure invokeArrayFns handles undefined arguments ([[ref]]([ref])) ([9b40d0f]([ref])), closes [[ref]]([ref])
* **ssr:** directive binding.instance should respect exposed during ssr ([df686ab]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** fix hydration for node with empty text node ([[ref]]([ref])) ([d1011c0]([ref]))
* **ssr:** fix the bug that multi slot scope id does not work on component ([[ref]]([ref])) ([4c74302]([ref])), closes [[ref]]([ref])
* **teleport:** do not throw target warning when teleport is disabled ([[ref]]([ref])) ([15ee43f]([ref]))
* **transition:** ensure Transition enterHooks are updated after clone ([[ref]]([ref])) ([671cf29]([ref])), closes [[ref]]([ref])
* **types/apiWatch:** correct type inference for reactive array ([[ref]]([ref])) ([aae2d78]([ref])), closes [[ref]]([ref])
* **types:** improve `app.provide` type checking ([[ref]]([ref])) ([612bbf0]([ref])), closes [[ref]]([ref])
* **types:** support generic argument in setup context expose method ([[ref]]([ref])) ([635a59b]([ref]))
* **v-model:** fix the lazy modifier is not reset by other modifications ([[ref]]([ref])) ([a52a02f]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **watch:** support traversing symbol properties in deep watcher ([[ref]]([ref])) ([a3e8aaf]([ref])), closes [[ref]]([ref])



## [3.4.27]([ref]) (2024-05-06)


### Bug Fixes

* **compat:** include legacy scoped slots ([[ref]]([ref])) ([8366126]([ref])), closes [[ref]]([ref])
* **compiler-core:** add support for arrow async function with unbracketed ([[ref]]([ref])) ([ca7d421]([ref])), closes [[ref]]([ref])
* **compiler-dom:** restrict createStaticVNode usage with option elements ([[ref]]([ref])) ([0e3d617]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** handle keyof operator ([[ref]]([ref])) ([10d34a5]([ref])), closes [[ref]]([ref])
* **hydration:** handle edge case of style mismatch without style attribute ([f2c1412]([ref])), closes [[ref]]([ref])



## [3.4.26]([ref]) (2024-04-29)


### Bug Fixes

* **compiler-core:** fix bail constant for globals ([fefce06]([ref]))
* **compiler-core:** remove unnecessary constant bail check ([09b4df8]([ref])), closes [[ref]]([ref])
* **runtime-core:** attrs should be readonly in functional components ([[ref]]([ref])) ([e8fd644]([ref]))
* **runtime-core:** ensure slot compiler marker writable ([[ref]]([ref])) ([9c2de62]([ref])), closes [[ref]]([ref])
* **runtime-core:** properly handle inherit transition during clone VNode ([[ref]]([ref])) ([638a79f]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **Transition:** re-fix [[ref]]([ref]) ([[ref]]([ref])) ([accf839]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.4.25]([ref]) (2024-04-24)


### Bug Fixes

* **defineModel:** align prod mode runtime type generation with defineProps ([4253a57]([ref])), closes [[ref]]([ref])
* **runtime-core:** properly get keepAlive child ([[ref]]([ref])) ([3724693]([ref])), closes [[ref]]([ref])
* **runtime-core:** use normal object as internal prototype for attrs and slots ([064e82f]([ref])), closes [/[ref]](https://github.com//[ref])



## [3.4.24]([ref]) (2024-04-22)


### Bug Fixes

* **compiler-core:** handle template ref bound via v-bind object on v-for ([[ref]]([ref])) ([da7adef]([ref])), closes [[ref]]([ref])
* **compiler-core:** properly parse await expressions in edge cases ([b92c25f]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle readonly operator and ReadonlyArray/Map/Set types ([5cef52a]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** fix hydration mismatch for conditional slot in transition ([f12c81e]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** fix v-html SSR for nullish values ([1ff4076]([ref])), closes [[ref]]([ref])
* **deps:** update compiler ([[ref]]([ref])) ([15df5c1]([ref]))
* **runtime-core:** fix edge case of KeepAlive inside Transition with slot children ([[ref]]([ref])) ([e51ca61]([ref])), closes [[ref]]([ref])
* **runtime-core:** further fix slots _ctx check ([cde7f05]([ref])), closes [[ref]]([ref])
* **runtime-core:** props should be readonly via direct template access ([b93f264]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **transition:** transition is breaking/flickering when enter is canceled ([[ref]]([ref])) ([65109a7]([ref]))



## [3.4.23]([ref]) (2024-04-16)


### Bug Fixes

* **runtime-core:** fix regression for $attrs tracking in slots ([6930e60]([ref])), closes [[ref]]([ref])
* **runtime-core:** use same internal object mechanism for slots ([6df53d8]([ref])), closes [[ref]]([ref])



## [3.4.22]([ref]) (2024-04-15)


### Bug Fixes

* **compat:** fix $options mutation + adjust private API initialization ([d58d133]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compile-sfc:** analyze v-bind shorthand usage in template ([[ref]]([ref])) ([e5919d4]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix loc.source for end tags with whitespace before > ([16174da]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-core:** fix v-bind shorthand for component :is ([04af950]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** :is() and :where() in compound selectors ([[ref]]([ref])) ([660cadc]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** also search for `.tsx` when type import's extension is omitted  ([[ref]]([ref])) ([34106bc]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix defineModel coercion for boolean + string union types ([[ref]]([ref])) ([0cef65c]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** fix universal selector scope ([[ref]]([ref])) ([54a6afa]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** use options module name if options provide runtimeModuleName options ([[ref]]([ref])) ([e76d743]([ref])), closes [[ref]]([ref])
* **custom-element:** avoid setting attr to null if it is removed ([[ref]]([ref])) ([b49306a]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **hydration:** properly handle optimized mode during hydrate node ([[ref]]([ref])) ([2ec06fd]([ref])), closes [[ref]]([ref])
* **reactivity:** computed should not be detected as true by isProxy ([[ref]]([ref])) ([9da34d7]([ref]))
* **reactivity:** fix hasOwnProperty key coercion edge cases ([969c5fb]([ref]))
* **reactivity:** fix tracking when hasOwnProperty is called with non-string value ([c3c5dc9]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** fix errorHandler causes an infinite loop during execution ([[ref]]([ref])) ([ab59bed]([ref]))
* **runtime-core:** handle invalid values in callWithAsyncErrorHandling ([53d15d3]([ref]))
* **runtime-core:** show hydration mismatch details for non-rectified mismatches too when __PROD_HYDRATION_MISMATCH_DETAILS__ is set ([[ref]]([ref])) ([0dea7f9]([ref]))
* **runtime-dom:** `v-model` string/number coercion for multiselect options ([[ref]]([ref])) ([db374e5]([ref]))
* **runtime-dom:** fix css v-bind for suspensed components ([[ref]]([ref])) ([67722ba]([ref])), closes [[ref]]([ref])
* **runtime-dom:** force update v-model number with leading 0 ([[ref]]([ref])) ([15ffe8f]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-dom:** sanitize wrongly passed string value as event handler ([[ref]]([ref])) ([7ccd453]([ref])), closes [[ref]]([ref])
* **ssr:** don't render v-if comments in TransitionGroup ([[ref]]([ref])) ([5a96267]([ref])), closes [[ref]]([ref])
* **Transition:** ensure the KeepAlive children unmount w/ out-in mode ([[ref]]([ref])) ([fc99e4d]([ref])), closes [[ref]]([ref])
* **TransitionGroup:** avoid set transition hooks for comment nodes and text nodes ([[ref]]([ref])) ([140a768]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **types:** avoid merging object union types when using withDefaults ([[ref]]([ref])) ([37ba93c]([ref])), closes [[ref]]([ref])


### Performance Improvements

* add `__NO_SIDE_EFFECTS__` comments ([[ref]]([ref])) ([d46df6b]([ref]))
* optimize component props/slots internal object checks ([6af733d]([ref]))
* **ssr:** avoid calling markRaw on component instance proxy ([4bc9f39]([ref]))
* **ssr:** optimize setup context creation for ssr in v8 ([ca84316]([ref]))



## [3.4.21]([ref]) (2024-02-28)


### Bug Fixes

* **runtime-dom:** avoid unset option's value ([[ref]]([ref])) ([b3f8b5a]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **suspense:** ensure nested suspense patching if in fallback state ([[ref]]([ref])) ([7c97778]([ref])), closes [[ref]]([ref])
* **warning:** stringify args in warn handler ([[ref]]([ref])) ([bc37258]([ref])), closes [[ref]]([ref])



## [3.4.20]([ref]) (2024-02-26)


### Bug Fixes

* **parser:** should not treat uppercase components as special tags ([e0e0253]([ref])), closes [[ref]]([ref])
* **runtime-dom:** avoid always resetting nullish option value ([ff130c4]([ref])), closes [[ref]]([ref])
* **runtime-dom:** fix nested v-show priority regression ([364f890]([ref])), closes [[ref]]([ref])
* **runtime-dom:** v-bind style should clear previous css string value ([[ref]]([ref])) ([e2d3235]([ref])), closes [[ref]]([ref])
* **suspense:** handle suspense switching with nested suspense  ([[ref]]([ref])) ([0f3da05]([ref])), closes [[ref]]([ref])
* **types:** better typing for direct setup signature of defineComponent ([[ref]]([ref])) ([eadce5b]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.4.19]([ref]) (2024-02-13)


### Bug Fixes

* **deps:** pin lru-cache to avoid hashing error ([b8be990]([ref])), closes [[ref]]([ref])
* **hydration:** fix css vars hydration mismatch false positive on non-root nodes ([995d2fd]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-dom:** should not trigger transition when v-show value is falsy ([[ref]]([ref])) ([e509639]([ref]))


### Features

> Note: this warning is categorized as a feature but released in a patch because it does not affect public APIs.

* **dx:** warn users when computed is self-triggering ([[ref]]([ref])) ([f7ba97f]([ref]))


### Performance Improvements

* **runtime:** improve `getType()` GC and speed ([[ref]]([ref])) ([603a1e1]([ref]))



## [3.4.18]([ref]) (2024-02-09)


### Bug Fixes

* **dx:** warn against reserved keys as prop name ([77a804b]([ref])), closes [[ref]]([ref])
* **runtime-dom:**  ensure v-show respects display value set via v-bind ([[ref]]([ref])) ([c224897]([ref])), closes [[ref]]([ref])



## [3.4.17]([ref]) (2024-02-09)


### Reverts

* fix(runtime-dom): ensure v-show respects display value set via v-bind ([[ref]]([ref])) ([2cd5b05]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.4.16]([ref]) (2024-02-08)


### Bug Fixes

* **compiler-core:** handle same-name shorthand edge case for in-DOM templates ([cb87b62]([ref])), closes [[ref]]([ref])
* **compiler-core:** support v-bind shorthand syntax for dynamic slot name ([[ref]]([ref])) ([91f058a]([ref])), closes [[ref]]([ref])
* **deps:** update compiler ([[ref]]([ref])) ([336bb65]([ref]))
* **hydration:** fix SFC style v-bind hydration mismatch warnings ([[ref]]([ref])) ([f0b5f7e]([ref])), closes [[ref]]([ref])
* **reactivity:** avoid infinite recursion from side effects in computed getter ([[ref]]([ref])) ([0bced13]([ref])), closes [[ref]]([ref])
* **reactivity:** handle `MaybeDirty` recurse ([[ref]]([ref])) ([6c7e0bd]([ref])), closes [[ref]]([ref])
* **reactivity:** skip non-extensible objects when using `markRaw` ([[ref]]([ref])) ([2312184]([ref])), closes [[ref]]([ref])
* **runtime-core:** avoid inlining isShallow ([[ref]]([ref])) ([53eee72]([ref]))
* **runtime-core:** support for nested calls to runWithContext ([[ref]]([ref])) ([75e02b5]([ref])), closes [[ref]]([ref])
* **runtime-dom:** ensure v-show respects display value set via v-bind ([[ref]]([ref])) ([9b19f09]([ref])), closes [[ref]]([ref])
* **runtime-dom:** fix option selected update failed ([[ref]]([ref])) ([f31d782]([ref])), closes [[ref]]([ref]) [[ref]]([ref])


### Reverts

* perf(templateRef): avoid double render when using template ref on v-for ([eb1b911]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



## [3.4.15]([ref]) (2024-01-18)


### Bug Fixes

* **compiler-sfc:** fix type resolution for symlinked node_modules structure w/ pnpm ([75e866b]([ref])), closes [[ref]]([ref])
* correct url for production error reference links ([c3087ff]([ref]))
* **hydration:** fix incorrect mismatch warning for option with non-string value and inner text ([d16a213]([ref]))
* **reactivity:** re-fix [[ref]]([ref]) ([[ref]]([ref])) ([c2b274a]([ref]))
* **runtime-core:** should not warn out-of-render slot fn usage when mounting another app in setup ([[ref]]([ref])) ([6fa33e6]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **templateRef:** avoid double render when using template ref on v-for ([de4d2e2]([ref])), closes [[ref]]([ref])
* **v-model:** optimize v-model multiple select w/ large lists ([2ffb956]([ref])), closes [[ref]]([ref])



## [3.4.14]([ref]) (2024-01-15)


### Bug Fixes

* **compiler-sfc:** enable prefixIdentifiers by default when reparsing on consumed AST ([[ref]]([ref])) ([48bf8e4]([ref]))
* **deps:** update dependency postcss to ^8.4.33 ([[ref]]([ref])) ([a557006]([ref]))
* **reactivity:** fix regression for computed with mutation ([[ref]]([ref])) ([20f62af]([ref])), closes [[ref]]([ref])



## [3.4.13]([ref]) (2024-01-13)


### Bug Fixes

* **reactivity:** fix dirtyLevel checks for recursive effects ([[ref]]([ref])) ([e45a8d2]([ref])), closes [[ref]]([ref])



## [3.4.12]([ref]) (2024-01-13)


### Reverts

* fix(reactivity): correct dirty assign in render function ([[ref]]([ref])) ([8b18481]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.4.11]([ref]) (2024-01-12)


### Bug Fixes

* **hydration:** improve mismatch when client value is null or undefined ([[ref]]([ref])) ([08b60f5]([ref]))
* **reactivity:** correct dirty assign in render function ([[ref]]([ref])) ([8d04205]([ref])), closes [[ref]]([ref])
* **runtime-core:** filter single root for nested DEV_ROOT_FRAGMENT ([[ref]]([ref])) ([d35b877]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



## [3.4.10]([ref]) (2024-01-11)


### Bug Fixes

* **hydration:** should not warn on falsy bindings of non-property keys ([3907c87]([ref]))



## [3.4.9]([ref]) (2024-01-11)


### Bug Fixes

* **build:** avoid accessing __FEATURE_PROD_DEVTOOLS__ flag in root scope ([dfd9654]([ref]))
* **hydration:** do not warn against bindings w/ object values ([dcc68ef]([ref]))
* **runtime-dom:** unify behavior for v-show + style display binding ([[ref]]([ref])) ([cd419ae]([ref])), closes [[ref]]([ref])
* **suspense:** avoid double-patching nested suspense when parent suspense is not resolved ([[ref]]([ref])) ([bcda96b]([ref])), closes [[ref]]([ref])



## [3.4.8]([ref]) (2024-01-10)


### Bug Fixes

* **hydration:** fix class and style hydration mismatch message ([5af3987]([ref])), closes [[ref]]([ref])
* **hydration:** improve attr hydration mismatch check for boolean attrs ([972face]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **suspense:** fix more suspense patch before resolve edge cases ([70ad4ca]([ref])), closes [[ref]]([ref])



## [3.4.7]([ref]) (2024-01-09)


### Bug Fixes

* **parser:** skip compat mode check for SFC root `<template>` tags ([[ref]]([ref])) ([923d560]([ref]))
* **types:** fix functional component for `h` ([[ref]]([ref])) ([438a74a]([ref]))


### Reverts

* "dx(computed): warn incorrect use of getCurrentInstance inside computed" ([2fd3905]([ref]))



## [3.4.6]([ref]) (2024-01-08)


### Bug Fixes

* **build:** revert "build: add production/development export conditions ([[ref]]([ref]))" ([7bd4e90]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* fix post watcher fire timing on nested app mounts ([3c3561e]([ref])), closes [[ref]]([ref])
* **hydration:** avoid hydration mismatch warning for styles with different order ([[ref]]([ref])) ([2701355]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** handle fragment with null children ([[ref]]([ref])) ([3bf34b7]([ref])), closes [[ref]]([ref])
* **scheduler:** sort nested postFlushCbs ([d9162df]([ref])), closes [[ref]]([ref])
* **suspense:** fix anchor for suspense with transition out-in ([[ref]]([ref])) ([a3fbf21]([ref])), closes [[ref]]([ref])
* **types:** allow `null` type for textarea value ([[ref]]([ref])) ([c379bc2]([ref])), closes [[ref]]([ref])



## [3.4.5]([ref]) (2024-01-04)


### Bug Fixes

* **compiler-sfc:** fix co-usage of defineModel transform options and props destructure ([b20350d]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix sfc template unref rewrite for class instantiation ([ae60a91]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-ssr:** fix node clone edge case caused by AST reuse ([[ref]]([ref])) ([7dbdb3e]([ref])), closes [[ref]]([ref])
* **watch:** cleanup watcher effect from scope when manually stopped ([[ref]]([ref])) ([d2d8955]([ref]))



## [3.4.4]([ref]) (2024-01-03)


### Bug Fixes

* **compiler-sfc:** fix scss source map regression ([71d3121]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** use compilerOptions when re-parsing consumed AST ([d94d8d4]([ref]))
* **defineModel:** support kebab-case/camelCase mismatches ([[ref]]([ref])) ([10ccb9b]([ref]))
* **runtime-core:** correctly assign suspenseId to avoid conflicts with the default id ([[ref]]([ref])) ([0648804]([ref])), closes [[ref]]([ref])
* **ssr:** avoid rendering transition-group slot content as a fragment ([[ref]]([ref])) ([0160264]([ref])), closes [[ref]]([ref])
* **watch:** remove instance unmounted short circuit in getter of `watchEffect` ([[ref]]([ref])) ([f300a40]([ref]))
* **watch:** revert watch behavior when watching shallow reactive objects ([a9f781a]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **watch:** avoid double traverse for reactive source ([24d77c2]([ref]))



## [3.4.3]([ref]) (2023-12-30)


### Bug Fixes

* **compiler-sfc:** respect sfc parse options in cache key ([b8d58ec]([ref]))



## [3.4.2]([ref]) (2023-12-30)


### Bug Fixes

* **compiler-sfc:** fix dev regression for dot / namespace component usage ([dce99c1]([ref])), closes [[ref]]([ref])
* **runtime-core:** support deep: false when watch reactive ([[ref]]([ref])) ([4f703d1]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration error for slot outlet inside transition-group ([[ref]]([ref])) ([6cb00ed]([ref])), closes [[ref]]([ref])



## [3.4.1]([ref]) (2023-12-30)


### Bug Fixes

* **compat:** correct enum value for COMPILER_FILTERS feature ([[ref]]([ref])) ([77d33e2]([ref]))
* **defineModel:** always default modifiers to empty object ([9bc3c7e]([ref])), closes [[ref]]([ref])
* **defineModel:** support local mutation when only prop but no listener is passed ([97ce041]([ref]))
* **types:** fix defineModel watch type error ([[ref]]([ref])) ([4af8583]([ref])), closes [[ref]]([ref])


### Features

* **compiler-sfc:** support passing template parsing options when parsing sfc ([6fab855]([ref])) (necessary to fix [ref])



# [3.4.0 Slam Dunk]([ref]) (2023-12-29)

> Read [this blog post](https://blog.vuejs.org/posts/vue-3-4) for an overview of the release highlights.

### Potential Actions Needed

1. To fully leverage new features in 3.4, it is recommended to also update the following dependencies when upgrading to 3.4:

   - Volar / vue-tsc@^1.8.27 (**required**)
   - @vitejs/plugin-vue@^5.0.0 (if using Vite)
   - nuxt@^3.9.0 (if using Nuxt)
   - vue-loader@^17.4.0 (if using webpack or vue-cli)

2. If using TSX with Vue, check actions needed in [Removed: Global JSX Namespace](https://blog.vuejs.org/posts/vue-3-4#global-jsx-namespace).

3. Make sure you are no longer using any deprecated features (if you are, you should have warnings in the console telling you so). They may have been [removed in 3.4](https://blog.vuejs.org/posts/vue-3-4#other-removed-features).

### Features

* **general:** MathML support ([[ref]]([ref])) ([d42b6ba]([ref])), closes [[ref]]([ref])
* **reactivity:** more efficient reactivity system ([[ref]]([ref])) ([16e06ca]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** expose last result for computed getter ([[ref]]([ref])) ([48b47a1]([ref]))
* **runtime-core / dx:** link errors to docs in prod build ([[ref]]([ref])) ([9f8ba98]([ref]))
* **runtime-core:** add `once` option to watch ([[ref]]([ref])) ([a645e7a]([ref]))
* **runtime-core:** provide full props to props validator functions ([[ref]]([ref])) ([8e27692]([ref]))
* **compiler-core:** export error message ([[ref]]([ref])) ([f7e80ee]([ref]))
* **compiler-core:** support specifying root namespace when parsing ([40f72d5]([ref]))
* **compiler-core:** support v-bind shorthand for key and value with the same name ([[ref]]([ref])) ([26399aa]([ref]))
* **compiler-core:** improve parsing tolerance for language-tools ([41ff68e]([ref]))
* **compiler-core:** support accessing Error as global in template expressions ([[ref]]([ref])) ([bcca475]([ref]))
* **compiler-core:** lift vnode hooks deprecation warning to error ([8abc754]([ref]))
* **compiler-core:** export runtime error strings ([[ref]]([ref])) ([feb2f2e]([ref]))
* **compiler-core:** add current filename to TransformContext ([[ref]]([ref])) ([638f1ab]([ref]))
* **compiler-sfc:** analyze import usage in template via AST ([[ref]]([ref])) ([e8bbc94]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** expose resolve type-based props and emits ([[ref]]([ref])) ([9e77580]([ref]))
* **compiler-sfc:** bump postcss-modules to v6 ([2a507e3]([ref]))
* **compiler-sfc:** promote defineModel stable ([[ref]]([ref])) ([ef688ba]([ref]))
* **compiler-sfc:** support import attributes and `using` syntax ([[ref]]([ref])) ([5b2bd1d]([ref]))
* **compiler-sfc:** `defineModel` support local mutation by default, remove local option ([f74785b]([ref])), closes [/[ref]](https://github.com//[ref])
* **ssr:** add `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__` feature flag ([[ref]]([ref])) ([bc7698d]([ref]))
* **ssr:** improve ssr hydration mismatch checks ([[ref]]([ref])) ([2ffc1e8]([ref])), closes [[ref]]([ref])
* **types:** use enum to replace const enum ([[ref]]([ref])) ([fff7b86]([ref])), closes [[ref]]([ref])
* **types:** add emits and slots type to `FunctionalComponent` ([[ref]]([ref])) ([927ab17]([ref]))
* **types:** export `AriaAttributes` type ([[ref]]([ref])) ([fd0b6ba]([ref]))
* **types:** export `ObjectPlugin` and `FunctionPlugin` types ([[ref]]([ref])) ([fa4969e]([ref])), closes [[ref]]([ref])
* **types:** expose `DefineProps` type ([096ba81]([ref]))
* **types:** expose `PublicProps` type ([[ref]]([ref])) ([44135dc]([ref]))
* **types:** improve event type inference when using `h` with native elements  ([[ref]]([ref])) ([a625376]([ref]))
* **types:** provide `ComponentInstance` type ([[ref]]([ref])) ([bfb8565]([ref]))
* **types:** support passing generics when registering global directives ([[ref]]([ref])) ([a41409e]([ref]))


### Performance Improvements

* **compiler-sfc:** avoid sfc source map unnecessary serialization and parsing ([f15d2f6]([ref]))
* **compiler-sfc:** remove magic-string trim on script ([e8e3ec6]([ref]))
* **compiler-sfc:** use faster source map addMapping ([50cde7c]([ref]))
* **compiler-core:** optimize away isBuiltInType ([66c0ed0]([ref]))
* **compiler-core:** optimize position cloning ([2073236]([ref]))
* **codegen:** optimize line / column calculation during codegen ([3be53d9]([ref]))
* **codegen:** optimize source map generation ([c11002f]([ref]))
* **shared:** optimize makeMap ([ae6fba9]([ref]))


### BREAKING CHANGES

#### Global JSX Registration Removed

Starting in 3.4, Vue no longer registers the global `JSX` namespace by default. This is necessary to avoid global namespace collision with React so that TSX of both libs can co-exist in the same project. This should not affect SFC-only users with latest version of Volar.

If you are using TSX, there are two options:

1. Explicitly set [jsxImportSource](https://www.typescriptlang.org/tsconfig#jsxImportSource) to `'vue'` in `tsconfig.json` before upgrading to 3.4. You can also opt-in per file by adding a `/* a contributor vue */` comment at the top of the file.

2. If you have code that depends on the presence of the global `JSX` namespace, e.g. usage of types like `JSX.Element` etc., you can retain the exact pre-3.4 global behavior by explicitly referencing `vue/jsx`, which registers the global `JSX` namespace.

Note that this is a type-only breaking change in a minor release, which adheres to our [release policy](https://vuejs.org/about/releases.html#semantic-versioning-edge-cases).

#### Deprecated Features Removed

- [Reactivity Transform](https://vuejs.org/guide/extras/reactivity-transform.html) was marked deprecated in 3.3 and is now removed in 3.4. This change does not require a major due to the feature being experimental. Users who wish to continue using the feature can do so via the [Vue Macros plugin](https://vue-macros.dev/features/reactivity-transform.html).
- `app.config.unwrapInjectedRef` has been removed. It was deprecated and enabled by default in 3.3. In 3.4 it is no longer possible to disable this behavior.
- `@vnodeXXX` event listeners in templates are now a compiler error instead of a deprecation warning. Use `@vue:XXX` listeners instead.
- `v-is` directive has been removed. It was deprecated in 3.3. Use the [`is` attribute with `vue:` prefix](https://vuejs.org/api/built-in-special-attributes.html#is) instead.

# [3.4.0-rc.3]([ref]) (2023-12-27)


### Bug Fixes

* also export runtime error strings in all cjs builds ([38706e4]([ref]))


### Features

* **defineModel:** support modifiers and transformers ([a772031]([ref]))



# [3.4.0-rc.2]([ref]) (2023-12-26)


### Bug Fixes

* **deps:** update dependency @vue/repl to ^3.1.0 ([[ref]]([ref])) ([f96c413]([ref]))
* **types:** fix distribution of union types when unwrapping setup bindings ([[ref]]([ref])) ([0695c69]([ref])), closes [[ref]]([ref])
* **warning:** ensure prod hydration warnings actually work ([b4ebe7a]([ref]))


### Features

* **compiler-sfc:** export aggregated error messages for compiler-core and compiler-dom ([25c726e]([ref]))



# [3.4.0-rc.1]([ref]) (2023-12-25)


### Bug Fixes

* **compiler-core:** fix parsing `<script setup>` generics with > ([7aa3f25]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix type resolution for shared type w/ different generic parameters ([a8d0b1b]([ref])), closes [[ref]]([ref])
* **ssr:** avoid hydration mismatch warning for classes with different order ([e585b0d]([ref]))



# [3.4.0-beta.4]([ref]) (2023-12-19)


### Bug Fixes

* **compile-sfc:** fix identifier prefixing edge case caused by reused AST ([[ref]]([ref])) ([eb51b23]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** fix hydration prop mismatch check for class on SVG elements ([e8448b0]([ref]))


### Features

* **runtime-core:** throw real error when scheduler detects infinite loop during dev ([[ref]]([ref])) ([1d79b64]([ref])), closes [[ref]]([ref])



# [3.4.0-beta.3]([ref]) (2023-12-16)


### Bug Fixes

* **compiler-core:** vnode hooks error message ([[ref]]([ref])) ([7bc3c9e]([ref]))
* **defineModel:** ensure trigger effect when prop changed ([[ref]]([ref])) ([eb12f21]([ref])), closes [[ref]]([ref])
* **mathml:** update known mathML tags ([[ref]]([ref])) ([ebd78d2]([ref]))
* **Suspense:** fix edge case of Suspense being patched during async HOC child remount ([f0f6f7c]([ref]))



# [3.4.0-beta.2]([ref]) (2023-12-14)


### Features

* **types:** remove default jsx global registration ([92b8d9c]([ref]))


### BREAKING CHANGES

* **types:** Vue no longer registers the global `JSX` namespace by
default.



# [3.4.0-beta.1]([ref]) (2023-12-13)


### Bug Fixes

* **compiler-core:** use the same resolved options for all compile stages ([[ref]]([ref])) ([0dc875d]([ref]))
* **hydration:** should not warn mismatch for nullish prop ([33159a5]([ref]))
* **hydration:** swap client/server labels for hydration mismatch warnings ([f41fd86]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** fix suspense crash when patching non-resolved async setup component ([[ref]]([ref])) ([bb0c889]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** properly pop warning context when mounting components with async setup ([69a2acc]([ref]))
* **ssr:** fix suspense hydration of fallback content ([[ref]]([ref])) ([60415b5]([ref]))
* **ssr:** make isInSSRComponentSetup state sharable across copies of Vue ([e04d821]([ref]))
* **Suspense:** handle switching away from kept-alive component before resolve ([aa0c13f]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **Suspense:** properly fix [[ref]]([ref]) ([0db336f]([ref]))
* **types:** add `xmlns:xlink` to `SVGAttributes` ([[ref]]([ref])) ([0d61b42]([ref])), closes [[ref]]([ref])
* **types:** support for generic keyof slots ([[ref]]([ref])) ([213eba4]([ref]))


### Features

* **compiler-core:** add current filename to TransformContext ([[ref]]([ref])) ([638f1ab]([ref]))
* **compiler-sfc:** promote defineModel stable ([[ref]]([ref])) ([ef688ba]([ref]))
* **compiler-sfc:** support import attributes and `using` syntax ([[ref]]([ref])) ([5b2bd1d]([ref]))
* **defineModel:** support local mutation by default, remove local option ([f74785b]([ref])), closes [/[ref]](https://github.com//[ref])
* MathML support ([[ref]]([ref])) ([d42b6ba]([ref])), closes [[ref]]([ref])
* **runtime-core:** provide full props to props validator functions ([[ref]]([ref])) ([8e27692]([ref]))
* **ssr:** add `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__` feature flag ([[ref]]([ref])) ([bc7698d]([ref]))
* **ssr:** improve ssr hydration mismatch checks ([[ref]]([ref])) ([2ffc1e8]([ref])), closes [[ref]]([ref])
* **types:** add emits and slots type to `FunctionalComponent` ([[ref]]([ref])) ([927ab17]([ref]))
* **types:** export AriaAttributes type ([[ref]]([ref])) ([fd0b6ba]([ref]))
* **types:** export ObjectPlugin and FunctionPlugin types ([[ref]]([ref])) ([fa4969e]([ref])), closes [[ref]]([ref])
* **types:** expose `DefineProps` type ([096ba81]([ref]))
* **types:** expose `PublicProps` type ([[ref]]([ref])) ([44135dc]([ref]))
* **types:** improve event type inference when using `h` with native elements  ([[ref]]([ref])) ([a625376]([ref]))
* **types:** provide ComponentInstance type ([[ref]]([ref])) ([bfb8565]([ref]))
* **types:** support passing generics when registering global directives ([[ref]]([ref])) ([a41409e]([ref]))


### Performance Improvements

* use sync watcher for defineModel local mode ([7e60d10]([ref])), closes [/[ref]](https://github.com//[ref])



# [3.4.0-alpha.4]([ref]) (2023-12-04)


### Bug Fixes

* **compiler-core:** fix referencing typo ([[ref]]([ref])) ([3071de4]([ref]))
* **parser:** fix interpolation parsing in v-pre ([53aaa1e]([ref]))
* **parser:** properly set initial inXML state based on root ns ([47ea285]([ref]))
* **parser:** should reset inRCDATA state ([ef97e8b]([ref]))


### Features

* **compiler-core:** support accessing Error as global in template expressions ([[ref]]([ref])) ([bcca475]([ref]))
* **compiler-sfc:** analyze import usage in template via AST ([[ref]]([ref])) ([e8bbc94]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** bump postcss-modules to v6 ([2a507e3]([ref]))
* **compiler:** lift vnode hooks deprecation warning to error ([8abc754]([ref]))
* use enum to replace const enum ([[ref]]([ref])) ([fff7b86]([ref])), closes [[ref]]([ref])



# [3.4.0-alpha.3]([ref]) (2023-11-28)


### Bug Fixes

* **deps:** update compiler to ^7.23.4 ([[ref]]([ref])) ([31f6ebc]([ref]))
* **parser:** directive arg should be undefined on shorthands with no arg ([e49dffc]([ref]))


### Features

* **dx:** link errors to docs in prod build ([[ref]]([ref])) ([9f8ba98]([ref]))



# [3.4.0-alpha.2]([ref]) (2023-11-27)


### Bug Fixes

* avoid confusing breakage in @vitejs/plugin-vue ([ceec69c]([ref]))
* **compiler-core:** fix line/column tracking when fast forwarding ([2e65ea4]([ref]))
* **compiler-sfc:** fix ast reuse for ssr ([fb619cf]([ref]))
* **compiler-sfc:** support `:is` and `:where` selector in scoped css rewrite ([[ref]]([ref])) ([c6083dc]([ref]))
* **compiler-sfc:** use correct compiler when re-parsing in ssr mode ([678378a]([ref]))


* feat!: remove reactivity transform ([ref]) ([79b8a09]([ref])), closes [[ref]]([ref])


### Features

* **compiler-core:** support specifying root namespace when parsing ([40f72d5]([ref]))
* **compiler-core:** support v-bind shorthand for key and value with the same name ([[ref]]([ref])) ([26399aa]([ref]))
* **compiler:** improve parsing tolerance for language-tools ([41ff68e]([ref]))
* **reactivity:** expose last result for computed getter ([[ref]]([ref])) ([48b47a1]([ref]))


### Performance Improvements

* avoid sfc source map unnecessary serialization and parsing ([f15d2f6]([ref]))
* **codegen:** optimize line / column calculation during codegen ([3be53d9]([ref]))
* **codegen:** optimize source map generation ([c11002f]([ref]))
* **compiler-sfc:** remove magic-string trim on script ([e8e3ec6]([ref]))
* **compiler-sfc:** use faster source map addMapping ([50cde7c]([ref]))
* optimize away isBuiltInType ([66c0ed0]([ref]))
* optimize makeMap ([ae6fba9]([ref]))
* optimize position cloning ([2073236]([ref]))


### BREAKING CHANGES

* Reactivity Transform was marked deprecated in 3.3 and is now removed in 3.4. This change does not require a major due to the feature being experimental. Users who wish to continue using the feature can do so via the external plugin at https://vue-macros.dev/features/reactivity-transform.html



# [3.4.0-alpha.1]([ref]) (2023-10-28)


### Features

* **compiler-core:** export error message ([[ref]]([ref])) ([f7e80ee]([ref]))
* **compiler-sfc:** expose resolve type-based props and emits ([[ref]]([ref])) ([9e77580]([ref]))
* export runtime error strings ([[ref]]([ref])) ([feb2f2e]([ref]))
* **reactivity:** more efficient reactivity system ([[ref]]([ref])) ([16e06ca]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** add `once` option to watch ([[ref]]([ref])) ([a645e7a]([ref]))
