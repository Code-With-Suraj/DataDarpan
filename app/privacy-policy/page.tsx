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
  title: 'Privacy Policy | DataDarpan – Outsourced MIS & Business Intelligence',
  description:
    "Read DataDarpan's Privacy Policy to understand how we collect, process, protect and manage personal and business information.",
  path: '/privacy-policy',
});

const LAST_UPDATED = '29 November 2026';

const PRIVACY_SECTIONS: LegalTocSection[] = [
  { id: 'introduction', number: '1', title: 'Introduction' },
  { id: 'information-we-collect', number: '2', title: 'Information We Collect' },
  {
    id: 'types-of-business-data-processed',
    number: '3',
    title: 'Types of Business Data Processed',
  },
  { id: 'how-we-use-information', number: '4', title: 'How We Use Information' },
  { id: 'client-data-ownership', number: '5', title: 'Client Data Ownership' },
  {
    id: 'data-processing-third-party-services',
    number: '6',
    title: 'Data Processing and Third-Party Services',
  },
  { id: 'data-confidentiality', number: '7', title: 'Data Confidentiality' },
  { id: 'data-security-measures', number: '8', title: 'Data Security Measures' },
  {
    id: 'cookies-and-website-analytics',
    number: '9',
    title: 'Cookies and Website Analytics',
  },
  {
    id: 'data-retention-and-deletion',
    number: '10',
    title: 'Data Retention and Deletion',
  },
  {
    id: 'data-sharing-and-disclosure',
    number: '11',
    title: 'Data Sharing and Disclosure',
  },
  {
    id: 'third-party-website-links',
    number: '12',
    title: 'Third-Party Website Links',
  },
  {
    id: 'individual-privacy-rights',
    number: '13',
    title: 'Individual Privacy Rights',
  },
  {
    id: 'consent-and-withdrawal',
    number: '14',
    title: 'Consent and Withdrawal',
  },
  {
    id: 'data-breach-and-security-incidents',
    number: '15',
    title: 'Data Breach and Security Incidents',
  },
  { id: 'childrens-privacy', number: '16', title: "Children's Privacy" },
  {
    id: 'international-data-transfers',
    number: '17',
    title: 'International Data Transfers',
  },
  {
    id: 'changes-to-this-privacy-policy',
    number: '18',
    title: 'Changes to This Privacy Policy',
  },
  {
    id: 'contact-and-grievance-redressal',
    number: '19',
    title: 'Contact Information and Grievance Redressal',
  },
];

export default function PrivacyPolicyPage() {
  const config = getSiteConfig();
  const whatsappDisplay = formatWhatsAppDisplay(config.whatsappNumber);

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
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
            <span className="text-[#14B8A6] font-medium">Privacy Policy</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
              DataDarpan – Outsourced MIS &amp; Business Intelligence · A Suraj
              Automation Brand
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Your business information and personal data deserve transparency,
              confidentiality and responsible handling.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Last Updated: {LAST_UPDATED} · Applicable Jurisdiction: India
            </p>
          </div>
        </div>
      </section>

      {/* Structured Document Layout */}
      <LegalDocumentShell
        sections={PRIVACY_SECTIONS}
        lastUpdated={LAST_UPDATED}
        siblingLink={{
          label: 'Terms & Conditions',
          href: '/terms-and-conditions',
        }}
      >
        {/* 1. Introduction */}
        <section id="introduction" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            1. Introduction
          </h2>
          <p>
            This Privacy Policy describes how{' '}
            <strong>DataDarpan by Suraj Automation</strong>{' '}
            (&ldquo;DataDarpan&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
            &ldquo;our&rdquo;), collects, receives, processes, stores, and
            handles personal information and business data through our website (
            <span className="break-all">https://datadarpan.surajdx.com/</span>)
            and during the delivery of our outsourced Management Information
            System (MIS) reporting, data analytics, spreadsheet automation, and
            Business Intelligence services.
          </p>
          <p>
            This policy is drafted with reference to applicable Indian legal
            frameworks, including the{' '}
            <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>
            , the{' '}
            <strong>
              Digital Personal Data Protection Rules, 2025 (DPDP Rules)
            </strong>
            , and the{' '}
            <strong>Information Technology Act, 2000 (IT Act)</strong> and rules
            framed thereunder, to the extent applicable. Because provisions of
            the DPDP Act, 2023 and DPDP Rules, 2025 follow phased statutory
            commencement schedules notified by the Central Government of India,
            references in this policy reflect both currently enforceable
            obligations under Indian law and forward-looking governance practices
            aligned with provisions coming into effect in phases. Publication of
            this policy does not represent a claim of third-party certification
            or independent regulatory audit.
          </p>
          <p>
            By accessing this website, submitting an enquiry, or engaging
            DataDarpan for services, you acknowledge that you have read and
            understood this Privacy Policy. Where a client executes a separate
            written Service Agreement, Statement of Work (SOW), or
            Non-Disclosure Agreement (NDA) with DataDarpan, the specific
            confidentiality and data-processing clauses of that written
            agreement shall supplement—and where explicitly stated, govern—the
            processing of client project datasets.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 2. Information We Collect */}
        <section id="information-we-collect" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            2. Information We Collect
          </h2>
          <p>
            Depending on whether you visit our website, submit a consultation
            enquiry, or engage us as a B2B client, we may collect the following
            categories of information:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                Name and contact information:
              </strong>{' '}
              Full name, job title or role, and preferred communication channel.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Email address and phone number:
              </strong>{' '}
              Business email address, telephone number, and WhatsApp contact
              number shared voluntarily during consultation or service
              coordination.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Company and business details:
              </strong>{' '}
              Company or trade name, industry vertical (such as manufacturing,
              wholesale and distribution, construction and interior, retail and
              e-commerce, logistics, or services), business location, and
              organizational reporting structure.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Website enquiry information:
              </strong>{' '}
              Service areas requested (MIS Reporting, Data Analytics, Business
              Automation, Power BI Solutions), selected package or project
              interest, reporting frequency preferences, and project notes
              submitted through our enquiry form or WhatsApp.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Billing and transaction information:
              </strong>{' '}
              Invoicing details, billing contact names, GSTIN (where provided by
              business clients), payment reference records, and quotation or
              subscription history.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Business datasets provided by clients:
              </strong>{' '}
              Spreadsheets, accounting exports (such as Tally, Busy, Marg, Zoho
              Books, or ERP extracts), CSV files, Google Sheets workbooks, and
              supporting operational records shared explicitly for executing
              agreed MIS, analytics, automation, or dashboard deliverables.
            </li>
          </ul>
          <p>
            Our website enquiry form also processes basic anti-spam technical
            signals (such as request IP rate-limiting metadata and submission
            timing validation) strictly to protect the enquiry endpoint from
            automated abuse.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 3. Types of Business Data Processed */}
        <section
          id="types-of-business-data-processed"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            3. Types of Business Data Processed
          </h2>
          <p>
            During active client engagements, DataDarpan acts primarily as a
            service provider / data processor handling operational records
            supplied by the client (the business customer / data fiduciary).
            Depending on the agreed reporting scope, client datasets may
            include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                Sales and purchase records:
              </strong>{' '}
              Invoice summaries, branch-wise or territory-wise billing logs,
              order registers, dispatch summaries, supplier purchase ledgers,
              and return or credit-note records.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Inventory and stock information:
              </strong>{' '}
              SKU catalogs, stock movement logs, warehouse balances, stock
              ageing schedules, reorder thresholds, and raw material consumption
              data.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Financial and operational records:
              </strong>{' '}
              Receivables and payables ageing summaries, expense trackers,
              budget vs. actual comparisons, production yields, site costing
              records, and fleet or route utilization logs.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Employee, vendor, and customer information:
              </strong>{' '}
              Salesperson or department performance identifiers, dealer/party
              names, vendor codes, and business contact records incidental to
              reporting registers. Clients are encouraged to share only data
              strictly necessary for the agreed reports and to mask or exclude
              unnecessary sensitive personal identifiers wherever feasible.
            </li>
            <li>
              <strong className="text-[#10233F]">
                MIS reports and business performance data:
              </strong>{' '}
              Consolidated master sheets, KPI calculations, variance tables,
              trend comparisons, executive summaries, and interactive dashboard
              datasets generated for management review.
            </li>
          </ul>
          <p>
            All sample dashboards and figures showcased publicly on the
            DataDarpan website use synthetic Illustrative Demo Data only and do
            not contain real client data.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 4. How We Use Information */}
        <section id="how-we-use-information" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            4. How We Use Information
          </h2>
          <p>
            We use collected personal and business information strictly for
            legitimate, agreed, and service-related purposes:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Responding to consultation requests, WhatsApp messages, and
              pricing or custom quote enquiries.
            </li>
            <li>
              Evaluating data structures, preparing scope proposals, and
              onboarding new clients onto monthly subscriptions or one-time
              projects.
            </li>
            <li>
              Delivering agreed MIS reports, data cleaning and consolidation,
              Excel/VBA or Google Apps Script automations, analytics summaries,
              and Power BI dashboards.
            </li>
            <li>
              Performing standard data validation, reconciliation checks, and
              scheduled revisions within the agreed service scope.
            </li>
            <li>
              Issuing invoices, tracking payments, maintaining accounting and
              tax compliance records under Indian law, and managing ongoing
              client communications.
            </li>
            <li>
              Protecting website infrastructure against spam, abuse, or
              unauthorized access attempts.
            </li>
          </ul>
          <p>
            <strong>Strict Non-Commercialization Commitment:</strong> DataDarpan
            does <strong>not</strong> sell, rent, or trade client business data
            or personal contact information, and does <strong>not</strong> use
            client operational datasets for unrelated advertising, third-party
            profiling, or competing commercial purposes.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 5. Client Data Ownership */}
        <section id="client-data-ownership" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            5. Client Data Ownership
          </h2>
          <p>
            All raw operational records, accounting extracts, spreadsheets,
            customer and vendor lists, and business datasets supplied by a
            client remain the{' '}
            <strong className="text-[#10233F]">
              sole and exclusive property of the respective client
            </strong>
            .
          </p>
          <p>
            DataDarpan acquires no ownership rights over client-supplied
            business data by virtue of processing, organizing, or visualizing
            it. We access and process client datasets solely as authorized by
            the client for delivering the agreed reporting, analytics, or
            automation services. Consistent with our{' '}
            <Link
              href="/terms-and-conditions#client-data-ownership"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            , client information will never be publicly displayed, shared with
            other clients, or included in case studies or marketing portfolios
            without the client&apos;s prior express written permission.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 6. Data Processing and Third-Party Services */}
        <section
          id="data-processing-third-party-services"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            6. Data Processing and Third-Party Services
          </h2>
          <p>
            Delivering modern outsourced MIS, automation, and Business
            Intelligence workflows involves processing files and communications
            through established third-party software platforms and
            infrastructure providers. Depending on the client&apos;s agreed
            workflow and tool stack, relevant data may be processed using:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">Google Workspace:</strong>{' '}
              Business email communication, document coordination, and scheduled
              report delivery.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Google Drive and Google Sheets:
              </strong>{' '}
              Structured file sharing, cloud spreadsheet storage, collaborative
              data consolidation, and live MIS trackers.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Microsoft Excel and Power BI:
              </strong>{' '}
              Workbook modeling, Excel VBA automation, Power Query
              consolidation, and Power BI (.pbix / Power BI Service) dashboard
              development and publishing under the client&apos;s workspace or
              agreed environment.
            </li>
            <li>
              <strong className="text-[#10233F]">Google Apps Script:</strong>{' '}
              Automated spreadsheet triggers, validation scripts, data
              consolidation pipelines, and scheduled email reporting workflows.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Hosting and infrastructure providers:
              </strong>{' '}
              Cloud web hosting, domain DNS, and optional webhook automation
              endpoints used to operate the DataDarpan website and route
              submitted enquiries.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Other authorized business tools:
              </strong>{' '}
              Communication platforms such as WhatsApp Business (when initiated
              by the user or agreed for report distribution), accounting/ERP
              export utilities (such as TallyPrime, Busy, Marg, or Zoho Books
              files supplied by the client), and payment or invoicing platforms
              used to settle fees.
            </li>
          </ul>
          <p>
            Each third-party provider operates under its own terms of service,
            privacy policy, and technical security architecture. Where clients
            maintain their own Google Workspace, Microsoft 365, or Power BI
            accounts, DataDarpan prefers working within client-controlled
            environments or mutually agreed shared workspaces so clients retain
            direct administrative control over their data.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 7. Data Confidentiality */}
        <section id="data-confidentiality" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            7. Data Confidentiality
          </h2>
          <p>
            Confidentiality is foundational to outsourced MIS and management
            reporting. DataDarpan commits to the following confidentiality
            principles:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Access to client files, credentials (where temporarily granted for
              agreed configuration), and analytical outputs is restricted to
              authorized personnel directly involved in delivering the
              client&apos;s services on a need-to-know basis.
            </li>
            <li>
              Client business data is segregated logically by client workspace
              or folder structure and is never commingled with another
              client&apos;s reporting files.
            </li>
            <li>
              Client company names, financial metrics, dashboard screenshots,
              and reporting structures are never published on our website,
              social media, or sales proposals without express prior written
              authorization from the client.
            </li>
            <li>
              Where requested by a client prior to onboarding, DataDarpan is
              willing to execute a mutual Non-Disclosure Agreement (NDA)
              detailing specific confidentiality terms.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 8. Data Security Measures */}
        <section id="data-security-measures" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            8. Data Security Measures
          </h2>
          <p>
            DataDarpan applies reasonable administrative, operational, and
            access-control practices commensurate with the scale of our
            outsourced MIS operations to help safeguard personal and business
            information against unauthorized access, accidental loss, or
            improper disclosure. These practical measures include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Role-limited and need-to-know access to client folders,
              spreadsheets, and reporting environments.
            </li>
            <li>
              Using established productivity and cloud platforms (such as Google
              Workspace and Microsoft tools) with account authentication
              controls enabled.
            </li>
            <li>
              Basic input sanitization, honeypot validation, and request
              rate-limiting on the website&apos;s enquiry submission route.
            </li>
            <li>
              Encouraging clients to share operational extracts through agreed,
              access-controlled channels rather than public links, and to revoke
              temporary system permissions once one-time projects conclude.
            </li>
          </ul>
          <p>
            <strong>Honest Limitation:</strong> While we take practical care in
            handling information, DataDarpan does not claim formal third-party
            security certifications (such as ISO/IEC 27001 or SOC 2) or
            independent penetration-testing audits unless explicitly documented
            in writing. No method of electronic transmission over the internet
            or digital storage is completely immune from risk, and absolute
            security cannot be guaranteed.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 9. Cookies and Website Analytics */}
        <section
          id="cookies-and-website-analytics"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            9. Cookies and Website Analytics
          </h2>
          <p>
            Our website is primarily informational and designed to keep tracking
            minimal. Essential browser mechanisms or technical session behaviors
            may be used by the web framework or hosting infrastructure to
            deliver pages reliably, preserve navigation state, and maintain
            security.
          </p>
          <p>
            If we enable website analytics tools (such as privacy-conscious
            traffic measurement or search console performance diagnostics) now
            or in the future, such tools are used solely to understand aggregate
            page visits, improve site navigation, and evaluate content clarity—
            never to inspect or harvest confidential client MIS files. You may
            manage or restrict cookies at any time through your web
            browser&apos;s privacy settings, though disabling certain essential
            technical cookies may affect standard website functionality.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 10. Data Retention and Deletion */}
        <section
          id="data-retention-and-deletion"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            10. Data Retention and Deletion
          </h2>
          <p>
            We retain personal contact details and client operational datasets
            only for as long as reasonably necessary to fulfill the purposes
            outlined in this Privacy Policy, perform active contractual
            engagements, resolve disputes, or comply with statutory record-keeping
            requirements under Indian law (such as invoicing, taxation, and
            commercial accounting obligations).
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">Website enquiries:</strong>{' '}
              Retained for follow-up communication and business record-keeping
              unless you request earlier deletion and no active engagement or
              legal obligation requires retention.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Active client datasets and working files:
              </strong>{' '}
              Retained during the active subscription or project period to
              support scheduled reporting, historical trend comparisons, and
              agreed revisions.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Post-engagement deletion:
              </strong>{' '}
              Upon completion or termination of an engagement, handover and
              deletion of client-supplied working files held by DataDarpan will
              follow the applicable written agreement, client deletion requests,
              and mandatory legal or tax retention obligations. Where files
              reside on third-party platforms (such as Google Drive or client
              Power BI workspaces), residual backups managed by those platform
              vendors are governed by their respective deletion cycles.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 11. Data Sharing and Disclosure */}
        <section
          id="data-sharing-and-disclosure"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            11. Data Sharing and Disclosure
          </h2>
          <p>
            DataDarpan does not sell personal or business data. Information may
            be shared or disclosed only in the following limited circumstances:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#10233F]">
                With authorized personnel and sub-contractors:
              </strong>{' '}
              Internal analysts or vetted specialists working directly on your
              engagement under confidentiality obligations.
            </li>
            <li>
              <strong className="text-[#10233F]">
                With third-party service providers:
              </strong>{' '}
              Cloud productivity, hosting, communication, or invoicing platforms
              strictly as required to perform agreed service delivery and
              business operations (as described in Section 6).
            </li>
            <li>
              <strong className="text-[#10233F]">
                With client-authorized recipients:
              </strong>{' '}
              Distributing scheduled MIS reports or dashboard links to email
              addresses or WhatsApp contacts expressly designated by the client.
            </li>
            <li>
              <strong className="text-[#10233F]">
                Legal and regulatory requirements:
              </strong>{' '}
              Where disclosure is required by applicable Indian law, court
              order, statutory authority, or lawful governmental direction, or
              to establish, exercise, or defend legal rights.
            </li>
          </ul>
        </section>

        <hr className="border-slate-200" />

        {/* 12. Third-Party Website Links */}
        <section
          id="third-party-website-links"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            12. Third-Party Website Links
          </h2>
          <p>
            Our website may include links to external third-party platforms or
            services—such as WhatsApp (wa.me) for direct consultation messaging
            or social media profiles where configured. Once you leave the
            DataDarpan website, your interaction with any third-party website
            or application is governed exclusively by that third party&apos;s
            privacy policy and terms. DataDarpan is not responsible for the
            privacy practices or content of external sites.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 13. Individual Privacy Rights */}
        <section
          id="individual-privacy-rights"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            13. Individual Privacy Rights
          </h2>
          <p>
            Subject to applicable Indian laws—including the Digital Personal
            Data Protection Act, 2023 and the Digital Personal Data Protection
            Rules, 2025 as their respective provisions come into force—and
            subject to verification of identity and contractual or legal
            exceptions, individuals (&ldquo;Data Principals&rdquo;) whose
            personal data we process directly as a Data Fiduciary (such as
            website visitors and business contacts) may request to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Obtain a summary of personal data processed by us and related
              processing information.
            </li>
            <li>
              Request correction, completion, or updating of inaccurate or
              outdated personal contact details.
            </li>
            <li>
              Request erasure of personal data that is no longer necessary for
              the purpose for which it was collected, unless retention is
              required by applicable law or contractual necessity.
            </li>
            <li>
              Seek grievance redressal regarding how personal data has been
              handled.
            </li>
            <li>
              Exercise nomination rights or other statutory rights to the extent
              notified and enforceable under the phased commencement of the DPDP
              Act, 2023 and DPDP Rules, 2025.
            </li>
          </ul>
          <p>
            Where DataDarpan processes personal information embedded inside a
            client&apos;s operational datasets (for instance, employee, vendor,
            or customer records contained in client Excel or ERP files), the
            respective business client remains the primary Data Fiduciary. In
            such cases, individuals should direct rights requests to the
            relevant client organization, and DataDarpan will reasonably assist
            the client in accordance with our service agreement.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 14. Consent and Withdrawal */}
        <section id="consent-and-withdrawal" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            14. Consent and Withdrawal
          </h2>
          <p>
            When you voluntarily submit your contact details through our website
            enquiry form, initiate a WhatsApp message, or engage our services,
            you consent to our collection and use of that information for the
            stated communication and service-delivery purposes.
          </p>
          <p>
            You may withdraw your consent for future non-essential
            communications or request deletion of enquiry data at any time by
            contacting us using the details in Section 19. Withdrawal of consent
            does not affect the lawfulness of processing carried out prior to
            withdrawal. Please note that withdrawing consent or restricting
            necessary data access during an active engagement may limit or
            prevent DataDarpan from continuing to deliver scheduled MIS reports,
            dashboards, or automation services.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 15. Data Breach and Security Incidents */}
        <section
          id="data-breach-and-security-incidents"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            15. Data Breach and Security Incidents
          </h2>
          <p>
            If DataDarpan becomes aware of a confirmed unauthorized access,
            accidental disclosure, or personal data breach affecting information
            under our direct operational control, we will take reasonable steps
            to investigate the incident, contain potential exposure, and notify
            affected clients or individuals—as well as applicable statutory
            authorities (such as the Data Protection Board of India or CERT-In,
            where legally mandated and applicable under then-in-force provisions
            of Indian law, including the IT Act, 2000 and the DPDP framework as
            commenced).
          </p>
          <p>
            Clients are equally responsible for securing their own devices,
            email accounts, spreadsheets, ERP systems, and third-party workspace
            credentials, and for promptly informing DataDarpan if they suspect
            unauthorized access to any shared reporting environment.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 16. Children's Privacy */}
        <section id="childrens-privacy" className="scroll-mt-24 space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            16. Children&apos;s Privacy
          </h2>
          <p>
            DataDarpan provides business-to-business (B2B) outsourced MIS,
            analytics, and automation services intended strictly for business
            owners, authorized managers, and adult corporate representatives. We
            do not knowingly collect, solicit, or process personal data of
            individuals under 18 years of age. If we become aware that personal
            information of a minor has been inadvertently submitted to us
            without verifiable parental or lawful guardian consent, we will take
            reasonable steps to delete such information promptly upon notice.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 17. International Data Transfers */}
        <section
          id="international-data-transfers"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            17. International Data Transfers
          </h2>
          <p>
            DataDarpan primarily serves businesses operating across India.
            However, because our website infrastructure and standard B2B
            productivity platforms (such as Google Workspace, Google Drive,
            Microsoft 365 / Power BI, or cloud web hosting providers) may store
            or process data on servers located outside India, relevant personal
            or operational data may undergo cross-border transfer where
            applicable.
          </p>
          <p>
            Any such cross-border data processing is undertaken strictly for
            service delivery and communication, subject to the terms of those
            platform providers and any restrictions or notifications issued by
            the Central Government of India under the DPDP Act, 2023 and
            applicable Indian regulations. Clients with specific data-residency
            requirements should inform DataDarpan prior to onboarding so
            compatible storage workflows can be evaluated.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 18. Changes to This Privacy Policy */}
        <section
          id="changes-to-this-privacy-policy"
          className="scroll-mt-24 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            18. Changes to This Privacy Policy
          </h2>
          <p>
            We may update this Privacy Policy periodically to reflect changes in
            our services, operational tools, or evolving regulatory requirements
            in India (including phased commencement notifications under the DPDP
            Act, 2023 and DPDP Rules, 2025). When updates are published, we will
            revise the &ldquo;Last Updated&rdquo; date at the top of this page.
            Continued use of our website or services after updated terms are
            posted constitutes acknowledgment of the revised policy.
          </p>
        </section>

        <hr className="border-slate-200" />

        {/* 19. Contact Information and Grievance Redressal */}
        <section
          id="contact-and-grievance-redressal"
          className="scroll-mt-24 space-y-4"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
            19. Contact Information and Grievance Redressal
          </h2>
          <p>
            If you have questions about this Privacy Policy, wish to exercise a
            privacy or data-deletion request, or need to raise a privacy
            grievance, please contact DataDarpan using the details below:
          </p>

          <div className="rounded-xl border border-slate-200 bg-[#F7F9FC] p-5 sm:p-6 space-y-3 text-sm">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2.5">
              <dt className="font-semibold text-[#10233F]">Business Name</dt>
              <dd className="sm:col-span-2 text-[#172B4D]">
                DataDarpan by Suraj Automation
              </dd>

              <dt className="font-semibold text-[#10233F]">
                Grievance Officer
              </dt>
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

          <p className="text-xs text-[#64748B] leading-relaxed">
            We review and respond to legitimate privacy enquiries and grievances
            within a reasonable period in accordance with applicable Indian
            legal requirements. Please include sufficient detail in your
            communication so we can verify your identity and address your
            request accurately.
          </p>
        </section>
      </LegalDocumentShell>
    </>
  );
}
