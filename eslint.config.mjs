import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The exported Claude Design bundle: reference material, not our code, and
    // not built or deployed. Linting it fails `npm run lint` on rules that
    // apply to its throwaway prototyping runtime.
    "Cipher Division Escape Room/**",
  ]),
]);

export default eslintConfig;
