import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.nido.finanzas",
  appName: "Nido",
  webDir: ".next",
  bundledWebRuntime: false,
  server: { androidScheme: "https" }
};
export default config;
