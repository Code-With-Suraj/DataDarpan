import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Layers,
  Workflow,
  BarChart3,
  FileSpreadsheet,
  Sliders,
} from 'lucide-react';
import {
  CORE_SERVICES,
  BUSINESS_PROBLEMS,
  WHY_OUTSOURCE_BENEFITS,
  HOW_IT_WORKS_STEPS,
  INDUSTRIES,
  WHY_DATADARPAN_POINTS,
  FAQ_ITEMS,
} from '@/lib/data/site-content';
import { HERO_WORKSPACE_IMAGE, INDUSTRY_IMAGES } from '@/lib/images';
import { ServiceVisualPreview } from '@/components/ServiceVisualPreview';
import { SampleDashboards } from '@/components/SampleDashboards';
import { PricingCards } from '@/components/PricingCards';
import {
  FoundingClientBanner,
  OnboardingSetupSection,
} from '@/components/PricingSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import {
  buildPageMetadata,
  buildFaqJsonLd,
  buildHowToJsonLd,
} from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'DataDarpan — Outsourced MIS & Business Intelligence Services in India',
  description:
    'Outsource your MIS reporting, business data analytics, Excel automation, and Power BI dashboards to DataDarpan. Monthly MIS retainers for growing Indian SMBs.',
  path: '/',
});

const TRUST_ICONS = [
  BarChart3,
  Workflow,
  Layers,
  ShieldCheck,
  FileSpreadsheet,
  Sliders,
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(FAQ_ITEMS)} />
      <JsonLd data={buildHowToJsonLd()} />

      {/* SECTION 1: DEEP NAVY HERO */}
      <section className="relative bg-[#10233F] text-white overflow-hidden">
        <div
          className="hero-grid-pattern absolute inset-0 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-medium text-[#14B8A6] tracking-wide">
                Outsourced MIS &amp; Business Intelligence · A Suraj Automation Brand
              </p>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white">
                Your Business Needs an MIS Department. We Can Be Yours.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Outsource your MIS reporting, data analytics and business
                intelligence to DataDarpan. Get professional business reporting,
                smarter automation and actionable insights without the cost of
                hiring a full-time MIS team.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>

              <p className="mt-6 text-xs text-slate-400">
                Your Business Data. Your Clearer Decisions.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[#0A182C]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={HERO_WORKSPACE_IMAGE}
                    alt="Executive business intelligence workspace with ultrawide monitor and laptop showing sales analytics, inventory dashboards, and KPI charts"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A182C]/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Clean structured capability strip anchored to image footer */}
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0A182C]/95 px-4 py-3 text-xs">
                  <div className="pr-3">
                    <p className="text-slate-400">Managed MIS</p>
                    <p className="mt-0.5 font-semibold text-white">
                      Sales &amp; Stock
                    </p>
                  </div>
                  <div className="px-3">
                    <p className="text-slate-400">Automation</p>
                    <p className="mt-0.5 font-semibold text-white">
                      VBA &amp; Apps Script
                    </p>
                  </div>
                  <div className="pl-3">
                    <p className="text-slate-400">Executive BI</p>
                    <p className="mt-0.5 font-semibold text-[#14B8A6]">
                      Power BI Models
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BUSINESS PROBLEM */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              The Operational Bottleneck
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              Is Managing Business Data Taking Too Much Time?
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Growing companies generate valuable sales, stock, and finance data
              every day — yet leadership still waits on scattered spreadsheets
              for straightforward answers.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_PROBLEMS.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                    {item.number} · Common Challenge
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#10233F]">
                    {item.problem}
                  </h3>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-[#0D9488]">
                    How DataDarpan Helps
                  </p>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SOLUTIONS */}
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Everything Your Business Needs to Manage Data Better
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Four focused practice areas designed to work independently or as
                one complete outsourced MIS and Business Intelligence function.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
            >
              <span>Compare All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/40 transition-colors"
              >
                <div>
                  <ServiceVisualPreview slug={service.slug} />

                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-medium text-[#64748B]">
                      {service.category}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#10233F]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.topCapabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm text-[#172B4D]"
                        >
                          <Check
                            className="h-4 w-4 text-[#14B8A6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 bg-[#F7F9FC] border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">
                    {service.services.length} structured deliverables
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY OUTSOURCE YOUR MIS? */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#2563EB]">
                The External MIS Advantage
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Professional MIS. Without the Full-Time Hiring Cost.
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                DataDarpan becomes your external MIS and Business Intelligence
                partner, helping you turn business data into organized reports,
                automated workflows and meaningful insights.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#10233F] hover:bg-[#F7F9FC] transition-colors"
                >
                  <span>About DataDarpan</span>
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_OUTSOURCE_BENEFITS.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-[#10233F]">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    {benefit.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW IT WORKS */}
      <section
        id="how-it-works"
        className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Structured Onboarding
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              How DataDarpan Works With Your Team
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              A clear four-stage delivery process built to integrate smoothly
              with your existing Tally, ERP, Excel, or Google Sheets workflow.
            </p>
          </div>

          {/* Horizontal workflow on desktop, clean vertical timeline on mobile */}
          <div className="mt-12 relative">
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-slate-300"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 relative">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative flex lg:flex-col gap-4 lg:gap-0"
                >
                  <div className="flex flex-col items-center lg:items-start shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#10233F] font-mono text-sm font-bold text-[#14B8A6] tabular-nums relative z-10">
                      {item.step}
                    </div>
                  </div>
                  <div className="lg:mt-5 rounded-xl border border-slate-200 bg-white p-5 flex-1">
                    <h3 className="text-base font-bold text-[#10233F]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#172B4D]">
                      {item.description}
                    </p>
                    <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INDUSTRIES WE SERVE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Domain-Oriented Reporting
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Industries We Serve Across India
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Practical MIS reporting templates and operational dashboards
                shaped around the realities of Indian SMB sectors.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
            >
              <span>Explore All Industry Use Cases</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, index) => (
              <article
                key={industry.id}
                className={`rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="relative h-52 w-full bg-[#10233F]">
                    <Image
                      src={INDUSTRY_IMAGES[industry.imageKey]}
                      alt={industry.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#10233F]/80 via-[#10233F]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="text-xl font-bold text-white">
                        {industry.name}
                      </h3>
                      <p className="text-xs text-slate-200 mt-0.5">
                        {industry.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {industry.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {industry.reportingUseCases.slice(0, 3).map((useCase) => (
                        <li
                          key={useCase}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#172B4D]"
                        >
                          <Check
                            className="h-4 w-4 text-[#14B8A6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-[#F7F9FC] border-t border-slate-200 flex items-center justify-between">
                  <Link
                    href={`/industries#${industry.id}`}
                    className="text-xs font-semibold text-[#10233F] hover:text-[#2563EB] transition-colors"
                  >
                    View Deliverables
                  </Link>
                  <Link
                    href={`/contact?industry=${encodeURIComponent(industry.name)}#enquiry-form`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Discuss Requirements</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SAMPLE DASHBOARDS */}
      <section
        id="sample-dashboards"
        className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">
              Interactive Showcase · Illustrative Demo Data
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              See How Your Business Performance Comes Together
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Test our interactive MIS dashboard layouts below. Filter by region,
              warehouse, ageing bucket, or quarter to see how management teams
              inspect live numbers at a glance.
            </p>
          </div>

          <SampleDashboards />
        </div>
      </section>

      {/* SECTION 8: PRICING */}
      <section id="pricing" className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                MIS Reporting &amp; Business Analytics Pricing
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Better Business Decisions. Without Hiring a Full MIS Team.
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Affordable outsourced MIS, business reporting, dashboards, and
                analytics services for Indian businesses — starting at ₹2,999/month.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                href="/pricing#comparison"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
              >
                <span>Compare All Plans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing#one-time-services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10233F] hover:text-[#2563EB] whitespace-nowrap"
              >
                <span>One-Time Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <FoundingClientBanner />

          <PricingCards showFootnotes={false} showBillingToggle />

          <OnboardingSetupSection />
        </div>
      </section>

      {/* SECTION 9: WHY DATADARPAN */}
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Why Choose DataDarpan
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              Built Like an External MIS Department, Not a Generic Agency
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Every reporting system we build combines disciplined data
              structure, practical workflow automation, and careful human
              verification.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_DATADARPAN_POINTS.map((point, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div
                  key={point.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#10233F] text-[#14B8A6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#10233F]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDIAN BUSINESS DATA ECOSYSTEM & PAN-INDIA COVERAGE (SEO / AI SEARCH CLARITY) */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#2563EB]">
                Works With Your Existing Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#10233F]">
                Seamless MIS Reporting From Tally, ERP &amp; Spreadsheets
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                DataDarpan integrates with data exports from{' '}
                <strong className="font-semibold text-[#10233F]">
                  TallyPrime, Busy, Marg ERP, Zoho Books, Microsoft Excel,
                  Google Sheets, and CSV/SQL extracts
                </strong>{' '}
                to deliver reconciled MIS reports, automated Apps Script &amp;
                VBA workflows, and interactive Microsoft Power BI dashboards.
              </p>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#2563EB]">
                Pan-India Remote MIS Delivery
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#10233F]">
                Serving Growing SMBs Across Major Indian Business Hubs
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Our structured remote MIS delivery supports manufacturing units,
                distributors, contractors, retail brands, and logistics teams
                across{' '}
                <strong className="font-semibold text-[#10233F]">
                  Delhi NCR, Mumbai, Pune, Ahmedabad, Surat, Bengaluru,
                  Hyderabad, Chennai, Jaipur, Indore, and emerging industrial
                  clusters nationwide
                </strong>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FAQ */}
      <section id="faq" className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#2563EB]">
                Common Questions
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F]">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                Straight answers about outsourced MIS reporting, supported data
                formats, customization, confidentiality, and onboarding.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Have a specific question? Contact us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <FinalCtaBand />
    </>
  );
}
