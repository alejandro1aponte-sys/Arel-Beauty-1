import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InfoAndFaqSections } from './components/InfoAndFaqSections';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import {
  CategoryId,
  advisors,
  categories,
  deliveryOptions,
  isProductOutOfStock,
  normalizeText,
  paymentOptions,
  products,
} from './data/catalog';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeDetailProductId, setActiveDetailProductId] = useState<number | null>(
    null
  );
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const [clientName, setClientName] = useState<string>(() => {
    try {
      return localStorage.getItem('arel_client_name') || '';
    } catch {
      return '';
    }
  });
  const [deliveryMethod, setDeliveryMethod] = useState<string>(deliveryOptions[0]);
  const [paymentMethod, setPaymentMethod] = useState<string>(paymentOptions[0]);
  const [selectedAdvisor, setSelectedAdvisor] = useState<string>(
    advisors[0].whatsappPhone
  );

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen]);

  const handleClientNameChange = (val: string) => {
    setClientName(val);
    try {
      localStorage.setItem('arel_client_name', val);
    } catch {
      // ignore storage errors
    }
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const normalizedQuery = useMemo(() => normalizeText(searchQuery), [searchQuery]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        selectedCategory === 'all' || p.category === selectedCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        normalizeText(p.name).includes(normalizedQuery) ||
        normalizeText(p.brand).includes(normalizedQuery);
      const matchesAvailability = !onlyAvailable || !isProductOutOfStock(p);
      return matchesCat && matchesSearch && matchesAvailability;
    });
  }, [selectedCategory, normalizedQuery, onlyAvailable]);

  const currentCategoryObj = useMemo(
    () => categories.find((c) => c.id === selectedCategory) || categories[0],
    [selectedCategory]
  );

  const activeDetailProduct = useMemo(
    () =>
      activeDetailProductId !== null
        ? products.find((p) => p.id === activeDetailProductId) || null
        : null,
    [activeDetailProductId]
  );

  const addToCart = (productId: number, qtyToAdd = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, qty: item.qty + qtyToAdd }
            : item
        );
      }
      return [...prev, { id: productId, qty: qtyToAdd }];
    });
  };

  const updateQty = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const openProductDetail = (productId: number) => {
    setActiveDetailProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeProductDetail = () => {
    setActiveDetailProductId(null);
  };

  const handleGoToCategoryFromDetail = (catId: CategoryId) => {
    setActiveDetailProductId(null);
    setSelectedCategory(catId);
    window.setTimeout(() => {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleGoToFaqFromDetail = () => {
    setActiveDetailProductId(null);
    window.setTimeout(() => {
      document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setOnlyAvailable(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9eaea] text-[#2d1819]">
      <Header
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onCloseDetail={closeProductDetail}
      />

      {activeDetailProduct ? (
        <main className="flex-1">
          <ProductDetailView
            product={activeDetailProduct}
            initialQtyInCart={
              cart.find((i) => i.id === activeDetailProduct.id)?.qty || 0
            }
            selectedAdvisorPhone={selectedAdvisor}
            onClose={closeProductDetail}
            onGoToCategory={handleGoToCategoryFromDetail}
            onOpenProduct={openProductDetail}
            onAddQuantity={addToCart}
            onGoToFaq={handleGoToFaqFromDetail}
          />
        </main>
      ) : (
        <>
          <HeroSection
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={clearSearch}
          />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <section id="catalogo">
              <div
                role="tablist"
                aria-label="Categorías de productos"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 border-b border-[#bfa048]/25"
              >
                {categories.map((cat) => {
                  const isActive = cat.id === selectedCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`whitespace-nowrap shrink-0 px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
                        isActive
                          ? 'bg-[#781115] text-white border-[#781115]'
                          : 'bg-[#fffafa] text-[#781115] border-[#bfa048]/40 hover:bg-[#781115]/10'
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#781115]">
                    {currentCategoryObj.id === 'all'
                      ? 'Toda la Rutina Completa'
                      : currentCategoryObj.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6b4849] mt-0.5">
                    {currentCategoryObj.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <label
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 min-h-[38px] rounded-full border cursor-pointer select-none transition-colors ${
                      onlyAvailable
                        ? 'bg-[#781115]/10 border-[#781115] text-[#4a1525]'
                        : 'bg-[#fffafa] border-[#bfa048]/45 text-[#781115] hover:border-[#781115]/60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={onlyAvailable}
                      onChange={(e) => setOnlyAvailable(e.target.checked)}
                      className="sr-only peer"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded flex items-center justify-center border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#781115] ${
                        onlyAvailable
                          ? 'bg-[#781115] border-[#781115] text-white'
                          : 'bg-white border-[#781115]/45 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                      Solo disponibles
                    </span>
                  </label>
                  <span className="text-xs font-semibold text-[#781115] tabular-nums shrink-0">
                    {filteredProducts.length}{' '}
                    {filteredProducts.length === 1 ? 'producto' : 'productos'}
                  </span>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {filteredProducts.map((product) => {
                    const inCart = cart.find((item) => item.id === product.id);
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        qty={inCart ? inCart.qty : 0}
                        onOpenDetail={openProductDetail}
                        onAdd={(id) => addToCart(id, 1)}
                        onUpdateQty={updateQty}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-14 px-4 bg-[#fffafa] rounded-2xl border border-[#bfa048]/30">
                  <p className="text-xl font-serif-brand font-bold text-[#781115]">
                    No encontramos productos con ese nombre
                  </p>
                  <p className="text-sm text-[#6b4849] mt-1">
                    Intenta buscar con otra palabra o revisa todas las
                    categorías.
                  </p>
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="mt-4 px-5 py-2.5 min-h-[40px] rounded-full bg-[#781115] text-white text-xs font-semibold hover:bg-[#580b0e] transition-colors"
                  >
                    Ver todo el catálogo
                  </button>
                </div>
              )}
            </section>

            <InfoAndFaqSections />

            <AboutSection />
          </main>
        </>
      )}

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        clientName={clientName}
        deliveryMethod={deliveryMethod}
        paymentMethod={paymentMethod}
        selectedAdvisor={selectedAdvisor}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateQty}
        onClientNameChange={handleClientNameChange}
        onDeliveryChange={setDeliveryMethod}
        onPaymentChange={setPaymentMethod}
        onAdvisorChange={setSelectedAdvisor}
      />
    </div>
  );
}
