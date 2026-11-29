import Link from 'next/link';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { CORE_SERVICES } from '@/lib/data/site-content';
import { ServiceVisualPreview } from '@/components/ServiceVisualPreview';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Outsourced MIS, Data Analytics, Automation & Power BI Services | DataDarpan',
  description:
    'Explore DataDarpan core services: outsourced MIS reporting, business data analytics, Excel & Google Sheets automation, and Power BI dashboard development.',
  path: '/services',
});

export default function ServicesOverviewPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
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
            <span className="text-[#14B8A6] font-medium">Services</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              Four Specialized Practice Areas
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Outsourced MIS, Analytics, Automation &amp; Power BI Services
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Whether you need reliable daily and monthly MIS reporting,
              automated Excel and Google Sheets workflows, deeper margin
              analysis, or interactive Power BI dashboards, DataDarpan structures
              your entire reporting stack.
            </p>
          </div>
        </div>
      </section>

      {/* Four Detailed Service Cards */}
      <section className="py-16 sm:py-24 bg-[#F7F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {CORE_SERVICES.map((service, index) => (
            <article
              key={service.slug}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#F7F9FC] border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
                  <ServiceVisualPreview slug={service.slug} />
                  <div className="p-6 space-y-2">
                    <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                      0{index + 1} · {service.category}
                    </p>
                    <p className="text-sm font-semibold text-[#10233F] leading-relaxed">
                      “{service.keyMessage}”
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-[#10233F]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                      {service.heroSummary}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-semibold text-[#64748B]">
                        Included Services
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                        {service.services.map((sub) => (
                          <li
                            key={sub}
                            className="flex items-start gap-2 text-sm text-[#172B4D]"
                          >
                            <Check
                              className="h-4 w-4 text-[#14B8A6] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#10233F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163056] transition-colors whitespace-nowrap"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.contactServiceOption)}#enquiry-form`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Choosing the Right Service Guide */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold text-[#2563EB]">
              Decision Matrix
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
              Not Sure Where to Start?
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F9FC] border-b border-slate-200 text-xs font-semibold text-[#10233F]">
                <tr>
                  <th className="py-3.5 px-5">Service Pillar</th>
                  <th className="py-3.5 px-5">Primary Focus</th>
                  <th className="py-3.5 px-5">Typical Engagement</th>
                  <th className="py-3.5 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {CORE_SERVICES.map((s) => (
                  <tr key={s.slug} className="hover:bg-[#F7F9FC]/70">
                    <td className="py-4 px-5 font-semibold text-[#10233F] whitespace-nowrap">
                      {s.title}
                    </td>
                    <td className="py-4 px-5 text-[#475569]">{s.keyMessage}</td>
                    <td className="py-4 px-5 text-[#475569] whitespace-nowrap">
                      {s.slug === 'business-automation'
                        ? 'One-Time Project or Monthly'
                        : 'Monthly Subscription or Project'}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <Link
                        href={`/services/${s.slug}`}
                        className="font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                      >
                        View Scope →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
