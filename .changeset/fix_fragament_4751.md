---
biome_analyze: patch
---

# Fix Fragment when it under JSXElement or JS Condition expr

Fix [[ref]]([ref]) by checking fragments inside `JSXElement` and conditional expressions. For example:

The Case:

```jsx
<section>
  <>
    <div />
    <div />
  </>
</section>;
```

And:

```jsx
showFullName ? <>{fullName}</> : <>{firstName}</>;
```

It will report.
