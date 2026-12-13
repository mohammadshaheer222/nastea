import fs from 'fs';
import path from 'path';
import { CmsContent, DEFAULT_CMS_CONTENT } from '@/data/defaultCmsContent';

export function getServerCmsContent(): CmsContent {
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
