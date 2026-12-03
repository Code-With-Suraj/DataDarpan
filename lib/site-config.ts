export interface SiteConfig {
  brandName: string;
  parentBrand: string;
  tagline: string;
  supportingStatement: string;
  siteUrl: string;
  whatsappNumber: string | null;
  businessEmail: string | null;
  businessPhone: string | null;
  officeLocation: string;
  socialLinks: {
    linkedin: string | null;
    instagram: string | null;
    youtube: string | null;
  };
}

function cleanEnvValue(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (
    !trimmed ||
    trimmed === 'MY_APP_URL' ||
    trimmed === 'YOUR_WHATSAPP_NUMBER' ||
    trimmed.startsWith('MY_')
  ) {
    return null;
  }
  return trimmed;
}

const DEFAULT_WHATSAPP_NUMBER = '919355337839';

export function sanitizeWhatsAppDigits(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length < 11 || digits.length > 15) return null;
  return digits;
}

export function formatWhatsAppDisplay(digits: string | null): string | null {
  if (!digits) return null;
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function isValidHttpUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getSiteConfig(): SiteConfig {
  const siteUrl =
    isValidHttpUrl(cleanEnvValue(process.env.NEXT_PUBLIC_SITE_URL)) ||
    isValidHttpUrl(cleanEnvValue(process.env.APP_URL)) ||
    'https://datadarpan.in';

  const whatsappDigits =
    sanitizeWhatsAppDigits(
      cleanEnvValue(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ||
        cleanEnvValue(process.env.WHATSAPP_NUMBER)
    ) || DEFAULT_WHATSAPP_NUMBER;

  return {
    brandName: 'DataDarpan',
    parentBrand: 'A Suraj Automation Brand',
    tagline: 'Your Business Data. Your Clearer Decisions.',
    supportingStatement: 'Your Outsourced MIS & Business Intelligence Partner.',
    siteUrl: siteUrl.replace(/\/$/, ''),
    whatsappNumber: whatsappDigits,
    businessEmail:
      cleanEnvValue(process.env.NEXT_PUBLIC_BUSINESS_EMAIL) ||
      'suraj.gasdeveloper@gmail.com',
    businessPhone: cleanEnvValue(process.env.NEXT_PUBLIC_BUSINESS_PHONE),
    officeLocation:
      cleanEnvValue(process.env.NEXT_PUBLIC_OFFICE_LOCATION) ||
      'Sorkha, Sector 115, Noida, UP · Pan-India Remote MIS Delivery',
    socialLinks: {
      linkedin: isValidHttpUrl(cleanEnvValue(process.env.NEXT_PUBLIC_LINKEDIN_URL)),
      instagram: isValidHttpUrl(cleanEnvValue(process.env.NEXT_PUBLIC_INSTAGRAM_URL)),
      youtube: isValidHttpUrl(cleanEnvValue(process.env.NEXT_PUBLIC_YOUTUBE_URL)),
    },
  };
}

export function buildWhatsAppUrl(
  digits: string | null,
  message: string
): string | null {
  const safeDigits = sanitizeWhatsAppDigits(digits);
  if (!safeDigits) return null;
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${safeDigits}?text=${encoded}`;
}
