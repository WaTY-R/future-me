import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4178/future-me/'

export default defineConfig({
  testDir: 'tests',
  webServer: { command: 'node tests/static.mjs', url: baseURL },
  use: { baseURL, channel: process.env.PW_CHANNEL || undefined },
})
