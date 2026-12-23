import type { Metadata } from "next";
import "./styles.css";
import "./extra.css";

export const metadata: Metadata = { title: "Nido · Organizador financiero", description: "Tus finanzas compartidas, claras y bajo control." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
