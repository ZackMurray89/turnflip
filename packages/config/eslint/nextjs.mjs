import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

import base from "./base.mjs";

export default defineConfig(
  nextVitals,
  base,
  {
    name: "turnflip/nextjs",
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  prettier,
);
