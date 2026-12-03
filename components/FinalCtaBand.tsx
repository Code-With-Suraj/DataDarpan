import Link from 'next/link';
import { ArrowRight, MessageCircle, ClipboardCheck } from 'lucide-react';
import { getSiteConfig, buildWhatsAppUrl } from '@/lib/site-config';

interface FinalCtaBandProps {
  heading?: string;
  description?: string;
  defaultService?: string;
}

export function FinalCtaBand({
  heading = 'Ready to Build Your External MIS & Business Intelligence Department?',
  description = 'We collect your business data, organize it, automate recurring reports, and deliver management-ready insights. Book a Free MIS Consultation or request a Free MIS Health Check to assess your current reporting workflow.',
  defaultService,
}: FinalCtaBandProps) {
  const config = getSiteConfig();
  const contactHref = defaultService
    ? `/contact?service=${encodeURIComponent(defaultService)}#enquiry-form`
    : '/contact#enquiry-form';

  const healthCheckHref =
    '/contact?plan=Free%20MIS%20Health%20Check%20(Initial%20Discovery%20%26%20Assessment)&service=Multiple%20Services#enquiry-form';

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    defaultService
      ? `Hello DataDarpan team, I would like to discuss ${defaultService} for our business.`
      : 'Hello DataDarpan team, I would like to book a Free MIS Consultation / Health Check for our business.'
  );

  return (
    <section className="relative bg-[#10233F] text-white overflow-hidden">
      <div
        className="hero-grid-pattern absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#14B8A6] tracking-wide">
            DataDarpan · A Suraj Automation Brand
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={contactHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap"
            >
              <span>Book Free MIS Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={healthCheckHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/40 transition-colors duration-150 whitespace-nowrap"
            >
              <ClipboardCheck
                className="h-4 w-4 text-[#14B8A6]"
                aria-hidden="true"
              />
              <span>Request Free MIS Health Check</span>
            </Link>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#14B8A6]"
                  aria-hidden="true"
                />
                <span>WhatsApp Us</span>
              </a>
            ) : (
              <Link
                href={contactHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#14B8A6]"
                  aria-hidden="true"
                />
                <span>WhatsApp Us</span>
              </Link>
            )}
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Free MIS Health Check is an initial business discovery and reporting
            assessment — custom implementation and integration work are quoted
            separately after scope confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
