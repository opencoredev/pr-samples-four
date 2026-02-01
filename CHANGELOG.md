# 3.8.1

[diff]([ref])

#### Include available `printers` in plugin type declarations ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
import * as prettierPluginEstree from "prettier/plugins/estree";

// Prettier 3.8.0
// Property 'printers' does not exist on type 'typeof import("prettier/plugins/estree")'. ts(2339)
prettierPluginEstree.printers.estree; //=> any

// Prettier 3.8.1
prettierPluginEstree.printers.estree; //=> Printer
prettierPluginEstree.printers["estree-json"]; //=> Printer
```

# 3.8.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2026/01/14/3.8.0)

# 3.7.4

[diff]([ref])

#### LWC: Avoid quote around interpolations ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```html
<!-- Input -->
<div foo={bar}>   </div>

<!-- Prettier 3.7.3 (--embedded-language-formatting off) -->
<div foo="{bar}"></div>

<!-- Prettier 3.7.4 (--embedded-language-formatting off) -->
<div foo={bar}></div>
```

#### TypeScript: Fix comment inside union type gets duplicated ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
type Foo = (/** comment */ a | b) | c;

// Prettier 3.7.3
type Foo = /** comment */ (/** comment */ a | b) | c;

// Prettier 3.7.4
type Foo = /** comment */ (a | b) | c;
```

#### TypeScript: Fix unstable comment print in union type comments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
type X = (A | B) & (
  // comment
  A | B
);

// Prettier 3.7.3 (first format)
type X = (A | B) &
  (// comment
  A | B);

// Prettier 3.7.3 (second format)
type X = (
  | A
  | B // comment
) &
  (A | B);

// Prettier 3.7.4
type X = (A | B) &
  // comment
  (A | B);
```

# 3.7.3

[diff]([ref])

#### API: Fix `prettier.getFileInfo()` change that breaks VSCode extension ([[ref]]([ref]) by a contributor)

An internal refactor accidentally broke the VSCode extension plugin loading.

# 3.7.2

[diff]([ref])

#### JavaScript: Fix string print when switching quotes ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
console.log("A descriptor\\'s .kind must be \"method\" or \"field\".")

// Prettier 3.7.1
console.log('A descriptor\\'s .kind must be "method" or "field".');

// Prettier 3.7.2
console.log('A descriptor\\\'s .kind must be "method" or "field".');
```

#### JavaScript: Preserve quote for embedded HTML attribute values ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
const html = /* HTML */ ` <div class="${styles.banner}"></div> `;

// Prettier 3.7.1
const html = /* HTML */ ` <div class=${styles.banner}></div> `;

// Prettier 3.7.2
const html = /* HTML */ ` <div class="${styles.banner}"></div> `;
```

#### TypeScript: Fix comment in empty type literal ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
export type XXX = {
  // tbd
};

// Prettier 3.7.1
export type XXX = { // tbd };

// Prettier 3.7.2
export type XXX = {
  // tbd
};
```

# 3.7.1

[diff]([ref])

#### API: Fix performance regression in doc printer ([[ref]]([ref]) by a contributor)

Prettier 3.7.0 can be very slow when formatting big files, the regression has been fixed.

# 3.7.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2025/11/27/3.7.0)

# 3.6.2

[diff]([ref])

#### Markdown: Add missing blank line around code block ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
````md
<!-- Input -->
1. Some text, and code block below, with newline after code block

   ```yaml
   ---
   foo: bar
   ```

   1. Another
   2. List

<!-- Prettier 3.6.1 -->
1. Some text, and code block below, with newline after code block

   ```yaml
   ---
   foo: bar
   ```
   1. Another
   2. List

<!-- Prettier 3.6.2 -->
1. Some text, and code block below, with newline after code block

   ```yaml
   ---
   foo: bar
   ```

   1. Another
   2. List
````

# 3.6.1

[diff]([ref])

#### TypeScript: Allow const without initializer ([[ref]]([ref]), [[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
export const version: string;

// Prettier 3.6.0 (--parser=babel-ts)
SyntaxError: Unexpected token (1:21)
> 1 | export const version: string;
    |                     ^

// Prettier 3.6.0 (--parser=oxc-ts)
SyntaxError: Missing initializer in const declaration (1:14)
> 1 | export const version: string;
    |              ^^^^^^^^^^^^^^^

// Prettier 3.6.1
export const version: string;
```

#### Miscellaneous: Avoid closing files multiple times ([[ref]]([ref]) by a contributor)

When reading a file to infer the interpreter from a shebang, we use the
`n-readlines` library to read the first line in order to get the shebang.

This library closes files when it reaches EOF, and we later try close the same
files again. We now close files only if `n-readlines` did not already close
them.

# 3.6.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2025/06/23/3.6.0)

# 3.5.3

[diff]([ref])

#### Flow: Fix missing parentheses in `ConditionalTypeAnnotation` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
type T<U> = 'a' | ('b' extends U ? 'c' : empty);
type T<U> = 'a' & ('b' extends U ? 'c' : empty);

// Prettier 3.5.2
type T<U> = "a" | "b" extends U ? "c" : empty;
type T<U> = "a" & "b" extends U ? "c" : empty;

// Prettier 3.5.3
type T<U> = "a" | ("b" extends U ? "c" : empty);
type T<U> = "a" & ("b" extends U ? "c" : empty);
```

# 3.5.2

[diff]([ref])

#### Remove `module-sync` condition ([[ref]]([ref]) by a contributor)

In Prettier 3.5.0, [we added `module-sync` condition to `package.json`](https://prettier.io/blog/2025/02/09/3.5.0#use-esm-entrypoint-for-requireesm-16958-by-tats-u), so that `require("prettier")` can use ESM version, but turns out it doesn't work if CommonJS and ESM plugins both imports builtin plugins. To solve this problem, we decide simply remove the `module-sync` condition, so `require("prettier")` will still use the CommonJS version, we'll revisit until `require(ESM)` feature is more stable.

# 3.5.1

[diff]([ref])

#### Fix CLI crash when cache for old version exists ([[ref]]([ref]) by a contributor)

Prettier 3.5 uses a different cache format than previous versions, Prettier 3.5.0 crashes when reading existing cache file, Prettier 3.5.1 fixed the problem.

#### Support dockercompose and github-actions-workflow in VSCode ([[ref]]([ref]) by a contributor)

Prettier now supports the `dockercompose` and `github-actions-workflow` languages in Visual Studio Code.

# 3.5.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2025/02/09/3.5.0.html)

# 3.4.2

[diff]([ref])

#### Treat U+30A0 & U+30FB in Katakana Block as CJK ([[ref]]([ref]) by a contributor)

Prettier doesn't treat U+30A0 & U+30FB as Japanese. U+30FB is commonly used in Japanese to represent the delimitation of first and last names of non-Japanese people or “and”. The following “C言語・C++・Go・Rust” means “C language & C++ & Go & Rust” in Japanese.

<!-- prettier-ignore -->
```md
<!-- Input (--prose-wrap=never) -->

C言
語
・
C++
・
Go
・
Rust

<!-- Prettier 3.4.1 -->
C言語・ C++ ・ Go ・ Rust

<!-- Prettier 3.4.2 -->
C言語・C++・Go・Rust
```

U+30A0 can be used as the replacement of the `-` in non-Japanese names (e.g. “Saint-Saëns” (Charles Camille Saint-Saëns) can be represented as “サン゠サーンス” in Japanese), but substituted by ASCII hyphen (U+002D) or U+FF1D (full width hyphen) in many cases (e.g. “サン=サーンス” or “サン＝サーンス”).

#### Fix comments print on class methods with decorators ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
class A {
  @decorator
  /** 
   * The method description
   *
  */
  async method(foo: Foo, bar: Bar) {
    console.log(foo);
  }
}

// Prettier 3.4.1
class A {
  @decorator
  async /**
   * The method description
   *
   */
  method(foo: Foo, bar: Bar) {
    console.log(foo);
  }
}

// Prettier 3.4.2
class A {
  @decorator
  /**
   * The method description
   *
   */
  async method(foo: Foo, bar: Bar) {
    console.log(foo);
  }
}
```

#### Fix non-idempotent formatting ([[ref]]([ref]) by a contributor)

This bug fix is not language-specific. You may see similar change in any languages. This fixes regression in 3.4.0 so change caused by it should yield same formatting as 3.3.3.

<!-- prettier-ignore -->
```jsx
// Input
<div>
  foo
  <span>longlonglonglonglonglonglonglonglonglonglonglonglonglonglongl foo</span>
  , abc
</div>;

// Prettier 3.4.1 (first)
<div>
  foo
  <span>
    longlonglonglonglonglonglonglonglonglonglonglonglonglonglongl foo
  </span>, abc
</div>;

// Prettier 3.4.1 (second)
<div>
  foo
  <span>longlonglonglonglonglonglonglonglonglonglonglonglonglonglongl foo</span>
  , abc
</div>;

// Prettier 3.4.2
<div>
  foo
  <span>longlonglonglonglonglonglonglonglonglonglonglonglonglonglongl foo</span>
  , abc
</div>;
```

# 3.4.1

[diff]([ref])

#### Remove unnecessary parentheses around assignment in `v-on` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```vue
<!-- Input -->
<template>
  <button @click="foo += 2">Click</button>
</template>

<!-- Prettier 3.4.0 -->
<template>
  <button @click="(foo += 2)">Click</button>
</template>

<!-- Prettier 3.4.1 -->
<template>
  <button @click="foo += 2">Click</button>
</template>
```

# 3.4.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2024/11/26/3.4.0.html)

# 3.3.3

[diff]([ref])

#### Add parentheses for nullish coalescing in ternary ([[ref]]([ref]) by a contributor)

This change adds clarity to operator precedence.

<!-- prettier-ignore -->
```js
// Input
foo ? bar ?? foo : baz;
foo ?? bar ? a : b;
a ? b : foo ?? bar;

// Prettier 3.3.2
foo ? bar ?? foo : baz;
foo ?? bar ? a : b;
a ? b : foo ?? bar;

// Prettier 3.3.3
foo ? (bar ?? foo) : baz;
(foo ?? bar) ? a : b;
a ? b : (foo ?? bar);
```

#### Add parentheses for decorator expressions ([[ref]]([ref]) by a contributor)

Prevent parentheses around member expressions or tagged template literals from being removed to follow the stricter parsing rules of TypeScript 5.5.

<!-- prettier-ignore -->
```ts
// Input
@(foo`tagged template`)
class X {}

// Prettier 3.3.2
@foo`tagged template`
class X {}

// Prettier 3.3.3
@(foo`tagged template`)
class X {}
```

#### Support `@let` declaration syntax ([[ref]]([ref]) by a contributor)

Adds support for Angular v18 `@let` declaration syntax.

Please see the following code example. The `@let` declaration allows you to define local variables within the template:

<!-- prettier-ignore -->
```html
@let name = 'Frodo';

<h1>Dashboard for {{name}}</h1>
Hello, {{name}}
```

For more details, please refer to the excellent blog post by the Angular Team: [Introducing a contributor in Angular](https://blog.angular.dev/introducing-let-in-angular-686f9f383f0f).

We also appreciate the Angular Team for kindly answering our questions to implement this feature.

# 3.3.2

[diff]([ref])

#### Fix handlebars path expressions starts with `@` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```hbs
{{! Input }}
<div>{{@x.y.z}}</div>

{{! Prettier 3.3.1 }}
<div>{{@x}}</div>

{{! Prettier 3.3.2 }}
<div>{{@x.y.z}}</div>
```

# 3.3.1

[diff]([ref])

#### Preserve empty lines in front matter ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```markdown
<!-- Input -->
---
foo:
  - bar1

  - bar2

  - bar3
---
Markdown

<!-- Prettier 3.3.0 -->

---
foo:
  - bar1
  - bar2
  - bar3
---

Markdown


<!-- Prettier 3.3.1 -->
---
foo:
  - bar1

  - bar2

  - bar3
---

Markdown
```

#### Preserve explicit language in front matter ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```markdown
<!-- Input -->
---yaml
title: Hello
slug: home
---

<!-- Prettier 3.3.0 -->
---
title: Hello
slug: home
---

<!-- Prettier 3.3.1 -->
---yaml
title: Hello
slug: home
---
```

#### Avoid line breaks in import attributes ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
import something from "./some-very-very-very-very-very-very-very-very-long-path.json" with { type: "json" };

// Prettier 3.3.0
import something from "./some-very-very-very-very-very-very-very-very-long-path.json" with { type:
  "json" };

// Prettier 3.3.1
import something from "./some-very-very-very-very-very-very-very-very-long-path.json" with { type: "json" };
```

# 3.3.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2024/06/01/3.3.0.html)

# 3.2.5

[diff]([ref])

#### Support Angular inline styles as single template literal ([[ref]]([ref]) by a contributor)

[Angular v17](https://blog.angular.io/introducing-angular-v17-4d7033312e4b) supports single string inline styles.

<!-- prettier-ignore -->
```ts
// Input
@Component({
  template: `<div>...</div>`,
  styles: `h1 { color: blue; }`,
})
export class AppComponent {}

// Prettier 3.2.4
@Component({
  template: `<div>...</div>`,
  styles: `h1 { color: blue; }`,
})
export class AppComponent {}

// Prettier 3.2.5
@Component({
  template: `<div>...</div>`,
  styles: `
    h1 {
      color: blue;
    }
  `,
})
export class AppComponent {}

```

#### Unexpected embedded formatting for Angular template ([[ref]]([ref]) by a contributor)

Computed template should not be considered as Angular component template

<!-- prettier-ignore -->
```ts
// Input
const template = "foobar";

@Component({
  [template]: `<h1>{{       hello }}</h1>`,
})
export class AppComponent {}

// Prettier 3.2.4
const template = "foobar";

@Component({
  [template]: `<h1>{{ hello }}</h1>`,
})
export class AppComponent {}

// Prettier 3.2.5
const template = "foobar";

@Component({
  [template]: `<h1>{{       hello }}</h1>`,
})
export class AppComponent {}
```

#### Use `"json"` parser for `tsconfig.json` by default ([[ref]]([ref]) by a contributor)

In [v3.2.0](https://prettier.io/blog/2024/01/12/3.2.0#new-jsonc-parser-added-15831httpsgithubcomprettierprettierpull15831-by-fiskerhttpsgithubcomfisker), we introduced `"jsonc"` parser which adds trailing comma **by default**.

When adding a new parser we also define how it will be used based on the [`linguist-languages`](https://www.npmjs.com/package/linguist-languages) data.

`tsconfig.json` is a special file used by [TypeScript](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html#using-tsconfigjson-or-jsconfigjson), it uses `.json` file extension, but it actually uses the [JSON with Comments](https://code.visualstudio.com/docs/languages/json#_json-with-comments) syntax. However, we found that there are many third-party tools not recognize it correctly because of the confusing `.json` file extension.

We decide to treat it as a JSON file for now to avoid the extra configuration step.

To keep using the `"jsonc"` parser for your `tsconfig.json` files, add the following to your `.prettierrc` file

```json
{
  "overrides": [
    {
      "files": ["tsconfig.json", "jsconfig.json"],
      "options": {
        "parser": "jsonc"
      }
    }
  ]
}
```

<!-- prettier-ignore -->
```
# Prettier 3.2.4
prettier --file-info tsconfig.json
{ "ignored": false, "inferredParser": "jsonc" }

# Prettier 3.2.5
prettier --file-info tsconfig.json
{ "ignored": false, "inferredParser": "json" }
```

# 3.2.4

[diff]([ref])

#### Fix incorrect parser inference ([[ref]]([ref]) by a contributor)

Files like `.eslintrc.json` were incorrectly formatted as JSONC files.

<!-- prettier-ignore -->
```jsx
// Input
prettier --file-info .eslintrc.json
{ "ignored": false, "inferredParser": "jsonc" }

// Prettier 3.2.4
prettier --file-info .eslintrc.json
{ "ignored": false, "inferredParser": "json" }
```

# 3.2.3

[diff]([ref])

#### Throw errors for invalid code ([[ref]]([ref]) by a contributor, a contributor, a contributor)

<!-- prettier-ignore -->
```ts
// Input
1++;

// Prettier 3.2.2
1++;

// Prettier 3.2.3
SyntaxError: Invalid left-hand side expression in unary operation (1:1)
> 1 | 1++;
    | ^
```

<!-- prettier-ignore -->
```ts
// Input
try {} catch (error = 1){}

// Prettier 3.2.2
try {
} catch (error) {}

// Prettier 3.2.3
SyntaxError: Catch clause variable cannot have an initializer. (1:23)
> 1 | try {} catch (error = 1){}
    |                       ^
```

#### Fix parser inference ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```console
// Prettier 3.2.2
prettier --file-info tsconfig.json
{ "ignored": false, "inferredParser": "json" }

// Prettier 3.2.3
prettier --file-info tsconfig.json
{ "ignored": false, "inferredParser": "jsonc" }
```

# 3.2.2

[diff]([ref])

#### Fix crash when parsing template literal CSS in a JSX style tag using a spread attribute ([[ref]]([ref]) by a contributor)

For example this code would crash before:

<!-- prettier-ignore -->
```jsx
<style {...spread}>{`.{}`}</style>
```

#### Fix formatting error on optional call expression and member chain ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
a(() => {}, c?.d());

// Prettier 3.2.1
TypeError: Cannot read properties of undefined (reading 'type')

// Prettier 3.2.2
a(() => {}, c?.d());
```

# 3.2.1

[diff]([ref])

#### Fix formatting error on member chain ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
test().test2().test2(thing?.something);

// Prettier 3.2.0
TypeError: Cannot read properties of undefined (reading 'type')

// Prettier 3.2.1
test().test2().test2(thing?.something);

```

# 3.2.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2024/01/12/3.2.0.html)

# 3.1.1

[diff]([ref])

#### Fix config file search ([[ref]]([ref]) by a contributor)

Previously, we start search for config files from the filePath as a directory, if it happened to be a directory and contains config file, it will be used by mistake.

```text
├─ .prettierrc
└─ test.js         (A directory)
  └─ .prettierrc
```

```js
// Prettier 3.1.0
await prettier.resolveConfigFile(new URL("./test.js", import.meta.url));
// <CWD>/test.js/.prettierrc

// Prettier 3.1.1
await prettier.resolveConfigFile(new URL("./test.js", import.meta.url));
// <CWD>/.prettierrc
```

#### Skip explicitly passed symbolic links with `--no-error-on-unmatched-pattern` ([[ref]]([ref]) by a contributor)

Since Prettier v3, we stopped following symbolic links, however in some use cases, the symbolic link patterns can't be filtered out, and there is no way to prevent Prettier from throwing errors.

In Prettier 3.1.1, you can use `--no-error-on-unmatched-pattern` to simply skip symbolic links.

#### Consistently use tabs in ternaries when `useTabs` is `true` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
aaaaaaaaaaaaaaa
	? bbbbbbbbbbbbbbbbbb
	: ccccccccccccccc
	  ? ddddddddddddddd
	  : eeeeeeeeeeeeeee
	    ? fffffffffffffff
	    : gggggggggggggggg;

// Prettier 3.1.0
aaaaaaaaaaaaaaa
	? bbbbbbbbbbbbbbbbbb
	: ccccccccccccccc
	  ? ddddddddddddddd
	  : eeeeeeeeeeeeeee
	    ? fffffffffffffff
	    : gggggggggggggggg;

// Prettier 3.1.1
aaaaaaaaaaaaaaa
	? bbbbbbbbbbbbbbbbbb
	: ccccccccccccccc
		? ddddddddddddddd
		: eeeeeeeeeeeeeee
			? fffffffffffffff
			: gggggggggggggggg;
```

#### Improve config file search ([[ref]]([ref]) by a contributor)

The Prettier config file search performance has been improved by more effective cache strategy.

#### Fix unstable and ugly formatting for comments in destructuring patterns ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
const {
  foo,
  // bar
  // baz
}: Foo = expr;

// Prettier 3.1.0
const {
  foo1,
} // bar
// baz
: Foo = expr;

// Prettier 3.1.0 second output
const {
  foo1, // bar
} // baz
: Foo = expr;

// Prettier 3.1.1
const {
  foo1,
  // bar
  // baz
}: Foo = expr;
```

#### Support "Import Attributes" ([[ref]]([ref]) by a contributor)

[TypeScript 5.3](https://devblogs.microsoft.com/typescript/announcing-typescript-5-3/#import-attributes) supports the latest updates to the [import attributes](https://github.com/tc39/proposal-import-attributes) proposal.

```tsx
import something from "./something.json" with { type: "json" };
```

#### Fix false claim in docs that cursorOffset is incompatible with rangeStart/rangeEnd ([[ref]]([ref]) by a contributor)

The cursorOffset option has in fact been compatible with rangeStart/rangeEnd for over 5 years, thanks to work by a contributor. However, Prettier's documentation (including the CLI `--help` text) continued to claim otherwise, falsely. The documentation is now fixed.

#### Keep curly braces and `from` keyword in empty `import` statements ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
import { } from 'foo';
import { /* comment */ } from 'bar';

// Prettier 3.1.0
import {} from "foo";
import /* comment */ "bar";

// Prettier 3.1.1
import {} from "foo";
import {} from /* comment */ "bar";
```

#### Keep empty import attributes and assertions ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
import foo from "foo" with {};
import bar from "bar" assert {};

// Prettier 3.1.0
import foo from "foo";
import bar from "bar";

// Prettier 3.1.1
import foo from "foo" with {};
import bar from "bar" assert {};
```

# 3.1.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2023/11/13/3.1.0.html)

# 3.0.3

[diff]([ref])

#### Add `preferUnplugged: true` to `package.json` ([[ref]]([ref]) by a contributor and a contributor)

Prettier v3 uses dynamic imports, user [will need to unplug Prettier]([ref]) when Yarn's PnP mode is enabled, add [`preferUnplugged: true`](https://yarnpkg.com/configuration/manifest#preferUnplugged) to `package.json`, so Yarn will install Prettier as unplug by default.

#### Support shared config that forbids `require()` ([[ref]]([ref]) by a contributor)

If an external shared config package is used, and the package `exports` don't have `require` or `default` export.

In Prettier 3.0.2 Prettier fails when attempt to `require()` the package, and throws an error.

```text
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined in <packageName>/package.json
```

#### Allow argument of `require()` to break ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
const plugin = require(
  global.STANDALONE
    ? path.join(__dirname, "../standalone.js")
    : path.join(__dirname, "..")
);

// Prettier 3.0.2
const plugin = require(global.STANDALONE
  ? path.join(__dirname, "../standalone.js")
  : path.join(__dirname, ".."));

// Prettier 3.0.3
const plugin = require(
  global.STANDALONE
    ? path.join(__dirname, "../standalone.js")
    : path.join(__dirname, "..")
);
```

#### Do not print trailing commas in arrow function type parameter lists in `ts` code blocks ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
````md
<!-- Input -->
```ts
const foo = <T>() => {}
```

<!-- Prettier 3.0.2 -->
```ts
const foo = <T,>() => {}
```

<!-- Prettier 3.0.3 -->
```ts
const foo = <T>() => {}
```
````

#### Support TypeScript 5.2 `using` / `await using` declaration ([[ref]]([ref]) by a contributor)

Support for the upcoming Explicit Resource Management feature in ECMAScript. [`using` / `await using` declaration](https://devblogs.microsoft.com/typescript/announcing-typescript-5-2/#using-declarations-and-explicit-resource-management)

<!-- prettier-ignore -->
```tsx
{
   using foo = new Foo();
   await using bar = new Bar();
}
```

# 3.0.2

[diff]([ref])

#### Break after `=` of assignment if RHS is poorly breakable AwaitExpression or YieldExpression ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
const { section, rubric, authors, tags } = await utils.upsertCommonData(mainData);

// Prettier 3.0.1
const { section, rubric, authors, tags } = await utils.upsertCommonData(
  mainData,
);

// Prettier 3.0.2
const { section, rubric, authors, tags } =
  await utils.upsertCommonData(mainData);
```

#### Do not add trailing comma for grouped scss comments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```scss
/* Input */
$foo: (
	'property': (),
	// comment 1
	// comment 2
)

/* Prettier 3.0.1 */
$foo: (
  "property": (),
  // comment 1
  // comment 2,
);

/* Prettier 3.0.2 */
$foo: (
  "property": (),
  // comment 1
  // comment 2
);
```

#### Print `declare` and `export` keywords for nested namespace ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
declare namespace abc1.def {}
export namespace abc2.def {}

// Prettier 3.0.1
namespace abc1.def {}
namespace abc2.def {}

// Prettier 3.0.2
declare namespace abc1.def {}
export namespace abc2.def {}
```

# 3.0.1

[diff]([ref])

#### Fix cursor positioning for a special case ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// <|> is the cursor position

/* Input */
// All messages are represented in JSON.
// So, the prettier.py controls a subprocess which spawns "node {this_file}".
import {<|>  } from "fs"

/* Prettier 3.0.0 */
// All messages are represented in JSON.
// So, the prettier.py <|>controls a subprocess which spawns "node {this_file}".
import {} from "fs"

/* Prettier 3.0.1 */
// All messages are represented in JSON.
// So, the prettier.py controls a subprocess which spawns "node {this_file}".
import {<|>} from "fs"
```

#### Fix plugins/estree.d.ts to make it a module ([[ref]]([ref]) by a contributor)

Add `export {}` in `plugins/estree.d.ts` to fix the "File is not a module" error

#### Add parenthesis around leading multiline comment in return statement ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
function fn() {
  return (
    /**
     * @type {...}
     */ expression
  )
}

// Prettier 3.0.0
function fn() {
  return /**
   * @type {...}
   */ expression;
}

// Prettier 3.0.1
function fn() {
  return (
    /**
     * @type {...}
     */ expression
  );
}
```

#### Add support for Vue "Generic Components" ([[ref]]([ref]) by a contributor)

https://blog.vuejs.org/posts/vue-3-3#generic-components

<!-- prettier-ignore -->
```vue
<!-- Input -->
<script setup lang="ts" generic="T extends Type1 & Type2 & (Type3 | Type4), U extends string | number | boolean"></script>

<!-- Prettier 3.0.0 -->
<script
  setup
  lang="ts"
  generic="T extends Type1 & Type2 & (Type3 | Type4), U extends string | number | boolean"
></script>

<!-- Prettier 3.0.1 -->
<script
  setup
  lang="ts"
  generic="
    T extends Type1 & Type2 & (Type3 | Type4),
    U extends string | number | boolean
  "
></script>
```

#### Fix comments print in `IfStatement` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
function a(b) {
  if (b) return 1; // comment
  else return 2;
}

/* Prettier 3.0.0 */
Error: Comment "comment" was not printed. Please report this error!

/* Prettier 3.0.1 */
function a(b) {
  if (b) return 1; // comment
  else return 2;
}
```

#### Add missing type definition for `printer.preprocess` ([[ref]]([ref]) by a contributor)

```diff
export interface Printer<T = any> {
  // ...
+ preprocess?:
+   | ((ast: T, options: ParserOptions<T>) => T | Promise<T>)
+   | undefined;
}
```

#### Add missing `getVisitorKeys` method type definition for `Printer` ([[ref]]([ref]) by a contributor)

```tsx
const printer: Printer = {
  print: () => [],
  getVisitorKeys(node, nonTraversableKeys) {
    return ["body"];
  },
};
```

#### Add typing to support `readonly` array properties of AST Node ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
interface TestNode {
  readonlyArray: readonly string[];
}

declare const path: AstPath<TestNode>;

path.map(() => "", "readonlyArray");

// Prettier 3.0.0
interface TestNode {
  readonlyArray: readonly string[];
}

declare const path: AstPath<TestNode>;

path.map(() => "", "readonlyArray");
//                  ^ Argument of type '"readonlyArray"' is not assignable to parameter of type '"regularArray"'. ts(2345)

// Prettier 3.0.1
interface TestNode {
  readonlyArray: readonly string[];
}

declare const path: AstPath<TestNode>;

path.map(() => "", "readonlyArray");
```

#### Add space before unary minus followed by a function call ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
div {
  margin: - func();
}

// Prettier 3.0.0
div {
  margin: -func();
}

// Prettier 3.0.1
div {
  margin: - func();
}
```

# 3.0.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2023/07/05/3.0.0.html)

# 2.8.8

This version is a republished version of v2.8.7.
A bad version was accidentally published and [it can't be unpublished]([ref]), apologies for the churn.

# 2.8.7

[diff]([ref])

#### Allow multiple decorators on same getter/setter ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
class A {
  @decorator()
  get foo () {}
  
  @decorator()
  set foo (value) {}
}

// Prettier 2.8.6
SyntaxError: Decorators cannot be applied to multiple get/set accessors of the same name. (5:3)
  3 |   get foo () {}
  4 |   
> 5 |   @decorator()
    |   ^^^^^^^^^^^^
  6 |   set foo (value) {}
  7 | }

// Prettier 2.8.7
class A {
  @decorator()
  get foo() {}

  @decorator()
  set foo(value) {}
}
```

# 2.8.6

[diff]([ref])

#### Allow decorators on private members and class expressions ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
class A {
  @decorator()
  #privateMethod () {}
}

// Prettier 2.8.5
SyntaxError: Decorators are not valid here. (2:3)
  1 | class A {
> 2 |   @decorator()
    |   ^^^^^^^^^^^^
  3 |   #privateMethod () {}
  4 | }

// Prettier 2.8.6
class A {
  @decorator()
  #privateMethod() {}
}
```

# 2.8.5

[diff]([ref])

#### Support TypeScript 5.0 ([[ref]]([ref]) by a contributor, [[ref]]([ref]) by a contributor, a contributor)

TypeScript 5.0 introduces two new syntactic features:

- `const` modifiers for type parameters
- `export type *` declarations

#### Add missing parentheses for decorator ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
class Person {
  @(myDecoratorArray[0])
  greet() {}
}

// Prettier 2.8.4
class Person {
  @myDecoratorArray[0]
  greet() {}
}

// Prettier 2.8.5
class Person {
  @(myDecoratorArray[0])
  greet() {}
}
```

#### Add parentheses for `TypeofTypeAnnotation` to improve readability ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
type A = (typeof node.children)[];

// Prettier 2.8.4
type A = typeof node.children[];

// Prettier 2.8.5
type A = (typeof node.children)[];
```

#### Support `max_line_length=off` when parsing `.editorconfig` ([[ref]]([ref]) by a contributor)

If an .editorconfig file is in your project and it sets `max_line_length=off` for the file you're formatting,
it will be interpreted as a `printWidth` of `Infinity` rather than being ignored
(which previously resulted in the default `printWidth` of 80 being applied, if not overridden by Prettier-specific configuration).

<!-- prettier-ignore -->
```html
<!-- Input -->
<div className='HelloWorld' title={`You are visitor number ${ num }`} onMouseOver={onMouseOver}/>

<!-- Prettier 2.8.4 -->
<div
  className="HelloWorld"
  title={`You are visitor number ${num}`}
  onMouseOver={onMouseOver}
/>;

<!-- Prettier 2.8.5 -->
<div className="HelloWorld" title={`You are visitor number ${num}`} onMouseOver={onMouseOver} />;
```

# 2.8.4

[diff]([ref])

#### Fix leading comments in mapped types with `readonly` ([[ref]]([ref]) by a contributor, a contributor)

<!-- prettier-ignore -->
```tsx
// Input
type Type = {
  // comment
  readonly [key in Foo];
};

// Prettier 2.8.3
type Type = {
  readonly // comment
  [key in Foo];
};

// Prettier 2.8.4
type Type = {
  // comment
  readonly [key in Foo];
};
```

#### Group params in opening block statements ([[ref]]([ref]) by a contributor)

This is a follow-up to [ref] to establish wrapping consistency between opening block statements and else blocks by
grouping params in opening blocks. This causes params to break to a new line together and not be split across lines
unless the length of params exceeds the print width. This also updates the else block wrapping to behave exactly the
same as opening blocks.

<!-- prettier-ignore -->
```hbs
{{! Input }}
{{#block param param param param param param param param param param as |blockParam|}}
  Hello
{{else block param param param param param param param param param param as |blockParam|}}
  There
{{/block}}

{{! Prettier 2.8.3 }}
{{#block
  param
  param
  param
  param
  param
  param
  param
  param
  param
  param
  as |blockParam|
}}
  Hello
{{else block param
param
param
param
param
param
param
param
param
param}}
  There
{{/block}}

{{! Prettier 2.8.4 }}
{{#block
  param param param param param param param param param param
  as |blockParam|
}}
  Hello
{{else block
  param param param param param param param param param param
  as |blockParam|
}}
  There
{{/block}}
```

#### Ignore files in `.sl/` ([[ref]]([ref]) by a contributor)

In [Sapling SCM](https://sapling-scm.com/), `.sl/` is the folder where it stores its state, analogous to `.git/` in Git. It should be ignored in Prettier like the other SCM folders.

#### Recognize `@satisfies` in Closure-style type casts ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
const a = /** @satisfies {Record<string, string>} */ ({hello: 1337});
const b = /** @type {Record<string, string>} */ ({hello: 1337});

// Prettier 2.8.3
const a = /** @satisfies {Record<string, string>} */ { hello: 1337 };
const b = /** @type {Record<string, string>} */ ({ hello: 1337 });

// Prettier 2.8.4
const a = /** @satisfies {Record<string, string>} */ ({hello: 1337});
const b = /** @type {Record<string, string>} */ ({hello: 1337});
```

#### Fix parens in inferred function return types with `extends` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
type Foo<T> = T extends ((a) => a is infer R extends string) ? R : never;

// Prettier 2.8.3 (First format)
type Foo<T> = T extends (a) => a is infer R extends string ? R : never;

// Prettier 2.8.3 (Second format)
SyntaxError: '?' expected. 

// Prettier 2.8.4
type Foo<T> = T extends ((a) => a is infer R extends string) ? R : never;
```

# 2.8.3

[diff]([ref])

#### Allow self-closing tags on custom elements ([[ref]]([ref]) by a contributor)

See [Angular v15.1.0 release note]([ref]) for details.

<!-- prettier-ignore -->
```html
// Input
<app-test/>

// Prettier 2.8.2
SyntaxError: Only void and foreign elements can be self closed "app-test" (1:1)
> 1 | <app-test/>
    | ^^^^^^^^^
  2 |

// Prettier 2.8.3
<app-test />
```

# 2.8.2

[diff]([ref])

#### Don't lowercase link references ([[ref]]([ref]) by a contributor & a contributor)

<!-- prettier-ignore -->
```markdown
<!-- Input -->
We now don't strictly follow the release notes format suggested by [Keep a Changelog].

[Keep a Changelog]: https://example.com/

<!-- Prettier 2.8.1 -->
We now don't strictly follow the release notes format suggested by [Keep a Changelog].

[keep a changelog]: https://example.com/
<!--
^^^^^^^^^^^^^^^^^^ lowercased
-->

<!-- Prettier 2.8.2 -->
<Same as input>
```

#### Preserve self-closing tags ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```hbs
{{! Input }}
<div />
<div></div>
<custom-component />
<custom-component></custom-component>
<i />
<i></i>
<Component />
<Component></Component>

{{! Prettier 2.8.1 }}
<div></div>
<div></div>
<custom-component></custom-component>
<custom-component></custom-component>
<i></i>
<i></i>
<Component />
<Component />

{{! Prettier 2.8.2 }}
<div />
<div></div>
<custom-component />
<custom-component></custom-component>
<i />
<i></i>
<Component />
<Component />
```

#### Allow custom "else if"-like blocks with block params ([[ref]]([ref]) by a contributor)

[ref] added support for custom block keywords used with `else`, but failed to allow block params. This updates printer-glimmer to allow block params with custom "else if"-like blocks.

<!-- prettier-ignore -->
```hbs
{{! Input }}
{{#when isAtWork as |work|}}
  Ship that
  {{work}}!
{{else when isReading as |book|}}
  You can finish
  {{book}}
  eventually...
{{else}}
  Go to bed!
{{/when}}

{{! Prettier 2.8.1 }}
{{#when isAtWork as |work|}}
  Ship that
  {{work}}!
{{else when isReading}}
  You can finish
  {{book}}
  eventually...
{{else}}
  Go to bed!
{{/when}}

{{! Prettier 2.8.2 }}
{{#when isAtWork as |work|}}
  Ship that
  {{work}}!
{{else when isReading as |book|}}
  You can finish
  {{book}}
  eventually...
{{else}}
  Go to bed!
{{/when}}
```

#### Preserve empty lines between nested SCSS maps ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```scss
/* Input */
$map: (
  'one': (
     'key': 'value',
  ),

  'two': (
     'key': 'value',
  ),
)

/* Prettier 2.8.1 */
$map: (
  'one': (
     'key': 'value',
  ),
  'two': (
     'key': 'value',
  ),
)

/* Prettier 2.8.2 */
$map: (
  'one': (
     'key': 'value',
  ),

  'two': (
     'key': 'value',
  ),
)
```

#### Fix missing parentheses when an expression statement starts with `let[` ([[ref]]([ref]), [[ref]]([ref]) by a contributor, a contributor)

<!-- prettier-ignore -->
```jsx
// Input
(let[0] = 2);

// Prettier 2.8.1
let[0] = 2;

// Prettier 2.8.1 (second format)
SyntaxError: Unexpected token (1:5)
> 1 | let[0] = 2;
    |     ^
  2 |

// Prettier 2.8.2
(let)[0] = 2;
```

#### Fix semicolon duplicated at the end of LESS file ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
@variable: {
  field: something;
};

// Prettier 2.8.1
@variable: {
  field: something;
}; ;

// Prettier 2.8.2
@variable: {
  field: something;
};
```

#### Fix no space after unary minus when followed by opening parenthesis in LESS ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
.unary_minus_single {
  margin: -(@a);
}

.unary_minus_multi {
  margin: 0 -(@a);
}

.binary_minus {
  margin: 0 - (@a);
}

// Prettier 2.8.1
.unary_minus_single {
  margin: - (@a);
}

.unary_minus_multi {
  margin: 0 - (@a);
}

.binary_minus {
  margin: 0 - (@a);
}

// Prettier 2.8.2
.unary_minus_single {
  margin: -(@a);
}

.unary_minus_multi {
  margin: 0 -(@a);
}

.binary_minus {
  margin: 0 - (@a);
}
```

#### Do not change case of property name if inside a variable declaration in LESS ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
@var: {
  preserveCase: 0;
};

// Prettier 2.8.1
@var: {
  preservecase: 0;
};

// Prettier 2.8.2
@var: {
  preserveCase: 0;
};
```

#### Fix formatting for auto-accessors with comments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
class A {
  @dec()
  // comment
  accessor b;
}

// Prettier 2.8.1
class A {
  @dec()
  accessor // comment
  b;
}

// Prettier 2.8.1 (second format)
class A {
  @dec()
  accessor; // comment
  b;
}

// Prettier 2.8.2
class A {
  @dec()
  // comment
  accessor b;
}
```

#### Add parentheses for TSTypeQuery to improve readability ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
a as (typeof node.children)[number]
a as (typeof node.children)[]
a as ((typeof node.children)[number])[]

// Prettier 2.8.1
a as typeof node.children[number];
a as typeof node.children[];
a as typeof node.children[number][];

// Prettier 2.8.2
a as (typeof node.children)[number];
a as (typeof node.children)[];
a as (typeof node.children)[number][];
```

#### Fix displacing of comments in default switch case ([[ref]]([ref]) by a contributor)

It was a regression in Prettier 2.6.0.

<!-- prettier-ignore -->
```jsx
// Input
switch (state) {
  default:
    result = state; // no change
    break;
}

// Prettier 2.8.1
switch (state) {
  default: // no change
    result = state;
    break;
}

// Prettier 2.8.2
switch (state) {
  default:
    result = state; // no change
    break;
}
```

#### Support type annotations on auto accessors via `babel-ts` ([[ref]]([ref]) by a contributor)

[The bug that `@babel/parser` cannot parse auto accessors with type annotations]([ref]) has been fixed. So we now support it via `babel-ts` parser.

<!-- prettier-ignore -->
```tsx
class Foo {
  accessor prop: number;
}
```

#### Fix formatting of empty type parameters ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
const foo: bar</* comment */> = () => baz;

// Prettier 2.8.1
Error: Comment "comment" was not printed. Please report this error!

// Prettier 2.8.2
const foo: bar</* comment */> = () => baz;
```

#### Add parentheses to head of `ExpressionStatement` instead of the whole statement ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
({}).toString.call(foo) === "[object Array]"
  ? foo.forEach(iterateArray)
  : iterateObject(foo);

// Prettier 2.8.1
({}.toString.call(foo) === "[object Array]"
  ? foo.forEach(iterateArray)
  : iterateObject(foo));

// Prettier 2.8.2
({}).toString.call(foo.forEach) === "[object Array]"
  ? foo.forEach(iterateArray)
  : iterateObject(foo);
```

#### Fix comments after directive ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
"use strict" /* comment */;

// Prettier 2.8.1 (with other js parsers except `babel`)
Error: Comment "comment" was not printed. Please report this error!

// Prettier 2.8.2
<Same as input>
```

#### Fix formatting for comments inside JSX attribute ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
function MyFunctionComponent() {
  <button label=/*old*/"new">button</button>
}

// Prettier 2.8.1
Error: Comment "old" was not printed. Please report this error!

// Prettier 2.8.2
function MyFunctionComponent() {
  <button label=/*old*/ "new">button</button>;
}
```

#### Quote numeric keys for json-stringify parser ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
{0: 'value'}

// Prettier 2.8.1
{
  0: "value"
}

// Prettier 2.8.2
{
  "0": "value"
}
```

#### Fix removing commas from function arguments in maps ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```scss
/* Input */
$foo: map-fn(
  (
    "#{prop}": inner-fn($first, $second),
  )
);

/* Prettier 2.8.1 */
$foo: map-fn(("#{prop}": inner-fn($first $second)));

/* Prettier 2.8.2 */
$foo: map-fn(
  (
    "#{prop}": inner-fn($first, $second),
  )
);

```

#### Do not insert space in LESS property access ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
a {
  color: @colors[@white];
}

// Prettier 2.8.1
a {
  color: @colors[ @white];
}

// Prettier 2.8.2
<Same as input>
```

# 2.8.1

[diff]([ref])

#### Fix SCSS map in arguments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```scss
// Input
$display-breakpoints: map-deep-merge(
  (
    "print-only": "only print",
    "screen-only": "only screen",
    "xs-only": "only screen and (max-width: #{map-get($grid-breakpoints, "sm")-1})",
  ),
  $display-breakpoints
);

// Prettier 2.8.0
$display-breakpoints: map-deep-merge(
  (
    "print-only": "only print",
    "screen-only": "only screen",
    "xs-only": "only screen and (max-width: #{map-get($grid-breakpoints, " sm
      ")-1})",
  ),
  $display-breakpoints
);

// Prettier 2.8.1
$display-breakpoints: map-deep-merge(
  (
    "print-only": "only print",
    "screen-only": "only screen",
    "xs-only": "only screen and (max-width: #{map-get($grid-breakpoints, "sm")-1})",
  ),
  $display-breakpoints
);
```

#### Support auto accessors syntax ([[ref]]([ref]) by a contributor)

Support for [Auto Accessors Syntax](https://devblogs.microsoft.com/typescript/announcing-typescript-4-9/#auto-accessors-in-classes) landed in TypeScript 4.9.

(Doesn't work well with `babel-ts` parser)

<!-- prettier-ignore -->
```tsx
class Foo {
  accessor foo: number = 3;
}
```

# 2.8.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2022/11/23/2.8.0.html)

# 2.7.1

[diff]([ref])

#### Keep useful empty lines in description ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```graphql
# Input
"""
First line

Second Line
"""
type Person {
  name: String
}

# Prettier 2.7.0
"""
First line
Second Line
"""
type Person {
  name: String
}


# Prettier 2.7.1
"""
First line

Second Line
"""
type Person {
  name: String
}
```

# 2.7.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2022/06/14/2.7.0.html)

# 2.6.2

[diff]([ref])

#### Fix LESS/SCSS format error ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
.background-gradient(@cut) {
    background: linear-gradient(
        to right,
        @white 0%,
        @white (@cut - 0.01%),
        @portal-background @cut,
        @portal-background 100%
    );
}

// Prettier 2.6.1
TypeError: Cannot read properties of undefined (reading 'endOffset')

// Prettier 2.6.2
.background-gradient(@cut) {
  background: linear-gradient(
    to right,
    @white 0%,
    @white (@cut - 0.01%),
    @portal-background @cut,
    @portal-background 100%
  );
}
```

#### Update `meriyah` to fix several bugs ([[ref]]([ref]) by a contributor, fixes in [`meriyah`](https://github.com/meriyah/meriyah/) by a contributor)

Fixes bugs when parsing following valid code:

```js
foo(await bar());
```

```js
const regex = /.*/ms;
```

```js
const element = <p>{/w/.test(s)}</p>;
```

```js
class A extends B {
  #privateMethod() {
    super.method();
  }
}
```

# 2.6.1

[diff]([ref])

#### Ignore `loglevel` when printing information ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```bash
# Prettier 2.6.0
prettier --loglevel silent --find-config-path index.js
# Nothing printed

# Prettier 2.6.1
prettier --loglevel silent --help no-color
# .prettierrc
```

#### Make artifact friendly for webpack ([[ref]]([ref]), [[ref]]([ref]) by a contributor)

Fixes two problems when bundling our UMD files with webpack:

- A error ``"`....__exportStar` is not a function"`` throws when running the bundles.
- Some files cause warning about `"Critical dependency: the request of a dependency is an expression"`.

#### Fix non-idempotent formatting of function calls with complex type arguments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
const foo =
  doSomething<{ foo1: "foo1", foo2: "foo2", foo3: "foo3", foo4: "foo4", foo5: "foo5" }>();

// Prettier 2.6.0 (first)
const foo =
  doSomething<{
    foo1: "foo1";
    foo2: "foo2";
    foo3: "foo3";
    foo4: "foo4";
    foo5: "foo5";
  }>();

// Prettier 2.6.0 (second)
const foo = doSomething<{
  foo1: "foo1";
  foo2: "foo2";
  foo3: "foo3";
  foo4: "foo4";
  foo5: "foo5";
}>();

// Prettier 2.6.1
const foo = doSomething<{
  foo1: "foo1";
  foo2: "foo2";
  foo3: "foo3";
  foo4: "foo4";
  foo5: "foo5";
}>();

```

#### Fix minimist security issue ([[ref]]([ref]) by a contributor)

Details: [Prototype Pollution](https://security.snyk.io/vuln/SNYK-JS-MINIMIST-559764)

# 2.6.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2022/03/16/2.6.0.html)

# 2.5.1

[diff]([ref])

#### Improve formatting for empty tuple types ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```tsx
// Input
type Foo =
  Foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo extends []
    ? Foo3
    : Foo4;

// Prettier 2.5.0
type Foo = Foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo extends [

]
  ? Foo3
  : Foo4;

// Prettier 2.5.0 (tailingCommma = all)
// Invalid TypeScript code
type Foo = Foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo extends [
  ,
]
  ? Foo3
  : Foo4;

// Prettier 2.5.1
type Foo =
  Foooooooooooooooooooooooooooooooooooooooooooooooooooooooooo extends []
    ? Foo3
    : Foo4;

```

#### Fix compatibility with Jest inline snapshot test ([[ref]]([ref]) by a contributor)

A internal change in Prettier@v2.5.0 accidentally breaks the Jest inline snapshot test.

#### Support Glimmer's named blocks ([[ref]]([ref]) by a contributor)

Prettier already supported this feature, but it converted empty named blocks to self-closing, which is not supported by the Glimmer compiler.

See: [Glimmer's named blocks](https://emberjs.github.io/rfcs/0460-yieldable-named-blocks.html).

<!-- prettier-ignore -->
```hbs
// Input
<Component>
  <:named></:named>
</Component>

// Prettier 2.5.0
<Component>
  <:named />
</Component>

// Prettier 2.5.1
<Component>
  <:named></:named>
</Component>
```

# 2.5.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2021/11/25/2.5.0.html)

# 2.4.1

[diff]([ref])

#### Fix wildcard syntax in `@forward` ([[ref]]([ref])) ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```scss
// Input
@forward "library" as btn-*;

// Prettier 2.4.0
@forward "library" as btn- *;

// Prettier 2.4.1
@forward "library" as btn-*;
```

#### Add new CLI option `debug-print-ast` ([[ref]]([ref]) by a contributor)

A new `--debug-print-ast` CLI flag for debugging.

# 2.4.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2021/09/09/2.4.0.html)

# 2.3.2

[diff]([ref])

#### Fix failure on dir with trailing slash ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```console
$ ls
1.js  1.unknown

# Prettier 2.3.1
$ prettier . -l
1.js
$ prettier ./ -l
[error] No supported files were found in the directory: "./".

# Prettier 2.3.2
$ prettier ./ -l
1.js
```

#### Fix handling of parenthesis with Flow's {Optional}IndexedAccess ([[ref]]([ref]) by a contributor)

Add parens when required.

<!-- prettier-ignore -->
```jsx
// Input
type A = (T & S)['bar'];
type B = (T | S)['bar'];
type C = (?T)['bar'];
type D = (typeof x)['bar'];
type E = (string => void)['bar'];

// Prettier 2.3.1
type A = T & S["bar"];
type B = T | S["bar"];
type C = ?T["bar"];
type D = typeof x["bar"];
type E = (string) => void["bar"];

// Prettier 2.3.2
type A = (T & S)["bar"];
type B = (T | S)["bar"];
type C = (?T)["bar"];
type D = (typeof x)["bar"];
type E = ((string) => void)["bar"];
```

#### Print override modifiers for parameter property ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
class D extends B {
  constructor(override foo: string) {
    super();
  }
}

// Prettier 2.3.1
class D extends B {
  constructor(foo: string) {
    super();
  }
}

// Prettier 2.3.2
class D extends B {
  constructor(override foo: string) {
    super();
  }
}

```

# 2.3.1

[diff]([ref])

#### Support TypeScript 4.3 ([[ref]]([ref]) by a contributor)

##### [`override` modifiers in class elements](https://devblogs.microsoft.com/typescript/announcing-typescript-4-3/#override)

```ts
class Foo extends  {
  override method() {}
}
```

##### [static index signatures (`[key: KeyType]: ValueType`) in classes](https://devblogs.microsoft.com/typescript/announcing-typescript-4-3/#static-index-signatures)

```ts
class Foo {
  static [key: string]: Bar;
}
```

##### [`get` / `set` in type declarations](https://devblogs.microsoft.com/typescript/announcing-typescript-4-3/#separate-write-types)

```ts
interface Foo {
  set foo(value);
  get foo(): string;
}
```

#### Preserve attributes order for element node ([[ref]]([ref]) by [a contributor](https://github.comdcyriller))

<!-- prettier-ignore -->
```handlebars
{{!-- Input --}}
<MyComponent
  {{! this is a comment for arg 1}}
  @arg1="hello"
  {{on "click" this.modify}}
  @arg2="hello"
  {{! this is a comment for arg 3}}
  @arg3="hello"
  @arg4="hello"
  {{! this is a comment for arg 5}}
  @arg5="hello"
  ...arguments
/>
{{!-- Prettier stable --}}
<MyComponent
  @arg1="hello"
  @arg2="hello"
  @arg3="hello"
  @arg4="hello"
  @arg5="hello"
  ...arguments
  {{on "click" this.modify}}
  {{! this is a comment for arg 1}}
  {{! this is a comment for arg 3}}
  {{! this is a comment for arg 5}}
/>
{{!-- Prettier main --}}
<MyComponent
  {{! this is a comment for arg 1}}
  @arg1="hello"
  {{on "click" this.modify}}
  @arg2="hello"
  {{! this is a comment for arg 3}}
  @arg3="hello"
  @arg4="hello"
  {{! this is a comment for arg 5}}
  @arg5="hello"
  ...arguments
/>
```

#### Track cursor position properly when it’s at the end of the range to format ([[ref]]([ref]) by a contributor)

Previously, if the cursor was at the end of the range to format, it would simply be placed back at the end of the updated range.
Now, it will be repositioned if Prettier decides to add additional code to the end of the range (such as a semicolon).

<!-- prettier-ignore -->
```jsx
// Input (<|> represents the cursor)
const someVariable = myOtherVariable<|>
// range to format:  ^^^^^^^^^^^^^^^

// Prettier stable
const someVariable = myOtherVariable;<|>
// range to format:  ^^^^^^^^^^^^^^^

// Prettier main
const someVariable = myOtherVariable<|>;
// range to format:  ^^^^^^^^^^^^^^^
```

#### Break the LHS of type alias that has complex type parameters ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
type FieldLayoutWith<
  T extends string,
  S extends unknown = { width: string }
> = {
  type: T;
  code: string;
  size: S;
};

// Prettier stable
type FieldLayoutWith<T extends string, S extends unknown = { width: string }> =
  {
    type: T;
    code: string;
    size: S;
  };

// Prettier main
type FieldLayoutWith<
  T extends string,
  S extends unknown = { width: string }
> = {
  type: T;
  code: string;
  size: S;
};

```

#### Break the LHS of assignments that has complex type parameters ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
const map: Map<
  Function,
  Map<string | void, { value: UnloadedDescriptor }>
> = new Map();

// Prettier stable
const map: Map<Function, Map<string | void, { value: UnloadedDescriptor }>> =
  new Map();

// Prettier main
const map: Map<
  Function,
  Map<string | void, { value: UnloadedDescriptor }>
> = new Map();

```

#### Fix incorrectly wrapped arrow functions with return types ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
longfunctionWithCall12("bla", foo, (thing: string): complex<type<something>> => {
  code();
});

// Prettier stable
longfunctionWithCall12("bla", foo, (thing: string): complex<
  type<something>
> => {
  code();
});

// Prettier main
longfunctionWithCall12(
  "bla",
  foo,
  (thing: string): complex<type<something>> => {
    code();
  }
);
```

#### Avoid breaking call expressions after assignments with complex type arguments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
const foo = call<{
  prop1: string;
  prop2: string;
  prop3: string;
}>();

// Prettier stable
const foo =
  call<{
    prop1: string;
    prop2: string;
    prop3: string;
  }>();

// Prettier main
const foo = call<{
  prop1: string;
  prop2: string;
  prop3: string;
}>();

```

#### Fix order of `override` modifiers ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
class Foo extends Bar {
  abstract override foo: string;
}

// Prettier stable
class Foo extends Bar {
  override abstract foo: string;
}

// Prettier main
class Foo extends Bar {
  abstract override foo: string;
}
```

# 2.3.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2021/05/09/2.3.0.html)

# 2.2.1

[diff]([ref])

#### Fix formatting for AssignmentExpression with ClassExpression ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
module.exports = class A extends B {
  method() {
    console.log("foo");
  }
};

// Prettier 2.2.0
module.exports = class A extends (
  B
) {
  method() {
    console.log("foo");
  }
};

// Prettier 2.2.1
module.exports = class A extends B {
  method() {
    console.log("foo");
  }
};
```

# 2.2.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2020/11/20/2.2.0.html)

# 2.1.2

[diff]([ref])

#### Fix formatting for directives in fields ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```graphql
# Input
type Query {
  someQuery(id: ID!, someOtherData: String!): String! @deprecated @isAuthenticated
  versions: Versions!
}


# Prettier stable
type Query {
  someQuery(id: ID!, someOtherData: String!): String!
  @deprecated
  @isAuthenticated
  versions: Versions!
}

# Prettier master
type Query {
  someQuery(id: ID!, someOtherData: String!): String!
    @deprecated
    @isAuthenticated
  versions: Versions!
}

```

#### Fix line breaks for CSS in JS ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
styled.div`
  // prettier-ignore
  @media (aaaaaaaaaaaaa) {
	z-index: ${(props) => (props.isComplete ? '1' : '0')};
  }
`;
styled.div`
  ${props => getSize(props.$size.xs)}
  ${props => getSize(props.$size.sm, 'sm')}
  ${props => getSize(props.$size.md, 'md')}
`;

// Prettier stable
styled.div`
  // prettier-ignore
  @media (aaaaaaaaaaaaa) {
	z-index: ${(props) =>
    props.isComplete ? "1" : "0"};
  }
`;
styled.div`
  ${(props) => getSize(props.$size.xs)}
  ${(props) => getSize(props.$size.sm, "sm")}
  ${(props) =>
    getSize(props.$size.md, "md")}
`;

// Prettier master
styled.div`
  // prettier-ignore
  @media (aaaaaaaaaaaaa) {
        z-index: ${(props) => (props.isComplete ? "1" : "0")};
  }
`;
styled.div`
  ${(props) => getSize(props.$size.xs)}
  ${(props) => getSize(props.$size.sm, "sm")}
  ${(props) => getSize(props.$size.md, "md")}
`;

```

#### Fix comment printing in mapping and sequence ([[ref]]([ref]), [[ref]]([ref]) by a contributor, a contributor, fix in `yaml-unist-parser` by a contributor)

<!-- prettier-ignore -->
```yaml
# Input
- a
  # Should indent
- bb

---
- a: a
  b: b

  # Should print one empty line before
- another

# Prettier stable
- a
# Should indent
- bb

---
- a: a
  b: b


  # Should print one empty line before
- another

# Prettier master
- a
  # Should indent
- bb

---
- a: a
  b: b

  # Should print one empty line before
- another
```

# 2.1.1

[diff]([ref])

#### Fix format on html with frontMatter ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```html
<!-- Input -->
---
layout: foo
---

Test <a
href="https://prettier.io">abc</a>.

<!-- Prettier stable -->
TypeError: Cannot read property 'end' of undefined
  ...

<!-- Prettier master -->
---
layout: foo
---

Test <a href="https://prettier.io">abc</a>.
```

#### Fix broken format for `...infer T` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
type Tail<T extends any[]> = T extends [infer U, ...infer R] ? R : never;

// Prettier stable
type Tail<T extends any[]> = T extends [infer U, ...(infer R)] ? R : never;

// Prettier master
type Tail<T extends any[]> = T extends [infer U, ...infer R] ? R : never;
```

#### Fix format on `style[lang="sass"]` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
<!-- Input -->
<style lang="sass">
.hero
  @include background-centered
</style>

<!-- Prettier stable -->
<style lang="sass">
.hero @include background-centered;
</style>

<!-- Prettier master -->
<style lang="sass">
  .hero
    @include background-centered
</style>
```

#### Fix self-closing blocks and blocks with `src` attribute format ([[ref]]([ref]), [[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```vue
<!-- Input -->
<custom lang="markdown" src="./foo.md"></custom>
<custom lang="markdown" src="./foo.md" />
<custom lang="markdown" />

<!-- Prettier stable -->
<custom lang="markdown" src="./foo.md">

</custom>
<custom lang="markdown" src="./foo.md"

/>
<custom lang="markdown"

/>

<!-- Prettier master -->
<custom lang="markdown" src="./foo.md"></custom>
<custom lang="markdown" src="./foo.md" />
<custom lang="markdown" />
```

# 2.1.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2020/08/24/2.1.0.html)

# 2.0.5

[diff]([ref])

#### Less: Fix formatting of `:extend` ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```less
// Input
.class {
  &:extend(.some-class .some-other-class .some-very-loooooooooooooong-class all);
}

// Prettier 2.0.4
.class {
  &:extend(
    .some-class .some-other-class .some-very-loooooooooooooong-class all
  );
}

// Prettier 2.0.4 (Second format)
.class {
  &: extend(
    .some-class .some-other-class .some-very-loooooooooooooong-class all
  );
}

// Prettier 2.0.5
.class {
  &:extend(
    .some-class .some-other-class .some-very-loooooooooooooong-class all
  );
}
```

#### Editor integration: Use [`resolve`](https://www.npmjs.com/package/resolve) if builtin `require.resolve` is overridden ([[ref]]([ref]) by a contributor)

This fixes issues that the users of Atom and WebStorm faced with 2.0.4.

Prettier now switches to using the `resolve` module for resolving configuration files and plugins if it detects that `require.resolve` isn't Node's builtin function (doesn't support the second argument), which happens in environments like editor extensions. To force the fallback, set the `PRETTIER_FALLBACK_RESOLVE` environment variable to `true`.

# 2.0.4

[diff]([ref])

#### Revert [[ref]]([ref]), "[TypeScript] format TSAsExpression with same logic as BinaryExpression" ([[ref]]([ref]))

# 2.0.3

[diff]([ref])

### JavaScript

#### Fix `prettier-ignore` inside JSX ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
<div>
{
  /* prettier-ignore */
  x     ?   <Y/> : <Z/>
}
</div>;

// Prettier 2.0.2 (first output)
<div>
  {/* prettier-ignore */
  x     ?   <Y/> : <Z/>}
</div>;

// Prettier 2.0.2 (second output)
<div>{/* prettier-ignore */ x     ?   <Y/> : <Z/>}</div>;

// Prettier 2.0.3
<div>
  {
    /* prettier-ignore */
    x     ?   <Y/> : <Z/>
  }
</div>;
```

#### Fix regressions in styled-components template literals ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
const Icon = styled.div`
  background:   var(--${background});
  ${Link}:not(:first-child) {
      fill:    rebeccapurple;
  }
`;

// Prettier 2.0.2
const Icon = styled.div`
  background: var(-- ${background});
  ${Link}:not (:first-child) {
    fill: rebeccapurple;
  }
`;

// Prettier 2.0.3
const Icon = styled.div`
  background: var(--${background});
  ${Link}:not(:first-child) {
    fill: rebeccapurple;
  }
`;
```

#### Fix: line endings were not always converted properly in multiline strings and comments ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```
// Input
export const IAmIncredibleLongFunctionName = IAmAnotherFunctionName(<CRLF>
  (_0: IAmIncredibleLongParameterType) => {<CRLF>
    setTimeout(() => {<CRLF>
      /*<CRLF>
        Multiline comment<CRLF>
        Multiline comment<CRLF>
        Multiline comment<CRLF>
      */<CRLF>
      console.log(<CRLF>
        "Multiline string\<CRLF>
         Multiline string\<CRLF>
         Multiline string"<CRLF>
      );<CRLF>
    });<CRLF>
  }<CRLF>
);<CRLF>

// Prettier 2.0.2
export const IAmIncredibleLongFunctionName = IAmAnotherFunctionName(<CRLF>
  (_0: IAmIncredibleLongParameterType) => {<CRLF>
    setTimeout(() => {<CRLF>
      /*<LF>
        Multiline comment<LF>
        Multiline comment<LF>
        Multiline comment<LF>
      */<CRLF>
      console.log(<CRLF>
        "Multiline string\<LF>
         Multiline string\<LF>
         Multiline string"<CRLF>
      );<CRLF>
    });<CRLF>
  }<CRLF>
);<CRLF>

// Prettier 2.0.3: same as input
```

#### Fix bug with holes in array literals ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
new Test()
  .test()
  .test([, 0])
  .test();

// Prettier 2.0.2
[error] in.js: TypeError: Cannot read property 'type' of null

// Prettier 2.0.3
new Test().test().test([, 0]).test();
```

### TypeScript

#### Wrap TSAsExpression ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
const value = thisIsAnIdentifier as ThisIsAReallyReallyReallyReallyReallyReallyReallyReallyReallyReallyReallyLongInterface;

// Prettier 2.0.2
const value = thisIsAnIdentifier as ThisIsAReallyReallyReallyReallyReallyReallyReallyReallyReallyReallyReallyLongInterface;

// Prettier 2.0.3
const value =
  thisIsAnIdentifier as
  ThisIsAReallyReallyReallyReallyReallyReallyReallyReallyReallyReallyReallyLongInterface;
```

### Flow

#### Print dangling comments for inexact object type ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```js
// Input
type Foo = {
  // comment
  ...,
};

// Prettier 2.0.2
Error: Comment "comment" was not printed. Please report this error!

// Prettier 2.0.3
type Foo = {
  // comment
  ...,
};
```

#### Do not add comma for explicit inexact object with indexer property or no properties ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
type T = {
  [string]: number,
  ...,
}

type T = {
  // comment
  ...,
}

// Prettier 2.0.2
type T = {
  [string]: number,
  ...,
}

type T = {
  // comment
  ...,
}

// Prettier 2.0.3
type T = {
  [string]: number,
  ...
}

type T = {
  // comment
  ...
}
```

### HTML

#### Fix printing of ignored empty inline elements ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```html
<!-- Input-->
<!--prettier-ignore--><span></span>
<!--prettier-ignore--><span>_</span>

<!-- Prettier 2.0.2 (first output) -->
<!--prettier-ignore--><span
></span>
<!--prettier-ignore--><span>_</span>

<!-- Prettier 2.0.2 (second output) -->
<!--prettier-ignore--><span

></span>
<!--prettier-ignore--><span>_</span>

<!-- Prettier 2.0.3 -->
<!--prettier-ignore--><span></span>
<!--prettier-ignore--><span>_</span>
```

#### Format `script` and `style` inside tags with a colon in the name ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```html
<!-- Input -->
<with:colon>
<script>function foo(){      return 1}</script>
<style>a         {color:         #f00}</style>
</with:colon>

<!-- Prettier 2.0.2 -->
<with:colon>
  <script>
    function foo(){ return 1}
  </script>
  <style>
    a {color: #f00}
  </style>
</with:colon>

<!-- Prettier 2.0.3 -->
<with:colon>
  <script>
    function foo() {
      return 1;
    }
  </script>
  <style>
    a {
      color: #f00;
    }
  </style>
</with:colon>
```

### Other changes

- Workaround for `require.resolve` in prettier-vscode ([[ref]]([ref]) by a contributor)
- Fix unstable Angular expression binding ([[ref]]([ref]) by a contributor)
- Update `isSCSS` regex ([[ref]]([ref]) by a contributor)
- Fix formatting of empty files ([[ref]]([ref]) by a contributor)

# 2.0.2

[diff]([ref])

### 2.0 regressions

#### JavaScript: Fix formatting of pseudo-elements and pseudo-classes in styled-components template literals ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
const Foo = styled.div`
  ${media.smallDown}::before {}
`;

// Prettier 2.0.0
const Foo = styled.div`
  ${media.smallDown}: : before{
  }
`;

// Prettier 2.0.2
const Foo = styled.div`
  ${media.smallDown}::before {
  }
`;
```

#### TypeScript: Avoid trailing commas on index signatures with only one parameter ([[ref]]([ref]) by a contributor)

TypeScript index signatures technically allow multiple parameters and trailing commas, but it's an error to have multiple parameters there, and Babel's TypeScript parser does not accept them. So Prettier now avoids putting a trailing comma there when you have only one parameter.

<!-- prettier-ignore -->
```ts
// Input
export type A = {
  a?: {
    [
      x: string
    ]: typeof SomeLongLongLongTypeName[keyof typeof SomeLongLongLongTypeName];
  } | null;
};

// Prettier 2.0.0
export type A = {
  a?: {
    [
      x: string,
    ]: typeof SomeLongLongLongTypeName[keyof typeof SomeLongLongLongTypeName];
  } | null;
};

// Prettier 2.0.2
export type A = {
  a?: {
    [
      x: string
    ]: typeof SomeLongLongLongTypeName[keyof typeof SomeLongLongLongTypeName];
  } | null;
};
```

#### Revert "markdown: fix redundant leading spaces in markdown list" ([[ref]]([ref]))

See [[ref]]([ref])

### Other changes

#### TypeScript: Fix `prettier-ignore` in union types ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```ts
// Input
export type a =
  // foo
  | foo1&foo2
  // prettier-ignore
  | bar1&bar2
  // baz
  | baz1&baz2;

// Prettier 2.0.0
export type a =
  // foo
  | foo1&foo2
    // prettier-ignore
  // prettier-ignore
  | (bar1 & bar2)
  // baz
  | (baz1 & baz2);

// Prettier 2.0.2
export type a =
  // foo
  | (foo1 & foo2)
  // prettier-ignore
  | bar1&bar2
  // baz
  | (baz1 & baz2);
```

# 2.0.1

[diff]([ref])

#### API: Fix build script to not corrupt `import-fresh` module ([[ref]]([ref]) by a contributor)

# 2.0.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2020/03/21/2.0.0.html)

# 1.19.1

[diff]([ref])

### CLI

#### Fix `--stdin` regression in 1.19.0 ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```
// Prettier stable
$ echo "test" | prettier --stdin --parser babel
[error] regeneratorRuntime is not defined

// Prettier master
$ echo "test" | prettier --stdin --parser babel
test;
```

### TypeScript

#### Fix formatting of union type as arrow function return type ([[ref]]([ref]) by a contributor)

<!-- prettier-ignore -->
```jsx
// Input
export const getVehicleDescriptor = async (
  vehicleId: string,
): Promise<Collections.Parts.PrintedCircuitBoardAssembly['attributes'] | undefined> => {}

// Prettier stable
export const getVehicleDescriptor = async (
  vehicleId: string
): Promise<| Collections.Parts.PrintedCircuitBoardAssembly["attributes"]
| undefined> => {};

// Prettier master
export const getVehicleDescriptor = async (
  vehicleId: string
): Promise<
  Collections.Parts.PrintedCircuitBoardAssembly["attributes"] | undefined
> => {};
```

# 1.19.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2019/11/09/1.19.0.html)

# 1.18.2

[diff]([ref])

- TypeScript: only add trailing commas in tuples for `--trailing-comma=all` ([[ref]] by [a contributor])

  In Prettier 1.18 we added trailing commas in tuples when `--trailing-comma=all`, but it was also adding for `--trailing-comma=es5`.

  [[ref]]: [ref]
  [a contributor]: https://code.example.com/contributor

# 1.18.1

[diff]([ref])

- TypeScript: Add trailing comma in tsx, only for arrow function ([[ref]] by [a contributor])

  Prettier inserts a trailing comma to single type parameter for arrow functions in tsx, since v 1.18. But, this feature inserts a trailing comma to type parameter for besides arrow functions too (e.g, function , interface). This change fix it.

  <!-- prettier-ignore -->
  ```tsx
  // Input
  interface Interface1<T> {
    one: "one";
  }
  function function1<T>() {
    return "one";
  }

  // Output (Prettier 1.18.0)
  interface Interface1<T,> {
    one: "one";
  }
  function function1<T,>() {
    return "one";
  }

  // Output (Prettier 1.18.1)
  interface Interface1<T> {
    one: "one";
  }
  function function1<T>() {
    return "one";
  }
  ```

- Config: Match dotfiles in config overrides ([[ref]] by [a contributor])

  When using [`overrides`](https://prettier.io/docs/configuration#configuration-overrides) in the config file, Prettier was not matching dotfiles (files that start with `.`). This was fixed in 1.18.1

[[ref]]: [ref]
[[ref]]: [ref]
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor

# 1.18.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2019/06/06/1.18.0.html)

# 1.17.1

[diff]([ref])

- Range: Fix ranged formatting not using the correct line width ([[ref]] by [a contributor])

  <!-- prettier-ignore -->
  ```js
  // Input
  function f() {
    if (true) {
      call("this line is 79 chars", "long", "it should", "stay as single line");
    }
  }

  // Output (Prettier 1.17.0 run with --range-start 30 --range-end 110)
  function f() {
    if (true) {
      call(
        "this line is 79 chars",
        "long",
        "it should",
        "stay as single line"
      );
    }
  }

  // Output (Prettier 1.17.0 run without range)
  function f() {
    if (true) {
      call("this line is 79 chars", "long", "it should", "stay as single line");
    }
  }

  // Output (Prettier 1.17.1 with and without range)
  function f() {
    if (true) {
      call("this line is 79 chars", "long", "it should", "stay as single line");
    }
  }
  ```

- JavaScript: Fix closure compiler typecasts ([[ref]] by [a contributor])

  If a closing parenthesis follows after a typecast in an inner expression, the typecast would wrap everything to the that following parenthesis.

  <!-- prettier-ignore -->
  ```js
  // Input
  test(/** @type {!Array} */(arrOrString).length);
  test(/** @type {!Array} */((arrOrString)).length + 1);

  // Output (Prettier 1.17.0)
  test(/** @type {!Array} */ (arrOrString.length));
  test(/** @type {!Array} */ (arrOrString.length + 1));

  // Output (Prettier 1.17.1)
  test(/** @type {!Array} */ (arrOrString).length);
  test(/** @type {!Array} */ (arrOrString).length + 1);
  ```

- JavaScript: respect parenthesis around optional chaining before await ([[ref]] by [a contributor])

  <!-- prettier-ignore -->
  ```js
  // Input
  async function myFunction() {
    var x = (await foo.bar.blah)?.hi;
  }

  // Output (Prettier 1.17.0)
  async function myFunction() {
    var x = await foo.bar.blah?.hi;
  }

  // Output (Prettier 1.17.1)
  async function myFunction() {
    var x = (await foo.bar.blah)?.hi;
  }
  ```

- Handlebars: Fix {{else}}{{#if}} into {{else if}} merging ([[ref]] by [a contributor])

  <!-- prettier-ignore -->
  ```
  // Input
  {{#if a}}
    a
  {{else}}
    {{#if c}}
      c
    {{/if}}
    e
  {{/if}}

  // Output (Prettier 1.17.0)
  {{#if a}}
    a
  {{else if c}}
    c
  e
  {{/if}}

  // Output (Prettier 1.17.1)
  Code Sample
  {{#if a}}
    a
  {{else}}
    {{#if c}}
      c
    {{/if}}
    e
  {{/if}}
  ```

- JavaScript: Improved multiline closure compiler typecast comment detection ([[ref]] by [a contributor])

  Previously, multiline closure compiler typecast comments with lines that
  start with \* weren't flagged correctly and the subsequent parenthesis were
  stripped. Prettier 1.17.1 fixes this issue.

  <!-- prettier-ignore -->
  ```js
  // Input
  const style =/**
   * @type {{
   *   width: number,
   * }}
  */({
    width,
  });

  // Output (Prettier 1.17.0)
  const style =/**
   * @type {{
   *   width: number,
   * }}
  */ {
    width,
  };

  // Output (Prettier 1.17.1)
  const style =/**
   * @type {{
   *   width: number,
   * }}
  */({
    width,
  });
  ```

[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.17.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2019/04/12/1.17.0.html)

# 1.16.4

[diff]([ref])

- API: Fix `prettier.getSupportInfo()` reporting babel parser for older versions of Prettier. ([[ref]] by [a contributor])

  In version `1.16.0` of Prettier, the `babylon` parser was renamed to `babel`. Unfortunately this lead to a minor breaking change: `prettier.getSupportInfo('1.15.0')` would report that it supported `babel`, not `babylon`, which breaks text-editor integrations. This has now been fixed.

[a contributor]: https://code.example.com/contributor
[[ref]]: [ref]

# 1.16.3

[diff]([ref])

- TypeScript: Revert "Update typescript-estree to new package name" ([[ref]] by [a contributor])

  There's an internal change introduced in Prettier 1.16.2,
  which updated `typescript-estree` to its new package name,
  but unfortunately it broke the output
  so we reverted it as a temporary workaround for now.

  <!-- prettier-ignore -->
  ```ts
  // Input
  export default {
    load<K, T>(k: K, t: T) {
      return {k, t};
    }
  }

  // Output (Prettier 1.16.2)
  export default {
    load(k: K, t: T) {
      return { k, t };
    }
  };

  // Output (Prettier 1.16.3)
  export default {
    load<K, T>(k: K, t: T) {
      return { k, t };
    }
  };
  ```

[a contributor]: https://code.example.com/contributor
[[ref]]: [ref]

# 1.16.2

[diff]([ref])

- CLI: Fix CI detection to avoid unwanted TTY behavior ([[ref]] by [a contributor])

  In Prettier 1.16.0 and 1.16.1, `--list-different` and `--check` logged every file in some CI environments, instead of just unformatted files.
  This unwanted behavior is now fixed.

- HTML: Do not format non-normal whitespace as normal whitespace ([[ref]] by [a contributor])

  Previously, only non-breaking whitespaces (U+00A0) are marked as non-normal whitespace,
  which means other non-normal whitespaces such as non-breaking narrow whitespaces (U+202F)
  could be formatted as normal whitespaces, which breaks the output. We now follow the spec to
  exclude all non-[ASCII whitespace](https://infra.spec.whatwg.org/#ascii-whitespace) from whitespace normalization.

  (`·` represents a non-breaking narrow whitespace)

  <!-- prettier-ignore -->
  ```html
  <!-- Input -->
  Prix·:·32·€

  <!-- Output (Prettier 1.16.1) -->
  Prix : 32 €

  <!-- Output (Prettier 1.16.2) -->
  Prix·:·32·€
  ```

- JavaScript: Fix record type cast comment detection ([[ref]] by [a contributor])

  Previously, type cast comments with record types were ignored and prettier
  stripped the subsequent parens. Prettier 1.16.2 handles these cases correctly.

  <!-- prettier-ignore -->
  ```js
  // Input
  const v = /** @type {{key: number}} */ (value);

  // Output (Prettier 1.16.1)
  const v = /** @type {{key: number}} */ value;

  // Output (Prettier 1.16.2)
  const v = /** @type {{key: number}} */ (value);
  ```

[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.16.1

[diff]([ref])

- JavaScript: Do not format functions with arguments as react hooks ([[ref]] by [a contributor])

  The formatting added in Prettier 1.16 would format any function receiving an
  arrow function and an array literal to match React Hook's documentation.
  Prettier will now format this the same as before that change if the arrow
  function receives any arguments.

  <!-- prettier-ignore -->
  ```js
  // Input
  ["red", "white", "blue", "black", "hotpink", "rebeccapurple"].reduce(
    (allColors, color) => {
      return allColors.concat(color);
    },
    []
  );

  // Output (Prettier 1.16.0)
  ["red", "white", "blue", "black", "hotpink", "rebeccapurple"].reduce((
    allColors,
    color
  ) => {
    return allColors.concat(color);
  }, []);

  // Output (Prettier 1.16.1)
  ["red", "white", "blue", "black", "hotpink", "rebeccapurple"].reduce(
    (allColors, color) => {
      return allColors.concat(color);
    },
    []
  );
  ```

- JavaScript: Add necessary parentheses for decorators ([[ref]] by [a contributor])

  Parentheses for decorators with nested call expressions are optional for legacy decorators
  but they're required for decorators in the current [proposal](https://tc39.github.io/proposal-decorators/#sec-syntax).

  <!-- prettier-ignore -->
  ```js
  // Input
  class X {
    @(computed().volatile())
    prop
  }

  // Output (Prettier 1.16.0)
  class X {
    @computed().volatile()
    prop
  }

  // Output (Prettier 1.16.1)
  class X {
    @(computed().volatile())
    prop
  }
  ```

- TypeScript: Stable parentheses for function type in the return type of arrow function ([[ref]] by [a contributor])

  There's a regression introduced in 1.16 that
  parentheses for function type in the return type of arrow function were kept adding/removing.
  Their parentheses are always printed now.

  <!-- prettier-ignore -->
  ```ts
  // Input
  const foo = (): (() => void) => (): void => null;
  const bar = (): () => void => (): void => null;

  // First Output (Prettier 1.16.0)
  const foo = (): () => void => (): void => null;
  const bar = (): (() => void) => (): void => null;

  // Second Output (Prettier 1.16.0)
  const foo = (): (() => void) => (): void => null;
  const bar = (): () => void => (): void => null;

  // Output (Prettier 1.16.1)
  const foo = (): (() => void) => (): void => null;
  const bar = (): (() => void) => (): void => null;
  ```

- MDX: Correctly recognize inline JSX ([[ref]] by [a contributor])

  Previously, some inline JSXs are wrongly recognized as block HTML/JSX,
  which causes unexpected behaviors. This issue is now fixed.

  <!-- prettier-ignore -->
  ```md
  <!-- Input -->
  _foo <InlineJSX /> bar_

  <!-- Output (Prettier 1.16.0) -->
  _foo

  <InlineJSX /> bar_

  <!-- Output (Prettier 1.16.1) -->
  _foo <InlineJSX /> bar_
  ```

[a contributor]: https://code.example.com/contributor
[a contributor]: https://code.example.com/contributor
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]
[[ref]]: [ref]

# 1.16.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2019/01/20/1.16.0.html)

# 1.15.3

[diff]([ref])

- JavaScript: support `htm` ([[ref]]([ref]))
- JavaScript: support logical assignment operator ([[ref]]([ref]))
- JavaScript: do not add quotes for interpolation-only attributes in `html` templates ([[ref]]([ref]))
- JavaScript: add missing parenthesis for binary in optional member ([[ref]]([ref]))
- JavaScript: fix a parser regression ([[ref]]([ref]))
- JavaScript: improve union types with leading comments ([[ref]]([ref]))
- TypeScript: support BigInt ([[ref]]([ref]), [[ref]]([ref]))
- TypeScript: inline method decorators should stay inlined ([[ref]]([ref]))
- TypeScript: do not change `module` into `namespace` and break/hug their body correctly ([[ref]]([ref]))
- TypeScript: do not add invalid semicolon for construct in interface with `// prettier-ignore` ([[ref]]([ref]))
- HTML: do not touch comments ([[ref]]([ref]))
- HTML: preserve bogus comments `<! ... >`/`<? ... >` ([[ref]]([ref]))
- HTML: support IE conditional start/end comment ([[ref]]([ref]))
- HTML: do not add extra indentation for js template in `<script>` ([[ref]]([ref]))
- HTML: leading spaces for the first interpolation in `<textarea>` are sensitive ([[ref]]([ref]))
- HTML: preserve content for element in `<pre>` correctly ([[ref]]([ref]))
- HTML: correct column for error code frame ([[ref]]([ref]))
- Angular: support interpolation in attributes ([[ref]]([ref]))
- Angular: do not print colon for `then` and `else` in `*ngIf` ([[ref]]([ref]))
- Angular/Vue: do not normalize tag/attribute names ([[ref]]([ref]), [[ref]]([ref]))
- Vue: preserve custom block ([[ref]]([ref]))
- Vue: remove unnecessary semicolon and preserve necessary semicolon for single expression in event bindings ([[ref]]([ref]))
- Vue: group `slot-scope` correctly ([[ref]]([ref]))
- Markdown: do not trim content in inline-math ([[ref]]([ref]))
- Markdown: add more category to CJK regex ([[ref]]([ref]))
- SCSS: update parser for performance improvements ([[ref]]([ref]))
- YAML: preserve the first document head end marker `---` ([[ref]]([ref]))
- API: resolve `ignored` field correctly in `.getFileInfo()` with absolute filePath ([[ref]]([ref]))
- API/CLI: fix a bug that caches for `.js` config files did not respect `.clearConfigCache()` ([[ref]]([ref]))
- API/CLI: ignore `unset` in `.editorconfig` ([[ref]]([ref]))
- CLI: report status code `0` for `--list-different` + `--write` ([[ref]]([ref]))
- Standalone: fix a regression for browser compatibility ([[ref]]([ref]))

# 1.15.2

[diff]([ref])

- CLI: allow flag overriding ([[ref]]([ref]))
- JavaScript: do not apply test call formatting to arrow function without body ([[ref]]([ref]))
- JavaScript: do not duplicate comments in styled-components ([[ref]]([ref]))
- JavaScript: do not indent comments behind variable declarations ([[ref]]([ref]))
- JavaScript: inline property decorator should stay inline ([[ref]]([ref]), [[ref]]([ref]))
- JavaScript: treat `createSelector` as function composition ([[ref]]([ref]))
- Flow: do not move flow comment for function argument to its body ([[ref]]([ref]))
- Flow: force-break interface body to be consistent with TypeScript interface ([[ref]]([ref]))
- Flow/TypeScript: remove extra indentation for `extends` ([[ref]]([ref]))
- TypeScript: distinguish `module` and `namespace` correctly ([[ref]]([ref]))
- HTML: handle CRLF correctly ([[ref]]([ref]))
- HTML: handle `<pre>` with interpolation ([[ref]]([ref]))
- HTML: preserve content for `<template>` with unknown `lang` ([[ref]]([ref]))
- HTML: preserve incomplete IE conditional comments ([[ref]]([ref]))
- HTML: preserve unterminated IE conditional comments ([[ref]]([ref]))
- HTML: treat capital element as custom element ([[ref]]([ref]))
- Angular: add missing parens for pipe in ternary ([[ref]]([ref]))
- Angular: correctly print unary expression with operator `+` ([[ref]]([ref]))
- Angular: correctly handle parens ([[ref]]([ref]))
- Angular/Vue: whitespaces between interpolation and text are sensitive ([[ref]]([ref]))
- Vue: do not add invalid semicolon for `v-on` attribute value ([[ref]]([ref]))
- SCSS: do not crash on grid value ([[ref]]([ref]))
- Markdown: handle CRLF correctly ([[ref]]([ref]))
- Markdown: identify CJK correctly ([[ref]]([ref]))
- MDX: treat JSX code block same as in Markdown ([[ref]]([ref]))

# 1.15.1

[diff]([ref])

- Markdown: do not keep increasing backslashes for dollar sign ([[ref]]([ref]))

# 1.15.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2018/11/07/1.15.0.html)

# 1.14.3

[diff]([ref])

- Chore: add missing LICENSE ([[ref]]([ref]))

# 1.14.2

[diff]([ref])

- YAML: fix the line ending issue on Windows ([[ref]]([ref]))
- TypeScript: better error message ([[ref]]([ref]))

# 1.14.1

[diff]([ref])

- JavaScript: add parens for unary in bind ([[ref]]([ref]))
- JavaScript: format angular jasmine `it("should ...", fakeAsync(() => { ...` correctly. ([[ref]]([ref]))
- JavaScript: Revert this/super blacklist for function composition heuristic ([[ref]]([ref]))
- JavaScript: no extra space on Flow interface method named `static` ([[ref]]([ref]))
- JavaScript: no extra line break in destructed assignment of ternary ([[ref]]([ref]))
- Flow: print ObjectTypeInternalSlot with both flow/babel parsers ([[ref]]([ref]))
- TypeScript: no invalid output for ImportType in TypeReference ([[ref]]([ref]))
- YAML: do not throw on duplicate merge key ([[ref]]([ref]))
- YAML: no duplicate comments in mappingValue ([[ref]]([ref]))
- YAML: print end comment in nested mapping correctly ([[ref]]([ref]))
- YAML: do not put singleline values on a separate line from the key ([[ref]]([ref]))
- YAML: prefer dash as document separator ([[ref]]([ref]))
- API: update support info for Flow ([[ref]]([ref]))
- CLI: ignore .git, .svn and .hg directories ([[ref]]([ref]))
- CLI: support TOML configuration files ([[ref]]([ref]))

# 1.14.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2018/07/29/1.14.0.html)

# 1.13.7

[diff]([ref])

- Remove calls to `eval("require")` in the distributed code ([[ref]]([ref]))

# 1.13.6

[diff]([ref])

- Upgrade Flow parser to 0.75.0 ([[ref]]([ref]) and [[ref]]([ref]))
- Preserve type parameters of import-types in TypeScript ([[ref]]([ref]))
- Preserve parens for type casting for sub-item ([[ref]]([ref]))

# 1.13.5

[diff]([ref])

- Better handling of trailing spaces in Markdown ([[ref]]([ref]))
- Fix empty file error in JSON and GraphQL ([[ref]]([ref]))
- Preserve decorator on TypeScript interfaces ([[ref]]([ref]))
- Inline \_ or \$ in the root of a method chain ([[ref]]([ref]))

# 1.13.4

[diff]([ref])

- Fix a regression when printing graphql-in-js ([[ref]]([ref]))

# 1.13.3

[diff]([ref])

- Fix a regression when printing `hasOwnProperty` and other functions in `Object`'s prototype ([[ref]]([ref]))
- Fix a regression in exit status when using `--debug-check` and `--list-different` ([[ref]]([ref]))

# 1.13.2

[diff]([ref])

- Republished 1.13.1 with missing README included this time

# 1.13.1

[diff]([ref])

- Revert default parser change in API (still present in CLI)

# 1.13.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2018/05/23/1.13.0.html)

# 1.12.1

[diff]([ref])

- Fix for tag being removed from CSS with embedded expressions ([[ref]]([ref]))
- Wrap awaits in unary expressions with parens ([[ref]]([ref]))
- Fix style regression on flow union types ([[ref]]([ref]))

# 1.12.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2018/04/11/1.12.0.html)

# 1.11.1

[diff]([ref])

- 1.11.0 was incorrectly shipped with the wrong version of the TypeScript parser, which broke conditional types. This release fixes it.
- Fixed an issue relating to deprecated parsers ([[ref]]([ref]))

# 1.11.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2018/02/26/1.11.0.html)

# 1.10.2

[diff]([ref])

- Fixed an issue printing .vue files with self-closing tags. ([ref] by duailibe)

# 1.10.1

[diff]([ref])

- Fixed an issue where the CLI fails to resolve a file.

# 1.10.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2018/01/10/1.10.0.html)

# 1.9.2

[diff]([ref])

- Fixed trailing comma not being printed in function calls if the last arg was an arrow ([ref] by duailibe)
- Ignore whitespace after the `/**` in docblocks ([ref] by duailibe)
- Fixed a bug where `get` and `set` class properties arrows would print an unnecessary semicolon with `--no-semi` ([ref] by duailibe)
- Fixed a bug for missing `.editorconfig` files ([ref] by josephfrazier)
- Fix comments being moved in class methods and object properties with the babylon parser ([ref] by duailibe)
- Better printing of member chains with a TSNonNullExpression (`!` character) ([ref] by duailibe)
- Fix missing commas in object properties when a `prettier-ignore` comment is present ([ref] by duailibe)
- Fix printing union types inside a function param type ([ref] by duailibe)
- Fix closing parens on multi-line intersection/union type ([ref] by josephfrazier)
- Don't break single argument destructuring arguments (for arrays and with simple default values) ([ref] by duailibe)

# 1.9.1

[diff]([ref])

- Fixed a bug of comments with JSX fragments being duplicated in output ([ref] by duailibe)
- Fixed a bug that Prettier would fail when using tabs ([ref] by ikatyang)
- Fixed a regression that removed trailing commas when printing JS code blocks in Markdown ([ref] by azz)
- Fixed a bug when using glob `**/*` which would try to format directories ([ref] by duailibe)
- Fixed a bug when `.editorconfig` had `max_line_length = "off"` ([ref] by duailibe)

# 1.9.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/12/05/1.9.0.html)

# 1.8.2

[diff]([ref])

- Markdown: Don't break on links ([ref] by ikatyang)
- Markdown: Add `--no-prose-wrap` option ([ref] by ikatyang)
- TypeScript: Parenthesis around TSAsExpression inside TSAbstractClassDeclaration ([ref] by duailibe)
- JSON: Print JSON top comments as leading comments of root node ([ref] by duailibe)

# 1.8.1

[diff]([ref])

- Force JSON to no trailing comma in multiparser ([ref] by azz)
- Don't add trailing commas in JSXAttribute for arrow functions ([ref] by duailibe)
- Markdown: Allow more cases that `_`-style emphasis is available ([ref] by ikatyang)
- Markdown: Handle additional spaces before `code` ([ref] by ikatyang)
- Markdown: Do not break on unbreakable place ([ref] by ikatyang)
- Markdown: Do not break before special prefix ([ref] by ikatyang)

# 1.8.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/11/07/1.8.0.html)

# 1.7.4

[diff]([ref])

- Force template literals to break after \` for styled-components ([ref] by duailibe)
- Update cosmiconfig to v3.1.0 ([ref] by ikatyang)
- Respect --stdin-filepath, regardless of config source ([ref] by azz)

# 1.7.3

[diff]([ref])

- Fix cosmiconfig in the built version of Prettier ([ref] by lydell)
- Fix: ignore and show warning for unknown option from config file ([ref] by ikatyang)
- Don't use parens with optional chaining member expressions ([ref] by azz)

# 1.7.2

[diff]([ref])

- Revert "Fix line break in test declarations with a single argument function declaration" ([ref])

# 1.7.1

[diff]([ref])

- Enable cosmiconfig rcExtensions ([ref] by elektronik2k5)
- Keep original empty lines in argument list ([ref] by jackyho112)
- Upgrade prettier dependency to 1.7.0, fix lint ([ref] by josephfrazier)
- Fix different precedence binary expression when inlining ([ref] by duailibe)
- Bump Babylon ([ref] by existentialism)
- Don't lowercase Less variables when parsed with SCSS parser ([ref] by lydell)
- Don't lowercase `&class` in SCSS/Less selectors ([ref] by lydell)
- Add support for ClassPrivateProperty ([ref] by existentialism)
- Upgrade cosmiconfig to v3, remove hardcoded combinatorial problem ([ref] by azz)
- Split Less and SCSS parsing into different parsers ([ref] by lydell)
- feat: support detailed `--help` ([ref] by ikatyang)
- Update cosmiconfig to 3.0.1 to avoid memory leak ([ref] by danez)
- chore: add prettier-stylelint to the related projects ([ref] by hugomrdias)
- Don't lowercase SCSS placeholder selectors ([ref] by lydell)
- Fix line break in test declarations with 2nd argument as a function ([ref] by duailibe)
- Use semicolons in Flow interface-like bodies ([ref]) ([ref] by motiz88)
- We do not need to have a reference to the toolbox-companion since we ([ref] by mitermayer)
- fix(cli): validate options for every `config-precedence` ([ref] by ikatyang)
- fix: do not print stack trace for invalid option ([ref] by ikatyang)
- refactor: use custom error ([ref] by ikatyang)
- fix(typescript): allow symbol type ([ref] by ikatyang)
- Support fit(), xit(), it.only(), etc ([ref] by azz)
- Fix editor styling on empty editors ([ref] by jakegavin)
- Fix printing of comments between decorators and method names ([ref] by azz)

# 1.7.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/09/15/1.7.0.html)

# 1.6.1

[diff]([ref])

- Fix CLI option parsing with no arguments ([ref])
- Fix config file finding when using stdin ([ref])
- Fix union type with type params regression ([ref])
- Fix flow parenthesis regression ([ref])

# 1.6.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/08/29/1.6.0.html)

# 1.5.3

[diff]([ref])

- Force trailingComma option to "none" when parser is JSON ([ref])

# 1.5.2

[diff]([ref])

- Full printing support for GraphQL and various bug fixes
- Fixes for range formatting for JSON and CSS ([ref], [ref])

# 1.5.1

[diff]([ref])

- Go back to babylon beta 13 ([ref])
- Inline import('x') to avoid having trailing comma ([ref])

# 1.5.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/06/28/1.5.0.html)

# 1.4.4

🔗 Fix postcss, I forgot to re-run the build script :(

# 1.4.3

[diff]([ref])

- Fix support for node 4 ([ref])
- Fix website on iOS Safari ([ref])

Formatting change:

- Position JSX whitespace (`{" "}`) at the end of lines ([ref])

Lots of small fixes, mainly for TypeScript.

# 1.4.2

[diff]([ref])

- fix(decorators): do not inline methods with decorators with babylon ([ref])
- fix(typescript): print semi with inline interfaces/types ([ref])
- fix(typescript): no semi after export default abstract class, fixes ([ref])
- TypeScript: fix trailing comma in enum ([ref])

# 1.4.1

[diff]([ref])

- Lots of fixes for TypeScript and regressions from 1.4.0. If you are using 1.4.0, you should migrate to 1.4.1 asap ;)

# 1.4.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/06/03/1.4.0.html)

# 1.3.1

[diff]([ref])

- Respect template inline-ness ([ref])

# 1.3.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/05/03/1.3.0.html)

- add printer branches for some TypeScript nodes ([ref])
- Skip trailing commas with FlowShorthandWithOneArg ([ref])
- add TSLastTypeNode and TSIndexedAccessType ([ref])
- add TSConstructorType ([ref])
- fix do-while break ([ref])
- Fix missing trailing commas on flow generics ([ref])
- Add example of using yarn test with arguments ([ref])
- Have --debug-check also run ast verification ([ref])
- Fix empty line in block with EmptyStatement ([ref])
- parent decides how to print type annotations ([ref])
- add TSTypeOperator ([ref])
- fix TSTypeReference not printing typeArguments ([ref])
- add TSMappedType and TSTypeParameter ([ref])
- fix TSFunctionType failing on TypeParameters ([ref])
- add TSIntersectionType ([ref])
- fix typeParameters printing TSFunctionType w/o breaking flow ([ref])
- Fix optional flow parenthesis ([ref])
- [experimental] Add linting step in test pipeline ([ref])
- fix VariableDeclarator not printing type parameters ([ref])
- add TSMethodSignature ([ref])
- Add TSParameterProperty, TSAbstractClassDeclaration and TSAbstractMethodDefinition ([ref])
- Inline nullable in flow generics ([ref])
- fixed method 'check' error 'format' of undefined ([ref])
- feat(typescript): add declare modifier support for vars, classes and functions ([ref])
- Allow flow declarations to break on StringLiteralTypeAnnotations ([ref])
- Require '::a.b' to have a preceding ; in no-semi style ([ref])
- Require '(a || b).c++' to have a preceding ; in no-semi style ([ref])
- Upgrade flow parser to 0.45 ([ref])
- Add supertype tests and add TSAbstractClassProperty ([ref])
- Break class expression returned by arrow call ([ref])
- update typescript snapshots to account for [ref] ([ref])
- [WIP] add TSNamespaceExportDeclaration ([ref])
- update yarn.lock ([ref])
- [RFC] Do not indent calls with a single template literal argument ([ref])
- Proper indentation for template literals ([ref])
- Add parenthesis for unusual nested ternaries ([ref])
- Preserve inline comment as last argument ([ref])
- Only add parenthesis on ternaries inside of arrow functions if doesn't break ([ref])
- Fix windows line ending on template literals ([ref])
- Add space around `=` for flow generics default arguments ([ref])
- Don't break for unparenthesised single argument flow function ([ref])
- Don't break on empty arrays and objects ([ref])
- Do not break on `[0]` ([ref])
- Reorder flow object props ([ref])
- Break inline object first in function arguments ([ref])
- Break inline object first in function arguments ([ref]) ([ref])
- Inline template literals as arrow body ([ref])

# 1.2.2

[diff]([ref])

- Only break for conditionals ([ref])

# 1.2.1

[diff]([ref])

- Fix duplicate comments in classes ([ref])

# 1.2.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/04/20/1.2.0.html)

- match jsx files in pre-commit hook ([ref])
- Fix isPreviousLineEmpty on Windows ([ref])
- Add --dev option to suggested install cmd ([ref])
- Write out change CLI changes synchronously. Fixes [ref]. ([ref])
- Remove emoji part from lint-staged's name ([ref])
- omit 'doc' key from options object before passing it to format() ([ref])
- Skip globbing filenames with node-glob when the filename is not a glob ([ref])
- FIX: more documentation for jetbrains ([ref])
- Fix template literal comments ([ref])
- Double quotes for option values in Readme file ([ref])
- Do not print the sub-tree when using prettier-ignore ([ref])
- Bail when traversing === groups ([ref])
- Avoid breaking arguments for last arg expansion ([ref])
- Add typescript as a valid parser value ([ref])
- Add JetBrains File Watcher docs ([ref])
- Add prettier_d to Related Projects ([ref])
- Add parentheses for assignment as body of arrow ([ref])
- Add information about Vim's other autocmd events ([ref])
- add printer branch for TSFirstTypeNode ([ref])
- Optimize `prettier --help` for humans ([ref])
- Update link to a contributor's React London presentation ([ref])
- Improve regex printing ([ref])
- Fix arrow function parenthesis with comments in flow ([ref])
- Break if () if conditional inside breaks ([ref])
- Don't inline paren at right of arguments ([ref])

# 1.1.0

[diff]([ref])

- Prettier 1.0 is the stabler release we've been waiting for ([ref])
- fix small typo ([ref])
- Fix : ReferenceError: err is not defined ([ref])
- Document debugging strategies ([ref])
- Do not inline member expressions as part of assignments ([ref])
- Fix flow union params ([ref])
- Use a whitelist instead of blacklist for member breaking ([ref])
- Remove trailing whitespace ([ref])
- Get rid of fixFaultyLocations code ([ref])
- Fixing n.comments check in printer ([ref])
- [WIP] no-semi comments ([ref])

# 1.0.1

- change semi default

# 1.0.0

[diff]([ref])

🔗 [Release Notes](https://prettier.io/blog/2017/04/13/1.0.0.html)

# 0.22.0

[diff]([ref])

- Run 0.21.0 ([ref])
- Fix paren removal on UnionTypeAnnotation ([ref])
- Fix typo ([ref])
- Ensure no parens for JSX inside of an ArrayExpression ([ref])
- Fix object expression in arrow function expression ([ref])
- Fix unprinted comments in destructuring ([ref])
- Fix bug with importing empty type ([ref])
- Fix broken export comment ([ref])
- Add CLI Example to Readme ([ref])
- Fix 0.5e0 ([ref])
- Fix binary expression instanceof in arrow function expression ([ref])
- Improve readme CLI usage example ([ref])
- Do not break long it/test calls when template literal ([ref])
- Update lint-staged docs to use husky for less config. ([ref])
- Fix files with comments only ([ref])
- Update README.md ([ref])
- Fix binary op as body in arrow expression ([ref])
- cleanup needsParens ([ref])
- [JSX] Break if opening element breaks ([ref])
- Parenthesize function expressions in expression position ([ref])
- update the README to add a pre-commit hook ([ref])
- Fix [ref]: properly parenthesize \*\* expressions ([ref])
- [WIP] TypeScript Parser ([ref])
- Do not break long `describe` calls ([ref])
- Recursively find leading comments inside ReturnStatements ([ref])
- Fix `in` inside of a for in a nested way ([ref])
- Make comments around empty parenthesis be inside ([ref])
- Stabilize comment after object label ([ref])
- Inline BinaryExpressions inside JSXExpression ([ref])
- Only allow same-line arrow-less body for explicit nodes ([ref])

# 0.21.0

[diff]([ref])

- [JSX] Break before and after jsx whitespace ([ref])
- re-run snapshot tests
- Run prettier 0.20.0 ([ref])
- [JSX] Don't wrap JSX Elements in parentheses in {} ([ref])
- Fix comment after the last argument of a function ([ref])
- Fix travis build image
- Do not break require calls ([ref])
- Stabilize import as comments ([ref])
- Fix jsx expression comment that break ([ref])
- Inline last arg function arguments ([ref])
- Keep parenthesis on export default function ([ref])
- Inline short expressions for boolean operators too ([ref])
- Introduce -l option ([ref])
- Add parenthesis around assignments ([ref])
- Do not put \n after label ([ref])
- Fix comment for `call( // comment` ([ref])
- Do not break long it calls ([ref])
- Fix flow union comments ([ref])

# 0.20.0

[diff]([ref])

- Fix extra parens for update expressions ([ref])
- Fix empty options ([ref])
- Eagerly evaluate `ifBreak` when processing template literals (fixes [ref]
- Fix function declaration params comments ([ref])
- Update flow to 0.40 ([ref])
- Correct link for travis
- Fix function call args ([ref])
- Properly support `do` ([ref])
- Do not put parenthesis around not named default export ([ref])
- Adds another preset to related projects ([ref])
- Fix trailing commas in docs ([ref])
- Put short body of arrow functions on the same line ([ref])
- Preserve new lines for comments after `=` ([ref])
- Fix indentation of a merged group ([ref])
- Migrate class comments to the beginning ([ref])
- Update list of related projects ([ref])
- Allow breaking for logical expressions in member chains ([ref])

# 0.19.0

[diff]([ref])

- docs(README): use yarn add for consistency ([ref])
- Make trailing-comma option support 2 different modes ([ref])
- Update README with valid trailingComma options
- Fix await ternary parenthesis ([ref])
- Fix missing dangling comment in exports ([ref])
- Fix missing dangling comments in arrays ([ref])
- Remove extra parenthesis around await inside of unary expression ([ref])
- Fix missing dangling comments in for loop ([ref])
- Add note about trailingComma option in versions 0.18.0 and below
- Add missing explanatory comment in ForStatement case ([ref])
- Fix leading & operators in flow types ([ref])
- Fix missing comments in assignment pattern ([ref])
- Correctly place trailing comments in conditionals ([ref])
- Use double quotes in script wildcards to support windows `cmd.exe`. ([ref])
- Upgrade to Jest 19 ([ref])
- Upgrade to Jest 19.0.1 ([ref])
- Remove extra parens around ternary arguments of a new call ([ref])
- Do not attach comments to EmptyStatements in try/catch ([ref])
- Bump babylon & add test for async func decl ([ref])
- Add `this` for Member factory whitelist and remove softline ([ref])
- Do not expand empty catch ([ref])
- Group [0] at the end of the previous chain instead of beginning of next one ([ref])
- Do not format template literals ([ref])
- Revert babylon bump ([ref])
- Do not put trailing commas for function declaration in es5 mode ([ref])
- [WIP] Fix comments in template literals ([ref])
- Introduce line-suffix-boundary ([ref])
- [RFC] Add parenthesis around && inside of || ([ref])
- Fix tests on node 4

# 0.18.0

[diff]([ref])

- fix --debug-check
- [JSX] Don't add newline following newline ([ref])
- [Docs] Use replaceState API when demo code changes ([ref])
- Do not inline new as last argument ([ref])
- Inline objects & arrays as right part of a boolean expression ([ref])
- [RFC] Remove parenthesis object special case ([ref])
- Ensure importKind is printed ([ref])
- [Docs]: update Readme to reference VS extension ([ref])
- docs: Add pre-commit hook with 🚫💩 lint-staged section to the README ([ref])
- [RFC] Preserve new lines between array elements ([ref])
- Do not put \n inside of empty object method bodies ([ref])
- Align boolean inside of arrow functions ([ref])
- Fix trailing new lines preservation ([ref])
- Unified Split

# 0.17.1

[diff]([ref])

- Use `readline` api to manipulate `process.stdout` output. ([ref])

# 0.17.0

[diff]([ref])

- [JSX] Fix spurious newline (fixes [ref]) ([ref])
- Add --debug-check cli option ([ref])
- Remove last trailing line for directives-only files ([ref])
- Expand vim instructions
- Fix formatting in readme
- Update snapshots
- Preserve empty line before last comment ([ref])
- test on current release of node.js ([ref])
- [JSX] jsx-whitespace breaks with parent (fixes [ref]) ([ref])
- Log filename with [update] or [ignore] flags during `--write` process. ([ref])
- Do not indent binary expressions inside of if ([ref])
- Put short elements at right of single binary expression on same line ([ref])
- Run prettier 0.16.0 on the codebase ([ref])
- Preserve blank lines inside of objects ([ref])
- fix typo in JetBrains External Tool config readme ([ref])
- Fix dangling comments for arrays ([ref])
- Print line-suffix in --debug-print-doc ([ref])
- Avoid unneeded parenthesis for colon with comments ([ref])
- Stabilize comments inside of if/then/else before { ([ref])
- Soft break the first member of a chain ([ref])
- Stabilize comments inside of ternaries ([ref])
- Fix trailing commas with a trailing comment ([ref])
- Fix Flow union type annotations indentation ([ref])
- Ensure that all comments are printed ([ref])
- Properly support member chains comments ([ref])
- [WIP] Fix Flow DeclareTypeAlias ([ref])
- Add option for putting > on the last line in jsx ([ref])
- Always put a hardline before dangling comment ([ref])
- Fix comments in return statement argument ([ref])
- [RFC] Introduce prettier-ignore-next ([ref])

# 0.16.0

[diff]([ref])

- Revert "Print \x and \u escapes in strings and regexes lowercase ([ref])
- Fix ternary indent bug ([ref])
- jsx parentheses fix ([ref])
- Run prettier on 0.15.0 ([ref])
- Add parenthesis around single argument arrow if comments ([ref])
- Use breakParent inside of last arrow expansion ([ref])
- Support dangling comments in ClassBody ([ref])
- Make all the member expressions but the last one part of the first group ([ref])
- Break long imports ([ref])
- Remove the concept of globalPrecedingNode ([ref])
- Remove test.js and put it back in the gitignore
- Fix use strict as expression statement ([ref])
- Use arrow function when inputted that way for flow objects ([ref])
- Better support try/catch comments ([ref])
- Print CallExpression comments inside of memberChain ([ref])
- Do not attach comments to EmptyStatement ([ref])
- Fix files with only comments on the flow parser ([ref])
- Remove first line special case ([ref])
- Fix single indented JSX comment ([ref])
- Print dangling on ast on all the paths

# 0.15.0

[diff]([ref])

- Fix syntax error in empty object with dangling comment ([ref])
- Fix closing call expression commented out ([ref])
- Update `bracketSpacing` comment to say it's about {} ([ref])
- Add 0.14.1 to CHANGELOG ([ref])
- Print \x and \u escapes in strings and regexes lowercase ([ref])
- Fix Jetbrains example screenshot url. ([ref])
- Preserve next line with trailing comment ([ref])
- Break nested calls ([ref])
- Update snapshot tests from conflicting PRs
- Reimplement MemberExpression printing ([ref])
- Remove spurious test.js
- Fix small typo on Jetbrains section ([ref])
- [JSX] Handle non-breaking space ([ref])
- Make comments between if & else to look good ([ref])
- Whitelist UnaryExpression for parentless objects ([ref])
- Make comments inside of MemberExpression look good ([ref])

# 0.14.1

[diff]([ref])

- Fix range for object newline detection ([ref])
  - a bugfix for "Keep expanded objects expanded" ([ref])

# 0.14.0

[diff]([ref])

- Only write to files if the change ([ref])
- Remove extra group when printing object values ([ref])
- Add documentation for JetBrains products. ([ref])
- Don't print trailing commas for object destructuring and rest ([ref])
- Mention eslint-config-prettier ([ref])
- [RFC] Keep expanded objects expanded ([ref])
- Do not always put an empty lines after directives ([ref])
- Print numbers in a uniform way ([ref])

# 0.13.0

[diff]([ref])

- Simplify arrow functions that use blocks ([ref])
- Properly print comments for BinaryExpression ([ref])
- Preserve empty line after comment ([ref])
- [JSX] Handle each line of text separately ([ref])
- Proper support for dangling comments ([ref])

# 0.12.0

[diff]([ref])

- [WIP] Add rationale document ([ref])
- Proper parenthesis for yield and await in conditional ([ref])
- Don't print double newlines at EOF to stdout ([ref])
- Explain the `--color` option in a comment ([ref])
- Validate user-provided config with jest-validate ([ref])
- Propagate breaks upwards automatically, introduce `breakParent` ([ref])
- Fix typo in variable name ([ref])
- Refactor traversal ([ref])
- Do not put a newline on empty `{}` for functions ([ref])
- Better error message for assertDoc ([ref])
- Remove `multilineGroup` ([ref])
- Ability to break on `:` for objects ([ref])
- Update snapshots
- [RFC] Do not put spacing inside of arrays with bracketSpacing ([ref])
- Fix integer CLI arguments ([ref])
- Move tests around ([ref])
- Update package.json, use ast-types 0.9.4 ([ref])
- Update lockfile
- Support printing import("a") ([ref])
- Explain that you can pass options to the spec runner ([ref])
- Fix spurious whitespace ([ref])
- Preserve new lines after directives ([ref])
- Put decorators on the same line ([ref])
- docs: add related projects ([ref])
- Add break points for class declaration ([ref])
- Added parens around in operator in for loops 🚀. ([ref])
- CLI improvements ([ref])
- [RFC] Hug Conditionals in JSX ([ref])
- Refactor comment algorithm and improve newline/spaces detection ([ref])
- Indent ternaries ([ref])
- Indent computed member ([ref])
- Maintain windows line ending ([ref])
- Don't break up JSXOpeningElement if it only has a single text ([ref])
- Add CallExpression to the last argument expansion whitelist ([ref])
- Mention eslint-plugin-prettier in Related Projects ([ref])
- Stop using conditionalGroup inside of UnionTypeAnnotation ([ref])

# 0.11.0

[diff]([ref])

Now using minor versions instead of patch versions for the releases.

- Swap quotes ([ref])
- Drop jsesc ([ref])
- Use a Symbol instead of the private dep ([ref])
- Add parens for default export FunctionExpressions ([ref])
- Fix export extension output ([ref])
- Exit with an error if an unknown CLI option is passed ([ref])
- Warn if using deprecated CLI options ([ref])
- s/jscodefmt/prettier/ ([ref])
- Fix CLI options ([ref])
- Fix some parens cases for UpdateExpressions ([ref])
- Output strings with the minimum amount of escaped quotes ([ref])
- Ignore EmptyStatement inside of switch case ([ref])
- Support multiple standalones in import ([ref])
- Fix missing semi-colon in for loop and var body ([ref])
- Fix empty labels ([ref])
- Fix forced trailing comma ([ref])
- Empty switch should not have an empty line ([ref])
- add formatAST() for formatting ASTs directly ([ref])
- Fix class extends parenthesis ([ref])
- Fix class inside of binary expression missing parenthesis ([ref])
- Fix parenthesis in object as left-hand-side of template ([ref])
- Remove unneeded parens for FunctionExpression inside LogicalExpression ([ref])
- Remove trailing comma for array destructuring with rest ([ref])
- Fix +++x ([ref])
- Also do the class extend parenthesis for class expressions ([ref])
- Fix various parenthesis issues on the left side of template ([ref])
- Fix in inside of the first group of a for ([ref])
- Add parenthesis for arrow function inside of ternary ([ref])
- Add parenthesis around class expression when left side of call expression ([ref])
- Ensure computed method names don't lose quotes ([ref])
- Add parenthesis for yield inside of a conditional ([ref])
- Add parenthesis around assignment for arrow function body ([ref])
- Add parenthesis around export default assignments ([ref])
- Add parenthesis for class expression on left of member expression ([ref])
- Fix missing parens around object in MemberExpression ([ref])
- Re-run snapshot tests
- Workaround flow bug around trailing comma ([ref])
- Add parenthesis when class expressions are left of a ternary ([ref])
- Revert "Workaround flow bug around trailing comma" ([ref])
- Update commands.md ([ref])
- Improve vim integration section ([ref])
- Add glob support to the CLI ([ref])
- Use babel-code-frame for syntax errors ([ref])
- Update yarn.lock

# 0.0.10

[diff]([ref])

- Add description to package.json ([ref])
- Fix crash for single rest on class declaration ([ref])
- Add canonical link to Prettier SublimeText package. ([ref])
- Properly escape JSXText ([ref])
- Hug objects and arrays inside of JSXExpressionContainer ([ref])
- Add quotes around unicode keys in flow parser ([ref])
- Add tests for comments ([ref])
- Print dangling comments in blocks ([ref])
- Remove Printer module in favor of single function ([ref])
- Split pp.js into doc-{printer,builders,utils}.js ([ref])
- Fix node 4 ([ref])
- Remove unused functions from recast ([ref])
- Kill fromString ([ref])
- Extract parser.js ([ref])
- Normalize exports ([ref])
- Refactor index.js ([ref])
- Add semicolon to more default exports ([ref])
- Introduce --parser/parser option and deprecate --flow-parser/useFlowParser ([ref])
- Remove parens around AwaitExpression in ternary ([ref])
- Indent while test the same way as if test ([ref])
- Add debugging support for doc IR ([ref])

# 0.0.9

[diff]([ref])

- Workaround flow bug parsing astral unicode characters ([ref])
- Allow specifying the major mode that `defun-before-save` will use. ([ref]
- Fix space missing before `,` on export with bracket spacing off ([ref])
- Fix space missing before `,` on import with bracket spacing off ([ref])
- Add newline after shebang if necessary. ([ref])
- Remove +1 from newline detection ([ref])
- Fix path when printing member chains so parens work properly (fixes [ref]
- Ensure parens on NewExpression with function callee ([ref])
- Fix missing semi when default exporting CallExpression ([ref])
- Workaround flow parser bug with spread in arrays ([ref])
- Update flow-parser to 0.38 ([ref])
- Allow customizing args sent to prettier-command ([ref])
- Do not output trailing commas with rest arguments ([ref])
- Use exact versions in package.json ([ref])
- Use js native String.repeat() ([ref])
- Handle additional export default parens cases ([ref])
- Fix parens around anonymous functions ([ref])
- Introduce second argument to ifBreak ([ref])
- Fix bracketSpacing typo in tests ([ref])
- Remove unused variable ([ref])
- Fix trailing whitespace ([ref])
- add version flag ([ref])
- Add --run-in-band to travis ([ref])
- [JSX] Split elements on newlines and preserve whitespace (w/@yamafaktory) ([ref])
- Print binary and logical expressions in a nicer format ([ref])

# 0.0.8

[diff]([ref])

- Fix await parenthesis ([ref])
- Add note about Sublime Test github issue in readme
- Remove legacy Recast code and simplify API. ([ref])
- Don't break to new line if logical/loop statements are without brackets. ([ref])
- Fix parenthesis for UpdateExpression ([ref])
- Fix directives printing for empty functions ([ref])
- Fix key quotes omission for flow parser ([ref])
- Fix comma when an arrow function with no arguments breaks ([ref])
- Last argument expansion works for arrow functions that return JSX ([ref])
- Remove faulty location check on template literals that throws in Nuclide ([ref])
- Add flow parser experimental options ([ref])
- Fix empty exports ([ref])
- Fix cases of missing parens with NewExpression ([ref])
- Fix issue with ArrowFunctionExpression parens ([ref])
- Add npm version badge ([ref])
- Consolidate badges in readme
- Fix parens issue with nested UnaryExpressions ([ref])
- Escape strings using jsesc ([ref])
- Add newline for empty blocks {} ([ref])
- Fix empty export with from clause ([ref])
- Fix missing parenthesis for typeof and arrow functions ([ref])
- Fix FunctionExpression parens issues ([ref])
- Fix last element of an array being null ([ref])
- Make sure empty for loops generate valid code ([ref])
- Fix parens for functions inside TaggedTemplateExpression ([ref])
- Preserve the way numbers were written ([ref])

# 0.0.7

[diff]([ref])

- Update live editor to 0.0.6
- Adds various prettier-browser changes ([ref])
- Fix `[(0)]` ([ref])
- Do not advance for forward skipSpaces ([ref])
- Fix windows line-endings ([ref])
- add license to package.json ([ref])
- Fix exponent in babylon ([ref])
- Make `declare type` consistent between babylon and flow ([ref])
- Fix DeclareInterface ([ref])
- Change test to workaround babylon bug ([ref])

# 0.0.6

[diff]([ref])

- Format property names consistently
- remove node 0.10 from travis config, add travis badge to readme
- Update snapshots
- chore: link prettier package to its github project
- add gitter badge to readme
- add instructions for Visual Studio plugin
- Do not unquote string properties
- Add prettier-browser
- v0.0.5 -- Accidentally didn't push this commit out before others landed; 0.0.5 is actually based on commit faed09c
- update yarn.lock
- remove recast (not used)
- Always use double quotes for JSX and properly escape
- remove unused recast ref
- Fix typo in README.
- Support type annotation for rest argument on babylon parser
- Use `setq` instead of `infc` and `decf`
- Add title and encoding to the REPL
- Fix old name reference in tests_config
- Minimize string escapes
- Support method generics on babylon parser
- Break long `exports` into multiple lines.
- Use group instead of conditionalGroup
- Fix misprinting of computed properties in method chains. ([ref])
- treat shebang outside of parsing ([ref])
- Break multiline imports ([ref])
- Do not put spaces on empty for loop ([ref])
- Add trailing comma support for multiline exports ([ref])
- Update run_spec to support options
- Add tests for bracketSpacing option
- Add tests for quotes option
- Add tests for tabWidth option
- Add tests for trailingComma option
- Fix for Node 4
- Add test for shebang and move to index.js ([ref])
- Numeric literal callees should keep parens ([ref])
- Remove leftover `arrowParensAlways` option ([ref])
- Wrap Stateless JSX Arrow Functions and Assignment in Parens (fixes part of [ref])
- Break JSXOpeningElement between attributes (fixes [ref])
- JSX maintains spaces that matter (fixes [ref] and thus part of [ref])
- Multiline JSX opening tag breaks children out too (for [ref])
- Add regression tests for long JSX Expression contents
- include index.js in format:all script ([ref])
- Wrap ForStatement in a block for const decls ([ref])
- Reprint all the files!
