'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  ENQUIRY_INDUSTRY_OPTIONS,
  ENQUIRY_SERVICE_OPTIONS,
  ENQUIRY_CADENCE_OPTIONS,
  ENQUIRY_PLAN_OPTIONS,
} from '@/lib/data/site-content';

interface EnquiryResponse {
  status: 'ready' | 'configuration_required';
  referenceId: string;
  whatsappConfigured: boolean;
  whatsappUrl: string | null;
  webhookDelivered: boolean;
  formattedSummary: string;
}

export function EnquiryForm() {
  const searchParams = useSearchParams();

  const initialPlan = searchParams.get('plan') || '';
  const initialServiceParam = searchParams.get('service') || '';
  const initialIndustryParam = searchParams.get('industry') || '';
  const initialCadenceParam = searchParams.get('cadence') || '';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [industry, setIndustry] = useState(() =>
    ENQUIRY_INDUSTRY_OPTIONS.includes(initialIndustryParam)
      ? initialIndustryParam
      : ''
  );
  const [serviceRequired, setServiceRequired] = useState(() =>
    ENQUIRY_SERVICE_OPTIONS.includes(initialServiceParam)
      ? initialServiceParam
      : ''
  );
  const [monthlyRequirement, setMonthlyRequirement] = useState(() =>
    ENQUIRY_CADENCE_OPTIONS.includes(initialCadenceParam)
      ? initialCadenceParam
      : ''
  );
  const [message, setMessage] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [website, setWebsite] = useState(''); // Honeypot
  const [formStartedAt] = useState<number>(() => Date.now());

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquiryResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const planSelectOptions =
    selectedPlan && !ENQUIRY_PLAN_OPTIONS.includes(selectedPlan)
      ? [selectedPlan, ...ENQUIRY_PLAN_OPTIONS]
      : ENQUIRY_PLAN_OPTIONS;

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (companyName.trim().length < 2) {
      errors.companyName = 'Please enter your company name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(businessEmail.trim())) {
      errors.businessEmail = 'Please enter a valid business email address.';
    }
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phoneNumber = 'Please enter a valid 10–15 digit phone number.';
    }
    if (!industry) {
      errors.industry = 'Please select your industry.';
    }
    if (!serviceRequired) {
      errors.serviceRequired = 'Please select the service required.';
    }
    if (!monthlyRequirement) {
      errors.monthlyRequirement = 'Please select your monthly reporting requirement.';
    }
    if (message.trim().length < 10) {
      errors.message = 'Please share a brief note about your reporting needs.';
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setResult(null);

    const clientErrors = validateClient();
    setFieldErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setFormError('Please review the highlighted fields before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim(),
          businessEmail: businessEmail.trim(),
          phoneNumber: phoneNumber.trim(),
          industry,
          serviceRequired,
          monthlyRequirement,
          message: message.trim(),
          selectedPlan,
          website,
          formStartedAt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data.error || 'We could not validate your enquiry. Please try again.'
        );
        return;
      }

      setFieldErrors({});
      const enquiryResult = data as EnquiryResponse;
      setResult(enquiryResult);

      // Immediately launch WhatsApp in a new tab with the validated enquiry message
      if (enquiryResult.whatsappUrl && enquiryResult.whatsappUrl.startsWith('https://wa.me/')) {
        const anchor = document.createElement('a');
        anchor.href = enquiryResult.whatsappUrl;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      }
    } catch {
      setFormError(
        'Network error while validating your enquiry. Please check your connection and retry.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopySummary() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function resetForm() {
    setFullName('');
    setCompanyName('');
    setBusinessEmail('');
    setPhoneNumber('');
    setIndustry('');
    setServiceRequired('');
    setMonthlyRequirement('');
    setMessage('');
    setSelectedPlan('');
    setResult(null);
    setFormError(null);
    setFieldErrors({});
  }

  if (result) {
    return (
      <div
        id="enquiry-form"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs text-[#64748B] tabular-nums">
              Reference: {result.referenceId}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#10233F]">
              Enquiry Ready — Opening WhatsApp (+91 93553 37839)
            </h3>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Your enquiry has been verified and formatted for WhatsApp. If
              WhatsApp did not open automatically in a new tab, click{' '}
              <strong className="font-semibold text-[#10233F]">
                Send Enquiry via WhatsApp
              </strong>{' '}
              below to send your message directly.
            </p>
            {result.webhookDelivered && (
              <p className="mt-2 text-xs font-medium text-emerald-700">
                A copy of this enquiry was also recorded via the configured backend webhook.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-lg bg-[#F7F9FC] border border-slate-200 p-4">
          <p className="text-xs font-semibold text-[#10233F] mb-2">
            Structured Enquiry Summary
          </p>
          <pre className="whitespace-pre-wrap font-mono text-xs text-[#172B4D] leading-relaxed">
            {result.formattedSummary}
          </pre>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {result.whatsappUrl && (
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Enquiry via WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#10233F] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                <span>Copy Enquiry Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="text-sm font-medium text-[#64748B] hover:text-[#10233F] px-2 py-2 cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#10233F]">
          {selectedPlan.toLowerCase().includes('health check')
            ? 'Request Your Free MIS Health Check'
            : 'Book Your Free MIS Consultation'}
        </h2>
        <p className="mt-1.5 text-sm text-[#64748B]">
          {selectedPlan.toLowerCase().includes('health check')
            ? 'Our Free MIS Health Check is a focused discovery review of your current reports, data-source gaps, KPI visibility, and automation opportunities — with zero obligation.'
            : 'Share your reporting goals below. After validation, your enquiry is formatted for direct WhatsApp discussion with the DataDarpan team.'}
        </p>
        {selectedPlan && (
          <p className="mt-2 text-xs font-semibold text-[#2563EB]">
            Selected Context: {selectedPlan}
          </p>
        )}
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="h-4.5 w-4.5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField
          id="fullName"
          label="Full Name"
          required
          error={fieldErrors.fullName}
        >
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Rajesh Kulkarni"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass(Boolean(fieldErrors.fullName))}
          />
        </FormField>

        <FormField
          id="companyName"
          label="Company Name"
          required
          error={fieldErrors.companyName}
        >
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            placeholder="e.g., Kulkarni Engineering Pvt. Ltd."
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className={inputClass(Boolean(fieldErrors.companyName))}
          />
        </FormField>

        <FormField
          id="businessEmail"
          label="Business Email"
          required
          error={fieldErrors.businessEmail}
        >
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            className={inputClass(Boolean(fieldErrors.businessEmail))}
          />
        </FormField>

        <FormField
          id="phoneNumber"
          label="Phone Number"
          required
          error={fieldErrors.phoneNumber}
        >
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="10-digit mobile or +91 number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className={inputClass(Boolean(fieldErrors.phoneNumber))}
          />
        </FormField>

        <FormField
          id="industry"
          label="Industry"
          required
          error={fieldErrors.industry}
        >
          <select
            id="industry"
            name="industry"
            required
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={inputClass(Boolean(fieldErrors.industry))}
          >
            <option value="">Select Industry</option>
            {ENQUIRY_INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="serviceRequired"
          label="Service Required"
          required
          error={fieldErrors.serviceRequired}
        >
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className={inputClass(Boolean(fieldErrors.serviceRequired))}
          >
            <option value="">Select Service</option>
            {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField
          id="selectedPlan"
          label="Interested Package / Project"
        >
          <select
            id="selectedPlan"
            name="selectedPlan"
            value={selectedPlan}
            onChange={(e) => setSelectedPlan(e.target.value)}
            className={inputClass(false)}
          >
            <option value="">Select a Package (Optional)</option>
            {planSelectOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="monthlyRequirement"
          label="Monthly Reporting Requirement"
          required
          error={fieldErrors.monthlyRequirement}
        >
          <select
            id="monthlyRequirement"
            name="monthlyRequirement"
            required
            value={monthlyRequirement}
            onChange={(e) => setMonthlyRequirement(e.target.value)}
            className={inputClass(Boolean(fieldErrors.monthlyRequirement))}
          >
            <option value="">Select Reporting Cadence / Scope</option>
            {ENQUIRY_CADENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="message"
        label="Message"
        required
        error={fieldErrors.message}
      >
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your current data sources (Tally, Excel, Google Sheets, ERP) and the reports or dashboards you need."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass(Boolean(fieldErrors.message))}
        />
      </FormField>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Validating Enquiry...</span>
            </>
          ) : (
            <span>Submit Enquiry</span>
          )}
        </button>

        <p className="text-xs text-[#64748B]">
          Your business information is kept strictly confidential.
        </p>
      </div>
    </form>
  );
}

function inputClass(hasError: boolean): string {
  return `w-full rounded-md border px-3.5 py-2.5 text-sm text-[#172B4D] bg-white placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-100'
  }`;
}

function FormField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[#10233F]"
      >
        {label}
        {required && <span className="text-red-600 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
