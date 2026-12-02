import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ProductCategory } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectCatalogCategory: (category: 'all' | ProductCategory) => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  onSelectCatalogCategory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCatalogJump = (category: 'all' | ProductCategory) => {
    onSelectCatalogCategory(category);
    setMobileMenuOpen(false);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EC]/85 backdrop-blur-md border-b border-[#16386B]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          aria-label="Lilywhites Milk — Back to top"
          className="shrink-0 flex items-center rounded-md"
        >
          <BrandLogo className="h-11 sm:h-12 w-auto" titleId="navbar-logo-title" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#16386B]"
        >
          <a
            href="#standards"
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#16386B] transition-colors duration-150"
          >
            Standards
          </a>
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              handleCatalogJump('all');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#16386B] transition-colors duration-150"
          >
            Morning Batch
          </a>
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              handleCatalogJump('subscriptions');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#16386B] transition-colors duration-150"
          >
            Subscriptions
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#16386B] transition-colors duration-150"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              cartCount > 0
                ? `Open cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`
                : 'Open cart'
            }
            className="inline-flex items-center justify-center gap-2.5 min-h-[42px] px-4 sm:px-5 py-2 rounded-lg bg-[#16386B] text-white text-sm font-medium hover:bg-[#0E274D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span
                data-testid="navbar-cart-count"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-white text-[#16386B] text-xs font-semibold tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#16386B]/20 text-[#16386B] hover:bg-[#16386B]/5 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#16386B]/12 bg-[#F7F4EC] px-5 py-4 flex flex-col gap-1"
        >
          <a
            href="#standards"
            onClick={() => setMobileMenuOpen(false)}
            className="py-3 text-base font-medium text-[#16386B] border-b border-[#16386B]/10"
          >
            Standards
          </a>
          <button
            type="button"
            onClick={() => handleCatalogJump('all')}
            className="text-left py-3 text-base font-medium text-[#16386B] border-b border-[#16386B]/10 cursor-pointer"
          >
            Morning Batch
          </button>
          <button
            type="button"
            onClick={() => handleCatalogJump('subscriptions')}
            className="text-left py-3 text-base font-medium text-[#16386B] border-b border-[#16386B]/10 cursor-pointer"
          >
            Subscriptions
          </button>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="py-3 text-base font-medium text-[#16386B]"
          >
            FAQ
          </a>
        </nav>
      )}
    </header>
  );
}
