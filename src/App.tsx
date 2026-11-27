import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, Phone, Search, Share2 } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CATEGORIES,
  Product,
  PRODUCTS,
  STORE_CONFIG,
} from './data/store';
import { CategoryPills } from './components/CategoryPills';
import { InstagramColorIcon, WhatsAppIcon } from './components/Icons';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { SearchBar } from './components/SearchBar';

function readRouteFromUrl(): { category: string; productSlug: string | null } {
  const params = new URLSearchParams(window.location.search);
  const productSlug = params.get('product');
  const category = params.get('category') || 'best-sellers';
  const validCategory = CATEGORIES.some((c) => c.slug === category)
    ? category
    : 'best-sellers';
  return { category: validCategory, productSlug };
}

export function App() {
  const initial = readRouteFromUrl();
  const [activeCategory, setActiveCategory] = useState<string>(initial.category);
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(
    initial.productSlug
  );
  const [copied, setCopied] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      const next = readRouteFromUrl();
      setActiveCategory(next.category);
      setSelectedProductSlug(next.productSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushRoute = (category: string, productSlug: string | null) => {
    const params = new URLSearchParams();
    if (productSlug) {
      params.set('product', productSlug);
    } else if (category !== 'best-sellers') {
      params.set('category', category);
    }
    const qs = params.toString();
    const nextUrl = qs ? `?${qs}` : window.location.pathname;
    window.history.pushState({}, '', nextUrl);
    setActiveCategory(category);
    setSelectedProductSlug(productSlug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedProduct: Product | null = useMemo(() => {
    if (!selectedProductSlug) return null;
    return PRODUCTS.find((p) => p.slug === selectedProductSlug) ?? null;
  }, [selectedProductSlug]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'best-sellers') {
      return PRODUCTS.filter((p) => p.isBestSeller);
    }
    return PRODUCTS.filter((p) => p.categorySlug === activeCategory);
  }, [activeCategory]);

  const whatsappChatHref = buildWhatsAppUrl(
    `Hi ${STORE_CONFIG.name}, I would like to know more about your products.`
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard fallback ignored in restricted contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* ==================== DESKTOP SHELL (> 1024.98px) ==================== */}
      <div className="hidden min-[1025px]:flex min-h-screen flex-col bg-white">
        {/* Top Navigation Header */}
        <header className="min-h-[64px] bg-white py-3 px-[100px] flex justify-between items-center shadow-sm sticky top-0 z-40">
          <button
            type="button"
            onClick={() => pushRoute('best-sellers', null)}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <img
              src={STORE_CONFIG.logoUrl}
              alt={`${STORE_CONFIG.name} logo`}
              className="w-12 h-12 rounded-[8px] object-cover border border-gray-200"
            />
            <h2 className="text-lg font-semibold leading-tight text-gray-800">
              {STORE_CONFIG.name}
            </h2>
          </button>

          <div className="flex items-center gap-3">
            <SearchBar
              onSelectProduct={(p) => pushRoute(activeCategory, p.slug)}
              className="w-72"
            />

            <a
              href={`tel:${STORE_CONFIG.phone}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1378a6]" />
              <span>{STORE_CONFIG.phone}</span>
            </a>

            <a
              href={whatsappChatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-green-600 hover:bg-green-700 text-white text-sm font-medium shadow-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </header>

        {/* Main Desktop Body */}
        <main className="flex-1 bg-white">
          {selectedProduct ? (
            <ProductDetail
              product={selectedProduct}
              variant="desktop"
              onGoHome={() => pushRoute('best-sellers', null)}
            />
          ) : (
            <>
              {/* Hero Store Banner */}
              <div className="w-full h-[180px] sm:h-[200px] md:h-[240px] lg:h-[420px] bg-[#cfd3d8] overflow-hidden">
                <img
                  src={STORE_CONFIG.bannerUrl}
                  alt={`${STORE_CONFIG.name} banner`}
                  className="w-full h-full object-cover object-[center_18%]"
                />
              </div>

              {/* Horizontal Category Pill Navigation */}
              <CategoryPills
                activeSlug={activeCategory}
                onSelect={(slug) => pushRoute(slug, null)}
                className="bg-white px-[100px] py-6"
              />

              {/* 4-Column Product Grid */}
              <section
                aria-label="Products"
                className="bg-white px-[100px] pb-4"
              >
                <div className="grid grid-cols-4 gap-6 mb-2">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant="desktop"
                      onOpenProduct={(p) => pushRoute(activeCategory, p.slug)}
                    />
                  ))}
                </div>
              </section>
            </>
          )}
        </main>

        {/* Desktop Footer */}
        <footer className="bg-[#fafaff] mt-10 px-[100px] py-10">
          <div className="pb-5 border-b border-gray-300/80 flex justify-between items-center">
            <div className="border-l-2 border-l-gray-700 pl-2 text-sm text-gray-700">
              {STORE_CONFIG.tagline}
            </div>
            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="h-10 w-10 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <InstagramColorIcon className="w-5 h-5" />
            </a>
          </div>
        </footer>
      </div>

      {/* ==================== MOBILE / TABLET SHELL (<= 1024.98px) ==================== */}
      <div className="min-[1025px]:hidden min-h-screen sm:mock-shell-bg sm:py-6 sm:px-4">
        <div className="w-full sm:max-w-[420px] sm:mx-auto sm:rounded-[30px] sm:bg-[#0f0f10] sm:p-2.5 sm:shadow-2xl">
          <div className="bg-white sm:rounded-[24px] min-h-screen sm:min-h-[780px] flex flex-col relative overflow-x-clip">
            {selectedProduct ? (
              <>
                <header className="sticky top-0 z-40 bg-white px-4 py-3 shadow-sm flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => pushRoute(activeCategory, null)}
                    className="flex items-center gap-2.5 cursor-pointer min-w-0"
                  >
                    <img
                      src={STORE_CONFIG.logoUrl}
                      alt={`${STORE_CONFIG.name} logo`}
                      className="w-9 h-9 rounded-[8px] object-cover border border-gray-200 shrink-0"
                    />
                    <span className="text-sm font-semibold text-gray-800 truncate">
                      {STORE_CONFIG.name}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => pushRoute(activeCategory, null)}
                    className="text-xs font-medium text-blue-600 hover:underline shrink-0 cursor-pointer"
                  >
                    All Products
                  </button>
                </header>
                <main className="flex-1">
                  <ProductDetail
                    product={selectedProduct}
                    variant="mobile"
                    onGoHome={() => pushRoute('best-sellers', null)}
                  />
                </main>
              </>
            ) : (
              <>
                {/* Mobile Hero Banner */}
                <div className="w-full h-[180px] bg-[#cfd3d8] overflow-hidden shrink-0">
                  <img
                    src={STORE_CONFIG.bannerUrl}
                    alt={`${STORE_CONFIG.name} banner`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Store Profile Header */}
                <section className="bg-white shadow relative px-4 pt-3 pb-4">
                  <div className="w-24 h-24 rounded-full -top-12 left-4 absolute border border-gray-300 shadow-sm bg-white overflow-hidden">
                    <img
                      src={STORE_CONFIG.logoUrl}
                      alt={`${STORE_CONFIG.name} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex justify-end items-center gap-2">
                    <button
                      type="button"
                      aria-label="Toggle product search"
                      onClick={() => setShowMobileSearch((v) => !v)}
                      className="p-1.5 rounded-sm border border-gray-300 text-gray-600 hover:bg-gray-50 cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex justify-between items-start gap-3 mt-4">
                    <div>
                      <h2 className="text-base font-semibold text-gray-800 leading-tight">
                        {STORE_CONFIG.name}
                      </h2>
                      <p className="text-sm text-gray-600 mt-1">
                        {STORE_CONFIG.tagline}
                      </p>
                    </div>
                    <a
                      href={STORE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="shrink-0 w-[31px] h-[31px] flex items-center justify-center"
                    >
                      <InstagramColorIcon className="w-7 h-7" />
                    </a>
                  </div>

                  {showMobileSearch && (
                    <div className="mt-3">
                      <SearchBar
                        onSelectProduct={(p) => pushRoute(activeCategory, p.slug)}
                        className="w-full"
                      />
                    </div>
                  )}
                </section>

                {/* Sticky Mobile Category Pills */}
                <CategoryPills
                  activeSlug={activeCategory}
                  onSelect={(slug) => pushRoute(slug, null)}
                  className="p-4 sticky top-0 bg-white z-30"
                />

                {/* 2-Column Mobile Product Grid */}
                <main className="flex-1 px-4 pb-24">
                  <div className="grid grid-cols-2 gap-3">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant="mobile"
                        onOpenProduct={(p) => pushRoute(activeCategory, p.slug)}
                      />
                    ))}
                  </div>
                </main>
              </>
            )}

            {/* Fixed Bottom Action Bar */}
            <div className="fixed sm:sticky bottom-0 left-0 right-0 z-30 bg-white p-3 shadow-[0_-4px_8px_rgba(0,0,0,0.1)] flex items-center justify-between gap-3 sm:rounded-b-[24px]">
              <a
                href={`tel:${STORE_CONFIG.phone}`}
                className="w-[45%] bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-medium py-2.5 px-3 rounded-sm shadow-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call Now</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={whatsappChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-[51%] bg-green-600 hover:bg-green-700 text-white text-[13px] font-medium py-2.5 px-3 rounded-sm shadow-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>

        {/* Toast feedback for Copy Link */}
        {copied && (
          <div
            role="status"
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg"
          >
            Copied store link!
          </div>
        )}
      </div>
    </>
  );
}

export default App;
