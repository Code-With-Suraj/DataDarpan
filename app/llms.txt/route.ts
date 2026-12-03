import { NextResponse } from 'next/server';
import { getSiteConfig, formatWhatsAppDisplay } from '@/lib/site-config';
import {
  BUSINESS_MODEL_PILLARS,
  CORE_SERVICES,
  HYBRID_DELIVERY_METHODS,
  INDUSTRIES,
  PRICING_TIERS,
  ADDITIONAL_SERVICES,
} from '@/lib/data/site-content';

export async function GET() {
  const config = getSiteConfig();
  const base = config.siteUrl;
  const whatsappDisplay = formatWhatsAppDisplay(config.whatsappNumber);

  const primaryIndustries = INDUSTRIES.filter((ind) => ind.tier === 'primary');
  const additionalIndustries = INDUSTRIES.filter(
    (ind) => ind.tier === 'additional'
  );

  const lines = [
    `# DataDarpan — Outsourced MIS & Business Intelligence`,
    ``,
    `> DataDarpan (A Suraj Automation Brand), founded by Suraj Singh, is an External MIS & Business Intelligence Department serving Indian SMBs, manufacturers, wholesalers, distributors, and growing businesses.`,
    ``,
    `## Key Identity`,
    `- Brand: DataDarpan (A Suraj Automation Brand)`,
    `- Positioning: Your Business Needs an MIS Department. We Can Be Yours.`,
    `- Founder: Suraj Singh (MIS Executive & Data Analyst · Founder, Suraj Automation)`,
    `- Delivery Model: Hybrid — Pan-India Remote MIS Operations + On-site MIS Assessment when required`,
    `- Supported Data Sources: TallyPrime, Busy, Marg ERP, Zoho Books, Excel (.xlsx/.xls), CSV, Google Sheets, SQL/ERP Exports (DataDarpan complements existing accounting/ERP systems and does not replace them)`,
    ...(whatsappDisplay
      ? [
          `- WhatsApp Business Consultation: ${whatsappDisplay} (https://wa.me/${config.whatsappNumber})`,
        ]
      : []),
    `- Consultation & Free MIS Health Check: ${base}/contact`,
    ``,
    `## Four Business Model Pillars`,
    ...BUSINESS_MODEL_PILLARS.map(
      (p) => `- ${p.code}. ${p.title}: ${p.summary} (${p.items.join(', ')}).`
    ),
    ``,
    `## Core Services`,
    ...CORE_SERVICES.map(
      (s) =>
        `- [${s.title} (${s.category})](${base}/services/${s.slug}): ${s.description} Key deliverables: ${s.services.join(', ')}.`
    ),
    ``,
    `## Hybrid Delivery Methods`,
    ...HYBRID_DELIVERY_METHODS.map(
      (m) => `- ${m.title}: ${m.subtitle}. ${m.items.join('; ')}.`
    ),
    ``,
    `## Subscription Pricing (INR, GST extra where applicable)`,
    ...PRICING_TIERS.map((p) => {
      const priceLabel = p.cadence
        ? `${p.monthlyPriceInr}${p.cadence}`
        : p.monthlyPriceInr;
      return `- [${p.name} — ${priceLabel} (Onboarding: ${p.onboardingFeeInr})](${base}/pricing): ${p.reportLimit}. ${p.features.join('; ')}.`;
    }),
    `- Additional & Specialized Services (Starting Prices): ${ADDITIONAL_SERVICES.map((s) => `${s.name} (${s.startingPrice})`).join(', ')}.`,
    ``,
    `## Primary Industry Specializations`,
    ...primaryIndustries.map(
      (ind) =>
        `- [${ind.name}](${base}/industries#${ind.id}): ${ind.reportingUseCases.join(', ')}.`
    ),
    ``,
    `## Additional Industries Supported`,
    ...additionalIndustries.map(
      (ind) =>
        `- [${ind.name}](${base}/industries#${ind.id}): ${ind.reportingUseCases.join(', ')}.`
    ),
    ``,
    `## Important Pages`,
    `- [Home](${base}/)`,
    `- [About Us & Founder](${base}/about)`,
    `- [All Services](${base}/services)`,
    `- [Industries](${base}/industries)`,
    `- [Pricing](${base}/pricing)`,
    `- [Contact Us](${base}/contact)`,
    `- [Privacy Policy](${base}/privacy-policy)`,
    `- [Terms & Conditions](${base}/terms-and-conditions)`,
    `- [Full Knowledge Document (llms-full.txt)](${base}/llms-full.txt)`,
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
