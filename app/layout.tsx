import type { Metadata, Viewport } from "next";
import AnimationProvider from "@/app/providers/AnimationProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skywashers",
  description: "Drone-powered exterior cleaning in Tampa.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AnimationProvider>{children}</AnimationProvider>
      </body>
    </html>
  );
}
