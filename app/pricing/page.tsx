import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PricingCards } from '@/components/PricingCards';
import {
  PricingValueIntro,
  OnboardingSetupSection,
  PricingComparisonTable,
  AdditionalServicesSection,
  ScopeLimitationsSection,
} from '@/components/PricingSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import { PRICING_FAQS } from '@/lib/data/site-content';
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';

export const metadata = buildPageMetadata({
  title:
    'Outsourced MIS & Business Intelligence Pricing (INR) | DataDarpan India',
  description:
    'Compare DataDarpan outsourced MIS packages in India: MIS Starter (₹4,999/month), MIS Growth (₹9,999/month), MIS & BI Premium (₹19,999/month), and Enterprise MIS, plus Tally/ERP integration, Power BI, VBA automation, and on-site assessment.',
  path: '/pricing',
  keywords: [
    'Outsourced MIS Services India',
    'MIS Reporting Services',
    'Business Intelligence Services India',
    'Outsourced MIS Department',
    'MIS Services for Manufacturing Companies',
    'Tally MIS Reporting',
    'Inventory MIS Reporting',
    'Power BI Dashboard Services',
    'Excel MIS Automation',
    'ERP Data Reporting',
  ],
});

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
            <ChevronRight
              className="h-3.5 w-3.5 text-slate-500"
              aria-hidden="true"
            />
            <span className="text-[#14B8A6] font-medium">Pricing</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              Outsourced MIS Department · Transparent INR Pricing
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              MIS Reporting &amp; Business Intelligence Pricing
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Structured monthly MIS retainers from ₹4,999/month to multi-branch
              Enterprise MIS, plus standalone Tally/ERP setup, Excel &amp; Apps
              Script automation, Power BI dashboards, and on-site assessments.
              All prices in INR; GST extra where applicable.
            </p>

            {/* Quick Section Jump Links */}
            <nav
              aria-label="Pricing page sections"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300"
            >
              <a
                href="#monthly-plans"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Service Plans
              </a>
              <a
                href="#setup-fees"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Onboarding Fees
              </a>
              <a
                href="#comparison"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Plan Comparison
              </a>
              <a
                href="#additional-services"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Additional Services
              </a>
              <a
                href="#scope-limitations"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Scope &amp; Rules
              </a>
              <a
                href="#pricing-faq"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Pricing FAQ
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Conversion Value Intro + 4-Tier Commercial Packages + Onboarding Fees */}
      <section
        id="monthly-plans"
        className="py-14 sm:py-20 bg-[#F7F9FC] border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <PricingValueIntro />

          <div className="space-y-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Proposed Commercial Packages
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
                Choose the Right Outsourced MIS Plan for Your Business
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                Compare MIS Starter (₹4,999/month), MIS Growth (₹9,999/month —
                Recommended), MIS &amp; BI Premium (₹19,999/month), and
                Enterprise MIS for multi-branch and manufacturing organizations.
              </p>
            </div>

            <PricingCards showRules />
          </div>

          <OnboardingSetupSection />
        </div>
      </section>

      {/* Detailed 4-Plan Comparison Table */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">
              Side-by-Side Comparison
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
              Compare Service Plans Across Deliverables &amp; Cadence
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Evaluate report counts, data sources, Power BI support, review
              cadence, on-site availability, and onboarding fees side by side.
            </p>
          </div>

          <PricingComparisonTable />
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-16 sm:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdditionalServicesSection />
        </div>
      </section>

      {/* Scope & Limitations */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScopeLimitationsSection />
        </div>
      </section>

      {/* Pricing FAQ Accordion */}
      <section id="pricing-faq" className="py-16 sm:py-20 bg-[#F7F9FC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold text-[#2563EB]">
              Commercial &amp; Operational Clarity
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              Straight answers on outsourced MIS retainers, Tally/ERP
              integration, daily cycles, office visits, onboarding, and scaling.
            </p>
          </div>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>

      <FinalCtaBand
        heading="Not Sure Which MIS Package Fits Your Operations?"
        description="Book a Free MIS Consultation or request a Free MIS Health Check. We will assess your existing Tally/ERP exports, spreadsheets, and reporting priorities before recommending the right tier or enterprise scope."
      />
    </>
  );
}
