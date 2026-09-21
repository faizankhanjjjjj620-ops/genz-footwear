import React, { useState, useEffect, useMemo } from 'react';
import { Product, StoreSettings, CartItem, CustomerOrder } from './types';
import { INITIAL_PRODUCTS, DEFAULT_STORE_SETTINGS } from './data/initialData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminModal } from './components/AdminModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { SlidersHorizontal, Sparkles, Flame, Tag, ArrowRight } from 'lucide-react';

const LOCAL_STORAGE_PRODUCTS = 'genz_footwear_products_v1';
const LOCAL_STORAGE_SETTINGS = 'genz_footwear_settings_v1';
const LOCAL_STORAGE_CART = 'genz_footwear_cart_v1';
const LOCAL_STORAGE_ORDERS = 'genz_footwear_orders_v1';

export default function App() {
  // 1. Products state loaded from localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_PRODUCTS);
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.error('Error loading products from localStorage:', err);
    }
    return INITIAL_PRODUCTS;
  });

  // 2. Store settings state loaded from localStorage
  const [settings, setSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_SETTINGS);
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.error('Error loading settings from localStorage:', err);
    }
    return DEFAULT_STORE_SETTINGS;
  });

  // 3. Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART);
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.error('Error loading cart from localStorage:', err);
    }
    return [];
  });

  // 4. Orders state
  const [orders, setOrders] = useState<CustomerOrder[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ORDERS);
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.error('Error loading orders from localStorage:', err);
    }
    return [];
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Failed saving products to localStorage', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed saving settings to localStorage', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed saving cart to localStorage', e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed saving orders to localStorage', e);
    }
  }, [orders]);

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Filters and search
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'discount'>('featured');

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = prod.name.toLowerCase().includes(query);
        const matchesCat = prod.category.toLowerCase().includes(query);
        const matchesDesc = prod.description.toLowerCase().includes(query);
        const matchesColor = prod.colorway?.toLowerCase().includes(query);
        if (!matchesName && !matchesCat && !matchesDesc && !matchesColor) {
          return false;
        }
      }

      // Filter match
      if (activeFilter === 'all') return true;
      if (activeFilter === 'featured') return prod.isFeatured;
      if (activeFilter === 'new') return prod.isNewArrival;
      if (activeFilter === 'sale') return prod.isSale || prod.discountPercentage > 0;
      return prod.category === activeFilter;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.salePrice - b.salePrice;
      if (sortBy === 'price-desc') return b.salePrice - a.salePrice;
      if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, activeFilter, searchQuery, sortBy]);

  // Cart operations
  const handleAddToCart = (product: Product, size: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, selectedSize: size, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, size: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId, size);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedSize === size
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, size: number) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSaveOrder = (newOrder: CustomerOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  const handleResetCatalog = () => {
    if (window.confirm('Reset catalog to original footwear collection? Your current edits will be restored to defaults.')) {
      setProducts(INITIAL_PRODUCTS);
      setSettings(DEFAULT_STORE_SETTINGS);
      localStorage.removeItem(LOCAL_STORAGE_PRODUCTS);
      localStorage.removeItem(LOCAL_STORAGE_SETTINGS);
    }
  };

  const scrollToProducts = () => {
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      
      {/* 1. Global Header */}
      <Header
        settings={settings}
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      {/* 2. Hero Section */}
      <Hero
        settings={settings}
        activeCategory={activeFilter}
        setActiveCategory={setActiveFilter}
        onShopNowClick={scrollToProducts}
      />

      {/* 3. Catalog / Products Section */}
      <main id="products-section" className="flex-1 py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full scroll-mt-24">
        
        {/* Section Header Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-900">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-white"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                {activeFilter === 'all' ? 'FULL COLLECTION' : activeFilter.toUpperCase()}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display uppercase tracking-tight">
              {activeFilter === 'all' && 'All Shoes'}
              {activeFilter === 'featured' && 'Featured Drops'}
              {activeFilter === 'new' && 'New Arrivals 2026'}
              {activeFilter === 'sale' && 'Sale & Clearance Deals'}
              {!['all', 'featured', 'new', 'sale'].includes(activeFilter) && `${activeFilter} Series`}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Showing {filteredProducts.length} shoe{filteredProducts.length === 1 ? '' : 's'} • Ready for nationwide Cash on Delivery
            </p>
          </div>

          {/* Controls: Category tabs & Sort */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
              <span className="text-zinc-400 hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer text-xs"
              >
                <option value="featured" className="bg-zinc-900 text-white">Featured First</option>
                <option value="price-asc" className="bg-zinc-900 text-white">Price: Low to High</option>
                <option value="price-desc" className="bg-zinc-900 text-white">Price: High to Low</option>
                <option value="discount" className="bg-zinc-900 text-white">Biggest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="text-lg font-bold text-white uppercase font-display">No footwear matches found</p>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              We couldn't find any shoes matching "{searchQuery || activeFilter}". Try adjusting your filters.
            </p>
            <button
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-white text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-colors"
            >
              View All Shoes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                settings={settings}
                onAddToCart={handleAddToCart}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}

        {/* Quick WhatsApp Assistance Banner */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-white font-display uppercase">
              Can't find your exact size or model?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              We arrange custom sizing, pre-orders for upcoming international streetwear drops, and bulk orders for events and retailers across Pakistan.
            </p>
          </div>
          <a
            href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Salam ${settings.storeName}! I am looking for a specific shoe size/model.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg active:scale-95 whitespace-nowrap flex items-center gap-2"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </main>

      {/* 4. About Section */}
      <AboutSection settings={settings} />

      {/* 5. Contact Section & FAQs */}
      <ContactSection settings={settings} />

      {/* 6. Footer */}
      <Footer 
        settings={settings} 
        onOpenAdmin={() => setIsAdminOpen(true)}
        onFilterSelect={(cat) => {
          setActiveFilter(cat);
          scrollToProducts();
        }}
      />

      {/* 7. Floating WhatsApp Button */}
      <FloatingWhatsApp settings={settings} />

      {/* 8. Quick View Product Modal */}
      <ProductModal
        product={quickViewProduct}
        settings={settings}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* 9. Slide-Over Cart Drawer with COD Checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        settings={settings}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onSaveOrder={handleSaveOrder}
      />

      {/* 10. Admin / Store Customizer Modal */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        settings={settings}
        orders={orders}
        onSaveProducts={setProducts}
        onSaveSettings={setSettings}
        onResetDefaults={handleResetCatalog}
        onDeleteOrder={handleDeleteOrder}
      />

    </div>
  );
}
