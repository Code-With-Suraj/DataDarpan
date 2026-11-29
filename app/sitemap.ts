import type { MetadataRoute } from 'next';
import { getSiteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getSiteConfig();
  const now = new Date();

  const routes: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/mis-reporting', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/data-analytics', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/business-automation', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/power-bi-solutions', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/industries', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/pricing', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.4, changeFrequency: 'monthly' },
    { path: '/terms-and-conditions', priority: 0.4, changeFrequency: 'monthly' },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
