import commonOptions from "../common/common-options.evaluate.js";

// format based on https://code.example.com/prettier/prettier/blob/main/src/main/core-options.evaluate.js
const options = {
  bracketSpacing: commonOptions.bracketSpacing,
  singleQuote: commonOptions.singleQuote,
  proseWrap: commonOptions.proseWrap,
};

export default options;
