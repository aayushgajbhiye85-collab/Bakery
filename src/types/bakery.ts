export type MenuCategory =
  | 'All'
  | 'Sourdough Loaves'
  | 'Viennoiserie'
  | 'Savory & Focaccia'
  | 'Coffee & Pantry';

export type DietaryFilter = 'All' | 'Vegan' | 'Nut-Free';

export type ArtworkVariant =
  | 'boule'
  | 'rye'
  | 'baguette'
  | 'croissant'
  | 'galette'
  | 'kouign'
  | 'focaccia'
  | 'tartine'
  | 'espresso'
  | 'butter';

export interface ItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  weightOrSize: string;
  bakeWindow: string;
  shortDescription: string;
  ingredients: string;
  allergens: string;
  isVegan: boolean;
  isNutFree: boolean;
  featuredTag?: string;
  imageUrl?: string;
  artworkVariant: ArtworkVariant;
  options: ItemOption[];
}

export interface CartItem {
  cartItemId: string;
  menuItemId: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  unitPrice: number;
  selectedOptionLabel: string;
  quantity: number;
  note?: string;
  imageUrl?: string;
  artworkVariant: ArtworkVariant;
}

export type FulfillmentMode = 'pickup' | 'courier';
export type PaymentMethod = 'counter' | 'card_pickup';

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  orderNote: string;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  fulfillmentMode: FulfillmentMode;
  pickupWindow: string;
  paymentMethod: PaymentMethod;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'Confirmed';
}

export interface BakeScheduleEntry {
  time: string;
  batchName: string;
  itemsIncluded: string;
  availabilityNote: string;
}
