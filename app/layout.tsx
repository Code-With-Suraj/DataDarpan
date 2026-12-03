import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  Manrope,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { JsonLd } from '@/components/JsonLd';
import {
  buildOrganizationJsonLd,
  buildProfessionalServiceJsonLd,
  buildWebsiteJsonLd,
  buildFounderJsonLd,
  PRIMARY_SEO_KEYWORDS,
} from '@/lib/seo';
import { getSiteConfig } from '@/lib/site-config';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteConfig = getSiteConfig();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'DataDarpan — Outsourced MIS & Business Intelligence Department',
    template: '%s',
  },
  description:
    'Your Business Needs an MIS Department. We Can Be Yours. Outsourced MIS reporting, Tally & ERP reporting, Excel automation, and Power BI dashboards for Indian SMBs, manufacturers, wholesalers, and distributors.',
  keywords: PRIMARY_SEO_KEYWORDS,
  openGraph: {
    title: 'DataDarpan — Outsourced MIS & Business Intelligence Department',
    description:
      'External MIS & Business Intelligence Department for Indian SMBs, manufacturers, and distributors. Outsourced MIS reporting, automation, and Power BI dashboards.',
    url: siteConfig.siteUrl,
    siteName: 'DataDarpan',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DataDarpan — Outsourced MIS & Business Intelligence Department',
    description:
      'Outsourced MIS reporting, Tally & ERP data reporting, Excel & Google Sheets automation, and Power BI dashboards for Indian businesses.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification
            ? { other: { 'msvalidate.01': bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#172B4D] antialiased selection:bg-[#2563EB]/15 selection:text-[#10233F]"
      >
        <JsonLd data={buildWebsiteJsonLd()} />
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildProfessionalServiceJsonLd()} />
        <JsonLd data={buildFounderJsonLd()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
