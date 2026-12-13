const { z } = require('zod');

const variantSchema = z.object({
  _id: z.string().optional(),
  weight: z.string().trim().min(1, 'Variant weight is required'),
  sku: z.string().trim().optional().default(''),
  price: z.coerce.number().min(0, 'Price cannot be negative'),
  compareAtPrice: z.coerce.number().min(0).nullable().optional(),
  stock: z.coerce.number().int().min(0, 'Stock cannot be negative'),
});

const productImageSchema = z.object({
  url: z.string().trim().min(1, 'Image URL is required'),
  publicId: z.string().trim().optional().default(''),
  alt: z.string().trim().optional().default(''),
});

const productSchema = z.object({
  name: z.string().trim().min(2).max(140),
  slug: z.string().trim().optional(),
  tagline: z.string().trim().max(140).optional(),
  shortDescription: z.string().trim().max(280).optional().default(''),
  description: z.string().trim().min(10, 'Description must be at least 10 characters'),
  images: z.array(productImageSchema).min(1, 'At least one image is required'),
  variants: z.array(variantSchema).min(1, 'At least one variant is required'),
  category: z.string().trim().min(1, 'Category ID is required'),
  flavorNotes: z.array(z.string().trim()).optional().default([]),
  benefits: z.array(z.string().trim()).optional().default([]),
  ingredients: z.string().trim().optional(),
  brewingGuide: z
    .object({
      waterTemp: z.string().trim().optional(),
      steepTime: z.string().trim().optional(),
      dosage: z.string().trim().optional(),
      steps: z.array(z.string().trim()).optional(),
    })
    .optional(),
  isFeatured: z.boolean().optional().default(false),
  status: z.enum(['published', 'draft']).optional().default('published'),
  accentColor: z.string().trim().optional().default('#384B2A'),
  seo: z
    .object({
      metaTitle: z.string().trim().optional().default(''),
      metaDescription: z.string().trim().optional().default(''),
      keywords: z.array(z.string().trim()).optional().default([]),
    })
    .optional(),
});

const categorySchema = z.object({
  name: z.string().trim().min(2).max(60),
  slug: z.string().trim().optional(),
  description: z.string().trim().max(400).optional().default(''),
  image: z
    .object({
      url: z.string().trim().optional().default(''),
      publicId: z.string().trim().optional().default(''),
    })
    .optional(),
  sortOrder: z.coerce.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

module.exports = {
  productSchema,
  categorySchema,
};
