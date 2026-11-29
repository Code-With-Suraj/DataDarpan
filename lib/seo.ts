import type { Metadata } from 'next';
import { getSiteConfig } from './site-config';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const PRIMARY_SEO_KEYWORDS = [
  'Outsourced MIS Services',
  'MIS Reporting Services',
  'Outsourced MIS Department',
  'MIS Services for Small Businesses',
  'Excel Automation Services',
  'Power BI Dashboard Development',
  'Business Data Analytics',
  'Inventory MIS Reporting',
  'Data Management Services',
  'Business Intelligence Consulting',
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const config = getSiteConfig();
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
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

export function buildOrganizationJsonLd() {
  const config = getSiteConfig();
  const sameAs = [
    config.socialLinks.linkedin,
    config.socialLinks.instagram,
    config.socialLinks.youtube,
  ].filter(Boolean) as string[];

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.brandName,
    description:
      'DataDarpan is an outsourced MIS reporting, data analytics, workflow automation, and Power BI business intelligence partner for growing businesses in India. A Suraj Automation Brand.',
    url: config.siteUrl,
    parentOrganization: {
      '@type': 'Organization',
      name: 'Suraj Automation',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(config.businessEmail ? { email: config.businessEmail } : {}),
    ...(config.businessPhone ? { telephone: config.businessPhone } : {}),
  };
}

export function buildProfessionalServiceJsonLd() {
  const config = getSiteConfig();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${config.brandName} — Outsourced MIS & Business Intelligence`,
    description:
      'Outsourced MIS reporting, business data analytics, Excel & Google Sheets automation, and Power BI dashboard development for Indian SMEs.',
    url: config.siteUrl,
    areaServed: 'India',
    priceRange: '₹4,999 - ₹14,999/month',
    serviceType: [
      'Outsourced MIS Reporting',
      'Business Data Analytics',
      'Excel & Google Sheets Workflow Automation',
      'Power BI Dashboard Development',
    ],
    ...(config.businessEmail ? { email: config.businessEmail } : {}),
    ...(config.businessPhone ? { telephone: config.businessPhone } : {}),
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
      '@type': 'Organization',
      name: config.brandName,
      url: config.siteUrl,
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
