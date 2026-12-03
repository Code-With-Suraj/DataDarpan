import Link from 'next/link';
import {
  BarChart3,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Youtube,
  MessageSquare,
} from 'lucide-react';
import { getSiteConfig, buildWhatsAppUrl } from '@/lib/site-config';
import { CORE_SERVICES } from '@/lib/data/site-content';

export function Footer() {
  const config = getSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    'Hello DataDarpan team, I would like to discuss outsourced MIS and Business Intelligence services for our business.'
  );

  const hasSocial =
    config.socialLinks.linkedin ||
    config.socialLinks.instagram ||
    config.socialLinks.youtube;

  return (
    <footer className="bg-[#10233F] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-[#14B8A6]">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
                DataDarpan
              </span>
            </Link>

            <div className="space-y-1">
              <p className="text-sm font-medium text-white">
                Outsourced MIS &amp; Business Intelligence
              </p>
              <p className="text-xs text-[#14B8A6] tracking-wide">
                A Suraj Automation Brand
              </p>
            </div>

            <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
              DataDarpan becomes your external MIS and Business Intelligence
              partner, helping Indian businesses turn raw data into organized
              reports, automated workflows, and clearer management decisions.
            </p>

            {hasSocial && (
              <div className="flex items-center gap-3 pt-2">
                {config.socialLinks.linkedin && (
                  <a
                    href={config.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DataDarpan on LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#14B8A6] hover:text-white transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {config.socialLinks.instagram && (
                  <a
                    href={config.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DataDarpan on Instagram"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#14B8A6] hover:text-white transition-colors"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {config.socialLinks.youtube && (
                  <a
                    href={config.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DataDarpan on YouTube"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#14B8A6] hover:text-white transition-colors"
                  >
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="hover:text-white transition-colors"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column (Env-configured with clean fallbacks) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[#14B8A6] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{config.officeLocation}</span>
              </li>

              {config.businessEmail && (
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="h-4 w-4 text-[#14B8A6] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${config.businessEmail}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {config.businessEmail}
                  </a>
                </li>
              )}

              {config.businessPhone && (
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="h-4 w-4 text-[#14B8A6] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${config.businessPhone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors font-mono tabular-nums"
                  >
                    {config.businessPhone}
                  </a>
                </li>
              )}

              <li className="pt-2 flex flex-wrap gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                ) : (
                  <Link
                    href="/contact#enquiry-form"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 DataDarpan. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
