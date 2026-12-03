import type { Metadata } from 'next';
import { getSiteConfig, formatWhatsAppDisplay } from './site-config';
import {
  CORE_SERVICES,
  PRICING_TIERS,
  HOW_IT_WORKS_STEPS,
} from './data/site-content';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const PRIMARY_SEO_KEYWORDS = [
  'Outsourced MIS Services India',
  'MIS Reporting Services',
  'Business Intelligence Services India',
  'Outsourced MIS Department',
  'MIS Services for Manufacturing Companies',
  'Tally MIS Reporting',
  'Inventory MIS Reporting',
  'Manufacturing MIS Reports',
  'Power BI Dashboard Services',
  'Excel MIS Automation',
  'Business Data Analytics',
  'ERP Data Reporting',
  'MIS Reporting Services Pricing',
  'Excel VBA Automation Services India',
  'Google Sheets Apps Script Automation',
  'Wholesale & Distribution MIS Reporting',
  'DataDarpan',
  'Suraj Automation',
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const config = getSiteConfig();
  const normalizedPath =
    path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${config.siteUrl}${normalizedPath}`;

  return {
    title,
    description,
    keywords: Array.from(new Set([...keywords, ...PRIMARY_SEO_KEYWORDS])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: config.brandName,
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function buildWebsiteJsonLd() {
  const config = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${config.siteUrl}/#website`,
    url: config.siteUrl,
    name: config.brandName,
    alternateName: 'DataDarpan — Outsourced MIS & Business Intelligence',
    description:
      'Outsourced MIS reporting, business data analytics, Excel & Google Sheets automation, and Power BI dashboard development for Indian SMBs, manufacturers, wholesalers, and distributors.',
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${config.siteUrl}/#organization`,
    },
  };
}

export function buildFounderJsonLd() {
  const config = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${config.siteUrl}/about#founder`,
    name: 'Suraj Singh',
    jobTitle: 'Founder, MIS Executive & Data Analyst',
    description:
      'Founder of Suraj Automation and DataDarpan, specializing in outsourced MIS reporting, Google Sheets & Apps Script automation, Excel VBA workflows, data analytics, and Power BI dashboards for Indian SMBs.',
    image: `${config.siteUrl}/assets/aistudio/supplysarthi1_4626646a.jpeg`,
    url: `${config.siteUrl}/about`,
    worksFor: {
      '@id': `${config.siteUrl}/#organization`,
    },
    knowsAbout: [
      'Management Information Systems (MIS)',
      'Business Intelligence',
      'Power BI Dashboard Development',
      'Excel VBA Automation',
      'Google Sheets Automation',
      'Google Apps Script',
      'Business Data Analytics',
      'Inventory & Receivables Reporting',
      'Manufacturing & Distribution MIS',
    ],
  };
}

export function buildOrganizationJsonLd() {
  const config = getSiteConfig();
  const sameAs = [
    config.socialLinks.linkedin,
    config.socialLinks.instagram,
    config.socialLinks.youtube,
  ].filter(Boolean) as string[];
  const phoneDisplay =
    config.businessPhone || formatWhatsAppDisplay(config.whatsappNumber);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${config.siteUrl}/#organization`,
    name: config.brandName,
    alternateName: ['DataDarpan MIS', 'DataDarpan Business Intelligence'],
    description:
      'DataDarpan is an External MIS & Business Intelligence Department for Indian SMBs, manufacturers, wholesalers, and distributors. A Suraj Automation Brand.',
    url: config.siteUrl,
    founder: {
      '@id': `${config.siteUrl}/about#founder`,
    },
    parentOrganization: {
      '@type': 'Organization',
      name: 'Suraj Automation',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
      ...(phoneDisplay ? { telephone: phoneDisplay } : {}),
      ...(config.businessEmail ? { email: config.businessEmail } : {}),
      url: `${config.siteUrl}/contact`,
    },
    knowsAbout: [
      'Outsourced MIS Reporting',
      'Manufacturing MIS Reports',
      'Tally MIS Reporting',
      'Inventory MIS Reporting',
      'Outstanding & Receivables Ageing Reports',
      'Business Data Analytics',
      'Excel MIS Automation',
      'Google Sheets & Apps Script Automation',
      'Power BI Dashboard Services',
      'ERP Data Reporting',
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(config.businessEmail ? { email: config.businessEmail } : {}),
    ...(phoneDisplay ? { telephone: phoneDisplay } : {}),
  };
}

export function buildProfessionalServiceJsonLd() {
  const config = getSiteConfig();
  const phoneDisplay =
    config.businessPhone || formatWhatsAppDisplay(config.whatsappNumber);

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${config.siteUrl}/#service`,
    name: `${config.brandName} — Outsourced MIS & Business Intelligence`,
    description:
      'Outsourced MIS reporting, business data analytics, Excel & Google Sheets automation, and Power BI dashboard development for Indian SMBs, manufacturers, wholesalers, and distributors.',
    url: config.siteUrl,
    provider: {
      '@id': `${config.siteUrl}/#organization`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    priceRange: '₹4,999 - ₹19,999/month (Enterprise Custom)',
    serviceType: CORE_SERVICES.map((s) => s.title),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'DataDarpan Monthly Outsourced MIS & BI Subscriptions',
      itemListElement: PRICING_TIERS.map((tier) => ({
        '@type': 'Offer',
        name: tier.name,
        description: `${tier.summary} Onboarding: ${tier.onboardingFeeInr}. Includes: ${tier.features.join(', ')}.`,
        priceCurrency: 'INR',
        ...(tier.monthlyPriceNumeric !== null
          ? { price: String(tier.monthlyPriceNumeric) }
          : {}),
        url: `${config.siteUrl}/pricing`,
        availability: 'https://schema.org/InStock',
      })),
    },
    ...(config.businessEmail ? { email: config.businessEmail } : {}),
    ...(phoneDisplay ? { telephone: phoneDisplay } : {}),
  };
}

export function buildHowToJsonLd() {
  const config = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How DataDarpan Operates as Your External MIS Department',
    description:
      'An eight-stage structured MIS workflow taking Indian businesses from business discovery and ERP data structuring to automated recurring reports and management insights.',
    step: HOW_IT_WORKS_STEPS.map((item, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: item.title,
      text: item.description,
      url: `${config.siteUrl}/#how-it-works`,
    })),
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  const config = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${config.siteUrl}${params.path}`,
    provider: {
      '@id': `${config.siteUrl}/#organization`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  const config = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${config.siteUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
