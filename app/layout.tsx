// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Linkio",
  description: "Share Ethereum transactions with one click.",
  openGraph: {
    title: "Linkio",
    description: "Create shareable links for Ethereum transactions.",
    url: "https://ethlinks.vercel.app",
    siteName: "Linkio",
    images: [
      {
        url: "/Linkio.jpg", // optional: add a static preview image
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}