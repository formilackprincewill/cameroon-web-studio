export type DepartmentId = 'supermarket' | 'bakery' | 'restaurant' | 'catering';

export type FulfillmentType = 'delivery' | 'pickup';

export type OrderStatus =
  | 'pending'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type InquiryStatus = 'new' | 'contacted' | 'resolved' | 'archived';

export interface Product {
  id: string;
  department: DepartmentId;
  departmentLabel: string;
  name: string;
  description: string;
  unitLabel: string;
  priceXaf: number;
  tag?: string;
}

export interface DeliveryZone {
  id: string;
  label: string;
  shortLabel: string;
  feeXaf: number;
  fulfillmentType: FulfillmentType;
  eta: string;
}

export interface OrderItemPayload {
  name: string;
  qty: number;
  price_xaf: number;
}

export const BUSINESS_SLUG = 'ngassa-supermarket' as const;

export const BUSINESS_PROFILE = {
  name: 'Ngassa Supermarket',
  tagline: 'Supermarket · Fresh Bakery · On-Site Restaurant · Event Catering',
  rating: '3.9',
  addressShort: 'Sonac Street, Opposite Marcklords Hotel, Kumba',
  addressFull:
    'Sonac Street (Opposite Marcklords Hotel / Bypass Road area), Kumba, South West Region, Cameroon',
  whatsappDisplay: '+237 6 79 95 39 00',
  whatsappNumber: '237679953900',
  whatsappUrl: 'https://wa.me/237679953900',
  phoneDisplay: '+237 6 70 84 21 55',
  phoneHref: 'tel:+237670842155',
  email: 'supermarketngassa@gmail.com',
  facebookName: 'Ngassa Supermarket',
  hours: 'Mon – Sun · 7:30 AM – 9:30 PM',
  demoAdminPin: '2370',
} as const;

export const DEPARTMENTS: Array<{
  id: DepartmentId;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  startingPriceXaf: number;
}> = [
  {
    id: 'supermarket',
    name: 'Supermarket & Groceries',
    shortName: 'Supermarket',
    subtitle: 'Daily Essentials & Provisions',
    description:
      'Family pantry baskets, chilled poultry & butcher packs, dairy breakfast staples, and chilled beverage crates.',
    startingPriceXaf: 6500,
  },
  {
    id: 'bakery',
    name: 'Fresh Bakery & Pastries',
    shortName: 'Fresh Bakery',
    subtitle: 'Baked Warm Every Morning',
    description:
      'Flaky croissants, savory meat pies, celebration cream cakes, and warm butter rolls straight from our ovens.',
    startingPriceXaf: 2000,
  },
  {
    id: 'restaurant',
    name: 'On-Site Restaurant Meals',
    shortName: 'Restaurant',
    subtitle: 'Hot Kitchen Plates & Office Boxes',
    description:
      'Freshly grilled chicken & fried rice, Kumba roasted fish with ripe plantains, and hot team lunch bundles.',
    startingPriceXaf: 3000,
  },
  {
    id: 'catering',
    name: 'Event Catering Packs',
    shortName: 'Event Catering',
    subtitle: 'Gatherings, Ceremonies & Offices',
    description:
      'Budget-friendly pastry trays and full-service banquet packages tailored for Kumba weddings, meetings, and celebrations.',
    startingPriceXaf: 35000,
  },
];

export const CATALOG_PRODUCTS: Product[] = [
  // Supermarket & Groceries
  {
    id: 'sup-family-essentials',
    department: 'supermarket',
    departmentLabel: 'Supermarket & Groceries',
    name: 'Family Grocery Essentials Basket',
    description:
      'Rice, cooking oil, pasta, tomato paste, sugar, tea & household basics packed for weekly family convenience.',
    unitLabel: 'Full Family Basket',
    priceXaf: 15000,
    tag: 'Most Popular',
  },
  {
    id: 'sup-dairy-breakfast',
    department: 'supermarket',
    departmentLabel: 'Supermarket & Groceries',
    name: 'Dairy & Breakfast Provision Pack',
    description:
      'Rich milk, table butter, fresh eggs tray, breakfast cereals & smooth spreads for morning routines.',
    unitLabel: 'Breakfast Bundle',
    priceXaf: 8500,
  },
  {
    id: 'sup-butcher-poultry',
    department: 'supermarket',
    departmentLabel: 'Supermarket & Groceries',
    name: 'Fresh Butcher & Poultry Value Pack',
    description:
      'Quality chilled cuts and a whole cleaned chicken, hygienically packed for same-day kitchen prep.',
    unitLabel: 'Chilled Value Pack',
    priceXaf: 12000,
    tag: 'Fresh Cold-Chain',
  },
  {
    id: 'sup-beverages-crate',
    department: 'supermarket',
    departmentLabel: 'Supermarket & Groceries',
    name: 'Beverages & Chilled Drinks Crate (Mixed 12)',
    description:
      'Assorted chilled soft drinks, juices, and table water ready for home hospitality or office hosting.',
    unitLabel: 'Mixed 12 Bottles',
    priceXaf: 6500,
  },

  // Fresh Bakery & Pastries
  {
    id: 'bak-croissants-pies',
    department: 'bakery',
    departmentLabel: 'Fresh Bakery & Pastries',
    name: 'Fresh Artisan Croissants & Meat Pies Box (8 pcs)',
    description:
      'Golden buttery croissants paired with spiced beef meat pies, baked fresh in-house every morning.',
    unitLabel: 'Box of 8 Pastries',
    priceXaf: 4000,
    tag: 'Oven Fresh',
  },
  {
    id: 'bak-celebration-cake',
    department: 'bakery',
    departmentLabel: 'Fresh Bakery & Pastries',
    name: 'Ngassa Fresh Celebration Cream Cake (12 slices)',
    description:
      'Soft vanilla-butter sponge layered with whipped cream and seasonal fruit finish — ideal for birthdays & milestones.',
    unitLabel: '12-Slice Cake',
    priceXaf: 12000,
    tag: 'Celebration Pick',
  },
  {
    id: 'bak-warm-bread-rolls',
    department: 'bakery',
    departmentLabel: 'Fresh Bakery & Pastries',
    name: 'Daily Warm Bread & Butter Rolls Bundle',
    description:
      'Crusty family loaves and soft sweet butter rolls pulled warm from our Sonac Street bakery racks.',
    unitLabel: 'Daily Bread Bundle',
    priceXaf: 2000,
  },

  // On-Site Restaurant Meals
  {
    id: 'res-chicken-fried-rice',
    department: 'restaurant',
    departmentLabel: 'On-Site Restaurant Meals',
    name: 'Grilled Chicken & Fried Rice Lunch Pack',
    description:
      'Seasoned flame-grilled chicken quarter served over vegetable fried rice with fresh coleslaw and pepper sauce.',
    unitLabel: 'Hot Single Meal',
    priceXaf: 3000,
    tag: 'Lunch Favorite',
  },
  {
    id: 'res-roasted-fish-plantains',
    department: 'restaurant',
    departmentLabel: 'On-Site Restaurant Meals',
    name: 'Kumba Classic Roasted Fish & Plantains Plate',
    description:
      'Char-grilled spiced whole fish served alongside golden fried ripe plantains and house piment.',
    unitLabel: 'Signature Plate',
    priceXaf: 3500,
    tag: 'Chef Special',
  },
  {
    id: 'res-office-lunch-box',
    department: 'restaurant',
    departmentLabel: 'On-Site Restaurant Meals',
    name: 'Office Team Hot Lunch Box (5 Portions)',
    description:
      'Five individually sealed hot restaurant meals with grilled protein, rice or plantains, and chilled drinks option.',
    unitLabel: '5 Hot Portions',
    priceXaf: 14000,
    tag: 'Office Value',
  },

  // Event Catering Packs
  {
    id: 'cat-small-gathering-tray',
    department: 'catering',
    departmentLabel: 'Event Catering Packs',
    name: 'Small Gathering Pastry & Refreshment Tray (20 Guests)',
    description:
      'Curated assortment of meat pies, mini croissants, puff-puff, and chilled refreshment service for 20 guests.',
    unitLabel: 'Serves 20 Guests',
    priceXaf: 35000,
  },
  {
    id: 'cat-event-package-50',
    department: 'catering',
    departmentLabel: 'Event Catering Packs',
    name: 'Budget-Friendly Event Catering Package (50 Guests)',
    description:
      'Complete hot Cameroonian buffet plates, bakery pastry starters, and chilled refreshments delivered across Kumba.',
    unitLabel: 'Serves 50 Guests',
    priceXaf: 125000,
    tag: 'Best Value',
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'pickup-sonac',
    label: 'Pickup at Sonac Street (Opposite Marcklords Hotel)',
    shortLabel: 'Store Pickup — Sonac Street',
    feeXaf: 0,
    fulfillmentType: 'pickup',
    eta: 'Ready in 20–30 mins',
  },
  {
    id: 'zone-sonac-town-green',
    label: 'Sonac Street / Town Green / Kumba Main Market',
    shortLabel: 'Sonac Street / Town Green / Main Market',
    feeXaf: 500,
    fulfillmentType: 'delivery',
    eta: '30–45 mins same-day',
  },
  {
    id: 'zone-buea-fiango',
    label: 'Buea Road / Fiango / Bisec',
    shortLabel: 'Buea Road / Fiango / Bisec',
    feeXaf: 500,
    fulfillmentType: 'delivery',
    eta: '35–50 mins same-day',
  },
  {
    id: 'zone-kosala-barombi',
    label: 'Kosala / Three Corners / Mbeng / Barombi Road',
    shortLabel: 'Kosala / Three Corners / Mbeng / Barombi Rd',
    feeXaf: 1000,
    fulfillmentType: 'delivery',
    eta: '45–65 mins same-day',
  },
];

export const ORDER_STATUS_META: Record<
  OrderStatus,
  {
    label: string;
    shortLabel: string;
    description: string;
    stepIndex: number;
    badgeClass: string;
  }
> = {
  pending: {
    label: 'Order Received',
    shortLabel: 'Pending',
    description: 'Your order has been logged at our Sonac Street desk.',
    stepIndex: 0,
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  packing: {
    label: 'Packing & Kitchen Prep',
    shortLabel: 'Packing',
    description: 'Our grocery, bakery, and kitchen teams are preparing your basket.',
    stepIndex: 1,
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    shortLabel: 'Out for Delivery',
    description: 'Your order is on the way with our Kumba dispatch rider (or ready at counter).',
    stepIndex: 2,
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
  delivered: {
    label: 'Delivered & Completed',
    shortLabel: 'Delivered',
    description: 'Order completed. Thank you for shopping with Ngassa Supermarket!',
    stepIndex: 3,
    badgeClass: 'bg-[#1B4332] text-white border-[#1B4332]',
  },
  cancelled: {
    label: 'Cancelled',
    shortLabel: 'Cancelled',
    description: 'This order has been cancelled. Contact our desk on WhatsApp for assistance.',
    stepIndex: -1,
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-200',
  },
};

export const INQUIRY_STATUS_META: Record<
  InquiryStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  contacted: {
    label: 'Contacted',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
  },
  resolved: {
    label: 'Resolved',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
  archived: {
    label: 'Archived',
    badgeClass: 'bg-stone-200 text-stone-700 border-stone-300',
  },
};

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} XAF`;
}

export function getProductById(id: string): Product | undefined {
  return CATALOG_PRODUCTS.find((p) => p.id === id);
}

export function getDeliveryZoneById(id: string): DeliveryZone | undefined {
  return DELIVERY_ZONES.find((z) => z.id === id);
}

export function generateOrderCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `NGS-2026-${num}`;
}

export function buildWhatsAppOrderUrl(params: {
  bookingCode: string;
  customerName: string;
  fulfillmentType: FulfillmentType;
  deliveryArea: string;
  deliveryAddress: string;
  items: OrderItemPayload[];
  subtotalXaf: number;
  deliveryFeeXaf: number;
  totalXaf: number;
  notes?: string;
}): string {
  const itemLines = params.items
    .map((item) => `• ${item.qty}x ${item.name} (${formatXaf(item.price_xaf * item.qty)})`)
    .join('\n');

  const lines = [
    `Hello Ngassa Supermarket! I just placed an online order:`,
    ``,
    `Order Code: *${params.bookingCode}*`,
    `Customer: ${params.customerName}`,
    `Fulfillment: ${params.fulfillmentType === 'pickup' ? 'Store Pickup' : 'Same-Day Delivery'}`,
    `Zone: ${params.deliveryArea}`,
    params.fulfillmentType === 'delivery' && params.deliveryAddress
      ? `Address/Landmark: ${params.deliveryAddress}`
      : null,
    ``,
    `Items:`,
    itemLines,
    ``,
    `Subtotal: ${formatXaf(params.subtotalXaf)}`,
    `Delivery Fee: ${formatXaf(params.deliveryFeeXaf)}`,
    `*Total: ${formatXaf(params.totalXaf)}*`,
    params.notes ? `Notes: ${params.notes}` : null,
  ].filter((line): line is string => line !== null);

  return `${BUSINESS_PROFILE.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}
