import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addItemToCart,
  buildWhatsAppUrl,
  calculateCartSummary,
  formatPrice,
  formatWhatsAppOrderSummary,
  removeItemFromCart,
  STANDARD_DELIVERY_FEE_CENTS,
  updateItemQuantity,
} from './cart';

const bottle250 = PRODUCTS.find((p) => p.id === '250ml-glass-bottle')!;
const bottle500 = PRODUCTS.find((p) => p.id === '500ml-daily-bottle')!;
const carafe1L = PRODUCTS.find((p) => p.id === '1l-family-carafe')!;
const weeklyPass = PRODUCTS.find((p) => p.id === 'weekly-morning-pass')!;

test('formatPrice formats cents accurately to USD strings', () => {
  assert.equal(formatPrice(0), '$0.00');
  assert.equal(formatPrice(350), '$3.50');
  assert.equal(formatPrice(1050), '$10.50');
  assert.equal(formatPrice(3800), '$38.00');
});

test('adding, updating, and removing cart items maintains immutable state', () => {
  let cart = addItemToCart([], bottle250);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addItemToCart(cart, bottle250);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, bottle500);
  assert.equal(cart.length, 2);

  cart = updateItemQuantity(cart, bottle250.id, 0);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].product.id, bottle500.id);

  cart = removeItemFromCart(cart, bottle500.id);
  assert.equal(cart.length, 0);
});

test('calculateCartSummary charges morning delivery fee below $25 threshold', () => {
  const cart = addItemToCart(addItemToCart([], bottle250), bottle500);
  const summary = calculateCartSummary(cart);

  assert.equal(summary.itemCount, 2);
  assert.equal(summary.subtotalCents, 950);
  assert.equal(summary.deliveryFeeCents, STANDARD_DELIVERY_FEE_CENTS);
  assert.equal(summary.totalCents, 1250);
  assert.equal(summary.isFreeDelivery, false);
  assert.equal(summary.amountToFreeDeliveryCents, 1550);
});

test('calculateCartSummary grants complimentary delivery at $25+ threshold', () => {
  let cart = addItemToCart([], carafe1L);
  cart = updateItemQuantity(cart, carafe1L.id, 3); // $31.50
  const summary = calculateCartSummary(cart);

  assert.equal(summary.subtotalCents, 3150);
  assert.equal(summary.deliveryFeeCents, 0);
  assert.equal(summary.totalCents, 3150);
  assert.equal(summary.isFreeDelivery, true);
  assert.equal(summary.freeDeliveryReason, 'threshold');
  assert.equal(summary.amountToFreeDeliveryCents, 0);
});

test('calculateCartSummary waives delivery fee whenever Weekly Morning Pass is in cart', () => {
  const cart = addItemToCart([], weeklyPass);
  const summary = calculateCartSummary(cart);

  assert.equal(summary.isFreeDelivery, true);
  assert.equal(summary.freeDeliveryReason, 'subscription');
  assert.equal(summary.deliveryFeeCents, 0);
  assert.equal(summary.totalCents, 3800);
});

test('formatWhatsAppOrderSummary and buildWhatsAppUrl include full itemized details', () => {
  const cart = addItemToCart(addItemToCart([], bottle500), bottle250);
  const summary = calculateCartSummary(cart);
  const message = formatWhatsAppOrderSummary({
    items: cart,
    summary,
    deliveryWindowLabel: '05:30 – 06:30',
    customerName: 'Clara Lin',
    deliveryAddress: '42 Elm Crescent, Porch Cooler',
    orderReference: 'LW-4821',
  });

  assert.match(message, /Order Ref: LW-4821/);
  assert.match(message, /Dawn Window: 05:30 – 06:30/);
  assert.match(message, /Recipient: Clara Lin/);
  assert.match(message, /1x 500ml Daily Bottle \(\$6\.00\)/);
  assert.match(message, /1x 250ml Glass Bottle \(\$3\.50\)/);
  assert.match(message, /Subtotal: \$9\.50/);
  assert.match(message, /Morning Delivery: \$3\.00/);
  assert.match(message, /Total: \$12\.50/);

  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/'));
  assert.ok(url.includes(encodeURIComponent('LW-4821')));
});
