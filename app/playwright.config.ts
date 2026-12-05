import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:4173', trace: 'off' },
  webServer: { command: 'npm run build && npm run preview', url: 'http://localhost:4173', reuseExistingServer: true },
  projects: [320, 390, 430].map((width) => ({
    name: `w${width}`,
    use: { viewport: { width, height: 844 }, hasTouch: true, isMobile: true },
  })),
})
