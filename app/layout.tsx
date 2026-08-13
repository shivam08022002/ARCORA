import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

export const viewport: Viewport = { themeColor: "#d9ff00", colorScheme: "light", userScalable: false };

export const metadata: Metadata = {
  title: "ARCORA — Architecture Studio",
  description: "Architecture that serves the way people actually live. Residential, commercial, landscape, and interior design across 24 cities worldwide.",
  openGraph: {
    title: "ARCORA — Architecture Studio",
    description: "Architecture that serves the way people actually live.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
