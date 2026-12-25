import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.mihnati.jobs",
  appName: "مهنتي",
  webDir: "dist",
  bundledWebRuntime: false,
  backgroundColor: "#f4faf6",
  android: {
    allowMixedContent: false
  },
  ios: {
    contentInset: "automatic"
  }
};

export default config;
