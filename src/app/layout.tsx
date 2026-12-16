// src/app/layout.tsx

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import NavBar from "@/components/NavBar";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://socratic-school.com"),
  title: "Socratic School",
  description: "Learn through inquiry and discussion",
  openGraph: {
    title: "Socratic School",
    description: "Learn through inquiry and discussion",
    url: "https://socratic-school.com",
    siteName: "Socratic School",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Socratic School" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Socratic School",
    description: "Learn through inquiry and discussion",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/favicon.svg',
  },
  verification: {
    google: "EVjr7F1k6zxOjOnpv83K5hPeeaXNg9xQfLZh6DrKzmM",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-white">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.className} bg-white text-black min-h-screen`}>
        <Providers>
          <NavBar />
          <div className="container mx-auto px-4 py-8">
            {children}
          </div>
        </Providers>
        <Analytics/>
      </body>
    </html>
  );
}