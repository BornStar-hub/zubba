import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZUBBA | Local rides, made accountable",
  description: "Request a local ride with verified ZUBBA drivers.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}