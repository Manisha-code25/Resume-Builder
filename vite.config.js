import { defineConfig } from "vite";
export default defineConfig({
  base: "/Resume-Builder/",
  test: {
    include: ["src/**/*.test.jsx"],
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test-setup.js"],
  },
});
