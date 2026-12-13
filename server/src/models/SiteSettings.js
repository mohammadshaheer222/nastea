const mongoose = require('mongoose');

const heroBannerSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, required: true },
    subtitle: { type: String, trim: true, default: '' },
    imageUrl: { type: String, trim: true, default: '' },
    ctaText: { type: String, trim: true, default: 'Shop Collection' },
    ctaLink: { type: String, trim: true, default: '/shop' },
    isActive: { type: Boolean, default: true },
  },
  { _id: true }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: 'default',
    },
    brandName: { type: String, default: 'Nastea' },
    tagline: { type: String, default: 'Pure Natural Tea Powder — Richness in Every Sip' },
    announcementBar: {
      text: { type: String, default: 'Free shipping on orders above ₹499 • 100% Organic Estate Harvest' },
      isActive: { type: Boolean, default: true },
    },
    hero: {
      headline: { type: String, default: 'Choose your natural tea' },
      subheadline: {
        type: String,
        default: 'Small-batch organic tea powders stone-milled for pure aroma, vibrant taste, and daily vitality.',
      },
      featuredProductSlug: { type: String, default: 'nastea-pure-natural-tea-powder' },
      ctaLabel: { type: String, default: 'Explore Blends' },
      ctaHref: { type: String, default: '/shop' },
    },
    banners: [heroBannerSchema],
    shippingConfig: {
      currencyCode: { type: String, default: 'INR' },
      currencySymbol: { type: String, default: '₹' },
      freeShippingThreshold: { type: Number, default: 499 },
      flatShippingFee: { type: Number, default: 49 },
      lowStockThreshold: { type: Number, default: 15 },
    },
    contactInfo: {
      email: { type: String, default: 'care@nastea.in' },
      phone: { type: String, default: '+91 98765 43210' },
      address: { type: String, default: 'Tea Estate Road, Munnar, Kerala 685612, India' },
    },
    socialLinks: {
      instagram: { type: String, default: 'https://instagram.com' },
      facebook: { type: String, default: 'https://facebook.com' },
      twitter: { type: String, default: 'https://x.com' },
      youtube: { type: String, default: 'https://youtube.com' },
    },
    seoDefaults: {
      metaTitle: { type: String, default: 'Nastea | 100% Organic Pure Natural Tea Powder' },
      metaDescription: {
        type: String,
        default:
          'Discover Nastea 100% organic pure natural tea powders — Classic Assam, Chocolate Tea, Lemon Tea, and Green Tea Powder.',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
