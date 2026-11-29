import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PricingCards } from '@/components/PricingCards';
import {
  PricingValueIntro,
  FoundingClientBanner,
  OnboardingSetupSection,
  PricingComparisonTable,
  OneTimeServicesSection,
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
    'MIS Reporting & Business Analytics Pricing (INR) | Outsourced MIS — DataDarpan',
  description:
    'Affordable outsourced MIS reporting, Excel dashboards, sales & inventory analytics, and Power BI services for Indian businesses. Plans from ₹2,999/month plus one-time projects.',
  path: '/pricing',
  keywords: [
    'MIS reporting services pricing',
    'Outsourced MIS services',
    'Excel reporting services',
    'Business analytics services',
    'MIS dashboard services',
    'Power BI dashboard development',
    'Data analysis services',
    'Excel automation services',
    'Inventory analytics',
    'Sales MIS reporting',
    'Business reporting services for SMEs',
    'MIS services for small businesses in India',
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
              Outsourced MIS &amp; Analytics · Transparent INR Pricing
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              MIS Reporting &amp; Business Analytics Pricing
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Affordable outsourced MIS, business reporting, dashboards, and
              analytics services for Indian businesses. Clear monthly packages
              and one-time project options built around defined deliverables —
              with no hidden scope.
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
                Monthly Plans
              </a>
              <a
                href="#setup-fees"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Setup Fees
              </a>
              <a
                href="#comparison"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Plan Comparison
              </a>
              <a
                href="#one-time-services"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                One-Time Projects
              </a>
              <a
                href="#scope-limitations"
                className="hover:text-[#14B8A6] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#14B8A6]"
              >
                Scope &amp; Terms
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

      {/* Conversion Value Intro + Founding Offer + Monthly Subscription Cards + Setup Fees */}
      <section
        id="monthly-plans"
        className="py-14 sm:py-20 bg-[#F7F9FC] border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <PricingValueIntro />

          <div className="space-y-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Monthly Outsourced MIS Packages
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
                MIS Reporting &amp; Business Analytics Pricing
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                Affordable outsourced MIS, Excel reporting services, sales MIS
                reporting, inventory analytics, and business dashboard packages
                for growing SMEs and small businesses in India.
              </p>
            </div>

            <FoundingClientBanner />

            <PricingCards showFootnotes={false} showBillingToggle />
          </div>

          <OnboardingSetupSection />
        </div>
      </section>

      {/* Detailed Feature Comparison Table */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">
              Side-by-Side Comparison
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
              Compare MIS Starter, MIS Growth &amp; MIS &amp; BI Premium
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Review deliverables, reporting frequency, data source limits,
              dashboard capabilities, and support levels across each package.
            </p>
          </div>

          <PricingComparisonTable />
        </div>
      </section>

      {/* One-Time Services Section */}
      <section className="py-16 sm:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <OneTimeServicesSection />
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
              Pricing &amp; Onboarding Clarity
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
              Frequently Asked Pricing Questions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              Straight answers about outsourced MIS retainers, data formats,
              Power BI dashboard development, setup fees, and one-time projects.
            </p>
          </div>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>

      <FinalCtaBand
        heading="Not Sure Which MIS Package Fits Your Business?"
        description="Book a quick introductory consultation. We will review your current Excel files, Tally or ERP exports, and reporting needs to recommend the right plan or one-time solution."
      />
    </>
  );
}
