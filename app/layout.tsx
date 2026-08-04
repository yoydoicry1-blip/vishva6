import type { Metadata } from "next";
import "./globals.css";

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
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Vishvakarma emblem surrounded by six illuminated symbols",
      },
    ],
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
      <body>
        <div className="site-background" aria-hidden="true" />
        <div className="site-background-overlay" aria-hidden="true" />
        <div className="site-content">{children}</div>
      </body>
    </html>
  );
}
