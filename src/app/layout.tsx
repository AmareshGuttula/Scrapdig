import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider"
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
  title: "ScrapDig — Recycle, Earn Coins & Save the Planet",
  description: "India's AI-powered recycling app. Scan materials, earn Eco Coins, level up, and track your environmental impact.",
  keywords: ["recycling", "eco coins", "sustainability", "scrap", "rewards", "green", "environment"],
  openGraph: {
    title: "ScrapDig — Recycle, Earn Coins & Save the Planet",
    description: "Turn your scrap into cash. Scan, recycle, and earn rewards while tracking your environmental impact.",
    type: "website",
    locale: "en_IN",
    siteName: "ScrapDig",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScrapDig — Recycle, Earn Coins & Save the Planet",
    description: "Turn your scrap into cash. Scan, recycle, and earn rewards while tracking your environmental impact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
