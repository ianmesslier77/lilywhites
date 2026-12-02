import { Minus, Plus } from 'lucide-react';
import { Product, ProductCategory, PRODUCTS } from '../data/catalog';
import { CartItem, formatPrice } from '../utils/cart';
import { SafeImage } from './SafeImage';

export type CatalogFilter = 'all' | ProductCategory;

interface ProductCatalogProps {
  activeFilter: CatalogFilter;
  onFilterChange: (filter: CatalogFilter) => void;
  cartItems: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onOpenCart: () => void;
}

const FILTER_OPTIONS: { id: CatalogFilter; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'bottles', label: 'Glass Bottles' },
  { id: 'subscriptions', label: 'Subscriptions' },
];

export function ProductCatalog({
  activeFilter,
  onFilterChange,
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
}: ProductCatalogProps) {
  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  const getQuantity = (productId: string): number =>
    cartItems.find((item) => item.product.id === productId)?.quantity ?? 0;

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="py-20 lg:py-28 border-t border-[#16386B]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & functional segmented filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#455F88]">
              <span>Morning Batch &amp; Subscriptions</span>
              <span aria-hidden="true" className="mx-2 text-[#16386B]/30">
                ·
              </span>
              <span>Complimentary delivery over $25</span>
            </p>
            <h2
              id="catalog-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#16386B] text-balance"
            >
              Reserve tomorrow’s dawn pour.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter catalog offerings"
            className="inline-flex items-center p-1 rounded-xl bg-[#EFEAE0] border border-[#16386B]/12 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(option.id)}
                  className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#16386B] shadow-[0_1px_2px_rgba(22,56,107,0.08)]'
                      : 'text-[#455F88] hover:text-[#16386B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product grid */}
        <div
          data-testid="catalog-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product) => {
            const quantity = getQuantity(product.id);

            return (
              <article
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="group bg-white border border-[#16386B]/14 rounded-2xl p-4 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16386B]/30"
              >
                {/* 4:3 product image */}
                <div className="rounded-xl overflow-hidden bg-[#EFEAE0] aspect-[4/3] mb-4">
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Unboxed metadata */}
                <p className="text-xs font-medium text-[#455F88] mb-1.5">
                  {product.metaLabel}
                </p>

                {/* Title & tabular price */}
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-[#16386B]">
                    {product.name}
                  </h3>
                  <span className="text-base font-bold text-[#16386B] tabular-nums shrink-0">
                    {formatPrice(product.priceCents)}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed text-[#455F88] mb-4">
                  {product.description}
                </p>

                {/* Quiet tasting note */}
                <p className="text-xs text-[#455F88] pt-3 border-t border-[#16386B]/10 mb-4 mt-auto">
                  <span>{product.volumeLabel}</span>
                  <span aria-hidden="true" className="mx-2 text-[#16386B]/30">
                    ·
                  </span>
                  <span>{product.tastingNote}</span>
                </p>

                {/* Action row */}
                {quantity === 0 ? (
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    aria-label={`Add ${product.name} to cart`}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#16386B] text-white text-sm font-medium hover:bg-[#0E274D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    + Add to Cart
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center justify-between min-h-[44px] rounded-lg border border-[#16386B] bg-[#F7F4EC]/60 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-11 h-11 flex items-center justify-center text-[#16386B] hover:bg-[#16386B]/10 transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={onOpenCart}
                        aria-label={`${quantity} ${product.name} in cart, open cart`}
                        className="flex-1 h-11 text-sm font-semibold text-[#16386B] tabular-nums hover:underline underline-offset-2 cursor-pointer whitespace-nowrap px-1"
                      >
                        {quantity} in cart
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-11 h-11 flex items-center justify-center text-[#16386B] hover:bg-[#16386B]/10 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
