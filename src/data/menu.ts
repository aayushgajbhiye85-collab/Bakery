import { BakeScheduleEntry, MenuItem } from '../types/bakery';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_bakery_counter_1796663691348.jpg';
export const CRAFT_IMAGE_PATH = '/src/assets/images/craft_baker_dough_1796663692679.jpg';

export const MENU_CATEGORIES = [
  'All',
  'Sourdough Loaves',
  'Viennoiserie',
  'Savory & Focaccia',
  'Coffee & Pantry',
] as const;

export const PICKUP_WINDOWS = [
  'Today · 09:30 AM – 09:45 AM',
  'Today · 10:30 AM – 10:45 AM',
  'Today · 11:30 AM – 11:45 AM',
  'Today · 01:00 PM – 01:15 PM',
  'Today · 02:30 PM – 02:45 PM',
  'Tomorrow · 08:00 AM – 08:15 AM',
  'Tomorrow · 09:30 AM – 09:45 AM',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'country-sourdough',
    name: 'Alder Country Sourdough',
    category: 'Sourdough Loaves',
    price: 9.5,
    weightOrSize: '900g loaf',
    bakeWindow: '8:30 AM batch',
    shortDescription:
      'Blistered mahogany crust and an open, custard-tender crumb fermented 36 hours with stone-milled red fife wheat.',
    ingredients: 'Organic bread flour, stone-milled red fife, whole wheat, sea salt, filtered water.',
    allergens: 'Wheat',
    isVegan: true,
    isNutFree: true,
    featuredTag: 'House Signature',
    imageUrl: '/src/assets/images/item_country_sourdough_1796663691538.jpg',
    artworkVariant: 'boule',
    options: [
      { id: 'whole-unsliced', label: 'Whole Loaf (Unsliced)', priceDelta: 0 },
      { id: 'whole-sliced', label: 'Whole Loaf (Thick Sliced)', priceDelta: 0 },
      { id: 'half-loaf', label: 'Half Loaf (450g)', priceDelta: -4.25 },
    ],
  },
  {
    id: 'cardamom-croissant-duo',
    name: 'Cultured Butter Croissant & Cardamom Knot',
    category: 'Viennoiserie',
    price: 5.5,
    weightOrSize: 'Single pastry',
    bakeWindow: '7:00 AM batch',
    shortDescription:
      'Hand-laminated 27-layer French butter pastry or freshly ground green cardamom brioche knotted with pearl sugar.',
    ingredients: 'Organic wheat flour, cultured European butter, milk, cane sugar, freshly cracked cardamom, sea salt.',
    allergens: 'Wheat, Dairy, Egg (knot glaze)',
    isVegan: false,
    isNutFree: true,
    featuredTag: 'Morning Favorite',
    imageUrl: '/src/assets/images/item_cardamom_croissant_1796663691953.jpg',
    artworkVariant: 'croissant',
    options: [
      { id: 'butter-croissant', label: 'Cultured Butter Croissant', priceDelta: 0 },
      { id: 'cardamom-knot', label: 'Swedish Cardamom Knot', priceDelta: 0.25 },
      { id: 'morning-pair', label: 'Morning Pair (1 of each)', priceDelta: 5.0 },
    ],
  },
  {
    id: 'fig-almond-galette',
    name: 'Black Mission Fig & Frangipane Galette',
    category: 'Viennoiserie',
    price: 7.25,
    weightOrSize: 'Individual tart',
    bakeWindow: '7:30 AM batch',
    shortDescription:
      'Flaky all-butter spelt crust folded over roasted almond frangipane, honeyed figs, and fresh garden thyme.',
    ingredients: 'Spelt flour, cultured butter, roasted almonds, black mission figs, wildflower honey, thyme, egg.',
    allergens: 'Wheat, Dairy, Egg, Tree Nuts (Almond)',
    isVegan: false,
    isNutFree: false,
    featuredTag: 'Seasonal Bake',
    imageUrl: '/src/assets/images/item_galette_tart_1796663692040.jpg',
    artworkVariant: 'galette',
    options: [
      { id: 'single-galette', label: 'Single Galette (4.5 in)', priceDelta: 0 },
      { id: 'box-of-four', label: 'Pastry Box of 4', priceDelta: 20.75 },
    ],
  },
  {
    id: 'rosemary-focaccia',
    name: 'Rosemary & Flaky Sea Salt Focaccia',
    category: 'Savory & Focaccia',
    price: 8.5,
    weightOrSize: '420g slab',
    bakeWindow: '11:00 AM batch',
    shortDescription:
      'High-hydration sourdough slab dimpled in cold-pressed Arbequina olive oil, fresh rosemary needles, and Maldon sea salt.',
    ingredients: 'Organic bread flour, extra-virgin olive oil, fresh rosemary, sea salt, sourdough levain.',
    allergens: 'Wheat',
    isVegan: true,
    isNutFree: true,
    featuredTag: 'Midday Bake',
    imageUrl: '/src/assets/images/item_focaccia_herb_1796663691956.jpg',
    artworkVariant: 'focaccia',
    options: [
      { id: 'quarter-slab', label: 'Quarter Slab (420g)', priceDelta: 0 },
      { id: 'half-sheet', label: 'Half Sheet (840g)', priceDelta: 7.5 },
    ],
  },
  {
    id: 'seeded-danish-rye',
    name: 'Toasted Seed & Dark Rye Rugbrød',
    category: 'Sourdough Loaves',
    price: 10.5,
    weightOrSize: '950g tin loaf',
    bakeWindow: '8:30 AM batch',
    shortDescription:
      'Dense, aromatic Nordic rye packed with toasted sunflower, pumpkin, flax, and fennel seeds steeped in dark malt.',
    ingredients: 'Cracked dark rye, whole rye flour, sunflower seeds, flaxseed, pepitas, barley malt, sea salt.',
    allergens: 'Rye, Barley',
    isVegan: true,
    isNutFree: true,
    artworkVariant: 'rye',
    options: [
      { id: 'whole-tin', label: 'Whole Tin Loaf', priceDelta: 0 },
      { id: 'thin-sliced', label: 'Whole Loaf (Thin Sliced)', priceDelta: 0 },
    ],
  },
  {
    id: 'hearth-baguette',
    name: 'Tradition Hearth Baguette',
    category: 'Sourdough Loaves',
    price: 5.0,
    weightOrSize: '340g baton',
    bakeWindow: '2:00 PM batch',
    shortDescription:
      'Crisp, shattering crust with sweet wheat aroma and creamy honeycomb crumb, pulled hot for afternoon pickup.',
    ingredients: 'T65 French-style wheat flour, poolish & levain, sea salt, water.',
    allergens: 'Wheat',
    isVegan: true,
    isNutFree: true,
    artworkVariant: 'baguette',
    options: [
      { id: 'single-baguette', label: 'Single Baguette', priceDelta: 0 },
      { id: 'two-baguettes', label: 'Two Baguettes', priceDelta: 4.5 },
    ],
  },
  {
    id: 'salted-kouign-amann',
    name: 'Caramelized Sea Salt Kouign-Amann',
    category: 'Viennoiserie',
    price: 6.0,
    weightOrSize: 'Single pastry',
    bakeWindow: '7:00 AM batch',
    shortDescription:
      'Breton laminated pastry folded with salted cultured butter and organic cane sugar until deeply caramelized.',
    ingredients: 'Organic wheat flour, salted Normandy-style butter, raw cane sugar, sea salt.',
    allergens: 'Wheat, Dairy',
    isVegan: false,
    isNutFree: true,
    artworkVariant: 'kouign',
    options: [
      { id: 'single-piece', label: 'Single Pastry', priceDelta: 0 },
      { id: 'box-of-three', label: 'Box of 3', priceDelta: 11.25 },
    ],
  },
  {
    id: 'gruyere-leek-tartine',
    name: 'Charred Leek & Aged Gruyère Tartine',
    category: 'Savory & Focaccia',
    price: 11.5,
    weightOrSize: 'Open-faced slice',
    bakeWindow: '11:00 AM batch',
    shortDescription:
      'Thick-cut country sourdough toasted with sweet caramelized leeks, cave-aged Gruyère, and cracked black pepper.',
    ingredients: 'Country sourdough, butter-braised leeks, aged Gruyère cheese, Dijon mustard, black pepper.',
    allergens: 'Wheat, Dairy',
    isVegan: false,
    isNutFree: true,
    artworkVariant: 'tartine',
    options: [
      { id: 'warm-ready', label: 'Warmed for Pickup', priceDelta: 0 },
      { id: 'packed-cool', label: 'Packed to Toast at Home', priceDelta: 0 },
    ],
  },
  {
    id: 'roasted-tomato-focaccia',
    name: 'Confited Tomato & Black Olive Focaccia',
    category: 'Savory & Focaccia',
    price: 9.25,
    weightOrSize: '450g slab',
    bakeWindow: '11:00 AM batch',
    shortDescription:
      'Slow-roasted early girl tomatoes, Castelvetrano olives, and oregano pressed into crisp olive-oil dough.',
    ingredients: 'Organic bread flour, roasted tomatoes, olives, olive oil, oregano, sea salt.',
    allergens: 'Wheat',
    isVegan: true,
    isNutFree: true,
    artworkVariant: 'focaccia',
    options: [
      { id: 'quarter-slab', label: 'Quarter Slab (450g)', priceDelta: 0 },
      { id: 'warmed-slice', label: 'Cut & Warmed', priceDelta: 0 },
    ],
  },
  {
    id: 'oat-cortado-pour',
    name: 'Single-Origin Filter & Espresso Bar',
    category: 'Coffee & Pantry',
    price: 4.75,
    weightOrSize: '8 oz – 12 oz',
    bakeWindow: 'All day',
    shortDescription:
      'Washed Ethiopian pour-over or double-shot espresso pulled to pair with morning pastries using house oat or whole milk.',
    ingredients: 'Freshly roasted single-origin coffee, filtered water, choice of milk.',
    allergens: 'Dairy (if whole milk selected)',
    isVegan: true,
    isNutFree: true,
    artworkVariant: 'espresso',
    options: [
      { id: 'batch-brew', label: '12 oz Hot Filter Coffee', priceDelta: 0 },
      { id: 'oat-latte', label: '10 oz Oat Milk Latte', priceDelta: 1.0 },
      { id: 'iced-americano', label: '12 oz Iced Americano', priceDelta: 0 },
    ],
  },
  {
    id: 'cultured-herb-butter',
    name: 'Whipped Cultured Sea Salt Butter Jar',
    category: 'Coffee & Pantry',
    price: 8.0,
    weightOrSize: '200g glass jar',
    bakeWindow: 'Chilled counter',
    shortDescription:
      'House-cultured cream churned slowly and folded with flaky sea salt—packed ready for warm sourdough loaves.',
    ingredients: 'Pasture-raised cream, live buttermilk culture, Maldon sea salt.',
    allergens: 'Dairy',
    isVegan: false,
    isNutFree: true,
    artworkVariant: 'butter',
    options: [
      { id: 'sea-salt', label: 'Classic Flaky Sea Salt', priceDelta: 0 },
      { id: 'roasted-garlic', label: 'Chive & Roasted Garlic', priceDelta: 0.75 },
    ],
  },
  {
    id: 'alder-house-granola',
    name: 'Maple Buckwheat & Pecan Granola',
    category: 'Coffee & Pantry',
    price: 13.0,
    weightOrSize: '400g bag',
    bakeWindow: 'Pantry shelf',
    shortDescription:
      'Toasted rolled oats, crisp buckwheat groats, Oregon pecans, and dark amber maple syrup baked in small sheets.',
    ingredients: 'Rolled oats, buckwheat groats, pecans, olive oil, pure maple syrup, cinnamon, sea salt.',
    allergens: 'Tree Nuts (Pecan)',
    isVegan: true,
    isNutFree: false,
    artworkVariant: 'butter',
    options: [
      { id: 'standard-bag', label: '400g Kraft Bag', priceDelta: 0 },
      { id: 'gift-tin', label: 'Refillable Pantry Tin (400g)', priceDelta: 3.5 },
    ],
  },
];

export const BAKE_SCHEDULE: BakeScheduleEntry[] = [
  {
    time: '07:00 AM',
    batchName: 'Morning Viennoiserie',
    itemsIncluded: 'Butter Croissants, Cardamom Knots, Kouign-Amann, Seasonal Galettes',
    availabilityNote: 'First trays out at doors open',
  },
  {
    time: '08:30 AM',
    batchName: 'Hearth Country Loaves',
    itemsIncluded: 'Alder Country Sourdough, Seeded Danish Rye Rugbrød',
    availabilityNote: 'Available whole or thick-sliced',
  },
  {
    time: '11:00 AM',
    batchName: 'Savory & Focaccia',
    itemsIncluded: 'Rosemary Sea Salt Focaccia, Confited Tomato Slabs, Leek Tartines',
    availabilityNote: 'Warm lunch service until sold out',
  },
  {
    time: '02:00 PM',
    batchName: 'Afternoon Baguettes',
    itemsIncluded: 'Tradition Hearth Baguettes & Second Country Boule Bake',
    availabilityNote: 'Ideal for evening table pickup',
  },
];

export const NEIGHBOR_REVIEWS = [
  {
    quote:
      'We pre-order two Country Sourdough loaves and cardamom knots every Saturday at 9:30 AM. The crust still crackles when you carry the paper bag home.',
    author: 'Elena Morales',
    context: 'Alder Street Resident · Weekly Pickup Customer',
  },
  {
    quote:
      'The seeded rye holds up all week without drying out, and being able to reserve an afternoon baguette online means I never miss the 2 PM batch.',
    author: 'David Chen',
    context: 'Chef & Neighbor · Local Delivery Order',
  },
];
