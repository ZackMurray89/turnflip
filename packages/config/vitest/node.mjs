import { defineConfig, mergeConfig } from "vitest/config";
import base from "./base.mjs";

export default mergeConfig(
  base,

  defineConfig({
    test: {
      environment: "node",
    },
  }),
);
