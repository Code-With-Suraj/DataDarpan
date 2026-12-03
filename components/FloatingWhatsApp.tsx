import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { getSiteConfig, buildWhatsAppUrl } from '@/lib/site-config';

export function FloatingWhatsApp() {
  const config = getSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello DataDarpan team, I would like to book a consultation regarding outsourced MIS and Business Intelligence services.'
  );

  const sharedClasses =
    'fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#10233F] border border-[#14B8A6]/40 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-[#163056] hover:border-[#14B8A6] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14B8A6] print:hidden';

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with DataDarpan on WhatsApp"
        className={sharedClasses}
      >
        <MessageCircle className="h-4.5 w-4.5 text-[#14B8A6]" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact#enquiry-form"
      aria-label="Send a WhatsApp enquiry to DataDarpan"
      className={sharedClasses}
    >
      <MessageCircle className="h-4.5 w-4.5 text-[#14B8A6]" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </Link>
  );
}
