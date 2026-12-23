import { defineConfig, devices } from "@playwright/test";

const externalUrl = process.env.BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: externalUrl ?? "http://localhost:3000" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: externalUrl
    ? undefined
    : { command: "npm run dev", url: "http://localhost:3000", reuseExistingServer: true },
});