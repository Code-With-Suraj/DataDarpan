import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import {
  LegalDocumentShell,
  type LegalTocSection,
} from '@/components/LegalDocumentShell';
import { buildPageMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';
import { getSiteConfig, formatWhatsAppDisplay } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions | DataDarpan – Outsourced MIS Services',
  description:
    "Review DataDarpan's Terms & Conditions covering MIS reporting, business analytics, automation services, payments, subscriptions and client responsibilities.",
  path: '/terms-and-conditions',
});

const LAST_UPDATED = '3 December 2026';

const TERMS_SECTIONS: LegalTocSection[] = [
  {
    id: 'introduction-and-acceptance',
    number: '1',
    title: 'Introduction and Acceptance',
  },
  { id: 'definitions', number: '2', title: 'Definitions' },
  { id: 'about-datadarpan', number: '3', title: 'About DataDarpan' },
  { id: 'scope-of-services', number: '4', title: 'Scope of Services' },
  {
    id: 'subscription-plans-and-pricing',
    number: '5',
    title: 'Subscription Plans and Pricing',
  },
  {
    id: 'service-scope-and-deliverables',
    number: '6',
    title: 'Service Scope and Deliverables',
  },
  {
    id: 'client-responsibilities',
    number: '7',
    title: 'Client Responsibilities',
  },
  {
    id: 'data-submission-and-accuracy',
    number: '8',
    title: 'Data Submission and Accuracy',
  },
  { id: 'payment-terms', number: '9', title: 'Payment Terms' },
  {
    id: 'subscription-renewal',
    number: '10',
    title: 'Subscription Renewal',
  },
  {
    id: 'additional-work-and-change-requests',
    number: '11',
    title: 'Additional Work and Change Requests',
  },
  { id: 'delivery-timelines', number: '12', title: 'Delivery Timelines' },
  {
    id: 'revisions-and-modifications',
    number: '13',
    title: 'Revisions and Modifications',
  },
  { id: 'cancellation-policy', number: '14', title: 'Cancellation Policy' },
  { id: 'refund-policy', number: '15', title: 'Refund Policy' },
  { id: 'confidentiality', number: '16', title: 'Confidentiality' },
  { id: 'client-data-ownership', number: '17', title: 'Client Data Ownership' },
  {
    id: 'intellectual-property-rights',
    number: '18',
    title: 'Intellectual Property Rights',
  },
  {
    id: 'third-party-software-and-integrations',
    number: '19',
    title: 'Third-Party Software and Integrations',
  },
  {
    id: 'service-availability-and-technical-limitations',
    number: '20',
    title: 'Service Availability and Technical Limitations',
  },
  {
    id: 'reporting-accuracy-disclaimer',
    number: '21',
    title: 'Reporting Accuracy Disclaimer',
  },
  {
    id: 'no-guarantee-of-business-results',
    number: '22',
    title: 'No Guarantee of Business Results',
  },
  {
    id: 'limitation-of-liability',
    number: '23',
    title: 'Limitation of Liability',
  },
  { id: 'indemnification', number: '24', title: 'Indemnification' },
  {
    id: 'suspension-and-termination',
    number: '25',
    title: 'Suspension and Termination',
  },
  { id: 'force-majeure', number: '26', title: 'Force Majeure' },
  {
    id: 'governing-law-and-jurisdiction',
    number: '27',
    title: 'Governing Law and Jurisdiction',
  },
  { id: 'dispute-resolution', number: '28', title: 'Dispute Resolution' },
  { id: 'amendments-to-terms', number: '29', title: 'Amendments to Terms' },
  { id: 'contact-information', number: '30', title: 'Contact Information' },
];

export default function TermsAndConditionsPage() {
  const config = getSiteConfig();
  const whatsappDisplay = formatWhatsAppDisplay(config.whatsappNumber);

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />

      {/* Page Header */}
      <section className="legal-hero-print relative bg-[#10233F] text-white overflow-hidden">
        <div
          className="hero-grid-pattern absolute inset-0 pointer-events-none print:hidden"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-300 mb-5 print:hidden"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-slate-500"
              aria-hidden="true"
            />
            <span className="text-[#14B8A6] font-medium">
              Terms &amp; Conditions
            </span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              DataDarpan – Outsourced MIS &amp; Business Intelligence · A Suraj
              Automation Brand
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Clear service expectations, transparent business practices and
              mutually agreed responsibilities.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Last Updated: {LAST_UPDATED} · Governed by the Laws of India
            </p>
          </div>
        </div>
      </section>

      {/* Structured Document Layout */}
      <LegalDocumentShell
        sections={TERMS_SECTIONS}
        lastUpdated={LAST_UPDATED}
        siblingLink={{
          label: 'Privacy Policy',
          href: '/privacy-policy',
        }}
      >
        {/* 1. Introduction and Acceptance */}
        <section
          id="introduction-and-acceptance"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            1. Introduction and Acceptance
          </h2>
          <p>
            These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your
            access to and use of the website{' '}
            <span className="break-all">https://datadarpan.surajdx.com/</span>{' '}
            and your engagement of <strong>DataDarpan</strong> (operating as a
            Suraj Automation brand) for outsourced MIS reporting, business data
            analytics, spreadsheet and workflow automation, and Business
            Intelligence services.
          </p>
          <p>
            By browsing this website, submitting an enquiry, approving a written
            quotation or proposal, making a payment, or using our services, you
            confirm that you are legally competent to contract under the{' '}
            <strong>Indian Contract Act, 1872</strong> (and, where acting on
            behalf of a business entity, that you are duly authorized to bind
            that entity) and agree to be bound by these Terms along with our{' '}
            <Link
              href="/privacy-policy"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <p>
            If a specific written Service Agreement, Statement of Work (SOW),
            Proposal, or Quotation executed between DataDarpan and a Client
            contains terms that expressly conflict with these general website
            Terms, the terms of that signed written agreement shall prevail to
            the extent of the conflict.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 2. Definitions */}
        <section id="definitions" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            2. Definitions
          </h2>
          <p>For the purposes of these Terms:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                &ldquo;DataDarpan&rdquo;, &ldquo;Service Provider&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo;:
              </strong>{' '}
              DataDarpan by Suraj Automation (Outsourced MIS &amp; Business
              Intelligence), operating from Sorkha, Ramtika, Sector 115, Noida,
              Uttar Pradesh, India.
            </li>
            <li>
              <strong className="text-[#10233F]">&ldquo;Client&rdquo;:</strong>{' '}
              Any business entity, proprietor, partnership, LLP, company, or
              authorized representative that engages DataDarpan for subscription
              or one-time services.
            </li>
            <li>
              <strong className="text-[#10233F]">
                &ldquo;Services&rdquo;:
              </strong>{' '}
              Outsourced MIS reporting, analytics, Excel/VBA automation, Google
              Sheets &amp; Apps Script automation, Power BI dashboard
              development, and Business Intelligence consulting agreed in
              writing.
            </li>
            <li>
              <strong className="text-[#10233F]">
                &ldquo;Agreement&rdquo; or &ldquo;Scope Document&rdquo;:
              </strong>{' '}
              The written quotation, invoice, onboarding confirmation, Service
              Agreement, or Statement of Work (SOW) defining the Client&apos;s
              exact deliverables, data sources, timelines, and fees.
            </li>
            <li>
              <strong className="text-[#10233F]">
                &ldquo;Client Data&rdquo;:
              </strong>{' '}
              Raw business datasets, spreadsheets, accounting or ERP exports,
              operational logs, and source records provided by or on behalf of
              the Client.
            </li>
            <li>
              <strong className="text-[#10233F]">
                &ldquo;Deliverables&rdquo;:
              </strong>{' '}
              The agreed MIS reports, cleaned datasets, Excel/Google Sheets
              models, automation scripts, dashboards, or analytical summaries
              prepared by DataDarpan for the Client.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 3. About DataDarpan */}
        <section id="about-datadarpan" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            3. About DataDarpan
          </h2>
          <p>
            DataDarpan (A Suraj Automation Brand) is an India-focused outsourced
            MIS and Business Intelligence service provider serving small and
            medium-sized businesses (SMBs) remotely across India. We help
            organizations transform scattered spreadsheets, accounting extracts,
            and operational registers into structured management reports,
            automated workflows, and decision-support dashboards without
            immediately hiring a full-time internal MIS team.
          </p>
          <p>
            Operating as <strong>DataDarpan by Suraj Automation</strong> from
            Sorkha, Ramtika, Sector 115, Noida, Uttar Pradesh, India, we serve
            small and medium-sized businesses remotely across India.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 4. Scope of Services */}
        <section id="scope-of-services" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            4. Scope of Services
          </h2>
          <p>
            DataDarpan offers B2B reporting, analytics, and automation services
            across the following practice areas, delivered strictly as specified
            in the Client&apos;s selected plan or written Scope Document:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                Outsourced MIS Reporting:
              </strong>{' '}
              Scheduled monthly or weekly business performance packs covering
              sales, expenses, inventory, purchases, receivables/outstanding
              tracking, and operational summaries.
            </li>
            <li>
              <strong className="text-[#10233F]">Data Analytics:</strong> Sales
              trend analysis, inventory movement analytics, customer and margin
              analysis, KPI monitoring, variance analysis, and concise
              management insights.
            </li>
            <li>
              <strong className="text-[#10233F]">Excel Automation:</strong>{' '}
              Structured Excel reporting templates, advanced formula models,
              Power Query data consolidation, and standardized validation
              sheets.
            </li>
            <li>
              <strong className="text-[#10233F]">VBA Automation:</strong>{' '}
              Custom Microsoft Excel VBA macros built to automate repetitive
              formatting, multi-file consolidation, and report generation tasks.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Google Apps Script Automation:
              </strong>{' '}
              Google Sheets workflow automation, scheduled consolidation
              scripts, validation utilities, and automated email report
              dispatching.
            </li>
            <li>
              <strong className="text-[#10233F]">Power BI Dashboards:</strong>{' '}
              Interactive Power BI data modeling, KPI scorecards, sales and
              inventory dashboards, and scheduled refresh guidance, where
              explicitly included in the agreed scope or commissioned as a
              one-time project.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Business Intelligence Consulting:
              </strong>{' '}
              KPI definition, data-structuring advisory, reporting architecture
              planning, and management review workflow alignment.
            </li>
          </ul>
          <p>
            All sample dashboards and figures displayed on the DataDarpan
            website are synthetic Illustrative Demo Data provided strictly to
            demonstrate visual layout and analytical capabilities.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 5. Subscription Plans and Pricing */}
        <section
          id="subscription-plans-and-pricing"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            5. Subscription Plans and Pricing
          </h2>
          <p>
            Current published subscription packages (in Indian Rupees, INR) are
            available on our{' '}
            <Link
              href="/pricing"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Pricing page
            </Link>
            :
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">MIS Starter:</strong>{' '}
              <span className="font-mono tabular-nums">₹4,999/month</span> ·
              One-time onboarding &amp; setup fee:{' '}
              <span className="font-mono tabular-nums">₹1,999</span> · Up to 3
              standardized reporting deliverables, monthly MIS reporting, 1
              agreed data source, and 1 revision per reporting cycle.
            </li>
            <li>
              <strong className="text-[#10233F]">MIS Growth:</strong>{' '}
              <span className="font-mono tabular-nums">₹9,999/month</span> ·
              One-time onboarding &amp; setup fee:{' '}
              <span className="font-mono tabular-nums">₹4,999</span> · Up to 5
              standardized reporting deliverables, weekly MIS reporting, up to 2
              agreed data sources, management KPI dashboard, basic Excel or
              Google Sheets automation, and 2 revisions per reporting cycle.
            </li>
            <li>
              <strong className="text-[#10233F]">MIS &amp; BI Premium:</strong>{' '}
              <span className="font-mono tabular-nums">₹19,999/month</span> ·
              One-time onboarding &amp; setup fee:{' '}
              <span className="font-mono tabular-nums">₹9,999 onwards</span> ·
              Up to 8 agreed reporting deliverables, daily or weekly reporting
              cycles within agreed scope, up to 3 agreed data sources, Power BI
              dashboard development &amp; maintenance subject to scope, priority
              support during defined business hours, and agreed management
              review meetings.
            </li>
            <li>
              <strong className="text-[#10233F]">Enterprise MIS:</strong>{' '}
              <span className="font-mono tabular-nums">Custom Quotation</span> ·
              Dedicated MIS resource allocation, multi-location MIS reporting,
              advanced BI architecture, ERP &amp; custom data source
              integrations, custom SLA, and optional on-site MIS support as
              mutually documented in a written Statement of Work (SOW).
            </li>
          </ul>
          <p>
            <strong>Additional &amp; Specialized Services:</strong> Published
            starting rates for standalone or add-on projects (Tally/ERP
            Integration Setup from{' '}
            <span className="font-mono tabular-nums">₹5,000</span>, Advanced
            Power BI Dashboard from{' '}
            <span className="font-mono tabular-nums">₹10,000</span>, Excel/VBA
            Automation from{' '}
            <span className="font-mono tabular-nums">₹3,000</span>, Google Apps
            Script Automation from{' '}
            <span className="font-mono tabular-nums">₹5,000</span>, On-site MIS
            Assessment from{' '}
            <span className="font-mono tabular-nums">₹5,000/day</span>, and
            Historical Data Restructuring via Custom Quote) are starting
            estimates, not fixed quotations. Final pricing is confirmed in
            writing after assessing data complexity, number of data sources,
            automation logic, and project scope.
          </p>
          <p>
            <strong>On-Site Visits &amp; Integrations:</strong> On-site visits,
            travel, and accommodation expenses (where requested outside remote
            operations) are billed separately as approved in advance. Complex
            Tally, ERP, or multi-system integration setups are scoped and priced
            separately from standard monthly subscriptions.
          </p>
          <p>
            All prices are stated in Indian Rupees (INR). Goods and Services Tax
            (GST) or other statutory taxes are not charged where not currently
            applicable, and will be charged additionally only if and when
            applicable under Indian tax regulations.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 6. Service Scope and Deliverables */}
        <section
          id="service-scope-and-deliverables"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            6. Service Scope and Deliverables
          </h2>
          <p>
            Every engagement operates strictly on a defined, mutually agreed
            scope documented prior to work commencement. Subscription packages
            cover predefined reporting deliverables, agreed data sources,
            scheduled reporting cycles, standard data validation, defined
            dashboard maintenance (where included), and defined revisions per
            cycle.
          </p>
          <p>
            Unless explicitly added via a separate written quotation, Enterprise
            MIS agreement, or SOW, standard subscription packages do{' '}
            <strong>not</strong> include unlimited reports, unlimited ad-hoc
            analysis, unlimited data sources, unlimited on-site visits, full
            historical data restructuring, new custom dashboard builds beyond
            agreed deliverables, unscheduled ad-hoc daily reporting outside
            agreed cycles, custom software development, unlimited revisions, or
            full-time dedicated analyst availability.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 7. Client Responsibilities */}
        <section
          id="client-responsibilities"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            7. Client Responsibilities
          </h2>
          <p>
            Timely and effective service delivery requires active cooperation
            from the Client. The Client agrees to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Provide accurate, complete, and lawfully authorized business data
              in the agreed file format and submission schedule.
            </li>
            <li>
              Grant timely, appropriate access to required spreadsheets, shared
              folders, or third-party workspaces necessary to perform the agreed
              services.
            </li>
            <li>
              Designate an authorized point of contact to clarify business
              definitions (such as KPI formulas, branch mappings, or SKU
              groupings) and approve deliverables or change requests.
            </li>
            <li>
              Ensure that sharing business datasets with DataDarpan does not
              violate any third-party contract, confidentiality obligation, or
              applicable Indian law (including personal data consent obligations
              where employee, vendor, or customer data is included).
            </li>
            <li>
              Maintain independent backups of all original accounting, ERP, and
              operational source files.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 8. Data Submission and Accuracy */}
        <section
          id="data-submission-and-accuracy"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            8. Data Submission and Accuracy
          </h2>
          <p>
            The Client is solely responsible for the authenticity, completeness,
            and correctness of underlying source entries recorded in their
            accounting software, ERP, POS, or operational sheets. While
            DataDarpan performs standard data validation and structural
            reconciliation checks within agreed scope, DataDarpan is not
            responsible for errors, omissions, delayed entries, or
            inconsistencies originating from incomplete, corrupted, altered, or
            untimely Client Data.
          </p>
          <p>
            If source file structures, column formats, or export schemas are
            changed by the Client without prior notice, reporting delays or
            additional reconfiguration charges may apply.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 9. Payment Terms */}
        <section id="payment-terms" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            9. Payment Terms
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                Quotation and invoice governance:
              </strong>{' '}
              Exact billing schedules, advance payment requirements, project
              milestones, payment modes (such as UPI, NEFT/RTGS/IMPS, or bank
              transfer), and due dates are governed by the written quotation or
              invoice issued for the engagement.
            </li>
            <li>
              <strong className="text-[#10233F]">Advance billing:</strong>{' '}
              Recurring monthly or annual subscription fees and applicable
              one-time onboarding &amp; setup fees are generally payable in
              advance prior to commencement of the onboarding or billing cycle,
              unless otherwise agreed in writing.
            </li>
            <li>
              <strong className="text-[#10233F]">
                One-time and milestone projects:
              </strong>{' '}
              One-time automation, MIS setup, or dashboard projects follow the
              advance and milestone payment schedule stated in the approved
              written proposal. Final source files or deployment handovers may
              be conditioned on settlement of agreed milestone dues.
            </li>
            <li>
              <strong className="text-[#10233F]">Taxes:</strong> Applicable GST
              or statutory taxes are payable extra where applicable. Where TDS
              (Tax Deducted at Source) applies under Indian tax law, the Client
              shall deposit deducted tax and provide timely statutory TDS
              certificates.
            </li>
            <li>
              <strong className="text-[#10233F]">Late payments:</strong> If
              undisputed invoices remain overdue beyond the due date specified
              on the invoice, DataDarpan reserves the right to pause scheduled
              reporting or project work upon reasonable written notice until
              outstanding dues are settled.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 10. Subscription Renewal */}
        <section id="subscription-renewal" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            10. Subscription Renewal
          </h2>
          <p>
            Monthly and annual subscription engagements continue on the agreed
            billing cycle upon timely renewal payment unless either party gives
            written notice of non-renewal or cancellation prior to the start of
            the next billing cycle in accordance with the Scope Document or
            Section 14.
          </p>
          <p>
            DataDarpan does not charge stored payment instruments automatically
            without Client authorization; renewal invoices are issued ahead of
            the upcoming period. DataDarpan reserves the right to revise
            subscription pricing for future renewal periods with reasonable
            prior written notice to the Client before the new billing cycle
            takes effect.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 11. Additional Work and Change Requests */}
        <section
          id="additional-work-and-change-requests"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            11. Additional Work and Change Requests
          </h2>
          <p>
            Work outside the agreed Service Scope—including additional reports
            beyond the plan limit, new or changed data sources, extensive
            historical data cleaning or restructuring, new dashboard
            development, new VBA or Google Apps Script modules, major structural
            redesigns, or urgent ad-hoc analytical requests—constitutes out-of-scope
            work.
          </p>
          <p>
            Before executing any out-of-scope or change request, DataDarpan will
            share an updated estimate of effort, commercial charges, and revised
            delivery timelines for the Client&apos;s written approval (including
            confirmation via email or WhatsApp). No additional fees will be
            billed without prior Client approval.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 12. Delivery Timelines */}
        <section id="delivery-timelines" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            12. Delivery Timelines
          </h2>
          <p>
            Delivery schedules for weekly or monthly MIS cycles and one-time
            projects are agreed during onboarding based on data readiness and
            complexity. All timelines are contingent upon:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Receipt of complete Client Data by the agreed cut-off time and in
              the agreed structure.
            </li>
            <li>
              Timely Client responses to data anomaly queries, master-mapping
              clarifications, or review feedback.
            </li>
            <li>
              Availability of required third-party platforms (such as Google
              Workspace or Microsoft Power BI Service).
            </li>
          </ul>
          <p>
            Delays caused by late data submission, missing source files, or
            mid-cycle scope changes will correspondingly extend delivery
            timelines without constituting a breach by DataDarpan.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 13. Revisions and Modifications */}
        <section
          id="revisions-and-modifications"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            13. Revisions and Modifications
          </h2>
          <p>
            Each reporting package includes a defined revision allowance per
            reporting cycle (1 revision per cycle under MIS Starter, 2 revisions
            per cycle under MIS Growth, defined revisions within agreed scope
            under MIS &amp; BI Premium, and custom SLA terms under Enterprise
            MIS). One-time project revision rounds are specified in the written
            project proposal.
          </p>
          <p>
            Included revisions cover minor layout adjustments, label updates, or
            corrections within the original agreed scope. Requests introducing
            new KPIs, fresh data sources, altered business logic, or major
            structural rework after initial approval are treated as change
            requests under Section 11.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 14. Cancellation Policy */}
        <section id="cancellation-policy" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            14. Cancellation Policy
          </h2>
          <p>
            A Client may cancel a recurring subscription by providing written
            notice (via email or official WhatsApp communication) prior to the
            commencement of the next billing cycle, or in accordance with the
            notice period specified in the Client&apos;s written Agreement.
          </p>
          <p>
            For one-time development or automation projects, the Client may
            request cancellation in writing at any stage; upon cancellation, the
            Client shall remain responsible for fees corresponding to work
            already completed, milestones achieved, and committed onboarding
            effort up to the effective date of cancellation.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 15. Refund Policy */}
        <section id="refund-policy" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            15. Refund Policy
          </h2>
          <p>
            Because DataDarpan provides customized professional services
            requiring dedicated analyst time, onboarding setup, and tailored
            report configuration, refund eligibility is determined fairly based
            on the engagement type, the written Agreement, and mandatory
            protections under applicable Indian law (including the{' '}
            <strong>Consumer Protection Act, 2019</strong>, where applicable):
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                One-time onboarding &amp; setup fees:
              </strong>{' '}
              Setup fees cover initial data-structure review, KPI definitions,
              reporting format setup, and dashboard configuration, and are
              non-refundable once agreed setup work has commenced.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Monthly subscription services:
              </strong>{' '}
              Fees paid for an active monthly billing cycle in which reporting
              work or scheduled services have already commenced or been
              delivered are generally non-refundable, except in cases of proven
              non-delivery attributable solely to DataDarpan or where required
              by applicable law.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Completed and delivered work:
              </strong>{' '}
              No refunds apply to reports, dashboards, data cleanups, or
              automation deliverables that have been completed and delivered
              substantially in accordance with the agreed written scope.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Unused prepaid subscription periods:
              </strong>{' '}
              Where a Client has prepaid for multiple future billing cycles
              (such as an annual subscription) and cancels prior to full term
              completion in accordance with the written Agreement, any refund or
              credit adjustment for completely unused full future periods will
              be evaluated strictly under the written Agreement terms (accounting
              for any annual discount applied to consumed periods and completed
              deliverables).
            </li>
            <li>
              <strong className="text-[#10233F]">
                One-time development projects:
              </strong>{' '}
              If a Client cancels a one-time project before work starts, advance
              payments may be considered for refund subject to written agreement
              terms. Once design, data preparation, or development work has
              begun, advance amounts corresponding to work already performed are
              non-refundable.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Milestone-based project payments:
              </strong>{' '}
              Milestone payments tied to completed and approved project stages
              are non-refundable once the respective milestone deliverable has
              been submitted in line with the agreed scope.
            </li>
          </ul>
          <p>
            Nothing in this Refund Policy limits any non-waivable statutory
            remedy available under applicable Indian law. Any approved refund
            will be documented in writing and processed to the original paying
            source or mutually verified bank account as agreed.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 16. Confidentiality */}
        <section id="confidentiality" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            16. Confidentiality
          </h2>
          <p>
            Both DataDarpan and the Client agree to keep confidential any
            non-public business, operational, financial, technical, or pricing
            information disclosed by the other party during the course of an
            engagement. DataDarpan restricts access to Client Data to authorized
            personnel on a need-to-know basis and will not disclose Client
            information to unrelated third parties or showcase Client data in
            marketing materials without prior written permission.
          </p>
          <p>
            Confidentiality obligations do not apply to information that (a) is
            or becomes publicly available without breach of these Terms, (b) was
            lawfully known to the receiving party prior to disclosure, (c) is
            independently developed without reference to confidential
            information, or (d) must be disclosed pursuant to applicable law or
            a binding order of a court or statutory authority in India.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 17. Client Data Ownership */}
        <section id="client-data-ownership" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            17. Client Data Ownership
          </h2>
          <p>
            All Client Data supplied to DataDarpan—including sales registers,
            inventory logs, financial records, party lists, and source exports—
            remains the exclusive property of the Client at all times.
            DataDarpan holds only a limited, revocable authorization to access,
            process, and organize Client Data solely for performing the agreed
            Services, as further detailed in our{' '}
            <Link
              href="/privacy-policy#client-data-ownership"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 18. Intellectual Property Rights */}
        <section
          id="intellectual-property-rights"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            18. Intellectual Property Rights
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                Client-owned data and brand assets:
              </strong>{' '}
              All Client-provided business data, company logos, and proprietary
              business records remain the sole intellectual property of the
              Client.
            </li>
            <li>
              <strong className="text-[#10233F]">
                DataDarpan pre-existing IP and tools:
              </strong>{' '}
              All pre-existing DataDarpan reporting templates, reusable Excel
              VBA modules, generic Google Apps Script utilities, DAX measure
              patterns, structural frameworks, code libraries, and analytical
              methodologies developed independently or prior to the engagement
              remain the exclusive intellectual property of DataDarpan / Suraj
              Automation.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Custom-developed deliverables:
              </strong>{' '}
              Ownership and licensing rights in custom-built dashboards,
              workbooks, or automation scripts created specifically for a Client
              are governed by the written project Agreement or SOW. Unless
              expressly assigned otherwise in writing, upon full settlement of
              agreed fees, the Client receives a non-exclusive license to use
              the delivered files for its own internal business operations
              within the agreed commercial scope.
            </li>
            <li>
              <strong className="text-[#10233F]">Restrictions:</strong> Clients
              may not resell, sublicense, redistribute, or commercially package
              DataDarpan&apos;s proprietary templates, frameworks, or reusable
              automation scripts to third parties unless expressly permitted in
              writing.
            </li>
            <li>
              <strong className="text-[#10233F]">Website content:</strong> All
              text, layout, visual components, and branding on this website
              belong to DataDarpan / Suraj Automation and may not be copied or
              republished without prior written consent.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 19. Third-Party Software and Integrations */}
        <section
          id="third-party-software-and-integrations"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            19. Third-Party Software and Integrations
          </h2>
          <p>
            Our Services frequently rely on third-party software platforms such
            as Microsoft Excel, Microsoft Power BI, Google Workspace, Google
            Sheets, Google Apps Script, WhatsApp, and exports from accounting or
            ERP systems (such as TallyPrime, Busy, Marg, or Zoho Books).
          </p>
          <p>
            Unless explicitly included in a written quotation, third-party
            software subscriptions and licenses (including Microsoft 365, Power
            BI Pro/Fabric licenses, Google Workspace plans, or ERP connectors)
            are procured and maintained directly by the Client under the
            Client&apos;s own accounts. DataDarpan is not liable for service
            outages, API changes, quota limits, pricing revisions, or feature
            deprecations introduced by third-party software vendors.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 20. Service Availability and Technical Limitations */}
        <section
          id="service-availability-and-technical-limitations"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            20. Service Availability and Technical Limitations
          </h2>
          <p>
            Services and support communications are provided during defined IST
            business hours (generally Monday to Saturday, excluding notified
            public holidays, or as otherwise agreed in the Client&apos;s Scope
            Document). While we strive for consistent, dependable execution,
            website access, automated scripts, and cloud-hosted dashboards may
            occasionally experience interruptions due to scheduled maintenance,
            internet connectivity issues, or third-party platform limitations
            (such as spreadsheet row limits or Apps Script execution quotas).
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 21. Reporting Accuracy Disclaimer */}
        <section
          id="reporting-accuracy-disclaimer"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            21. Reporting Accuracy Disclaimer
          </h2>
          <p>
            DataDarpan exercises reasonable professional skill and performs
            standard validation checks when preparing MIS reports, formulas,
            automations, and dashboards. However, all outputs depend directly on
            the accuracy, completeness, and timeliness of Client-supplied source
            data. Clients must review delivered reports and promptly notify
            DataDarpan of any apparent discrepancy so corrections within scope
            can be addressed.
          </p>
          <p>
            <strong>No Professional or Statutory Certification:</strong>{' '}
            DataDarpan&apos;s MIS reporting, data analytics, and Business
            Intelligence deliverables are strictly{' '}
            <strong className="text-[#10233F]">
              management decision-support services
            </strong>
            . They do <strong>not</strong> constitute a statutory audit,
            chartered accounting certification, GST/tax advisory, regulatory
            filing verification, or legal advice. Clients must consult qualified
            Chartered Accountants, tax professionals, or legal counsel for
            statutory compliance, tax filings, and formal financial audits.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 22. No Guarantee of Business Results */}
        <section
          id="no-guarantee-of-business-results"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            22. No Guarantee of Business Results
          </h2>
          <p>
            Structured reporting and analytics improve visibility into business
            operations, but commercial outcomes depend on market conditions,
            pricing, operations, and management execution outside DataDarpan&apos;s
            control. Accordingly, DataDarpan does not guarantee specific revenue
            growth, profit margins, cost reductions, inventory savings, or
            financial returns resulting from the use of our reports, insights,
            or dashboards. All business decisions taken on the basis of
            Deliverables remain the sole responsibility of the Client.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 23. Limitation of Liability */}
        <section
          id="limitation-of-liability"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            23. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted under applicable Indian law:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              DataDarpan shall not be liable for any indirect, incidental,
              special, exemplary, or consequential losses—including loss of
              profits, loss of revenue, loss of goodwill, business interruption,
              or decisions made by management relying on incomplete or
              inaccurate source data—arising out of or in connection with the
              use of our website or Services.
            </li>
            <li>
              DataDarpan&apos;s aggregate cumulative liability for any direct
              claim arising out of a specific engagement shall not exceed the
              total service fees actually paid by the Client to DataDarpan for
              the specific service giving rise to the claim during the three (3)
              months immediately preceding the event giving rise to liability
              (or the specific one-time project fee paid for a standalone
              project, where applicable).
            </li>
          </ul>
          <p>
            <strong>Statutory Carve-Out:</strong> Nothing in these Terms
            excludes or limits any liability that cannot lawfully be excluded or
            limited under applicable Indian law, including liability arising
            from fraud, wilful misconduct, gross negligence where non-excludable,
            or mandatory statutory rights under applicable consumer protection
            legislation.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 24. Indemnification */}
        <section id="indemnification" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            24. Indemnification
          </h2>
          <p>
            The Client agrees to indemnify and hold harmless DataDarpan, Suraj
            Automation, and its authorized personnel from and against reasonable
            third-party claims, damages, liabilities, or expenses arising out
            of: (a) the Client&apos;s breach of these Terms or applicable law;
            (b) Client Data supplied without lawful authority or required
            consents; or (c) unauthorized commercial redistribution or misuse of
            Deliverables contrary to agreed licensing terms.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 25. Suspension and Termination */}
        <section
          id="suspension-and-termination"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            25. Suspension and Termination
          </h2>
          <p>
            Either party may terminate an ongoing engagement in accordance with
            the notice provisions of the written Agreement or upon material
            breach by the other party that remains uncured after reasonable
            written notice. DataDarpan may also suspend or terminate Services if
            undisputed fees remain unpaid beyond due dates, if required source
            data or cooperation is persistently withheld, or if continued
            processing would violate applicable law.
          </p>
          <p>
            Upon termination, fees for completed periods or milestones remain
            payable, and handover or deletion of Client Data shall proceed in
            accordance with Section 10 of our Privacy Policy and the written
            Agreement. Clauses relating to Confidentiality, Client Data
            Ownership, Intellectual Property, Limitation of Liability,
            Indemnification, and Governing Law shall survive termination.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 26. Force Majeure */}
        <section id="force-majeure" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            26. Force Majeure
          </h2>
          <p>
            Neither party shall be held liable for delay or failure to perform
            non-monetary obligations where such delay or failure results from
            events beyond reasonable control, including natural disasters,
            epidemics, governmental restrictions, civil disturbances, widespread
            telecommunications or power failures, or major outages of essential
            third-party cloud platforms. The affected party shall notify the
            other party reasonably promptly and resume performance once the
            disruption subsides.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 27. Governing Law and Jurisdiction */}
        <section
          id="governing-law-and-jurisdiction"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            27. Governing Law and Jurisdiction
          </h2>
          <p>
            These Terms and any engagement entered into pursuant to them are
            governed by and construed in accordance with the{' '}
            <strong>laws of India</strong>, including the Indian Contract Act,
            1872, the Information Technology Act, 2000, the Digital Personal
            Data Protection Act, 2023 (and rules framed thereunder as notified
            and commenced), and the Consumer Protection Act, 2019 (where
            applicable).
          </p>
          <p>
            Subject to applicable statutory jurisdiction rules and Section 28
            below, the competent courts at{' '}
            <strong className="text-[#10233F]">
              Noida, Uttar Pradesh, India
            </strong>{' '}
            shall have exclusive jurisdiction over disputes arising out of or in
            connection with these Terms.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 28. Dispute Resolution */}
        <section id="dispute-resolution" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            28. Dispute Resolution
          </h2>
          <p>
            In the event of any concern, billing query, or dispute arising out
            of these Terms or our Services, both parties agree to first attempt
            an amicable resolution through good-faith written discussion between
            authorized representatives within thirty (30) days of written
            notice.
          </p>
          <p>
            If the matter cannot be resolved amicably, either party may pursue
            remedies available under applicable Indian law—including mediation,
            arbitration under the Arbitration and Conciliation Act, 1996 (where
            mutually agreed in writing in the Service Agreement), or proceedings
            before competent courts in India.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 29. Amendments to Terms */}
        <section id="amendments-to-terms" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            29. Amendments to Terms
          </h2>
          <p>
            DataDarpan may update or revise these Terms from time to time to
            reflect changes in our service offerings, commercial practices, or
            Indian legal requirements. Updated Terms take effect upon posting on
            this page with an updated &ldquo;Last Updated&rdquo; date. For
            active engagements governed by a signed fixed-term written
            Agreement, material commercial changes apply only upon renewal or
            mutual written consent.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 30. Contact Information */}
        <section id="contact-information" className="scroll-mt-24 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            30. Contact Information
          </h2>
          <p>
            For questions regarding these Terms &amp; Conditions, engagement
            scopes, or commercial policies, please contact DataDarpan:
          </p>

          <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-5 sm:p-6 space-y-3 text-sm">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2.5">
              <dt className="font-semibold text-[#10233F]">Business Name</dt>
              <dd className="sm:col-span-2 text-[#172B4D]">
                DataDarpan by Suraj Automation
              </dd>

              <dt className="font-semibold text-[#10233F]">Primary Contact</dt>
              <dd className="sm:col-span-2 text-[#172B4D]">
                Suraj Singh, Data Analyst
              </dd>

              <dt className="font-semibold text-[#10233F]">Email Address</dt>
              <dd className="sm:col-span-2 text-[#172B4D]">
                <a
                  href={`mailto:${config.businessEmail || 'suraj.gasdeveloper@gmail.com'}`}
                  className="text-[#2563EB] hover:underline break-all"
                >
                  {config.businessEmail || 'suraj.gasdeveloper@gmail.com'}
                </a>
              </dd>

              <dt className="font-semibold text-[#10233F]">
                Phone / WhatsApp
              </dt>
              <dd className="sm:col-span-2 font-mono tabular-nums text-[#172B4D]">
                <a
                  href="tel:+919355337839"
                  className="hover:text-[#2563EB] transition-colors"
                >
                  {whatsappDisplay || '+91 93553 37839'}
                </a>
              </dd>

              <dt className="font-semibold text-[#10233F]">Office Address</dt>
              <dd className="sm:col-span-2 text-[#172B4D]">
                Sorkha, Ramtika, Sector 115, Noida, Uttar Pradesh, India
              </dd>

              <dt className="font-semibold text-[#10233F]">Website Contact</dt>
              <dd className="sm:col-span-2">
                <Link
                  href="/contact"
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  https://datadarpan.surajdx.com/contact
                </Link>
              </dd>
            </dl>
          </div>
        </section>
      </LegalDocumentShell>
    </>
  );
}
