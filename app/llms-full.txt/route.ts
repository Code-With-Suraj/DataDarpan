import { NextResponse } from 'next/server';
import { getSiteConfig, formatWhatsAppDisplay } from '@/lib/site-config';
import {
  BUSINESS_MODEL_PILLARS,
  CORE_SERVICES,
  HYBRID_DELIVERY_METHODS,
  INDUSTRIES,
  PRICING_TIERS,
  PRICING_RULES,
  ADDITIONAL_SERVICES,
  HOW_IT_WORKS_STEPS,
  WHY_DATADARPAN_POINTS,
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
    `DataDarpan (A Suraj Automation Brand) acts as an External MIS & Business Intelligence Department for Indian small and mid-sized businesses, manufacturers, wholesalers, distributors, and growing companies. Founded by Suraj Singh (MIS Executive & Data Analyst, Founder of Suraj Automation), DataDarpan collects raw operational data from Tally, Busy, Marg, ERP exports, Excel, and Google Sheets, organizes it, automates recurring reports, and delivers management-ready insights.`,
    `Long-term vision: Building a trained MIS operations team capable of serving 50+ businesses through standardized reporting workflows, automation, and centralized quality control.`,
    ``,
    `Website: ${base}`,
    ...(whatsappDisplay
      ? [
          `WhatsApp Consultation: ${whatsappDisplay} (https://wa.me/${config.whatsappNumber})`,
        ]
      : []),
    `Service Coverage: Hybrid Delivery — Pan-India Remote MIS Operations with On-site MIS Assessment available when required (travel & accommodation billed separately).`,
    ``,
    `## Four Business Model Pillars (External MIS & BI Department)`,
    ...BUSINESS_MODEL_PILLARS.flatMap((p) => [
      `### ${p.code}. ${p.title}`,
      `Summary: ${p.summary}`,
      `Capabilities: ${p.items.join(', ')}`,
      ``,
    ]),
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
    `## 8-Stage Operational Workflow (From Business Data to Better Decisions)`,
    ...HOW_IT_WORKS_STEPS.map(
      (s) => `${s.step}. ${s.title}: ${s.description}`
    ),
    ``,
    `## Hybrid Delivery Model`,
    ...HYBRID_DELIVERY_METHODS.flatMap((m) => [
      `### ${m.title} (${m.subtitle})`,
      `Scope: ${m.items.join('; ')}`,
      `Note: ${m.note}`,
      ``,
    ]),
    `## Subscription Pricing (INR)`,
    ...PRICING_TIERS.flatMap((t) => {
      const priceLabel = t.cadence
        ? `${t.monthlyPriceInr}${t.cadence}`
        : t.monthlyPriceInr;
      return [
        `### ${t.name} (${t.badge}): ${priceLabel}`,
        `One-Time Onboarding & Setup: ${t.onboardingFeeInr}`,
        `Ideal For: ${t.idealFor}`,
        `Scope: ${t.reportLimit}`,
        `Included: ${t.features.join(', ')}`,
        ``,
      ];
    }),
    `### Additional & Specialized Services (Starting Prices)`,
    ...ADDITIONAL_SERVICES.map(
      (s) => `- ${s.name}: ${s.startingPrice} — ${s.description}`
    ),
    ``,
    `### Commercial Terms & Scope Clarity`,
    ...PRICING_RULES.map((rule) => `- ${rule}`),
    ``,
    `## Industry Reporting Solutions`,
    ...INDUSTRIES.flatMap((ind) => [
      `### ${ind.name} (${ind.tier === 'primary' ? 'Primary Specialization' : 'Additional Industry'})`,
      `Focus: ${ind.subtitle}`,
      `Summary: ${ind.summary}`,
      `Reporting Use Cases: ${ind.reportingUseCases.join(', ')}`,
      ``,
    ]),
    `## Why Businesses Choose DataDarpan`,
    ...WHY_DATADARPAN_POINTS.map((p) => `- ${p.title}: ${p.description}`),
    ``,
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
