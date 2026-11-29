// Illustrative Demo Data only — synthetic Indian SMB figures for interactive BI showcase.

export type DashboardTabKey = 'sales' | 'inventory' | 'outstanding' | 'management';

export interface SalesMonthlyRow {
  month: string;
  region: 'West' | 'North' | 'South' | 'East';
  category: 'Industrial' | 'Distribution' | 'Hardware';
  actualLakhs: number;
  targetLakhs: number;
  orders: number;
  marginPct: number;
}

export interface InventorySkuRow {
  sku: string;
  itemName: string;
  warehouse: 'Pune Hub' | 'Ahmedabad' | 'Bengaluru';
  category: string;
  stockQty: number;
  reorderLevel: number;
  stockValueLakhs: number;
  daysCover: number;
  status: 'Optimal' | 'Low Stock' | 'Slow Moving';
}

export interface OutstandingPartyRow {
  partyCode: string;
  customerGroup: string;
  segment: 'Distributor' | 'OEM' | 'Contractor';
  bucket: '0–30 Days' | '31–60 Days' | '61–90 Days' | '90+ Days';
  dueLakhs: number;
  creditLimitLakhs: number;
  overdueDays: number;
  priority: 'Normal' | 'Follow Up' | 'Escalated';
}

export interface ManagementQuarterRow {
  month: string;
  quarter: 'Q1 FY26' | 'Q2 FY26' | 'Q3 FY26' | 'Q4 FY26';
  revenueLakhs: number;
  cogsLakhs: number;
  opexLakhs: number;
  ebitdaLakhs: number;
  collectionRatePct: number;
}

export interface DepartmentKpiRow {
  department: string;
  kpi: string;
  target: string;
  actual: string;
  variance: string;
  status: 'On Track' | 'Watch' | 'Action Needed';
}

export const DEMO_SALES_DATA: SalesMonthlyRow[] = [
  { month: 'Oct', region: 'West', category: 'Industrial', actualLakhs: 48.5, targetLakhs: 46.0, orders: 142, marginPct: 24.2 },
  { month: 'Oct', region: 'North', category: 'Distribution', actualLakhs: 36.2, targetLakhs: 38.0, orders: 118, marginPct: 21.0 },
  { month: 'Oct', region: 'South', category: 'Hardware', actualLakhs: 29.8, targetLakhs: 28.0, orders: 96, marginPct: 26.5 },
  { month: 'Oct', region: 'East', category: 'Distribution', actualLakhs: 18.4, targetLakhs: 20.0, orders: 64, marginPct: 19.8 },

  { month: 'Nov', region: 'West', category: 'Industrial', actualLakhs: 54.0, targetLakhs: 50.0, orders: 158, marginPct: 24.8 },
  { month: 'Nov', region: 'North', category: 'Distribution', actualLakhs: 41.5, targetLakhs: 40.0, orders: 131, marginPct: 21.6 },
  { month: 'Nov', region: 'South', category: 'Hardware', actualLakhs: 33.4, targetLakhs: 31.0, orders: 109, marginPct: 27.1 },
  { month: 'Nov', region: 'East', category: 'Distribution', actualLakhs: 21.0, targetLakhs: 22.0, orders: 71, marginPct: 20.2 },

  { month: 'Dec', region: 'West', category: 'Industrial', actualLakhs: 59.2, targetLakhs: 55.0, orders: 171, marginPct: 25.4 },
  { month: 'Dec', region: 'North', category: 'Distribution', actualLakhs: 44.8, targetLakhs: 44.0, orders: 139, marginPct: 22.1 },
  { month: 'Dec', region: 'South', category: 'Hardware', actualLakhs: 36.9, targetLakhs: 34.0, orders: 118, marginPct: 26.8 },
  { month: 'Dec', region: 'East', category: 'Distribution', actualLakhs: 23.5, targetLakhs: 24.0, orders: 78, marginPct: 20.4 },

  { month: 'Jan', region: 'West', category: 'Industrial', actualLakhs: 52.8, targetLakhs: 54.0, orders: 149, marginPct: 24.0 },
  { month: 'Jan', region: 'North', category: 'Distribution', actualLakhs: 39.6, targetLakhs: 42.0, orders: 126, marginPct: 21.3 },
  { month: 'Jan', region: 'South', category: 'Hardware', actualLakhs: 34.2, targetLakhs: 33.0, orders: 112, marginPct: 26.9 },
  { month: 'Jan', region: 'East', category: 'Distribution', actualLakhs: 22.4, targetLakhs: 23.0, orders: 74, marginPct: 20.1 },

  { month: 'Feb', region: 'West', category: 'Industrial', actualLakhs: 61.5, targetLakhs: 58.0, orders: 179, marginPct: 25.9 },
  { month: 'Feb', region: 'North', category: 'Distribution', actualLakhs: 46.2, targetLakhs: 45.0, orders: 145, marginPct: 22.4 },
  { month: 'Feb', region: 'South', category: 'Hardware', actualLakhs: 38.6, targetLakhs: 36.0, orders: 124, marginPct: 27.4 },
  { month: 'Feb', region: 'East', category: 'Distribution', actualLakhs: 25.1, targetLakhs: 25.0, orders: 82, marginPct: 20.9 },

  { month: 'Mar', region: 'West', category: 'Industrial', actualLakhs: 68.4, targetLakhs: 64.0, orders: 196, marginPct: 26.2 },
  { month: 'Mar', region: 'North', category: 'Distribution', actualLakhs: 51.0, targetLakhs: 49.0, orders: 162, marginPct: 22.9 },
  { month: 'Mar', region: 'South', category: 'Hardware', actualLakhs: 42.3, targetLakhs: 40.0, orders: 138, marginPct: 27.8 },
  { month: 'Mar', region: 'East', category: 'Distribution', actualLakhs: 28.2, targetLakhs: 27.0, orders: 91, marginPct: 21.5 },
];

export const DEMO_INVENTORY_DATA: InventorySkuRow[] = [
  { sku: 'IND-4012', itemName: 'Hydraulic Valve Assembly 24mm', warehouse: 'Pune Hub', category: 'Mechanical', stockQty: 420, reorderLevel: 180, stockValueLakhs: 14.8, daysCover: 34, status: 'Optimal' },
  { sku: 'IND-4089', itemName: 'Precision Bearing Set 6205-ZZ', warehouse: 'Pune Hub', category: 'Components', stockQty: 95, reorderLevel: 200, stockValueLakhs: 4.1, daysCover: 9, status: 'Low Stock' },
  { sku: 'ELC-2110', itemName: '3-Phase Contactor Relay 32A', warehouse: 'Ahmedabad', category: 'Electrical', stockQty: 610, reorderLevel: 250, stockValueLakhs: 11.2, daysCover: 42, status: 'Optimal' },
  { sku: 'ELC-2145', itemName: 'Panel Surge Protector DIN-Rail', warehouse: 'Ahmedabad', category: 'Electrical', stockQty: 78, reorderLevel: 150, stockValueLakhs: 3.4, daysCover: 11, status: 'Low Stock' },
  { sku: 'FAB-8804', itemName: 'Galvanized Conduit Pipe 40mm', warehouse: 'Bengaluru', category: 'Hardware', stockQty: 1480, reorderLevel: 400, stockValueLakhs: 18.6, daysCover: 118, status: 'Slow Moving' },
  { sku: 'FAB-8832', itemName: 'SS Fastener Kit M10 Box', warehouse: 'Bengaluru', category: 'Hardware', stockQty: 890, reorderLevel: 350, stockValueLakhs: 9.5, daysCover: 38, status: 'Optimal' },
  { sku: 'IND-4190', itemName: 'Pneumatic Cylinder Bore 50mm', warehouse: 'Pune Hub', category: 'Mechanical', stockQty: 310, reorderLevel: 120, stockValueLakhs: 16.4, daysCover: 104, status: 'Slow Moving' },
  { sku: 'ELC-2208', itemName: 'Digital Temperature Controller', warehouse: 'Bengaluru', category: 'Electrical', stockQty: 54, reorderLevel: 120, stockValueLakhs: 2.9, daysCover: 8, status: 'Low Stock' },
];

export const DEMO_OUTSTANDING_DATA: OutstandingPartyRow[] = [
  { partyCode: 'AC-104', customerGroup: 'Demo Industrial Distributors (West)', segment: 'Distributor', bucket: '0–30 Days', dueLakhs: 18.4, creditLimitLakhs: 35.0, overdueDays: 0, priority: 'Normal' },
  { partyCode: 'AC-119', customerGroup: 'Demo Precision Works (North)', segment: 'OEM', bucket: '0–30 Days', dueLakhs: 14.2, creditLimitLakhs: 25.0, overdueDays: 0, priority: 'Normal' },
  { partyCode: 'AC-142', customerGroup: 'Demo Metro Hardware Traders', segment: 'Distributor', bucket: '31–60 Days', dueLakhs: 12.8, creditLimitLakhs: 20.0, overdueDays: 14, priority: 'Follow Up' },
  { partyCode: 'AC-156', customerGroup: 'Demo Turnkey Projects Co.', segment: 'Contractor', bucket: '31–60 Days', dueLakhs: 16.5, creditLimitLakhs: 22.0, overdueDays: 22, priority: 'Follow Up' },
  { partyCode: 'AC-171', customerGroup: 'Demo Southern Supply Chain', segment: 'Distributor', bucket: '61–90 Days', dueLakhs: 9.6, creditLimitLakhs: 15.0, overdueDays: 44, priority: 'Follow Up' },
  { partyCode: 'AC-188', customerGroup: 'Demo Infra Build Systems', segment: 'Contractor', bucket: '61–90 Days', dueLakhs: 11.4, creditLimitLakhs: 18.0, overdueDays: 52, priority: 'Escalated' },
  { partyCode: 'AC-203', customerGroup: 'Demo Eastern Allied Engineering', segment: 'OEM', bucket: '90+ Days', dueLakhs: 8.9, creditLimitLakhs: 12.0, overdueDays: 78, priority: 'Escalated' },
  { partyCode: 'AC-215', customerGroup: 'Demo Apex Commercial Interiors', segment: 'Contractor', bucket: '90+ Days', dueLakhs: 6.7, creditLimitLakhs: 10.0, overdueDays: 96, priority: 'Escalated' },
];

export const DEMO_MANAGEMENT_DATA: ManagementQuarterRow[] = [
  { month: 'Apr', quarter: 'Q1 FY26', revenueLakhs: 118.0, cogsLakhs: 74.2, opexLakhs: 24.8, ebitdaLakhs: 19.0, collectionRatePct: 86 },
  { month: 'May', quarter: 'Q1 FY26', revenueLakhs: 124.5, cogsLakhs: 77.6, opexLakhs: 25.4, ebitdaLakhs: 21.5, collectionRatePct: 88 },
  { month: 'Jun', quarter: 'Q1 FY26', revenueLakhs: 131.0, cogsLakhs: 81.0, opexLakhs: 26.0, ebitdaLakhs: 24.0, collectionRatePct: 89 },
  { month: 'Jul', quarter: 'Q2 FY26', revenueLakhs: 128.4, cogsLakhs: 79.8, opexLakhs: 25.9, ebitdaLakhs: 22.7, collectionRatePct: 87 },
  { month: 'Aug', quarter: 'Q2 FY26', revenueLakhs: 136.2, cogsLakhs: 83.4, opexLakhs: 26.8, ebitdaLakhs: 26.0, collectionRatePct: 90 },
  { month: 'Sep', quarter: 'Q2 FY26', revenueLakhs: 145.0, cogsLakhs: 88.2, opexLakhs: 27.6, ebitdaLakhs: 29.2, collectionRatePct: 91 },
  { month: 'Oct', quarter: 'Q3 FY26', revenueLakhs: 132.9, cogsLakhs: 81.4, opexLakhs: 26.4, ebitdaLakhs: 25.1, collectionRatePct: 88 },
  { month: 'Nov', quarter: 'Q3 FY26', revenueLakhs: 149.9, cogsLakhs: 90.8, opexLakhs: 28.1, ebitdaLakhs: 31.0, collectionRatePct: 91 },
  { month: 'Dec', quarter: 'Q3 FY26', revenueLakhs: 164.4, cogsLakhs: 98.6, opexLakhs: 29.4, ebitdaLakhs: 36.4, collectionRatePct: 93 },
  { month: 'Jan', quarter: 'Q4 FY26', revenueLakhs: 149.0, cogsLakhs: 90.4, opexLakhs: 28.0, ebitdaLakhs: 30.6, collectionRatePct: 90 },
  { month: 'Feb', quarter: 'Q4 FY26', revenueLakhs: 171.4, cogsLakhs: 102.2, opexLakhs: 30.2, ebitdaLakhs: 39.0, collectionRatePct: 92 },
  { month: 'Mar', quarter: 'Q4 FY26', revenueLakhs: 189.9, cogsLakhs: 112.1, opexLakhs: 32.0, ebitdaLakhs: 45.8, collectionRatePct: 94 },
];

export const DEMO_DEPARTMENT_KPIS: DepartmentKpiRow[] = [
  { department: 'Sales & Commercial', kpi: 'Monthly Target Attainment', target: '100.0%', actual: '104.2%', variance: '+4.2%', status: 'On Track' },
  { department: 'Inventory & Stores', kpi: 'Stock Cover Ratio', target: '≤ 45 Days', actual: '48 Days', variance: '+3 Days', status: 'Watch' },
  { department: 'Accounts Receivable', kpi: 'Overdue > 60 Days Share', target: '≤ 15.0%', actual: '22.8%', variance: '+7.8%', status: 'Action Needed' },
  { department: 'Procurement', kpi: 'On-Time Supplier Fill Rate', target: '≥ 92.0%', actual: '93.6%', variance: '+1.6%', status: 'On Track' },
  { department: 'Operations Dispatch', kpi: 'Same-Day Invoice Processing', target: '≥ 95.0%', actual: '96.4%', variance: '+1.4%', status: 'On Track' },
];
