import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { PricingCards } from '@/components/PricingCards';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Outsourced MIS & Power BI Pricing Plans (INR) | DataDarpan',
  description:
    'Transparent monthly outsourced MIS subscription plans starting at ₹4,999/month. Compare MIS Starter, MIS Professional, and Business Intelligence plans plus one-time projects.',
  path: '/pricing',
});

const COMPARISON_ROWS = [
  {
    feature: 'Standardized Report Scope',
    starter: 'Up to 5 reports',
    professional: 'Up to 10 reports',
    bi: 'Up to 15 reports',
  },
  {
    feature: 'Data Processing Cadence',
    starter: 'Weekly processing',
    professional: 'Agreed scheduled cadence',
    bi: 'Automated consolidation',
  },
  {
    feature: 'Dashboard Platform',
    starter: 'Excel / Google Sheets',
    professional: 'Automated Dashboards',
    bi: 'Power BI Dashboard',
  },
  {
    feature: 'Sales & Inventory MIS',
    starter: 'Included within report cap',
    professional: 'Dedicated Sales & Inventory MIS',
    bi: 'Full Multi-Module MIS',
  },
  {
    feature: 'Executive Summaries',
    starter: 'Monthly MIS summary',
    professional: 'Weekly performance summary',
    bi: 'Weekly insights + variance analysis',
  },
  {
    feature: 'Management Review Call',
    starter: 'Monthly review',
    professional: 'Monthly management review',
    bi: 'Monthly executive review',
  },
  {
    feature: 'Data Quality Verification',
    starter: 'Human verified',
    professional: 'Human verified',
    bi: 'Automated checks + human verified',
  },
];

const PRICING_FAQS = [
  {
    question: 'How much do outsourced MIS services cost in India?',
    answer:
      'DataDarpan offers transparent monthly outsourced MIS plans in INR starting at ₹4,999/month (MIS Starter, up to 5 standardized reports), ₹8,999/month (MIS Professional, up to 10 reports), and ₹14,999/month (Business Intelligence with Power BI, up to 15 reports). GST is extra where applicable, and initial setup charges may apply based on data complexity.',
  },
  {
    question: 'Can I start with a one-time Excel VBA, Google Sheets, or Power BI project?',
    answer:
      'Yes. One-time project pricing is available on request if you want a standalone Excel VBA automation, Google Sheets & Apps Script workflow, data cleanup, or custom Power BI dashboard build without committing to a monthly retainer.',
  },
  {
    question: 'Are Microsoft Power BI licenses included in the monthly subscription?',
    answer:
      'DataDarpan designs, models, and maintains your Power BI (.pbix) dashboards and reporting workflows. Any required third-party Microsoft Power BI Pro or workspace licenses remain directly under your company account so you retain full ownership.',
  },
  {
    question: 'How is the service scope defined before billing begins?',
    answer:
      'During your free consultation, we document the exact report list, data sources (such as Tally, ERP, Excel, or Google Sheets), submission cut-offs, and delivery schedule in a clear written scope before onboarding.',
  },
];

export default function PricingPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildFaqJsonLd(PRICING_FAQS)} />

      {/* Deep Navy Hero */}
      <section className="relative bg-[#10233F] text-white overflow-hidden">
        <div
          className="hero-grid-pattern absolute inset-0 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-300 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-[#14B8A6] font-medium">Pricing</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              Predictable Monthly Subscriptions · INR Pricing
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Transparent Outsourced MIS Plans
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Every plan has a clearly defined report count, delivery schedule,
              and review rhythm — so you know exactly what is included from day
              one. GST extra, where applicable.
            </p>
          </div>
        </div>
      </section>

      {/* Subscription Cards */}
      <section className="py-16 sm:py-24 bg-[#F7F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingCards showFootnotes />
        </div>
      </section>

      {/* Detailed Comparison Matrix */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">
              Scope Breakdown
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
              Compare Monthly Plan Deliverables
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569]">
              Concrete report limits and review cadences across every tier.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#10233F] text-white text-xs">
                <tr>
                  <th className="py-4 px-5 font-semibold">Capability</th>
                  <th className="py-4 px-5 font-semibold">
                    MIS Starter
                    <span className="block font-mono text-[#14B8A6] font-normal mt-0.5 tabular-nums">
                      ₹4,999/month
                    </span>
                  </th>
                  <th className="py-4 px-5 font-semibold">
                    MIS Professional
                    <span className="block font-mono text-[#14B8A6] font-normal mt-0.5 tabular-nums">
                      ₹8,999/month
                    </span>
                  </th>
                  <th className="py-4 px-5 font-semibold">
                    Business Intelligence
                    <span className="block font-mono text-[#14B8A6] font-normal mt-0.5 tabular-nums">
                      ₹14,999/month
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F7F9FC]">
                    <td className="py-3.5 px-5 font-semibold text-[#10233F]">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-5 text-[#475569]">{row.starter}</td>
                    <td className="py-3.5 px-5 text-[#172B4D] font-medium">
                      {row.professional}
                    </td>
                    <td className="py-3.5 px-5 text-[#172B4D] font-medium">
                      {row.bi}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* One-Time & Custom Projects Callout */}
          <div className="mt-12 rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Project-Based &amp; Custom Scope
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-[#10233F]">
                Need a One-Time Automation or Custom Enterprise BI Build?
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                One-time project pricing is available on request for Excel VBA
                automation, Google Sheets / Apps Script workflows, data
                cleanup, or standalone Power BI dashboard builds. Initial setup
                charges may apply depending on data structure complexity.
              </p>
            </div>
            <Link
              href="/contact?plan=Custom%20%2F%20One-Time%20Project&service=Multiple%20Services#enquiry-form"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="py-16 bg-[#F7F9FC] border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#2563EB]">
              Commercial Clarity
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
              Pricing &amp; Onboarding Questions
            </h2>
          </div>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
