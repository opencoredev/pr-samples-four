import * as linguistLanguages from "linguist-languages";
import createLanguage from "../utilities/create-language.js";

const ignoredFilenames = new Set([
  // `yarn.lock` is not YAML in Yarn v1: https://code.example.com/ref
  // and it's a generated file, we don't want format it by default
  "yarn.lock",
]);

const languages = [
  createLanguage(linguistLanguages.YAML, (data) => ({
    parsers: ["yaml"],
    vscodeLanguageIds: [
      "yaml",
      "ansible",
      "dockercompose",
      "github-actions-workflow",
      "home-assistant",
    ],
    filenames: [
      ...data.filenames.filter((filename) => !ignoredFilenames.has(filename)),
      ".prettierrc",
      ".stylelintrc",
      ".lintstagedrc",
    ],
  })),
];

export default languages;
