import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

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
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
