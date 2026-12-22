import { defineConfig } from "@playwright/test";
import process from "node:process";
const baseURL = "http://127.0.0.1:4389";
export default defineConfig({
  testDir: "./tests",
  workers: 2,
  timeout: 30000,
  use: {
    baseURL,
    channel:
      process.platform === "win32" && !process.env.CI ? "msedge" : undefined,
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4389",
    url: baseURL,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});
