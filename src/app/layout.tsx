import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOMATHYSANKAR R // #46 — Full Stack Developer | F1 Telemetry Portfolio",
  description:
    "Engineered for Performance. Built for the Future. Portfolio of Gomathysankar R — Full Stack Developer & CSE Undergraduate specializing in Next.js, React, Node.js, Django, and cloud-native web applications.",
  keywords: [
    "Gomathysankar R",
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Software Engineer Portfolio",
    "Formula 1 Portfolio",
  ],
  authors: [{ name: "Gomathysankar R", url: "https://sankar-dev.me/" }],
  openGraph: {
    title: "GOMATHYSANKAR R — Full Stack Developer",
    description: "Engineered for Performance. Built for the Future.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;0,900;1,700;1,800;1,900&family=Chakra+Petch:ital,wght@0,400;0,500;0,600;0,700;1,600&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-[#08090B] text-[#F5F5F5] antialiased selection:bg-[#FF1801]/35 selection:text-[#F5F5F5]">
        {children}
      </body>
    </html>
  );
}
