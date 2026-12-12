import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Temporary accommodation: Milestone 0 has no production source or tests yet.
    // Remove passWithNoTests once the first real test suite exists.
    passWithNoTests: true,
    include: [
      "packages/**/*.{test,spec}.ts",
      "apps/**/*.{test,spec}.ts",
      "domains/**/*.{test,spec}.ts",
      "benchmarks/**/*.{test,spec}.ts",
    ],
    exclude: ["**/node_modules/**", "**/dist/**", "lessons/**"],
  },
});
