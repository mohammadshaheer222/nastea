'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Plus,
  Trash2,
  ChevronDown,
  Globe,
  ExternalLink,
  Check,
} from 'lucide-react';
import {
  CmsContent,
  CmsProduct,
  buildWhatsappUrl,
} from '@/data/defaultCmsContent';
import WhatsappIcon from '../WhatsappIcon';

const PRODUCT_IMAGE_PRESETS = [
  { label: 'Green Tea Leaf Jar', url: '/images/products/green-tea-leaf.png' },
  { label: 'Badam Milk Powder Jar', url: '/images/products/badam-milk-powder.png' },
  { label: 'Chocolate Tea Jar', url: '/images/products/chocolate-tea-powder.png' },
  { label: 'Premium CTC Tea Jar', url: '/images/products/premium-ctc-tea.png' },
];

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 w-full">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">{label}</span>
        {hint && <span className="text-[11px] text-slate-400">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

export const INPUT_CLS =
  'min-h-[42px] w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-[#16A34A] focus:bg-white focus:ring-2 focus:ring-[#16A34A]/15';

export const TEXTAREA_CLS =
  'w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-[#16A34A] focus:bg-white focus:ring-2 focus:ring-[#16A34A]/15 resize-y';

export function HeroBrandEditor({
  draft,
  onChange,
}: {
  draft: CmsContent;
  onChange: (next: CmsContent) => void;
}) {
  return (
    <div className="grid grid-cols-12 mob-land:grid-cols-1 gap-5">
      <div className="col-span-7 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <h3 className="text-sm font-bold text-slate-900">Brand & Hero Settings</h3>
        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Brand Name">
            <input
              className={INPUT_CLS}
              value={draft.brand.name}
              onChange={(e) =>
                onChange({
                  ...draft,
                  brand: { ...draft.brand, name: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Tagline">
            <input
              className={INPUT_CLS}
              value={draft.brand.tagline}
              onChange={(e) =>
                onChange({
                  ...draft,
                  brand: { ...draft.brand, tagline: e.target.value },
                })
              }
            />
          </Field>
        </div>

        <Field label="Logo Image Path / URL">
          <input
            className={INPUT_CLS}
            value={draft.brand.logoUrl}
            onChange={(e) =>
              onChange({
                ...draft,
                brand: { ...draft.brand, logoUrl: e.target.value },
              })
            }
          />
        </Field>

        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Hero CTA Button Label">
            <input
              className={INPUT_CLS}
              value={draft.hero.ctaLabel}
              onChange={(e) =>
                onChange({
                  ...draft,
                  hero: { ...draft.hero, ctaLabel: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Animated Floating Tea Leaves">
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...draft,
                  hero: {
                    ...draft.hero,
                    showFloatingLeaves: !draft.hero.showFloatingLeaves,
                  },
                })
              }
              className={`min-h-[42px] rounded-2xl px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                draft.hero.showFloatingLeaves
                  ? 'bg-[#16A34A]/10 text-[#15803D] border border-[#16A34A]/30'
                  : 'bg-slate-100 text-slate-500 border border-slate-200'
              }`}
            >
              <span>
                {draft.hero.showFloatingLeaves
                  ? 'Floating Leaves Enabled'
                  : 'Floating Leaves Hidden'}
              </span>
              {draft.hero.showFloatingLeaves && <Check className="w-4 h-4" />}
            </button>
          </Field>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Navbar Button Labels
          </h4>
          <div className="grid grid-cols-5 mob-land:grid-cols-2 gap-3">
            {(
              [
                { key: 'home', label: 'Home' },
                { key: 'about', label: 'About' },
                { key: 'products', label: 'Products' },
                { key: 'reviews', label: 'Reviews' },
                { key: 'contact', label: 'Contact' },
              ] as const
            ).map((item) => (
              <Field key={item.key} label={item.label}>
                <input
                  className={INPUT_CLS}
                  value={draft.navLinks?.[item.key] || ''}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      navLinks: {
                        ...draft.navLinks,
                        [item.key]: e.target.value,
                      },
                    })
                  }
                />
              </Field>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-5 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Homepage Section Headings</h3>
          <span className="text-[11px] font-medium text-slate-400">Live Preview</span>
        </div>

        <Field label="Products Heading">
          <input
            className={INPUT_CLS}
            value={draft.homeSections.productsTitle}
            onChange={(e) =>
              onChange({
                ...draft,
                homeSections: { ...draft.homeSections, productsTitle: e.target.value },
              })
            }
          />
        </Field>
        <Field label="View All Button Label">
          <input
            className={INPUT_CLS}
            value={draft.homeSections.viewAllLabel}
            onChange={(e) =>
              onChange({
                ...draft,
                homeSections: { ...draft.homeSections, viewAllLabel: e.target.value },
              })
            }
          />
        </Field>
        <Field label="Benefits Section Heading">
          <input
            className={INPUT_CLS}
            value={draft.homeSections.benefitsTitle}
            onChange={(e) =>
              onChange({
                ...draft,
                homeSections: { ...draft.homeSections, benefitsTitle: e.target.value },
              })
            }
          />
        </Field>
        <Field label="Reviews Section Heading">
          <input
            className={INPUT_CLS}
            value={draft.homeSections.reviewsTitle}
            onChange={(e) =>
              onChange({
                ...draft,
                homeSections: { ...draft.homeSections, reviewsTitle: e.target.value },
              })
            }
          />
        </Field>
        <Field label="FAQ Section Heading">
          <input
            className={INPUT_CLS}
            value={draft.homeSections.faqTitle}
            onChange={(e) =>
              onChange({
                ...draft,
                homeSections: { ...draft.homeSections, faqTitle: e.target.value },
              })
            }
          />
        </Field>
      </div>
    </div>
  );
}

export function ProductsEditor({
  draft,
  searchQuery,
  onChange,
}: {
  draft: CmsContent;
  searchQuery: string;
  onChange: (next: CmsContent) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(
    draft.products[0]?.id || null
  );

  const filtered = draft.products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateProduct = (id: string, patch: Partial<CmsProduct>) => {
    onChange({
      ...draft,
      products: draft.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const addNewProduct = () => {
    const newId = `p${Date.now().toString().slice(-4)}`;
    const newProd: CmsProduct = {
      id: newId,
      slug: `nastea-blend-${newId}`,
      name: 'New Tea Powder Blend',
      category: 'tea',
      tagline: 'Pure Goodness in Every Cup',
      headline: 'FRESHLY CRAFTED NATURAL TEA BLEND',
      closingLine: 'MAKE EVERY MOMENT REFRESHING!',
      netWeight: '250g',
      description: 'Fresh aromatic tea powder blend packed in 250g sealed jars.',
      image: '/images/products/green-tea-leaf.png',
      gallery: ['/images/products/green-tea-leaf.png'],
      badge: 'New',
      rating: 4.8,
      reviewCount: 25,
      price: '₹299',
      numericPrice: 299,
      variants: [
        { size: '250g', price: '₹299', numericPrice: 299, isPopular: true },
        { size: '500g', price: '₹549', numericPrice: 549 },
      ],
      highlightsTitle: 'PRODUCT HIGHLIGHTS',
      highlights: ['100% Natural Flavour', 'Fresh Sealed 250g Jar'],
      preparationTitle: 'HOW TO PREPARE',
      preparationSteps: [
        '1. Boil fresh water or milk.',
        '2. Add 1 teaspoon of tea powder.',
        '3. Brew 2–3 minutes and serve.',
      ],
      ingredientsNote: 'Carefully selected pure natural tea ingredients. Net Weight: 250g.',
      returnPolicy: 'Unopened jars may be returned within 7 days of delivery.',
    };
    onChange({ ...draft, products: [...draft.products, newProd] });
    setExpandedId(newId);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Showing {filtered.length} of {draft.products.length} products
        </p>
        <button
          type="button"
          onClick={addNewProduct}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((product) => {
          const isOpen = expandedId === product.id;
          return (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setExpandedId(isOpen ? null : product.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setExpandedId(isOpen ? null : product.id);
                  }
                }}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-12 h-14 rounded-2xl bg-[#F3F6F4] shrink-0 overflow-hidden border border-slate-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {product.name}
                      </h4>
                      <span className="rounded-2xl bg-[#DDE9DE] px-2 py-0.5 text-[10px] font-bold text-[#02543F]">
                        {product.netWeight}
                      </span>
                      <span className="text-xs font-bold text-[#16A34A]">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {product.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (draft.products.length <= 1) return;
                      onChange({
                        ...draft,
                        products: draft.products.filter((p) => p.id !== product.id),
                      });
                    }}
                    title="Delete product"
                    className="p-2 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#16A34A]' : ''
                    }`}
                  />
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-slate-100 p-4 sm:p-6 bg-slate-50/40 flex flex-col gap-5">
                  <div className="grid grid-cols-3 mob-land:grid-cols-1 gap-4">
                    <Field label="Product Name">
                      <input
                        className={INPUT_CLS}
                        value={product.name}
                        onChange={(e) =>
                          updateProduct(product.id, { name: e.target.value })
                        }
                      />
                    </Field>
                    <Field label="Tagline">
                      <input
                        className={INPUT_CLS}
                        value={product.tagline}
                        onChange={(e) =>
                          updateProduct(product.id, { tagline: e.target.value })
                        }
                      />
                    </Field>
                    <Field label="Category">
                      <select
                        className={INPUT_CLS}
                        value={product.category}
                        onChange={(e) =>
                          updateProduct(product.id, {
                            category: e.target.value as 'tea' | 'milk',
                          })
                        }
                      >
                        <option value="tea">Tea Powder</option>
                        <option value="milk">Milk Blend</option>
                      </select>
                    </Field>
                  </div>

                  <div className="grid grid-cols-4 mob-land:grid-cols-2 gap-4">
                    <Field label="Display Price">
                      <input
                        className={INPUT_CLS}
                        value={product.price}
                        onChange={(e) => {
                          const val = e.target.value;
                          const num = Number(val.replace(/[^\d]/g, '')) || 0;
                          const nextVariants = [...product.variants];
                          if (nextVariants[0]) {
                            nextVariants[0] = {
                              ...nextVariants[0],
                              price: val,
                              numericPrice: num,
                            };
                          }
                          updateProduct(product.id, {
                            price: val,
                            numericPrice: num,
                            variants: nextVariants,
                          });
                        }}
                      />
                    </Field>
                    <Field label="Net Weight">
                      <input
                        className={INPUT_CLS}
                        value={product.netWeight}
                        onChange={(e) =>
                          updateProduct(product.id, { netWeight: e.target.value })
                        }
                      />
                    </Field>
                    <Field label="Rating">
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="5"
                        className={INPUT_CLS}
                        value={product.rating}
                        onChange={(e) =>
                          updateProduct(product.id, {
                            rating: Number(e.target.value) || 4.8,
                          })
                        }
                      />
                    </Field>
                    <Field label="Badge">
                      <input
                        className={INPUT_CLS}
                        value={product.badge || ''}
                        onChange={(e) =>
                          updateProduct(product.id, { badge: e.target.value })
                        }
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
                    <Field label="Image Path / URL">
                      <input
                        className={INPUT_CLS}
                        value={product.image}
                        onChange={(e) =>
                          updateProduct(product.id, {
                            image: e.target.value,
                            gallery: [e.target.value],
                          })
                        }
                      />
                    </Field>
                    <Field label="Quick Jar Image Preset">
                      <select
                        className={INPUT_CLS}
                        value={product.image}
                        onChange={(e) =>
                          updateProduct(product.id, {
                            image: e.target.value,
                            gallery: [e.target.value],
                          })
                        }
                      >
                        {PRODUCT_IMAGE_PRESETS.map((preset) => (
                          <option key={preset.url} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Description">
                    <textarea
                      rows={3}
                      className={TEXTAREA_CLS}
                      value={product.description}
                      onChange={(e) =>
                        updateProduct(product.id, { description: e.target.value })
                      }
                    />
                  </Field>

                  <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
                    <Field label="Why Choose / Highlights (one per line)">
                      <textarea
                        rows={5}
                        className={TEXTAREA_CLS}
                        value={product.highlights.join('\n')}
                        onChange={(e) =>
                          updateProduct(product.id, {
                            highlights: e.target.value
                              .split('\n')
                              .map((l) => l.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </Field>
                    <Field label="Preparation / Brewing Steps (one per line)">
                      <textarea
                        rows={5}
                        className={TEXTAREA_CLS}
                        value={product.preparationSteps.join('\n')}
                        onChange={(e) =>
                          updateProduct(product.id, {
                            preparationSteps: e.target.value
                              .split('\n')
                              .map((l) => l.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </Field>
                  </div>

                  {/* Variants */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-slate-700">
                      Pack Size Variants
                    </span>
                    <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-3">
                      {product.variants.map((v, vIdx) => (
                        <div
                          key={vIdx}
                          className="rounded-2xl bg-white border border-slate-200 p-3 grid grid-cols-2 gap-2"
                        >
                          <input
                            className={INPUT_CLS}
                            placeholder="Size (e.g. 250g)"
                            value={v.size}
                            onChange={(e) => {
                              const nextVars = [...product.variants];
                              nextVars[vIdx] = { ...v, size: e.target.value };
                              updateProduct(product.id, { variants: nextVars });
                            }}
                          />
                          <input
                            className={INPUT_CLS}
                            placeholder="Price (e.g. ₹299)"
                            value={v.price}
                            onChange={(e) => {
                              const nextVars = [...product.variants];
                              const val = e.target.value;
                              nextVars[vIdx] = {
                                ...v,
                                price: val,
                                numericPrice: Number(val.replace(/[^\d]/g, '')) || 0,
                              };
                              updateProduct(product.id, { variants: nextVars });
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BenefitsReviewsFaqEditor({
  section,
  draft,
  onChange,
}: {
  section: 'benefits' | 'reviews' | 'faqs';
  draft: CmsContent;
  onChange: (next: CmsContent) => void;
}) {
  if (section === 'benefits') {
    return (
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          {draft.benefits.map((b, idx) => (
            <div
              key={b.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
                  Pillar #{idx + 1}
                </span>
              </div>
              <Field label="Title">
                <input
                  className={INPUT_CLS}
                  value={b.name}
                  onChange={(e) => {
                    const next = [...draft.benefits];
                    next[idx] = { ...b, name: e.target.value };
                    onChange({ ...draft, benefits: next });
                  }}
                />
              </Field>
              <Field label="Subtitle">
                <input
                  className={INPUT_CLS}
                  value={b.role}
                  onChange={(e) => {
                    const next = [...draft.benefits];
                    next[idx] = { ...b, role: e.target.value };
                    onChange({ ...draft, benefits: next });
                  }}
                />
              </Field>
              <Field label="Description">
                <textarea
                  rows={3}
                  className={TEXTAREA_CLS}
                  value={b.benefit}
                  onChange={(e) => {
                    const next = [...draft.benefits];
                    next[idx] = { ...b, benefit: e.target.value };
                    onChange({ ...draft, benefits: next });
                  }}
                />
              </Field>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'reviews') {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              onChange({
                ...draft,
                reviews: [
                  {
                    id: `r-${Date.now()}`,
                    name: 'New Customer',
                    role: 'Tea Lover',
                    company: 'India',
                    avatar: 'NC',
                    quote: 'Fresh aroma and rich flavour in every cup!',
                  },
                  ...draft.reviews,
                ],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Review</span>
          </button>
        </div>

        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          {draft.reviews.map((r, idx) => (
            <div
              key={r.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  {r.featuredImage ? 'Featured Product Card' : 'Customer Quote'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      reviews: draft.reviews.filter((item) => item.id !== r.id),
                    })
                  }
                  className="p-1.5 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {r.featuredImage ? (
                <>
                  <Field label="Featured Tag">
                    <input
                      className={INPUT_CLS}
                      value={r.featuredTag || ''}
                      onChange={(e) => {
                        const next = [...draft.reviews];
                        next[idx] = { ...r, featuredTag: e.target.value };
                        onChange({ ...draft, reviews: next });
                      }}
                    />
                  </Field>
                  <Field label="Featured Overlay Title">
                    <input
                      className={INPUT_CLS}
                      value={r.featuredTitle || ''}
                      onChange={(e) => {
                        const next = [...draft.reviews];
                        next[idx] = { ...r, featuredTitle: e.target.value };
                        onChange({ ...draft, reviews: next });
                      }}
                    />
                  </Field>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-2">
                    <Field label="Name">
                      <input
                        className={INPUT_CLS}
                        value={r.name}
                        onChange={(e) => {
                          const next = [...draft.reviews];
                          next[idx] = { ...r, name: e.target.value };
                          onChange({ ...draft, reviews: next });
                        }}
                      />
                    </Field>
                    <Field label="Role">
                      <input
                        className={INPUT_CLS}
                        value={r.role}
                        onChange={(e) => {
                          const next = [...draft.reviews];
                          next[idx] = { ...r, role: e.target.value };
                          onChange({ ...draft, reviews: next });
                        }}
                      />
                    </Field>
                    <Field label="City">
                      <input
                        className={INPUT_CLS}
                        value={r.company}
                        onChange={(e) => {
                          const next = [...draft.reviews];
                          next[idx] = { ...r, company: e.target.value };
                          onChange({ ...draft, reviews: next });
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Review Quote">
                    <textarea
                      rows={3}
                      className={TEXTAREA_CLS}
                      value={r.quote}
                      onChange={(e) => {
                        const next = [...draft.reviews];
                        next[idx] = { ...r, quote: e.target.value };
                        onChange({ ...draft, reviews: next });
                      }}
                    />
                  </Field>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() =>
            onChange({
              ...draft,
              faqs: [
                ...draft.faqs,
                {
                  id: `faq-${Date.now()}`,
                  question: 'New Frequently Asked Question?',
                  answer: 'Enter a clear helpful answer for Nastea customers.',
                },
              ],
            })
          }
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {draft.faqs.map((f, idx) => (
          <div
            key={f.id}
            className="rounded-2xl bg-white border border-slate-200/80 p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#16A34A]">
                Question #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...draft,
                    faqs: draft.faqs.filter((item) => item.id !== f.id),
                  })
                }
                className="p-1.5 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <Field label="Question">
              <input
                className={INPUT_CLS}
                value={f.question}
                onChange={(e) => {
                  const next = [...draft.faqs];
                  next[idx] = { ...f, question: e.target.value };
                  onChange({ ...draft, faqs: next });
                }}
              />
            </Field>
            <Field label="Answer">
              <textarea
                rows={3}
                className={TEXTAREA_CLS}
                value={f.answer}
                onChange={(e) => {
                  const next = [...draft.faqs];
                  next[idx] = { ...f, answer: e.target.value };
                  onChange({ ...draft, faqs: next });
                }}
              />
            </Field>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutEditor({
  draft,
  onChange,
}: {
  draft: CmsContent;
  onChange: (next: CmsContent) => void;
}) {
  return (
    <div className="grid grid-cols-12 mob-land:grid-cols-1 gap-5">
      <div className="col-span-7 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4">
        <h3 className="text-sm font-bold text-slate-900">About Page Hero</h3>
        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Hero Badge">
            <input
              className={INPUT_CLS}
              value={draft.about.badge}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, badge: e.target.value },
                })
              }
            />
          </Field>
          <Field label="WhatsApp CTA Label">
            <input
              className={INPUT_CLS}
              value={draft.about.ctaLabel}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, ctaLabel: e.target.value },
                })
              }
            />
          </Field>
        </div>
        <Field label="Hero Main Title">
          <input
            className={INPUT_CLS}
            value={draft.about.title}
            onChange={(e) =>
              onChange({
                ...draft,
                about: { ...draft.about, title: e.target.value },
              })
            }
          />
        </Field>
        <Field label="Hero Subtitle">
          <textarea
            rows={3}
            className={TEXTAREA_CLS}
            value={draft.about.subtitle}
            onChange={(e) =>
              onChange({
                ...draft,
                about: { ...draft.about, subtitle: e.target.value },
              })
            }
          />
        </Field>
      </div>

      <div className="col-span-5 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4">
        <h3 className="text-sm font-bold text-slate-900">Stats & Story</h3>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Stat 1 Value">
            <input
              className={INPUT_CLS}
              value={draft.about.stat1Value}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, stat1Value: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Stat 1 Label">
            <input
              className={INPUT_CLS}
              value={draft.about.stat1Label}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, stat1Label: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Stat 2 Value">
            <input
              className={INPUT_CLS}
              value={draft.about.stat2Value}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, stat2Value: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Stat 2 Label">
            <input
              className={INPUT_CLS}
              value={draft.about.stat2Label}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, stat2Label: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Stat 3 Value">
            <input
              className={INPUT_CLS}
              value={draft.about.stat3Value}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, stat3Value: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Stat 3 Label">
            <input
              className={INPUT_CLS}
              value={draft.about.stat3Label}
              onChange={(e) =>
                onChange({
                  ...draft,
                  about: { ...draft.about, stat3Label: e.target.value },
                })
              }
            />
          </Field>
        </div>
        <Field label="Story Box Heading">
          <input
            className={INPUT_CLS}
            value={draft.about.storyHeading}
            onChange={(e) =>
              onChange({
                ...draft,
                about: { ...draft.about, storyHeading: e.target.value },
              })
            }
          />
        </Field>
        <Field label="Story Box Body">
          <textarea
            rows={2}
            className={TEXTAREA_CLS}
            value={draft.about.storyBody}
            onChange={(e) =>
              onChange({
                ...draft,
                about: { ...draft.about, storyBody: e.target.value },
              })
            }
          />
        </Field>
      </div>
    </div>
  );
}

export function WhatsappContactFooterEditor({
  draft,
  onChange,
}: {
  draft: CmsContent;
  onChange: (next: CmsContent) => void;
}) {
  const testHref = buildWhatsappUrl(
    draft.contact.whatsappNumber,
    `${draft.contact.whatsappMessagePrefix} Nastea 250g Tea Powder.`
  );

  return (
    <div className="grid grid-cols-12 mob-land:grid-cols-1 gap-5">
      <div className="col-span-6 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900">
            WhatsApp & Global Contact Number
          </h3>
          <a
            href={testHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#16A34A]/10 px-2.5 py-1 text-[11px] font-bold text-[#15803D] hover:bg-[#16A34A]/20"
          >
            <WhatsappIcon className="w-3.5 h-3.5" />
            <span>Test Link</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <Field
          label="WhatsApp Number (Updates Footer, Header, Contact & All Product Pages)"
          hint="Include country code e.g. +91 70342 71777"
        >
          <input
            className={INPUT_CLS}
            value={draft.contact.whatsappNumber}
            onChange={(e) =>
              onChange({
                ...draft,
                contact: { ...draft.contact, whatsappNumber: e.target.value },
              })
            }
          />
        </Field>

        <Field label="Default WhatsApp Order Greeting">
          <input
            className={INPUT_CLS}
            value={draft.contact.whatsappMessagePrefix}
            onChange={(e) =>
              onChange({
                ...draft,
                contact: {
                  ...draft.contact,
                  whatsappMessagePrefix: e.target.value,
                },
              })
            }
          />
        </Field>

        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Contact Email">
            <input
              className={INPUT_CLS}
              value={draft.contact.email}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: { ...draft.contact, email: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Pack Label">
            <input
              className={INPUT_CLS}
              value={draft.contact.packLabel}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: { ...draft.contact, packLabel: e.target.value },
                })
              }
            />
          </Field>
        </div>

        <Field label="Origin / Region Label">
          <input
            className={INPUT_CLS}
            value={draft.contact.originLabel}
            onChange={(e) =>
              onChange({
                ...draft,
                contact: { ...draft.contact, originLabel: e.target.value },
              })
            }
          />
        </Field>
      </div>

      <div className="col-span-6 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4">
        <h3 className="text-sm font-bold text-slate-900">Contact Page & Footer</h3>
        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Contact Page Badge">
            <input
              className={INPUT_CLS}
              value={draft.contactPage.badge}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contactPage: { ...draft.contactPage, badge: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Contact Page Heading">
            <input
              className={INPUT_CLS}
              value={draft.contactPage.title}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contactPage: { ...draft.contactPage, title: e.target.value },
                })
              }
            />
          </Field>
        </div>
        <Field label="Contact Page Subtitle">
          <textarea
            rows={2}
            className={TEXTAREA_CLS}
            value={draft.contactPage.subtitle}
            onChange={(e) =>
              onChange({
                ...draft,
                contactPage: { ...draft.contactPage, subtitle: e.target.value },
              })
            }
          />
        </Field>
        <Field label="Footer Brand Description">
          <textarea
            rows={2}
            className={TEXTAREA_CLS}
            value={draft.footer.description}
            onChange={(e) =>
              onChange({
                ...draft,
                footer: { ...draft.footer, description: e.target.value },
              })
            }
          />
        </Field>
        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Footer Slogan">
            <input
              className={INPUT_CLS}
              value={draft.footer.slogan}
              onChange={(e) =>
                onChange({
                  ...draft,
                  footer: { ...draft.footer, slogan: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Copyright Text">
            <input
              className={INPUT_CLS}
              value={draft.footer.copyrightText}
              onChange={(e) =>
                onChange({
                  ...draft,
                  footer: { ...draft.footer, copyrightText: e.target.value },
                })
              }
            />
          </Field>
        </div>
      </div>
    </div>
  );
}

export function SeoEditor({
  draft,
  onChange,
}: {
  draft: CmsContent;
  onChange: (next: CmsContent) => void;
}) {
  return (
    <div className="grid grid-cols-12 mob-land:grid-cols-1 gap-5">
      <div className="col-span-7 mob-land:col-span-1 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#16A34A]" />
          <h3 className="text-sm font-bold text-slate-900">
            SEO, Open Graph & Search Schema
          </h3>
        </div>

        <Field
          label="Meta Title"
          hint={`${draft.seo.metaTitle.length}/60 recommended`}
        >
          <input
            className={INPUT_CLS}
            value={draft.seo.metaTitle}
            onChange={(e) =>
              onChange({
                ...draft,
                seo: { ...draft.seo, metaTitle: e.target.value },
              })
            }
          />
        </Field>

        <Field
          label="Meta Description"
          hint={`${draft.seo.metaDescription.length}/160 recommended`}
        >
          <textarea
            rows={3}
            className={TEXTAREA_CLS}
            value={draft.seo.metaDescription}
            onChange={(e) =>
              onChange({
                ...draft,
                seo: { ...draft.seo, metaDescription: e.target.value },
              })
            }
          />
        </Field>

        <Field label="SEO Keywords (comma-separated)">
          <textarea
            rows={2}
            className={TEXTAREA_CLS}
            value={draft.seo.keywords}
            onChange={(e) =>
              onChange({
                ...draft,
                seo: { ...draft.seo, keywords: e.target.value },
              })
            }
          />
        </Field>

        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Canonical Site URL">
            <input
              className={INPUT_CLS}
              value={draft.seo.siteUrl}
              onChange={(e) =>
                onChange({
                  ...draft,
                  seo: { ...draft.seo, siteUrl: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Twitter / X Handle">
            <input
              className={INPUT_CLS}
              value={draft.seo.twitterHandle}
              onChange={(e) =>
                onChange({
                  ...draft,
                  seo: { ...draft.seo, twitterHandle: e.target.value },
                })
              }
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
          <Field label="Open Graph Title">
            <input
              className={INPUT_CLS}
              value={draft.seo.ogTitle}
              onChange={(e) =>
                onChange({
                  ...draft,
                  seo: { ...draft.seo, ogTitle: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Open Graph / SEO Image URL">
            <div className="flex flex-col gap-2">
              <input
                className={INPUT_CLS}
                value={draft.seo.ogImage}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    seo: { ...draft.seo, ogImage: e.target.value },
                  })
                }
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...draft,
                    seo: {
                      ...draft.seo,
                      ogImage: draft.brand.logoUrl || '/images/nastea-logo.png',
                    },
                  })
                }
                className="self-start text-[11px] font-bold text-[#16A34A] hover:underline cursor-pointer"
              >
                Use Brand Logo ({draft.brand.logoUrl || '/images/nastea-logo.png'})
              </button>
            </div>
          </Field>
        </div>
      </div>

      <div className="col-span-5 mob-land:col-span-1 flex flex-col gap-4">
        <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col gap-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Google Search & Social Preview
          </span>
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <img
                src={draft.brand.logoUrl || '/images/nastea-logo.png'}
                alt={draft.brand.name}
                className="w-5 h-5 rounded object-contain bg-white border border-slate-200 p-0.5 shrink-0"
              />
              <span className="text-xs text-slate-500 truncate">
                {draft.seo.siteUrl || 'https://nastea.in'}
              </span>
            </div>
            <p className="text-base font-semibold text-blue-700 leading-snug">
              {draft.seo.metaTitle || 'Nastea — Pure Natural Tea Powder'}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
              {draft.seo.metaDescription}
            </p>
            <div className="mt-1 rounded-2xl border border-slate-200/80 bg-white p-3 flex items-center justify-center">
              <img
                src={
                  draft.seo.ogImage ||
                  draft.brand.logoUrl ||
                  '/images/nastea-logo.png'
                }
                alt="SEO Open Graph Preview"
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-[#16A34A]/10 border border-[#16A34A]/20 p-3.5 text-xs text-[#15803D]">
            Dynamic <strong>Organization</strong> & <strong>Product</strong> JSON-LD schema markup, site favicon, <code>sitemap.xml</code>, and Open Graph / Twitter images use your logo automatically.
          </div>
        </div>
      </div>
    </div>
  );
}
