import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./test/e2e",
  use: { baseURL: "http://127.0.0.1:3001", trace: "on-first-retry" },
  webServer: { command: "npm run dev -- -p 3001", url: "http://127.0.0.1:3001", reuseExistingServer: true },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});