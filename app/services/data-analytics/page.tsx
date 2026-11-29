import { CORE_SERVICES } from '@/lib/data/site-content';
import { ServiceDetailPage } from '@/components/ServiceDetailPage';
import { buildPageMetadata } from '@/lib/seo';

const service = CORE_SERVICES.find((s) => s.slug === 'data-analytics')!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
  keywords: [
    'Business Data Analytics India',
    'Sales Trend Analysis',
    'Profitability Analysis',
    'KPI Monitoring Services',
  ],
});

export default function DataAnalyticsPage() {
  return <ServiceDetailPage service={service} />;
}
