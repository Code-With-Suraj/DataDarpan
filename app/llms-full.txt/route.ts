import { NextResponse } from 'next/server';
import { getSiteConfig, formatWhatsAppDisplay } from '@/lib/site-config';
import {
  CORE_SERVICES,
  INDUSTRIES,
  PRICING_TIERS,
  PRICING_NOTES,
  ONE_TIME_SERVICES,
  HOW_IT_WORKS_STEPS,
  FAQ_ITEMS,
} from '@/lib/data/site-content';

export async function GET() {
  const config = getSiteConfig();
  const base = config.siteUrl;
  const whatsappDisplay = formatWhatsAppDisplay(config.whatsappNumber);

  const sections: string[] = [
    `# DataDarpan — Complete Business & Service Knowledge Base`,
    ``,
    `## Summary`,
    `DataDarpan (A Suraj Automation Brand) acts as an external MIS department and Business Intelligence partner for Indian small and mid-sized businesses. Founded by Suraj Singh (MIS Executive & Data Analyst, Founder of Suraj Automation), DataDarpan organizes scattered operational files (Tally, Busy, Marg, ERP exports, Excel, Google Sheets) into scheduled MIS reports, automated Excel VBA and Google Apps Script workflows, and interactive Power BI dashboards.`,
    ``,
    `Website: ${base}`,
    ...(whatsappDisplay ? [`WhatsApp Consultation: ${whatsappDisplay} (https://wa.me/${config.whatsappNumber})`] : []),
    `Service Coverage: Pan-India Remote MIS Delivery (Mumbai, Delhi NCR, Bengaluru, Pune, Ahmedabad, Surat, Hyderabad, Chennai, Jaipur, Indore, and growing Indian industrial & trading hubs).`,
    ``,
    `## Detailed Service Catalog`,
    ...CORE_SERVICES.flatMap((s) => [
      `### ${s.title} (${s.category})`,
      `URL: ${base}/services/${s.slug}`,
      `Key Message: ${s.keyMessage}`,
      `Overview: ${s.heroSummary}`,
      `Included Capabilities: ${s.services.join(', ')}`,
      `Typical Deliverables: ${s.deliverables.join(' | ')}`,
      ``,
    ]),
    `## Monthly & Annual Subscription Pricing (INR)`,
    ...PRICING_TIERS.flatMap((t) => [
      `### ${t.name} (${t.badge}): ${t.monthlyPriceInr}/month | ${t.annualPriceInr}/year (Save ~15%)`,
      `One-Time Onboarding & Setup: ${t.setupFeeInr}`,
      `Ideal For: ${t.idealFor}`,
      `Scope: ${t.reportLimit}`,
      `Included: ${t.features.join(', ')}`,
      ``,
    ]),
    `### One-Time Project Starting Prices`,
    ...ONE_TIME_SERVICES.map((s) => `- ${s.name}: ${s.startingPrice}`),
    ``,
    `### Billing & Scope Notes`,
    ...PRICING_NOTES.map((n) => `- ${n}`),
    ``,
    `## 4-Step Delivery Process`,
    ...HOW_IT_WORKS_STEPS.map(
      (s) => `${s.step}. ${s.title}: ${s.description} ${s.detail}`
    ),
    ``,
    `## Industry Reporting Solutions`,
    ...INDUSTRIES.flatMap((ind) => [
      `### ${ind.name}`,
      `Focus: ${ind.subtitle}`,
      `Summary: ${ind.summary}`,
      `Reporting Use Cases: ${ind.reportingUseCases.join(', ')}`,
      ``,
    ]),
    `## Frequently Asked Questions`,
    ...FAQ_ITEMS.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, ``]),
  ];

  return new NextResponse(sections.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
