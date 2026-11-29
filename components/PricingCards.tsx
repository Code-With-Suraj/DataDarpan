'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Info } from 'lucide-react';
import { PRICING_TIERS, PRICING_NOTES } from '@/lib/data/site-content';

interface PricingCardsProps {
  showFootnotes?: boolean;
  showBillingToggle?: boolean;
}

export function PricingCards({
  showFootnotes = false,
  showBillingToggle = true,
}: PricingCardsProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(
    'monthly'
  );

  const isAnnual = billingCycle === 'annual';

  return (
    <div>
      {/* Monthly | Annual Billing Toggle */}
      {showBillingToggle && (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            role="group"
            aria-label="Select billing cycle"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F7F9FC] p-1 self-start"
          >
            <button
              type="button"
              aria-pressed={!isAnnual}
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                !isAnnual
                  ? 'bg-[#10233F] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#10233F]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={isAnnual}
              onClick={() => setBillingCycle('annual')}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isAnnual
                  ? 'bg-[#10233F] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#10233F]'
              }`}
            >
              Annual
            </button>
          </div>

          <p className="text-sm text-[#475569]">
            <span className="font-semibold text-[#0D9488]">
              Save 15% with annual billing
            </span>
            <span className="mx-2 text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>All prices in INR · GST extra where applicable</span>
          </p>
        </div>
      )}

      {/* Three Responsive Pricing Cards
          Desktop: MIS Starter | MIS Growth | MIS & BI Premium
          Mobile: MIS Growth first for immediate visual guidance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {PRICING_TIERS.map((tier) => {
          const isFeatured = Boolean(tier.featured);

          const selectedPlanLabel = isAnnual
            ? `${tier.name} — ${tier.annualPriceInr}/year (Annual)`
            : `${tier.name} — ${tier.monthlyPriceInr}/month`;

          const ctaHref = `/contact?plan=${encodeURIComponent(
            selectedPlanLabel
          )}&service=${encodeURIComponent(
            tier.serviceQuery
          )}&cadence=${encodeURIComponent(tier.cadenceQuery)}#enquiry-form`;

          const mobileOrderClass =
            tier.id === 'mis-growth'
              ? 'order-1 lg:order-2'
              : tier.id === 'mis-starter'
                ? 'order-2 lg:order-1'
                : 'order-3 lg:order-3';

          return (
            <article
              key={tier.id}
              className={`${mobileOrderClass} rounded-xl flex flex-col justify-between p-6 sm:p-8 transition-colors ${
                isFeatured
                  ? 'border-2 border-[#2563EB] bg-gradient-to-b from-[#10233F] via-[#13294B] to-[#0D1E36] text-white lg:-my-2 lg:py-9 shadow-lg shadow-[#10233F]/10'
                  : 'border border-slate-200 bg-white text-[#172B4D] hover:border-slate-300'
              }`}
            >
              <div>
                {/* Plan Badge & Title */}
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-block rounded px-2.5 py-1 text-[11px] font-semibold tracking-wider ${
                      isFeatured
                        ? 'bg-[#14B8A6] text-[#0A182C]'
                        : tier.id === 'mis-bi-premium'
                          ? 'bg-slate-100 text-[#0D9488]'
                          : 'bg-slate-100 text-[#2563EB]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {tier.id === 'mis-starter'
                      ? 'Monthly Cycle'
                      : 'Weekly Cycle'}
                  </span>
                </div>

                <h3
                  className={`mt-4 text-2xl font-bold tracking-tight ${
                    isFeatured ? 'text-white' : 'text-[#10233F]'
                  }`}
                >
                  {tier.name}
                </h3>

                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isFeatured ? 'text-slate-200' : 'text-[#475569]'
                  }`}
                >
                  {tier.summary}
                </p>

                {/* Price Block */}
                <div
                  className={`mt-6 pb-6 border-b ${
                    isFeatured ? 'border-white/15' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span
                      className={`font-mono text-3xl sm:text-4xl font-bold tabular-nums tracking-tight ${
                        isFeatured ? 'text-white' : 'text-[#10233F]'
                      }`}
                    >
                      {isAnnual ? tier.annualPriceInr : tier.monthlyPriceInr}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                      }`}
                    >
                      {isAnnual ? '/ Year' : tier.cadence}
                    </span>
                  </div>

                  {isAnnual ? (
                    <p
                      className={`mt-2 text-xs font-medium font-mono tabular-nums ${
                        isFeatured ? 'text-[#14B8A6]' : 'text-[#0D9488]'
                      }`}
                    >
                      ≈ {tier.annualMonthlyEquivalentInr}/month · Save{' '}
                      {tier.annualSavingsInr}/year (15% off)
                    </p>
                  ) : (
                    <p
                      className={`mt-2 text-xs ${
                        isFeatured ? 'text-slate-300' : 'text-[#64748B]'
                      }`}
                    >
                      Or{' '}
                      <span className="font-mono font-semibold tabular-nums">
                        {tier.annualPriceInr}/year
                      </span>{' '}
                      billed annually (save 15%)
                    </p>
                  )}

                  <p
                    className={`mt-2 text-xs font-medium ${
                      isFeatured ? 'text-slate-200' : 'text-[#475569]'
                    }`}
                  >
                    One-time onboarding &amp; setup:{' '}
                    <span className="font-mono font-semibold tabular-nums">
                      {tier.setupFeeInr}
                    </span>
                  </p>
                </div>

                {/* Features List */}
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-snug"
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
                className={`mt-8 pt-5 border-t space-y-5 ${
                  isFeatured ? 'border-white/15' : 'border-slate-200'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isFeatured ? 'text-[#14B8A6]' : 'text-[#10233F]'
                    }`}
                  >
                    Ideal for
                  </p>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isFeatured ? 'text-slate-300' : 'text-[#475569]'
                    }`}
                  >
                    {tier.idealFor}
                  </p>
                </div>

                <Link
                  href={ctaHref}
                  className={`inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isFeatured
                      ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                      : 'bg-[#10233F] text-white hover:bg-[#163056]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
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
                Commercial &amp; Billing Notes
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
