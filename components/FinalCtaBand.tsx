import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getSiteConfig, buildWhatsAppUrl } from '@/lib/site-config';

interface FinalCtaBandProps {
  heading?: string;
  description?: string;
  defaultService?: string;
}

export function FinalCtaBand({
  heading = "Let's Make Your Business Data Work Smarter.",
  description = 'Stop spending unnecessary time managing scattered reports. Let DataDarpan help you organize, automate and understand your business data.',
  defaultService,
}: FinalCtaBandProps) {
  const config = getSiteConfig();
  const contactHref = defaultService
    ? `/contact?service=${encodeURIComponent(defaultService)}`
    : '/contact';

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    defaultService
      ? `Hello DataDarpan team, I would like to discuss ${defaultService} for our business.`
      : 'Hello DataDarpan team, I would like to book a free consultation regarding outsourced MIS and Business Intelligence.'
  );

  return (
    <section className="relative bg-[#10233F] text-white overflow-hidden">
      <div className="hero-grid-pattern absolute inset-0 pointer-events-none" aria-hidden="true" />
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

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-[#14B8A6] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            ) : (
              <Link
                href={`${contactHref}#enquiry-form`}
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 hover:border-[#14B8A6] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
