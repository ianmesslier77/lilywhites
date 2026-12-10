import { BrandLogo } from './BrandLogo';
import { ProductCategory } from '../data/catalog';

interface FooterProps {
  onSelectCatalogCategory: (category: 'all' | ProductCategory) => void;
  onOpenCart: () => void;
}

export function Footer({ onSelectCatalogCategory, onOpenCart }: FooterProps) {
  const handleCatalogJump = (category: 'all' | ProductCategory) => {
    onSelectCatalogCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#16386B]/14 bg-[#EFEAE0]/55">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#16386B]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              aria-label="Lilywhites Milk — Return to top"
              className="inline-block"
            >
              <BrandLogo className="h-12 sm:h-14 w-auto" titleId="footer-logo-title" />
            </a>
            <p className="text-sm leading-relaxed text-[#455F88] max-w-[38ch]">
              Single-origin whole cow milk, vat-pasteurized at 63°C each morning and delivered chilled
              in reusable glass bottles before sunrise.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#16386B]">Creamery</h3>
            <ul className="space-y-2.5 text-sm text-[#455F88]">
              <li>
                <a href="#standards" className="hover:text-[#16386B] transition-colors">
                  Purity Standards
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCatalogJump('bottles')}
                  className="hover:text-[#16386B] transition-colors cursor-pointer"
                >
                  Glass Bottles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCatalogJump('subscriptions')}
                  className="hover:text-[#16386B] transition-colors cursor-pointer"
                >
                  Weekly Morning Pass
                </button>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#16386B] transition-colors">
                  Storage &amp; Shelf Life
                </a>
              </li>
            </ul>
          </div>

          {/* Delivery & Orders Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-[#16386B]">Dawn Route &amp; Desk</h3>
            <dl className="space-y-2 text-sm text-[#455F88]">
              <div>
                <dt className="inline text-[#455F88]">Morning Delivery: </dt>
                <dd className="inline font-medium text-[#16386B] tabular-nums">
                  Daily, 05:30 – 07:30
                </dd>
              </div>
              <div>
                <dt className="inline text-[#455F88]">Order Cutoff: </dt>
                <dd className="inline font-medium text-[#16386B] tabular-nums">
                  20:00 Evening Prior
                </dd>
              </div>
              <div>
                <dt className="inline text-[#455F88]">Creamery Desk: </dt>
                <dd className="inline font-medium text-[#16386B]">
                  <a
                    href="mailto:hello@lilywhitesmilk.com"
                    className="hover:underline underline-offset-4"
                  >
                    hello@lilywhitesmilk.com
                  </a>
                </dd>
              </div>
            </dl>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenCart}
                className="text-sm font-semibold text-[#16386B] underline underline-offset-4 decoration-[#16386B]/35 hover:decoration-[#16386B] transition-colors cursor-pointer"
              >
                Review Morning Bag
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#455F88]">
          <p>© 2026 Lilywhites Milk. All rights reserved.</p>
          <p>Bottled daily in returnable glass · Chilled 4°C doorstep delivery</p>
        </div>
      </div>
    </footer>
  );
}
