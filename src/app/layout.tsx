import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/sections/navbar';
import { buildMetadata } from '@/config/site.config';
import { FooterSection } from '@/components/sections/footer';
import { CommandPalette } from '@/components/sections/command-palette';
import { StructuredData } from '@/components/structured-data';
import { Analytics } from '@/components/analytics';

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="top" suppressHydrationWarning>
      <body
        className={`${interTight.variable} ${jetbrainsMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-[200] bg-foreground px-4 py-3 font-mono text-xs tracking-wider text-background uppercase focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <StructuredData />
          <Navbar />
          <main id="main">{children}</main>
          <FooterSection />
          <CommandPalette />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
