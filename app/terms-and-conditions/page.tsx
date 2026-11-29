import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions | DataDarpan — Outsourced MIS & Business Intelligence',
  description:
    'Review DataDarpan terms of engagement covering monthly MIS subscriptions, defined report scopes, setup charges, GST applicability, and confidentiality.',
  path: '/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      <section className="bg-[#10233F] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-300 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-[#14B8A6] font-medium">
              Terms &amp; Conditions
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            DataDarpan (A Suraj Automation Brand) · Effective 2026
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#475569] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              1. General Applicability
            </h2>
            <p>
              By accessing the DataDarpan website or engaging DataDarpan (A
              Suraj Automation Brand) for outsourced MIS reporting, data
              analytics, workflow automation, or Power BI solutions, you agree
              to these general terms along with any written Service Scope or
              Statement of Work (SOW) signed between both parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              2. Defined Service Scope &amp; Subscription Plans
            </h2>
            <p>
              Monthly subscription plans (MIS Starter, MIS Professional, and
              Business Intelligence) cover a clearly agreed number of
              standardized reports, defined data-processing schedules, and
              scheduled review sessions. Services outside the agreed report cap,
              ad-hoc structural redesigns, or new data-source integrations are
              quoted separately prior to execution.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              3. Pricing, Initial Setup &amp; Taxes
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Published monthly subscription fees are indicative base retainers
                in Indian Rupees (INR). Final commercial terms are confirmed in
                writing after reviewing data complexity.
              </li>
              <li>
                Initial onboarding, historical data cleanup, or custom dashboard
                setup charges may apply and will be communicated upfront.
              </li>
              <li>
                One-time project engagements (such as Excel VBA, Google Apps
                Script, or standalone Power BI builds) are priced per written
                proposal.
              </li>
              <li>GST is extra, where applicable under Indian tax regulations.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              4. Client Data Responsibilities
            </h2>
            <p>
              Timely and accurate MIS delivery depends on timely availability of
              source files (such as Tally exports, Excel registers, or ERP
              extracts) from the client team. DataDarpan verifies reporting
              logic and reconciliations on supplied records but does not act as
              a statutory auditor or tax advisor.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              5. Illustrative Website Visuals
            </h2>
            <p>
              All sample dashboards, charts, and figures shown on this website
              are synthetic Illustrative Demo Data provided strictly for
              demonstration purposes. They do not represent actual client
              results or guaranteed financial outcomes.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              6. Intellectual Property &amp; Confidentiality
            </h2>
            <p>
              All client business data remains the sole property of the client.
              Upon full settlement of agreed fees, custom reports and dashboard
              files built specifically for the client are delivered for the
              client&apos;s internal business use, while DataDarpan retains
              rights to its reusable frameworks, templates, and general
              methodologies.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              7. Questions
            </h2>
            <p>
              For clarifications regarding engagement scope or commercial terms,
              please reach out via our{' '}
              <Link
                href="/contact"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Contact Us
              </Link>{' '}
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
