import Link from 'next/link';
import { Check, ArrowRight, Info } from 'lucide-react';
import { PRICING_TIERS, PRICING_NOTES } from '@/lib/data/site-content';

interface PricingCardsProps {
  showFootnotes?: boolean;
}

export function PricingCards({ showFootnotes = true }: PricingCardsProps) {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_TIERS.map((tier) => {
          const isFeatured = Boolean(tier.featured);
          const ctaHref = `/contact?plan=${encodeURIComponent(
            `${tier.name} (${tier.priceInr}${tier.cadence})`
          )}&service=${encodeURIComponent(tier.serviceQuery)}#enquiry-form`;

          return (
            <div
              key={tier.id}
              className={`rounded-xl border flex flex-col justify-between p-6 sm:p-8 transition-colors ${
                isFeatured
                  ? 'bg-[#10233F] text-white border-[#10233F]'
                  : 'bg-white text-[#172B4D] border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`text-xl font-bold ${
                      isFeatured ? 'text-white' : 'text-[#10233F]'
                    }`}
                  >
                    {tier.name}
                  </h3>
                  {isFeatured && (
                    <span className="text-xs font-semibold text-[#14B8A6]">
                      Most Chosen
                    </span>
                  )}
                </div>

                <p
                  className={`mt-1.5 text-xs ${
                    isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                  }`}
                >
                  {tier.audience}
                </p>

                <div className="mt-6 pb-6 border-b border-current/10">
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`font-mono text-3xl sm:text-4xl font-bold tabular-nums tracking-tight ${
                        isFeatured ? 'text-white' : 'text-[#10233F]'
                      }`}
                    >
                      {tier.priceInr}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                      }`}
                    >
                      {tier.cadence}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs font-medium ${
                      isFeatured ? 'text-[#14B8A6]' : 'text-[#2563EB]'
                    }`}
                  >
                    {tier.reportLimit} · GST extra, where applicable
                  </p>
                </div>

                <p
                  className={`mt-5 text-sm leading-relaxed ${
                    isFeatured ? 'text-slate-200' : 'text-[#475569]'
                  }`}
                >
                  {tier.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isFeatured ? 'text-[#14B8A6]' : 'text-[#2563EB]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={isFeatured ? 'text-slate-100' : 'text-[#172B4D]'}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-current/10 space-y-4">
                <p
                  className={`text-xs leading-relaxed ${
                    isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                  }`}
                >
                  {tier.scopeNote}
                </p>

                <Link
                  href={ctaHref}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                    isFeatured
                      ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                      : 'bg-[#10233F] text-white hover:bg-[#163056]'
                  }`}
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {showFootnotes && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start gap-3">
            <Info
              className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-[#10233F]">
                Scope, Custom Projects &amp; Billing Notes
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-[#475569]">
                {PRICING_NOTES.map((note) => (
                  <li key={note} className="leading-relaxed">
                    · {note}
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
