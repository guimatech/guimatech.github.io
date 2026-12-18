import { defineConfig, devices } from "@playwright/test";

const staticExport = process.env.PLAYWRIGHT_STATIC === "true";
const port = Number(process.env.PORT || (staticExport ? 8000 : 3000));
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: {
    command: staticExport
      ? `python3 -m http.server ${port} --directory out --bind 127.0.0.1`
      : "npm run build && npm start",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
