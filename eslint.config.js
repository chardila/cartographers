import js from "@eslint/js";

export default [
  // Vendored third-party code
  { ignores: ["src/js/fingerprint2-min.js", "src/js/ispin.js"] },
  js.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {
      // The app relies on browser globals and window.* namespaces
      // (firebase, ISpin, Fingerprint2, ...), so undefined-variable checks are noise.
      "no-undef": "off",
      // Legacy ES5-style code: report these without failing the lint.
      "no-unused-vars": "warn",
      "no-fallthrough": "warn",
      "no-prototype-builtins": "warn",
      "no-empty": "warn",
    },
  },
];
