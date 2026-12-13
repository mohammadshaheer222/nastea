export interface NasteaVariant {
  size: string;
  price: string;
  numericPrice: number;
  isPopular?: boolean;
}

export interface NasteaProduct {
  id: string;
  slug: string;
  name: string;
  category: 'tea' | 'milk';
  tagline: string;
  headline: string;
  closingLine: string;
  netWeight: string;
  description: string;
  image: string;
  gallery: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
  price: string;
  numericPrice: number;
  variants: NasteaVariant[];
  highlightsTitle: string;
  highlights: string[];
  preparationTitle: string;
  preparationSubtitle?: string;
  preparationSteps: string[];
  ingredientsNote: string;
  returnPolicy: string;
}

export const NASTEA_PRODUCTS: NasteaProduct[] = [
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
];

export function getNasteaProductById(id: string): NasteaProduct | undefined {
  return NASTEA_PRODUCTS.find((p) => p.id === id || p.slug === id);
}
