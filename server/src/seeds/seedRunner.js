const env = require('../config/env');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Review = require('../models/Review');
const Coupon = require('../models/Coupon');
const Order = require('../models/Order');
const Message = require('../models/Message');
const SiteSettings = require('../models/SiteSettings');

async function seedData({ clearExisting = true } = {}) {
  if (clearExisting) {
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Review.deleteMany({}),
      Coupon.deleteMany({}),
      Order.deleteMany({}),
      Message.deleteMany({}),
      SiteSettings.deleteMany({}),
    ]);
  }

  const adminUser = await User.create({
    name: env.adminSeed.name,
    email: env.adminSeed.email,
    password: env.adminSeed.password,
    role: 'admin',
    phone: '+91 98765 43210',
  });

  const sampleCustomer = await User.create({
    name: 'Ananya Nair',
    email: 'ananya@example.com',
    password: 'TeaLover@2026',
    role: 'customer',
    phone: '+91 98450 11223',
    addresses: [
      {
        label: 'Home',
        fullName: 'Ananya Nair',
        phone: '+91 98450 11223',
        line1: '42 Malabar Hills Road',
        line2: 'Near Botanical Gardens',
        city: 'Kochi',
        state: 'Kerala',
        postalCode: '682011',
        country: 'India',
        isDefault: true,
      },
    ],
  });

  const categories = await Category.insertMany([
    {
      name: 'Pure Natural Blends',
      description: 'Single-origin CTC and orthodox black tea powders crafted for rich everyday cups.',
      sortOrder: 1,
    },
    {
      name: 'Flavored Infusions',
      description: 'Natural botanicals, cocoa, and sun-dried citrus blended with estate tea.',
      sortOrder: 2,
    },
    {
      name: 'Green & Matcha',
      description: 'Antioxidant-rich organic green tea leaves stone-milled for smooth vitality.',
      sortOrder: 3,
    },
    {
      name: 'Spiced Chai',
      description: 'Aromatic Indian spices paired with bold malty tea leaves.',
      sortOrder: 4,
    },
  ]);

  const catMap = Object.fromEntries(categories.map((c) => [c.name, c._id]));

  const products = await Product.insertMany([
    {
      name: 'Nastea Pure Natural Tea Powder',
      slug: 'nastea-pure-natural-tea-powder',
      tagline: '100% Organic • Estate Fresh Assam & Nilgiri',
      shortDescription:
        'Full-bodied, aromatic black tea powder harvested from organic high-elevation estates for a golden, brisk brew.',
      description:
        'Nastea Pure Natural Tea Powder captures the soul of freshly plucked organic tea leaves. Carefully withered, rolled, and micro-milled in small batches, it delivers a bright amber liquor with brisk malty depth and lingering floral aroma—perfect with milk, jaggery, or served black.',
      images: [
        {
          url: '/images/products/pure-natural-tea.png',
          alt: 'Nastea Pure Natural Tea Powder 500g Jar',
        },
      ],
      variants: [
        { weight: '250g', sku: 'NST-NAT-250', price: 249, compareAtPrice: 299, stock: 64 },
        { weight: '500g', sku: 'NST-NAT-500', price: 449, compareAtPrice: 520, stock: 48 },
        { weight: '1kg', sku: 'NST-NAT-1000', price: 849, compareAtPrice: 990, stock: 22 },
      ],
      category: catMap['Pure Natural Blends'],
      flavorNotes: ['Malty', 'Brisk', 'Honeyed Amber', 'Classic'],
      benefits: [
        'Rich in natural catechins and daily antioxidants',
        'Zero artificial colors, preservatives, or dust fillers',
        'Gentle sustained morning alertness without jitter',
      ],
      ingredients: '100% Organic Single-Estate Black Tea Powder (Camellia sinensis)',
      brewingGuide: {
        waterTemp: '95°C',
        steepTime: '3 mins',
        dosage: '1 tsp (2.5g) per 180ml',
        steps: [
          'Bring fresh filtered water (or water + milk blend) to a gentle boil.',
          'Add 1 teaspoon of Nastea Pure Natural Tea Powder per cup.',
          'Simmer for 2–3 minutes until deep amber aroma rises, strain, and serve warm.',
        ],
      },
      rating: { average: 4.9, count: 2 },
      isFeatured: true,
      status: 'published',
      accentColor: '#7C231D',
      seo: {
        metaTitle: 'Nastea Pure Natural Tea Powder | 100% Organic Black Tea',
        metaDescription: 'Shop Nastea 100% Organic Pure Natural Tea Powder in 250g, 500g, and 1kg airtight jars.',
        keywords: ['organic tea powder', 'pure natural tea', 'nastea'],
      },
    },
    {
      name: 'Nastea Chocolate Tea Powder',
      slug: 'nastea-chocolate-tea-powder',
      tagline: 'Richness in Every Sip • Velvet Cocoa & Organic Tea',
      shortDescription:
        'Indulgent stone-ground cacao nibs fused with smooth organic black tea for a silky dessert-worthy cup.',
      description:
        'Crafted for moments that call for cozy indulgence without refined syrups, Nastea Chocolate Tea Powder pairs roasted Indian cacao with bold organic tea leaves. Expect velvety dark chocolate notes balanced by clean tea tannins—delicious hot with steamed oat or dairy milk, or whisked over ice.',
      images: [
        {
          url: '/images/products/chocolate-tea.png',
          alt: 'Nastea Chocolate Tea Powder Jar',
        },
      ],
      variants: [
        { weight: '250g', sku: 'NST-CHO-250', price: 299, compareAtPrice: 349, stock: 42 },
        { weight: '500g', sku: 'NST-CHO-500', price: 549, compareAtPrice: 649, stock: 31 },
      ],
      category: catMap['Flavored Infusions'],
      flavorNotes: ['Dark Cocoa', 'Velvety', 'Roasted Malt', 'Dessert'],
      benefits: [
        'Mood-lifting natural theobromine from real cacao',
        'Low-sugar alternative to café hot chocolate',
        '100% organic tea & natural cocoa essence',
      ],
      ingredients: 'Organic Black Tea Powder (88%), Roasted Cacao Powder (10%), Natural Cocoa Extract (2%)',
      brewingGuide: {
        waterTemp: '90°C',
        steepTime: '3 - 4 mins',
        dosage: '1.5 tsp (3g) per 180ml',
        steps: [
          'Simmer 100ml water with 1.5 teaspoons of Chocolate Tea Powder for 2 minutes.',
          'Add 100ml steamed milk and sweeten lightly with jaggery or raw honey if desired.',
          'Strain and dust with a pinch of cocoa for a velvety finish.',
        ],
      },
      rating: { average: 4.8, count: 1 },
      isFeatured: true,
      status: 'published',
      accentColor: '#5B3422',
      seo: {
        metaTitle: 'Nastea Chocolate Tea Powder | Organic Cacao Tea Blend',
        metaDescription: 'Richness in every sip with Nastea Chocolate Tea Powder blended from organic tea and real cocoa.',
        keywords: ['chocolate tea powder', 'cocoa tea', 'nastea'],
      },
    },
    {
      name: 'Nastea Lemon Tea Powder',
      slug: 'nastea-lemon-tea-powder',
      tagline: 'Refreshing • Natural • Reviving Citrus Lift',
      shortDescription:
        'Bright sun-dried lemon peel and organic highland tea leaves for an instant, crisp revitalizing infusion.',
      description:
        'Awaken your palate with Nastea Lemon Tea Powder—where brisk organic tea meets zesty sun-dried lemon peel and a whisper of garden mint. Zero synthetic citric acid or artificial flavorings; just clean, sunlit citrus aroma that shines equally hot or poured over ice cubes.',
      images: [
        {
          url: '/images/products/lemon-tea.png',
          alt: 'Nastea Lemon Tea Powder Jar',
        },
      ],
      variants: [
        { weight: '250g', sku: 'NST-LEM-250', price: 279, compareAtPrice: 329, stock: 50 },
        { weight: '500g', sku: 'NST-LEM-500', price: 499, compareAtPrice: 589, stock: 27 },
      ],
      category: catMap['Flavored Infusions'],
      flavorNotes: ['Zesty Citrus', 'Crisp', 'Refreshing', 'Iced-Ready'],
      benefits: [
        'Supports clean hydration and post-meal digestion',
        'Naturally rich in Vitamin C from sun-dried lemon zest',
        'Crisp, zero-dairy refreshment morning or afternoon',
      ],
      ingredients: 'Organic Tea Powder (90%), Sun-Dried Lemon Peel Granules (8%), Natural Citrus Oil (2%)',
      brewingGuide: {
        waterTemp: '88°C',
        steepTime: '2 - 3 mins',
        dosage: '1 tsp (2g) per 200ml',
        steps: [
          'Steep 1 teaspoon of Nastea Lemon Tea Powder in hot (not boiling) water for 2–3 minutes.',
          'Strain into a glass mug or pour directly over ice cubes.',
          'Garnish with a fresh lemon wheel and mint sprig.',
        ],
      },
      rating: { average: 4.9, count: 1 },
      isFeatured: true,
      status: 'published',
      accentColor: '#B89B1E',
      seo: {
        metaTitle: 'Nastea Lemon Tea Powder | Refreshing Organic Citrus Tea',
        metaDescription: 'Refreshing, natural, reviving Nastea Lemon Tea Powder made with 100% organic leaves and lemon peel.',
        keywords: ['lemon tea powder', 'organic citrus tea', 'nastea'],
      },
    },
    {
      name: 'Nastea Green Tea Powder',
      slug: 'nastea-green-tea-powder',
      tagline: '100% Organic • Misty Highland Antioxidant Leaf',
      shortDescription:
        'Shade-grown organic green tea leaves gently dried to preserve vibrant EGCG antioxidants and clean umami clarity.',
      description:
        'Sourced from misty terraced slopes, Nastea Green Tea Powder retains the bright chlorophyll freshness and delicate vegetal sweetness of young spring buds. Smooth, never bitter when steeped at 80°C, it fuels calm focus and daily metabolic wellness.',
      images: [
        {
          url: '/images/products/green-tea.png',
          alt: 'Nastea Green Tea Powder Jar',
        },
      ],
      variants: [
        { weight: '250g', sku: 'NST-GRN-250', price: 329, compareAtPrice: 389, stock: 38 },
        { weight: '500g', sku: 'NST-GRN-500', price: 599, compareAtPrice: 699, stock: 12 },
      ],
      category: catMap['Green & Matcha'],
      flavorNotes: ['Grassy Fresh', 'Umami', 'Clean Finish', 'Wellness'],
      benefits: [
        'High EGCG polyphenols & L-theanine for calm focus',
        'Gentle on digestion with clean, non-astringent finish',
        'Supports natural metabolism and cellular hydration',
      ],
      ingredients: '100% Certified Organic Highland Green Tea Leaves',
      brewingGuide: {
        waterTemp: '80°C',
        steepTime: '2 mins',
        dosage: '1 tsp (2g) per 180ml',
        steps: [
          'Let boiled water cool for 2 minutes until it reaches roughly 80°C.',
          'Steep 1 teaspoon of Nastea Green Tea Powder for 2 minutes—avoid over-steeping.',
          'Strain and sip pure, or pair with a drop of wildflower honey.',
        ],
      },
      rating: { average: 5.0, count: 1 },
      isFeatured: true,
      status: 'published',
      accentColor: '#354A25',
      seo: {
        metaTitle: 'Nastea Green Tea Powder | 100% Organic Antioxidant Tea',
        metaDescription: 'Pure organic highland Green Tea Powder from Nastea for calm focus and daily wellness.',
        keywords: ['green tea powder', 'organic green tea', 'nastea'],
      },
    },
    {
      name: 'Nastea Royal Masala Chai Powder',
      slug: 'nastea-royal-masala-chai-powder',
      tagline: 'Warming Spices • Cardamom, Ginger & Clove',
      shortDescription:
        'Traditional Indian kadak chai crafted with crushed Idukki cardamom, dry ginger, cinnamon, and bold Assam CTC.',
      description:
        'An aromatic tribute to heritage Indian kitchens. We blend brisk second-flush Assam tea with whole-ground green cardamom, Malabar black pepper, dry ginger root, and Ceylon cinnamon for an unmistakably warming cup.',
      images: [
        {
          url: '/images/products/pure-natural-tea.png',
          alt: 'Nastea Royal Masala Chai Powder',
        },
      ],
      variants: [
        { weight: '250g', sku: 'NST-MAS-250', price: 289, compareAtPrice: 340, stock: 36 },
        { weight: '500g', sku: 'NST-MAS-500', price: 529, compareAtPrice: 610, stock: 9 },
      ],
      category: catMap['Spiced Chai'],
      flavorNotes: ['Cardamom', 'Warming Ginger', 'Spiced', 'Kadak'],
      benefits: [
        'Whole-ground spices support digestion and immunity',
        'Rich café-style aroma in under 4 minutes',
        'No artificial spice oils or essences',
      ],
      ingredients: 'Organic Assam Tea (82%), Green Cardamom, Dry Ginger, Cinnamon, Clove, Black Pepper',
      brewingGuide: {
        waterTemp: '100°C',
        steepTime: '3 - 4 mins',
        dosage: '1.5 tsp (3g) per 180ml',
        steps: [
          'Boil half water and half milk together in a saucepan.',
          'Add 1.5 teaspoons of Royal Masala Chai Powder and simmer for 3 minutes.',
          'Strain into clay kulhads or ceramic cups.',
        ],
      },
      rating: { average: 4.8, count: 0 },
      isFeatured: false,
      status: 'published',
      accentColor: '#8B4513',
    },
    {
      name: 'Nastea Cardamom Spice Premix',
      slug: 'nastea-cardamom-spice-premix',
      tagline: 'Fragrant Elaichi • Instant Comfort Blend',
      shortDescription:
        'Aromatic green cardamom pods milled seamlessly with smooth tea powder for effortless fragrant mornings.',
      description:
        'Delicate, soothing, and wonderfully aromatic. Nastea Cardamom Spice Premix highlights freshly husked green elaichi pods balanced with smooth organic tea powder for quick everyday preparation.',
      images: [
        {
          url: '/images/products/green-tea.png',
          alt: 'Nastea Cardamom Spice Premix',
        },
      ],
      variants: [
        { weight: '250g', sku: 'NST-ELA-250', price: 269, compareAtPrice: 315, stock: 45 },
        { weight: '500g', sku: 'NST-ELA-500', price: 489, compareAtPrice: 575, stock: 19 },
      ],
      category: catMap['Spiced Chai'],
      flavorNotes: ['Elaichi', 'Floral', 'Smooth', 'Aromatic'],
      benefits: [
        'Refreshing breath and calming digestive comfort',
        'Balanced aroma without overpowering bitterness',
        '100% natural spice infusion',
      ],
      ingredients: 'Organic Black Tea Powder (92%), Crushed Green Cardamom (8%)',
      brewingGuide: {
        waterTemp: '95°C',
        steepTime: '3 mins',
        dosage: '1 tsp (2.5g) per 180ml',
        steps: [
          'Simmer water and milk with 1 teaspoon of Cardamom Tea Powder.',
          'Steep for 3 minutes to release essential elaichi oils.',
          'Strain and enjoy warm.',
        ],
      },
      rating: { average: 4.7, count: 0 },
      isFeatured: false,
      status: 'published',
      accentColor: '#4B5D32',
    },
  ]);

  await Review.insertMany([
    {
      product: products[0]._id,
      user: sampleCustomer._id,
      authorName: 'Ananya Nair',
      rating: 5,
      title: 'Unmatched morning aroma',
      comment:
        'The 500g jar stays fresh down to the very last scoop. Golden color and brisk flavor without any bitterness.',
      isVerifiedPurchase: true,
      isApproved: true,
    },
    {
      product: products[0]._id,
      authorName: 'Rohan Mehta',
      rating: 5,
      title: 'Cleanest tea powder I have tried',
      comment: 'Zero dust at the bottom of the cup. Pairs wonderfully with cardamom and jaggery.',
      isVerifiedPurchase: false,
      isApproved: true,
    },
    {
      product: products[1]._id,
      authorName: 'Meera Krishnan',
      rating: 5,
      title: 'Tastes like café cacao chai',
      comment: 'Real chocolate aroma without feeling overly sweet. My evening ritual!',
      isVerifiedPurchase: true,
      isApproved: true,
    },
    {
      product: products[2]._id,
      authorName: 'Vikram Dev',
      rating: 5,
      title: 'Incredible iced lemon tea',
      comment: 'Crisp natural lemon zest—makes refreshing iced tea in 3 minutes.',
      isVerifiedPurchase: false,
      isApproved: true,
    },
    {
      product: products[3]._id,
      authorName: 'Priya Menon',
      rating: 5,
      title: 'Smooth, zero bitterness',
      comment: 'Steeped at 80°C and it tastes remarkably clean and vegetal.',
      isVerifiedPurchase: true,
      isApproved: true,
    },
  ]);

  await Coupon.insertMany([
    {
      code: 'NASTEA10',
      description: '10% off on all pure natural tea powders',
      discountType: 'percentage',
      discountValue: 10,
      minOrderAmount: 299,
      maxDiscountAmount: 200,
      isActive: true,
    },
    {
      code: 'FIRSTCUP',
      description: 'Flat ₹75 off on orders above ₹499',
      discountType: 'fixed',
      discountValue: 75,
      minOrderAmount: 499,
      isActive: true,
    },
  ]);

  await Order.create({
    user: sampleCustomer._id,
    items: [
      {
        product: products[0]._id,
        name: products[0].name,
        slug: products[0].slug,
        image: products[0].images[0].url,
        variantId: products[0].variants[1]._id,
        weight: '500g',
        price: 449,
        quantity: 1,
      },
      {
        product: products[1]._id,
        name: products[1].name,
        slug: products[1].slug,
        image: products[1].images[0].url,
        variantId: products[1].variants[0]._id,
        weight: '250g',
        price: 299,
        quantity: 1,
      },
    ],
    shippingAddress: {
      fullName: 'Ananya Nair',
      phone: '+91 98450 11223',
      email: 'ananya@example.com',
      line1: '42 Malabar Hills Road',
      line2: 'Near Botanical Gardens',
      city: 'Kochi',
      state: 'Kerala',
      postalCode: '682011',
      country: 'India',
    },
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    subtotal: 748,
    discountAmount: 74.8,
    shippingFee: 0,
    total: 673.2,
    coupon: {
      code: 'NASTEA10',
      discountType: 'percentage',
      discountValue: 10,
    },
  });

  await Message.create({
    name: 'Kabir Sharma',
    email: 'kabir.sharma@example.com',
    phone: '+91 98111 22334',
    subject: 'Wholesale inquiry for café blends',
    message:
      'Hello Nastea team, we run an organic bakery in Bengaluru and would love bulk 5kg pricing for Chocolate Tea and Pure Natural Tea Powder.',
    status: 'Unread',
  });

  await SiteSettings.create({
    key: 'default',
    brandName: 'Nastea',
    tagline: 'Pure Natural Tea Powder — Richness in Every Sip',
    banners: [
      {
        title: 'Choose your natural tea',
        subtitle: '100% Organic estate-milled tea powders with pure botanical richness.',
        imageUrl: '/images/products/pure-natural-tea.jpg',
        ctaText: 'Shop All Blends',
        ctaLink: '/shop',
        isActive: true,
      },
    ],
  });

  return { adminUser, sampleCustomer, productCount: products.length };
}

module.exports = seedData;
