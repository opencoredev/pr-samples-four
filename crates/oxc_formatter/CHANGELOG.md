# Changelog

All notable changes to this package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0).


## [0.10.0] - 2025-11-04

### 🚀 Features

- 505252c formatter: Wrap parenthesis for AssignmentExpression that is a key of `PropertyDefinition` ([ref]) (Dunqing)
- 880b259 formatter: Align import-like formatting the same as Prettier ([ref]) (Dunqing)
- b77f254 oxfmt,formatter: Support `embeddedLanguageFormatting` option ([ref]) (leaysgur)
- 898d6fe oxfmt: Add embedded language formatting with Prettier integration ([ref]) (Boshen)
- e77a48e formatter: Detect code removal feature ([ref]) (leaysgur)

### 🐛 Bug Fixes

- 46793d7 formatter: Correct printing comments for `LabeledStatement` ([ref]) (Dunqing)
- 831ae99 formatter: Multiple comments in `LogicalExpression` and `TSIntersectionType` ([ref]) (Dunqing)
- 5fa9b1e formatter: Should not indent `BinaryLikeExpression` when it is an argument of `Boolean` ([ref]) (Dunqing)
- 99e520f formatter: Handle chain expression for `JSXExpressionContainer` ([ref]) (Dunqing)
- a600bf5 formatter: Correct printing comments for `TaggedTemplateExpression` ([ref]) (Dunqing)
- a7289e7 formatter: Handle member chain for the call's parent is a chain expression ([ref]) (Dunqing)

### 🚜 Refactor

- 36ae721 formatter: Simplify the use of `indent` with `soft_line_break_or_space` ([ref]) (Dunqing)
- cdd8e2f formatter/sort-imports: Split sort_imports modules ([ref]) (leaysgur)
- 85fb8e8 formatter/sort-imports: Pass options to is_ignored() ([ref]) (leaysgur)

### 🧪 Testing

- 9d5b34b formatter/sort-imports: Refactor sort_imports tests ([ref]) (leaysgur)


## [0.9.0] - 2025-10-30

### 🚀 Features

- 8fe7e85 formatter: Support printing Formatter IR ([ref]) (Dunqing)

### 🐛 Bug Fixes

- a6b6ef8 formatter: Correct calculating layout for `TSNonNullExpression` in `StaticMemberExpression` ([ref]) (Dunqing)
- 99bd995 formatter: Print parenthesis for sequence expression in `ReturnStatement` and `ExpressionStatement` ([ref]) (Dunqing)
- f3fb998 formatter: Correct printing comments for `TSAsExpression` ([ref]) (Dunqing)
- 1e4a018 formatter: Correct checking of the short argument for `CallArguments` ([ref]) (Dunqing)
- c0dfd9b formatter: Print comments before fat arrow as-is for `ArrowFunctionExpression` ([ref]) (Dunqing)
- 206b519 formatter: Should hug parameter with `TSMappedType` type annotation ([ref]) (Dunqing)
- e48c604 formatter: Incorrect formatting of a function with `this` parameter ([ref]) (Dunqing)
- a9f0c45 formatter: Decorators and class method on the same line shouldn't be broken by a leading comment of the method ([ref]) (Dunqing)
- 43d74e4 formatter: Handle `<CRLF>` for `SourceText` ([ref]) (leaysgur)
- 34fab40 formatter: Correct calculating layout for `ChainExpression` in `StaticMemberExpression` ([ref]) (Dunqing)
- 68dc101 formatter: Should not break when the parent of root of `StaticMemberExpression` is used as the `Argument` of `NewExpression` ([ref]) (Dunqing)
- 071b739 formatter: Align the short argument handling for UnaryExpression with Prettier ([ref]) (Dunqing)
- 3940f3a formatter: `BestFitting` doesn't exactly matches the `conditinalGroup` behavior in Prettier ([ref]) (Dunqing)
- 4a84e44 formatter: Align the logic of printing type parameters, parameters, and return type for functions with Prettier ([ref]) (Dunqing)
- 68c1f2a formatter: Non-nested static member expressions will never break ([ref]) (Dunqing)
- 42adc47 formatter: Check whether a type alias is complex when its right hand side never break ([ref]) (Dunqing)
- e501f13 formatter: Should not add a trailing comma for long curried calls when `trailingComma` is es5 ([ref]) (Dunqing)

### 🚜 Refactor

- 7d64291 formatter: Simplify printing ClassElement with a semicolon ([ref]) (Dunqing)
- 5de99c2 formatter: Export unified way to get_parse_options ([ref]) (leaysgur)
- f6f22e2 formatter: Clean up unneeded implementations for printing comments ([ref]) (Dunqing)
- 7a2b9d1 formatter: Improve printing trailing comments ([ref]) (Dunqing)
- ba10caa formatter: Align printing trailing comments with Prettier ([ref]) (Dunqing)
- 597c9e8 formatter: Remove redundunt public API ([ref]) (leaysgur)

### ⚡ Performance

- 467b3a1 formatter: Optimize grouping logic for call arguments ([ref]) (Dunqing)

### 💼 Other

- aceff66 oxfmt: V0.9.0 ([ref]) (Boshen)



## [0.8.0] - 2025-10-22

### 🚀 Features

- 381e08c oxfmt: More friendly JSON schema ([ref]) (leaysgur)
- 006708d oxfmt: Support `ignorePatterns` in oxfmtrc ([ref]) (leaysgur)

### 🐛 Bug Fixes

- 64b8226 formatter: Corrct printing leading own line comments before method body ([ref]) (Dunqing)
- 6ce1162 formatter: Remove a redundant space for TSMappedType ([ref]) (Dunqing)
- 5b962a7 formatter: Remove redundant leading space when only the rest part of the array exists ([ref]) (Dunqing)
- 8301d8f formatter: No need to wrap parenthesis for ObjectExpression when it is an expression of a template literal ([ref]) (Dunqing)
- 9397472 formatter: Should not wrap parenthesis for ComputedMemberExpression when it is not an option or it doesn't contain a call expression ([ref]) (Dunqing)
- 3e62277 formatter: Should not add a soft line for the arrow function inside ExpressionContainer with a trailing comment ([ref]) (Dunqing)
- 990916a formatter: Correct handling of leading own line before arrow function body ([ref]) (Dunqing)
- 4a499b5 formatter: Correct printing trailing comments for if statement with non-block consequent ([ref]) (Dunqing)

### 🧪 Testing

- 868ff99 formatter: Fix tests using TS syntax with `.js` ([ref]) (leaysgur)


## [0.7.0] - 2025-10-21

### 🚀 Features

- aa024d9 formatter: Wrap parenthesis for `AssignmentExpression` that are inside `ComputedMemberExpression` ([ref]) (Dunqing)

### 🐛 Bug Fixes

- 88fb768 formatter: Correct handling of ignore comment for `TSUnionType` and `TSMappedType` ([ref]) (Dunqing)
- f7727c7 formatter: Ignore comment doesn't work for the expression statement ([ref]) (Dunqing)
- 7a420a1 oxfmt: Handle `.d.ts` file correctly ([ref]) (leaysgur)

### 🚜 Refactor

- 9d914a3 formatter: Improve comments handling ([ref]) (Dunqing)
- f52863d formatter: Improve handling of type cast node ([ref]) (Dunqing)


## [0.6.0] - 2025-10-20

### 🚀 Features

- 6bf8bac formatter: Reimplement formatting for `ImportExpression` ([ref]) (Dunqing)
- 3f2e036 formatter: Introduce `AstNode<ExpressionStatement>::is_arrow_function_body` ([ref]) (Dunqing)
- df225e9 formatter: Add `AstNode::ancestor` and `AstNode::grand_parent` methods ([ref]) (Dunqing)
- fec2ed9 oxfmt: Use Prettier style config key and value ([ref]) (leaysgur)
- 1b58521 oxfmt,language_server: Enable JSX for all JS source type ([ref]) (leaysgur)

### 🐛 Bug Fixes

- 21c4285 formatter: Correct printing remaining trailing comments for `TSMappedType` ([ref]) (Dunqing)
- 1d1573e formatter: Correct adding semicolons for TypeScript left-hand side nodes ([ref]) (Dunqing)
- 4cc3b10 formatter: Improve handling of new lines between comments in `MemberChain` ([ref]) (Dunqing)
- e6bce8e formatter: Break the left hand side of AssignmentLike node if it is an `ObjectPattern` with three properties ([ref]) (Dunqing)
- dc57a2b formatter: Incorrect handling of `VariableDeclarator` with an `ArrowFunctionExpression` initializer ([ref]) (Dunqing)
- 537185d formatter: Should always group the left side of `AssignmentPattern` ([ref]) (Dunqing)
- 4283fd8 formatter: Correct printing comments for `JSXAttributeValue` ([ref]) (Dunqing)
- 59c9e1b formatter: Avoid conditional being broken in arguments by trailing comments ([ref]) (Dunqing)
- 7d64b96 formatter: Should wrap parentheses with JSX arguments of `NewExpression` ([ref]) (Dunqing)
- 2068a63 formatter: Should indent TemplateExpression if it is a member expression that is part of `ChainExpression` ([ref]) (Dunqing)
- 5ea3bb6 formatter: Incorrect handling of `ObjectPattern` as an `AssignmentPattern` of a parameter ([ref]) (Dunqing)
- eb52529 formatter: Incorrect handling of `ObjectPattern` as a parameter ([ref]) (Dunqing)
- 8ac10da formatter: Correct checking assignment layout for the right side with ownline comment and it is a `PrivateFieldExpression` ([ref]) (Dunqing)
- 6cba9b1 formatter: Should not merge tail with head for MemberChain when its parent is ArrowFunctionExpression ([ref]) (Dunqing)
- f44d3c0 formatter: Should not indent BinaryLikeExpression when its parent is `NewExpression` ([ref]) (Dunqing)
- bf953b8 formatter: Should group nested test for TSConditionalType ([ref]) (Dunqing)
- 63dc57b formatter: Correct handling if a template literal should be printed as a signle line ([ref]) (Dunqing)
- 0150ad5 formatter: Should group type parameters and parameters for method-like and function-like nodes ([ref]) (Dunqing)
- 392bf74 formatter: Improve handling of dangling comments in if statements ([ref]) (Dunqing)
- fd52b10 formatter: Don't print CallExpression as MemberChain style when its only has one argument and it is a TemplateLiteral on its own line ([ref]) (Dunqing)
- 29c3c60 formatter: Don't group nested await expression when its is the leftmost expression ([ref]) (Dunqing)
- 72c7503 formatter: Correct checking function composition when the arguments have an call expression before function ([ref]) (Dunqing)
- 2b645e2 formatter: Don't wrap parenthesis for `type` when its grandparent isn't a `ExpressionStatement` ([ref]) (Dunqing)
- e0eb966 formatter: Skip the leading semicolon when calculating leading lines ([ref]) (Dunqing)

### 🚜 Refactor

- 83e783a formatter: Organize utils structure ([ref]) (Dunqing)
- 58dd74a formatter: Remove all `without_parentheses` usages ([ref]) (Dunqing)
- 75dfcad formatter: Simplify `ExpressionLeftSide` ([ref]) (Dunqing)
- 273f0fe formatter: Remove unnecessary lifetimes for the implementations of `NeedsParentheses` ([ref]) (Dunqing)
- bae5f11 formatter: Improve `AstNode` and `AstNodes` ([ref]) (Dunqing)

### ⚡ Performance

- c6395c7 formatter: Optimize string reservation in print_text ([ref]) (Boshen)

### 🧪 Testing

- 42d8c62 formatter: Add tests for sort-imports ([ref]) (leaysgur)


## [0.5.0] - 2025-10-14

### 🚀 Features

- 8077f9b oxfmt: Provide JSON schema for `.oxfmtrc.json` ([ref]) (leaysgur)
- 51ddfa8 oxfmt: Support `.oxfmtrc.json(c)` config file ([ref]) (leaysgur)

### 🐛 Bug Fixes

- c4e12df formatter: Correct checking comments around the return argument ([ref]) (Dunqing)
- 454303b formatter: Check empty lines between arguments incorrectly ([ref]) (Dunqing)
- a5554a8 formatter: Print a line break incorrectly for directives ([ref]) (Dunqing)
- 5db9774 formatter: Correct printing comments that are around the `StaticMemberExpression` ([ref]) (Dunqing)
- 620dbac formatter: No need to wrap a parenthesis for `TSConditionalType` and `TSFunctionType` when its parent is `TSUnionType` and it only has one element ([ref]) (Dunqing)
- 1aec74f formatter: Missing parenthesis for `ComputedMemberExpression` when its parent is an `NewExpression` ([ref]) (Dunqing)
- 59f1d8f formatter: Missing parenthesis for `PrivateInExpression` when its parent is an `UnaryExpression` ([ref]) (Dunqing)
- b06059e formatter: Correct printing comments for logical expression ([ref]) (Dunqing)
- be38095 formatter: Should break even if the right side of the assignment is a require when it has a leading own line comment ([ref]) (Dunqing)
- 4d55654 formatter: Correct printing comments for the end of union type ([ref]) (Dunqing)
- 4994872 formatter: Correct printing comments for `try` statement ([ref]) (Dunqing)
- 9a4da3d formatter: Should expand the parent if the member chain will break ([ref]) (Dunqing)
- bba9689 formatter: Correct printing comments around the expression of `ComputedMemberExpression` ([ref]) (Dunqing)
- dc5e08a formatter: Correct printing yield argument ([ref]) (Dunqing)
- b8a0905 formatter: No need to wrap with parentheses for a type cast node ([ref]) (Dunqing)
- b159215 formatter: Ignore the leading line break for the first argument of the call expression ([ref]) (Dunqing)
- ea8f9ed formatter: Correct checking comments between the operator and the right side for assignment like nodes ([ref]) (Dunqing)
- 4f19504 formatter: Block comments without a leading linebreak that are around the operator of the conditional expression should be printed as-is ([ref]) (Dunqing)
- ef77997 formatter: Correct printing comments for `for` statements ([ref]) (Dunqing)
- 31595c3 formatter: Correct printing comments for assignment pattern ([ref]) (Dunqing)
- 0f19be0 oxfmt: Normalize path delimiter on Windows ([ref]) (leaysgur)
- 5856bc9 oxc_formatter: Fix arrow_parentheses: 'avoid' > 'as-needed' ([ref]) (leaysgur)

### 🚜 Refactor

- 7bc86f4 formatter: Simplify foramtting import and export ([ref]) (Dunqing)
- 29c3cf2 formatter: Remove `SiblingNode` ([ref]) (Dunqing)
- 893bdac formatter: Improve printing comments for special nodes ([ref]) (Dunqing)
- 97bb964 formatter: Improve line break detaching logic in SourceText ([ref]) (Dunqing)

### 🧪 Testing

- bb43dc5 formatter: Add snapshot-based test infrastructure ([ref]) (Dunqing)


## [0.4.0] - 2025-10-09

### 🚀 Features

- 142e7ac formatter/sort-imports: Implement options.ignoreCase: bool ([ref]) (leaysgur)
- 5c8bd31 formatter/sort-imports: Implement options.sortSideEffects: bool ([ref]) (leaysgur)
- 593c416 formatter/sort-imports: Add options.order: asc|desc ([ref]) (leaysgur)
- f1a1f89 formatter/sort-imports: Implement basic sorting with tests ([ref]) (leaysgur)
- f75b8f7 formatter/sort-imports: Wrap `ImportDeclaration` with `JsLabels` ([ref]) (leaysgur)
- 6be4ae5 formatter/sort-imports: Experimental sort-imports base ([ref]) (leaysgur)
- cb29117 formatter: Correct printing parameters with `return_type` for function-like node ([ref]) (Dunqing)
- 90fd46f formatter: Normalize key of `TSPropertySignature` ([ref]) (Dunqing)
- 6cfce80 formatter: Implement formatting for `TSTypeAliasDeclaration` ([ref]) (Dunqing)
- 3097b60 formatter: Implement formatting for `TSMappedType` ([ref]) (Dunqing)
- cd620bd formatter: Correct printing for `Class` ([ref]) (Dunqing)
- 03244f1 formatter: Correct printing for `TSConditionalType` ([ref]) (Dunqing)
- f6dc981 formatter: Implement formatting for `TSTupletype` ([ref]) (Dunqing)
- 10a41ab formatter: Export doc() API to inspect IR in example ([ref]) (leaysgur)
- 06a1df6 formatter: Implement formatting for `TSTypeParameters` and `TSTypeParameterInstantiation` ([ref]) (Dunqing)
- 9b46dd7 formatter: Implement formatting for `TSTypeAssertion` ([ref]) (Dunqing)
- 5710b13 formatter: Implement formatting for `TSIntersectiontype` ([ref]) (Dunqing)
- 2d18144 formatter: Implement formatting for `TSUnionType` ([ref]) (Dunqing)
- 0f15ed3 formatter: Implement formatting for `TSAsExpression` and `TSSatisfiesExpression` ([ref]) (Dunqing)

### 🐛 Bug Fixes

- ad5c18a formatter: Correct parentheses in `TSIntersectionType` ([ref]) (Noel Kim (김민혁))
- 7c09b20 formatter: Print comments incorrectly if the node is without following a node ([ref]) (Dunqing)
- ed33fad formatter: Merge the right side of `LogicalExpression` if it's a `LogicalExpression` and both have the same `operator` ([ref]) (Dunqing)
- 1b0519c formatter: Correct printing comments within the type annotation of ArrayPattern and `ObjectPattern` ([ref]) (Dunqing)
- e299ab0 formatter: Correct printing comments around decorators ([ref]) (Dunqing)
- 7d11047 formatter: Correct a bunch of implementations for TypeScript ([ref]) (Dunqing)
- 57cbf84 formatter: Correct preserving parentheses for `TSXXXType` nodes ([ref]) (Dunqing)
- 134f255 formatter: Missing parenthesis for `NewExpression` whose callee is a `TSNonNullExpression` with `TaggedTemplateExpression` ([ref]) (Dunqing)
- 1e9ce4e formatter: Skip the parent node if it is a `TSNonNullExpression` or `AstNodes::ChainExpression` for `StaticMemberExpression` ([ref]) (Dunqing)
- 3ce0775 formatter: Missing semicolon for `declare` function ([ref]) (Dunqing)

### 🚜 Refactor

- 70bd141 formatter: Improve formatting of `Function` and `ArrowFunctionExpression` with types ([ref]) (Dunqing)


## [0.3.0] - 2025-09-19

### 🚀 Features

- 2cead8b formatter: Keep parser options consistent for all formatter usages ([ref]) (Dunqing)

### 🐛 Bug Fixes

- c96f7e9 formatter: Add parentheses for `await` and `yield` inside `PrivateInExpression` ([ref]) (Noel Kim (김민혁))
- eae4845 formatter: Add parentheses for mixed types ([ref]) (Noel Kim (김민혁))
- 57108c0 formatter: Keep computed name in enum ([ref]) (Noel Kim (김민혁))
- 5c3645b formatter: Handle decorators correctly for class expressions in export ([ref]) (Dunqing)
- 3cf1a41 formatter: Missing parenthesis for `TSAsExpression` ([ref]) (Dunqing)
- 25edd03 formatter: Missing parenthesis for `TSTypeAssertion` ([ref]) (Dunqing)
- 72144e9 formatter: Missing trailing semicolon in `TSSignature` ([ref]) (Dunqing)
- f643093 formatter: Missing parenthesis for expression of `decorator` ([ref]) (Dunqing)
- b43ad49 formatter: Add parentheses for `PrivateInExpression` in super class ([ref]) (Noel Kim (김민혁))
- 7879f85 formatter: Add parentheses inside `UpdateExpression` ([ref]) (Noel Kim (김민혁))
- 7371bad formatter: Add parentheses inside `TSIntersectionType` ([ref]) (Noel Kim (김민혁))


## [0.2.0] - 2025-09-16

### 🚀 Features

- 7cbd06e formatter: Support `TSTypePredicate` ([ref]) (Sysix)

### 🐛 Bug Fixes

- 9882dce formatter: Add parentheses for `TSFunctionType` and `TSConstructorType` inside `TSConditionalType` ([ref]) (Noel Kim (김민혁))
- f56c8a3 formatter: Add parentheses for nested `TSConditionalType` ([ref]) (Noel Kim (김민혁))
- a1ad9c5 formatter: Add parentheses for `TSUnionType` inside `TSArrayType` ([ref]) (Sysix)
- 34e7000 formatter: Add parentheses for `TSConstructorType` inside `TSUnionType` ([ref]) (Sysix)
- d515114 formatter: Add `declare` for `FunctionDeclaration` ([ref]) (Sysix)
- 8659498 formatter: Should parenthesize `TSInferType` when wrapped with `TSArrayType` ([ref]) (Noel Kim (김민혁))
- 0b48186 formatter: Add space after `readonly` in `TSPropertySignature` ([ref]) (Sysix)
- 52d365b formatter: Add `declare` for `VariableDeclaration` ([ref]) (Sysix)
- 0b047e8 formatter: Add parentheses for `TSFunctionType` inside `TSUnionType` ([ref]) (Sysix)
- f5f37c4 formatter: Add space after `extends` in `TSInterfaceDeclaration` ([ref]) (Sysix)


## [0.1.0] - 2025-09-12

### 🚀 Features

- 265d6a6 formatter: Support `TSEnumDeclaration` ([ref]) (leaysgur)
- 34b7255 formatter: Consolidate comments checking API ([ref]) (Dunqing)
- 8c072dc formatter: Print type cast comments ([ref]) (Dunqing)

### 🐛 Bug Fixes

- bda5fc1 formatter: Correct comments printing for import and export ([ref]) (Dunqing)
- 966e395 formatter: Incorrectly wrap a parenthesis for `ArrowFunctionExpression` when it has a leading type cast comment ([ref]) (Dunqing)
- 239d4cb formatter: Improve AssignmentExpression parentheses handling ([ref]) (leaysgur)

### 🚜 Refactor

- d7ff3d9 formatter: Introduce `SourceText` with utility methods ([ref]) (Dunqing)
- 6b74078 formatter: Move `is_supported_source_type` to `oxc_formatter` crate ([ref]) (Sysix)



