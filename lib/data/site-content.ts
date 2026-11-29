export interface ServiceItem {
  slug: 'mis-reporting' | 'data-analytics' | 'business-automation' | 'power-bi-solutions';
  title: string;
  shortTitle: string;
  category: string;
  keyMessage: string;
  description: string;
  heroSummary: string;
  topCapabilities: string[];
  services: string[];
  outcomes: Array<{
    title: string;
    detail: string;
  }>;
  deliverables: string[];
  idealFor: string[];
  seoTitle: string;
  seoDescription: string;
  contactServiceOption: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  imageKey:
    | 'manufacturing'
    | 'wholesale'
    | 'construction'
    | 'retail'
    | 'logistics';
  imageAlt: string;
  challenges: string[];
  reportingUseCases: string[];
  keyDashboards: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  audience: string;
  priceInr: string;
  cadence: string;
  reportLimit: string;
  featured?: boolean;
  summary: string;
  features: string[];
  scopeNote: string;
  serviceQuery: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: 'mis-reporting',
    title: 'MIS Reporting',
    shortTitle: 'MIS Reporting',
    category: 'Managed Reporting',
    keyMessage:
      'Get accurate, timely and organized business reports without maintaining an in-house MIS team.',
    description:
      'Professional outsourced MIS reporting services that help businesses monitor their daily operations, sales, inventory and financial performance.',
    heroSummary:
      'We act as your dedicated external MIS desk — collecting raw operational files from accounting, billing, store, and field teams, reconciling discrepancies, and delivering structured management reports on a reliable schedule.',
    topCapabilities: [
      'Daily Sales & Operational MIS',
      'Inventory, Purchase & Outstanding Tracking',
      'Monthly Management Information Systems',
    ],
    services: [
      'Daily Sales MIS',
      'Weekly Business Reports',
      'Monthly Management Reports',
      'Inventory MIS',
      'Purchase MIS',
      'Outstanding Reports',
      'Employee Performance Reports',
      'Operational MIS',
      'Management Information Systems',
    ],
    outcomes: [
      {
        title: 'Consistent Reporting Discipline',
        detail:
          'Every scheduled report arrives in a clean, standardized structure so promoters and managers spend time deciding rather than formatting spreadsheets.',
      },
      {
        title: 'Single View Across Departments',
        detail:
          'Align sales billing, stock registers, supplier purchases, and payment collections into one reconciled management pack.',
      },
      {
        title: 'Verified Data Accuracy',
        detail:
          'Every report undergoes structured validation and human quality review before distribution to leadership.',
      },
    ],
    deliverables: [
      'Standardized Excel or Google Sheets MIS pack tailored to your chart of accounts and operations',
      'Scheduled daily, weekly, or monthly refresh cadence defined in the service scope',
      'Receivables ageing, stock movement, and branch or salesperson summary schedules',
      'Executive summary commentary highlighting operational exceptions and follow-ups',
    ],
    idealFor: [
      'SME owners relying on manual end-of-month Tally or ERP exports',
      'Businesses without a dedicated full-time MIS executive',
      'Multi-branch distributors and manufacturers tracking daily dispatch and collections',
    ],
    seoTitle: 'Outsourced MIS Reporting Services in India | DataDarpan',
    seoDescription:
      'Professional outsourced MIS reporting services for growing Indian businesses: daily sales MIS, inventory MIS, purchase MIS, outstanding reports, and monthly management packs.',
    contactServiceOption: 'MIS Reporting',
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    shortTitle: 'Data Analytics',
    category: 'Business Insights',
    keyMessage:
      'Understand what is happening in your business and why it is happening.',
    description:
      'Convert raw business data into meaningful insights that help management understand performance, identify problems and discover opportunities.',
    heroSummary:
      'Numbers in spreadsheets rarely explain the root cause on their own. Our analysts examine trends across products, customers, regions, margins, and working capital so management sees what drives profitability and where leakage occurs.',
    topCapabilities: [
      'Sales Trend & Profitability Analysis',
      'Inventory Movement & Customer Analysis',
      'Variance Analysis & KPI Monitoring',
    ],
    services: [
      'Business Performance Analysis',
      'Sales Trend Analysis',
      'Inventory Analysis',
      'Customer Analysis',
      'Profitability Analysis',
      'Variance Analysis',
      'KPI Monitoring',
      'Management Insights',
    ],
    outcomes: [
      {
        title: 'Clear Margin & Cost Visibility',
        detail:
          'Identify which SKUs, branches, or client segments generate healthy margins and which quietly erode profitability.',
      },
      {
        title: 'Early Variance Detection',
        detail:
          'Compare actual performance against budgets, prior periods, and operational targets to catch slowdowns early.',
      },
      {
        title: 'Actionable Working Capital Insights',
        detail:
          'Pinpoint slow-moving inventory, repeat-order drops, and overdue customer patterns before cash flow tightens.',
      },
    ],
    deliverables: [
      'Structured analytical workbooks breaking down revenue, margin, SKU mix, and customer retention',
      'Budget vs. actual variance tables with clear root-cause observations',
      'ABC/FSN inventory classification and customer concentration reviews',
      'Periodic management insight briefings designed for decision-makers',
    ],
    idealFor: [
      'Managing Directors seeking clearer answers on margin dips or regional variances',
      'Finance and operations heads evaluating SKU rationalization and credit terms',
      'Growing companies transitioning from intuition-led to evidence-led reviews',
    ],
    seoTitle: 'Business Data Analytics Services for SMEs | DataDarpan',
    seoDescription:
      'Turn raw business records into management insights with sales trend analysis, profitability analysis, inventory analytics, variance analysis, and KPI monitoring.',
    contactServiceOption: 'Data Analytics',
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortTitle: 'Automation',
    category: 'Workflow Automation',
    keyMessage:
      'Replace repetitive manual work with intelligent automated workflows.',
    description:
      'Eliminate repetitive reporting work through customized automation solutions.',
    heroSummary:
      'If your team spends hours every week copying rows between Excel workbooks, cleaning CSV exports, or manually emailing summary tables, we design reliable Excel VBA, Google Sheets, and Google Apps Script workflows that do the heavy lifting cleanly.',
    topCapabilities: [
      'Excel VBA & Advanced Excel Solutions',
      'Google Sheets & Google Apps Script Workflows',
      'Automated Report Generation & Email Dispatch',
    ],
    services: [
      'Excel VBA Automation',
      'Advanced Excel Solutions',
      'Google Sheets Automation',
      'Google Apps Script',
      'Automated Report Generation',
      'Data Consolidation',
      'Workflow Automation',
      'Automated Email Reporting',
      'Data Validation Systems',
    ],
    outcomes: [
      {
        title: 'Fewer Manual Copy-Paste Errors',
        detail:
          'Built-in data validation rules and standardized ingestion templates catch missing codes, duplicate entries, and broken formulas automatically.',
      },
      {
        title: 'Multi-File Data Consolidation',
        detail:
          'Merge branch sheets, ERP exports, and sales logs into a clean master dataset with one click or a scheduled trigger.',
      },
      {
        title: 'Scheduled Automated Distribution',
        detail:
          'Configure Google Apps Script or macro workflows to generate PDF or spreadsheet summaries and deliver them to stakeholders on schedule.',
      },
    ],
    deliverables: [
      'Custom Excel VBA macros, Power Query pipelines, or Google Apps Script automations',
      'Input validation systems with error-flagging logs for operational staff',
      'Automated multi-sheet consolidation models and scheduled email report dispatchers',
      'Clear handover documentation so your internal staff can run workflows safely',
    ],
    idealFor: [
      'Accounts and operations teams spending hours compiling recurring Excel or Google Sheets files',
      'Multi-location teams consolidating branch sheets every week',
      'Organizations seeking practical workflow automation without expensive ERP overhauls',
    ],
    seoTitle: 'Excel VBA & Google Sheets Automation Services | DataDarpan',
    seoDescription:
      'Automate recurring business reports with Excel VBA automation, Google Sheets automation, Google Apps Script, data consolidation, and automated email reporting.',
    contactServiceOption: 'Automation',
  },
  {
    slug: 'power-bi-solutions',
    title: 'Power BI Solutions',
    shortTitle: 'Power BI',
    category: 'Business Intelligence',
    keyMessage:
      'See your entire business performance through one interactive dashboard.',
    description:
      'Transform business information into interactive dashboards and management reporting systems.',
    heroSummary:
      'We architect clean Power BI data models and executive dashboards that connect your accounting, sales, stock, and operations data — letting directors filter by branch, month, category, or salesperson in seconds.',
    topCapabilities: [
      'Executive, Sales & Financial Power BI Dashboards',
      'Inventory & KPI Monitoring Systems',
      'Clean Data Modeling & BI Architecture',
    ],
    services: [
      'Power BI Dashboard Development',
      'Executive Dashboards',
      'Sales Analytics Dashboards',
      'Inventory Dashboards',
      'Financial Performance Dashboards',
      'KPI Monitoring',
      'Data Modeling',
      'Business Intelligence Solutions',
    ],
    outcomes: [
      {
        title: 'Interactive Drill-Down Clarity',
        detail:
          'Move seamlessly from a company-wide executive scorecard down to individual branches, product lines, or customer accounts.',
      },
      {
        title: 'Structured Data Modeling',
        detail:
          'Well-architected star schemas and clean DAX measures keep dashboards responsive, auditable, and easy to extend as data grows.',
      },
      {
        title: 'Boardroom & Mobile Ready',
        detail:
          'Designed for crisp presentation during weekly management reviews as well as quick KPI checks for traveling directors.',
      },
    ],
    deliverables: [
      'Interactive Power BI (.pbix) dashboards configured for desktop and Power BI Service',
      'Structured data model connecting Excel, CSV, Google Sheets, Tally exports, or SQL sources',
      'Custom KPI scorecards, trend charts, ageing visuals, and drill-through detail pages',
      'Scheduled refresh setup guidance and management walkthrough session',
    ],
    idealFor: [
      'Leadership teams outgrowing static PDF and multi-tab Excel summaries',
      'Companies needing unified sales, inventory, and financial visibility',
      'Businesses ready for interactive self-serve filtering during management reviews',
    ],
    seoTitle: 'Power BI Dashboard Development & BI Consulting | DataDarpan',
    seoDescription:
      'Custom Power BI dashboard development for Indian businesses: executive dashboards, sales analytics, inventory dashboards, financial performance views, and data modeling.',
    contactServiceOption: 'Power BI',
  },
];

export const BUSINESS_PROBLEMS = [
  {
    number: '01',
    problem: 'Manual reporting consumes valuable time.',
    solution:
      'Structured recurring MIS packs and automated templates remove repetitive copy-paste preparation.',
  },
  {
    number: '02',
    problem: 'Business data is scattered across multiple files.',
    solution:
      'We consolidate accounting exports, branch sheets, and operational logs into one clean reporting model.',
  },
  {
    number: '03',
    problem: 'Inventory visibility is limited.',
    solution:
      'Dedicated Inventory MIS tracks stock ageing, fast vs. slow movers, and reorder thresholds clearly.',
  },
  {
    number: '04',
    problem: 'Management reports are delayed.',
    solution:
      'Agreed weekly and monthly reporting calendars ensure leadership receives verified figures on time.',
  },
  {
    number: '05',
    problem: 'Performance insights are difficult to obtain.',
    solution:
      'Visual KPI scorecards and variance analysis highlight what changed and where management attention is needed.',
  },
  {
    number: '06',
    problem: 'Repetitive tasks increase operational workload.',
    solution:
      'Excel VBA, Google Apps Script, and Power Query workflows automate routine consolidations and checks.',
  },
];

export const WHY_OUTSOURCE_BENEFITS = [
  {
    title: 'No need to recruit a dedicated MIS team',
    detail:
      'Avoid the hiring cycle, training overhead, and dependency risk of building an internal analytics role from scratch.',
  },
  {
    title: 'Predictable monthly service costs',
    detail:
      'Engage on a clearly scoped monthly subscription plan or defined project fee with full transparency upfront.',
  },
  {
    title: 'Automated business reporting',
    detail:
      'We pair managed execution with smart spreadsheet and BI automation so reporting scales reliably with transaction volume.',
  },
  {
    title: 'Better data organization',
    detail:
      'Raw files from sales, stores, and accounts are standardized into structured master formats ready for review.',
  },
  {
    title: 'Professional reporting systems',
    detail:
      'Adopt clean executive layouts, consistent KPI definitions, and interactive Power BI views built for decision-makers.',
  },
  {
    title: 'Management-ready insights',
    detail:
      'Receive concise summaries alongside structured numbers so review meetings stay focused on business actions.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Understand Your Business',
    description:
      'We understand your reporting requirements and existing data systems.',
    detail:
      'We review your current files (Tally, ERP exports, Excel, or Google Sheets), operational KPIs, and management review rhythm.',
  },
  {
    step: '02',
    title: 'Organize Your Data',
    description:
      'We collect, clean and structure your business data.',
    detail:
      'We establish clean templates, master mappings, and validation rules so fragmented operational records align cleanly.',
  },
  {
    step: '03',
    title: 'Automate Your Reporting',
    description:
      'We develop automated MIS reports and dashboards.',
    detail:
      'We build standardized Excel, Google Sheets, VBA, Apps Script, or Power BI workflows designed for repeatable accuracy.',
  },
  {
    step: '04',
    title: 'Deliver Business Insights',
    description:
      'We provide structured reporting and management insights.',
    detail:
      'On your agreed schedule, we deliver quality-checked reports, dashboards, and concise executive summaries.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    subtitle: 'Production, raw material & plant cost visibility',
    summary:
      'Structured operational and financial MIS helping plant heads and directors monitor production output, raw material consumption, scrap variances, and dispatch performance.',
    imageKey: 'manufacturing',
    imageAlt: 'Modern Indian precision manufacturing facility floor with organized production workstations',
    challenges: [
      'Disconnected production logs, store registers, and billing sheets',
      'Delayed visibility into raw material stock-outs or excess WIP',
      'Difficulty comparing actual job cost against standard estimates',
    ],
    reportingUseCases: [
      'Daily Production & Dispatch MIS',
      'Raw Material Consumption & Variance Reports',
      'Machine Utilization & Rejection Tracking',
      'Order Backlog & Delivery Compliance MIS',
    ],
    keyDashboards: ['Production Output & Yield View', 'Raw Material Stock Ageing', 'Plant Margin Summary'],
  },
  {
    id: 'wholesale-distribution',
    name: 'Wholesale & Distribution',
    subtitle: 'High-volume stock, party ageing & territory sales',
    summary:
      'End-to-end MIS for Indian distributors and stockists managing hundreds of SKUs, dealer networks, credit limits, and daily warehouse movements.',
    imageKey: 'wholesale',
    imageAlt: 'Organized Indian wholesale distribution warehouse with pallet racking and inventory operations',
    challenges: [
      'Receivables slipping past 60 and 90 days across dealer accounts',
      'Capital locked in slow-moving or near-expiry SKUs',
      'Manual compilation of territory and salesperson target vs. actuals',
    ],
    reportingUseCases: [
      'Daily Territory & Salesperson Sales MIS',
      'Party-Wise Outstanding & Ageing MIS',
      'SKU Movement, Fast/Slow Mover & Reorder MIS',
      'Purchase & Supplier Fill-Rate Tracking',
    ],
    keyDashboards: ['Receivables Ageing Monitor', 'Warehouse Inventory Health', 'Dealer Performance Tracker'],
  },
  {
    id: 'construction-interior',
    name: 'Construction & Interior',
    subtitle: 'Site-wise costing, BOQ tracking & contractor billing',
    summary:
      'Project-level MIS built for contractors, builders, and turnkey interior firms tracking multiple active sites, vendor bills, and budget variances.',
    imageKey: 'construction',
    imageAlt: 'Commercial construction and interior project management site with architectural blueprints',
    challenges: [
      'Site expenses scattered across petty cash sheets and vendor invoices',
      'Limited real-time comparison of BOQ budget vs. actual material spend',
      'Delayed billing milestones and contractor payment reconciliations',
    ],
    reportingUseCases: [
      'Project-Wise Budget vs. Actual Cost MIS',
      'Site Material Consumption & Procurement MIS',
      'Client Billing Milestones & Retention Tracking',
      'Sub-Contractor Payable & Cash Flow MIS',
    ],
    keyDashboards: ['Site Profitability Scorecard', 'BOQ Variance Tracker', 'Project Cash Flow Summary'],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    subtitle: 'Multi-store POS, marketplace reconciliation & stock turn',
    summary:
      'Unified reporting across physical outlets and online channels so retail founders track sell-through, returns, category margins, and store stock health.',
    imageKey: 'retail',
    imageAlt: 'Contemporary Indian retail store and e-commerce fulfillment counter with organized inventory',
    challenges: [
      'Reconciling POS sales, marketplace payouts, and return deductions',
      'Stock-outs on bestselling items while dead stock accumulates',
      'Comparing store-by-store performance on one clean sheet',
    ],
    reportingUseCases: [
      'Store-Wise & Channel-Wise Daily Sales MIS',
      'SKU Sell-Through & Stock Cover Analysis',
      'Category Margin & Discount Impact Reports',
      'Marketplace Settlement & Returns Reconciliation',
    ],
    keyDashboards: ['Omnichannel Sales Mix', 'Category Stock Cover', 'Store Comparison Matrix'],
  },
  {
    id: 'logistics-transportation',
    name: 'Logistics & Transportation',
    subtitle: 'Fleet utilization, trip profitability & freight billing',
    summary:
      'Operational reporting for fleet owners, 3PL operators, and transport businesses monitoring route economics, fuel expenses, POD turnaround, and receivables.',
    imageKey: 'logistics',
    imageAlt: 'Modern commercial freight logistics and transportation dispatch hub with organized loading bays',
    challenges: [
      'Trip sheets, fuel bills, and toll expenses reconciled too late',
      'Delayed customer invoicing due to pending POD tracking',
      'Unclear route-wise or vehicle-wise contribution margins',
    ],
    reportingUseCases: [
      'Vehicle-Wise Trip & Fuel Efficiency MIS',
      'Route Profitability & Freight Revenue Reports',
      'POD Pending & Unbilled Dispatch Tracking',
      'Fleet Maintenance & Outstanding Freight MIS',
    ],
    keyDashboards: ['Trip Profitability Dashboard', 'Fleet Utilization Monitor', 'Freight Receivables Tracker'],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'mis-starter',
    name: 'MIS Starter',
    audience: 'For small businesses establishing regular MIS discipline',
    priceInr: '₹4,999',
    cadence: '/month',
    reportLimit: 'Up to 5 standardized reports',
    summary:
      'Structured weekly data processing and essential monthly management summaries delivered cleanly in Excel or Google Sheets.',
    features: [
      'Up to 5 standardized reports',
      'Weekly data processing',
      'Monthly MIS summary',
      'Excel/Google Sheets dashboard',
      'Monthly review',
    ],
    scopeNote: 'Defined report templates & agreed weekly data cut-off schedule.',
    serviceQuery: 'MIS Reporting',
  },
  {
    id: 'mis-professional',
    name: 'MIS Professional',
    audience: 'For growing SMBs needing sales, stock & weekly executive tracking',
    priceInr: '₹8,999',
    cadence: '/month',
    reportLimit: 'Up to 10 standardized reports',
    featured: true,
    summary:
      'Comprehensive outsourced MIS covering scheduled operational reporting, automated dashboards, and weekly performance summaries.',
    features: [
      'Up to 10 standardized reports',
      'Agreed scheduled reporting',
      'Sales and inventory MIS',
      'Automated dashboards',
      'Weekly performance summary',
      'Monthly management review',
    ],
    scopeNote: 'Includes scheduled operational refreshes within agreed report scope.',
    serviceQuery: 'Multiple Services',
  },
  {
    id: 'business-intelligence',
    name: 'Business Intelligence',
    audience: 'For leadership teams adopting Power BI & deeper analytics',
    priceInr: '₹14,999',
    cadence: '/month',
    reportLimit: 'Up to 15 standardized reports',
    summary:
      'Full outsourced MIS and Power BI solution combining automated data consolidation, interactive dashboards, and weekly management insights.',
    features: [
      'Up to 15 standardized reports',
      'Power BI dashboard',
      'Automated data consolidation',
      'Advanced business analysis',
      'Weekly insights',
      'Monthly review',
    ],
    scopeNote: 'Power BI workspace setup & custom data modeling scoped during onboarding.',
    serviceQuery: 'Power BI',
  },
];

export const PRICING_NOTES = [
  'One-time project pricing available on request (e.g., standalone Excel VBA automation, Google Sheets workflow, or Power BI dashboard build).',
  'Custom solutions available for multi-entity businesses or specialized ERP data pipelines.',
  'Initial setup and data-structuring charges may apply depending on existing file complexity.',
  'Each monthly subscription follows a clearly defined service scope, report count, and data-submission schedule.',
  'GST extra, where applicable.',
];

export const WHY_DATADARPAN_POINTS = [
  {
    title: 'Reporting-focused expertise',
    description:
      'Dedicated strictly to MIS reporting, analytics, workflow automation, and business intelligence — not distracted by unrelated software or web agency work.',
  },
  {
    title: 'Automation-first approach',
    description:
      'We design repeatable pipelines using Excel VBA, Power Query, Google Apps Script, and Power BI so recurring reports stay fast and reliable.',
  },
  {
    title: 'Structured data management',
    description:
      'Messy exports and multi-file operational records are organized into clean, consistent schemas before analysis begins.',
  },
  {
    title: 'Human quality verification',
    description:
      'Automation handles the volume, while our MIS specialists review totals, reconciliations, and anomalies before reports reach leadership.',
  },
  {
    title: 'Industry-oriented reporting',
    description:
      'Report structures are tailored to Indian SMB realities — Tally exports, GST billing formats, party ageing, warehouse stock, and site costing.',
  },
  {
    title: 'Flexible service engagement',
    description:
      'Choose a transparent monthly MIS subscription or start with a focused one-time automation or Power BI dashboard engagement.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is outsourced MIS reporting?',
    answer:
      'Outsourced MIS (Management Information System) reporting means partnering with a specialized external team like DataDarpan to collect, organize, analyze, and deliver your recurring business reports—such as sales, inventory, purchase, and outstanding summaries—on a defined schedule.',
  },
  {
    question: 'Why should a business outsource its MIS department?',
    answer:
      'Outsourcing lets growing businesses access structured reporting systems, automation expertise, and management-ready dashboards on a predictable monthly plan without spending months recruiting, training, and managing a full-time internal MIS team.',
  },
  {
    question: 'Which industries can use DataDarpan?',
    answer:
      'DataDarpan works with growing Indian businesses across Manufacturing, Wholesale & Distribution, Construction & Interior, Retail & E-commerce, Logistics & Transportation, as well as service-based SMBs that rely on structured operational and financial reporting.',
  },
  {
    question: 'What data formats do you accept?',
    answer:
      'We work comfortably with Excel (.xlsx/.xls), CSV exports, Google Sheets, Tally exports, Busy/Marg/Zoho/ERP data extracts, and structured database tables. During onboarding, we help standardize how files are shared so data collection stays effortless.',
  },
  {
    question: 'Can you automate Excel reports?',
    answer:
      'Yes. We build Excel VBA macros, Power Query data-consolidation pipelines, advanced formula models, and automated Google Sheets / Google Apps Script workflows to eliminate repetitive manual formatting and reduce spreadsheet errors.',
  },
  {
    question: 'Do you provide Power BI dashboards?',
    answer:
      'Yes. We design end-to-end Power BI solutions including clean data modeling, interactive executive scorecards, sales analytics, inventory health views, and financial performance dashboards tailored to your KPIs.',
  },
  {
    question: 'Can reports be customized?',
    answer:
      'Absolutely. While we bring proven reporting frameworks for Indian SMBs, every report structure, KPI definition, branch grouping, and ageing bucket is customized to match how your management reviews the business.',
  },
  {
    question: 'What is included in monthly subscription plans?',
    answer:
      'Monthly plans include a clearly defined number of standardized reports (up to 5, 10, or 15 depending on the plan), scheduled data processing, Excel/Google Sheets or Power BI dashboards, periodic performance summaries, and a monthly management review. Custom add-ons and one-time projects are scoped separately.',
  },
  {
    question: 'How do you protect confidential business data?',
    answer:
      'We follow strict data-confidentiality practices including limited access controls, dedicated client workspaces, structured file-sharing channels, and mutual Non-Disclosure Agreements (NDAs) upon onboarding. Client business data is never shared or displayed externally.',
  },
  {
    question: 'How can I get started?',
    answer:
      'Book a free consultation through our Contact page or reach out via WhatsApp. We will review your current reporting process, understand your business goals, and recommend a clear monthly plan or one-time project scope.',
  },
];

export const ENQUIRY_INDUSTRY_OPTIONS = [
  'Manufacturing',
  'Wholesale & Distribution',
  'Construction & Interior',
  'Retail & E-commerce',
  'Logistics & Transportation',
  'Professional Services / Other',
];

export const ENQUIRY_SERVICE_OPTIONS = [
  'MIS Reporting',
  'Data Analytics',
  'Automation',
  'Power BI',
  'Multiple Services',
  'Other',
];

export const ENQUIRY_CADENCE_OPTIONS = [
  'Daily + Weekly + Monthly MIS',
  'Weekly & Monthly MIS',
  'Monthly Management Reporting',
  'One-Time Automation / Dashboard Project',
  'Not Sure Yet — Need Guidance',
];
