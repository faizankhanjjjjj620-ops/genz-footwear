import React from 'react';
import { ArrowDown, MessageSquare, ShieldCheck, Truck, RefreshCw, Zap, Flame } from 'lucide-react';
import { StoreSettings } from '../types';

interface HeroProps {
  settings: StoreSettings;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  onShopNowClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  settings,
  activeCategory,
  setActiveCategory,
  onShopNowClick,
}) => {
  const categories = [
    { id: 'all', label: 'All Shoes' },
    { id: 'featured', label: 'Featured Drops' },
    { id: 'new', label: 'New Arrivals' },
    { id: 'sale', label: 'Sale Collection' },
    { id: 'Sneakers', label: 'Sneakers' },
    { id: 'Streetwear', label: 'Streetwear' },
    { id: 'Boots', label: 'Boots' },
    { id: 'Loafers', label: 'Loafers' },
    { id: 'Slides', label: 'Slides' },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black pt-8 pb-14 border-b border-zinc-900">
      {/* Subtle modern geometric background texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tagline Pill */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-black text-xs font-black tracking-widest uppercase shadow-lg">
            <Flame className="w-3.5 h-3.5 fill-black text-black" />
            <span>GEN-Z FOOTWEAR PK</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Cash On Delivery Active Nationwide</span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white font-display uppercase leading-[0.95]">
              {settings.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
              {settings.heroSubtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-shop-now-btn"
                type="button"
                onClick={onShopNowClick}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black hover:bg-zinc-200 font-extrabold text-sm sm:text-base tracking-wider uppercase rounded-xl transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] active:scale-95"
              >
                <span>Shop Catalog</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                id="hero-whatsapp-order-btn"
                href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Salam ${settings.storeName}! I saw your website and would like to order shoes directly.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base tracking-wide rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
                <span>WhatsApp Order</span>
              </a>
            </div>

            {/* Pakistan Ecommerce Trust Indicators */}
            <div className="pt-6 border-t border-zinc-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">Cash On Delivery</p>
                  <p className="text-[11px] text-zinc-400">All cities in Pakistan</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">7-Day Exchange</p>
                  <p className="text-[11px] text-zinc-400">Hassle-free size swap</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white uppercase">Inspected Quality</p>
                  <p className="text-[11px] text-zinc-400">Check before pay option</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Feature Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/60 shadow-2xl group">
                <div className="aspect-[4/3] sm:aspect-square relative overflow-hidden bg-zinc-950">
                  <img
                    src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=85"
                    alt="Genz Footwear Hero Shoe"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                </div>

                {/* Floating Product Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/90 backdrop-blur-md border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                      ⚡ TOP SELLING DROP
                    </span>
                    <h3 className="text-base font-bold text-white">Tokyo Drift Retro High-Top</h3>
                    <p className="text-xs text-zinc-400">EU 40 - 45 Available</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-500 line-through">Rs. 7,200</span>
                    <p className="text-base font-extrabold text-white">Rs. 5,199</p>
                    <span className="text-[10px] font-bold text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded border border-red-900/50">
                      SAVE 28%
                    </span>
                  </div>
                </div>
              </div>

              {/* Accent Floating Tag */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 px-3 py-2 bg-white text-black font-extrabold text-xs rounded-xl shadow-xl uppercase tracking-wider rotate-3 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-black" />
                <span>HOT DROP 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Filter Horizontal Scrollbar */}
        <div className="mt-12 pt-6 border-t border-zinc-900 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 mr-2 flex-shrink-0">
            Filter Collection:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-pill-${cat.id}`}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                onShopNowClick();
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase whitespace-nowrap transition-all flex-shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-white text-black shadow-md scale-105'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
