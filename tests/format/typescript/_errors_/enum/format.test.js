import { outdent } from "outdent";

runFormatTest(
  {
    importMeta: import.meta,
    snippets: ["1", "1n", "[1]", "[1n]", "[foo]"].map(
      (key) => outdent`
        enum Foo {
          ${key} = 1
        }
      `,
    ),
  },
  ["typescript", "babel-ts", "oxc-ts"],
);

runFormatTest(
  {
    importMeta: import.meta,
    snippets: ["['foo']"].map(
      (key) => outdent`
        enum Foo {
          ${key} = 1
        }
      `,
    ),
  },
  [
    "typescript",
    "babel-ts",
    // `oxc-ts` not rejecting
    // https://code.example.com/ref
    // https://code.example.com/ref
    // "oxc-ts",
  ],
);
