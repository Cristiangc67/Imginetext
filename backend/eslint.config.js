import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
  {
    files: ["**/*.{js,ts}"],
    languageOptions: {
      globals: globals.node,
      parser: tseslint.parser,
    },
    rules: {},
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
];
