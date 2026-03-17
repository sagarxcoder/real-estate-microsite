// ─────────────────────────────────────────────────────────────────────────────
// PROJECT DATA – Worldhome SOBO
// ─────────────────────────────────────────────────────────────────────────────
// This is the single source of truth for all site content.
// Update this file to change text, images, prices, or any listing data.
// No need to touch individual component files for content changes.
// ─────────────────────────────────────────────────────────────────────────────

// ── Core Project Details ─────────────────────────────────────────────────────
export const project = {
  name:           'Worldhome SOBO',
  tagline:        'Redefining Luxury at the Address That Matters',
  subTagline:     'Ultra-Premium Residences in the Heart of Worli, South Mumbai',
  description:    'Worldhome SOBO is an iconic luxury residential landmark nestled in the prestigious precinct of Worli — South Mumbai\'s most coveted address. Thoughtfully designed for those who demand the extraordinary, each residence commands panoramic views of the Arabian Sea, the Bandra-Worli Sea Link, and Mumbai\'s glittering skyline. Every detail — from soaring ceiling heights to the finest Italian marble finishes — reflects an uncompromising commitment to excellence.',
  location:       'Worli, South Mumbai, Maharashtra',
  configurations: ['1 BHK', '2 BHK', '3 BHK', '4 BHK'],
  priceStarting:  '₹10 Cr',
  priceLabel:     'Starting Price',
  possession:     'December 2028',
  possessionLabel:'Expected Possession',
  totalFloors:    55,
  totalUnits:     220,
  projectArea:    '2.5 Acres',

  // ── RERA ──────────────────────────────────────────────────────────────────
  // TODO: Replace placeholder with actual Maharashtra RERA registration number
  rera: {
    number:       'P51900XXXXXX',
    website:      'https://maharera.mahaonline.gov.in',
    projectName:  'Worldhome SOBO',
  },

  // ── Developer ─────────────────────────────────────────────────────────────
  developer: {
    name:         'World Home',
    tagline:      'Building Legacies Since 2002',
    description:  'World Home is a premium real estate developer with a 22-year legacy of delivering landmark projects across India\'s most coveted micro-markets. With over 15 million sq.ft. of completed developments and a reputation built on timely delivery, architectural excellence, and uncompromising quality, World Home has earned the trust of over 10,000 discerning families.',
    established:  '2002',
    projectsCompleted: '38+',
    sqftDelivered: '15 Mn+',
    happyFamilies: '10,000+',
    awards:       ['CREDAI Developer of the Year 2023', 'ET Best Luxury Developer 2022', 'Realty+ Excellence Award 2021'],
    // TODO: Replace with actual developer logo path
    logo:         null,
    // Unsplash placeholder – replace with actual developer office/building image
    image:        'https://images.unsplash.com/photo-1560185127-6a3a4e484c60?w=900&q=80&auto=format&fit=crop',
  },
};

// ── Hero Slider ──────────────────────────────────────────────────────────────
// TODO: Replace Unsplash URLs with actual project photography
export const heroSlides = [
  {
    id:       1,
    // TODO: Replace with actual project photography
    // Using a reliable Unsplash luxury exterior photo as placeholder
    image:    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=85&auto=format&fit=crop',
    imageAlt: 'Worldhome SOBO – Iconic tower on the Worli seafront, South Mumbai',
    heading:  'Where the Sea Meets the Sky',
    subheading: 'Panoramic Arabian Sea Views · Worli, South Mumbai',
    cta:      'Enquire Now',
  },
  {
    id:       2,
    // TODO: Replace with actual project photography
    image:    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85&auto=format&fit=crop',
    imageAlt: 'Grand living room with floor-to-ceiling windows and city views',
    heading:  'Spaces That Inspire Greatness',
    subheading: 'Italian Marble · 10-ft Ceilings · Curated Interiors',
    cta:      'Explore Floor Plans',
  },
  {
    id:       3,
    // TODO: Replace with actual project photography
    image:    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c5d?w=1920&q=85&auto=format&fit=crop',
    imageAlt: 'Infinity pool with Mumbai skyline and sea views',
    heading:  'A Life Curated to Perfection',
    subheading: 'World-Class Amenities · 55 Storeys of Pure Luxury',
    cta:      'View Amenities',
  },
];

// ── Project Highlights ───────────────────────────────────────────────────────
export const highlights = [
  {
    icon: 'building',
    title: '55-Storey Icon',
    description: 'South Mumbai\'s tallest luxury residential tower commanding 360° views of the Arabian Sea and city skyline.',
  },
  {
    icon: 'location',
    title: 'Worli Seafront',
    description: 'Footsteps from the Bandra-Worli Sea Link and Worli Sea Face — the most sought-after address in Mumbai.',
  },
  {
    icon: 'key',
    title: '1 to 4 BHK Residences',
    description: 'Expansive configurations from 850 to 3,200 sq.ft., each with private terraces and unobstructed sea views.',
  },
  {
    icon: 'star',
    title: 'Ultra-Luxury Finishes',
    description: 'Italian marble flooring, modular kitchens by Häfele, Kohler sanitary ware, and smart home automation.',
  },
  {
    icon: 'shield',
    title: 'RERA Registered',
    description: 'Fully compliant with Maharashtra RERA norms. Complete transparency in project timelines and disclosures.',
  },
  {
    icon: 'award',
    title: 'World Home Legacy',
    description: 'Crafted by World Home — 22 years of building landmark addresses trusted by over 10,000 discerning families.',
  },
];

// ── Amenities ────────────────────────────────────────────────────────────────
export const amenities = [
  // Wellness & Recreation
  { category: 'Wellness', icon: 'pool',    title: 'Infinity Lap Pool' },
  { category: 'Wellness', icon: 'spa',     title: 'Luxury Spa & Salon' },
  { category: 'Wellness', icon: 'gym',     title: 'State-of-the-Art Gym' },
  { category: 'Wellness', icon: 'yoga',    title: 'Yoga & Meditation Deck' },
  // Social & Entertainment
  { category: 'Social',   icon: 'lounge',  title: 'Sky Lounge & Bar' },
  { category: 'Social',   icon: 'theatre', title: 'Private Screening Room' },
  { category: 'Social',   icon: 'party',   title: 'Banquet & Event Hall' },
  { category: 'Social',   icon: 'library', title: 'Business Lounge & Library' },
  // Sports & Active
  { category: 'Sports',   icon: 'squash',  title: 'Squash Court' },
  { category: 'Sports',   icon: 'tennis',  title: 'Rooftop Tennis Court' },
  { category: 'Sports',   icon: 'kids',    title: 'Children\'s Play Area' },
  { category: 'Sports',   icon: 'jogging', title: 'Jogging Track' },
  // Services
  { category: 'Services', icon: 'concierge', title: '24/7 Concierge Service' },
  { category: 'Services', icon: 'valet',   title: 'Valet Parking' },
  { category: 'Services', icon: 'security', title: '3-Tier Security System' },
  { category: 'Services', icon: 'ev',      title: 'EV Charging Stations' },
];

// ── Floor Plans ──────────────────────────────────────────────────────────────
// TODO: Replace placeholderImage with actual floor plan drawings
export const floorPlans = [
  {
    config:      '1 BHK',
    area:        '850 sq.ft.',
    bedrooms:    1,
    bathrooms:   1,
    balconies:   1,
    priceRange:  '₹10 Cr onwards',
    description: 'Intelligently designed for urban professionals. Open-plan living with bay windows framing sea views and a private balcony.',
    // Lifestyle image – replace with actual floor plan drawing when available
    planImage:   'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&h=700&q=80&auto=format&fit=crop',
    planImageAlt: 'Elegant 1 BHK living area with large windows and natural light',
  },
  {
    config:      '2 BHK',
    area:        '1,350 sq.ft.',
    bedrooms:    2,
    bathrooms:   2,
    balconies:   2,
    priceRange:  '₹15 Cr onwards',
    description: 'Perfect for young families. Two generously proportioned bedrooms, a formal dining space, and dual-facing balconies with city and sea views.',
    // Lifestyle image – replace with actual floor plan drawing when available
    planImage:   'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&h=700&q=80&auto=format&fit=crop',
    planImageAlt: 'Spacious 2 BHK open-plan living with premium finishes',
  },
  {
    config:      '3 BHK',
    area:        '2,100 sq.ft.',
    bedrooms:    3,
    bathrooms:   3,
    balconies:   2,
    priceRange:  '₹22 Cr onwards',
    description: 'The signature residence. A master suite with walk-in wardrobe, a chef\'s kitchen with island counter, and a wrap-around terrace.',
    // Lifestyle image – replace with actual floor plan drawing when available
    planImage:   'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&h=700&q=80&auto=format&fit=crop',
    planImageAlt: 'Grand 3 BHK living room with sea views and Italian marble flooring',
  },
  {
    config:      '4 BHK',
    area:        '3,200 sq.ft.',
    bedrooms:    4,
    bathrooms:   4,
    balconies:   3,
    priceRange:  '₹32 Cr onwards',
    description: 'The pinnacle of luxury. A sprawling penthouse-style home with private study, staff quarter, and a terrace garden with 270° sea views.',
    // Lifestyle image – replace with actual floor plan drawing when available
    planImage:   'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=900&h=700&q=80&auto=format&fit=crop',
    planImageAlt: 'Expansive 4 BHK penthouse-style residence with panoramic terrace',
  },
];

// ── Nearby Locations ─────────────────────────────────────────────────────────
export const nearbyLocations = [
  // Connectivity
  { category: 'Connectivity', name: 'Bandra-Worli Sea Link',  distance: '0.5 km',  time: '2 min',  icon: 'bridge' },
  { category: 'Connectivity', name: 'Worli Metro Station',    distance: '0.8 km',  time: '3 min',  icon: 'metro'  },
  { category: 'Connectivity', name: 'Worli Sea Face',         distance: '0.3 km',  time: '1 min',  icon: 'sea'    },
  { category: 'Connectivity', name: 'Chhatrapati Shivaji International Airport', distance: '18 km', time: '30 min', icon: 'plane' },
  // Education
  { category: 'Education',    name: 'Cathedral & John Connon School', distance: '5.2 km', time: '12 min', icon: 'school' },
  { category: 'Education',    name: 'JBCN International School',      distance: '3.8 km', time: '8 min',  icon: 'school' },
  // Healthcare
  { category: 'Healthcare',   name: 'Kokilaben Ambani Hospital',      distance: '7 km',   time: '15 min', icon: 'hospital' },
  { category: 'Healthcare',   name: 'Hinduja Hospital',               distance: '4.5 km', time: '10 min', icon: 'hospital' },
  // Lifestyle
  { category: 'Lifestyle',    name: 'Palladium Mall',                 distance: '2 km',   time: '5 min',  icon: 'mall'   },
  { category: 'Lifestyle',    name: 'Mahalaxmi Racecourse',          distance: '1.8 km', time: '4 min',  icon: 'park'   },
  { category: 'Lifestyle',    name: 'Haji Ali Dargah',               distance: '1.2 km', time: '3 min',  icon: 'monument' },
  { category: 'Lifestyle',    name: 'Worli Fort',                    distance: '1.5 km', time: '4 min',  icon: 'monument' },
];

// ── Gallery ──────────────────────────────────────────────────────────────────
// 10 images – all using verified, widely-cached Unsplash photo IDs.
// TODO: Replace all Unsplash URLs with actual project photography before launch.
export const gallery = [
  {
    id: 1,
    src:   'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=70&auto=format&fit=crop',
    alt:   'Worldhome SOBO – Iconic luxury residence exterior',
  },
  {
    id: 2,
    src:   'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=450&q=70&auto=format&fit=crop',
    alt:   'Grand living room with panoramic Arabian Sea views',
  },
  {
    id: 3,
    src:   'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=70&auto=format&fit=crop',
    alt:   'Infinity pool with Mumbai skyline at golden hour',
  },
  {
    id: 4,
    src:   'https://images.unsplash.com/photo-1560185127-6a3a4e484c60?w=900&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1560185127-6a3a4e484c60?w=450&q=70&auto=format&fit=crop',
    alt:   'Master bedroom suite with floor-to-ceiling windows',
  },
  {
    id: 5,
    src:   'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=450&q=70&auto=format&fit=crop',
    alt:   'Modular kitchen with Häfele fittings and marble island',
  },
  {
    id: 6,
    src:   'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=70&auto=format&fit=crop',
    alt:   'State-of-the-art fitness centre with panoramic views',
  },
  {
    id: 7,
    src:   'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=450&q=70&auto=format&fit=crop',
    alt:   'Formal dining room with custom pendant lighting',
  },
  {
    id: 8,
    src:   'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=450&q=70&auto=format&fit=crop',
    alt:   'Ensuite bathroom with Kohler fixtures and freestanding tub',
  },
  {
    id: 9,
    src:   'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=450&q=70&auto=format&fit=crop',
    alt:   'Elegant living space with floor-to-ceiling glazing and bespoke furniture',
  },
  {
    id: 10,
    src:   'https://images.unsplash.com/photo-1545324418-cc1a3fa10c5d?w=1200&q=80&auto=format&fit=crop',
    thumb: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c5d?w=600&q=70&auto=format&fit=crop',
    alt:   'Aerial view of Worli seafront and the Bandra-Worli Sea Link at dusk',
  },
];

// ── Country Codes (for phone field) ──────────────────────────────────────────
// India is the default (first in list). Phone regex validation included per country.
export const countryCodes = [
  { code: '+91',  country: 'India',        flag: '🇮🇳', regex: '^[6-9][0-9]{9}$',    placeholder: '98765 43210',  maxLength: 10 },
  { code: '+1',   country: 'USA/Canada',   flag: '🇺🇸', regex: '^[2-9][0-9]{9}$',    placeholder: '800 555 0100', maxLength: 10 },
  { code: '+971', country: 'UAE',          flag: '🇦🇪', regex: '^[0-9]{9}$',          placeholder: '50 123 4567',  maxLength: 9  },
  { code: '+44',  country: 'UK',           flag: '🇬🇧', regex: '^[0-9]{10,11}$',      placeholder: '7911 123456',  maxLength: 11 },
  { code: '+65',  country: 'Singapore',    flag: '🇸🇬', regex: '^[89][0-9]{7}$',      placeholder: '9123 4567',    maxLength: 8  },
  { code: '+61',  country: 'Australia',    flag: '🇦🇺', regex: '^[0-9]{9,10}$',       placeholder: '412 345 678',  maxLength: 10 },
  { code: '+974', country: 'Qatar',        flag: '🇶🇦', regex: '^[0-9]{8}$',          placeholder: '3312 3456',    maxLength: 8  },
  { code: '+968', country: 'Oman',         flag: '🇴🇲', regex: '^[0-9]{8}$',          placeholder: '9212 3456',    maxLength: 8  },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦', regex: '^[0-9]{9}$',          placeholder: '512 345 678',  maxLength: 9  },
  { code: '+973', country: 'Bahrain',      flag: '🇧🇭', regex: '^[0-9]{8}$',          placeholder: '3600 1234',    maxLength: 8  },
  { code: '+49',  country: 'Germany',      flag: '🇩🇪', regex: '^[0-9]{10,12}$',      placeholder: '1512 3456789', maxLength: 12 },
  { code: '+852', country: 'Hong Kong',    flag: '🇭🇰', regex: '^[0-9]{8}$',          placeholder: '9123 4567',    maxLength: 8  },
];
