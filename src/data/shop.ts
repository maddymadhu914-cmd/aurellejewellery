export type ProductCategory =
  | 'Rings'
  | 'Necklaces'
  | 'Earrings'
  | 'Bracelets'
  | 'Bridal';

export interface ProductVariant {
  name: string;
  swatch: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  priceUsd: number;
  priceLabel: string;
  material: string;
  gemstone: string;
  description: string;
  images: string[];
  imageAlts: string[];
  variants: ProductVariant[];
  sizes?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isBridal?: boolean;
  bridalStyle?: 'Modern' | 'Heritage';
  delivery: string;
  returns: string;
  care: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StoryStep {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  label: string;
  quote: string;
  author: string;
  location: string;
}

export const SHOP_DATA = {
  brand: {
    name: 'AURELLE',
    descriptor: 'Modern Heritage Luxury',
    tagline: 'Fine jewellery bridging international restraint and contemporary Indian heritage.',
    demoNotice:
      'AURELLE is a fictional demo brand created for web design presentation. All products, prices, reviews, and store details are illustrative samples.',
    copyright: '© 2026 AURELLE Demo',
  },

  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Bridal', href: '/bridal' },
    { label: 'Our Story', href: '/our-story' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],

  contact: {
    city: 'Geneva',
    address: '14 Rue du Rhône, 1204 Geneva, Switzerland',
    phone: '+41 00 000 00 00',
    email: 'atelier@aurelle-demo.example',
    whatsappNumber: '41000000000',
    hours: [
      { day: 'Tuesday – Friday', time: '10:00 – 18:30' },
      { day: 'Saturday', time: '10:30 – 17:00' },
      { day: 'Sunday – Monday', time: 'By Private Appointment' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=Rue+du+Rh%C3%B4ne+14,+1204+Geneva,+Switzerland&output=embed',
    socials: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'Pinterest', href: 'https://pinterest.com' },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/41000000000?text=Hello%20AURELLE%2C%20I%20would%20like%20to%20enquire%20about%20a%20piece.',
      },
      { label: 'Email', href: 'mailto:atelier@aurelle-demo.example' },
    ],
  },

  hero: {
    eyebrow: 'Modern Heritage Luxury',
    headline: 'Jewellery That Becomes Your Story.',
    description:
      'Sculpted gold, natural gemstones, and heirloom silhouettes designed to be worn across continents and generations.',
    primaryCta: 'Explore Collections',
    primaryHref: '/shop',
    secondaryCta: 'Discover Our Story',
    secondaryHref: '/our-story',
    image: '/images/hero-emerald-ring.png',
    imageAlt:
      'Signature oval emerald and diamond halo ring in 18k yellow gold resting on travertine marble',
    accentImage: '/images/bridal-collection.png',
    accentAlt: 'Heritage gold and emerald bridal suite draped against deep velvet',
  },

  categories: [
    {
      title: 'Rings' as ProductCategory,
      subtitle: 'Solitaires & emerald halos',
      image: '/images/everyday-collection.png',
      imageAlt: 'Sculpted 18k gold solitaire diamond ring on warm silk',
      href: '/shop?category=Rings',
    },
    {
      title: 'Necklaces' as ProductCategory,
      subtitle: 'Luminous pendants & collars',
      image: '/images/diamond-collection.png',
      imageAlt: 'Solitaire diamond pendant necklace with matching studs on ivory silk',
      href: '/shop?category=Necklaces',
    },
    {
      title: 'Earrings' as ProductCategory,
      subtitle: 'Pearl drops & diamond studs',
      image: '/images/heritage-collection.png',
      imageAlt: 'Carved gold heritage bell drop earrings with ivory seed pearls',
      href: '/shop?category=Earrings',
    },
    {
      title: 'Bracelets' as ProductCategory,
      subtitle: 'Engraved bangles & links',
      image: '/images/bangles-collection.png',
      imageAlt: 'Pair of hand-engraved yellow gold bangles resting on dark stone',
      href: '/shop?category=Bracelets',
    },
    {
      title: 'Bridal' as ProductCategory,
      subtitle: 'Modern & heritage suites',
      image: '/images/bridal-collection.png',
      imageAlt: 'Ceremonial gold and emerald bridal necklace with matching earrings',
      href: '/bridal',
    },
  ],

  products: [
    {
      id: 'solene-emerald-halo',
      slug: 'solene-emerald-halo-ring',
      name: 'Solène Emerald Halo Ring',
      category: 'Rings',
      priceUsd: 4850,
      priceLabel: '$4,850',
      material: '18k Yellow Gold',
      gemstone: 'Oval Natural Emerald & Pavé Diamonds',
      description:
        'A sculptural homage to vintage court rings—centered on a vivid oval emerald wrapped in a hand-set diamond halo with open filigree along the shoulders.',
      images: [
        '/images/hero-emerald-ring.png',
        '/images/ring.png',
        '/images/box-empty.png',
      ],
      imageAlts: [
        'Solène Emerald Halo Ring resting on pale travertine marble',
        'Front studio profile of the Solène Emerald Halo Ring',
        'AURELLE deep emerald velvet presentation box',
      ],
      variants: [
        { name: '18k Yellow Gold', swatch: '#C7A36B' },
        { name: '18k Rose Gold', swatch: '#C99B83' },
        { name: 'Platinum', swatch: '#C8CBCB' },
      ],
      sizes: ['5', '6', '7', '8', '9'],
      isBestSeller: true,
      isBridal: true,
      bridalStyle: 'Heritage',
      delivery: 'Complimentary insured courier presentation within 7–10 business days (demo estimate).',
      returns: '30-day unworn exchange or return policy for standard sizes (demo policy).',
      care: 'Store individually in the velvet box; clean gently with a soft dry cloth and lukewarm water.',
    },
    {
      id: 'clair-everyday-solitaire',
      slug: 'clair-solitaire-ring',
      name: 'Clair Solitaire Ring',
      category: 'Rings',
      priceUsd: 2150,
      priceLabel: '$2,150',
      material: '18k Yellow Gold',
      gemstone: 'Round Brilliant Diamond',
      description:
        'Minimal, fluid, and quietly radiant. A continuous sculpted gold band arches gracefully to hold a single brilliant-cut stone close to the hand.',
      images: [
        '/images/everyday-collection.png',
        '/images/collection-rings.png',
      ],
      imageAlts: [
        'Clair Solitaire Ring resting on warm silk fabric',
        'Close-up macro view of the sculpted solitaire band and diamond',
      ],
      variants: [
        { name: '18k Yellow Gold', swatch: '#C7A36B' },
        { name: '18k White Gold', swatch: '#D6D8D6' },
      ],
      sizes: ['5', '6', '7', '8'],
      isBestSeller: true,
      isNew: true,
      isBridal: true,
      bridalStyle: 'Modern',
      delivery: 'Dispatched in signature emerald velvet packaging within 5–7 business days (demo estimate).',
      returns: 'Complimentary first resizing and 30-day demo return window.',
      care: 'Avoid direct perfume spray and schedule an annual prong check.',
    },
    {
      id: 'lumiere-solitaire-pendant',
      slug: 'lumiere-solitaire-pendant-set',
      name: 'Lumière Solitaire Set',
      category: 'Necklaces',
      priceUsd: 3200,
      priceLabel: '$3,200',
      material: '18k Yellow Gold',
      gemstone: 'Round Brilliant Diamonds',
      description:
        'An airy six-prong pendant suspended on a whisper-fine cable chain, paired seamlessly with matching round diamond studs for effortless day-to-evening wear.',
      images: [
        '/images/diamond-collection.png',
        '/images/collection-necklaces.png',
      ],
      imageAlts: [
        'Lumière gold chain pendant necklace with matching stud earrings on ivory silk',
        'Detail view of the six-prong diamond pendant and fine gold links',
      ],
      variants: [
        { name: '18k Yellow Gold', swatch: '#C7A36B' },
        { name: '18k White Gold', swatch: '#D6D8D6' },
      ],
      sizes: ['16 in', '18 in', '20 in'],
      isBestSeller: true,
      isBridal: true,
      bridalStyle: 'Modern',
      delivery: 'Insured delivery within 5–8 business days (demo estimate).',
      returns: '30-day demo exchange policy in original unworn condition.',
      care: 'Fasten clasps before storing flat to prevent chain knotting.',
    },
    {
      id: 'sovereign-bridal-necklace',
      slug: 'sovereign-bridal-suite',
      name: 'Sovereign Bridal Suite',
      category: 'Bridal',
      priceUsd: 6900,
      priceLabel: '$6,900',
      material: '22k Yellow Gold',
      gemstone: 'Natural Emeralds, Diamonds & Seed Pearls',
      description:
        'Drawing from contemporary Indian royal craftsmanship, this articulated collar necklace and matching drop earrings frame the collarbone with fluid symmetry and warm gold lustre.',
      images: [
        '/images/bridal-collection.png',
        '/images/heritage-collection.png',
      ],
      imageAlts: [
        'Sovereign gold and emerald bridal necklace with matching earrings on dark velvet',
        'Companion heritage gold drop earrings finished with ivory seed pearls',
      ],
      variants: [{ name: '22k Heritage Gold', swatch: '#C49A52' }],
      sizes: ['Standard Collar', 'Custom Fit'],
      isNew: true,
      isBridal: true,
      bridalStyle: 'Heritage',
      delivery: 'Hand-fitted bridal commission; 4–6 weeks demo lead time.',
      returns: 'Custom bridal suites include complimentary pre-ceremony adjustments.',
      care: 'Keep pearls away from moisture and wipe softly after each occasion.',
    },
    {
      id: 'heritage-pearl-drops',
      slug: 'heritage-pearl-drop-earrings',
      name: 'Heritage Pearl Drops',
      category: 'Earrings',
      priceUsd: 1880,
      priceLabel: '$1,880',
      material: '22k Yellow Gold',
      gemstone: 'Natural Ivory Seed Pearls',
      description:
        'Sculptural hand-carved bell drops accented with luminous natural seed pearls. Light enough for extended celebration, intricate enough to become an heirloom.',
      images: [
        '/images/heritage-collection.png',
        '/images/collection-earrings.png',
      ],
      imageAlts: [
        'Pair of Heritage Pearl Drop gold earrings on deep textured stone',
        'Close-up filigree detail on carved gold bell drop earrings',
      ],
      variants: [{ name: '22k Antique Gold', swatch: '#BA8E4A' }],
      isBestSeller: true,
      isBridal: true,
      bridalStyle: 'Heritage',
      delivery: 'Insured delivery within 5–8 business days (demo estimate).',
      returns: '30-day demo return window for unworn earrings with intact seal.',
      care: 'Store upright in lined compartment to preserve delicate pearl drops.',
    },
    {
      id: 'atelier-engraved-bangles',
      slug: 'atelier-engraved-bangles',
      name: 'Atelier Engraved Bangles',
      category: 'Bracelets',
      priceUsd: 3600,
      priceLabel: '$3,600',
      material: '22k Yellow Gold',
      gemstone: 'Hand-Chased Botanical Relief',
      description:
        'A matched pair of solid gold bangles carved in continuous botanical motifs, satin-burnished inside for effortless daily comfort.',
      images: [
        '/images/bangles-collection.png',
        '/images/collection-bracelets.png',
      ],
      imageAlts: [
        'Atelier Engraved Bangles pair resting on dark green stone',
        'Macro view of floral engraving along solid yellow gold bangles',
      ],
      variants: [
        { name: '22k Yellow Gold', swatch: '#C49A52' },
        { name: '18k Yellow Gold', swatch: '#C7A36B' },
      ],
      sizes: ['2.4 (S)', '2.6 (M)', '2.8 (L)'],
      isNew: true,
      delivery: 'Ships insured in custom presentation roll within 6–9 business days (demo estimate).',
      returns: 'Complimentary size exchange within 30 days (demo policy).',
      care: 'Buff lightly with a microfibre jewellery cloth to refresh the satin sheen.',
    },
    {
      id: 'nocturne-link-bracelet',
      slug: 'nocturne-link-bracelet',
      name: 'Nocturne Link Bracelet',
      category: 'Bracelets',
      priceUsd: 2450,
      priceLabel: '$2,450',
      material: '18k Yellow Gold',
      gemstone: 'Solid Hand-Finished Links',
      description:
        'Substantial interlocking curb links balanced with a discreet box clasp. Engineered for refined unisex wear—quiet strength on the wrist.',
      images: [
        '/images/mens-collection.png',
        '/images/collection-bracelets.png',
      ],
      imageAlts: [
        'Nocturne solid yellow gold curb link bracelet on dark stone surface',
        'Companion warm gold texture detail',
      ],
      variants: [{ name: '18k Yellow Gold', swatch: '#C7A36B' }],
      sizes: ['17 cm', '19 cm', '21 cm'],
      isNew: true,
      delivery: 'Insured delivery within 5–7 business days (demo estimate).',
      returns: '30-day demo exchange policy for unworn pieces.',
      care: 'Rinse gently in warm soapy water after travel and pat dry.',
    },
    {
      id: 'vesper-diamond-studs',
      slug: 'vesper-diamond-studs',
      name: 'Vesper Diamond Studs',
      category: 'Earrings',
      priceUsd: 1650,
      priceLabel: '$1,650',
      material: '18k Yellow Gold',
      gemstone: 'Matched Round Diamonds',
      description:
        'Crisp gallery settings elevate each diamond slightly off the ear to invite ambient light from every angle.',
      images: [
        '/images/collection-necklaces.png',
        '/images/diamond-collection.png',
      ],
      imageAlts: [
        'Round brilliant diamond studs resting beside fine gold chain on silk',
        'Full Lumière diamond suite view showing matching stud silhouette',
      ],
      variants: [
        { name: '18k Yellow Gold', swatch: '#C7A36B' },
        { name: 'Platinum', swatch: '#C8CBCB' },
      ],
      isBridal: true,
      bridalStyle: 'Modern',
      delivery: 'Insured courier within 4–6 business days (demo estimate).',
      returns: '30-day demo return window in original seal.',
      care: 'Brush softly behind the prongs to maintain full brilliance.',
    },
    {
      id: 'vow-solitaire-band',
      slug: 'vow-solitaire-band',
      name: 'Vow Bridal Solitaire',
      category: 'Bridal',
      priceUsd: 2950,
      priceLabel: '$2,950',
      material: '18k Yellow Gold',
      gemstone: 'Round Brilliant Diamond',
      description:
        'Designed to sit flush alongside wedding bands without losing its sculptural sweep—modern bridal clarity built for everyday permanence.',
      images: [
        '/images/collection-rings.png',
        '/images/everyday-collection.png',
      ],
      imageAlts: [
        'Vow Bridal Solitaire diamond ring resting on ivory stone',
        'Alternative warm silk lighting view of the solitaire band',
      ],
      variants: [
        { name: '18k Yellow Gold', swatch: '#C7A36B' },
        { name: '18k Rose Gold', swatch: '#C99B83' },
        { name: 'Platinum', swatch: '#C8CBCB' },
      ],
      sizes: ['5', '6', '7', '8', '9'],
      isNew: true,
      isBridal: true,
      bridalStyle: 'Modern',
      delivery: 'Bespoke sizing within 7–10 business days (demo estimate).',
      returns: 'Includes one complimentary ring size adjustment (demo policy).',
      care: 'Remove before heavy manual work to keep the band mirror-smooth.',
    },
  ] satisfies Product[],

  storySteps: [
    {
      index: '01',
      eyebrow: 'Introduction',
      title: 'Where international restraint meets Indian heritage.',
      body: 'AURELLE was imagined as a dialogue between two worlds—quiet European proportion and the tactile richness of carved heirloom gold.',
      image: '/images/hero-emerald-ring.png',
      imageAlt: 'Emerald and diamond halo ring on warm travertine marble',
    },
    {
      index: '02',
      eyebrow: 'Philosophy',
      title: 'Fewer pieces, deeper meaning.',
      body: 'Rather than chasing fleeting seasons, we focus on enduring forms crafted to stay in your wardrobe and pass smoothly to the next generation.',
      image: '/images/everyday-collection.png',
      imageAlt: 'Minimalist yellow gold solitaire diamond ring resting on silk',
    },
    {
      index: '03',
      eyebrow: 'Design Inspiration',
      title: 'Architecture, botany, and quiet light.',
      body: 'Symmetrical palace arches, lotus petals, and draped raw silk inform every gallery, prong curve, and satin chamfer.',
      image: '/images/bridal-collection.png',
      imageAlt: 'Gold and emerald bridal necklace draped across deep green velvet',
    },
    {
      index: '04',
      eyebrow: 'Design Process',
      title: 'Every silhouette begins in pencil.',
      body: 'Hand-drawn studies refine height, weight, and sightlines long before a gram of gold enters the bench.',
      image: '/images/craft-design.png',
      imageAlt: 'Hand-drawn botanical ring sketch on warm studio paper',
    },
    {
      index: '05',
      eyebrow: 'Gemstone Selection',
      title: 'Chosen individually for warmth and character.',
      body: 'Emeralds, diamonds, and natural seed pearls are matched by eye under calm daylight rather than spreadsheet alone.',
      image: '/images/craft-model.png',
      imageAlt: 'Carved green wax ring model held during sizing inspection',
    },
    {
      index: '06',
      eyebrow: 'Diamond Setting',
      title: 'Precision held in stillness.',
      body: 'Molten gold becomes fine, balanced settings shaped to guard every facet while welcoming light from every angle.',
      image: '/images/craft-cast.png',
      imageAlt: 'Molten gold poured cleanly during fine jewellery casting',
    },
    {
      index: '07',
      eyebrow: 'Hand Finishing',
      title: 'Soft edges built for skin.',
      body: 'Interiors are rounded and satin-polished by hand so rings, bangles, and drops feel weightless through long celebrations.',
      image: '/images/craft-finish.png',
      imageAlt: 'Fine tweezers positioning a diamond during final bench finishing',
    },
    {
      index: '08',
      eyebrow: 'Quality Inspection',
      title: 'Reviewed piece by piece before presentation.',
      body: 'Each clasp, prong, and surface sheen is inspected quietly before resting inside our signature emerald velvet box.',
      image: '/images/bangles-collection.png',
      imageAlt: 'Pair of finished hand-engraved gold bangles on dark stone',
    },
  ] satisfies StoryStep[],

  testimonials: [
    {
      id: 't-1',
      label: 'Sample review',
      quote:
        'Our private appointment felt calm and deeply personal. Every proportion of the ring felt quietly exact the moment it touched my hand.',
      author: 'Claire M.',
      location: 'Geneva',
    },
    {
      id: 't-2',
      label: 'Sample review',
      quote:
        'I wanted a bridal suite that honoured my Indian heritage without feeling heavy or dated. The balance of gold and emerald is extraordinary.',
      author: 'Meera S.',
      location: 'Mumbai',
    },
    {
      id: 't-3',
      label: 'Sample review',
      quote:
        'Understated, luminous, and remarkably comfortable every day. Nothing shouts—every detail speaks softly.',
      author: 'Elena V.',
      location: 'London',
    },
  ] satisfies Testimonial[],
};

export function getProductBySlug(slug: string): Product | undefined {
  return SHOP_DATA.products.find((p) => p.slug === slug);
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${SHOP_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
