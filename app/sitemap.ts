import { MetadataRoute } from 'next';
import { docsSource } from '@/lib/docs/source';
import { blogSource } from '@/lib/blog/source';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vibe44.com';

  // Core Marketing Pages
  const routes = [
    '',
    '/blog',
    '/partner-program',
    '/contact',
    '/docs',
    '/privacy-policy',
    '/terms-of-service',
    '/refund-policy',
    '/cookie-policy',
    '/llms.txt',
    '/llms-full.txt',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority:
      route === ''
        ? 1.0
        : route === '/blog' || route === '/partner-program'
          ? 0.9
          : route.includes('llms')
            ? 0.9
            : 0.8,
  }));

  // Dynamic Blog posts
  const todayStr = new Date().toLocaleDateString("sv");
  const blogRoutes = blogSource
    .getPages()
    .filter((page) => {
      return !page.data.date || page.data.date <= todayStr;
    })
    .map((page) => ({
      url: `${baseUrl}${page.url}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  // Dynamic Documentation pages
  const docsRoutes = docsSource.getPages().map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...routes, ...blogRoutes, ...docsRoutes];
}
