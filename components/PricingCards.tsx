import Link from 'next/link';
import { Check, ArrowRight, Info } from 'lucide-react';
import { PRICING_TIERS, PRICING_RULES } from '@/lib/data/site-content';

interface PricingCardsProps {
  showRules?: boolean;
}

export function PricingCards({ showRules = true }: PricingCardsProps) {
  return (
    <div>
      {/* Four Responsive Pricing Cards
          Desktop (xl): MIS Starter | MIS Growth (Recommended) | MIS & BI Premium | Enterprise MIS
          Tablet (md): 2x2 grid
          Mobile: Stacked vertically with MIS Growth highlighted first */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-stretch">
        {PRICING_TIERS.map((tier) => {
          const isFeatured = Boolean(tier.featured);
          const isEnterprise = Boolean(tier.isEnterprise);

          const selectedPlanLabel = isEnterprise
            ? 'Enterprise MIS — Custom Quotation'
            : `${tier.name} — ${tier.monthlyPriceInr}${tier.cadence}`;

          const ctaHref = `/contact?plan=${encodeURIComponent(
            selectedPlanLabel
          )}&service=${encodeURIComponent(
            tier.serviceQuery
          )}&cadence=${encodeURIComponent(tier.cadenceQuery)}#enquiry-form`;

          const mobileOrderClass =
            tier.id === 'mis-growth'
              ? 'order-1 xl:order-2'
              : tier.id === 'mis-starter'
                ? 'order-2 xl:order-1'
                : tier.id === 'mis-bi-premium'
                  ? 'order-3 xl:order-3'
                  : 'order-4 xl:order-4';

          return (
            <article
              key={tier.id}
              className={`${mobileOrderClass} rounded-xl flex flex-col justify-between p-6 transition-colors ${
                isFeatured
                  ? 'border-2 border-[#2563EB] bg-gradient-to-b from-[#10233F] via-[#13294B] to-[#0D1E36] text-white xl:-my-2 xl:py-8 shadow-lg shadow-[#10233F]/10'
                  : isEnterprise
                    ? 'border border-slate-300 bg-[#F7F9FC] text-[#172B4D] hover:border-[#10233F]/40'
                    : 'border border-slate-200 bg-white text-[#172B4D] hover:border-slate-300'
              }`}
            >
              <div>
                {/* Clean Plan Kicker */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold tracking-wide ${
                      isFeatured
                        ? 'text-[#14B8A6]'
                        : isEnterprise
                          ? 'text-[#10233F]'
                          : 'text-[#2563EB]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span
                    className={`text-[11px] font-medium ${
                      isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {tier.id === 'mis-starter'
                      ? 'Monthly'
                      : tier.id === 'mis-growth'
                        ? 'Weekly'
                        : tier.id === 'mis-bi-premium'
                          ? 'Daily / Weekly'
                          : 'Custom SLA'}
                  </span>
                </div>

                <h3
                  className={`mt-3 text-xl font-bold tracking-tight ${
                    isFeatured ? 'text-white' : 'text-[#10233F]'
                  }`}
                >
                  {tier.name}
                </h3>

                <p
                  className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                    isFeatured ? 'text-slate-200' : 'text-[#475569]'
                  }`}
                >
                  {tier.summary}
                </p>

                {/* Price & Onboarding Block */}
                <div
                  className={`mt-5 pb-5 border-b ${
                    isFeatured ? 'border-white/15' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-baseline gap-1 flex-wrap">
                    <span
                      className={`font-mono font-bold tabular-nums tracking-tight ${
                        isEnterprise
                          ? 'text-2xl sm:text-[26px]'
                          : 'text-3xl'
                      } ${isFeatured ? 'text-white' : 'text-[#10233F]'}`}
                    >
                      {tier.monthlyPriceInr}
                    </span>
                    {tier.cadence && (
                      <span
                        className={`text-sm font-medium ${
                          isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                        }`}
                      >
                        {tier.cadence}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-xs font-medium ${
                      isFeatured ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    {isEnterprise ? 'Onboarding: ' : 'One-time onboarding: '}
                    <span className="font-mono font-semibold tabular-nums">
                      {tier.onboardingFeeInr}
                    </span>
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isFeatured ? 'text-slate-400' : 'text-[#64748B]'
                    }`}
                  >
                    INR · GST extra where applicable
                  </p>
                </div>

                {/* Features List */}
                <p
                  className={`mt-5 text-xs font-semibold ${
                    isFeatured ? 'text-[#14B8A6]' : 'text-[#10233F]'
                  }`}
                >
                  {isEnterprise ? 'Possible inclusions' : 'Includes'}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isFeatured ? 'text-[#14B8A6]' : 'text-[#2563EB]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          isFeatured ? 'text-slate-100' : 'text-[#172B4D]'
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal For + Plan CTA */}
              <div
                className={`mt-7 pt-4 border-t space-y-4 ${
                  isFeatured ? 'border-white/15' : 'border-slate-200'
                }`}
              >
                <p
                  className={`text-xs leading-relaxed ${
                    isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                  }`}
                >
                  <strong
                    className={
                      isFeatured ? 'text-white font-semibold' : 'text-[#10233F] font-semibold'
                    }
                  >
                    Ideal for:{' '}
                  </strong>
                  {tier.idealFor}
                </p>

                <Link
                  href={ctaHref}
                  className={`inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isFeatured
                      ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                      : isEnterprise
                        ? 'border border-[#10233F] bg-white text-[#10233F] hover:bg-[#10233F] hover:text-white'
                        : 'bg-[#10233F] text-white hover:bg-[#163056]'
                  }`}
                >
                  <span className="truncate">{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Transparent Pricing Rules */}
      {showRules && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start gap-3">
            <Info
              className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-3 flex-1">
              <h4 className="text-sm font-bold text-[#10233F]">
                Commercial Scope &amp; Pricing Rules
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-[#475569]">
                {PRICING_RULES.map((rule) => (
                  <li key={rule} className="leading-relaxed">
                    · {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
