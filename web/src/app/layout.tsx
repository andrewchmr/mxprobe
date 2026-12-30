import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';
import { SITE, ogImage } from '@/lib/site';
import { texts } from '@/messages';
import './globals.css';

const sans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

const { title, description } = texts('en').ui.meta;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: title,
    template: '%s | MX Probe',
  },
  description,
  applicationName: 'MX Probe',
  alternates: { canonical: './', types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: {
    type: 'website',
    siteName: 'MX Probe',
    locale: 'en_US',
    url: './',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@andrewchmr',
    creator: '@andrewchmr',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        {/* The theme for the whole site. Only the docs have a search (components/docs-i18n.tsx). */}
        <RootProvider search={{ enabled: false }}>{children}</RootProvider>
        {/* Umami: site "mxprobe.dev" on the self-hosted Umami at analytics.andrewchmr.com. No cookie.
            The script is a copy in this site (public/stats.js), so no other host can change what
            a page runs; the analytics host only receives the counts. Production only, and
            data-domains keeps local runs out of the numbers. An address goes out without its hash:
            after a sign-in with Google it has a one-time code. */}
        {process.env.NODE_ENV === 'production' ? (
          <Script
            src="/stats.js"
            data-host-url="https://analytics.andrewchmr.com"
            data-website-id="6c663b47-77a0-4c11-95ac-9348db1e76ab"
            data-domains="mxprobe.dev"
            data-exclude-hash="true"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
