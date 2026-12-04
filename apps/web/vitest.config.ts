import { defineConfig } from "vitest/config";

// The host's own checks, such as the security headers. The app's behavior is tested in packages/app.
export default defineConfig({
  test: {
    name: "web",
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
