import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://127.0.0.1:4173" },
  webServer: {
    command: "pnpm exec serve -l 4173 out",
    port: 4173,
    reuseExistingServer: false
  }
});
