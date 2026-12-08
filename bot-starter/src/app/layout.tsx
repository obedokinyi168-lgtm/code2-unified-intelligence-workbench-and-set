import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BOT PROGRAM | MATRIX 1 Workbench",
  description:
    "A controlled digital workbench for MATRIX 1 investigation, evidence intelligence and knowledge management.",
  applicationName: "BOT PROGRAM",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101a2c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}