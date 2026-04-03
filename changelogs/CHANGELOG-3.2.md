## [3.2.47]([ref]) (2023-02-02)


### Bug Fixes

* **build:** enforce __esModule interop for cjs builds ([4b70366]([ref]))



## [3.2.46]([ref]) (2023-02-02)


### Bug Fixes

* **build:** ensure cjs re-exports can be properly detected when imported from esm ([fb6ff3e]([ref]))
* **build:** ensure type exports is first ([957722c]([ref]))
* **build:** fix cjs re-exports check for compat build ([ce064a1]([ref]))
* **compat:** fix custom transition classes in compat mode ([[ref]]([ref])) ([efe2efd]([ref])), closes [[ref]]([ref])
* **compiler-core:** typeof should be allowed in browser expression validation ([[ref]]([ref])) ([3783866]([ref]))
* **compiler-sfc:** allow declaring variables after defineProps ([[ref]]([ref])) ([686c829]([ref]))
* **compiler-sfc:** always generate runtime prop type for Function ([[ref]]([ref])) ([584eae6]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support resolving type declaration from normal script ([[ref]]([ref])) ([30399d4]([ref])), closes [[ref]]([ref])
* **compiler:** add `hgroup` to supported `HTML_TAGS` ([[ref]]([ref])) ([7443174]([ref])), closes [[ref]]([ref])
* **custom-elements:** use strict number casting ([7d0c63f]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **customElement:** customElement can emit event ([[ref]]([ref])) ([c6e5bda]([ref]))
* **reactivity-transform:** fix $$ escape edge cases ([e06d3b6]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity-transform:** prohibit const assignment at compile time ([[ref]]([ref])) ([3427052]([ref])), closes [[ref]]([ref])
* **reactivity:** `triggerRef` working with `toRef` from reactive ([[ref]]([ref])) ([e64c9ae]([ref]))
* **reactivity:** ensure watch(Effect) can run independent of unmounted instance if created in a detached effectScope (fix [[ref]]([ref])) ([[ref]]([ref])) ([cd7c887]([ref]))
* **reactivity:** track hasOwnProperty ([588bd44]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** ensure prop type validation warning shows custom class names  ([[ref]]([ref])) ([620327d]([ref]))
* **runtime-core:** fix keep-alive cache prune logic on vnodes with same type but different keys ([[ref]]([ref])) ([1fde49c]([ref])), closes [[ref]]([ref])
* **runtime-core:** set scope id before props ([[ref]]([ref])) ([da2ced1]([ref])), closes [[ref]]([ref])
* **runtime-dom:** style update error when component use shorthand properties ([[ref]]([ref])) ([b7cfa6f]([ref]))
* **shared:** `feDistanceLight` changed to `feDistantLight` ([[ref]]([ref])) ([bef85e7]([ref]))
* **shared:** toNumber should only coerce strings ([b55846f]([ref]))
* **types/effectScope:** re-expose `active` as readonly property ([[ref]]([ref])) ([59ffe5e]([ref])), closes [[ref]]([ref])
* **types:** accept sync `serverPrefetch()` ([[ref]]([ref])) ([5f1883e]([ref]))
* **types:** add or update referrerpolicy ([[ref]]([ref])) ([1fa3d95]([ref]))
* **types:** allow assigning wider SetupContext type ([[ref]]([ref])) ([eb2a832]([ref])), closes [[ref]]([ref])
* **types:** optional boolean props should have boolean type in return type of defineProps ([[ref]]([ref])) ([a0a010d]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **v-model:** ensure v-model listener casing is consistent with manual v-on listener ([[ref]]([ref])) ([87c72ae]([ref])), closes [[ref]]([ref])



## [3.2.45]([ref]) (2022-11-11)


### Bug Fixes

* **compiler/v-model:** catch incorrect v-model usage on prop bindings ([001184e]([ref])), closes [[ref]]([ref])
* **custom-elements:** also dispatch hyphenated version of emitted events ([[ref]]([ref])) ([0b39e46]([ref])), closes [[ref]]([ref])
* **custom-elements:** custom element should re-instantiate when inserted again ([[ref]]([ref])) ([67890da]([ref])), closes [[ref]]([ref])
* **custom-elements:** define declared properties in constructor ([[ref]]([ref])) ([55382ae]([ref]))
* **custom-elements:** ensure custom elements can inherit provides from ancestors ([[ref]]([ref])) ([192dcb6]([ref])), closes [[ref]]([ref])
* **custom-elements:** fix event emitting for async custom elements ([[ref]]([ref])) ([665f2ae]([ref])), closes [[ref]]([ref])
* **custom-elements:** fix number type props casting check ([89f37ce]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **custom-elements:** properties set pre-upgrade should not show up in $attrs ([afe8899]([ref]))
* **custom-elements:** respect slot props in custom element mode ([ffef822]([ref]))
* **custom-elements:** should not reflect non-decalred properties set before upgrade ([5e50909]([ref]))
* **hmr/keep-alive:** fix error in reload component ([[ref]]([ref])) ([a54bff2]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix move/removal of static fragments containing text nodes ([[ref]]([ref])) ([4049ffc]([ref])), closes [[ref]]([ref])
* **sfc:** also generate getter for import bindings during dev ([0594400]([ref]))
* **sfc:** ensure `<script setup>` binding behavior consistency on `this` between prod and dev ([f73925d]([ref])), closes [[ref]]([ref])
* **sfc:** ensure consistent dev/prod behavior for non-reactive variables declared in `<script setup>` ([5a3d45a]([ref])), closes [[ref]]([ref])
* **teleport/css-v-bind:** fix css v-bind for teleported content ([42239cf]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **teleport/css-v-bind:** fix css v-bind in teleport in child component slot ([11214ee]([ref]))
* **v-model:** fix incorrect codegen for non-ref bindings ([15e889a]([ref])), closes [[ref]]([ref])



## [3.2.44]([ref]) (2022-11-09)


### Bug Fixes

* **watch:** for immediate watch with single source, ensure cb is called with undefined as oldValue ([[ref]]([ref])) ([5dc593b]([ref])), closes [[ref]]([ref])



## [3.2.43]([ref]) (2022-11-09)


### Bug Fixes

* **watch:** ensure oldValue in multi-source watcher is always an array ([23e85e2]([ref])), closes [[ref]]([ref])



## [3.2.42]([ref]) (2022-11-09)


### Bug Fixes

* **compiler-core/v-on:** only apply case preservation on native elements ([[ref]]([ref])) ([5bfe438]([ref])), closes [[ref]]([ref])
* **compiler-core/v-on:** support inline handler with return type annotation ([[ref]]([ref])) ([bcfe480]([ref])), closes [[ref]]([ref])
* **compiler-core:** avoid duplicate keys in codegen with `v-if` ([[ref]]([ref])) ([640cfce]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix parsing error on comments between v-if in prod ([dd3354c]([ref])), closes [[ref]]([ref])
* **compiler-core:** keep whitespaces between interpolation and comment ([[ref]]([ref])) ([4887618]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** add semicolon after `defineProps` statement ([[ref]]([ref])) ([b72a4af]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** allow type annotation for defineEmits variable ([[ref]]([ref])) ([eab7604]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** check import source during binding analysation ([[ref]]([ref])) ([4a00fdd]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix binding analysis for aliased late import ([8d1f526]([ref]))
* **compiler-sfc:** fix macro usage in multi-variable declaration ([[ref]]([ref])) ([99b6697]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle method shorthand syntax in withDefaults ([[ref]]([ref])) ([8a882ce]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** only escape parsing-breaking characters in v-bind css var names ([[ref]]([ref])) ([57c9013]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** require \<template\> or \<script\> in SFC ([[ref]]([ref])) ([a0c7f27]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** resolve computed object key ([[ref]]([ref])) ([910fa76]([ref]))
* **compiler-sfc:** support using extends interface with defineProps() ([[ref]]([ref])) ([83f7e6f]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** fix invalid codegen when v-slot name is explicit empty attr ([[ref]]([ref])) ([09bb3e9]([ref]))
* **compiler/runtime-dom:** ignore comments in inline styles ([[ref]]([ref])) ([50e2253]([ref])), closes [[ref]]([ref])
* **compiler:** avoid namespace collisions when transforming template refs in inline mode ([[ref]]([ref])) ([2c27556]([ref])), closes [[ref]]([ref])
* **hmr:** fix hmr for components managed by keep-alive ([[ref]]([ref])) ([bdaf83a]([ref])), closes [[ref]]([ref])
* **reactivity-transform:** add semicolon after statements ([[ref]]([ref])) ([c4f213b]([ref]))
* **reactivity-transform:** respect user defined symbols that conflict with macros ([[ref]]([ref])) ([7663a79]([ref])), closes [[ref]]([ref])
* **reactivity:** enable trigger when use str to set length of arr ([[ref]]([ref])) ([e6224f4]([ref]))
* **runtime-core:** `in` operator returning `false` for built-in instance properties in `exposeProxy` ([[ref]]([ref])) ([32b5124]([ref])), closes [[ref]]([ref])
* **runtime-core:** custom-element: ensure number casting of camelCase props. (fix: [[ref]]([ref])) ([[ref]]([ref])) ([b0b74a1]([ref]))
* **runtime-core:** do not throw on unknown directives ([[ref]]([ref])) ([0455378]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure props definition objects are not mutated during props normalization (close: [[ref]]([ref])) ([[ref]]([ref])) ([54b6ba3]([ref]))
* **runtime-core:** watching multiple values - handle `undefined` as initial values (fix: [[ref]]([ref])) ([[ref]]([ref])) ([bc167b5]([ref]))
* **runtime-dom:** ensure customElement handles empty props correctly. ([[ref]]([ref])) ([f67bb50]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **sfc/types:** improve the type inference using withDefaults ([[ref]]([ref])) ([168c857]([ref])), closes [[ref]]([ref])
* **shared:** fix parsing of multi-line inline style ([[ref]]([ref])) ([9768949]([ref]))
* **ssr:** remove css number value check ([[ref]]([ref])) ([79e7c1e]([ref])), closes [[ref]]([ref])
* **transition/keep-alive:** fix unmount bug for component with out-in transition ([[ref]]([ref])) ([64e6d92]([ref])), closes [[ref]]([ref])
* **types/reactivity-transform:** fix type when initial value is not used ([[ref]]([ref])) ([fdc5902]([ref])), closes [[ref]]([ref])
* **types:** `$watch` callback parameters type ([[ref]]([ref])) ([41d9c47]([ref])), closes [[ref]]([ref])
* **types:** ensure createBlock() helper accepts Teleport and Suspense types (fix: [[ref]]([ref])) ([[ref]]([ref])) ([e5fc7dc]([ref]))
* **types:** export `Raw` type ([[ref]]([ref])) ([e9172db]([ref])), closes [[ref]]([ref])
* **types:** should unwrap tuple correctly ([[ref]]([ref])) ([e816812]([ref])), closes [[ref]]([ref])
* **types:** stricter type condition for `EventHandlers` ([[ref]]([ref])) ([bad3f3c]([ref])), closes [[ref]]([ref])
* **types:** support inferring injected properties in options api ([[ref]]([ref])) ([e4de623]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **v-model:** fix trim modifier on events with non-string args ( ([[ref]]([ref])) ([018b850]([ref])), closes [[ref]]([ref])



## [3.2.41]([ref]) (2022-10-14)


### Bug Fixes

* **devtools:** avoid memory leak caused by devtools event buffer ([24f4c47]([ref])), closes [[ref]]([ref])
* **devtools:** use cleanupBuffer instead of modifying _buffer ([[ref]]([ref])) ([35a113e]([ref]))
* **effectScope:** calling off() of a detached scope should not break currentScope ([a71f9ac]([ref]))
* **runtime-core:** ensure that errors in slot function execution do not affect block tracking ([[ref]]([ref])) ([82a73da]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix v-for ref reactivity behavior difference between prod and dev ([[ref]]([ref])) ([9ae796d]([ref])), closes [[ref]]([ref])
* **runtime-dom:** fix event timestamp check in iframes ([5ee4053]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



## [3.2.40]([ref]) (2022-09-28)


### Bug Fixes

* **compat:** list cjs dependencies for compat build ([96cd924]([ref])), closes [[ref]]([ref])
* **compiler-dom:** remove v-bind boolean attribute with literal false value when stringifying ([[ref]]([ref])) ([6c6fe2c]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix expression check for v-on with object literal value ([[ref]]([ref])) ([6958ec1]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compilre-core:** dynamic v-on and static v-on should be merged ([[ref]]([ref])) ([f9d43b9]([ref])), closes [[ref]]([ref])
* **runtime-core:** avoid hoisted vnodes retaining detached DOM nodes ([fc5bdb3]([ref])), closes [[ref]]([ref])
* **runtime-core:** Lifecycle hooks should support callbacks shared by reference ([[ref]]([ref])) ([c71a08e]([ref])), closes [[ref]]([ref])
* **runtime-core:** remove prod-only hoisted clone behavior for manual DOM manipulation compat ([aa70188]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** unset removed props first in full diff mode ([c0d8db8]([ref])), closes [[ref]]([ref])
* **runtime-dom:** fix unnecessary warning when setting coerced dom property value ([b1817fe]([ref])), closes [[ref]]([ref])
* **ssr:** avoid ast.helpers duplication ([[ref]]([ref])) ([57ffc3e]([ref]))
* **ssr:** fix dynamic slot regression in ssr ([8963c55]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration mismatch when entire multi-root template is stringified ([9698dd3]([ref])), closes [[ref]]([ref])
* **ssr:** fix pre tag windows newline hydration mismatch ([0382019]([ref])), closes [[ref]]([ref])
* **ssr:** respect case when rendering dynamic attrs on svg ([121eb32]([ref])), closes [[ref]]([ref])



## [3.2.39]([ref]) (2022-09-08)


### Bug Fixes

* **runtime-core:** avoid double firing when mounting inside a watcher callback ([6aaf8ef]([ref])), closes [[ref]]([ref])
* **runtime-core:** support extends template for runtime compiler ([[ref]]([ref])) ([9875ecd]([ref])), closes [[ref]]([ref])
* **ssr:** reset current instance ([[ref]]([ref])) ([6493da5]([ref])), closes [[ref]]([ref])
* **types:** support TypeScript 4.8 ([5381abc]([ref])), closes [[ref]]([ref])



## [3.2.38]([ref]) (2022-08-30)


### Bug Fixes

* **compiler-sfc:** fix template usage check edge case for v-on statements ([769e555]([ref]))
* **compiler-sfc:** only add decorators-legacy parser plugin when new decorators plugin is not used ([3ff8369]([ref]))
* **compiler-sfc:** rewriteDefault for class with decorators ([[ref]]([ref])) ([81a7819]([ref])), closes [[ref]]([ref])
* **custom-element:** fix event listeners with capital letter event names on custom elements ([0739f89]([ref]))
* **hmr:** fix HMR for nested non-SFC components ([[ref]]([ref])) ([96eb745]([ref]))
* **reactivity:** fix shallow/readonly edge cases ([a95554d]([ref]))
* **runtime-core:** only set cache for object keys ([[ref]]([ref])) ([c3465c1]([ref]))
* **slots:** ensure different branches of dynamic slots have different keys ([00036bb]([ref])), closes [[ref]]([ref])
* **ssr:** forward helpers provided by CSS `v-bind` ([[ref]]([ref])) ([2024d11]([ref])), closes [[ref]]([ref])
* **types:** add types field for sub package exports ([c1ee6ca]([ref]))
* **types:** fix on* props incorrect type for TS 4.7 ([[ref]]([ref])) ([8dcb6c7]([ref])), closes [[ref]]([ref])
* **watch:** flush:pre watchers should not fire if state change causes ([78c199d]([ref])), closes [[ref]]([ref])


### Features

* **custom-elements:** automatically respect custom elements when compiling in browser ([9f8f07e]([ref]))


### Performance Improvements

* **ssr:** improve isComment check ([[ref]]([ref])) ([25f7a16]([ref]))



## [3.2.37]([ref]) (2022-06-06)


### Bug Fixes

* **compiler-sfc:** improve css v-bind parsing ([e60244b]([ref])), closes [[ref]]([ref])
* **runtime-core:** hydrate Static vnode ([[ref]]([ref])) ([11e17a1]([ref])), closes [[ref]]([ref])
* **sfc:** avoid auto name inference leading to unwanted recursion ([9734b31]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **ssr:** ensure app  can be unmounted when created with createSSRApp() ([[ref]]([ref])) ([d4d3319]([ref])), closes [[ref]]([ref])
* **ssr:** hydration for transition wrapper components with empty slot content ([[ref]]([ref])) ([eb22a62]([ref])), closes [[ref]]([ref])



## [3.2.36]([ref]) (2022-05-23)


### Bug Fixes

* **compat:** fix app-level asset registration affecting other local apps ([[ref]]([ref])) ([7fb5732]([ref]))
* **compat:** fix globalProperties pollution in v3 mode ([2f07e34]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix svg with directives being incorrectly hoisted ([[ref]]([ref])) ([7fbc933]([ref])), closes [[ref]]([ref])
* **sfc/types:** allow use default factory for primitive types in `withDefaults` ([[ref]]([ref])) ([b546282]([ref])), closes [[ref]]([ref])
* **transition:** fix cancel leave regression ([[ref]]([ref])) ([dddbd96]([ref])), closes [[ref]]([ref])


### Performance Improvements

* improve the performance of getNow ([[ref]]([ref])) ([3bdc41d]([ref]))



## [3.2.35]([ref]) (2022-05-20)


### Bug Fixes

* **compiler-sfc:** fix usage detection for types in v-for/v-slot expressions ([583b625]([ref])), closes [[ref]]([ref])
* **types:** fix typescript error when spreading `$props`([[ref]]([ref])) ([0c7fd13]([ref]))
* **types:** restore DefineComponent argument order ([8071ef4]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



## [3.2.34]([ref]) (2022-05-19)


### Bug Fixes

* **compiler-core:** should generate HYDRATE_EVENTS flag on dynamic component that resolves to element ([415091b]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support `export { default } from '...'` ([[ref]]([ref])) ([73e6523]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** type-only defineProps does not recognize Promise (fix [[ref]]([ref])) ([[ref]]([ref])) ([991d623]([ref]))
* **compiler-ssr:** fix component event handlers inheritance in ssr ([f811dc2]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** fix wrong attrs fallthrough on non-single-root v-if branches ([516bc54]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** only inject fallthrough attrs for root transition/keep-alive ([c65b805]([ref]))
* **keep-alive:** fix keep-alive rendering when placed in vnode branch ([0841b9b]([ref])), closes [[ref]]([ref])
* **runtime-core:** adjust force diff of dev root fragments ([cdda49b]([ref])), closes [[ref]]([ref])
* **ssr/teleport:** support nested teleports in ssr ([595263c]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration error on falsy v-if inside transition/keep-alive ([ee4186e]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration error when teleport is used as component root ([b60cff0]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration error when transition contains comment children ([3705b3b]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration for slot with empty text node ([939209c]([ref])), closes [[ref]]([ref])
* **ssr:** fix hydration mismatch caused by multi-line comments inside slot ([e1bc268]([ref])), closes [[ref]]([ref])
* **ssr:** inherit scope id on functional component during ssr ([847d7f7]([ref])), closes [[ref]]([ref])
* **ssr:** render fallthrough attributes for transition-group with tag ([aed10c5]([ref])), closes [[ref]]([ref])
* **ssr:** support client-compiled  v-model with dynamic type during ssr ([[ref]]([ref])) ([c03459b]([ref])), closes [[ref]]([ref])
* **types:** export ComponentProvideOptions ([[ref]]([ref])) ([3e2850f]([ref]))
* **types:** fix `defineComponent` inference to `Component` ([[ref]]([ref])) ([7c8f457]([ref]))



## [3.2.34-beta.1]([ref]) (2022-05-17)


### Bug Fixes

* **compiler-core:** normalize v-bind:style with array literal value ([0f00cf4]([ref])), closes [[ref]]([ref])
* **compiler-core:** template v-if should never be treated as dev root fragment ([51f3d38]([ref])), closes [[ref]]([ref])
* **compiler-dom:** properly stringify v-html/v-text with constant value ([6283b2e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** `<script>` after `<script setup>` the script content not end with `\\n` ([3b7b107]([ref]))
* **compiler-sfc:** add test for [[ref]]([ref]) ([a0290fe]([ref]))
* **compiler-sfc:** async transformer doesn't correctly detect need for semicolon in block [[ref]]([ref]) ([6c3b681]([ref]))
* **compiler-sfc:** automatically infer component name from filename when using script setup ([[ref]]([ref])) ([1693924]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** defineProps return binding or rest binding should be considered reactive ([4101441]([ref]))
* **compiler-sfc:** ensure consistent behavior of export default render with script setup ([b7025d2]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix defineEmits() scope reference check error message ([[ref]]([ref])) ([f2c48f5]([ref]))
* **compiler-sfc:** fix object default values for reactive props destructure ([7dfe146]([ref]))
* **compiler-sfc:** fix skipped srcset transform when using base option ([41d255b]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** fix template usage check false positives on types ([ccf9256]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix treeshaking of namespace import when used in template ([8a123ac]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** remove the jsx from the babelParserPlugins when not match the case of adding jsx ([[ref]]([ref])) ([7d7a241]([ref])), closes [[ref]]([ref])
* **keep-alive:** fix unmounting late-included components ([da49c86]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **keep-alive:** invoke initial activated hook for async components ([20ed16f]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **reactivity-transform:** fix props access codegen for non-identifier prop names ([[ref]]([ref])) ([242914d]([ref])), closes [[ref]]([ref])
* **reactivity:** ensure computed is invalidated before other effects ([82bdf86]([ref])), closes [[ref]]([ref])
* **reactivity:** ios10.x compatibility ([[ref]]([ref])) ([b87dc06]([ref]))
* **runtime-core:** clone root vnode before inheriting directives ([d36ca4d]([ref]))
* **runtime-core:** ensure consistent behavior between dev/prod on invalid v-for range ([67099fe]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure consistent identity of $forceUpdate and $nextTick instance methods ([d52907f]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure raw slot function is only normalized once ([[ref]]([ref])) ([e4dffe9]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix activated hook when using async component with KeepAlive ([[ref]]([ref])) ([f1d1cdb]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** fix directive inheritance on dev root fragment ([2bab639]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix missed updates when passing vnode to <component :is> ([ba17792]([ref])), closes [[ref]]([ref])
* **runtime-core:** handle NaN identity check in v-memo ([[ref]]([ref])) ([a388129]([ref])), closes [[ref]]([ref])
* **runtime-core:** transition hooks can be arrays of functions ([[ref]]([ref])) ([fec12d7]([ref]))
* **runtime-dom:** "el._assign is not a function" in compat mode ([[ref]]([ref])) ([e58277f]([ref]))
* **sfc-playground:** default selected app ([[ref]]([ref])) ([04fff05]([ref]))
* **shared:** improve isDate check ([[ref]]([ref])) ([eef1447]([ref]))
* **shared:** missed Symbol judge in looseEqual ([[ref]]([ref])) ([0aeb4bc]([ref]))
* **ssr/sfc-css-vars:** fix v-bind css vars codegen for SSR ([efea4a8]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** don't warn for missing teleport target if disabled ([[ref]]([ref])) ([da10dd7]([ref]))
* **ssr:** fix hydration error for slot outlet inside transition ([9309b04]([ref])), closes [[ref]]([ref])
* **ssr:** fix ssr render output for fragment in slots ([70c2d5b]([ref])), closes [[ref]]([ref])
* **ssr:** implement empty read() on node stream ([c355c4b]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** render teleport inside async component ([[ref]]([ref])) ([4d7803e]([ref]))
* **ssr:** resolve teleports for stream render APIs ([77fef97]([ref]))
* **ssr:** should de-optimize on vnode with PatchFlags.BAIL ([[ref]]([ref])) ([cd659fc]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **ssr:** should not hoist transformed asset urls in ssr compile ([57bb37b]([ref])), closes [[ref]]([ref])
* **transition/v-show:** ensure transition is in persisted mode when used with v-show ([425310e]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **transition:** handle edge case of cancel leave before next frame ([59cf295]([ref])), closes [[ref]]([ref])
* **types:** add `Set<any>` to checkbox binding type for v-model ([[ref]]([ref])) ([e5a9089]([ref]))
* **types:** allow css variables in style binding  ([[ref]]([ref])) ([9def7aa]([ref]))
* **types:** allow indeterminate for checkbox ([[ref]]([ref])) ([d4fcfdd]([ref]))
* **types:** keep the original type when unwrapping `markRaw` ([[ref]]([ref])) ([32e53bf]([ref]))
* **types:** preserve and expose original options on defineComponent return type ([[ref]]([ref])) ([98b821d]([ref])), closes [[ref]]([ref])
* **v-model:** exclude range from lazy guard logic ([8c51c65]([ref])), closes [[ref]]([ref])
* **v-model:** fix case where .trim and .number modifiers are used together ([[ref]]([ref])) ([71066b5]([ref])), closes [[ref]]([ref])
* **watch:** fix flush: pre watchers triggered synchronously in setup ([74d2a76]([ref])), closes [[ref]]([ref])
* **watch:** fix watching multiple sources containing shallowRef ([[ref]]([ref])) ([220f255]([ref])), closes [[ref]]([ref])


### Features

* **types:** avoid props JSDocs loss by `default` option ([[ref]]([ref])) ([c901dca]([ref]))



## [3.2.33]([ref]) (2022-04-14)


### Bug Fixes

* **compat:** copy additional properties for functions bound via globalProperties ([[ref]]([ref])) ([1612971]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle type modifier in import specifiers ([[ref]]([ref])) ([8e29ef6]([ref]))
* **custom-elements:** work with async component + slots ([[ref]]([ref])) ([f4d2c9f]([ref])), closes [[ref]]([ref])
* **reactivity-transform:** should not rewrite catch param ([[ref]]([ref])) ([1f14f19]([ref])), closes [[ref]]([ref])
* **reactivity:** fix ref tracking of self-stopping effects ([154233a]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure custom events are not emitted anymore after unmount. ([[ref]]([ref])) ([71c9536]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix use of non-existent-in-prod internal property in defineProperty trap ([f641c4b]([ref])), closes [[ref]]([ref])
* **runtime-dom:** catch more cases of DOM property setting error ([[ref]]([ref])) ([fa1d14c]([ref])), closes [[ref]]([ref])
* **runtime-dom:** patch translate as an attr ([[ref]]([ref])) ([2c09969]([ref])), closes [[ref]]([ref])
* **runtime-dom:** properly handle style properties with undefined values ([[ref]]([ref])) ([85af139]([ref])), closes [[ref]]([ref])
* **ssr:** avoid rendering reserved internal keys in output ([[ref]]([ref])) ([cc238cd]([ref])), closes [[ref]]([ref])
* **transition:** fix broken leave transition on dev root fragment ([[ref]]([ref])) ([767d212]([ref]))
* **transition:** handle transition for v-if branches with comment ([62eba63]([ref])), closes [[ref]]([ref])



## [3.2.32]([ref]) (2022-04-12)


### Bug Fixes

* **devtools:** perf: use high-resolution time ([1070f12]([ref]))
* **reactivity:** fix currentScope loss when running detached effect scope ([[ref]]([ref])) ([0a301d4]([ref]))
* **runtime-core/template-ref:** named ref in v-for regression fix ([[ref]]([ref])) ([cee1eaf]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** allow spying on proxy methods regression ([[ref]]([ref])) ([1574edd]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** Avoid mutating original options object in createApp ([[ref]]([ref])) ([d121a9b]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure custom directive instance properly exposes properties on closed instances. ([[ref]]([ref])) ([f44087e]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix event listener as dynamicProp is added erroneously to props ([[ref]]([ref])) ([8eceabd]([ref])), closes [[ref]]([ref])
* **transition:** ensure flattened transition group children inherit parent keys ([4311ddd]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])



## [3.2.31]([ref]) (2022-02-12)


### Bug Fixes

* **compiler-ssr:** no need to inject resolveDirective calls for setup custom directives ([436c500]([ref]))
* **runtime-core:** allow spying on proxy methods ([[ref]]([ref])) ([8457d8b]([ref]))
* **ssr:** always hydrate children for HMR ([[ref]]([ref])) ([0342fae]([ref])), closes [[ref]]([ref])



## [3.2.30]([ref]) (2022-02-07)


### Features

* **ssr:** support custom directive getSSRProps in optimized compilation ([60cf175]([ref])), closes [[ref]]([ref])


### Performance Improvements

* **reactivity:** optimize effect/effectScope active state tracking ([2993a24]([ref]))



## [3.2.29]([ref]) (2022-01-23)


### Bug Fixes

* **compiler-sfc:** fix css v-bind inside other css functions ([16fa18d]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **reactivity:** ensure readonly refs can be replaced with new refs in reactive objects ([[ref]]([ref])) ([4be1037]([ref])), closes [[ref]]([ref])
* **runtime-dom:** fix static content re-insertion ([9aa5dfd]([ref])), closes [[ref]]([ref])



## <small>3.2.28 (2022-01-21)</small>

* build: fix build script ([3d80b15]([ref]))
* fix(compat): convertLegacyVModelProps should merge model option in mixins ([ref]) ([72130ac]([ref])), closes [[ref]]([ref])
* fix(compat): ensure fallthrough *Native events are not dropped during props update ([ref]) ([97f6bd9]([ref])), closes [[ref]]([ref])
* fix(compat): simulate Vue 2.6.14 version in compat build ([ref]) ([d0b9708]([ref])), closes [[ref]]([ref])
* fix(compiler-core): handle v-memo in template v-for ([ref]) ([9f55e6f]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* fix(compiler-sfc): support complex expression in CSS v-bind() ([ref]) ([95d49bf]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* fix(compiler-sfc/reactivity-transform): fix edge case where normal script has ref macros but script  ([4768f26]([ref]))
* fix(reactivity-transform): apply transform for labelled variable declarations ([a05b000]([ref])), closes [/[ref]](https://github.com//[ref])
* fix(reactivity-transform): apply transform on exported variable declarations ([a81a992]([ref])), closes [[ref]]([ref])
* fix(reactivity): differentiate shallow/deep proxies of same target when nested in reactive ([9c304bf]([ref])), closes [[ref]]([ref])
* fix(reactivity): mutating a readonly ref nested in a reactive object should fail. ([ref]) ([171f5e9]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* fix(runtime-core): ensure mergeProps skips undefined event handlers ([ref]) ([c35ec47]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* fix(ssr): only cache computed getters during render phase ([2f91872]([ref])), closes [[ref]]([ref])
* fix(types): calling readonly() with ref() should return Readonly<Ref<T>> ([ref]) ([c64907d]([ref])), closes [[ref]]([ref])
* refactor: includes instead of indexOf ([ref]) ([63210fe]([ref])), closes [[ref]]([ref])
* chore: bump marked ([0c06c74]([ref]))
* chore: comment dom tag config usage [ci skip] ([b2bac9f]([ref]))
* chore: fix typo ([ref]) [ci skip] ([e603fd2]([ref])), closes [[ref]]([ref])
* chore: fix typo ([ref]) [ci skip] ([e802275]([ref])), closes [[ref]]([ref])
* chore: type improvements ([ref]) ([92e04a6]([ref])), closes [[ref]]([ref])
* chore: update repo references ([ae4b078]([ref]))
* perf(reactivity): optimize effect run condition ([25bc654]([ref]))
* feat(reactivity): add isShallow api ([9fda941]([ref]))
* docs(contributing): missing structure info for compiler-sfc ([ref]) [ci skip] ([8cbfe09]([ref])), closes [[ref]]([ref])



## [3.2.27]([ref]) (2022-01-16)


### Bug Fixes

* **KeepAlive:** remove cached VNode properly ([[ref]]([ref])) ([2e3e183]([ref])), closes [[ref]]([ref])
* **reactivity-transform:** should not rewrite for...in / for...of scope variables ([7007ffb]([ref]))
* **sfc-playground:** hide title to avoid overlap ([[ref]]([ref])) ([44b9527]([ref]))
* **ssr:** make computed inactive during ssr, fix memory leak ([f4f0966]([ref])), closes [[ref]]([ref])
* **ssr:** remove missing ssr directive transform error ([55cc4af]([ref]))
* **types/tsx:** allow ref_for type on tsx elements ([78df8c7]([ref]))
* **types:** fix shallowReadonly type ([92f11d6]([ref]))
* **types:** handle ToRef<any> ([5ac7030]([ref])), closes [[ref]]([ref])
* **types:** KeepAlive match pattern should allow mixed array ([3007d5b]([ref]))


### Features

* **types:** simplify `ExtractPropTypes` to avoid props JSDocs being removed ([[ref]]([ref])) ([a570b38]([ref]))


### Performance Improvements

* improve memory usage for static vnodes ([ed9eb62]([ref]))



## [3.2.26]([ref]) (2021-12-12)



## [3.2.25]([ref]) (2021-12-12)


### Bug Fixes

* **compiler-sfc:** generate valid TS in script and script setup co-usage with TS ([7e4f0a8]([ref])), closes [[ref]]([ref])
* **compiler:** force block for custom dirs and inline beforeUpdate hooks ([1c9a481]([ref]))
* **runtime-core:** disallow recurse in vnode/directive beforeUpdate hooks ([a1167c5]([ref]))


### Features

* **compiler-core:** support aliasing vue: prefixed events to inline vnode hooks ([4b0ca87]([ref]))
* **experimental:** allow const for ref sugar declarations ([9823bd9]([ref]))
* **reactivity-transform/types:** restructure macro types + export types for all shorthand methods ([db729ce]([ref]))
* **reactivity-transform:** $$() escape for destructured prop bindings ([198ca14]([ref]))
* **reactivity-transform:** rename @vue/ref-transform to @vue/reactivity-transform ([d70fd8d]([ref]))
* **reactivity-transform:** support $-shorthands for all ref-creating APIs ([179fc05]([ref]))
* **reactivity-transform:** support optionally importing macros ([fbd0fe9]([ref]))
* **reactivity-transform:** use toRef() for $() destructure codegen ([93ba6b9]([ref]))
* **reactivity:** support default value in toRef() ([2db9c90]([ref]))
* **sfc-playground:** add github link ([[ref]]([ref])) ([9ac0dde]([ref]))
* **sfc-playground:** prevent ctrl+s default behavior ([[ref]]([ref])) ([b027507]([ref]))
* support ref in v-for, remove compat deprecation warnings ([41c18ef]([ref]))



## [3.2.24]([ref]) (2021-12-06)


### Bug Fixes

* **compat:** maintain compatConfig option in legacy functional comp ([[ref]]([ref])) ([ee97cf5]([ref]))
* **compiler-dom:** avoid bailing stringification on setup const bindings ([29beda7]([ref]))
* **compiler-sfc:** make asset url imports stringifiable ([87c73e9]([ref]))
* **package:** ensure ref-macros export is recognized by vue-tsc ([[ref]]([ref])) ([f855269]([ref]))
* **runtime-core:** handle initial undefined attrs ([[ref]]([ref])) ([6d887aa]([ref])), closes [[ref]]([ref])
* **types/reactivity:** export ShallowRef type ([[ref]]([ref])) ([523b4b7]([ref])), closes [[ref]]([ref])


### Features

* **types/script-setup:** add generic type to defineExpose ([[ref]]([ref])) ([34985fe]([ref]))



## [3.2.23]([ref]) (2021-11-26)


### Bug Fixes

* **reactivity:** retain readonly proxies when setting as reactive property ([d145128]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix component public instance has check for accessed non-existent properties ([aac0466]([ref])), closes [[ref]]([ref])
* **runtime-core:** handle error in async KeepAlive hooks ([[ref]]([ref])) ([820a143]([ref]))
* **runtime-dom:** fix option element value patching edge case ([[ref]]([ref])) ([89b2f92]([ref])), closes [[ref]]([ref])
* **runtime-dom:** patchDOMProps should not set _value if element is custom element ([[ref]]([ref])) ([1701bf3]([ref]))
* **types:** export ref-macros.d.ts ([1245709]([ref]))
* **types:** fix propType<any> type inference ([[ref]]([ref])) ([3c449cd]([ref])), closes [[ref]]([ref])
* **types:** scrip-setup+ts: ensure proper handling of `null` as default prop value. ([[ref]]([ref])) ([f2d2d7b]([ref])), closes [[ref]]([ref])


### Features

* **compiler-sfc:** export resolveTemplateUsageCheckString for HMR plugin use ([[ref]]([ref])) ([c61baac]([ref]))
* **compiler-sfc:** expose properties for more accurate HMR ([68c45e7]([ref])), closes [[ref]]([ref]) [[ref]]([ref])



## [3.2.22]([ref]) (2021-11-15)


### Bug Fixes

* **compiler-sfc:** add type for props include Function in prod mode ([[ref]]([ref])) ([9c42a1e]([ref]))
* **compiler-sfc:** add type for props's properties in prod mode ([[ref]]([ref])) ([090df08]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** externalRE support automatic http/https prefix url pattern ([[ref]]([ref])) ([574070f]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix expose codegen edge case ([[ref]]([ref])) ([31fd590]([ref])), closes [[ref]]([ref])
* **devtool:** improve devtools late injection browser env detection ([[ref]]([ref])) ([fa2237f]([ref]))
* **runtime-core:** improve dedupe listeners when attr fallthrough ([[ref]]([ref])) ([b4eb7e3]([ref])), closes [[ref]]([ref])
* **types/sfc:** fix withDefaults type inference when using union types ([[ref]]([ref])) ([04e5835]([ref]))



## [3.2.21]([ref]) (2021-11-02)


### Bug Fixes

* **custom-element:** fix custom element props access on initial render ([4b7f76e]([ref])), closes [[ref]]([ref])
* **custom-element:** fix initial attr type casting for programmtically created elements ([3ca8317]([ref])), closes [[ref]]([ref])
* **devtools:** avoid open handle in non-browser env ([6916d72]([ref])), closes [[ref]]([ref])
* **devtools:** fix memory leak when devtools is not installed ([[ref]]([ref])) ([6b32f0d]([ref])), closes [[ref]]([ref])
* **runtime-core:** add `v-memo` to built-in directives check ([[ref]]([ref])) ([5eb7263]([ref]))
* **runtime-dom:** fix behavior regression for v-show + style display binding ([3f38d59]([ref])), closes [[ref]]([ref])
* **types:** fix ref unwrapping type inference for nested shallowReactive & shallowRef ([20a3615]([ref])), closes [[ref]]([ref])



## [3.2.20]([ref]) (2021-10-08)


### Bug Fixes

* **compiler-sfc:** fix props codegen w/ leading import ([d4c04e9]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support runtime Enum in normal script ([[ref]]([ref])) ([f66d456]([ref]))
* **devtools:** clear devtools buffer after timeout ([f4639e0]([ref])), closes [[ref]]([ref])
* **hmr:** fix hmr for components with no active instance yet ([9e3d773]([ref])), closes [[ref]]([ref])
* **types:** ensure that DeepReadonly handles Ref type properly ([[ref]]([ref])) ([ed0071a]([ref]))
* **types:** make `toRef` return correct type(fix [[ref]]([ref])) ([[ref]]([ref])) ([925bc34]([ref]))


### Features

* **compiler-sfc:** `<script setup>` defineProps destructure transform ([[ref]]([ref])) ([467e113]([ref]))



## [3.2.19]([ref]) (2021-09-25)


### Bug Fixes

* **compiler-core:** should treat attribute key as expression ([[ref]]([ref])) ([7aa0ea0]([ref]))
* **server-renderer:** respect compilerOptions during runtime template compilation ([[ref]]([ref])) ([50d9d34]([ref]))



## [3.2.18]([ref]) (2021-09-24)



## [3.2.17]([ref]) (2021-09-24)


### Bug Fixes

* **build:** avoid importing @babel/parser in esm-bundler build ([fc85ad2]([ref])), closes [[ref]]([ref])



## [3.2.16]([ref]) (2021-09-23)


### Bug Fixes

* **ssr:** fix ssr runtime helper import in module mode ([8e05b7f]([ref]))



## [3.2.15]([ref]) (2021-09-23)


### Bug Fixes

* **compiler-ssr:** import ssr helpers from updated path ([d74f21a]([ref]))



## [3.2.14]([ref]) (2021-09-22)


### Bug Fixes

* **compiler-core:** generate TS-cast safe assignment code for v-model ([686d014]([ref])), closes [[ref]]([ref])
* **compiler-core:** more robust member expression check in Node ([6257ade]([ref]))
* **compiler-sfc:** fix local var access check for bindings in normal script ([6d6cc90]([ref])), closes [[ref]]([ref])
* **devtools:** fix prod devtools detection + handle late devtools hook injection ([[ref]]([ref])) ([2476eaa]([ref]))



## [3.2.13]([ref]) (2021-09-21)


### Bug Fixes

* **compiler-core:** add check when v-else-if is behind v-else ([[ref]]([ref])) ([5addef8]([ref]))
* **compiler-core:** dedupe renderSlot's default props ([[ref]]([ref])) ([0448125]([ref]))
* **compiler-core:** ensure hoisted scopeId code can be treeshaken ([cb2d7c0]([ref]))
* **compiler-core:** more robust member expression check when running in node ([d23fde3]([ref])), closes [[ref]]([ref])
* **compiler-core:** only merge true handlers ([[ref]]([ref])) ([d8a36d0]([ref]))
* **compiler-core:** support ts syntax in expressions when isTS is true ([0dc521b]([ref]))
* **compiler-dom:** fix transition children check for whitespace nodes ([ed6470c]([ref])), closes [[ref]]([ref])
* **hydration:** ensure hydrated event listeners have bound instance ([[ref]]([ref])) ([58b1fa5]([ref])), closes [[ref]]([ref])
* **runtime-core:** return the exposeProxy from mount ([[ref]]([ref])) ([5aa4255]([ref]))
* **types:** incorrect type inference of array ([[ref]]([ref])) ([140f089]([ref]))
* **watch:** remove redundant parameter default value ([[ref]]([ref])) ([11a2098]([ref]))


### Features

* **compiler-sfc:** allow disabling sourcemap when not needed ([585615b]([ref]))



## [3.2.12]([ref]) (2021-09-17)


### Bug Fixes

* **compile-sfc:**  add symbol judge in prop type checks. ([[ref]]([ref])) ([fcd5422]([ref])), closes [[ref]]([ref])
* **compiler-core:** v-on inline async function expression handler ([[ref]]([ref])) ([fc968d6]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix TLA codegen semicolon insertion ([39cebf5]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** handle empty strings during template usage analysis of setup bindings ([[ref]]([ref])) ([bdb1a79]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** properly analyze destructured bindings with dynamic keys ([a6e5f82]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** properly reuse hoisted asset imports ([06c5bf5]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** register exported bindings in normal script when using script setup ([[ref]]([ref])) ([8055445]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support nested await statements ([[ref]]([ref])) ([ae942cd]([ref])), closes [[ref]]([ref])
* **compiler-ssr:** handle v-memo in ssr compilation ([dd9a276]([ref]))
* **compiler:** fix template ref codegen for setup-maybe-ref binding types ([[ref]]([ref])) ([f29d061]([ref])), closes [[ref]]([ref])
* **custom-elements:** fix number prop casting ([0cfa211]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **runtime-core:** avoid script setup bindings overwriting reserved ctx properties ([[ref]]([ref])) ([14fcced]([ref]))
* **suspense:** fix suspense slot inside deoptimized slot call ([141a5e1]([ref])), closes [[ref]]([ref])



## [3.2.11]([ref]) (2021-09-08)


### Bug Fixes

* **hmr:** handle possible duplicate component definitions with same id ([aa8908a]([ref]))



## [3.2.10]([ref]) (2021-09-07)


### Bug Fixes

* **build:** build vue-compat in default exports mode ([[ref]]([ref])) ([7575733]([ref]))
* **compiler-core:** avoid runtime dependency on @babel/types ([1045590]([ref])), closes [[ref]]([ref])
* **compiler-core:** pick last char when dynamic directive doesn't close ([[ref]]([ref])) ([5d262e0]([ref]))
* **compiler:** condense whitespaces in static class attributes ([[ref]]([ref])) ([b8653d3]([ref])), closes [[ref]]([ref])
* **runtime-dom:** style patching should always preserve v-show display property ([d534515]([ref])), closes [[ref]]([ref])
* **type:** fix prop type infer ([[ref]]([ref])) ([4178d5d]([ref])), closes [[ref]]([ref])



## [3.2.9]([ref]) (2021-09-05)


### Bug Fixes

* **compile-sfc:** generate setup prop type format error ([[ref]]([ref])) ([e6fe751]([ref])), closes [[ref]]([ref])
* **compile-sfc:** support  `Date` prop type with defineProps ([[ref]]([ref])) ([fac9a29]([ref]))
* **compiler-sfc:** fix script setup ref assignment codegen edge case ([[ref]]([ref])) ([5594643]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** support using declared interface in normal script with defineProps() ([[ref]]([ref])) ([14d6518]([ref])), closes [[ref]]([ref])
* **ref-transform:** not transform the prototype attributes. ([[ref]]([ref])) ([0178f4e]([ref])), closes [[ref]]([ref])
* **types/ref-transform:** fix $$() type ([5852cc8]([ref]))
* **types:** fix ref macro types ([815bfcf]([ref])), closes [[ref]]([ref])



## [3.2.8]([ref]) (2021-09-02)


### Bug Fixes

* **compiler-sfc:** ensure script setup generates type-valid ts output ([bacb201]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** generate matching prop types when withDefaults is used ([[ref]]([ref])) ([8580796]([ref])), closes [[ref]]([ref])
* **compiler:** generate function ref for script setup if inline is true. ([[ref]]([ref])) ([4cd282b]([ref]))
* **compiler:** report invalid directive name error ([[ref]]([ref])) ([[ref]]([ref])) ([c00925e]([ref]))
* **types:** include ref-macros.d.ts in npm dist files ([d7f1b77]([ref])), closes [[ref]]([ref])



## [3.2.7]([ref]) (2021-09-01)


### Bug Fixes

* **compiler-core:** remove no longer necessary withScopeId import in generated code ([935b4e2]([ref]))
* **compiler-sfc:** ensure script setup lang=ts output is tree-shakable ([b89ff92]([ref]))
* **compiler:** only generate non-static ref for script setup if the binding exists ([3628991]([ref])), closes [[ref]]([ref])
* **ref-transform:** should transform $ref when used with generic arguments ([[ref]]([ref])) ([33cf6c8]([ref])), closes [[ref]]([ref])
* **runtime-core:** properly merge unmounted and beforeUnmount options ([[ref]]([ref])) ([741d3b3]([ref]))
* **suspense:** misusing DOM Comment element constructor as a vnode type ([[ref]]([ref])) ([ef5b731]([ref]))



## [3.2.6]([ref]) (2021-08-24)


### Bug Fixes

* **build:** avoid imports to @babel/types in client build of compiler-core ([4c468eb]([ref]))



## [3.2.5]([ref]) (2021-08-24)


### Bug Fixes

* **compiler-core:** fix duplicated component identifier for names with non-ascii chars ([[ref]]([ref])) ([3282750]([ref])), closes [[ref]]([ref])
* **compiler-sfc:**   fix 'export default' rewrite with extra whitespaces ([[ref]]([ref])) ([4792ebd]([ref]))
* **compiler-sfc:** fix `<script>` and `<script setup>` co-usage ordering edge case ([[ref]]([ref])) ([9826382]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
* **compiler-sfc:** should also expose regular script block bindings when `<script setup>` is used ([872b3f7]([ref])), closes [[ref]]([ref])
* **types:** improve the type of createElementBlock ([[ref]]([ref])) ([ebd0bac]([ref])), closes [[ref]]([ref])


### Features

* **experimental:** expose ref macro types using separate d.ts file ([b408451]([ref]))
* **experimental:** shouldTransform for ref-transform ([e565831]([ref]))
* **experimental:** standalone ref transform ([db8dc75]([ref]))
* **experimental:** support ref transform for sfc normal `<script>` ([06051c4]([ref]))
* **ref-transform:** auto infer parser plugins ([6453359]([ref]))



## [3.2.4]([ref]) (2021-08-17)


### Bug Fixes

* **compiler-sfc:** fix import usage check for lowercase imported components ([57f1081]([ref])), closes [[ref]]([ref])
* **runtime-core:** ensure consistent arguments for template and render function slot usage ([644971e]([ref])), closes [[ref]]([ref])
* **runtime-core:** fix child component double update on props change ([c1f564e]([ref])), closes [[ref]]([ref])


### Reverts

* Revert "chore: add missing space in warning message ([ref]) [ci skip]" ([951fbb1]([ref])), closes [[ref]]([ref])



## [3.2.3]([ref]) (2021-08-16)


### Bug Fixes

* **compiler-core:** fix hoisting logic for elements with cached handlers + other bindings ([a6c1db2]([ref])), closes [[ref]]([ref])
* **compiler-core:** fix style binding edge case ([[ref]]([ref])) ([092bdcd]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** bail on import usage check when template has custom lang ([aae3725]([ref])), closes [[ref]]([ref])
* **compiler-sfc:** fix import usage check in template strings in expressions ([f855ccb]([ref])), closes [[ref]]([ref])
* **defineProps:** defineProps generates unnecessary array of same types ([[ref]]([ref])) ([ad66295]([ref])), closes [[ref]]([ref])
* **runtime-core:** patchChildren first in patchElement ([[ref]]([ref])) ([5b3f1e8]([ref]))
* **runtime-core:** vnode hooks should not be called on async wrapper ([[ref]]([ref])) ([cd2d984]([ref])), closes [[ref]]([ref])
* **runtime-dom:** consistently remove boolean attributes for falsy values ([[ref]]([ref])) ([620a69b]([ref]))
* **shared:** fix toDisplayString on object with null prototype ([[ref]]([ref])) ([42a334e]([ref])), closes [[ref]]([ref])
* **types:** fix tsx ref component instance type ([[ref]]([ref])) ([84d4357]([ref]))



## [3.2.2]([ref]) (2021-08-11)


### Bug Fixes

* **runtime-dom:** patch `textContent` on svg properly ([[ref]]([ref])) ([e7b0a9d]([ref])), closes [[ref]]([ref])
* **server-renderer:** pipeToWebWritable CF worker compat ([2224610]([ref])), closes [[ref]]([ref])
* **types:** allow symbol in JSX ReservedProps.key ([[ref]]([ref])) ([6e5801f]([ref]))
* **types:** fix forceUpdate type ([[ref]]([ref])) ([380608b]([ref]))
* **types:** fix tsx emit-mapped handler return type ([[ref]]([ref])) ([1ce34e2]([ref])), closes [[ref]]([ref])


### Features

* **sfc:** support $shallowRef ref sugar ([00b76d3]([ref]))



## [3.2.1]([ref]) (2021-08-09)


### Bug Fixes

* **compiler-sfc:** fix import usage check for last expression ([1e1682f]([ref]))



# [3.2.0]([ref]) (2021-08-09)

### Compatibility Notes

This release contains no public API breakage. However, there are a few compatibility related notes:

- Due to usage of new runtime helpers, code generated by the template compiler in >= 3.2 will not be compatible with runtime < 3.2.

  This only affects cases where there is a version mismatch between the compiler and the runtime. The most common case is libraries that ship pre-compiled Vue components. If you are a library author and ship code pre-compiled by Vue >= 3.2, your library will be only compatible Vue >= 3.2.

- This release ships TypeScript typings that rely on [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) and requires TS >= 4.1.

### Features

#### SFC

- remove experimental status of `<script setup>` ([27104ea]([ref])) ([Docs](https://v3.vuejs.org/api/sfc-script-setup.html)) ([RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0040-script-setup.md))
- remove experimental status for sfc `<style>` v-bind ([3b38c9a]([ref])) ([Docs](https://v3.vuejs.org/api/sfc-style.html#state-driven-dynamic-css)) ([RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0043-sfc-style-variables.md))
- support non-explicit type imports in `<script setup>` by avoiding exposing unused imports to template during dev ([5a3ccfd]([ref])), closes [[ref]]([ref])
- support namespaced component tags when using `<script setup>` ([e5a4412]([ref]))
- **(experimental)** new ref sugar ([562bddb]([ref])) ([RFC]([ref]))

#### Custom Elements

- `defineCustomElement` ([8610e1c]([ref])) ([Docs](https://v3.vuejs.org/guide/web-components.html))

#### Reactivity

- new `effectScope` API ([[ref]]([ref])) ([f5617fc]([ref])) ([RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0041-reactivity-effect-scope.md))
- support `onTrack/onTrigger` debug options for `computed` ([5cea9a1]([ref]))

#### SSR

- **server-renderer:** decouple esm build from Node + improve stream API ([0867222]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref]) ([Docs](https://code.example.com/vuejs/core/tree/main/packages/server-renderer#readme))

#### Generic

- New `v-memo` directive ([3b64508]([ref])) ([Docs](https://v3.vuejs.org/api/directives.html#v-memo))
- support `v-bind` .prop & .attr modifiers ([1c7d737]([ref])) ([Docs](https://v3.vuejs.org/api/directives.html#v-bind))
- add `watchPostEffect` API ([42ace95]([ref])) ([Docs](https://v3.vuejs.org/api/computed-watch-api.html#watchposteffect))
- add `watchSyncEffect` API ([d87d059]([ref])) ([Docs](https://v3.vuejs.org/api/computed-watch-api.html#watchsynceffect))
- unwrap refs in toDisplayString ([f994b97]([ref]))
- allow `compilerOptions.comments` to affect comment inclusion in dev ([[ref]]([ref])) ([dd0f9d1]([ref])), closes [[ref]]([ref]) [[ref]]([ref])

#### Types

- map declared emits to onXXX props in inferred prop types ([[ref]]([ref])) ([69344ff]([ref]))

### Performance Improvements

- **reactivity:** improve reactive effect memory usage ([[ref]]([ref])) ([87f69fd]([ref])), closes [[ref]]([ref])
- **reactivity:** ref-specific track/trigger and miscellaneous optimizations ([[ref]]([ref])) ([6431040]([ref]))
- **reactivity:** use bitwise dep markers to optimize re-tracking ([[ref]]([ref])) ([6cf2377]([ref]))
- **compiler-core/runtime-core:** improve VNode creation performance with compiler hints ([[ref]]([ref])) ([ceff899]([ref]))
- **compiler-core:** also hoist all-static children array ([b7ea7c1]([ref]))
- **compiler-core:** hoist dynamic props lists ([02339b6]([ref]))
- **compiler-sfc:** ignore empty blocks ([[ref]]([ref])) ([b771fdb]([ref]))

### Bug Fixes

Please refer to changelogs of previous beta releases for bug fixes included in this release.

# [3.2.0-beta.8]([ref]) (2021-08-07)

### Bug Fixes

- **compiler-core:** detected forwarded slots in nested components ([[ref]]([ref])) ([abb3a81]([ref])), closes [[ref]]([ref])
- **compiler-sfc:** fix ref sugar rewrite for identifiers in ts casting expressions ([865b84b]([ref])), closes [[ref]]([ref])
- **core:** typing of key in VNodeProps ([[ref]]([ref])) ([d045055]([ref])), closes [[ref]]([ref])
- **runtime-core:** component effect scopes should be detached ([6aa871e]([ref]))
- **runtime-dom:** fix shadowRoot instanceof check in unsupported browsers ([[ref]]([ref])) ([bc7dd93]([ref]))
- **types:** remove explicit return type annotation requirement for `this` inference in computed options ([[ref]]([ref])) ([d3d5ad2]([ref]))
- **v-memo:** ensure track block when returning cached vnode ([[ref]]([ref])) ([a211e27]([ref])), closes [[ref]]([ref])
- **v-memo:** should work on v-for with constant expression ([[ref]]([ref])) ([3b60358]([ref])), closes [[ref]]([ref])

### Features

- **runtime-dom:** support async component in defineCustomElement ([c421fb9]([ref])), closes [[ref]]([ref])

# [3.2.0-beta.7]([ref]) (2021-07-29)

### Bug Fixes

- **reactivity:** dereference nested effect scopes on manual stop ([1867591]([ref]))
- **sfc/style-vars:** improve ignore style variable bindings in comments ([[ref]]([ref])) ([771635b]([ref]))
- **shared:** support custom .toString() in text interpolation again ([[ref]]([ref])) ([9d5fd33]([ref])), closes [[ref]]([ref])
- **suspense:** fix dynamicChildren tracking when suspense root is a block itself ([51ee84f]([ref])), closes [[ref]]([ref]) [[ref]]([ref])

### Features

- **server-renderer:** decouple esm build from Node + improve stream API ([0867222]([ref])), closes [[ref]]([ref]) [[ref]]([ref]) [[ref]]([ref])
- **sfc:** remove experimental status for sfc style v-bind ([3b38c9a]([ref]))

# [3.2.0-beta.6]([ref]) (2021-07-27)

### Bug Fixes

- **inject:** should auto unwrap injected refs ([561e210]([ref])), closes [[ref]]([ref])
- **runtime-core:** expose ssrUtils in esm-bundler build ([ee4cbae]([ref])), closes [[ref]]([ref])
- **sfc/style-vars:** should ignore style variable bindings in comments ([[ref]]([ref])) ([3a75d5d]([ref])), closes [[ref]]([ref])

### Features

- unwrap refs in toDisplayString ([f994b97]([ref]))

# [3.2.0-beta.5]([ref]) (2021-07-23)

### Bug Fixes

- **hmr:** fix custom elements hmr edge cases ([bff4ea7]([ref]))
- **hmr:** fix hmr when global mixins are used ([db3f57a]([ref])), closes [[ref]]([ref])
- **types:** fix types for readonly ref ([2581cfb]([ref])), closes [[ref]]([ref])
- **v-model:** avoid resetting value of in-focus & lazy input ([ac74e1d]([ref])), closes [[ref]]([ref])

### Features

- **compiler-sfc:** avoid exposing imports not used in template ([5a3ccfd]([ref])), closes [[ref]]([ref])
- **runtime-dom:** hmr for custom elements ([7a7e1d8]([ref]))
- **runtime-dom:** support passing initial props to custom element constructor ([5b76843]([ref]))
- **runtime-dom:** support specifying shadow dom styles in defineCustomElement ([a7fa4ac]([ref]))

# [3.2.0-beta.4]([ref]) (2021-07-21)

### Bug Fixes

- **runtime-core:** ensure setupContext.attrs reactivity when used in child slots ([8560005]([ref])), closes [[ref]]([ref])
- **runtime-dom:** defer setting value ([ff0c810]([ref])), closes [[ref]]([ref]) [[ref]]([ref])

### Performance Improvements

- skip patch on same vnode ([d13774b]([ref]))

# [3.2.0-beta.3]([ref]) (2021-07-20)

### Bug Fixes

- **reactivity:** revert computed scheduler change ([33c2fbf]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix v-bind class/style merging regression ([2bdee50]([ref])), closes [[ref]]([ref])
- **sfc-playground:** Transform named default exports without altering scope ([[ref]]([ref])) ([acb2a4d]([ref]))
- **watch:** ensure watchers respect detached scope ([bc7f976]([ref])), closes [[ref]]([ref])

### Features

- **reactivity:** deferredComputed ([14ca881]([ref]))
- **runtime-core:** watchSyncEffect ([d87d059]([ref]))

# [3.2.0-beta.2]([ref]) (2021-07-19)

### Bug Fixes

- **compiler-core:** fix self-closing tags with v-pre ([a21ca3d]([ref]))
- **compiler-sfc:** defineProps infer TSParenthesizedType ([[ref]]([ref])) ([f7607d3]([ref]))
- **compiler-sfc:** expose correct range for empty blocks ([b274b08]([ref]))
- **compiler-sfc:** fix whitespace preservation when block contains single self-closing tag ([ec6abe8]([ref]))
- **compiler-sfc:** support const enum ([93a950d]([ref]))
- **reactivity:** computed should not trigger scheduler if stopped ([6eb47f0]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix null type in required + multi-type prop declarations ([bbf6ca9]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **scheduler:** fix insertion for id-less job ([d810a1a]([ref])), closes [[ref]]([ref])
- **shared:** normalizeStyle should handle strings ([a8c3a8a]([ref])), closes [[ref]]([ref])
- **ssr:** update initial old value to watch callback in ssr usage ([[ref]]([ref])) ([20b6619]([ref]))
- **v-model:** properly detect input type=number ([3056e9b]([ref])), closes [[ref]]([ref])

### Features

- **compiler:** allow 'comments' option to affect comment inclusion in dev ([[ref]]([ref])) ([dd0f9d1]([ref])), closes [[ref]]([ref]) [[ref]]([ref])
- **compiler-sfc:** add ignoreEmpty option for sfc parse method ([8dbecfc]([ref]))
- **types:** map declared emits to onXXX props in inferred prop types ([[ref]]([ref])) ([69344ff]([ref]))

### Performance Improvements

- **compiler-sfc:** ignore empty blocks ([[ref]]([ref])) ([b771fdb]([ref]))

# [3.2.0-beta.1]([ref]) (2021-07-16)

### Bug Fixes

- **sfc/style-vars:** properly re-apply style vars on component root elements change ([49dc2dd]([ref])), closes [[ref]]([ref])
- ensure customElements API ssr compatibility ([de32cfa]([ref])), closes [[ref]]([ref])
- **runtime-core:** fix default shapeFlag for fragments ([2a310df]([ref]))
- ignore .prop/.attr modifiers in ssr ([29732c2]([ref]))

### Code Refactoring

- remove deprecated scopeId codegen ([f596e00]([ref]))

### Features

- **sfc:** (experimental) new ref sugar ([562bddb]([ref]))
- **sfc:** support namespaced component tags when using `<script setup>` ([e5a4412]([ref]))
- custom element reflection, casting and edge cases ([00f0b3c]([ref]))
- remove experimental status of `<script setup>` ([27104ea]([ref]))
- support v-bind .prop & .attr modifiers ([1c7d737]([ref]))
- **runtime-dom:** defineCustomElement ([8610e1c]([ref]))
- v-memo ([3b64508]([ref]))
- watchPostEffect ([42ace95]([ref]))
- **reactivity:** new effectScope API ([[ref]]([ref])) ([f5617fc]([ref]))
- **reactivity:** support onTrack/onTrigger debug options for computed ([5cea9a1]([ref]))

### Performance Improvements

- also hoist all-static children array ([b7ea7c1]([ref]))
- hoist dynamic props lists ([02339b6]([ref]))
- **reactivity:** avoid triggering re-render if computed value did not change ([ebaac9a]([ref]))
- **reactivity:** improve reactive effect memory usage ([[ref]]([ref])) ([87f69fd]([ref])), closes [[ref]]([ref])
- **reactivity:** ref-specific track/trigger and miscellaneous optimizations ([[ref]]([ref])) ([6431040]([ref]))
- **reactivity:** use bitwise dep markers to optimize re-tracking ([[ref]]([ref])) ([6cf2377]([ref]))
- improve VNode creation performance with compiler hints ([[ref]]([ref])) ([ceff899]([ref]))

### BREAKING CHANGES

- Output of SFC using `<style scoped>` generated by 3.2+
  will be incompatible w/ runtime <3.2.
