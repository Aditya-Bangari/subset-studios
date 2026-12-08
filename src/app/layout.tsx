import type { Metadata, Viewport } from 'next';
import { Archivo_Black, Fraunces, Newsreader, Geist_Mono } from 'next/font/google';
import { SITE } from '@/lib/site';
import './globals.css';

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo-black',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Architecture & Interior Practice, ${SITE.hq}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — Architecture & Interior Practice, ${SITE.hq}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: 'en_IN',
    type: 'website',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favi.png', shortcut: '/favi.png', apple: '/favi.png' },
};

export const viewport: Viewport = {
  themeColor: '#cad62a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivoBlack.variable} ${fraunces.variable} ${newsreader.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Add .js class as early as possible to prevent FOUC on hero animation */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
