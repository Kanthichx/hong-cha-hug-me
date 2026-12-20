export default [{
  files: ["**/*.{js,mjs,cjs}"],
  linterOptions: { reportUnusedDisableDirectives: "error" },
  languageOptions: {
    globals: { console: "readonly" },
  },
  rules: {
    eqeqeq: "error",
    "no-constant-condition": "error",
    "no-debugger": "error",
    "no-duplicate-imports": "error",
    "no-unreachable": "error",
    "no-undef": "error",
    "no-unused-vars": "error",
    "prefer-const": "error",
  },
}];
