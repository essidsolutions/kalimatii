import type { Metadata } from "next";
import "./globals.css";
import { OfflineStatus } from "./OfflineStatus";

export const metadata: Metadata = {
  title: "Kalimatii",
  description: "Free bilingual communication resources",
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <OfflineStatus />
        {children}
      </body>
    </html>
  );
}
