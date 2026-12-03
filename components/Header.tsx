'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { CORE_SERVICES } from '@/lib/data/site-content';

export function Header() {
  const pathname = usePathname();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setServicesOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prev) => {
      const next = typeof open === 'function' ? open(prev === pathname) : open;
      return next ? pathname : null;
    });
  };

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const next = typeof open === 'function' ? open(prev === pathname) : open;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpenPath(null);
        setMobileOpenPath(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isServicesActive = pathname?.startsWith('/services');

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'text-[#10233F] border-[#2563EB]'
        : 'text-[#475569] border-transparent hover:text-[#10233F] hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#10233F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded-sm"
          aria-label="DataDarpan Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#10233F] text-[#14B8A6] shrink-0">
            <BarChart3 className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#10233F]">
            DataDarpan
          </span>
        </Link>

        {/* Zone 2: Primary navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <Link href="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass(pathname === '/about')}>
            About
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                Boolean(isServicesActive)
              )}`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180 text-[#2563EB]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[340px]"
              >
                <div className="rounded-lg bg-white border border-slate-200 shadow-lg p-2">
                  <Link
                    href="/services"
                    role="menuitem"
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#10233F] hover:bg-[#F7F9FC] transition-colors"
                  >
                    <span>All MIS & BI Services</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  </Link>
                  <div className="my-1.5 h-px bg-slate-100" />
                  {CORE_SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      role="menuitem"
                      className="block rounded-md px-3 py-2.5 hover:bg-[#F7F9FC] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#172B4D]">
                          {service.title}
                        </span>
                        <span className="text-xs text-[#64748B]">
                          {service.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#64748B] line-clamp-1">
                        {service.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/industries"
            className={navLinkClass(pathname === '/industries')}
          >
            Industries
          </Link>
          <Link
            href="/pricing"
            className={navLinkClass(pathname === '/pricing')}
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className={navLinkClass(pathname === '/contact')}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Book Free MIS Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-[#10233F] hover:bg-[#F7F9FC] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-7xl px-4 py-4 space-y-1"
          >
            <Link
              href="/"
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                pathname === '/'
                  ? 'bg-[#F7F9FC] text-[#2563EB]'
                  : 'text-[#172B4D] hover:bg-[#F7F9FC]'
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                pathname === '/about'
                  ? 'bg-[#F7F9FC] text-[#2563EB]'
                  : 'text-[#172B4D] hover:bg-[#F7F9FC]'
              }`}
            >
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-[#172B4D] hover:bg-[#F7F9FC]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#64748B] transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                  <Link
                    href="/services"
                    className="block rounded-md px-3 py-2 text-sm font-semibold text-[#10233F] hover:bg-[#F7F9FC]"
                  >
                    All Services Overview
                  </Link>
                  {CORE_SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block rounded-md px-3 py-2 text-sm text-[#475569] hover:bg-[#F7F9FC] hover:text-[#10233F]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/industries"
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                pathname === '/industries'
                  ? 'bg-[#F7F9FC] text-[#2563EB]'
                  : 'text-[#172B4D] hover:bg-[#F7F9FC]'
              }`}
            >
              Industries
            </Link>
            <Link
              href="/pricing"
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                pathname === '/pricing'
                  ? 'bg-[#F7F9FC] text-[#2563EB]'
                  : 'text-[#172B4D] hover:bg-[#F7F9FC]'
              }`}
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                pathname === '/contact'
                  ? 'bg-[#F7F9FC] text-[#2563EB]'
                  : 'text-[#172B4D] hover:bg-[#F7F9FC]'
              }`}
            >
              Contact
            </Link>

            <div className="pt-3 border-t border-slate-100">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
              >
                Book Free MIS Consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
