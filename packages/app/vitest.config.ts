import { defineConfig } from "vitest/config";

// The contracts and their reference implementations run anywhere, so the suite needs no DOM. A component test
// that does will add `environment: "jsdom"` here along with the first component worth testing.
export default defineConfig({
  test: {
    name: "app",
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
