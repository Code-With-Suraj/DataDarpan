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
} from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  WHY_DATADARPAN_POINTS,
} from '@/lib/data/site-content';
import { FinalCtaBand } from '@/components/FinalCtaBand';
import { JsonLd } from '@/components/JsonLd';
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFounderJsonLd,
} from '@/lib/seo';
import { getSiteConfig, buildWhatsAppUrl } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'About DataDarpan — Your Outsourced MIS & BI Partner | Suraj Automation',
  description:
    'Learn how DataDarpan (A Suraj Automation Brand), founded by Suraj Singh, serves as an external MIS department and business intelligence partner for growing Indian businesses.',
  path: '/about',
});

export default function AboutPage() {
  const config = getSiteConfig();
  const founderWhatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello Suraj, I visited the DataDarpan About page and would like to discuss outsourced MIS and automation for our business.'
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
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-[#14B8A6] font-medium">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              About DataDarpan · A Suraj Automation Brand
            </p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Your Outsourced MIS &amp; Business Intelligence Partner
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              DataDarpan helps growing businesses in India simplify data
              management, automate recurring MIS reporting, and make clearer
              business decisions through structured reporting systems, practical
              analytics, and Power BI solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Positioning & Suraj Automation Relationship */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#2563EB]">
                Who We Are
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10233F]">
                An External MIS Department Built for Growing Indian Enterprises
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Many small and mid-sized companies reach a stage where daily
                transactions across billing, inventory, purchases, and
                collections outgrow ad-hoc spreadsheets. Hiring, training, and
                retaining a dedicated in-house MIS team takes significant time
                and overhead — yet operating without reliable numbers slows down
                critical decisions.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                DataDarpan bridges that gap. We become your external MIS and
                Business Intelligence partner, taking ownership of structuring
                your raw operational data, automating repetitive spreadsheet
                workflows, and delivering management-ready reports and
                dashboards on an agreed schedule.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                Operating as <strong className="font-semibold text-[#10233F]">A Suraj Automation Brand</strong>,
                DataDarpan combines deep workflow-automation engineering with
                business-first management reporting — focused on clear outcomes
                for Managing Directors, business owners, finance heads, and
                operations managers.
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
                  their operations — sales momentum, inventory health,
                  receivables ageing, and margin performance — without technical
                  noise.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#10233F]">
                  <ShieldCheck className="h-5 w-5 text-[#14B8A6]" aria-hidden="true" />
                  <span>Data Confidentiality &amp; Governance</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Financial and operational records are sensitive assets. We
                  work with structured file-access boundaries, dedicated client
                  folders, human verification prior to report delivery, and
                  mutual NDA commitments upon onboarding.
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
                    alt="Suraj Singh — MIS Executive, Data Analyst, and Founder of Suraj Automation at his workspace"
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
                  DataDarpan was created under{' '}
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
                  that fit naturally into how Indian business owners and
                  operations teams already work across Excel, Google Sheets,
                  Apps Script, and Power BI.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#10233F]">
                  Core Practice Focus
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  Outsourced MIS Reporting · Data Analysis · Google Sheets &amp;
                  Apps Script · Excel VBA Automation · Power BI Dashboards
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {founderWhatsappUrl && (
                  <a
                    href={founderWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#10233F] hover:border-[#14B8A6] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#14B8A6]"
                      aria-hidden="true"
                    />
                    <span>Connect on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              How We Operate
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
              Six Principles Behind Every Reporting Engagement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_DATADARPAN_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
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

      {/* 4-Step Delivery Framework */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#2563EB]">
                Delivery Methodology
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#10233F]">
                From Scattered Files to Structured Management Clarity
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>Explore Our 4 Service Pillars</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#10233F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#172B4D] font-medium">
                  {item.description}
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex items-start gap-4">
              <Layers className="h-5 w-5 text-[#14B8A6] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-[#10233F]">
                  Compatible With Your Existing Tools
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  No forced ERP migration. We build reporting layers on top of
                  Tally, Busy, Marg, Zoho, Excel workbooks, Google Sheets, and
                  CSV exports your team already maintains.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex items-start gap-4">
              <Workflow className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-[#10233F]">
                  Monthly Retainers or Focused Projects
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Engage DataDarpan on a predictable monthly MIS subscription or
                  begin with a scoped Excel VBA, Google Apps Script, or Power BI
                  implementation project.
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
