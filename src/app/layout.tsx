// src/app/layout.tsx
import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { ScrollToHash } from '@/components/layout/ScrollToHash';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NIZORA — Presença digital com propósito',
  description:
    'NIZORA é uma empresa de desenvolvimento web e soluções digitais que une tecnologia, estratégia e design para transformar ideias em experiências online.',
  metadataBase: new URL('https://nizora.com.br'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'NIZORA — Presença digital com propósito',
    description:
      'Desenvolvimento web e soluções digitais personalizadas. Tecnologia, estratégia e design.',
    type: 'website',
    locale: 'pt_BR',
    url: 'https://nizora.com.br',
    siteName: 'NIZORA',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NIZORA — Presença digital com propósito',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NIZORA — Presença digital com propósito',
    description:
      'Desenvolvimento web e soluções digitais personalizadas. Tecnologia, estratégia e design.',
    images: ['/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <Header />
        <div style={{ paddingTop: 'var(--header-height)' }}>{children}</div>
        <Footer />
        <CookieBanner />
        <Analytics />
        <ScrollToHash />
      </body>
    </html>
  );
}