import { QueryDocumentKeys as graphqlVisitorKeys } from "graphql/language/ast.mjs";

const visitorKeys = { ...graphqlVisitorKeys };

// Unable to produce https://code.example.com/ref
for (const kind of [
  "ArgumentCoordinate",
  "DirectiveArgumentCoordinate",
  "DirectiveCoordinate",
  "MemberCoordinate",
  "TypeCoordinate",
]) {
  delete visitorKeys[kind];
}

export default visitorKeys;
