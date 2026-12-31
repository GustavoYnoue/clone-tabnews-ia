import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const noMocks = "Os testes não podem usar mocks (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  {
    // Inclui os arquivos de apoio, além dos próprios testes.
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocks,
          doMock: noMocks,
          importMock: noMocks,
          mockObject: noMocks,
          fn: noMocks,
          spyOn: noMocks,
          stubGlobal: noMocks,
          stubEnv: noMocks,
          useFakeTimers: noMocks,
          setSystemTime: noMocks,
        },
      ],
    },
  },
  prettier,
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
