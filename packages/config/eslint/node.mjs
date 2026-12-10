import { defineConfig } from "eslint/config";
import globals from "globals";
import base from "./base.mjs";

export default defineConfig(
  base,

  {
    name: "turnflip/node",

    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],

    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
);
