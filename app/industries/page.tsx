import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { INDUSTRIES } from '@/lib/data/site-content';
import { INDUSTRY_IMAGES } from '@/lib/images';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Industries We Serve — Outsourced MIS for Indian SMBs | DataDarpan',
  description:
    'Industry-specific MIS reporting, inventory tracking, and Power BI dashboards for Manufacturing, Wholesale & Distribution, Construction & Interior, Retail, and Logistics in India.',
  path: '/industries',
});

export default function IndustriesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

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
            <span className="text-[#14B8A6] font-medium">Industries</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              Sector-Specific MIS Frameworks
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              MIS &amp; Business Intelligence Tailored to Indian SMB Industries
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Every industry tracks different operational bottlenecks. We tailor
              your MIS templates, stock reports, receivables ageing, and Power
              BI views to match how your sector actually runs.
            </p>

            {/* Quick jump anchors */}
            <div className="mt-8 flex flex-wrap gap-3">
              {INDUSTRIES.map((ind) => (
                <a
                  key={ind.id}
                  href={`#${ind.id}`}
                  className="rounded-md border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors whitespace-nowrap"
                >
                  {ind.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Industry Sections */}
      <section className="py-16 sm:py-24 bg-[#F7F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  className={`lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#10233F] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <Image
                    src={INDUSTRY_IMAGES[industry.imageKey]}
                    alt={industry.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#10233F]/80 via-[#10233F]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <p className="font-mono text-xs text-[#14B8A6] tabular-nums">
                      0{idx + 1} · Sector Focus
                    </p>
                    <h2 className="mt-1 text-2xl font-bold">{industry.name}</h2>
                    <p className="mt-1 text-xs text-slate-200">
                      {industry.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-6">
                    <p className="text-base text-[#475569] leading-relaxed">
                      {industry.summary}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-xs font-semibold text-[#64748B]">
                          Common Data Bottlenecks
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                          {industry.challenges.map((ch) => (
                            <li key={ch} className="leading-relaxed">
                              · {ch}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-[#2563EB]">
                          Core MIS Reporting Deliverables
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {industry.reportingUseCases.map((uc) => (
                            <li
                              key={uc}
                              className="flex items-start gap-2 text-sm text-[#172B4D]"
                            >
                              <Check
                                className="h-4 w-4 text-[#14B8A6] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{uc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-xs text-[#64748B]">
                        <span className="font-semibold text-[#10233F]">
                          Typical Management Dashboards:{' '}
                        </span>
                        {industry.keyDashboards.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/contact?industry=${encodeURIComponent(industry.name)}#enquiry-form`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <span>Discuss {industry.name} MIS</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/#sample-dashboards"
                      className="text-xs font-semibold text-[#10233F] hover:text-[#2563EB] transition-colors"
                    >
                      Preview Sample Dashboards →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBand
        heading="Operating in Another Industry?"
        description="Our outsourced MIS frameworks adapt smoothly to service companies, healthcare suppliers, traders, and multi-branch enterprises across India."
      />
    </>
  );
}
