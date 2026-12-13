import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailView from '@/components/ProductDetailView';
import { getServerCmsContent, resolveSeoMedia } from '@/lib/serverCms';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const cms = await getServerCmsContent();
  const { seoImagePath } = resolveSeoMedia(cms);
  const product = cms.products.find((p) => p.id === id || p.slug === id);
  if (!product) {
    return { title: cms.seo.metaTitle };
  }
  const ogTitle = `${product.name} — ${product.tagline} | ${cms.brand.name}`;
  return {
    title: `${product.name} (${product.netWeight}) | ${cms.brand.name}`,
    description: product.description,
    keywords: `${product.name}, ${product.netWeight}, ${cms.seo.keywords}`,
    openGraph: {
      title: ogTitle,
      description: product.description,
      images: [product.image, seoImagePath],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: product.description,
      images: [product.image || seoImagePath],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cms = await getServerCmsContent();
  const { logoAbsoluteUrl, toAbsoluteUrl } = resolveSeoMedia(cms);
  const product = cms.products.find((p) => p.id === id || p.slug === id);
  if (!product) {
    notFound();
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: toAbsoluteUrl(product.image),
    brand: {
      '@type': 'Brand',
      name: cms.brand.name,
      logo: logoAbsoluteUrl,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: String(product.numericPrice),
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(product.rating),
      reviewCount: String(product.reviewCount),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductDetailView initialProduct={product} />
    </>
  );
}
