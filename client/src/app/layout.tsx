import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CmsHydrator from '@/components/CmsHydrator';
import FloatingWhatsappButton from '@/components/FloatingWhatsappButton';
import { getServerCmsContent, resolveSeoMedia } from '@/lib/serverCms';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getServerCmsContent();
  const { seo, brand } = cms;
  const { baseUrl, logoPath, seoImagePath } = resolveSeoMedia(cms);
  const seoAlt = `${brand.name} — ${brand.tagline}`;
  const isDefaultLogo = seoImagePath === '/images/nastea-logo.png';

  return {
    metadataBase: baseUrl,
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords.split(',').map((k) => k.trim()),
    icons: {
      icon: logoPath,
      shortcut: logoPath,
      apple: logoPath,
    },
    openGraph: {
      type: 'website',
      url: seo.siteUrl,
      siteName: brand.name,
      title: seo.ogTitle || seo.metaTitle,
      description: seo.ogDescription || seo.metaDescription,
      images: [
        {
          url: seoImagePath,
          ...(isDefaultLogo ? { width: 1506, height: 842 } : {}),
          alt: seoAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: seo.twitterHandle,
      title: seo.ogTitle || seo.metaTitle,
      description: seo.ogDescription || seo.metaDescription,
      images: [{ url: seoImagePath, alt: seoAlt }],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getServerCmsContent();
  const { logoAbsoluteUrl, seoImageAbsoluteUrl } = resolveSeoMedia(cms);
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: cms.brand.name,
    url: cms.seo.siteUrl,
    logo: logoAbsoluteUrl,
    image: seoImageAbsoluteUrl,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: cms.contact.whatsappNumber,
      email: cms.contact.email,
      contactType: 'customer service',
    },
  };

  return (
    <html lang="en" className="h-full bg-white-soft antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <CmsHydrator />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsappButton />
      </body>
    </html>
  );
}
