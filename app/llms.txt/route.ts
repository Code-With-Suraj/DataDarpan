import { NextResponse } from 'next/server';
import { getSiteConfig, formatWhatsAppDisplay } from '@/lib/site-config';
import {
  CORE_SERVICES,
  INDUSTRIES,
  PRICING_TIERS,
  ONE_TIME_SERVICES,
} from '@/lib/data/site-content';

export async function GET() {
  const config = getSiteConfig();
  const base = config.siteUrl;
  const whatsappDisplay = formatWhatsAppDisplay(config.whatsappNumber);

  const lines = [
    `# DataDarpan — Outsourced MIS & Business Intelligence`,
    ``,
    `> DataDarpan (A Suraj Automation Brand), founded by Suraj Singh, is an outsourced MIS reporting, business data analytics, workflow automation, and Power BI business intelligence partner serving small and medium-sized businesses across India.`,
    ``,
    `## Key Identity`,
    `- Brand: DataDarpan (A Suraj Automation Brand)`,
    `- Founder: Suraj Singh (MIS Executive & Data Analyst · Founder, Suraj Automation)`,
    `- Tagline: Your Business Data. Your Clearer Decisions.`,
    `- Primary Market: Small and Medium-Sized Businesses (SMBs / SMEs) in India (Pan-India Remote Delivery)`,
    `- Supported Data Sources: TallyPrime, Busy, Marg ERP, Zoho Books, Excel (.xlsx/.xls), CSV, Google Sheets, SQL/ERP Exports`,
    ...(whatsappDisplay ? [`- WhatsApp Business Consultation: ${whatsappDisplay} (https://wa.me/${config.whatsappNumber})`] : []),
    `- Consultation Page: ${base}/contact`,
    ``,
    `## Core Services`,
    ...CORE_SERVICES.map(
      (s) =>
        `- [${s.title} (${s.category})](${base}/services/${s.slug}): ${s.description} Key deliverables: ${s.services.join(', ')}.`
    ),
    ``,
    `## Monthly & Annual Subscription Pricing (INR, GST extra where applicable)`,
    ...PRICING_TIERS.map(
      (p) =>
        `- [${p.name} — ${p.monthlyPriceInr}/month or ${p.annualPriceInr}/year (Setup: ${p.setupFeeInr})](${base}/pricing): ${p.reportLimit}. ${p.features.join('; ')}.`
    ),
    `- Founding Client Program: First 3 businesses onboarded with initial setup fee waived (standard monthly package pricing applies).`,
    `- One-Time Projects (Starting Prices): ${ONE_TIME_SERVICES.map((s) => `${s.name} (${s.startingPrice})`).join(', ')}.`,
    ``,
    `## Industries Served in India`,
    ...INDUSTRIES.map(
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
