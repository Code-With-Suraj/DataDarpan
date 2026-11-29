import { CORE_SERVICES } from '@/lib/data/site-content';
import { ServiceDetailPage } from '@/components/ServiceDetailPage';
import { buildPageMetadata } from '@/lib/seo';

const service = CORE_SERVICES.find((s) => s.slug === 'business-automation')!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
  keywords: [
    'Excel VBA Automation Services',
    'Google Sheets Automation',
    'Google Apps Script Developer India',
    'Automated Report Generation',
  ],
});

export default function BusinessAutomationPage() {
  return <ServiceDetailPage service={service} />;
}
