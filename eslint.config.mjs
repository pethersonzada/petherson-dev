import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  { files: ["src/**/*.{js,jsx,mjs}", "tests/**/*.{js,mjs}"], rules: { "no-debugger": "error", "no-var": "error", "no-unused-vars": ["error", {argsIgnorePattern: "^_", caughtErrors: "none", varsIgnorePattern: "^[A-Z]"}] } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
