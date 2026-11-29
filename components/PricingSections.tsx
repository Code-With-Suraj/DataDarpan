import Link from 'next/link';
import {
  Check,
  Minus,
  ArrowRight,
  Award,
  Settings2,
  ShieldCheck,
  FileSpreadsheet,
} from 'lucide-react';
import {
  PRICING_VALUE_POINTS,
  FOUNDING_CLIENT_OFFER,
  SETUP_FEES_CONFIG,
  PRICING_COMPARISON_ROWS,
  ONE_TIME_SERVICES,
  SCOPE_LIMITATIONS,
} from '@/lib/data/site-content';

export function PricingValueIntro() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold text-[#2563EB]">
            Outsourced MIS &amp; Analytics Advantage
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
            Better Business Decisions. Without Hiring a Full MIS Team.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            From weekly sales reports to inventory analysis and business
            dashboards, DataDarpan helps you turn your business data into clear
            insights — at a fraction of the cost of building an in-house
            reporting team.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 lg:pt-2">
          {PRICING_VALUE_POINTS.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2.5 text-sm font-medium text-[#172B4D]"
            >
              <Check
                className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FoundingClientBanner() {
  return (
    <div className="rounded-xl border border-[#2563EB]/25 bg-white p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Award
              className="h-4.5 w-4.5 text-[#2563EB] shrink-0"
              aria-hidden="true"
            />
            <h3 className="text-base sm:text-lg font-bold text-[#10233F]">
              {FOUNDING_CLIENT_OFFER.headline}
            </h3>
            <span className="text-xs font-semibold text-[#0D9488]">
              · Limited to First 3 Businesses
            </span>
          </div>

          <p className="text-sm text-[#475569] leading-relaxed">
            {FOUNDING_CLIENT_OFFER.supportingText}
          </p>

          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#172B4D]">
            {FOUNDING_CLIENT_OFFER.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check
                  className="h-3.5 w-3.5 text-[#0D9488] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={FOUNDING_CLIENT_OFFER.ctaHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#2563EB] bg-[#2563EB]/5 px-5 py-2.5 text-sm font-semibold text-[#1D4ED8] hover:bg-[#2563EB] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <span>{FOUNDING_CLIENT_OFFER.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function OnboardingSetupSection() {
  return (
    <div
      id="setup-fees"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
            <Settings2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Transparent Initial Setup</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            {SETUP_FEES_CONFIG.heading}
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed">
            Initial setup is separate from recurring monthly reporting so your
            data structure, templates, and KPIs are configured cleanly from day
            one.
          </p>

          <dl className="divide-y divide-slate-200 border-y border-slate-200">
            {SETUP_FEES_CONFIG.tiers.map((item) => (
              <div
                key={item.plan}
                className="flex items-center justify-between py-3 text-sm"
              >
                <dt className="font-semibold text-[#10233F]">{item.plan}</dt>
                <dd className="font-mono font-bold text-[#10233F] tabular-nums">
                  {item.fee}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-xs font-medium text-[#0D9488]">
            Initial setup fee is waived for the first 3 clients under the
            Founding Client Program.
          </p>
        </div>

        <div className="lg:col-span-7 lg:pl-6 lg:border-l lg:border-slate-200 space-y-5">
          <div>
            <h4 className="text-sm font-bold text-[#10233F]">
              What onboarding &amp; setup may include
            </h4>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {SETUP_FEES_CONFIG.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#172B4D]"
                >
                  <Check
                    className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-[#F7F9FC] border border-slate-200 p-4">
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              <strong className="font-semibold text-[#10233F]">Note:</strong>{' '}
              {SETUP_FEES_CONFIG.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingComparisonTable() {
  return (
    <div id="comparison">
      {/* Desktop & Tablet Semantic Table (md+) */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-[#10233F] text-white text-xs">
            <tr>
              <th scope="col" className="py-4 px-5 font-semibold w-[28%]">
                Feature
              </th>
              <th scope="col" className="py-4 px-5 font-semibold w-[24%]">
                Starter
                <span className="block font-mono text-slate-300 font-normal mt-0.5 tabular-nums">
                  ₹2,999 / Month
                </span>
              </th>
              <th
                scope="col"
                className="py-4 px-5 font-semibold w-[24%] bg-[#163056] border-x border-white/10"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Growth</span>
                  <span className="text-[10px] font-bold text-[#14B8A6] tracking-wider">
                    RECOMMENDED
                  </span>
                </span>
                <span className="block font-mono text-[#14B8A6] font-normal mt-0.5 tabular-nums">
                  ₹5,999 / Month
                </span>
              </th>
              <th scope="col" className="py-4 px-5 font-semibold w-[24%]">
                Premium
                <span className="block font-mono text-slate-300 font-normal mt-0.5 tabular-nums">
                  ₹9,999 / Month
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {PRICING_COMPARISON_ROWS.map((row) => (
              <tr key={row.feature} className="hover:bg-[#F7F9FC]/70">
                <th
                  scope="row"
                  className="py-3.5 px-5 font-semibold text-[#10233F]"
                >
                  {row.feature}
                </th>
                <td className="py-3.5 px-5 text-[#475569]">{row.starter}</td>
                <td className="py-3.5 px-5 text-[#10233F] font-semibold bg-[#2563EB]/[0.04] border-x border-slate-200/80">
                  {row.growth}
                </td>
                <td className="py-3.5 px-5 text-[#172B4D] font-medium">
                  {row.premium}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Zero-Overflow Stacked Comparison (<md) */}
      <div className="md:hidden space-y-3">
        {PRICING_COMPARISON_ROWS.map((row) => (
          <div
            key={row.feature}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <h3 className="text-sm font-bold text-[#10233F] pb-2.5 border-b border-slate-100">
              {row.feature}
            </h3>
            <dl className="mt-2.5 space-y-2 text-xs">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#64748B] shrink-0">Starter (₹2,999)</dt>
                <dd className="text-right text-[#475569] font-medium">
                  {row.starter}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3 rounded-md bg-[#2563EB]/[0.06] px-2.5 py-1.5 -mx-2.5">
                <dt className="font-semibold text-[#10233F] shrink-0">
                  Growth (₹5,999)
                </dt>
                <dd className="text-right font-semibold text-[#1D4ED8]">
                  {row.growth}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#64748B] shrink-0">Premium (₹9,999)</dt>
                <dd className="text-right text-[#172B4D] font-medium">
                  {row.premium}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OneTimeServicesSection() {
  return (
    <div id="one-time-services">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#2563EB] inline-flex items-center gap-1.5">
            <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            <span>Project-Based Engagements</span>
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
            Need a One-Time Solution?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            Not every business needs monthly reporting. If you need a dashboard,
            automation, or a customized MIS solution, we can build it as a
            one-time project.
          </p>
        </div>

        <Link
          href="/contact?plan=One-Time%20Project%20%E2%80%94%20Custom%20Quote&service=Multiple%20Services&cadence=One-Time%20Automation%20%2F%20Dashboard%20Project#enquiry-form"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <span>Get a Custom Quote</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Structured 2-column ledger of starting prices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ONE_TIME_SERVICES.map((service) => {
          const href = `/contact?plan=${encodeURIComponent(
            `One-Time: ${service.name} (${service.startingPrice})`
          )}&service=${encodeURIComponent(
            service.serviceQuery
          )}&cadence=${encodeURIComponent(
            'One-Time Automation / Dashboard Project'
          )}#enquiry-form`;

          return (
            <Link
              key={service.name}
              href={href}
              className="group rounded-xl border border-slate-200 bg-white px-5 py-4 flex items-center justify-between gap-4 hover:border-[#2563EB]/50 hover:bg-[#F7F9FC]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-[#10233F] group-hover:text-[#2563EB] transition-colors">
                  {service.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Starting price · Request project quote
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-sm font-bold text-[#10233F] tabular-nums whitespace-nowrap">
                  {service.startingPrice}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-[#64748B] group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-3xl">
          Final pricing depends on data complexity, reporting requirements,
          number of data sources, automation requirements, and project scope.
          All prices listed above are starting estimates, not fixed quotations.
        </p>
        <Link
          href="/contact?plan=One-Time%20Project%20%E2%80%94%20Custom%20Quote&service=Multiple%20Services&cadence=One-Time%20Automation%20%2F%20Dashboard%20Project#enquiry-form"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
        >
          <span>Get a Custom Quote</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function ScopeLimitationsSection() {
  return (
    <div id="scope-limitations">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold text-[#2563EB] inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Clear Engagement Boundaries</span>
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#10233F]">
          What&apos;s Included — And What&apos;s Not?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
          Subscription packages cover predefined reporting deliverables and
          agreed workflows so your business receives dependable, accurate
          reports every cycle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Included */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
          <h3 className="text-base sm:text-lg font-bold text-[#10233F] pb-4 border-b border-slate-200">
            Included in Subscriptions
          </h3>
          <ul className="mt-5 space-y-3">
            {SCOPE_LIMITATIONS.included.map((item) => (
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

        {/* Not Included by Default */}
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-6 sm:p-7">
          <h3 className="text-base sm:text-lg font-bold text-[#10233F] pb-4 border-b border-slate-200">
            Not Included by Default
          </h3>
          <ul className="mt-5 space-y-3">
            {SCOPE_LIMITATIONS.notIncluded.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#475569]"
              >
                <Minus
                  className="h-4 w-4 text-[#64748B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 text-xs sm:text-sm text-[#475569] leading-relaxed rounded-xl border border-slate-200 bg-[#F7F9FC] p-5">
        <strong className="font-semibold text-[#10233F]">
          Scope Transparency:
        </strong>{' '}
        {SCOPE_LIMITATIONS.disclaimer}
      </p>
    </div>
  );
}
