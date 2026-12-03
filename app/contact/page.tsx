import { Suspense } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { EnquiryForm } from '@/components/EnquiryForm';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';
import {
  getSiteConfig,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
} from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Contact DataDarpan — Book a Free MIS & Power BI Consultation',
  description:
    'Contact DataDarpan to discuss outsourced MIS reporting, Excel & Google Sheets automation, data analytics, or Power BI dashboards for your Indian business.',
  path: '/contact',
});

export default function ContactPage() {
  const config = getSiteConfig();
  const whatsappDisplay = formatWhatsAppDisplay(config.whatsappNumber);
  const directWhatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello DataDarpan team, I would like to book a consultation for outsourced MIS and Business Intelligence services.'
  );

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Deep Navy Header */}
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
            <span className="text-[#14B8A6] font-medium">Contact Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              DataDarpan · A Suraj Automation Brand
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Let&apos;s Discuss Your Business Reporting Needs
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Book a free MIS consultation or request a Free MIS Health Check to
              review your current reports, identify data bottlenecks, and map
              the right outsourced MIS, automation, or Power BI plan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-20 bg-[#F7F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-[#64748B]">
                    Loading consultation form...
                  </div>
                }
              >
                <EnquiryForm />
              </Suspense>
            </div>

            {/* Direct Contact & Process Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <div>
                  <h2 className="text-lg font-bold text-[#10233F]">
                    Business Contact Details
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Pan-India remote MIS operations · On-site assessment when
                    required
                  </p>
                </div>

                <ul className="space-y-4 text-sm text-[#172B4D]">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="h-4.5 w-4.5 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#64748B]">
                        Service Region
                      </p>
                      <p className="mt-0.5">{config.officeLocation}</p>
                    </div>
                  </li>

                  {whatsappDisplay && directWhatsappUrl && (
                    <li className="flex items-start gap-3">
                      <MessageCircle
                        className="h-4.5 w-4.5 text-[#14B8A6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#64748B]">
                          WhatsApp Business
                        </p>
                        <a
                          href={directWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 block font-mono tabular-nums hover:text-[#2563EB] transition-colors"
                        >
                          {whatsappDisplay}
                        </a>
                      </div>
                    </li>
                  )}

                  {config.businessEmail && (
                    <li className="flex items-start gap-3">
                      <Mail
                        className="h-4.5 w-4.5 text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#64748B]">
                          Business Email
                        </p>
                        <a
                          href={`mailto:${config.businessEmail}`}
                          className="mt-0.5 block hover:text-[#2563EB] transition-colors break-all"
                        >
                          {config.businessEmail}
                        </a>
                      </div>
                    </li>
                  )}

                  {config.businessPhone && (
                    <li className="flex items-start gap-3">
                      <Phone
                        className="h-4.5 w-4.5 text-[#2563EB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#64748B]">
                          Phone
                        </p>
                        <a
                          href={`tel:${config.businessPhone.replace(/\s+/g, '')}`}
                          className="mt-0.5 block font-mono tabular-nums hover:text-[#2563EB] transition-colors"
                        >
                          {config.businessPhone}
                        </a>
                      </div>
                    </li>
                  )}

                  <li className="flex items-start gap-3">
                    <Clock
                      className="h-4.5 w-4.5 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#64748B]">
                        Consultation Hours
                      </p>
                      <p className="mt-0.5">Monday – Saturday · IST Business Hours</p>
                    </div>
                  </li>
                </ul>

                {directWhatsappUrl && (
                  <div className="pt-4 border-t border-slate-200">
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#10233F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163056] transition-colors"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#14B8A6]"
                        aria-hidden="true"
                      />
                      <span>Start Direct WhatsApp Chat</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#10233F]">
                  <ShieldCheck
                    className="h-5 w-5 text-[#14B8A6]"
                    aria-hidden="true"
                  />
                  <span>What Happens Next?</span>
                </div>
                <ol className="space-y-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <li>
                    <strong className="text-[#10233F]">01. Requirement Review:</strong>{' '}
                    We review your enquiry and understand your Tally, ERP, Excel,
                    or Google Sheets data sources.
                  </li>
                  <li>
                    <strong className="text-[#10233F]">02. Free MIS Health Check / Call:</strong>{' '}
                    We identify reporting gaps, manual bottlenecks, and key KPI
                    opportunities.
                  </li>
                  <li>
                    <strong className="text-[#10233F]">03. Clear Scope &amp; Proposal:</strong>{' '}
                    You receive a transparent scope, reporting schedule,
                    onboarding plan, and monthly or project fee.
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
