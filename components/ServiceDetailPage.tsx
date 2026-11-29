import Link from 'next/link';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { CORE_SERVICES, type ServiceItem } from '@/lib/data/site-content';
import { ServiceVisualPreview } from '@/components/ServiceVisualPreview';
import { SampleDashboards } from '@/components/SampleDashboards';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from '@/lib/seo';

interface ServiceDetailPageProps {
  service: ServiceItem;
  showDashboardDemo?: boolean;
}

export function ServiceDetailPage({
  service,
  showDashboardDemo = false,
}: ServiceDetailPageProps) {
  const otherServices = CORE_SERVICES.filter((s) => s.slug !== service.slug);
  const servicePath = `/services/${service.slug}`;

  const breadcrumbData = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: servicePath },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: `DataDarpan ${service.title}`,
    serviceType: service.category,
    description: service.description,
    path: servicePath,
  });

  return (
    <>
      <JsonLd data={breadcrumbData} />
      <JsonLd data={serviceJsonLd} />

      {/* Deep Navy Service Hero */}
      <section className="relative bg-[#10233F] text-white overflow-hidden">
        <div className="hero-grid-pattern absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-300 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-[#14B8A6] font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
                {service.category} · DataDarpan
              </p>
              <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {service.title}
              </h1>
              <p className="mt-4 text-lg font-medium text-slate-100 leading-relaxed">
                {service.keyMessage}
              </p>
              <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
                {service.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.contactServiceOption)}#enquiry-form`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <span>View Monthly Plans</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-white">
                <ServiceVisualPreview slug={service.slug} />
                <div className="p-4 bg-white text-[#172B4D] border-t border-slate-100">
                  <p className="text-xs font-semibold text-[#10233F]">
                    Focused Capability Overview
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Scope of Services */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Service Coverage
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
              What Is Included in {service.title}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Every engagement is scoped cleanly around your data sources,
              operational KPIs, and management review rhythm.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.services.map((item, idx) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-[#F7F9FC] p-5 flex items-start gap-3"
              >
                <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#10233F]">
                    {item}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Outcomes & Deliverables */}
      <section className="py-16 sm:py-20 bg-[#F7F9FC] border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  Business Outcomes
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
                  Built for Management Clarity
                </h2>
              </div>

              <div className="space-y-4">
                {service.outcomes.map((outcome) => (
                  <div
                    key={outcome.title}
                    className="rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <h3 className="text-base font-semibold text-[#10233F]">
                      {outcome.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {outcome.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="text-lg font-bold text-[#10233F]">
                  Typical Deliverables
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2.5 text-sm text-[#475569] leading-relaxed"
                    >
                      <Check
                        className="h-4 w-4 text-[#14B8A6] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <h4 className="text-sm font-bold text-[#10233F]">
                    Best Suited For
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {service.idealFor.map((fit) => (
                      <li
                        key={fit}
                        className="text-sm text-[#475569] leading-relaxed"
                      >
                        · {fit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Embedded Interactive Demo for Power BI / Reporting */}
      {showDashboardDemo && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#2563EB]">
                Interactive BI Preview
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
                Explore Sample Management Dashboards
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Switch across Sales, Inventory, Outstanding, and Management views
                below using synthetic Illustrative Demo Data.
              </p>
            </div>
            <SampleDashboards defaultTab="management" />
          </div>
        </section>
      )}

      {/* Related Services Cross-Navigation */}
      <section className="py-16 bg-[#F7F9FC] border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#2563EB]">
                Explore More Capabilities
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-[#10233F]">
                Other DataDarpan Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-[#2563EB]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    {other.category}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#10233F] group-hover:text-[#2563EB] transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {other.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        heading={`Ready to Streamline Your ${service.title}?`}
        description={`Schedule a consultation with DataDarpan to review your existing files and design a clear ${service.title.toLowerCase()} workflow tailored to your business.`}
        defaultService={service.contactServiceOption}
      />
    </>
  );
}
