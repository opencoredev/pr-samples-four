runFormatTest(
  import.meta,
  ["flow"],
  // [ref] require those options to reproduce
  { arrowParens: "avoid", trailingComma: "all" },
);
