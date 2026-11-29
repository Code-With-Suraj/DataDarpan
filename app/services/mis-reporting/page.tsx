import { CORE_SERVICES } from '@/lib/data/site-content';
import { ServiceDetailPage } from '@/components/ServiceDetailPage';
import { buildPageMetadata } from '@/lib/seo';

const service = CORE_SERVICES.find((s) => s.slug === 'mis-reporting')!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
  keywords: [
    'Outsourced MIS Reporting',
    'Daily Sales MIS',
    'Inventory MIS Reporting',
    'Monthly Management Reports',
  ],
});

export default function MisReportingPage() {
  return <ServiceDetailPage service={service} />;
}
