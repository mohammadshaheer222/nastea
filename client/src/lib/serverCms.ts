import fs from 'fs';
import path from 'path';
import { CmsContent, DEFAULT_CMS_CONTENT } from '@/data/defaultCmsContent';

/**
 * Fetches live CMS content on the server using the Vercel service binding
 * (SERVER_URL), falling back to local disk CMS JSON in standalone dev or
 * static defaults during builds.
 */
export async function getServerCmsContent(): Promise<CmsContent> {
  const boundServerUrl =
    process.env.SERVER_URL || process.env.INTERNAL_API_URL || '';

  if (boundServerUrl) {
    try {
      const targetUrl = new URL('/api/cms', boundServerUrl).toString();
      const res = await fetch(targetUrl, {
        cache: 'no-store',
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          success?: boolean;
          data?: CmsContent;
        };
        if (json?.success && json.data) {
          return json.data;
        }
      }
    } catch {
      // Fall through to local file or bundled defaults
    }
  }

  try {
    const filePath = path.resolve(
      process.cwd(),
      '../server/data/cms-content.json'
    );
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw) as CmsContent;
    }
  } catch {
    // Fallback to defaults
  }

  return DEFAULT_CMS_CONTENT;
}

/**
 * Resolves base metadata URL, brand logo, and SEO/OG image URLs consistently
 * across all server-rendered routes and JSON-LD schemas.
 */
export function resolveSeoMedia(cms: CmsContent) {
  let baseUrl: URL;
  try {
    baseUrl = new URL(cms.seo.siteUrl || 'https://nastea.in');
  } catch {
    baseUrl = new URL('https://nastea.in');
  }

  const logoPath = cms.brand.logoUrl || '/images/nastea-logo.png';
  const seoImagePath = cms.seo.ogImage || logoPath;

  const toAbsoluteUrl = (target: string): string => {
    if (!target) return new URL(logoPath, baseUrl).toString();
    if (/^https?:\/\//i.test(target)) return target;
    return new URL(target.startsWith('/') ? target : `/${target}`, baseUrl).toString();
  };

  return {
    baseUrl,
    logoPath,
    seoImagePath,
    logoAbsoluteUrl: toAbsoluteUrl(logoPath),
    seoImageAbsoluteUrl: toAbsoluteUrl(seoImagePath),
    toAbsoluteUrl,
  };
}
