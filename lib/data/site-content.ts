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
  id: 'mis-starter' | 'mis-growth' | 'mis-bi-premium';
  name: string;
  badge: string;
  audience: string;
  monthlyPriceInr: string;
  monthlyPriceNumeric: number;
  annualPriceInr: string;
  annualPriceNumeric: number;
  annualMonthlyEquivalentInr: string;
  annualSavingsInr: string;
  setupFeeInr: string;
  cadence: string;
  reportLimit: string;
  featured?: boolean;
  summary: string;
  features: string[];
  idealFor: string;
  ctaLabel: string;
  serviceQuery: string;
  cadenceQuery: string;
}

export interface ComparisonRow {
  feature: string;
  starter: string;
  growth: string;
  premium: string;
}

export interface OneTimeServiceItem {
  name: string;
  startingPrice: string;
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

export const PRICING_VALUE_POINTS = [
  'No full-time MIS hiring required',
  'Structured business reporting',
  'Better sales and inventory visibility',
  'Data-driven decisions',
  'Affordable for growing businesses',
  'Flexible reporting solutions',
];

export const FOUNDING_CLIENT_OFFER = {
  headline: 'Founding Client Program',
  supportingText:
    "We're onboarding our first 3 businesses with waived onboarding fees.",
  highlights: [
    'First 3 clients only',
    'Initial setup fee waived',
    'Standard monthly package pricing applies',
    'Priority onboarding',
    'Limited availability',
  ],
  ctaLabel: 'Claim Your Founding Client Slot',
  ctaHref:
    '/contact?plan=Founding%20Client%20Program%20(Setup%20Fee%20Waived)&service=MIS%20Reporting&cadence=Weekly%20%26%20Monthly%20MIS#enquiry-form',
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'mis-starter',
    name: 'MIS Starter',
    badge: 'ENTRY PLAN',
    audience: 'For small shops, traders & service providers organizing their data',
    monthlyPriceInr: '₹2,999',
    monthlyPriceNumeric: 2999,
    annualPriceInr: '₹30,590',
    annualPriceNumeric: 30590,
    annualMonthlyEquivalentInr: '₹2,549',
    annualSavingsInr: '₹5,398',
    setupFeeInr: '₹999',
    cadence: '/ Month',
    reportLimit: 'Up to 3 standardized reporting deliverables',
    summary:
      'For small businesses that need clear, organized business reports without complicated systems.',
    features: [
      'Up to 3 standardized reporting deliverables',
      'Monthly MIS reporting',
      '1 agreed data source',
      'Basic Excel reporting',
      'Sales, expenses, or performance summary',
      'Basic charts and KPIs',
      '1 revision per reporting cycle',
      'Reports delivered through email or WhatsApp',
    ],
    idealFor:
      'Small shops, businesses, traders, and service providers starting to organize their business data.',
    ctaLabel: 'Get Started',
    serviceQuery: 'MIS Reporting',
    cadenceQuery: 'Monthly Management Reporting',
  },
  {
    id: 'mis-growth',
    name: 'MIS Growth',
    badge: 'RECOMMENDED',
    audience: 'For distributors, wholesalers & growing businesses',
    monthlyPriceInr: '₹5,999',
    monthlyPriceNumeric: 5999,
    annualPriceInr: '₹61,190',
    annualPriceNumeric: 61190,
    annualMonthlyEquivalentInr: '₹5,099',
    annualSavingsInr: '₹10,798',
    setupFeeInr: '₹1,999',
    cadence: '/ Month',
    reportLimit: 'Up to 5 standardized reporting deliverables',
    featured: true,
    summary:
      'For growing businesses that need regular performance monitoring and better visibility into operations.',
    features: [
      'Up to 5 standardized reporting deliverables',
      'Weekly MIS reporting',
      'Sales and inventory analysis',
      'Data consolidation from up to 2 agreed data sources',
      'KPI dashboard',
      'Monthly comparison and trend analysis',
      'Business performance summary',
      '2 revisions per reporting cycle',
    ],
    idealFor:
      'Distributors, wholesalers, manufacturers, growing businesses, and companies that need regular performance insights.',
    ctaLabel: 'Choose Growth',
    serviceQuery: 'Multiple Services',
    cadenceQuery: 'Weekly & Monthly MIS',
  },
  {
    id: 'mis-bi-premium',
    name: 'MIS & BI Premium',
    badge: 'ADVANCED ANALYTICS',
    audience: 'For multi-department & established organizations',
    monthlyPriceInr: '₹9,999',
    monthlyPriceNumeric: 9999,
    annualPriceInr: '₹101,990',
    annualPriceNumeric: 101990,
    annualMonthlyEquivalentInr: '₹8,499',
    annualSavingsInr: '₹17,998',
    setupFeeInr: '₹2,999',
    cadence: '/ Month',
    reportLimit: 'Up to 8 agreed reporting deliverables',
    summary:
      'For established businesses that need deeper analysis, better visibility, and advanced business intelligence.',
    features: [
      'Up to 8 agreed reporting deliverables',
      'Weekly reporting cycle',
      'Advanced sales and inventory analytics',
      'Data consolidation from up to 3 agreed data sources',
      'Interactive dashboards',
      'KPI and variance analysis',
      'Monthly management insights',
      'Power BI dashboard support, subject to agreed scope',
      'Priority support during defined business hours',
    ],
    idealFor:
      'Multi-department businesses, growing organizations, and companies requiring more advanced analytics.',
    ctaLabel: 'Discuss Your Requirements',
    serviceQuery: 'Power BI',
    cadenceQuery: 'Weekly & Monthly MIS',
  },
];

export const SETUP_FEES_CONFIG = {
  heading: 'One-Time Onboarding & Setup',
  tiers: [
    { plan: 'MIS Starter', fee: '₹999' },
    { plan: 'MIS Growth', fee: '₹1,999' },
    { plan: 'MIS & BI Premium', fee: '₹2,999' },
  ],
  inclusions: [
    'Initial data structure review',
    'Reporting format setup',
    'KPI definitions',
    'Initial dashboard configuration',
    'Basic data validation',
  ],
  note: 'Additional data cleaning, historical data restructuring, custom automation, complex integrations, and requirements outside the agreed scope may be quoted separately.',
};

export const PRICING_COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Reporting deliverables',
    starter: '3',
    growth: '5',
    premium: '8',
  },
  {
    feature: 'Reporting frequency',
    starter: 'Monthly',
    growth: 'Weekly',
    premium: 'Weekly',
  },
  {
    feature: 'Data sources',
    starter: '1',
    growth: 'Up to 2',
    premium: 'Up to 3',
  },
  {
    feature: 'Sales analysis',
    starter: 'Basic',
    growth: 'Detailed',
    premium: 'Advanced',
  },
  {
    feature: 'Inventory analysis',
    starter: 'Basic, where applicable',
    growth: 'Included',
    premium: 'Advanced',
  },
  {
    feature: 'KPI dashboard',
    starter: 'Basic',
    growth: 'Included',
    premium: 'Advanced',
  },
  {
    feature: 'Trend analysis',
    starter: 'Basic',
    growth: 'Included',
    premium: 'Advanced',
  },
  {
    feature: 'Management insights',
    starter: 'Monthly summary',
    growth: 'Performance summary',
    premium: 'Advanced insights',
  },
  {
    feature: 'Power BI support',
    starter: 'Additional',
    growth: 'Additional / subject to scope',
    premium: 'Subject to agreed scope',
  },
  {
    feature: 'Revisions',
    starter: '1',
    growth: '2',
    premium: 'Defined scope',
  },
  {
    feature: 'Support',
    starter: 'Standard',
    growth: 'Standard',
    premium: 'Priority within defined hours',
  },
];

export const ONE_TIME_SERVICES: OneTimeServiceItem[] = [
  {
    name: 'Excel MIS Report Setup',
    startingPrice: '₹1,999 onwards',
    serviceQuery: 'MIS Reporting',
  },
  {
    name: 'Advanced Excel Dashboard',
    startingPrice: '₹2,999 onwards',
    serviceQuery: 'Data Analytics',
  },
  {
    name: 'Data Cleaning & Consolidation',
    startingPrice: '₹1,499 onwards',
    serviceQuery: 'Data Analytics',
  },
  {
    name: 'Excel Automation',
    startingPrice: '₹3,499 onwards',
    serviceQuery: 'Automation',
  },
  {
    name: 'VBA Automation',
    startingPrice: '₹4,999 onwards',
    serviceQuery: 'Automation',
  },
  {
    name: 'Google Sheets Automation',
    startingPrice: '₹3,999 onwards',
    serviceQuery: 'Automation',
  },
  {
    name: 'Power BI Dashboard',
    startingPrice: '₹5,999 onwards',
    serviceQuery: 'Power BI',
  },
  {
    name: 'Sales MIS System',
    startingPrice: '₹4,999 onwards',
    serviceQuery: 'MIS Reporting',
  },
  {
    name: 'Inventory MIS System',
    startingPrice: '₹5,999 onwards',
    serviceQuery: 'MIS Reporting',
  },
  {
    name: 'Custom Business Dashboard',
    startingPrice: '₹4,999 onwards',
    serviceQuery: 'Power BI',
  },
];

export const SCOPE_LIMITATIONS = {
  included: [
    'Agreed reporting deliverables',
    'Agreed data sources',
    'Scheduled reporting',
    'Standard data validation',
    'Defined dashboard maintenance, where included',
    'Defined revisions',
  ],
  notIncluded: [
    'Unlimited reports',
    'Unlimited ad-hoc analysis',
    'Unlimited data sources',
    'Full data restructuring',
    'New dashboard development',
    'Daily on-demand reporting',
    'Custom software development',
    'Unlimited revisions',
    'Full-time analyst availability',
  ],
  disclaimer:
    'All packages are based on agreed reporting requirements, data availability, workload, and reporting frequency. Additional requirements or work outside the agreed scope will be quoted separately before execution.',
};

export const PRICING_FAQS: FaqItem[] = [
  {
    question: 'Do I need to hire a full-time MIS executive?',
    answer:
      'No. DataDarpan helps businesses outsource reporting and analytics requirements without immediately hiring a dedicated MIS team.',
  },
  {
    question: 'What data do I need to provide?',
    answer:
      'You can share data from Excel files, Google Sheets, or other agreed formats. Data availability and compatibility will be evaluated during onboarding.',
  },
  {
    question: 'Can you create custom reports?',
    answer:
      'Yes. Custom reports, dashboards, automation, and analytics requirements can be discussed and quoted based on scope.',
  },
  {
    question: 'Can I upgrade my plan later?',
    answer:
      'Yes. Businesses can upgrade when their reporting and analytics requirements grow.',
  },
  {
    question: 'Are Power BI dashboards included in every plan?',
    answer:
      'No. Power BI and advanced dashboard requirements are included only when explicitly mentioned in the package or agreed separately.',
  },
  {
    question: 'Is the setup fee refundable?',
    answer:
      'Setup fees cover onboarding and initial configuration work and are non-refundable once the agreed setup work has commenced. Final terms are clearly shared before payment.',
  },
  {
    question: 'Do you offer one-time projects?',
    answer:
      'Yes. Excel dashboards, reporting systems, automation, Power BI dashboards, and custom MIS solutions are available as one-time projects.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Book an introductory consultation. We will understand your business, data, reporting requirements, and recommend the appropriate plan.',
  },
];

export const PRICING_NOTES = [
  'Initial one-time onboarding & setup fees apply separately: ₹999 (MIS Starter), ₹1,999 (MIS Growth), and ₹2,999 (MIS & BI Premium) — waived for the first 3 clients under the Founding Client Program.',
  'Annual billing saves approximately 15% compared to paying monthly across 12 months.',
  'One-time projects (Excel dashboards, VBA, Google Sheets automation, and Power BI builds) start from ₹1,499 onwards depending on scope.',
  'All subscription packages follow clearly defined deliverables, data sources, revision limits, and reporting schedules.',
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
      'Monthly plans include a clearly defined number of standardized reporting deliverables (up to 3, 5, or 8 depending on the plan), agreed data sources, scheduled reporting, standard data validation, and defined revisions per cycle. Custom add-ons and one-time projects are scoped separately.',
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

export const ENQUIRY_PLAN_OPTIONS = [
  'MIS Starter — ₹2,999/month',
  'MIS Starter — ₹30,590/year (Annual)',
  'MIS Growth — ₹5,999/month',
  'MIS Growth — ₹61,190/year (Annual)',
  'MIS & BI Premium — ₹9,999/month',
  'MIS & BI Premium — ₹101,990/year (Annual)',
  'Founding Client Program (Setup Fee Waived)',
  'One-Time Project — Custom Quote',
  'Not Sure Yet — Help Me Choose',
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
