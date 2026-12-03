'use client';

import { useState, useEffect, useCallback, type ReactNode } from 'react';
import Link from 'next/link';
import {
  List,
  ChevronDown,
  Printer,
  ArrowUp,
  FileText,
  ArrowRight,
} from 'lucide-react';

export interface LegalTocSection {
  id: string;
  number: string;
  title: string;
}

interface LegalDocumentShellProps {
  sections: LegalTocSection[];
  lastUpdated: string;
  siblingLink: {
    label: string;
    href: string;
  };
  children: ReactNode;
}

export function LegalDocumentShell({
  sections,
  lastUpdated,
  siblingLink,
  children,
}: LegalDocumentShellProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const sectionIdsKey = sections.map((s) => s.id).join(',');

  useEffect(() => {
    const ids = sectionIdsKey ? sectionIdsKey.split(',') : [];
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 400);

      // Determine active section based on viewport top offset (accounting for sticky header)
      const offset = 136;
      let current = elements[0].id;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIdsKey]);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
      setActiveId(id);
    }
    setMobileTocOpen(false);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F7F9FC] print:bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 print:px-0 print:py-0">
        {/* Mobile Collapsible Table of Contents & Print Action */}
        <div className="lg:hidden mb-6 space-y-3 print:hidden">
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              aria-expanded={mobileTocOpen}
              aria-controls="mobile-legal-toc"
              className="flex w-full min-h-[48px] items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[#10233F] hover:bg-[#F7F9FC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <List
                  className="h-4 w-4 text-[#2563EB] shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">
                  Table of Contents ({sections.length} Sections)
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                  mobileTocOpen ? 'rotate-180 text-[#2563EB]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileTocOpen && (
              <nav
                id="mobile-legal-toc"
                aria-label="Document sections"
                className="border-t border-slate-200 max-h-72 overflow-y-auto px-3 py-2"
              >
                <ol className="space-y-0.5">
                  {sections.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(section.id);
                          }}
                          aria-current={isActive ? 'location' : undefined}
                          className={`flex items-baseline gap-2.5 rounded-md px-2.5 py-2 text-xs sm:text-sm transition-colors ${
                            isActive
                              ? 'bg-[#2563EB]/10 text-[#1D4ED8] font-semibold'
                              : 'text-[#475569] hover:bg-[#F7F9FC] hover:text-[#10233F]'
                          }`}
                        >
                          <span className="font-mono text-[11px] tabular-nums text-[#64748B] shrink-0">
                            {section.number}.
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#10233F] hover:bg-[#F7F9FC] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Printer className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>

            <Link
              href={siblingLink.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
            >
              <span>{siblingLink.label}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Main 2-Column Desktop Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sticky Sidebar TOC */}
          <aside
            aria-label="Table of contents"
            className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 print:hidden"
          >
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-3.5 border-b border-slate-200 bg-[#F7F9FC]/70 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#10233F]">
                  <List
                    className="h-4 w-4 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Contents</span>
                </span>
                <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                  {sections.length} Sections
                </span>
              </div>

              <nav
                aria-label="Document sections"
                className="max-h-[calc(100vh-20rem)] overflow-y-auto p-2.5"
              >
                <ol className="space-y-0.5">
                  {sections.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(section.id);
                          }}
                          aria-current={isActive ? 'location' : undefined}
                          className={`flex items-baseline gap-2 rounded-md px-2.5 py-1.5 text-xs leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                            isActive
                              ? 'bg-[#2563EB]/10 text-[#1D4ED8] font-semibold'
                              : 'text-[#475569] hover:bg-[#F7F9FC] hover:text-[#10233F]'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] tabular-nums shrink-0 ${
                              isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
                            }`}
                          >
                            {section.number}.
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="border-t border-slate-200 p-3 space-y-2 bg-[#F7F9FC]/50">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#10233F] hover:bg-[#F7F9FC] hover:border-slate-400 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <Printer
                    className="h-3.5 w-3.5 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Print / Save as PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleBackToTop}
                  className="inline-flex w-full min-h-[36px] items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#475569] hover:text-[#10233F] hover:bg-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Top</span>
                </button>
              </div>
            </div>

            {/* Sibling Legal Document Link */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-[#64748B]">
                Related Legal Document
              </p>
              <Link
                href={siblingLink.href}
                className="mt-2 inline-flex items-center justify-between w-full gap-2 text-sm font-semibold text-[#10233F] hover:text-[#2563EB] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText
                    className="h-4 w-4 text-[#2563EB] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{siblingLink.label}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Main Legal Content Column */}
          <article className="lg:col-span-8 xl:col-span-9 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-12 print:border-0 print:p-0 print:rounded-none">
            <div className="mb-8 pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#64748B]">
              <div>
                <span className="font-semibold text-[#10233F]">
                  DataDarpan (A Suraj Automation Brand)
                </span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>Last Updated: {lastUpdated}</span>
              </div>
              <Link
                href="/contact"
                className="font-semibold text-[#2563EB] hover:underline print:hidden whitespace-nowrap"
              >
                Questions? Contact Us
              </Link>
            </div>

            <div className="legal-prose space-y-10 text-sm sm:text-[15px] text-[#475569] leading-[1.75]">
              {children}
            </div>

            {/* Bottom Document Footer Bar */}
            <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#10233F] hover:bg-[#F7F9FC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer
                    className="h-4 w-4 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleBackToTop}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-200 bg-[#F7F9FC] px-4 py-2 text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#10233F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Top</span>
                </button>
              </div>

              <Link
                href={siblingLink.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
              >
                <span>Read {siblingLink.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>

      {/* Floating Back to Top Button (positioned bottom-left to never overlap FloatingWhatsApp on bottom-right) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          className="fixed bottom-5 left-5 z-30 inline-flex h-11 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 text-xs font-semibold text-[#10233F] shadow-md hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer print:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">Top</span>
        </button>
      )}
    </div>
  );
}
