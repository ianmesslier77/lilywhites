/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CartToast } from './components/CartToast';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { CatalogFilter, ProductCatalog } from './components/ProductCatalog';
import { PurityStandards } from './components/PurityStandards';
import { Product } from './data/catalog';
import {
  addItemToCart,
  calculateCartSummary,
  CartItem,
  removeItemFromCart,
  updateItemQuantity,
} from './utils/cart';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const cartSummary = useMemo(() => calculateCartSummary(cartItems), [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => addItemToCart(prev, product));
    showToast(`Added ${product.name}`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) => updateItemQuantity(prev, productId, quantity));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => removeItemFromCart(prev, productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenCart = () => {
    setToastMessage(null);
    setIsCartOpen(true);
  };

  const handleJumpToCatalog = () => {
    // A generic jump to the catalog (Order / Browse buttons) should
    // always show the full catalog, not a filter left over from
    // an earlier nav or footer click.
    setActiveFilter('all');
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#16386B] flex flex-col">
      <Navbar
        cartCount={cartSummary.itemCount}
        onOpenCart={handleOpenCart}
        onSelectCatalogCategory={setActiveFilter}
      />

      <main className="flex-1">
        <HeroSection onOrderClick={handleJumpToCatalog} />
        <PurityStandards />
        <ProductCatalog
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenCart={handleOpenCart}
        />
        <FaqSection />
      </main>

      <Footer
        onSelectCatalogCategory={setActiveFilter}
        onOpenCart={handleOpenCart}
      />

      <CartToast
        message={isCartOpen ? null : toastMessage}
        cartCount={cartSummary.itemCount}
        onViewCart={handleOpenCart}
        onDismiss={() => setToastMessage(null)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        summary={cartSummary}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseCatalog={handleJumpToCatalog}
      />
    </div>
  );
}
