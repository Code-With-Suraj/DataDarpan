'use client';

import { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  Package,
  Clock,
  LayoutDashboard,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  DEMO_SALES_DATA,
  DEMO_INVENTORY_DATA,
  DEMO_OUTSTANDING_DATA,
  DEMO_MANAGEMENT_DATA,
  DEMO_DEPARTMENT_KPIS,
  type DashboardTabKey,
} from '@/lib/data/demo-dashboards';

interface SampleDashboardsProps {
  defaultTab?: DashboardTabKey;
}

const TABS: Array<{
  key: DashboardTabKey;
  label: string;
  shortLabel: string;
  icon: typeof TrendingUp;
}> = [
  { key: 'sales', label: 'Sales Dashboard', shortLabel: 'Sales', icon: TrendingUp },
  { key: 'inventory', label: 'Inventory Dashboard', shortLabel: 'Inventory', icon: Package },
  { key: 'outstanding', label: 'Outstanding Dashboard', shortLabel: 'Outstanding', icon: Clock },
  { key: 'management', label: 'Management Dashboard', shortLabel: 'Management', icon: LayoutDashboard },
];

export function SampleDashboards({ defaultTab = 'sales' }: SampleDashboardsProps) {
  const [activeTab, setActiveTab] = useState<DashboardTabKey>(defaultTab);

  // Sales filters
  const [salesRegion, setSalesRegion] = useState<string>('All');
  const [salesCategory, setSalesCategory] = useState<string>('All');

  // Inventory filters
  const [warehouseFilter, setWarehouseFilter] = useState<string>('All');
  const [stockStatusFilter, setStockStatusFilter] = useState<string>('All');
  const [skuSearch, setSkuSearch] = useState<string>('');

  // Outstanding filters
  const [segmentFilter, setSegmentFilter] = useState<string>('All');
  const [bucketFilter, setBucketFilter] = useState<string>('All');

  // Management filters
  const [quarterFilter, setQuarterFilter] = useState<string>('All');

  // --- Derived Sales Data ---
  const filteredSales = useMemo(() => {
    return DEMO_SALES_DATA.filter((row) => {
      const regionMatch = salesRegion === 'All' || row.region === salesRegion;
      const catMatch = salesCategory === 'All' || row.category === salesCategory;
      return regionMatch && catMatch;
    });
  }, [salesRegion, salesCategory]);

  const salesByMonth = useMemo(() => {
    const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return months.map((m) => {
      const rows = filteredSales.filter((r) => r.month === m);
      const actual = Number(rows.reduce((sum, r) => sum + r.actualLakhs, 0).toFixed(1));
      const target = Number(rows.reduce((sum, r) => sum + r.targetLakhs, 0).toFixed(1));
      return { month: m, Actual: actual, Target: target };
    });
  }, [filteredSales]);

  const salesSummary = useMemo(() => {
    const actual = filteredSales.reduce((s, r) => s + r.actualLakhs, 0);
    const target = filteredSales.reduce((s, r) => s + r.targetLakhs, 0);
    const orders = filteredSales.reduce((s, r) => s + r.orders, 0);
    const avgMargin =
      filteredSales.length > 0
        ? filteredSales.reduce((s, r) => s + r.marginPct, 0) / filteredSales.length
        : 0;
    const attainment = target > 0 ? (actual / target) * 100 : 0;
    return { actual, target, orders, avgMargin, attainment };
  }, [filteredSales]);

  const salesRegionBreakdown = useMemo(() => {
    const map = new Map<
      string,
      { region: string; actual: number; target: number; orders: number }
    >();
    for (const row of filteredSales) {
      const curr = map.get(row.region) ?? {
        region: row.region,
        actual: 0,
        target: 0,
        orders: 0,
      };
      curr.actual += row.actualLakhs;
      curr.target += row.targetLakhs;
      curr.orders += row.orders;
      map.set(row.region, curr);
    }
    return Array.from(map.values());
  }, [filteredSales]);

  // --- Derived Inventory Data ---
  const filteredInventory = useMemo(() => {
    const q = skuSearch.trim().toLowerCase();
    return DEMO_INVENTORY_DATA.filter((row) => {
      const whMatch = warehouseFilter === 'All' || row.warehouse === warehouseFilter;
      const stMatch = stockStatusFilter === 'All' || row.status === stockStatusFilter;
      const qMatch =
        !q ||
        row.sku.toLowerCase().includes(q) ||
        row.itemName.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q);
      return whMatch && stMatch && qMatch;
    });
  }, [warehouseFilter, stockStatusFilter, skuSearch]);

  const inventoryByWarehouse = useMemo(() => {
    const warehouses = ['Pune Hub', 'Ahmedabad', 'Bengaluru'];
    return warehouses.map((wh) => {
      const rows = filteredInventory.filter((r) => r.warehouse === wh);
      return {
        warehouse: wh,
        'Stock Value (₹L)': Number(
          rows.reduce((sum, r) => sum + r.stockValueLakhs, 0).toFixed(1)
        ),
        'SKU Count': rows.length,
      };
    });
  }, [filteredInventory]);

  const inventorySummary = useMemo(() => {
    const totalValue = filteredInventory.reduce((s, r) => s + r.stockValueLakhs, 0);
    const lowStock = filteredInventory.filter((r) => r.status === 'Low Stock').length;
    const slowMoving = filteredInventory.filter((r) => r.status === 'Slow Moving').length;
    const avgCover =
      filteredInventory.length > 0
        ? Math.round(
            filteredInventory.reduce((s, r) => s + r.daysCover, 0) /
              filteredInventory.length
          )
        : 0;
    return { totalValue, lowStock, slowMoving, avgCover };
  }, [filteredInventory]);

  // --- Derived Outstanding Data ---
  const filteredOutstanding = useMemo(() => {
    return DEMO_OUTSTANDING_DATA.filter((row) => {
      const segMatch = segmentFilter === 'All' || row.segment === segmentFilter;
      const bktMatch = bucketFilter === 'All' || row.bucket === bucketFilter;
      return segMatch && bktMatch;
    });
  }, [segmentFilter, bucketFilter]);

  const ageingChartData = useMemo(() => {
    const buckets: Array<OutstandingBucket> = [
      '0–30 Days',
      '31–60 Days',
      '61–90 Days',
      '90+ Days',
    ];
    return buckets.map((bkt) => {
      const rows = filteredOutstanding.filter((r) => r.bucket === bkt);
      return {
        bucket: bkt,
        'Receivable (₹L)': Number(
          rows.reduce((s, r) => s + r.dueLakhs, 0).toFixed(1)
        ),
      };
    });
  }, [filteredOutstanding]);

  const outstandingSummary = useMemo(() => {
    const totalDue = filteredOutstanding.reduce((s, r) => s + r.dueLakhs, 0);
    const overdue60Plus = filteredOutstanding
      .filter((r) => r.bucket === '61–90 Days' || r.bucket === '90+ Days')
      .reduce((s, r) => s + r.dueLakhs, 0);
    const escalatedCount = filteredOutstanding.filter(
      (r) => r.priority === 'Escalated'
    ).length;
    const overdueShare = totalDue > 0 ? (overdue60Plus / totalDue) * 100 : 0;
    return { totalDue, overdue60Plus, escalatedCount, overdueShare };
  }, [filteredOutstanding]);

  // --- Derived Management Data ---
  const filteredManagement = useMemo(() => {
    return DEMO_MANAGEMENT_DATA.filter(
      (row) => quarterFilter === 'All' || row.quarter === quarterFilter
    );
  }, [quarterFilter]);

  const managementSummary = useMemo(() => {
    const rev = filteredManagement.reduce((s, r) => s + r.revenueLakhs, 0);
    const ebitda = filteredManagement.reduce((s, r) => s + r.ebitdaLakhs, 0);
    const opex = filteredManagement.reduce((s, r) => s + r.opexLakhs, 0);
    const marginPct = rev > 0 ? (ebitda / rev) * 100 : 0;
    const avgCollection =
      filteredManagement.length > 0
        ? filteredManagement.reduce((s, r) => s + r.collectionRatePct, 0) /
          filteredManagement.length
        : 0;
    return { rev, ebitda, opex, marginPct, avgCollection };
  }, [filteredManagement]);

  const resetCurrentFilters = () => {
    if (activeTab === 'sales') {
      setSalesRegion('All');
      setSalesCategory('All');
    } else if (activeTab === 'inventory') {
      setWarehouseFilter('All');
      setStockStatusFilter('All');
      setSkuSearch('');
    } else if (activeTab === 'outstanding') {
      setSegmentFilter('All');
      setBucketFilter('All');
    } else {
      setQuarterFilter('All');
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Top Workspace Header */}
      <div className="bg-[#10233F] px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#14B8A6] tracking-wide">
            Interactive Preview · Illustrative Demo Data Only
          </p>
          <h3 className="mt-0.5 text-base sm:text-lg font-semibold text-white">
            DataDarpan Management Information Workspace
          </h3>
        </div>

        {/* Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Sample MIS Dashboards"
          className="flex flex-wrap items-center gap-1.5 bg-white/10 p-1 rounded-lg"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#10233F]'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#F7F9FC] border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {activeTab === 'sales' && (
            <>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>Region</span>
                <select
                  value={salesRegion}
                  onChange={(e) => setSalesRegion(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="All">All Regions</option>
                  <option value="West">West</option>
                  <option value="North">North</option>
                  <option value="South">South</option>
                  <option value="East">East</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>Division</span>
                <select
                  value={salesCategory}
                  onChange={(e) => setSalesCategory(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="All">All Divisions</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Distribution">Distribution</option>
                  <option value="Hardware">Hardware</option>
                </select>
              </label>
            </>
          )}

          {activeTab === 'inventory' && (
            <>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>Warehouse</span>
                <select
                  value={warehouseFilter}
                  onChange={(e) => setWarehouseFilter(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="All">All Warehouses</option>
                  <option value="Pune Hub">Pune Hub</option>
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Bengaluru">Bengaluru</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>Stock Health</span>
                <select
                  value={stockStatusFilter}
                  onChange={(e) => setStockStatusFilter(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Optimal">Optimal</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Slow Moving">Slow Moving</option>
                </select>
              </label>

              <div className="relative">
                <Search
                  className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={skuSearch}
                  onChange={(e) => setSkuSearch(e.target.value)}
                  placeholder="Search SKU or item..."
                  aria-label="Search SKU or item"
                  className="rounded-md border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs text-[#10233F] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none w-44"
                />
              </div>
            </>
          )}

          {activeTab === 'outstanding' && (
            <>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>Segment</span>
                <select
                  value={segmentFilter}
                  onChange={(e) => setSegmentFilter(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="All">All Segments</option>
                  <option value="Distributor">Distributor</option>
                  <option value="OEM">OEM</option>
                  <option value="Contractor">Contractor</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
                <span>Ageing Bucket</span>
                <select
                  value={bucketFilter}
                  onChange={(e) => setBucketFilter(e.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="All">All Buckets</option>
                  <option value="0–30 Days">0–30 Days</option>
                  <option value="31–60 Days">31–60 Days</option>
                  <option value="61–90 Days">61–90 Days</option>
                  <option value="90+ Days">90+ Days</option>
                </select>
              </label>
            </>
          )}

          {activeTab === 'management' && (
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#475569]">
              <span>Fiscal Period</span>
              <select
                value={quarterFilter}
                onChange={(e) => setQuarterFilter(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#10233F] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="All">Full Year (FY26 Demo)</option>
                <option value="Q1 FY26">Q1 FY26 (Apr–Jun)</option>
                <option value="Q2 FY26">Q2 FY26 (Jul–Sep)</option>
                <option value="Q3 FY26">Q3 FY26 (Oct–Dec)</option>
                <option value="Q4 FY26">Q4 FY26 (Jan–Mar)</option>
              </select>
            </label>
          )}
        </div>

        <button
          type="button"
          onClick={resetCurrentFilters}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Main Tab Content */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* === SALES TAB === */}
        {activeTab === 'sales' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiTile
                label="Actual Revenue"
                value={`₹${salesSummary.actual.toFixed(1)} L`}
                note="6-Month Demo Total"
              />
              <KpiTile
                label="Sales Target"
                value={`₹${salesSummary.target.toFixed(1)} L`}
                note={`Attainment: ${salesSummary.attainment.toFixed(1)}%`}
                tone={salesSummary.attainment >= 100 ? 'positive' : 'warning'}
              />
              <KpiTile
                label="Invoices Billed"
                value={salesSummary.orders.toLocaleString('en-IN')}
                note="Filtered Territories"
              />
              <KpiTile
                label="Avg Gross Margin"
                value={`${salesSummary.avgMargin.toFixed(1)}%`}
                note="Weighted Demo Margin"
              />
            </div>

            {filteredSales.length === 0 ? (
              <EmptyFilterState onReset={resetCurrentFilters} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-[#10233F]">
                      Monthly Sales vs. Target (₹ Lakhs)
                    </h4>
                    <span className="text-xs text-[#64748B]">Illustrative Demo Data</span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={salesByMonth} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          formatter={(value) => [`₹${value ?? 0} L`, '']}
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #CBD5E1',
                            fontSize: '12px',
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Bar dataKey="Target" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Actual" fill="#2563EB" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-5 border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-[#F7F9FC] border-b border-slate-200 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-[#10233F]">
                      Territory Performance Summary
                    </h4>
                    <span className="text-xs text-[#64748B]">₹ Lakhs</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 text-[#64748B] bg-white">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Region</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Target</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Actual</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Variance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                        {salesRegionBreakdown.map((row) => {
                          const diff = row.actual - row.target;
                          const pct = row.target > 0 ? (diff / row.target) * 100 : 0;
                          return (
                            <tr key={row.region} className="hover:bg-[#F7F9FC]">
                              <td className="py-2.5 px-4 font-sans font-medium text-[#172B4D]">
                                {row.region}
                              </td>
                              <td className="py-2.5 px-3 text-right text-[#475569]">
                                ₹{row.target.toFixed(1)}
                              </td>
                              <td className="py-2.5 px-3 text-right font-semibold text-[#10233F]">
                                ₹{row.actual.toFixed(1)}
                              </td>
                              <td
                                className={`py-2.5 px-4 text-right font-semibold ${
                                  pct >= 0 ? 'text-emerald-700' : 'text-amber-700'
                                }`}
                              >
                                {pct >= 0 ? '+' : ''}
                                {pct.toFixed(1)}%
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* === INVENTORY TAB === */}
        {activeTab === 'inventory' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiTile
                label="Stock Valuation"
                value={`₹${inventorySummary.totalValue.toFixed(1)} L`}
                note="Across Filtered SKUs"
              />
              <KpiTile
                label="Low Stock Alerts"
                value={`${inventorySummary.lowStock} SKUs`}
                note="Below Reorder Level"
                tone={inventorySummary.lowStock > 0 ? 'danger' : 'positive'}
              />
              <KpiTile
                label="Slow Moving SKUs"
                value={`${inventorySummary.slowMoving} SKUs`}
                note="> 90 Days Cover"
                tone={inventorySummary.slowMoving > 0 ? 'warning' : 'positive'}
              />
              <KpiTile
                label="Average Stock Cover"
                value={`${inventorySummary.avgCover} Days`}
                note="Illustrative Demo Metric"
              />
            </div>

            {filteredInventory.length === 0 ? (
              <EmptyFilterState onReset={resetCurrentFilters} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-[#10233F]">
                      Stock Value by Warehouse (₹ Lakhs)
                    </h4>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={inventoryByWarehouse}
                        margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="warehouse" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          formatter={(value) => [`₹${value ?? 0} L`, 'Stock Value']}
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #CBD5E1',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="Stock Value (₹L)" fill="#14B8A6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-7 border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-[#F7F9FC] border-b border-slate-200 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-[#10233F]">
                      SKU Reorder &amp; Stock Ageing Monitor
                    </h4>
                    <span className="text-xs text-[#64748B]">
                      {filteredInventory.length} items shown
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 text-[#64748B] bg-white">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">SKU &amp; Item</th>
                          <th className="py-2.5 px-3 font-semibold">Location</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Qty / Min</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Value</th>
                          <th className="py-2.5 px-4 font-semibold text-right">State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredInventory.map((item) => (
                          <tr key={item.sku} className="hover:bg-[#F7F9FC]">
                            <td className="py-2.5 px-4">
                              <div className="font-medium text-[#172B4D]">{item.itemName}</div>
                              <div className="font-mono text-[11px] text-[#64748B]">{item.sku}</div>
                            </td>
                            <td className="py-2.5 px-3 text-[#475569] whitespace-nowrap">
                              {item.warehouse}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#172B4D] whitespace-nowrap">
                              {item.stockQty} / {item.reorderLevel}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#10233F] whitespace-nowrap">
                              ₹{item.stockValueLakhs.toFixed(1)}L
                            </td>
                            <td className="py-2.5 px-4 text-right whitespace-nowrap">
                              <span
                                className={`text-xs font-semibold ${
                                  item.status === 'Optimal'
                                    ? 'text-emerald-700'
                                    : item.status === 'Low Stock'
                                    ? 'text-red-700'
                                    : 'text-amber-700'
                                }`}
                              >
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* === OUTSTANDING TAB === */}
        {activeTab === 'outstanding' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiTile
                label="Total Receivables"
                value={`₹${outstandingSummary.totalDue.toFixed(1)} L`}
                note="Open Demo Ledger"
              />
              <KpiTile
                label="Overdue > 60 Days"
                value={`₹${outstandingSummary.overdue60Plus.toFixed(1)} L`}
                note={`${outstandingSummary.overdueShare.toFixed(1)}% of Filtered Dues`}
                tone={outstandingSummary.overdueShare > 25 ? 'danger' : 'warning'}
              />
              <KpiTile
                label="Escalated Accounts"
                value={`${outstandingSummary.escalatedCount} Parties`}
                note="Priority Collection List"
                tone={outstandingSummary.escalatedCount > 0 ? 'danger' : 'positive'}
              />
              <KpiTile
                label="Accounts Listed"
                value={`${filteredOutstanding.length} Parties`}
                note="Illustrative Demo Data"
              />
            </div>

            {filteredOutstanding.length === 0 ? (
              <EmptyFilterState onReset={resetCurrentFilters} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-[#10233F]">
                      Receivables Ageing Distribution (₹ Lakhs)
                    </h4>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={ageingChartData}
                        margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          formatter={(value) => [`₹${value ?? 0} L`, 'Outstanding']}
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #CBD5E1',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="Receivable (₹L)" fill="#10233F" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-7 border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-[#F7F9FC] border-b border-slate-200 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-[#10233F]">
                      Party-Wise Outstanding Ledger
                    </h4>
                    <span className="text-xs text-[#64748B]">Demo Accounts</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 text-[#64748B] bg-white">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Account</th>
                          <th className="py-2.5 px-3 font-semibold">Bucket</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Due</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Overdue</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredOutstanding.map((party) => (
                          <tr key={party.partyCode} className="hover:bg-[#F7F9FC]">
                            <td className="py-2.5 px-4">
                              <div className="font-medium text-[#172B4D]">
                                {party.customerGroup}
                              </div>
                              <div className="text-[11px] text-[#64748B]">
                                {party.partyCode} · {party.segment}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-[#475569] whitespace-nowrap font-mono tabular-nums">
                              {party.bucket}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#10233F] whitespace-nowrap">
                              ₹{party.dueLakhs.toFixed(1)}L
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#475569] whitespace-nowrap">
                              {party.overdueDays} d
                            </td>
                            <td className="py-2.5 px-4 text-right whitespace-nowrap">
                              <span
                                className={`text-xs font-semibold ${
                                  party.priority === 'Normal'
                                    ? 'text-emerald-700'
                                    : party.priority === 'Follow Up'
                                    ? 'text-amber-700'
                                    : 'text-red-700'
                                }`}
                              >
                                {party.priority}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* === MANAGEMENT TAB === */}
        {activeTab === 'management' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiTile
                label="Consolidated Revenue"
                value={`₹${(managementSummary.rev / 100).toFixed(2)} Cr`}
                note={`${filteredManagement.length} Months Filtered`}
              />
              <KpiTile
                label="Operating EBITDA"
                value={`₹${managementSummary.ebitda.toFixed(1)} L`}
                note={`Margin: ${managementSummary.marginPct.toFixed(1)}%`}
                tone="positive"
              />
              <KpiTile
                label="Operating Expenses"
                value={`₹${managementSummary.opex.toFixed(1)} L`}
                note="Controlled Overheads"
              />
              <KpiTile
                label="Collection Efficiency"
                value={`${managementSummary.avgCollection.toFixed(1)}%`}
                note="Monthly Average"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 border border-slate-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-[#10233F]">
                    Revenue vs. Operating EBITDA Trend (₹ Lakhs)
                  </h4>
                  <span className="text-xs text-[#64748B]">Illustrative Demo Data</span>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={filteredManagement}
                      margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                      <Tooltip
                        formatter={(value) => [`₹${value ?? 0} L`, '']}
                        contentStyle={{
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Area
                        type="monotone"
                        dataKey="revenueLakhs"
                        name="Revenue (₹L)"
                        stroke="#2563EB"
                        fill="#2563EB"
                        fillOpacity={0.12}
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="ebitdaLakhs"
                        name="EBITDA (₹L)"
                        stroke="#14B8A6"
                        fill="#14B8A6"
                        fillOpacity={0.18}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 border border-slate-200 rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-[#F7F9FC] border-b border-slate-200 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-[#10233F]">
                    Executive Department KPI Scorecard
                  </h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 text-[#64748B] bg-white">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold">Department &amp; KPI</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Actual</th>
                        <th className="py-2.5 px-4 font-semibold text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {DEMO_DEPARTMENT_KPIS.map((row) => (
                        <tr key={row.department} className="hover:bg-[#F7F9FC]">
                          <td className="py-2.5 px-4">
                            <div className="font-medium text-[#172B4D]">{row.department}</div>
                            <div className="text-[11px] text-[#64748B]">
                              {row.kpi} (Target {row.target})
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#10233F] whitespace-nowrap">
                            {row.actual}
                          </td>
                          <td className="py-2.5 px-4 text-right whitespace-nowrap">
                            <span
                              className={`text-xs font-semibold ${
                                row.status === 'On Track'
                                  ? 'text-emerald-700'
                                  : row.status === 'Watch'
                                  ? 'text-amber-700'
                                  : 'text-red-700'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Footnote */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#64748B]">
          <p>
            All figures above represent synthetic{' '}
            <strong className="font-semibold text-[#172B4D]">Illustrative Demo Data</strong>{' '}
            created solely to demonstrate DataDarpan reporting layouts. No real client data is displayed.
          </p>
          <span className="font-mono tabular-nums whitespace-nowrap">
            Currency: INR (₹ Lakhs / Crores)
          </span>
        </div>
      </div>
    </div>
  );
}

type OutstandingBucket = '0–30 Days' | '31–60 Days' | '61–90 Days' | '90+ Days';

function KpiTile({
  label,
  value,
  note,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  note: string;
  tone?: 'neutral' | 'positive' | 'warning' | 'danger';
}) {
  const toneClass =
    tone === 'positive'
      ? 'text-emerald-700'
      : tone === 'warning'
      ? 'text-amber-700'
      : tone === 'danger'
      ? 'text-red-700'
      : 'text-[#64748B]';

  return (
    <div className="rounded-lg border border-slate-200 bg-[#F7F9FC] p-4">
      <p className="text-xs font-medium text-[#64748B]">{label}</p>
      <p className="mt-1.5 font-mono text-xl sm:text-2xl font-bold text-[#10233F] tabular-nums">
        {value}
      </p>
      <p className={`mt-1 text-xs font-medium ${toneClass}`}>{note}</p>
    </div>
  );
}

function EmptyFilterState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-[#F7F9FC] px-6 py-12 text-center">
      <p className="text-sm font-semibold text-[#10233F]">
        No illustrative records match the selected filters.
      </p>
      <p className="mt-1 text-xs text-[#64748B]">
        Try broadening your filter selections or reset to view the full demo workspace.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Reset Filters</span>
      </button>
    </div>
  );
}
