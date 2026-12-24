import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/server.mjs",
    testTimeout: 15_000,
  },
});
