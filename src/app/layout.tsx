import type { Metadata } from "next";
import { Space_Mono, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/sections/navbar';
import { buildMetadata } from '@/config/site.config';
import { FooterSection } from '@/components/sections/footer';
import { CommandPalette } from '@/components/sections/command-palette';
import { StructuredData } from '@/components/structured-data';
import { Analytics } from '@/components/analytics';

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
        suppressHydrationWarning
        className={`${spaceMono.variable} ${ibmPlexMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <ThemeProvider>
          <div className="grid-overlay" aria-hidden="true" />
          <div className="site-content flex min-h-screen flex-col">
            <a
              href="#main"
              className="sr-only z-[200] bg-signal px-4 py-3 font-mono text-xs tracking-wider text-signal-foreground uppercase focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <StructuredData />
            <Navbar />
            <main id="main" className="flex-1">{children}</main>
            <FooterSection />
          </div>
          <CommandPalette />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
