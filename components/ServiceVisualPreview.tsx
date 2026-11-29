import {
  FileSpreadsheet,
  TrendingUp,
  Workflow,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Mail,
} from 'lucide-react';
import type { ServiceItem } from '@/lib/data/site-content';

interface ServiceVisualPreviewProps {
  slug: ServiceItem['slug'];
}

export function ServiceVisualPreview({ slug }: ServiceVisualPreviewProps) {
  if (slug === 'mis-reporting') {
    return (
      <div
        aria-label="Illustrative Excel MIS reporting table and KPI preview"
        className="w-full h-52 bg-[#F7F9FC] border-b border-slate-200 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#10233F]">
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
            Monthly_MIS_Pack.xlsx
          </span>
          <span className="font-mono tabular-nums">Illustrative Layout</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          <div className="rounded bg-white border border-slate-200 p-2">
            <div className="text-[10px] text-[#64748B]">Sales MTD</div>
            <div className="font-mono text-xs font-semibold text-[#10233F] tabular-nums mt-0.5">
              ₹68.4 L
            </div>
          </div>
          <div className="rounded bg-white border border-slate-200 p-2">
            <div className="text-[10px] text-[#64748B]">Stock Cover</div>
            <div className="font-mono text-xs font-semibold text-[#10233F] tabular-nums mt-0.5">
              38 Days
            </div>
          </div>
          <div className="rounded bg-white border border-slate-200 p-2">
            <div className="text-[10px] text-[#64748B]">Collections</div>
            <div className="font-mono text-xs font-semibold text-[#0D9488] tabular-nums mt-0.5">
              92.4%
            </div>
          </div>
        </div>

        <div className="rounded bg-white border border-slate-200 overflow-hidden text-[10px]">
          <div className="grid grid-cols-4 bg-[#10233F] text-white px-2.5 py-1.5 font-medium">
            <span>Branch</span>
            <span className="text-right">Target</span>
            <span className="text-right">Actual</span>
            <span className="text-right">Var %</span>
          </div>
          <div className="divide-y divide-slate-100 font-mono tabular-nums text-[#172B4D]">
            <div className="grid grid-cols-4 px-2.5 py-1">
              <span className="font-sans">West</span>
              <span className="text-right">₹24.0L</span>
              <span className="text-right">₹25.6L</span>
              <span className="text-right text-emerald-700">+6.7%</span>
            </div>
            <div className="grid grid-cols-4 px-2.5 py-1">
              <span className="font-sans">North</span>
              <span className="text-right">₹19.0L</span>
              <span className="text-right">₹19.8L</span>
              <span className="text-right text-emerald-700">+4.2%</span>
            </div>
            <div className="grid grid-cols-4 px-2.5 py-1">
              <span className="font-sans">South</span>
              <span className="text-right">₹16.5L</span>
              <span className="text-right">₹15.9L</span>
              <span className="text-right text-amber-700">-3.6%</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'data-analytics') {
    const bars = [
      { label: 'Oct', actual: 56, target: 52 },
      { label: 'Nov', actual: 64, target: 58 },
      { label: 'Dec', actual: 78, target: 70 },
      { label: 'Jan', actual: 68, target: 72 },
      { label: 'Feb', actual: 84, target: 78 },
      { label: 'Mar', actual: 94, target: 86 },
    ];
    return (
      <div
        aria-label="Illustrative business analytics variance and margin trend preview"
        className="w-full h-52 bg-[#F7F9FC] border-b border-slate-200 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#10233F]">
            <TrendingUp className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Margin &amp; Variance Review
          </span>
          <span className="font-mono tabular-nums">Target vs Actual</span>
        </div>

        <div className="flex-1 flex items-end justify-between gap-2.5 pt-4 pb-1 px-2 bg-white rounded border border-slate-200 my-2">
          {bars.map((bar) => (
            <div key={bar.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div className="w-full flex items-end justify-center gap-1 h-20">
                <div
                  className="w-2.5 rounded-t bg-slate-200"
                  style={{ height: `${bar.target}%` }}
                />
                <div
                  className="w-2.5 rounded-t bg-[#2563EB]"
                  style={{ height: `${bar.actual}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-[#64748B]">{bar.label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#475569]">
          <span>Top Category Margin</span>
          <span className="font-mono font-semibold text-[#10233F] tabular-nums">
            26.4% · +2.1% QoQ
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'business-automation') {
    return (
      <div
        aria-label="Illustrative spreadsheet and email workflow automation diagram"
        className="w-full h-52 bg-[#F7F9FC] border-b border-slate-200 p-4 flex flex-col justify-between overflow-hidden select-none"
      >
        <div className="flex items-center justify-between text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#10233F]">
            <Workflow className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
            Automated Reporting Pipeline
          </span>
          <span className="font-mono tabular-nums">VBA · Apps Script</span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 my-3">
          <div className="rounded bg-white border border-slate-200 p-2.5 text-center">
            <FileSpreadsheet className="h-4 w-4 text-[#2563EB] mx-auto" aria-hidden="true" />
            <div className="mt-1.5 text-[10px] font-semibold text-[#10233F]">
              Tally &amp; Sheets
            </div>
            <div className="text-[9px] text-[#64748B]">Raw Exports</div>
          </div>

          <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />

          <div className="rounded bg-[#10233F] border border-[#10233F] p-2.5 text-center text-white">
            <CheckCircle2 className="h-4 w-4 text-[#14B8A6] mx-auto" aria-hidden="true" />
            <div className="mt-1.5 text-[10px] font-semibold">Validate &amp; Merge</div>
            <div className="text-[9px] text-slate-300">Auto Rules</div>
          </div>

          <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />

          <div className="rounded bg-white border border-slate-200 p-2.5 text-center">
            <Mail className="h-4 w-4 text-[#14B8A6] mx-auto" aria-hidden="true" />
            <div className="mt-1.5 text-[10px] font-semibold text-[#10233F]">
              Scheduled Mail
            </div>
            <div className="text-[9px] text-[#64748B]">PDF &amp; MIS</div>
          </div>
        </div>

        <div className="rounded bg-white border border-slate-200 px-3 py-1.5 flex items-center justify-between text-[10px]">
          <span className="text-[#475569]">Validation checks passed</span>
          <span className="font-mono font-semibold text-emerald-700 tabular-nums">
            0 Formula Errors
          </span>
        </div>
      </div>
    );
  }

  // power-bi-solutions
  return (
    <div
      aria-label="Illustrative executive Power BI dashboard preview"
      className="w-full h-52 bg-[#10233F] border-b border-slate-200 p-4 flex flex-col justify-between overflow-hidden select-none text-white"
    >
      <div className="flex items-center justify-between text-[11px] text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <BarChart3 className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
          Executive Power BI View
        </span>
        <span className="font-mono text-[10px] text-[#14B8A6] tabular-nums">
          FY26 Model
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 my-2">
        <div className="rounded bg-white/5 border border-white/10 p-2">
          <div className="text-[10px] text-slate-300">Revenue</div>
          <div className="font-mono text-xs font-semibold text-white tabular-nums mt-0.5">
            ₹17.2 Cr
          </div>
        </div>
        <div className="rounded bg-white/5 border border-white/10 p-2">
          <div className="text-[10px] text-slate-300">Gross Margin</div>
          <div className="font-mono text-xs font-semibold text-[#14B8A6] tabular-nums mt-0.5">
            39.4%
          </div>
        </div>
        <div className="rounded bg-white/5 border border-white/10 p-2">
          <div className="text-[10px] text-slate-300">Receivables</div>
          <div className="font-mono text-xs font-semibold text-white tabular-nums mt-0.5">
            ₹98.5 L
          </div>
        </div>
      </div>

      <div className="rounded bg-white/5 border border-white/10 p-2.5 flex items-end gap-1.5 h-16">
        {[38, 46, 54, 49, 63, 72, 68, 81, 88, 95].map((height, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-t"
            style={{
              height: `${height}%`,
              backgroundColor: idx >= 7 ? '#14B8A6' : '#2563EB',
            }}
          />
        ))}
      </div>
    </div>
  );
}
