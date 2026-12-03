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
  Globe,
  TrendingUp,
} from 'lucide-react';
import {
  CORE_SERVICES,
  BUSINESS_PROBLEMS,
  INDUSTRIES,
  WHY_DATADARPAN_POINTS,
  FAQ_ITEMS,
} from '@/lib/data/site-content';
import { HERO_WORKSPACE_IMAGE, INDUSTRY_IMAGES } from '@/lib/images';
import {
  BusinessModelSection,
  EightStageWorkflowSection,
  HybridDeliverySection,
} from '@/components/BusinessModelSections';
import { ServiceVisualPreview } from '@/components/ServiceVisualPreview';
import { SampleDashboards } from '@/components/SampleDashboards';
import { PricingCards } from '@/components/PricingCards';
import { AdditionalServicesSection } from '@/components/PricingSections';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import {
  buildPageMetadata,
  buildFaqJsonLd,
  buildHowToJsonLd,
} from '@/lib/seo';

export const metadata = buildPageMetadata({
  title:
    'DataDarpan — Outsourced MIS Department & Business Intelligence Services India',
  description:
    'Your Business Needs an MIS Department. We Can Be Yours. Outsourced MIS reporting, Tally & ERP data reporting, Excel automation, and Power BI dashboards for Indian manufacturers, distributors, and SMBs.',
  path: '/',
});

const TRUST_ICONS = [
  BarChart3,
  Sliders,
  Workflow,
  ShieldCheck,
  FileSpreadsheet,
  Layers,
  Globe,
  TrendingUp,
];

export default function HomePage() {
  const primaryIndustries = INDUSTRIES.filter((ind) => ind.tier === 'primary');
  const additionalIndustries = INDUSTRIES.filter(
    (ind) => ind.tier === 'additional'
  );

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
                Outsourced MIS &amp; Business Intelligence · A Suraj Automation
                Brand
              </p>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white">
                Your Business Needs an MIS Department. We Can Be Yours.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                We collect your business data, organize it, automate recurring
                reports, and deliver management-ready insights — without the
                overhead of establishing an in-house MIS department.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Book Free MIS Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?plan=Free%20MIS%20Health%20Check%20(Initial%20Discovery%20%26%20Assessment)&service=Multiple%20Services#enquiry-form"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Request Free MIS Health Check</span>
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                <span>
                  DataDarpan is your External MIS &amp; Business Intelligence
                  Department.
                </span>
                <Link
                  href="/pricing"
                  className="text-[#14B8A6] font-semibold hover:underline whitespace-nowrap"
                >
                  Compare Service Plans →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[#0A182C]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={HERO_WORKSPACE_IMAGE}
                    alt="DataDarpan outsourced MIS department executive workspace displaying sales analytics, manufacturing inventory dashboards, and Power BI KPI charts"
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
                      Sales, Stock &amp; COGS
                    </p>
                  </div>
                  <div className="px-3">
                    <p className="text-slate-400">Automation</p>
                    <p className="mt-0.5 font-semibold text-white">
                      Tally, VBA &amp; Scripts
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
              Growing companies generate valuable sales, production, stock, and
              finance data every day — yet leadership still waits on scattered
              spreadsheets for straightforward answers.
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

      {/* SECTION 3: REVISED BUSINESS MODEL — FOUR SERVICE PILLARS + ERP POSITIONING */}
      <BusinessModelSection />

      {/* SECTION 4: PRACTICE AREAS & VISUAL PREVIEWS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Detailed Practice Capabilities
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Everything Your Business Needs to Manage Data Better
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Explore each core practice area in detail — engineered to work
                independently or together as your external MIS &amp; BI
                department.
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

      {/* SECTION 5: HOW DATADARPAN WORKS — 8-STAGE STRUCTURED WORKFLOW */}
      <EightStageWorkflowSection />

      {/* SECTION 6: HYBRID DELIVERY MODEL */}
      <HybridDeliverySection />

      {/* SECTION 7: INDUSTRY SPECIALIZATION (PRIMARY VS ADDITIONAL) */}
      <section
        id="industries"
        className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Industry Specialization
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Built Around Indian Manufacturing, Distribution &amp; SMB
                Operations
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Deep primary specialization in Manufacturing and Wholesale &amp;
                Distribution, complemented by proven MIS frameworks across
                construction, retail, and logistics.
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

          {/* Primary Specializations */}
          <div className="mt-12">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="text-sm font-bold text-[#10233F]">
                Primary Specializations · Core Focus Sectors
              </h3>
              <span className="text-xs font-medium text-[#0D9488]">
                Manufacturing · Wholesale &amp; Distribution
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {primaryIndustries.map((industry) => (
                <article
                  key={industry.id}
                  className="rounded-xl border-2 border-[#10233F]/15 bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 w-full bg-[#10233F]">
                      <Image
                        src={INDUSTRY_IMAGES[industry.imageKey]}
                        alt={industry.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#10233F]/85 via-[#10233F]/25 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-4 left-5 right-5">
                        <p className="text-[11px] font-semibold text-[#14B8A6] tracking-wide">
                          Primary Industry Specialization
                        </p>
                        <h4 className="mt-0.5 text-2xl font-bold text-white">
                          {industry.name}
                        </h4>
                        <p className="text-xs text-slate-200 mt-0.5">
                          {industry.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {industry.summary}
                      </p>
                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                        {industry.reportingUseCases.map((useCase) => (
                          <li
                            key={useCase}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#172B4D]"
                          >
                            <Check
                              className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5"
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
                      View Full Deliverables
                    </Link>
                    <Link
                      href={`/contact?industry=${encodeURIComponent(industry.name)}#enquiry-form`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Discuss {industry.name} MIS</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Additional Industry Capabilities */}
          <div className="mt-10">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="text-sm font-bold text-[#10233F]">
                Additional Industry Capabilities
              </h3>
              <span className="text-xs text-[#64748B]">
                Construction · Retail · Logistics
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {additionalIndustries.map((industry) => (
                <article
                  key={industry.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full bg-[#10233F]">
                      <Image
                        src={INDUSTRY_IMAGES[industry.imageKey]}
                        alt={industry.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#10233F]/80 via-[#10233F]/20 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3.5 left-4 right-4">
                        <h4 className="text-lg font-bold text-white">
                          {industry.name}
                        </h4>
                        <p className="text-[11px] text-slate-200 mt-0.5 line-clamp-1">
                          {industry.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {industry.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5">
                        {industry.reportingUseCases.slice(0, 3).map((useCase) => (
                          <li
                            key={useCase}
                            className="flex items-start gap-2 text-xs text-[#172B4D]"
                          >
                            <Check
                              className="h-3.5 w-3.5 text-[#14B8A6] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-[#F7F9FC] border-t border-slate-200 flex items-center justify-between">
                    <Link
                      href={`/industries#${industry.id}`}
                      className="text-xs font-semibold text-[#10233F] hover:text-[#2563EB] transition-colors"
                    >
                      View Scope
                    </Link>
                    <Link
                      href={`/contact?industry=${encodeURIComponent(industry.name)}#enquiry-form`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Discuss</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: SAMPLE DASHBOARDS */}
      <section id="sample-dashboards" className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#2563EB]">
              Interactive Showcase · Illustrative Demo Data
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              See How Your Business Performance Comes Together
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Test our interactive MIS dashboard layouts below. Filter by
              region, warehouse, ageing bucket, or quarter to see how management
              teams inspect live numbers at a glance.
            </p>
          </div>

          <SampleDashboards />
        </div>
      </section>

      {/* SECTION 9: COMMERCIAL PACKAGES & PRICING */}
      <section
        id="pricing"
        className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Outsourced MIS &amp; Business Intelligence Pricing
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Transparent Plans Built Around Your Reporting Scope
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Predictable monthly retainers from ₹4,999/month to Enterprise
                MIS, plus standalone Tally/ERP setup, automation, Power BI, and
                on-site assessment projects.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0">
              <Link
                href="/pricing#comparison"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
              >
                <span>Compare Service Plans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing#additional-services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10233F] hover:text-[#2563EB] whitespace-nowrap"
              >
                <span>Additional Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PricingCards showRules />

          <div className="pt-4">
            <AdditionalServicesSection />
          </div>
        </div>
      </section>

      {/* SECTION 10: WHY CHOOSE DATADARPAN */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Why Choose DataDarpan
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                Not Just Reports. A Managed MIS Function.
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                Depending on a single internal reporting employee creates
                bottlenecks, inconsistent formats, and continuity risk.
                DataDarpan brings structured workflows, automation, and
                centralized quality control as your external MIS &amp; BI
                department.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>About DataDarpan &amp; Our Vision</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_DATADARPAN_POINTS.map((point, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div
                  key={point.title}
                  className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#10233F] text-[#14B8A6]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                      0{idx + 1}
                    </span>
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

      {/* SECTION 11: FAQ (12 PRACTICAL QUESTIONS) */}
      <section
        id="faq"
        className="py-16 sm:py-24 bg-[#F7F9FC] border-t border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="text-xs font-semibold text-[#2563EB]">
                Common Questions
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F]">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                Straight answers about outsourced MIS reporting, Tally and ERP
                compatibility, daily cycles, on-site visits, onboarding, and
                data confidentiality.
              </p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Book Free MIS Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?plan=Enterprise%20MIS%20%E2%80%94%20Custom%20Quotation&service=Multiple%20Services#enquiry-form"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10233F] hover:text-[#2563EB]"
                >
                  <span>Discuss Enterprise Requirements</span>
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

      {/* SECTION 12: FINAL CTA */}
      <FinalCtaBand />
    </>
  );
}
