import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vishva6.com"),
  title: "Vishvakarma — Six Intelligences, One Workshop",
  description:
    "Meet the six AI applications of Vishvakarma: a family built for creation, craft, engineering, knowledge, and lasting value.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vishvakarma",
    description: "Six intelligences. One workshop.",
    url: "/",
    siteName: "Vishvakarma",
    type: "website",
    images: [{ url: "/og.png", width: 1731, height: 909 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishvakarma",
    description: "Six intelligences. One workshop.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
