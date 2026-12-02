import { Product } from '../data/catalog';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartSummary {
  itemCount: number;
  subtotalCents: number;
  deliveryFeeCents: number;
  totalCents: number;
  isFreeDelivery: boolean;
  freeDeliveryReason: 'subscription' | 'threshold' | null;
  amountToFreeDeliveryCents: number;
}

export const STANDARD_DELIVERY_FEE_CENTS = 300;
export const FREE_DELIVERY_THRESHOLD_CENTS = 2500;
export const WHATSAPP_BUSINESS_NUMBER = '15550192834';

export function formatPrice(cents: number): string {
  const safeCents = Math.max(0, Math.round(cents));
  return `$${(safeCents / 100).toFixed(2)}`;
}

export function addItemToCart(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }
  return [...items, { product, quantity: 1 }];
}

export function updateItemQuantity(
  items: CartItem[],
  productId: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter((item) => item.product.id !== productId);
  }
  return items.map((item) =>
    item.product.id === productId ? { ...item, quantity: nextQuantity } : item
  );
}

export function removeItemFromCart(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0
  );

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotalCents: 0,
      deliveryFeeCents: 0,
      totalCents: 0,
      isFreeDelivery: false,
      freeDeliveryReason: null,
      amountToFreeDeliveryCents: FREE_DELIVERY_THRESHOLD_CENTS,
    };
  }

  const hasSubscription = items.some((item) => Boolean(item.product.isSubscription));
  const meetsThreshold = subtotalCents >= FREE_DELIVERY_THRESHOLD_CENTS;
  const isFreeDelivery = hasSubscription || meetsThreshold;
  const freeDeliveryReason = hasSubscription
    ? 'subscription'
    : meetsThreshold
      ? 'threshold'
      : null;

  const deliveryFeeCents = isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_CENTS;
  const amountToFreeDeliveryCents = isFreeDelivery
    ? 0
    : Math.max(0, FREE_DELIVERY_THRESHOLD_CENTS - subtotalCents);

  return {
    itemCount,
    subtotalCents,
    deliveryFeeCents,
    totalCents: subtotalCents + deliveryFeeCents,
    isFreeDelivery,
    freeDeliveryReason,
    amountToFreeDeliveryCents,
  };
}

export interface WhatsAppSummaryOptions {
  items: CartItem[];
  summary: CartSummary;
  deliveryWindowLabel: string;
  customerName?: string;
  deliveryAddress?: string;
  orderReference: string;
}

export function formatWhatsAppOrderSummary({
  items,
  summary,
  deliveryWindowLabel,
  customerName,
  deliveryAddress,
  orderReference,
}: WhatsAppSummaryOptions): string {
  const lines: string[] = [
    'LILYWHITES MILK — MORNING BATCH ORDER',
    `Order Ref: ${orderReference}`,
    `Dawn Window: ${deliveryWindowLabel}`,
  ];

  const trimmedName = customerName?.trim();
  const trimmedAddress = deliveryAddress?.trim();

  if (trimmedName) {
    lines.push(`Recipient: ${trimmedName}`);
  }
  if (trimmedAddress) {
    lines.push(`Address / Note: ${trimmedAddress}`);
  }

  lines.push('', 'Items:');
  for (const item of items) {
    const lineTotal = formatPrice(item.product.priceCents * item.quantity);
    lines.push(`- ${item.quantity}x ${item.product.name} (${lineTotal})`);
  }

  lines.push(
    '',
    `Subtotal: ${formatPrice(summary.subtotalCents)}`,
    `Morning Delivery: ${
      summary.isFreeDelivery ? 'Complimentary ($0.00)' : formatPrice(summary.deliveryFeeCents)
    }`,
    `Total: ${formatPrice(summary.totalCents)}`,
    '',
    'Please confirm tomorrow’s dawn chilled drop-off.'
  );

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function generateOrderReference(seed = Date.now()): string {
  const suffix = String(seed % 10000).padStart(4, '0');
  return `LW-${suffix}`;
}
