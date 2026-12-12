import { fileURLToPath } from "node:url";
import { defineConfig } from "eslint/config";

import config from "@turnflip/config/eslint/nextjs";

export default defineConfig(config, {
  name: "turnflip/web",
  settings: {
    next: {
      rootDir: fileURLToPath(new URL(".", import.meta.url)),
    },
  },
});
