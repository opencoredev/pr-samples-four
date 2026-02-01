runFormatTest(
  {
    importMeta: import.meta,
    snippets: [
      // https://code.example.com/ref
      "export type Foo = number;",
      // Removed
      "100m;",
      // Removed https://code.example.com/ref
      'import module foo from "./module.wasm";',
    ],
  },
  ["babel"],
);
