const fs = require('fs');
const os = require('os');
const path = require('path');
const mongoose = require('mongoose');
const CmsDocument = require('../models/CmsDocument');

const DATA_DIR = path.join(__dirname, '../../data');
const CMS_FILE = path.join(DATA_DIR, 'cms-content.json');
const TMP_CMS_FILE = path.join(os.tmpdir(), 'nastea-cms-content.json');

const DEFAULT_CMS = {
  brand: {
    name: 'Nastea',
    tagline: 'PURE NATURAL TEA POWDER',
    logoUrl: '/images/nastea-logo.png',
  },
  navLinks: {
    home: 'Home',
    about: 'Our Story',
    products: 'Shop Teas',
    reviews: 'Reviews',
    contact: 'Contact',
  },
  contact: {
    whatsappNumber: '+91 70342 71777',
    whatsappMessagePrefix: 'Hello Nastea! I would like to order:',
    email: 'care@nasteatea.com',
    originLabel: 'Pure Natural Indian Tea',
    packLabel: '250g Fresh Sealed Jars',
  },
  hero: {
    ctaLabel: 'SHOP NOW',
    showFloatingLeaves: true,
  },
  homeSections: {
    productsTitle: 'Pure Natural Tea, Packed With Care',
    viewAllLabel: 'VIEW ALL PRODUCTS',
    benefitsTitle: 'Pure Goodness in Every Cup',
    reviewsTitle: 'What Our Customers Are Saying',
    faqTitle: 'Frequently Asked Questions',
  },
  about: {
    badge: 'OUR STORY & CRAFT',
    title: 'Crafted For Pure Tea Moments',
    subtitle:
      'From crisp antioxidant-rich green tea leaves and classic Indian CTC tea to creamy badam milk and chocolate tea blends — every Nastea 250g jar brings natural freshness to your cup.',
    storyHeading: 'Every Cup, A New Experience',
    storyBody:
      'Nastea brings together carefully selected tea leaves and delightful everyday flavours designed for effortless preparation at home — hot or chilled.',
    ritualsHeading: 'Brewing Rituals Across Our 4 Signature Jars',
    ctaLabel: 'Order on WhatsApp',
    stat1Value: '4',
    stat1Label: 'Signature Blends',
    stat2Value: '250g',
    stat2Label: 'Fresh Sealed Packs',
    stat3Value: '100%',
    stat3Label: 'Organic Leaf Selection',
  },
  contactPage: {
    badge: 'GET IN TOUCH',
    title: 'Contact Nastea',
    subtitle:
      'Questions about wholesale 250g packs, retail orders, or brewing tips? Reach out via WhatsApp or send us a message.',
  },
  footer: {
    description:
      'Pure Natural Tea Powder crafted for everyday refreshment — featuring carefully selected Green Tea Leaf, Royal Badam Milk, Chocolate Tea, and Premium CTC Tea in 250g packs.',
    ctaLabel: 'Explore All Blends',
    detailsHeading: 'Contact & Packs',
    slogan: 'EVERY CUP, A NEW EXPERIENCE',
    copyrightText: 'Nastea · Pure Natural Tea Powder. All rights reserved.',
  },
  seo: {
    siteUrl: 'https://nastea.in',
    metaTitle: 'Nastea — Pure Natural Tea Powder | Green Tea, Badam Milk, Chocolate & CTC Tea',
    metaDescription:
      'Shop Nastea 100% Organic Pure Natural Tea Powder in 250g fresh-sealed jars: Green Tea Leaf, Badam Milk Powder, Chocolate Tea Powder, and Premium CTC Tea. Order directly on WhatsApp.',
    keywords:
      'Nastea, tea powder, pure natural tea powder, green tea leaf 250g, badam milk powder, chocolate tea powder, premium CTC tea, organic tea India',
    ogTitle: 'Nastea — Pure Natural Tea Powder',
    ogDescription:
      'Discover Green Tea Leaf, Badam Milk Powder, Chocolate Tea Powder, and Premium CTC Tea in 250g packs. Fresh aroma & richness in every sip.',
    ogImage: '/images/nastea-logo.png',
    twitterHandle: '@nasteatea',
  },
  products: [
    {
      id: 'p1',
      slug: 'green-tea-leaf',
      name: 'Green Tea Leaf',
      category: 'tea',
      tagline: 'Pure Goodness in Every Cup',
      headline: 'DISCOVER THE NATURAL WAY TO REFRESH!',
      closingLine: 'MAKE EVERY MOMENT REFRESHING!',
      netWeight: '250g',
      description:
        'Experience the refreshing taste of carefully selected green tea leaves. Nastea Green Tea Leaf brings you a delightful tea experience with a delicate aroma, naturally fresh flavour and soothing goodness in every cup.',
      image: '/images/products/green-tea-leaf.png',
      gallery: ['/images/products/green-tea-leaf.png'],
      badge: '100% Organic',
      rating: 4.9,
      reviewCount: 312,
      price: '₹299',
      numericPrice: 299,
      variants: [
        { size: '250g', price: '₹299', numericPrice: 299, isPopular: true },
        { size: '500g', price: '₹549', numericPrice: 549 },
      ],
      highlightsTitle: 'WHY CHOOSE NASTEA GREEN TEA?',
      highlights: [
        'Naturally Refreshing – A light and refreshing beverage for your everyday routine.',
        'Rich in Antioxidants – Green tea naturally contains beneficial plant compounds called catechins.',
        'Light & Soothing – Enjoy its delicate taste and refreshing aroma.',
        'Everyday Wellness – A simple addition to a balanced and healthy lifestyle.',
        'Pure Tea Experience – Enjoy the authentic character of green tea leaves.',
      ],
      preparationTitle: 'THE PERFECT CUP, EVERY TIME',
      preparationSubtitle: 'BREWING INSTRUCTIONS',
      preparationSteps: [
        '1. Boil fresh drinking water.',
        '2. Allow the water to cool slightly.',
        '3. Add 1 teaspoon of green tea leaves.',
        '4. Steep for 2–3 minutes.',
        '5. Strain and enjoy your refreshing cup.',
      ],
      ingredientsNote:
        '100% Pure, Carefully Selected Green Tea Leaves (250g | Pure Goodness in Every Cup). Naturally rich in plant compounds called catechins with zero artificial additives.',
      returnPolicy:
        'All Nastea jars are packed fresh in food-grade sealed containers. Unopened jars may be returned within 7 days of delivery for a full refund or replacement.',
    },
    {
      id: 'p2',
      slug: 'badam-milk-powder',
      name: 'Badam Milk Powder',
      category: 'milk',
      tagline: 'The Royal Taste of Badam',
      headline: 'A DELIGHTFUL BLEND OF CREAMINESS & BADAM FLAVOUR!',
      closingLine: "MAKE YOUR MILK MOMENTS SPECIAL!\nNastea – A Taste You'll Love!",
      netWeight: '250g',
      description:
        'Indulge in the rich, delicious taste of almonds with Nastea Badam Milk Powder. Specially made to give your milk a delightful flavour and creamy experience, every cup brings a little extra happiness to your day.',
      image: '/images/products/badam-milk-powder.png',
      gallery: ['/images/products/badam-milk-powder.png'],
      badge: 'Family Favourite',
      rating: 4.8,
      reviewCount: 187,
      price: '₹279',
      numericPrice: 279,
      variants: [
        { size: '250g', price: '₹279', numericPrice: 279, isPopular: true },
        { size: '500g', price: '₹499', numericPrice: 499 },
      ],
      highlightsTitle: 'PRODUCT HIGHLIGHTS',
      highlights: [
        'Delicious Almond Flavour',
        'Smooth & Creamy Taste',
        'Easy to Prepare',
        'Enjoy Hot or Cold',
        'Perfect for the Whole Family',
      ],
      preparationTitle: 'HOW TO PREPARE',
      preparationSteps: [
        '1. Take a glass of hot or chilled milk.',
        '2. Add 2–3 teaspoons of Nastea Badam Milk Powder.',
        '3. Mix thoroughly until dissolved.',
        '4. Serve and enjoy!',
      ],
      ingredientsNote:
        'Crafted for the royal taste of badam with rich almond flavour and smooth creamy texture. Suitable for both hot comforting milk and chilled refreshing almond milk. Net Weight: 250g.',
      returnPolicy:
        'All Nastea jars are packed fresh in food-grade sealed containers. Unopened jars may be returned within 7 days of delivery for a full refund or replacement.',
    },
    {
      id: 'p3',
      slug: 'chocolate-tea-powder',
      name: 'Chocolate Tea Powder',
      category: 'tea',
      tagline: 'Richness in Every Sip',
      headline: 'A CHOCOLATY TWIST TO YOUR TEA TIME!',
      closingLine: 'MAKE YOUR TEA BREAK CHOCOLATELY SPECIAL!\nNASTEA – EVERY CUP, A NEW EXPERIENCE!',
      netWeight: '250g',
      description:
        'Experience a delightful combination of tea and chocolate with Nastea Chocolate Tea Powder. Enjoy its unique flavour, inviting aroma and delicious taste. A special treat for those who love something different in every cup.',
      image: '/images/products/chocolate-tea-powder.png',
      gallery: ['/images/products/chocolate-tea-powder.png'],
      badge: 'Special Treat',
      rating: 4.8,
      reviewCount: 248,
      price: '₹289',
      numericPrice: 289,
      variants: [
        { size: '250g', price: '₹289', numericPrice: 289, isPopular: true },
        { size: '500g', price: '₹529', numericPrice: 529 },
      ],
      highlightsTitle: 'WHY CHOOSE NASTEA CHOCOLATE TEA?',
      highlights: [
        'Unique Chocolate Flavour – A delicious twist to your regular tea.',
        'Rich Aroma – Enjoy an inviting aroma with every preparation.',
        'Delightful Taste – A satisfying treat for your taste buds.',
        'Easy to Prepare – Convenient for your everyday tea break.',
        'Something Different – Make your tea moments more exciting.',
      ],
      preparationTitle: 'HOW TO PREPARE',
      preparationSteps: [
        '1. Take a cup of hot water or milk, according to the product instructions.',
        '2. Add the recommended quantity of Nastea Chocolate Tea Powder.',
        '3. Stir or brew as directed.',
        '4. Serve hot and enjoy!',
      ],
      ingredientsNote:
        'Unique blend of pure natural tea powder and rich chocolate notes delivering an inviting aroma and delightful taste in every cup. Pack Size / Net Weight: 250g.',
      returnPolicy:
        'All Nastea jars are packed fresh in food-grade sealed containers. Unopened jars may be returned within 7 days of delivery for a full refund or replacement.',
    },
    {
      id: 'p4',
      slug: 'premium-ctc-tea',
      name: 'Premium CTC Tea',
      category: 'tea',
      tagline: 'Pure Natural Tea Powder',
      headline: 'THE PERFECT CUP OF STRONG & RICH TEA!',
      closingLine: 'START YOUR DAY WITH A PERFECT CUP!\nNASTEA – THE TASTE OF A PERFECT TEA MOMENT.',
      netWeight: '250g',
      description:
        'Bring home the authentic pleasure of a traditional tea experience with Nastea Premium CTC Tea. Carefully selected tea leaves, processed using the CTC method, deliver a rich colour, refreshing aroma and satisfying tea flavour in every cup.',
      image: '/images/products/premium-ctc-tea.png',
      gallery: ['/images/products/premium-ctc-tea.png'],
      badge: 'Bestseller',
      rating: 4.9,
      reviewCount: 356,
      price: '₹249',
      numericPrice: 249,
      variants: [
        { size: '250g', price: '₹249', numericPrice: 249, isPopular: true },
        { size: '500g', price: '₹459', numericPrice: 459 },
      ],
      highlightsTitle: 'WHY CHOOSE NASTEA PREMIUM CTC TEA?',
      highlights: [
        'Rich Tea Flavour – Enjoy a satisfying and full-bodied taste.',
        'Strong Aroma – A delightful aroma that enhances every tea break.',
        'Beautiful Colour – Brew a cup with an inviting tea colour.',
        'Refreshing Experience – Perfect for your everyday tea moments.',
        'Traditional Tea Experience – Enjoy the familiar taste of classic Indian tea.',
      ],
      preparationTitle: 'HOW TO PREPARE',
      preparationSteps: [
        '1. Boil one cup of fresh water.',
        '2. Add 1 teaspoon of Nastea Premium CTC Tea.',
        '3. Allow it to brew for 3–5 minutes.',
        '4. Add milk and sugar as desired.',
        '5. Strain, serve hot and enjoy!',
      ],
      ingredientsNote:
        'Carefully selected 100% Organic tea leaves processed using the traditional CTC method for rich colour, strong aroma, and full-bodied Indian chai flavour. Net Weight / Pack Size: 250g.',
      returnPolicy:
        'All Nastea jars are packed fresh in food-grade sealed containers. Unopened jars may be returned within 7 days of delivery for a full refund or replacement.',
    },
  ],
  benefits: [
    {
      id: 'b1',
      name: 'Green Tea Leaf',
      role: 'Rich in Antioxidants',
      benefit:
        'Carefully selected green tea leaves naturally rich in catechins, delivering delicate aroma, fresh flavour, and everyday wellness.',
    },
    {
      id: 'b2',
      name: 'Badam Milk',
      role: 'Royal Almond Taste',
      benefit:
        'A delightful blend of creaminess and rich badam flavour that dissolves effortlessly in hot or chilled milk for the whole family.',
    },
    {
      id: 'b3',
      name: 'Chocolate Tea',
      role: 'Richness in Every Sip',
      benefit:
        'A unique combination of fine natural tea and chocolate with an inviting aroma, crafted for a special, exciting tea break.',
    },
    {
      id: 'b4',
      name: 'Premium CTC Tea',
      role: 'Strong & Full-Bodied',
      benefit:
        'Processed using the authentic CTC method for rich colour, strong aroma, and the familiar taste of classic Indian tea.',
    },
  ],
  reviews: [
    {
      id: 'r1',
      name: 'Ananya Nair',
      role: 'Daily Tea Lover',
      company: 'Kochi',
      avatar: 'AN',
      quote:
        'Nastea Premium CTC Tea gives our morning chai that exact rich colour and strong aroma. Just 1 teaspoon steeped for 3–5 minutes makes a full-bodied cup every single time.',
    },
    {
      id: 'r2',
      name: 'Karthik Menon',
      role: 'Wellness Coach',
      company: 'Bengaluru',
      avatar: 'KM',
      quote:
        'The Green Tea Leaf jar is genuinely fresh and soothing. Delicate aroma, never bitter when steeped for 2–3 minutes, and ideal for my everyday antioxidant routine.',
    },
    {
      id: 'r3',
      name: 'Priya Sharma',
      role: 'Home Baker',
      company: 'Mumbai',
      avatar: 'PS',
      quote:
        'We tried the Chocolate Tea Powder on a whim and now everyone asks for it during evening tea breaks. A wonderfully unique combination of tea and rich chocolate!',
    },
    {
      id: 'r4',
      name: 'Nastea Green Tea Leaf',
      role: '',
      company: 'Nastea',
      avatar: 'NT',
      quote: '',
      featuredImage: '/images/products/green-tea-leaf.png',
      featuredTitle: '250g | Pure Goodness in Every Cup — Rich in Catechins',
      featuredTag: 'Nastea Green Tea',
    },
    {
      id: 'r5',
      name: 'Rohan Deshmukh',
      role: 'Parent of Two',
      company: 'Pune',
      avatar: 'RD',
      quote:
        'Badam Milk Powder is an instant hit in our house—creamy almond flavour whether served hot at bedtime or chilled after school. Dissolves smoothly in seconds.',
    },
    {
      id: 'r6',
      name: 'Meera Krishnan',
      role: 'Cafe Curator',
      company: 'Chennai',
      avatar: 'MK',
      quote:
        'From the airtight 250g jars to the natural aroma on opening the lid, Nastea consistently delivers pure quality across all four blends.',
    },
    {
      id: 'r7',
      name: 'Arjun Verma',
      role: 'Chai Enthusiast',
      company: 'Hyderabad',
      avatar: 'AV',
      quote:
        'Classic Indian tea done right. Nastea Premium CTC delivers a deep amber liquor and inviting fragrance that wakes up the whole kitchen.',
    },
    {
      id: 'r8',
      name: 'Nastea Premium CTC',
      role: '',
      company: 'Nastea',
      avatar: 'NT',
      quote: '',
      featuredImage: '/images/products/premium-ctc-tea.png',
      featuredTitle: 'The Perfect Cup of Strong & Rich Classic Indian Tea',
      featuredTag: 'Nastea CTC',
    },
    {
      id: 'r9',
      name: 'Sneha Kulkarni',
      role: 'Nutritionist',
      company: 'Mysuru',
      avatar: 'SK',
      quote:
        'I appreciate the simplicity of Nastea Green Tea Leaf—100% pure leaves with crisp brewing instructions and soothing natural catechins in every sip.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'How do I brew the perfect cup of Nastea Green Tea Leaf?',
      answer:
        'Boil fresh drinking water and allow the water to cool slightly. Add 1 teaspoon of Nastea Green Tea Leaf leaves, steep for 2–3 minutes, then strain and enjoy your refreshing cup. Green tea naturally contains beneficial antioxidants called catechins.',
    },
    {
      id: 'faq-2',
      question: 'Can Nastea Badam Milk Powder be served both hot and cold?',
      answer:
        'Yes! Take a glass of hot or chilled milk, add 2–3 teaspoons of Nastea Badam Milk Powder, mix thoroughly until dissolved, and serve. Its delicious almond flavour and smooth, creamy taste are perfect for the whole family.',
    },
    {
      id: 'faq-3',
      question: 'How do I prepare Nastea Chocolate Tea Powder?',
      answer:
        'Take a cup of hot water or milk, add the recommended quantity of Nastea Chocolate Tea Powder, stir or brew as directed, and serve hot. It brings a delightful, chocolaty twist with an inviting aroma to your everyday tea break.',
    },
    {
      id: 'faq-4',
      question: 'What makes Nastea Premium CTC Tea so strong and aromatic?',
      answer:
        'Carefully selected tea leaves processed using the traditional CTC method deliver a rich colour, refreshing strong aroma, and full-bodied classic Indian tea flavour. Boil one cup of fresh water, add 1 teaspoon, brew for 3–5 minutes, add milk and sugar as desired, strain, and enjoy!',
    },
    {
      id: 'faq-5',
      question: 'What pack sizes are Nastea blends available in?',
      answer:
        'All four signature Nastea blends — Green Tea Leaf, Badam Milk Powder, Chocolate Tea Powder, and Premium CTC Tea — come in fresh 250g jars (with 500g family packs also available on product pages).',
    },
    {
      id: 'faq-6',
      question: 'How can I order Nastea jars directly?',
      answer:
        'Click "Order on WhatsApp" on any product page or message us directly on +91 70342 71777 for instant ordering and dispatch details.',
    },
  ],
};

function mergeCms(base, incoming = {}) {
  return {
    ...base,
    ...incoming,
    brand: { ...base.brand, ...(incoming.brand || {}) },
    navLinks: { ...(base.navLinks || DEFAULT_CMS.navLinks), ...(incoming.navLinks || {}) },
    contact: { ...base.contact, ...(incoming.contact || {}) },
    hero: { ...base.hero, ...(incoming.hero || {}) },
    homeSections: { ...base.homeSections, ...(incoming.homeSections || {}) },
    about: { ...base.about, ...(incoming.about || {}) },
    contactPage: { ...base.contactPage, ...(incoming.contactPage || {}) },
    footer: { ...base.footer, ...(incoming.footer || {}) },
    seo: { ...base.seo, ...(incoming.seo || {}) },
    products: Array.isArray(incoming.products) ? incoming.products : base.products,
    benefits: Array.isArray(incoming.benefits) ? incoming.benefits : base.benefits,
    reviews: Array.isArray(incoming.reviews) ? incoming.reviews : base.reviews,
    faqs: Array.isArray(incoming.faqs) ? incoming.faqs : base.faqs,
  };
}

function readCmsFromFile() {
  for (const candidate of [TMP_CMS_FILE, CMS_FILE]) {
    try {
      if (fs.existsSync(candidate)) {
        const raw = fs.readFileSync(candidate, 'utf8');
        return mergeCms(DEFAULT_CMS, JSON.parse(raw));
      }
    } catch {
      // ignore corrupt or unreadable fallback file
    }
  }
  return DEFAULT_CMS;
}

function writeCmsToFileBestEffort(payload) {
  const serialized = JSON.stringify(payload, null, 2);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(CMS_FILE, serialized, 'utf8');
    return;
  } catch {
    // Vercel serverless deployment bundle is read-only; fall back to /tmp
  }
  try {
    fs.writeFileSync(TMP_CMS_FILE, serialized, 'utf8');
  } catch {
    // ignore if /tmp write fails
  }
}

async function readCms() {
  if (mongoose.connection.readyState === 1) {
    try {
      const doc = await CmsDocument.findOne({ key: 'default' }).lean();
      if (doc && doc.data) {
        return mergeCms(DEFAULT_CMS, doc.data);
      }
      const seeded = readCmsFromFile();
      await CmsDocument.findOneAndUpdate(
        { key: 'default' },
        { key: 'default', data: seeded },
        { upsert: true, new: true }
      );
      return seeded;
    } catch (err) {
      console.warn('CMS Mongo read fallback:', err.message);
    }
  }
  return readCmsFromFile();
}

async function persistCms(next) {
  if (mongoose.connection.readyState === 1) {
    await CmsDocument.findOneAndUpdate(
      { key: 'default' },
      { key: 'default', data: next },
      { upsert: true, new: true }
    );
  }
  writeCmsToFileBestEffort(next);
}

exports.getCmsContent = async (_req, res, next) => {
  try {
    const data = await readCms();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.updateCmsContent = async (req, res, next) => {
  try {
    const incoming = req.body;
    if (!incoming || typeof incoming !== 'object') {
      return res.status(400).json({ success: false, message: 'Invalid CMS payload' });
    }
    const current = await readCms();
    const nextContent = mergeCms(current, incoming);
    await persistCms(nextContent);
    return res.json({ success: true, data: nextContent });
  } catch (err) {
    return next(err);
  }
};

exports.resetCmsContent = async (_req, res, next) => {
  try {
    await persistCms(DEFAULT_CMS);
    return res.json({ success: true, data: DEFAULT_CMS });
  } catch (err) {
    return next(err);
  }
};
