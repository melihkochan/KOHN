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
  title: "KOHN — Modern Digital Product Studio",
  description: "Independent studio crafting polished games, apps and digital products.",
  metadataBase: new URL("https://kohn.studio"),
  openGraph: {
    title: "KOHN — Modern Digital Product Studio",
    description: "Independent studio crafting polished games, apps and digital products.",
    url: "https://kohn.studio",
    siteName: "KOHN",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "KOHN — Modern Digital Product Studio",
    description: "Independent studio crafting polished games, apps and digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="bg-background text-foreground antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

