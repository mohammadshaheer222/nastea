import type { MetadataRoute } from 'next';
import { getServerCmsContent } from '@/lib/serverCms';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const cms = await getServerCmsContent();
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : '';
  const baseUrl =
    cms.seo.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || 'http://localhost:3005';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
