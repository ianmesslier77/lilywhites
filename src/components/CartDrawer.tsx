import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { DELIVERY_WINDOWS } from '../data/catalog';
import {
  buildWhatsAppUrl,
  CartItem,
  CartSummary,
  formatPrice,
  formatWhatsAppOrderSummary,
  FREE_DELIVERY_THRESHOLD_CENTS,
  generateOrderReference,
} from '../utils/cart';
import { SafeImage } from './SafeImage';

type CheckoutStep = 'bag' | 'whatsapp-preview' | 'confirmed';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  summary: CartSummary;
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onBrowseCatalog: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  summary,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCatalog,
}: CartDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('bag');
  const [deliveryWindowId, setDeliveryWindowId] = useState<string>(DELIVERY_WINDOWS[0].id);
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderReference, setOrderReference] = useState<string>(() => generateOrderReference(4821));
  const [copied, setCopied] = useState(false);
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    orderRef: string;
    totalFormatted: string;
    windowLabel: string;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'whatsapp-preview') {
      setStep('bag');
    }
  }, [items.length, step]);

  // Always reopen on the bag step, even if the drawer was closed
  // from the WhatsApp preview (or with the Escape key / backdrop).
  useEffect(() => {
    if (!isOpen) {
      setStep('bag');
      setConfirmedSnapshot(null);
      setCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const selectedWindow =
    DELIVERY_WINDOWS.find((windowOption) => windowOption.id === deliveryWindowId) ??
    DELIVERY_WINDOWS[0];

  const whatsappMessage = formatWhatsAppOrderSummary({
    items,
    summary,
    deliveryWindowLabel: selectedWindow.label,
    customerName,
    deliveryAddress,
    orderReference,
  });

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const freeDeliveryProgressPercent = Math.min(
    100,
    Math.round((summary.subtotalCents / FREE_DELIVERY_THRESHOLD_CENTS) * 100)
  );

  const handleOpenWhatsAppPreview = () => {
    setOrderReference(generateOrderReference());
    setCopied(false);
    setStep('whatsapp-preview');
  };

  const handleCopyMessage = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(whatsappMessage);
      } else {
        const helper = document.createElement('textarea');
        helper.value = whatsappMessage;
        helper.setAttribute('readonly', 'true');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleConfirmOrder = () => {
    setConfirmedSnapshot({
      orderRef: orderReference,
      totalFormatted: formatPrice(summary.totalCents),
      windowLabel: selectedWindow.label,
      itemCount: summary.itemCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleStartNewBatch = () => {
    setConfirmedSnapshot(null);
    setStep('bag');
    onClose();
    onBrowseCatalog();
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedSnapshot(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={handleCloseDrawer}
        aria-hidden="true"
        className="fixed inset-0 bg-[#16386B]/28 backdrop-blur-[2px] transition-opacity duration-200"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#F7F4EC] border-l border-[#16386B]/16 h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#16386B]/12 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {step === 'whatsapp-preview' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to cart items"
                className="w-9 h-9 -ml-1.5 rounded-lg flex items-center justify-center text-[#16386B] hover:bg-[#16386B]/8 transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <div className="min-w-0">
              <h2
                id="cart-drawer-title"
                className="text-lg font-bold tracking-[-0.015em] text-[#16386B] truncate"
              >
                {step === 'bag' && 'Morning Batch Cart'}
                {step === 'whatsapp-preview' && 'WhatsApp Order Preview'}
                {step === 'confirmed' && 'Morning Order Reserved'}
              </h2>
              {step === 'bag' && summary.itemCount > 0 && (
                <p className="text-xs text-[#455F88] tabular-nums">
                  {summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'} scheduled for dawn drop
                </p>
              )}
              {step === 'whatsapp-preview' && (
                <p className="text-xs text-[#455F88] tabular-nums">
                  Reference {orderReference} · {selectedWindow.label}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close cart drawer"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#16386B] hover:bg-[#16386B]/8 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedSnapshot ? (
            <div
              data-testid="order-confirmed-state"
              className="bg-white border border-[#16386B]/14 rounded-2xl p-6 space-y-5 mt-2"
            >
              <div className="w-11 h-11 rounded-xl bg-[#16386B] text-white flex items-center justify-center">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#455F88] tabular-nums">
                  Order #{confirmedSnapshot.orderRef} Confirmed
                </p>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#16386B]">
                  Reserved for tomorrow’s dawn route.
                </h3>
                <p className="text-sm leading-relaxed text-[#455F88]">
                  Our creamery desk will confirm chilled doorstep arrival ahead of your{' '}
                  <span className="font-semibold text-[#16386B] tabular-nums">
                    {confirmedSnapshot.windowLabel}
                  </span>{' '}
                  window. Please leave rinsed glass bottles in your insulated pouch for collection.
                </p>
              </div>

              <dl className="pt-4 border-t border-[#16386B]/12 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#455F88]">Reference</dt>
                  <dd className="font-semibold text-[#16386B] tabular-nums">
                    {confirmedSnapshot.orderRef}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#455F88]">Bottles / Passes</dt>
                  <dd className="font-semibold text-[#16386B] tabular-nums">
                    {confirmedSnapshot.itemCount}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#455F88]">Dawn Window</dt>
                  <dd className="font-semibold text-[#16386B] tabular-nums">
                    {confirmedSnapshot.windowLabel}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#16386B]/10">
                  <dt className="font-semibold text-[#16386B]">Total Due</dt>
                  <dd className="font-bold text-[#16386B] tabular-nums">
                    {confirmedSnapshot.totalFormatted}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleStartNewBatch}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#16386B] text-white text-sm font-medium hover:bg-[#0E274D] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            /* Empty Cart State */
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-12 h-12 rounded-xl bg-white border border-[#16386B]/14 flex items-center justify-center text-[#16386B] mb-4">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#16386B] mb-2">Your morning bag is empty</h3>
              <p className="text-sm text-[#455F88] max-w-[30ch] mb-6 leading-relaxed">
                Select chilled glass bottles or a Weekly Morning Pass to reserve tomorrow’s 04:00
                vat batch.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#16386B] text-white text-sm font-medium hover:bg-[#0E274D] transition-colors cursor-pointer"
              >
                Browse Morning Batch
              </button>
            </div>
          ) : step === 'bag' ? (
            /* Bag Items & Delivery Controls */
            <div className="space-y-6">
              {/* Complimentary delivery progress */}
              <div className="bg-white border border-[#16386B]/14 rounded-xl p-4">
                <div className="flex items-center justify-between gap-2 text-xs font-medium mb-2">
                  <span className="text-[#16386B]">
                    {summary.isFreeDelivery
                      ? summary.freeDeliveryReason === 'subscription'
                        ? 'Complimentary dawn delivery included with Weekly Pass'
                        : 'Complimentary dawn delivery unlocked'
                      : `Add ${formatPrice(summary.amountToFreeDeliveryCents)} more for free dawn delivery`}
                  </span>
                  <span className="text-[#455F88] tabular-nums shrink-0">
                    {summary.isFreeDelivery ? '100%' : `${freeDeliveryProgressPercent}%`}
                  </span>
                </div>
                <div
                  className="h-1.5 w-full rounded-full bg-[#EFEAE0] overflow-hidden"
                  role="progressbar"
                  aria-label="Free morning delivery progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={summary.isFreeDelivery ? 100 : freeDeliveryProgressPercent}
                >
                  <div
                    className="h-full bg-[#16386B] transition-all duration-300"
                    style={{
                      width: `${summary.isFreeDelivery ? 100 : freeDeliveryProgressPercent}%`,
                    }}
                  />
                </div>
              </div>

              {/* Line Items */}
              <ul className="space-y-3" aria-label="Items in your cart">
                {items.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="bg-white border border-[#16386B]/14 rounded-xl p-3.5 flex gap-3.5"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFEAE0] shrink-0">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#16386B] truncate">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#455F88]">{product.volumeLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name} from cart`}
                          className="w-8 h-8 -mt-1 -mr-1 rounded-md flex items-center justify-center text-[#455F88] hover:text-[#16386B] hover:bg-[#16386B]/8 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <div className="inline-flex items-center border border-[#16386B]/20 rounded-lg bg-[#F7F4EC]/50">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            aria-label={`Decrease ${product.name} quantity in cart`}
                            className="w-8 h-8 flex items-center justify-center text-[#16386B] hover:bg-[#16386B]/10 rounded-l-lg transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span
                            data-testid={`drawer-qty-${product.id}`}
                            className="w-8 text-center text-xs font-semibold text-[#16386B] tabular-nums"
                          >
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            aria-label={`Increase ${product.name} quantity in cart`}
                            className="w-8 h-8 flex items-center justify-center text-[#16386B] hover:bg-[#16386B]/10 rounded-r-lg transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#16386B] tabular-nums">
                          {formatPrice(product.priceCents * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Dawn Delivery Window */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#16386B]">Select Dawn Delivery Window</p>
                <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Dawn delivery window">
                  {DELIVERY_WINDOWS.map((windowOption) => {
                    const isSelected = windowOption.id === deliveryWindowId;
                    return (
                      <button
                        key={windowOption.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setDeliveryWindowId(windowOption.id)}
                        className={`text-left p-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#16386B] ring-1 ring-[#16386B]'
                            : 'bg-white/70 border-[#16386B]/14 hover:border-[#16386B]/35'
                        }`}
                      >
                        <span className="block text-sm font-bold text-[#16386B] tabular-nums">
                          {windowOption.label}
                        </span>
                        <span className="block text-xs text-[#455F88] mt-0.5">
                          {windowOption.sublabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* WhatsApp Summary Preview Step */
            <div data-testid="whatsapp-preview-panel" className="space-y-4">
              <div className="space-y-3 bg-white border border-[#16386B]/14 rounded-xl p-4">
                <p className="text-xs font-semibold text-[#16386B]">
                  Optional Delivery Details (Included in Message)
                </p>
                <div>
                  <label
                    htmlFor="wa-customer-name"
                    className="block text-xs font-medium text-[#455F88] mb-1"
                  >
                    Recipient Name
                  </label>
                  <input
                    id="wa-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="e.g. Clara Lin"
                    className="w-full min-h-[38px] px-3 py-1.5 text-sm text-[#16386B] bg-[#F7F4EC]/50 border border-[#16386B]/18 rounded-lg placeholder:text-[#667DA1]/70 focus:bg-white focus:border-[#16386B] transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="wa-delivery-note"
                    className="block text-xs font-medium text-[#455F88] mb-1"
                  >
                    Address or Porch Drop-Off Note
                  </label>
                  <input
                    id="wa-delivery-note"
                    type="text"
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                    placeholder="e.g. 42 Elm Crescent — shaded porch cooler"
                    className="w-full min-h-[38px] px-3 py-1.5 text-sm text-[#16386B] bg-[#F7F4EC]/50 border border-[#16386B]/18 rounded-lg placeholder:text-[#667DA1]/70 focus:bg-white focus:border-[#16386B] transition-colors"
                  />
                </div>
              </div>

              {/* Formatted WhatsApp Message Preview */}
              <div className="bg-white border border-[#16386B]/14 rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#16386B]/10 flex items-center justify-between bg-[#F7F4EC]/50">
                  <span className="text-xs font-semibold text-[#16386B]">
                    Formatted WhatsApp Summary
                  </span>
                  <span className="text-xs text-[#455F88]">Ready to send</span>
                </div>
                <pre
                  data-testid="whatsapp-message-preview"
                  className="p-3.5 text-xs leading-relaxed text-[#16386B] font-sans whitespace-pre-wrap break-words tabular-nums"
                >
                  {whatsappMessage}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Totals & Actions */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 bg-white border-t border-[#16386B]/12 space-y-4 shrink-0">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#455F88]">
                <dt>Subtotal</dt>
                <dd data-testid="cart-subtotal" className="font-medium text-[#16386B] tabular-nums">
                  {formatPrice(summary.subtotalCents)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-[#455F88]">
                <dt>Morning Delivery</dt>
                <dd
                  data-testid="cart-delivery-fee"
                  className="font-medium text-[#16386B] tabular-nums"
                >
                  {summary.isFreeDelivery ? 'Complimentary' : formatPrice(summary.deliveryFeeCents)}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#16386B]/12 text-base font-bold text-[#16386B]">
                <dt>Estimated Total</dt>
                <dd data-testid="cart-total" className="tabular-nums">
                  {formatPrice(summary.totalCents)}
                </dd>
              </div>
            </dl>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={handleOpenWhatsAppPreview}
                className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#16386B] text-white text-sm font-medium hover:bg-[#0E274D] active:scale-[0.98] transition-all duration-150 inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Checkout via WhatsApp</span>
              </button>
            ) : (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#16386B] text-white text-sm font-medium hover:bg-[#0E274D] active:scale-[0.98] transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Confirm Morning Order</span>
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[42px] px-3 py-2 rounded-lg border border-[#16386B]/25 text-[#16386B] text-xs font-semibold hover:bg-[#16386B]/6 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-3 py-2 rounded-lg border border-[#16386B]/25 text-[#16386B] text-xs font-semibold hover:bg-[#16386B]/6 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
