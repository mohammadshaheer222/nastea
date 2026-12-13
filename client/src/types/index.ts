export interface ProductImage {
  url: string;
  publicId?: string;
  alt?: string;
}

export interface ProductVariant {
  _id: string;
  weight: string;
  sku?: string;
  price: number;
  compareAtPrice?: number | null;
  stock: number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: { url?: string; publicId?: string };
  sortOrder?: number;
  isActive: boolean;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  variants: ProductVariant[];
  category: Category | string;
  flavorNotes: string[];
  benefits: string[];
  ingredients: string;
  brewingGuide: {
    waterTemp: string;
    steepTime: string;
    dosage: string;
    steps: string[];
  };
  rating: {
    average: number;
    count: number;
  };
  isFeatured: boolean;
  status: 'published' | 'draft';
  accentColor: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt?: string;
}

export interface Review {
  _id: string;
  product: string | { _id: string; name: string; slug: string };
  authorName: string;
  rating: number;
  title?: string;
  comment: string;
  isVerifiedPurchase: boolean;
  isApproved: boolean;
  createdAt: string;
}

export interface UserAddress {
  _id?: string;
  label?: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
  addresses?: UserAddress[];
  createdAt?: string;
}

export interface OrderItem {
  product: string;
  name: string;
  slug: string;
  image: string;
  variantId?: string;
  weight: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user?: string | { name: string; email: string } | null;
  guestEmail?: string;
  items: OrderItem[];
  shippingAddress: {
    fullName: string;
    phone: string;
    email: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: 'COD' | 'Stripe' | 'Razorpay';
  paymentStatus: 'Pending' | 'Paid' | 'Failed' | 'Refunded';
  orderStatus: 'Pending' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
  statusHistory?: { status: string; note: string; updatedAt: string }[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  coupon?: { code?: string; discountType?: string; discountValue?: number };
  notes?: string;
  createdAt: string;
}

export interface Coupon {
  _id: string;
  code: string;
  description?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscountAmount?: number | null;
  usageLimit?: number | null;
  usedCount: number;
  expiresAt?: string | null;
  isActive: boolean;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Read' | 'Replied' | 'Archived';
  adminNote?: string;
  createdAt: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  announcementBar: { text: string; isActive: boolean };
  hero: {
    headline: string;
    subheadline: string;
    featuredProductSlug: string;
    ctaLabel: string;
    ctaHref: string;
  };
  banners: {
    _id?: string;
    title: string;
    subtitle: string;
    imageUrl: string;
    ctaText: string;
    ctaLink: string;
    isActive: boolean;
  }[];
  shippingConfig: {
    currencyCode: string;
    currencySymbol: string;
    freeShippingThreshold: number;
    flatShippingFee: number;
    lowStockThreshold: number;
  };
  contactInfo: {
    email: string;
    phone: string;
    address: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    twitter: string;
    youtube: string;
  };
  seoDefaults: {
    metaTitle: string;
    metaDescription: string;
  };
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  variantId: string;
  weight: string;
  price: number;
  stock: number;
  quantity: number;
}
