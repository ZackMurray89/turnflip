import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,

    include: ["**/*.test.{ts,tsx}"],

    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/.next/**",
      "**/.turbo/**",
      "**/coverage/**",
      "**/*.integration.test.{ts,tsx}",
    ],

    clearMocks: true,
    restoreMocks: true,

    allowOnly: false,
    passWithNoTests: false,

    coverage: {
      provider: "v8",

      reporter: ["text", "html", "lcov"],

      reportsDirectory: "./coverage",

      include: ["src/**/*.{ts,tsx}"],

      exclude: ["**/*.test.{ts,tsx}", "**/*.spec.{ts,tsx}", "**/*.d.ts"],
    },
  },
});
