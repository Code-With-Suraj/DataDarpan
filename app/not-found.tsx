import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F7F9FC]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
        <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#10233F]">
          The Page You Requested Could Not Be Found
        </h1>
        <p className="mt-4 text-base text-[#475569] leading-relaxed">
          Return to the DataDarpan homepage or explore our outsourced MIS
          reporting, analytics, automation, and Power BI services.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#10233F] hover:bg-slate-50 transition-colors"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
