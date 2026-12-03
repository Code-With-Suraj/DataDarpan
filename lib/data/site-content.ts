export interface ServiceItem {
  slug:
    | 'mis-reporting'
    | 'data-analytics'
    | 'business-automation'
    | 'power-bi-solutions';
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

export interface BusinessModelPillar {
  code: string;
  title: string;
  summary: string;
  items: string[];
  href: string;
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
}

export interface HybridDeliveryMethod {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  note: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  tier: 'primary' | 'additional';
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
  id: 'mis-starter' | 'mis-growth' | 'mis-bi-premium' | 'enterprise-mis';
  name: string;
  badge: string;
  audience: string;
  monthlyPriceInr: string;
  monthlyPriceNumeric: number | null;
  cadence: string;
  onboardingFeeInr: string;
  reportLimit: string;
  featured?: boolean;
  isEnterprise?: boolean;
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
  enterprise: string;
}

export interface AdditionalServiceItem {
  name: string;
  startingPrice: string;
  description: string;
  serviceQuery: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_MODEL_PILLARS: BusinessModelPillar[] = [
  {
    code: 'A',
    title: 'Managed MIS Reporting',
    summary:
      'Consistent recurring operational and financial MIS reporting delivered on your agreed schedule.',
    items: [
      'Daily, weekly, and monthly MIS reporting',
      'Sales and operational reporting',
      'Inventory and stock monitoring',
      'Purchase and outstanding reports',
      'COGS and profitability reports',
      'Management reporting',
    ],
    href: '/services/mis-reporting',
  },
  {
    code: 'B',
    title: 'Business Intelligence & Analytics',
    summary:
      'Interactive dashboards and analytical reviews that show why numbers moved and where attention is needed.',
    items: [
      'Power BI dashboards',
      'Sales trend analysis',
      'Inventory movement analysis',
      'Business performance monitoring',
      'KPI and variance analysis',
      'Management insights',
    ],
    href: '/services/power-bi-solutions',
  },
  {
    code: 'C',
    title: 'Data & Workflow Automation',
    summary:
      'Repeatable spreadsheet and extraction workflows that eliminate manual copy-paste reporting delays.',
    items: [
      'Tally and ERP data extraction workflows',
      'Excel VBA automation',
      'Power Query automation',
      'Google Sheets and Apps Script',
      'Automated report generation',
      'Data consolidation and validation',
    ],
    href: '/services/business-automation',
  },
  {
    code: 'D',
    title: 'MIS Consulting & Implementation',
    summary:
      'Structured assessment, KPI design, and reporting system setup tailored to Indian SMB operations.',
    items: [
      'Existing MIS process assessment',
      'Reporting system development',
      'KPI framework implementation',
      'Data structure standardization',
      'On-site business process assessment',
      'MIS department setup and consulting',
    ],
    href: '/contact?plan=MIS%20Health%20Check%20%26%20Process%20Assessment&service=Multiple%20Services#enquiry-form',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: 'mis-reporting',
    title: 'MIS Reporting',
    shortTitle: 'MIS Reporting',
    category: 'Managed Reporting',
    keyMessage:
      'Get accurate, timely and organized business reports without maintaining an in-house MIS team.',
    description:
      'Professional outsourced MIS reporting services that help businesses monitor their daily operations, sales, inventory, COGS and financial performance.',
    heroSummary:
      'We act as your dedicated external MIS desk — collecting raw operational files from Tally, ERP, billing, store, and field teams, reconciling discrepancies, and delivering structured management reports on a reliable schedule.',
    topCapabilities: [
      'Daily, Weekly & Monthly Sales & Operational MIS',
      'Inventory, Purchase, COGS & Outstanding Reports',
      'Structured Management Information Packs',
    ],
    services: [
      'Daily Sales MIS',
      'Weekly Business Reports',
      'Monthly Management Reports',
      'Inventory & Stock Monitoring MIS',
      'Purchase MIS',
      'Outstanding & Ageing Reports',
      'COGS & Profitability Reports',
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
          'Align sales billing, stock registers, supplier purchases, COGS, and payment collections into one reconciled management pack.',
      },
      {
        title: 'Human-Verified Data Accuracy',
        detail:
          'Every report undergoes transaction-total validation, balance reconciliation, and human quality review before distribution to leadership.',
      },
    ],
    deliverables: [
      'Standardized Excel or Google Sheets MIS pack tailored to your chart of accounts and operations',
      'Scheduled daily, weekly, or monthly refresh cadence defined in the service scope',
      'Receivables ageing, stock movement, COGS, and branch or salesperson summary schedules',
      'Executive summary commentary highlighting operational exceptions and follow-ups',
    ],
    idealFor: [
      'Manufacturers tracking production, raw material consumption, and COGS',
      'Wholesalers and distributors managing territory sales, stock ageing, and party outstanding',
      'Growing Indian businesses without a dedicated full-time MIS department',
    ],
    seoTitle: 'Outsourced MIS Reporting Services in India | DataDarpan',
    seoDescription:
      'Professional outsourced MIS reporting services for Indian manufacturers, distributors, and SMBs: daily sales MIS, inventory MIS, COGS reports, outstanding tracking, and management packs.',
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
      'Numbers in spreadsheets rarely explain the root cause on their own. Our analysts examine trends across products, customers, regions, margins, COGS, and working capital so management sees what drives profitability and where leakage occurs.',
    topCapabilities: [
      'Sales Trend & Profitability Analysis',
      'Inventory Movement & Customer Analysis',
      'Variance Analysis & KPI Monitoring',
    ],
    services: [
      'Business Performance Analysis',
      'Sales Trend Analysis',
      'Inventory Movement Analysis',
      'Customer & Territory Analysis',
      'Profitability & COGS Analysis',
      'Variance Analysis',
      'KPI Monitoring',
      'Management Insights',
    ],
    outcomes: [
      {
        title: 'Clear Margin & Cost Visibility',
        detail:
          'Identify which SKUs, plants, branches, or client segments generate healthy margins and which quietly erode profitability.',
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
    seoTitle: 'Business Data Analytics Services for Indian SMBs | DataDarpan',
    seoDescription:
      'Turn raw Tally, ERP, and Excel records into management insights with sales trend analysis, profitability analysis, inventory analytics, variance analysis, and KPI monitoring.',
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
      'Eliminate repetitive reporting work through customized Tally/ERP extraction workflows, Excel VBA, Power Query, and Google Apps Script automation.',
    heroSummary:
      'If your team spends hours every week copying rows between Excel workbooks, cleaning Tally or ERP exports, or manually emailing summary tables, we design reliable Excel VBA, Power Query, Google Sheets, and Google Apps Script workflows that do the heavy lifting cleanly.',
    topCapabilities: [
      'Tally & ERP Data Extraction Workflows',
      'Excel VBA & Power Query Automation',
      'Google Sheets & Google Apps Script Workflows',
    ],
    services: [
      'Tally & ERP Data Extraction Workflows',
      'Excel VBA Automation',
      'Power Query Automation',
      'Google Sheets Automation',
      'Google Apps Script',
      'Automated Report Generation',
      'Data Consolidation & Validation',
      'Automated Email Reporting',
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
          'Merge branch sheets, Tally/ERP exports, and sales logs into a clean master dataset with one click or a scheduled trigger.',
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
      'Multi-location teams consolidating branch sheets and ERP extracts every week',
      'Organizations seeking practical workflow automation without expensive ERP overhauls',
    ],
    seoTitle: 'Excel MIS Automation, VBA & Google Apps Script Services | DataDarpan',
    seoDescription:
      'Automate recurring MIS reports with Tally/ERP extraction workflows, Excel VBA automation, Power Query, Google Sheets automation, and Google Apps Script.',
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
      'Transform business information into interactive Power BI dashboards and management reporting systems.',
    heroSummary:
      'We architect clean Power BI data models and executive dashboards that connect your accounting, sales, stock, and operations data — letting directors filter by plant, branch, month, category, or salesperson in seconds.',
    topCapabilities: [
      'Executive, Sales & Financial Power BI Dashboards',
      'Manufacturing, Inventory & KPI Monitoring Systems',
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
          'Move seamlessly from a company-wide executive scorecard down to individual plants, branches, product lines, or customer accounts.',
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
      'Structured data model connecting Excel, CSV, Google Sheets, Tally exports, or ERP/SQL sources',
      'Custom KPI scorecards, trend charts, ageing visuals, and drill-through detail pages',
      'Scheduled refresh setup guidance and management walkthrough session',
    ],
    idealFor: [
      'Leadership teams outgrowing static PDF and multi-tab Excel summaries',
      'Manufacturers and distributors needing unified sales, production, inventory, and financial visibility',
      'Businesses ready for interactive self-serve filtering during management reviews',
    ],
    seoTitle: 'Power BI Dashboard Services & Business Intelligence India | DataDarpan',
    seoDescription:
      'Custom Power BI dashboard services for Indian businesses: executive scorecards, manufacturing & sales analytics, inventory dashboards, financial views, and BI data modeling.',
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
      'We consolidate Tally/ERP exports, branch sheets, and operational logs into one clean reporting model.',
  },
  {
    number: '03',
    problem: 'Inventory and production visibility is limited.',
    solution:
      'Dedicated Manufacturing and Inventory MIS track stock ageing, raw material consumption, fast/slow movers, and reorder thresholds.',
  },
  {
    number: '04',
    problem: 'Management reports are delayed.',
    solution:
      'Agreed daily, weekly, and monthly reporting calendars ensure leadership receives verified figures on time.',
  },
  {
    number: '05',
    problem: 'Performance insights are difficult to obtain.',
    solution:
      'Visual KPI scorecards and variance analysis highlight what changed and where management attention is needed.',
  },
  {
    number: '06',
    problem: 'Dependency on a single reporting employee creates risk.',
    solution:
      'A standardized external MIS function with documented workflows ensures reporting continuity without hiring overhead.',
  },
];

export const HOW_IT_WORKS_STEPS: WorkflowStage[] = [
  {
    step: '01',
    title: 'Business Discovery',
    description:
      "Understand the client's business, existing systems, reporting requirements, and management expectations.",
  },
  {
    step: '02',
    title: 'Process Assessment',
    description:
      'Review current reporting workflows, data availability, and operational challenges. Arrange an on-site visit when required.',
  },
  {
    step: '03',
    title: 'Data Collection',
    description:
      'Collect data through authorized Tally/ERP exports, Excel files, Google Sheets, shared Drive folders, or approved integrations.',
  },
  {
    step: '04',
    title: 'Data Organization',
    description:
      'Clean, standardize, consolidate, and map business data into structured reporting formats.',
  },
  {
    step: '05',
    title: 'Reporting Automation',
    description:
      'Develop repeatable reporting workflows using Excel, Power Query, VBA, Google Apps Script, and Power BI.',
  },
  {
    step: '06',
    title: 'Quality Verification',
    description:
      'Validate transaction totals, reconcile balances, inspect anomalies, and perform quality checks before report delivery.',
  },
  {
    step: '07',
    title: 'MIS Report Delivery',
    description:
      'Deliver agreed daily, weekly, and monthly reports through email, secure shared links, or interactive dashboards.',
  },
  {
    step: '08',
    title: 'Management Insights',
    description:
      'Highlight business performance, significant variances, unusual trends, and areas requiring management attention.',
  },
];

export const HYBRID_DELIVERY_METHODS: HybridDeliveryMethod[] = [
  {
    id: 'remote-mis-operations',
    title: 'Remote MIS Operations',
    subtitle: 'Day-to-day managed execution across India',
    items: [
      'Regular data collection',
      'Report preparation and verification',
      'Dashboard management',
      'Scheduled reporting',
      'Online client communication',
    ],
    note: 'Core engine of all recurring monthly MIS plans.',
  },
  {
    id: 'onsite-mis-assessment',
    title: 'On-site MIS Assessment',
    subtitle: 'Structured ground-level workflow discovery',
    items: [
      'Initial process assessment',
      'Understanding existing business operations',
      'Data flow and reporting structure review',
      'MIS process restructuring',
      'On-site implementation support when required',
    ],
    note: 'Scoped and charged separately as needed (indicatively from ₹5,000/day + travel).',
  },
  {
    id: 'management-review-consulting',
    title: 'Management Review & Consulting',
    subtitle: 'Decision-focused leadership reviews',
    items: [
      'Online performance review',
      'Management reporting discussions',
      'KPI monitoring',
      'Business performance insights',
      'On-site reviews as separately agreed',
    ],
    note: 'Aligns operational figures with promoter and director priorities.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    tier: 'primary',
    subtitle: 'Production MIS, COGS, raw material consumption & plant stock',
    summary:
      'Specialized operational and financial MIS for Indian manufacturers monitoring plant-wise production output, raw material consumption, COGS, rejection and wastage, and production vs. dispatch performance.',
    imageKey: 'manufacturing',
    imageAlt:
      'Indian manufacturing facility floor with organized production lines monitored through manufacturing MIS reports',
    challenges: [
      'Disconnected production logs, store registers, and Tally/ERP billing sheets',
      'Delayed visibility into raw material consumption variances and plant-wise stock',
      'Limited tracking of rejection, wastage, and true job-level COGS',
    ],
    reportingUseCases: [
      'Production MIS',
      'Raw material consumption',
      'COGS analysis',
      'Rejection and wastage',
      'Plant-wise stock',
      'Production vs dispatch',
    ],
    keyDashboards: [
      'Production vs Dispatch View',
      'Raw Material & COGS Analysis',
      'Plant Stock & Wastage Scorecard',
    ],
  },
  {
    id: 'wholesale-distribution',
    name: 'Wholesale & Distribution',
    tier: 'primary',
    subtitle: 'Territory sales, party ageing, stock ageing & purchase analysis',
    summary:
      'Specialized MIS for Indian wholesalers, stockists, and distributors tracking salesperson-wise billing, party-wise outstanding, stock ageing, fast/slow-moving SKUs, and territory performance.',
    imageKey: 'wholesale',
    imageAlt:
      'Indian wholesale distribution warehouse operations tracked with inventory MIS reporting and stock ageing dashboards',
    challenges: [
      'Party-wise receivables slipping past 60 and 90 days across dealer accounts',
      'Working capital locked in slow-moving or ageing warehouse stock',
      'Manual compilation of salesperson-wise and territory performance targets',
    ],
    reportingUseCases: [
      'Salesperson-wise sales',
      'Party-wise outstanding',
      'Stock ageing',
      'Fast/slow-moving inventory',
      'Purchase analysis',
      'Territory performance',
    ],
    keyDashboards: [
      'Party Outstanding & Ageing Monitor',
      'Stock Ageing & Fast/Slow Movers',
      'Salesperson & Territory Tracker',
    ],
  },
  {
    id: 'construction-interior',
    name: 'Construction & Interior',
    tier: 'additional',
    subtitle: 'Site-wise costing, BOQ tracking & contractor billing',
    summary:
      'Project-level MIS built for contractors, builders, and turnkey interior firms tracking multiple active sites, vendor bills, and budget variances.',
    imageKey: 'construction',
    imageAlt:
      'Commercial construction and interior project site managed through site costing and BOQ variance MIS reports',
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
    keyDashboards: [
      'Site Profitability Scorecard',
      'BOQ Variance Tracker',
      'Project Cash Flow Summary',
    ],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    tier: 'additional',
    subtitle: 'Multi-store POS, marketplace reconciliation & stock turn',
    summary:
      'Unified reporting across physical outlets and online channels so retail founders track sell-through, returns, category margins, and store stock health.',
    imageKey: 'retail',
    imageAlt:
      'Indian retail and e-commerce fulfillment operations monitored through omnichannel sales and stock turn MIS',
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
    keyDashboards: [
      'Omnichannel Sales Mix',
      'Category Stock Cover',
      'Store Comparison Matrix',
    ],
  },
  {
    id: 'logistics-transportation',
    name: 'Logistics & Transportation',
    tier: 'additional',
    subtitle: 'Fleet utilization, trip profitability & freight billing',
    summary:
      'Operational reporting for fleet owners, 3PL operators, and transport businesses monitoring route economics, fuel expenses, POD turnaround, and receivables.',
    imageKey: 'logistics',
    imageAlt:
      'Commercial freight logistics and transportation hub tracked through fleet utilization and trip profitability MIS',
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
    keyDashboards: [
      'Trip Profitability Dashboard',
      'Fleet Utilization Monitor',
      'Freight Receivables Tracker',
    ],
  },
];

export const PRICING_VALUE_POINTS = [
  'No need to recruit a full-time MIS team',
  'Predictable monthly reporting costs',
  'Standardized and automated reporting',
  'Human-verified data accuracy',
  'Industry-oriented reporting formats',
  'Flexible remote and on-site support',
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'mis-starter',
    name: 'MIS Starter',
    badge: 'ENTRY PLAN',
    audience: 'For small businesses that need structured business reporting',
    monthlyPriceInr: '₹4,999',
    monthlyPriceNumeric: 4999,
    cadence: '/month',
    onboardingFeeInr: '₹1,999',
    reportLimit: 'Up to 3 standardized reporting deliverables',
    summary:
      'For small businesses that need structured business reporting without building an internal MIS desk.',
    features: [
      'Up to 3 standardized reporting deliverables',
      'Monthly MIS reporting',
      'One agreed data source',
      'Basic Excel reporting',
      'Sales, expense, or stock summaries',
      'Basic charts and KPIs',
      'Monthly management summary',
      'One revision per reporting cycle',
      'Email or WhatsApp report delivery',
    ],
    idealFor:
      'Small businesses, traders, and growing teams moving from ad-hoc files to structured monthly MIS.',
    ctaLabel: 'Book Free MIS Consultation',
    serviceQuery: 'MIS Reporting',
    cadenceQuery: 'Monthly Management Reporting',
  },
  {
    id: 'mis-growth',
    name: 'MIS Growth',
    badge: 'RECOMMENDED',
    audience: 'For growing manufacturers, distributors, and wholesalers',
    monthlyPriceInr: '₹9,999',
    monthlyPriceNumeric: 9999,
    cadence: '/month',
    onboardingFeeInr: '₹4,999',
    reportLimit: 'Up to 5 reporting deliverables',
    featured: true,
    summary:
      'For growing manufacturers, distributors, and wholesalers that need weekly operational visibility and structured KPIs.',
    features: [
      'Up to 5 reporting deliverables',
      'Weekly MIS reporting',
      'Up to 2 agreed data sources',
      'Sales and inventory analysis',
      'KPI dashboard',
      'Monthly trend and variance analysis',
      'Business performance summary',
      'Two revisions per reporting cycle',
      'Scheduled management reporting',
    ],
    idealFor:
      'Growing manufacturers, distributors, and wholesalers tracking weekly sales, stock, and outstanding performance.',
    ctaLabel: 'Choose MIS Growth',
    serviceQuery: 'Multiple Services',
    cadenceQuery: 'Weekly & Monthly MIS',
  },
  {
    id: 'mis-bi-premium',
    name: 'MIS & BI Premium',
    badge: 'ADVANCED BI',
    audience:
      'For established businesses requiring advanced analytics and management visibility',
    monthlyPriceInr: '₹19,999',
    monthlyPriceNumeric: 19999,
    cadence: '/month',
    onboardingFeeInr: '₹9,999 onwards',
    reportLimit: 'Up to 8 reporting deliverables',
    summary:
      'For established businesses requiring daily/weekly reporting cycles, interactive Power BI dashboards, and deeper insights.',
    features: [
      'Up to 8 reporting deliverables',
      'Daily/weekly agreed reporting cycles',
      'Up to 3 agreed data sources',
      'Advanced sales and inventory analytics',
      'Interactive Power BI dashboards',
      'KPI and variance analysis',
      'Monthly management insights',
      'Priority support during defined business hours',
      'Agreed management review meetings',
    ],
    idealFor:
      'Established multi-department businesses and management teams adopting interactive Power BI reporting.',
    ctaLabel: 'Book Free MIS Consultation',
    serviceQuery: 'Power BI',
    cadenceQuery: 'Daily + Weekly + Monthly MIS',
  },
  {
    id: 'enterprise-mis',
    name: 'Enterprise MIS',
    badge: 'CUSTOM SCOPE',
    audience:
      'For multi-branch businesses, manufacturing plants, and complex ERP reporting',
    monthlyPriceInr: 'Custom Quotation',
    monthlyPriceNumeric: null,
    cadence: '',
    onboardingFeeInr: 'Scoped per requirement',
    reportLimit: 'Multi-location & custom reporting architecture',
    isEnterprise: true,
    summary:
      'For businesses with multiple branches, manufacturing plants, complex ERP systems, and high-volume reporting requirements.',
    features: [
      'Dedicated MIS resource allocation',
      'Multiple data sources and integrations',
      'Multi-location MIS',
      'Advanced BI architecture',
      'Custom reporting workflows',
      'Dedicated management reporting',
      'On-site MIS support',
      'Customized SLA and service scope',
    ],
    idealFor:
      'Multi-plant manufacturers, large regional distributors, and enterprises needing customized SLAs and on-site coordination.',
    ctaLabel: 'Discuss Enterprise Requirements',
    serviceQuery: 'Multiple Services',
    cadenceQuery: 'Daily + Weekly + Monthly MIS',
  },
];

export const SETUP_FEES_CONFIG = {
  heading: 'One-Time Onboarding & Process Setup',
  tiers: [
    { plan: 'MIS Starter', fee: '₹1,999' },
    { plan: 'MIS Growth', fee: '₹4,999' },
    { plan: 'MIS & BI Premium', fee: '₹9,999 onwards' },
    { plan: 'Enterprise MIS', fee: 'Custom Scope' },
  ],
  inclusions: [
    'Initial business discovery & data-structure review',
    'Reporting format & standardized template setup',
    'KPI definitions & master mapping alignment',
    'Initial dashboard or workbook configuration',
    'Data collection workflow & basic validation checks',
  ],
  note: 'Onboarding is charged separately from recurring monthly retainers. Tally/ERP integration projects, complex historical data cleaning, custom automation, and on-site visits are scoped and quoted separately.',
};

export const PRICING_COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Reporting deliverables',
    starter: 'Up to 3',
    growth: 'Up to 5',
    premium: 'Up to 8',
    enterprise: 'Custom scope',
  },
  {
    feature: 'Reporting cadence',
    starter: 'Monthly',
    growth: 'Weekly',
    premium: 'Daily / weekly (agreed)',
    enterprise: 'Custom SLA',
  },
  {
    feature: 'Agreed data sources',
    starter: '1 source',
    growth: 'Up to 2 sources',
    premium: 'Up to 3 sources',
    enterprise: 'Multiple sources & ERPs',
  },
  {
    feature: 'Reporting & BI format',
    starter: 'Basic Excel reporting',
    growth: 'Excel / KPI dashboard',
    premium: 'Interactive Power BI + MIS',
    enterprise: 'Advanced BI architecture',
  },
  {
    feature: 'Sales & inventory analytics',
    starter: 'Core summaries',
    growth: 'Sales & inventory analysis',
    premium: 'Advanced analytics',
    enterprise: 'Multi-location & plant MIS',
  },
  {
    feature: 'Trend & variance analysis',
    starter: 'Basic charts & KPIs',
    growth: 'Monthly trend & variance',
    premium: 'KPI & variance + insights',
    enterprise: 'Dedicated management insights',
  },
  {
    feature: 'Revisions per cycle',
    starter: '1 revision',
    growth: '2 revisions',
    premium: 'Within agreed scope',
    enterprise: 'Customized SLA',
  },
  {
    feature: 'Management reviews',
    starter: 'Monthly written summary',
    growth: 'Scheduled reporting summary',
    premium: 'Agreed review meetings',
    enterprise: 'Dedicated management reviews',
  },
  {
    feature: 'On-site MIS support',
    starter: 'Separately scoped',
    growth: 'Separately scoped',
    premium: 'Separately scoped',
    enterprise: 'Included per SOW',
  },
  {
    feature: 'Suggested onboarding',
    starter: '₹1,999',
    growth: '₹4,999',
    premium: '₹9,999 onwards',
    enterprise: 'Custom quotation',
  },
];

export const ADDITIONAL_SERVICES: AdditionalServiceItem[] = [
  {
    name: 'Tally / ERP Integration Setup',
    startingPrice: '₹5,000',
    description:
      'Authorized extraction pipelines and standardized templates connecting Tally, Busy, Marg, or ERP exports to your MIS layer.',
    serviceQuery: 'Automation',
  },
  {
    name: 'Advanced Power BI Dashboard',
    startingPrice: '₹10,000',
    description:
      'Standalone star-schema data model and interactive management dashboard built around your sales, stock, COGS, or finance KPIs.',
    serviceQuery: 'Power BI',
  },
  {
    name: 'Excel / VBA Automation',
    startingPrice: '₹3,000',
    description:
      'Custom Excel macros, Power Query consolidation, and validation workflows to eliminate repetitive manual formatting.',
    serviceQuery: 'Automation',
  },
  {
    name: 'Google Apps Script Automation',
    startingPrice: '₹5,000',
    description:
      'Automated Google Sheets consolidation, exception alerts, and scheduled email/PDF report distribution.',
    serviceQuery: 'Automation',
  },
  {
    name: 'On-site MIS Assessment',
    startingPrice: '₹5,000/day',
    description:
      'On-location operational walkthrough, data-flow mapping, and MIS restructuring blueprint (travel expenses scoped separately).',
    serviceQuery: 'MIS Reporting',
  },
  {
    name: 'Historical Data Restructuring',
    startingPrice: 'Custom Quote',
    description:
      'Multi-month or multi-year ledger cleanup, SKU/party master standardization, and legacy spreadsheet consolidation.',
    serviceQuery: 'Data Analytics',
  },
];

export const PRICING_RULES = [
  'GST extra where applicable.',
  'Onboarding is charged separately.',
  'Tally/ERP integration projects are separately quoted.',
  'Complex historical data cleaning is separately quoted.',
  'Custom automation and advanced development are separately quoted.',
  'On-site visits and travel expenses are separately scoped.',
  'Reports and revisions are limited to the agreed package scope.',
  'Final pricing depends on data volume, complexity, reporting frequency, and required resources.',
];

export const SCOPE_LIMITATIONS = {
  included: [
    'Agreed reporting deliverables within plan cap',
    'Agreed data sources and standardized templates',
    'Scheduled daily, weekly, or monthly reporting per plan',
    'Transaction-total validation and human quality checks',
    'Defined dashboard maintenance where included in package',
    'Defined revisions per reporting cycle',
  ],
  notIncluded: [
    'Unlimited reports or unlimited customization',
    'Unlimited ad-hoc analysis outside agreed scope',
    'Tally/ERP integration development inside base retainer',
    'Complex historical data restructuring',
    'Custom software or ERP replacement development',
    'Unlimited on-site visits or absorbed travel costs',
    'Unlimited revisions',
    'Full-time dedicated single-client employee availability (unless contracted under Enterprise MIS)',
  ],
  disclaimer:
    'All packages are based on agreed reporting deliverables, data volume, complexity, reporting frequency, and required resources. Additional requirements or work outside the agreed scope will be quoted separately before execution.',
};

export const WHY_DATADARPAN_POINTS = [
  {
    title: 'No need to recruit a full-time MIS team',
    description:
      'Avoid months of hiring, training, and payroll overhead—and remove the operational disruption caused when a single internal reporting employee resigns.',
  },
  {
    title: 'Predictable monthly reporting costs',
    description:
      'Operate on clearly scoped monthly retainers or defined project quotations with upfront clarity on deliverables, onboarding, and add-ons.',
  },
  {
    title: 'Standardized and automated reporting',
    description:
      'We build repeatable Excel, Power Query, VBA, Google Apps Script, and Power BI workflows instead of fragile ad-hoc manual sheets.',
  },
  {
    title: 'Human-verified data accuracy',
    description:
      'Automation speeds up compilation, while our MIS specialists validate transaction totals, reconcile balances, and flag anomalies before delivery.',
  },
  {
    title: 'Industry-oriented reporting formats',
    description:
      'Templates and KPI definitions are shaped around Indian manufacturing, wholesale, distribution, and multi-branch SMB realities.',
  },
  {
    title: 'Management-ready business insights',
    description:
      'Leadership receives concise variance commentary and exception highlights alongside structured tables so reviews focus on decisions.',
  },
  {
    title: 'Flexible remote and on-site support',
    description:
      'Combine dependable pan-India remote MIS operations with structured on-site process assessments and consulting whenever required.',
  },
  {
    title: 'Scalable reporting operations',
    description:
      'Start with monthly foundational MIS and expand cleanly into weekly analytics, Power BI dashboards, or multi-location Enterprise MIS as volume grows.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is outsourced MIS reporting?',
    answer:
      'Outsourced MIS (Management Information System) reporting means partnering with a specialized external MIS function like DataDarpan to collect, organize, validate, and deliver your recurring management reports—such as sales, inventory, purchase, COGS, and outstanding summaries—on an agreed schedule without building an internal MIS department from scratch.',
  },
  {
    question: 'How does DataDarpan work with our existing Tally or ERP?',
    answer:
      'DataDarpan does not replace Tally, Busy, Marg ERP, Zoho Books, or your existing accounting software. Those systems remain your core transaction data sources. We work with authorized exports, standardized templates, or separately scoped extraction workflows to convert your existing operational data into organized management reports and dashboards.',
  },
  {
    question: 'Do we need to hire an MIS employee?',
    answer:
      'No. DataDarpan functions as your external MIS & Business Intelligence department so growing businesses can maintain structured reporting, automation, and management insights without recruiting, training, or depending on a single full-time internal MIS executive.',
  },
  {
    question: 'How do we share our business data?',
    answer:
      'Depending on your comfort and internal workflow, data can be shared through authorized Tally/ERP exports, Excel workbooks, Google Sheets, access-controlled shared Google Drive folders, or approved integrations defined during onboarding.',
  },
  {
    question: 'Does DataDarpan provide daily MIS reporting?',
    answer:
      'Yes, daily reporting cycles can be structured under MIS & BI Premium (within agreed daily/weekly deliverables) or Enterprise MIS, subject to timely daily data submission and clearly defined scope.',
  },
  {
    question: 'Can you visit our office?',
    answer:
      'Yes. While ongoing MIS operations are delivered remotely across India, we offer structured on-site MIS assessments, workflow reviews, and management review visits where required. On-site visits (indicatively starting at ₹5,000/day) and travel expenses are scoped and charged separately.',
  },
  {
    question: 'What happens if our data is unstructured?',
    answer:
      'During Business Discovery and Process Assessment, we evaluate your existing files and master lists. Basic format standardization is covered in onboarding, while complex multi-month historical data restructuring or heavy cleanup is quoted transparently as a separate one-time project before recurring reporting begins.',
  },
  {
    question: 'Are Tally/ERP integrations included in monthly plans?',
    answer:
      'Monthly subscription plans cover recurring reporting using agreed data exports and standardized inputs. Dedicated Tally/ERP extraction setups, custom connectors, or automated integration pipelines are quoted separately (starting from ₹5,000 depending on scope).',
  },
  {
    question: 'Can you build customized Power BI dashboards?',
    answer:
      'Yes. Interactive Power BI dashboards are included within defined scope in MIS & BI Premium and Enterprise MIS, and can also be commissioned independently as a one-time project (starting from ₹10,000 depending on data sources and modeling complexity).',
  },
  {
    question: 'How do you protect confidential business data?',
    answer:
      'All client business data remains the sole property of the client. We restrict access to authorized personnel on a need-to-know basis, keep client workspaces logically separated, never use client data in public portfolios without written permission, and execute mutual Non-Disclosure Agreements (NDAs) where requested.',
  },
  {
    question: 'What is included in onboarding?',
    answer:
      'One-time onboarding covers initial business discovery, data-structure review, KPI definitions, reporting format setup, initial dashboard or workbook configuration, and basic data validation so recurring cycles run smoothly from day one.',
  },
  {
    question: 'Can we upgrade our package as our business grows?',
    answer:
      'Yes. Many businesses begin with MIS Starter or MIS Growth and step up to MIS & BI Premium or Enterprise MIS as transaction volume, branch count, data sources, and Power BI requirements expand.',
  },
];

export const PRICING_FAQS: FaqItem[] = FAQ_ITEMS;

export const ENQUIRY_PLAN_OPTIONS = [
  'Free MIS Health Check (Initial Discovery & Assessment)',
  'MIS Starter — ₹4,999/month (Onboarding ₹1,999)',
  'MIS Growth — ₹9,999/month (Recommended · Onboarding ₹4,999)',
  'MIS & BI Premium — ₹19,999/month (Onboarding ₹9,999 onwards)',
  'Enterprise MIS — Custom Quotation',
  'Additional Service — Tally / ERP Integration Setup (₹5,000+)',
  'Additional Service — Advanced Power BI Dashboard (₹10,000+)',
  'Additional Service — Excel / VBA Automation (₹3,000+)',
  'Additional Service — Google Apps Script Automation (₹5,000+)',
  'Additional Service — On-site MIS Assessment (₹5,000/day)',
  'Additional Service — Historical Data Restructuring (Custom Quote)',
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
  'One-Time Automation / Dashboard / Assessment',
  'Enterprise Multi-Location MIS',
  'Not Sure Yet — Need Guidance',
];
