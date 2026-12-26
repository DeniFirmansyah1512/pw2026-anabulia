
import { defineConfig } from "@playwright/test";

// Jika URL live tidak diberikan, gunakan localhost.
const urlLive = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = urlLive || "http://localhost:3000";

export default defineConfig({
  // Lokasi seluruh file pengujian
  testDir: "./tests",

  // Batas waktu setiap pengujian
  timeout: 60000,

  // Batas waktu menunggu hasil assertion
  expect: {
    timeout: 15000,
  },

  // Jalankan pengujian secara berurutan
  workers: 1,

  // Tidak mengulang otomatis pengujian yang gagal
  retries: 0,

  // Laporan terminal dan HTML
  reporter: [
    ["list"],
    ["html", { open: "never" }],
  ],

  use: {
    baseURL,
    browserName: "chromium",
    headless: true,

    viewport: {
      width: 1440,
      height: 900,
    },

    // Simpan bukti apabila pengujian gagal
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },

  // Jalankan server lokal secara otomatis.
  // Tidak diperlukan jika menguji website live.
  webServer: urlLive
    ? undefined
    : {
        command: "npm run dev",
        url: baseURL,
        timeout: 180000,
        reuseExistingServer: false,
      },
});
