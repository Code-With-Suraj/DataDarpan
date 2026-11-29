import { NextRequest, NextResponse } from 'next/server';
import {
  ENQUIRY_INDUSTRY_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  ENQUIRY_CADENCE_OPTIONS,
} from '@/lib/data/site-content';
import {
  buildWhatsAppUrl,
  getSiteConfig,
  sanitizeWhatsAppDigits,
} from '@/lib/site-config';

interface EnquiryPayload {
  fullName?: unknown;
  companyName?: unknown;
  businessEmail?: unknown;
  phoneNumber?: unknown;
  industry?: unknown;
  serviceRequired?: unknown;
  monthlyRequirement?: unknown;
  message?: unknown;
  selectedPlan?: unknown;
  website?: unknown; // Honeypot field
  formStartedAt?: unknown;
}

// Lightweight in-memory sliding-window rate limiter per client IP
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 120;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function isSafeWebhookUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.endsWith('.internal') ||
      host.endsWith('.local')
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            'Too many enquiry attempts in a short period. Please wait a few minutes and try again.',
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as EnquiryPayload;

    // Honeypot anti-spam check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: 'Unable to process this request.' },
        { status: 400 }
      );
    }

    // Timing anti-bot check (must take at least 1.5s if client timestamp supplied)
    if (typeof body.formStartedAt === 'number') {
      const elapsedMs = Date.now() - body.formStartedAt;
      if (elapsedMs >= 0 && elapsedMs < 1500) {
        return NextResponse.json(
          { error: 'Please review your details briefly before submitting.' },
          { status: 400 }
        );
      }
    }

    const fullName = cleanText(body.fullName, 100);
    const companyName = cleanText(body.companyName, 120);
    const businessEmail = cleanText(body.businessEmail, 120);
    const phoneNumber = cleanText(body.phoneNumber, 30);
    const industry = cleanText(body.industry, 80);
    const serviceRequired = cleanText(body.serviceRequired, 80);
    const monthlyRequirement = cleanText(body.monthlyRequirement, 100);
    const message = cleanText(body.message, 1500);
    const selectedPlan = cleanText(body.selectedPlan, 140);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (companyName.length < 2) {
      fieldErrors.companyName = 'Please enter your company name.';
    }
    if (!isValidEmail(businessEmail)) {
      fieldErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!isValidPhone(phoneNumber)) {
      fieldErrors.phoneNumber =
        'Please enter a valid phone number (10 to 15 digits).';
    }
    if (!ENQUIRY_INDUSTRY_OPTIONS.includes(industry)) {
      fieldErrors.industry = 'Please select your business industry.';
    }
    if (!ENQUIRY_SERVICE_OPTIONS.includes(serviceRequired)) {
      fieldErrors.serviceRequired = 'Please select the service required.';
    }
    if (!ENQUIRY_CADENCE_OPTIONS.includes(monthlyRequirement)) {
      fieldErrors.monthlyRequirement =
        'Please select your monthly reporting requirement.';
    }
    if (message.length < 10) {
      fieldErrors.message =
        'Please share a brief note (at least 10 characters) about your reporting needs.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          error: 'Please correct the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const referenceId = `DD-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const formattedSummary = [
      `New Business Enquiry — DataDarpan (${referenceId})`,
      `Name: ${fullName}`,
      `Company: ${companyName}`,
      `Email: ${businessEmail}`,
      `Phone: ${phoneNumber}`,
      `Industry: ${industry}`,
      `Service Required: ${serviceRequired}`,
      ...(selectedPlan ? [`Interested Plan: ${selectedPlan}`] : []),
      `Reporting Cadence: ${monthlyRequirement}`,
      `Details: ${message}`,
    ].join('\n');

    const configuredWhatsApp =
      sanitizeWhatsAppDigits(
        process.env.WHATSAPP_NUMBER || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
      ) || getSiteConfig().whatsappNumber;
    const whatsappUrl = buildWhatsAppUrl(configuredWhatsApp, formattedSummary);

    // Optional server-side webhook forwarder (e.g. Google Apps Script / Make / Zapier)
    let webhookDelivered = false;
    const webhookUrl = isSafeWebhookUrl(process.env.ENQUIRY_WEBHOOK_URL);
    if (webhookUrl) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referenceId,
            submittedAt: new Date().toISOString(),
            fullName,
            companyName,
            businessEmail,
            phoneNumber,
            industry,
            serviceRequired,
            selectedPlan: selectedPlan || null,
            monthlyRequirement,
            message,
          }),
          signal: AbortSignal.timeout(6000),
        });
        webhookDelivered = webhookRes.ok;
      } catch {
        webhookDelivered = false;
      }
    }

    // Do not pretend WhatsApp or backend email delivery is configured if neither channel is set.
    const deliveryConfigured = Boolean(whatsappUrl || webhookDelivered);

    return NextResponse.json(
      {
        status: deliveryConfigured ? 'ready' : 'configuration_required',
        referenceId,
        whatsappConfigured: Boolean(whatsappUrl),
        whatsappUrl,
        webhookDelivered,
        formattedSummary,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload. Please check your entries and retry.' },
      { status: 400 }
    );
  }
}
