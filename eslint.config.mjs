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
    // Local agent worktrees: full copies of the repo, not part of it.
    ".claude/**",
  ]),
  // One-off CMS migrations read loosely shaped Sanity documents; `any` is
  // the honest type there. Site code keeps the rule.
  {
    files: ["scripts/migrations/**"],
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
  // Plain CommonJS helper scripts at the repo root (make-edited.js and the like).
  {
    files: ["*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
]);

export default eslintConfig;
