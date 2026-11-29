import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy | DataDarpan — Outsourced MIS & Business Intelligence',
  description:
    'Read how DataDarpan (A Suraj Automation Brand) collects, safeguards, and handles business enquiry details and client reporting data.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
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
            <span className="text-[#14B8A6] font-medium">Privacy Policy</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            DataDarpan (A Suraj Automation Brand) · Last Updated: 2026
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#475569] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              1. Scope of This Policy
            </h2>
            <p>
              This Privacy Policy explains how DataDarpan, operating as a Suraj
              Automation brand, handles business contact details submitted
              through this website and confidential operational information
              shared during MIS and Business Intelligence consulting
              engagements.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              2. Information Collected via Website Enquiries
            </h2>
            <p>
              When you complete our consultation or enquiry form, we collect the
              business information you voluntarily provide: your full name,
              company name, business email address, phone number, industry,
              requested services, reporting requirements, and project message.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              3. How We Use Submitted Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To respond to your consultation request or WhatsApp enquiry.</li>
              <li>To understand your reporting workflow and prepare an accurate service scope.</li>
              <li>To prevent automated spam or abusive submissions to our enquiry endpoints.</li>
            </ul>
            <p>
              We do not sell, rent, or trade your contact details or company
              information to third-party marketing brokers.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              4. Client Business Data Confidentiality
            </h2>
            <p>
              All sample dashboards displayed on this website use synthetic
              Illustrative Demo Data only. Actual client financial, sales,
              inventory, and operational datasets shared during active
              engagements are governed by dedicated client confidentiality
              obligations, access restrictions, and mutual Non-Disclosure
              Agreements (NDAs) where executed.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              5. Data Security &amp; Retention
            </h2>
            <p>
              We apply reasonable administrative and technical safeguards to
              protect enquiry submissions and client reporting files from
              unauthorized access, disclosure, or alteration. Enquiry data is
              retained only as long as reasonably required to address your
              business inquiry or fulfill legal and contractual obligations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#10233F]">
              6. Your Requests &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or deletion of business
              contact information you have submitted to us by reaching out
              through our{' '}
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
