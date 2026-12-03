import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Database,
  Globe,
  Building2,
  Presentation,
  ClipboardCheck,
} from 'lucide-react';
import {
  BUSINESS_MODEL_PILLARS,
  HOW_IT_WORKS_STEPS,
  HYBRID_DELIVERY_METHODS,
} from '@/lib/data/site-content';

export function BusinessModelSection() {
  return (
    <section
      id="business-model"
      className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              Our Operating Model · Four Service Pillars
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              Your External MIS &amp; Business Intelligence Department
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              We collect your business data, organize it, automate recurring
              reports, and deliver management-ready insights — structured like
              an external MIS function rather than ad-hoc spreadsheet work.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <span>Compare Service Plans</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Four Business Service Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {BUSINESS_MODEL_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-[#2563EB]/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    Pillar {pillar.code}
                  </span>
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#10233F] hover:text-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#10233F]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {pillar.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#172B4D]"
                    >
                      <Check
                        className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Clear ERP / Accounting Software Positioning Strip */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-[#10233F] text-white p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#14B8A6] shrink-0 mt-0.5">
                <Database className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#14B8A6]">
                  Works Alongside Your Existing Accounting &amp; ERP Stack
                </p>
                <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
                  DataDarpan Does Not Replace Your Accounting Software
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Tally, Busy, Marg ERP, Zoho Books, Excel, and other ERP
                  systems remain your existing client data sources. DataDarpan
                  works on top of your authorized exports and workflows to
                  convert operational data into organized management information
                  and decision-ready dashboards.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/contact?plan=Free%20MIS%20Health%20Check%20(Initial%20Discovery%20%26%20Assessment)&service=Multiple%20Services#enquiry-form"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span>Request Free MIS Health Check</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EightStageWorkflowSection() {
  const firstRow = HOW_IT_WORKS_STEPS.slice(0, 4);
  const secondRow = HOW_IT_WORKS_STEPS.slice(4, 8);

  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 bg-[#F7F9FC] border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              How DataDarpan Works · 8-Stage Delivery System
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
              From Business Data to Better Decisions
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              A structured delivery process that combines technology,
              professional MIS expertise, and human quality verification.
            </p>
          </div>
          <Link
            href="/contact?plan=Free%20MIS%20Health%20Check%20(Initial%20Discovery%20%26%20Assessment)&service=MIS%20Reporting#enquiry-form"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <span>Start With Business Discovery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop 2x4 Connected Workflow Grid */}
        <div className="mt-12 space-y-8">
          {[firstRow, secondRow].map((row, rowIdx) => (
            <div key={rowIdx} className="relative">
              {/* Subtle horizontal connector line on desktop */}
              <div
                className="hidden lg:block absolute top-5 left-5 right-5 h-px bg-slate-300"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative">
                {row.map((stage) => (
                  <div
                    key={stage.step}
                    className="relative flex lg:flex-col gap-4 lg:gap-0"
                  >
                    <div className="flex items-center gap-3 shrink-0 relative z-10">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#10233F] font-mono text-xs font-bold text-[#14B8A6] tabular-nums">
                        {stage.step}
                      </span>
                    </div>
                    <div className="lg:mt-4 rounded-xl border border-slate-200 bg-white p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums">
                          Step {stage.step}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-[#10233F]">
                          {stage.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const DELIVERY_ICONS = {
  'remote-mis-operations': Globe,
  'onsite-mis-assessment': Building2,
  'management-review-consulting': Presentation,
} as const;

export function HybridDeliverySection() {
  return (
    <section id="delivery-model" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#2563EB]">
            Remote-First Hybrid Delivery Model
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#10233F]">
            Professional MIS. Delivered Your Way.
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            DataDarpan operates on a remote-first, hybrid delivery model —
            combining disciplined pan-India remote MIS operations with
            structured on-site assessments and executive reviews whenever your
            operations need ground-level alignment.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {HYBRID_DELIVERY_METHODS.map((method) => {
            const Icon =
              DELIVERY_ICONS[method.id as keyof typeof DELIVERY_ICONS] ?? Globe;
            const isRemote = method.id === 'remote-mis-operations';

            return (
              <article
                key={method.id}
                className={`rounded-xl border p-6 sm:p-7 flex flex-col justify-between ${
                  isRemote
                    ? 'border-[#2563EB]/30 bg-[#F7F9FC]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#10233F] text-[#14B8A6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#10233F]">
                    {method.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">
                    {method.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {method.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#172B4D]"
                      >
                        <Check
                          className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-[#64748B] leading-relaxed">
                  {method.note}
                </p>
              </article>
            );
          })}
        </div>

        {/* Commercial Clarity Note + Free MIS Health Check */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5 max-w-3xl">
            <ClipboardCheck
              className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#10233F]">
                Transparent Scope for On-Site Visits &amp; Initial Health Check
              </p>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                On-site visits, travel expenses, and additional consulting are
                separately scoped and charged where applicable — monthly plans
                do not include unlimited on-site visits. Not sure where to
                start? Request a{' '}
                <strong className="font-semibold text-[#10233F]">
                  Free MIS Health Check
                </strong>{' '}
                for an initial business discovery and reporting assessment
                (excludes custom implementation or free consulting builds).
              </p>
            </div>
          </div>

          <Link
            href="/contact?plan=Free%20MIS%20Health%20Check%20(Initial%20Discovery%20%26%20Assessment)&service=MIS%20Reporting#enquiry-form"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#10233F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163056] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request Free MIS Health Check</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
