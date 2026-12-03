import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Layers,
  Workflow,
  CheckCircle2,
  MessageCircle,
  Target,
} from 'lucide-react';
import {
  WHY_DATADARPAN_POINTS,
} from '@/lib/data/site-content';
import { EightStageWorkflowSection } from '@/components/BusinessModelSections';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFounderJsonLd,
} from '@/lib/seo';
import { getSiteConfig, buildWhatsAppUrl } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title:
    'About DataDarpan — Your External MIS & Business Intelligence Department | Suraj Automation',
  description:
    'Learn how DataDarpan (A Suraj Automation Brand), founded by Suraj Singh, serves as an external MIS & Business Intelligence department for Indian manufacturers, distributors, and SMBs.',
  path: '/about',
});

export default function AboutPage() {
  const config = getSiteConfig();
  const founderWhatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello Suraj, I visited the DataDarpan About page and would like to discuss outsourced MIS and Business Intelligence for our business.'
  );

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildFounderJsonLd()} />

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
            <span className="text-[#14B8A6] font-medium">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              About DataDarpan · A Suraj Automation Brand
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Your External MIS &amp; Business Intelligence Department
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              We collect your business data, organize it, automate recurring
              reports, and deliver management-ready insights — helping Indian
              SMBs, manufacturers, wholesalers, and distributors operate with
              structured visibility without building an in-house MIS team.
            </p>
          </div>
        </div>
      </section>

      {/* Positioning & Long-Term Vision */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#2563EB]">
                Who We Are &amp; Where We Are Headed
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10233F]">
                Built as a Managed MIS Function — Not Freelance Spreadsheets or
                a Generic Agency
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Many Indian manufacturers, distributors, and mid-sized companies
                reach a point where daily billing, production, inventory, and
                collections outgrow manual sheets. Hiring, training, and
                retaining a complete in-house MIS team is expensive — while
                relying on a single reporting employee creates fragility whenever
                that person leaves.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                DataDarpan bridges that gap as your{' '}
                <strong className="font-semibold text-[#10233F]">
                  External MIS &amp; Business Intelligence Department
                </strong>
                . We do not replace your Tally, Busy, Marg ERP, Zoho Books, or
                accounting systems; we convert your existing operational data
                into organized reports, automated workflows, and interactive
                Power BI dashboards.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                Operating as{' '}
                <strong className="font-semibold text-[#10233F]">
                  A Suraj Automation Brand
                </strong>
                , our long-term vision is to build a trained MIS operations team
                capable of serving 50+ businesses across India through
                standardized reporting workflows, automation, and centralized
                quality control.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6">
                <p className="text-xs font-semibold text-[#2563EB]">
                  Brand Philosophy
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#10233F]">
                  “Your Business Data. Your Clearer Decisions.”
                </p>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  <em>Darpan</em> means mirror. Our purpose is to give business
                  leaders an accurate, timely, and uncluttered reflection of
                  their operations — sales momentum, production output, COGS,
                  inventory ageing, and receivables — without technical noise.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#10233F]">
                  <Target
                    className="h-5 w-5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Long-Term Company Vision</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Establishing a professional outsourced MIS &amp; Business
                  Intelligence company in India backed by standardized
                  playbooks, human quality verification, and a hybrid remote +
                  on-site delivery model.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#10233F]">
                  <ShieldCheck
                    className="h-5 w-5 text-[#14B8A6]"
                    aria-hidden="true"
                  />
                  <span>Data Confidentiality &amp; Governance</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Client data always remains client-owned. We enforce structured
                  access boundaries, logically separated client workspaces,
                  human reconciliation checks before delivery, and mutual NDAs
                  upon onboarding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-16 sm:py-24 bg-[#F7F9FC] border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="relative aspect-[3/4] w-full bg-[#10233F]">
                  <Image
                    src="/assets/aistudio/supplysarthi1_4626646a.jpeg"
                    alt="Suraj Singh — MIS Executive, Data Analyst, and Founder of Suraj Automation and DataDarpan"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-5 py-4 bg-white border-t border-slate-200">
                  <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#10233F]">
                    Suraj Singh
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    MIS Executive &amp; Data Analyst · Founder, Suraj Automation
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  Leadership · Founder&apos;s Note
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
                  Practical Systems. Clear Reporting. Built for Indian SMBs.
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#475569] leading-relaxed">
                <p>
                  DataDarpan was founded under{' '}
                  <strong className="font-semibold text-[#10233F]">
                    Suraj Automation
                  </strong>{' '}
                  by{' '}
                  <strong className="font-semibold text-[#10233F]">
                    Suraj Singh
                  </strong>
                  , an MIS Executive and Data Analyst focused on turning
                  repetitive manual spreadsheet work into dependable, automated
                  business reporting systems.
                </p>
                <p>
                  Guided by a straightforward operating principle —{' '}
                  <strong className="font-semibold text-[#10233F]">
                    Automate. Simplify. Scale.
                  </strong>{' '}
                  — every DataDarpan engagement prioritizes practical systems
                  that integrate smoothly with how Indian business owners and
                  operations teams already work across Tally, ERP exports,
                  Excel, Google Sheets, Apps Script, and Power BI.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#10233F]">
                  Core Practice Focus
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  Managed MIS Reporting · Business Intelligence &amp; Analytics
                  · Data &amp; Workflow Automation · MIS Consulting &amp;
                  Implementation
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Book Free MIS Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {founderWhatsappUrl && (
                  <a
                    href={founderWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#10233F] hover:border-[#14B8A6] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#14B8A6]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Us</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eight Managed MIS Function Advantages */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Why Choose DataDarpan
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
              Not Just Reports. A Managed MIS Function.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_DATADARPAN_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#2563EB]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-base font-bold text-[#10233F]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8-Stage Delivery Framework */}
      <EightStageWorkflowSection />

      {/* Compatibility & Engagement Strip */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 flex items-start gap-4">
              <Layers
                className="h-5 w-5 text-[#14B8A6] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-[#10233F]">
                  Compatible With Your Existing Accounting &amp; ERP Stack
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  No forced ERP migration. We convert data from Tally, Busy,
                  Marg ERP, Zoho Books, Excel workbooks, Google Sheets, and CSV
                  exports your team already maintains into management-ready
                  insights.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 flex items-start gap-4">
              <Workflow
                className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-[#10233F]">
                  Remote-First Operations With On-Site Support
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Engage DataDarpan on a recurring monthly retainer from
                  ₹4,999/month, scale to Enterprise MIS, or add standalone
                  on-site MIS assessments and automation builds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
