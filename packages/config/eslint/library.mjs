import { defineConfig } from "eslint/config";
import base from "./base.mjs";

export default defineConfig(
  base,

  {
    name: "turnflip/library",

    files: ["**/*.{ts,tsx,mts,cts}"],

    rules: {
      "no-console": "error",

      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["node:*"],
              message: "Framework-independent libraries must not depend on Node.js APIs.",
            },
          ],
        },
      ],
    },
  },
);
