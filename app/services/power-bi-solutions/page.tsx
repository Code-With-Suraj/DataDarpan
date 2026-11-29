import { CORE_SERVICES } from '@/lib/data/site-content';
import { ServiceDetailPage } from '@/components/ServiceDetailPage';
import { buildPageMetadata } from '@/lib/seo';

const service = CORE_SERVICES.find((s) => s.slug === 'power-bi-solutions')!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: `/services/${service.slug}`,
  keywords: [
    'Power BI Dashboard Development India',
    'Executive Dashboards',
    'Sales Analytics Dashboards',
    'Business Intelligence Consulting',
  ],
});

export default function PowerBiSolutionsPage() {
  return <ServiceDetailPage service={service} showDashboardDemo />;
}
