import React, { useState } from 'react';
import { ShoppingBag, Settings, Menu, X, Phone, Search, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { StoreSettings, CartItem } from '../types';
import { formatPrice } from '../utils/helpers';

interface HeaderProps {
  settings: StoreSettings;
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  cartItems,
  onOpenCart,
  onOpenAdmin,
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: 'All Shoes', id: 'all' },
    { label: 'Featured', id: 'featured' },
    { label: 'New Arrivals', id: 'new' },
    { label: 'Sale', id: 'sale' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (['all', 'featured', 'new', 'sale'].includes(id)) {
      setActiveFilter(id);
      const el = document.getElementById('products-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById(`${id}-section`);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-black/95 backdrop-blur-md border-b border-zinc-800 transition-all">
      {/* Top Announcement Bar */}
      {settings.announcementText && (
        <div id="announcement-bar" className="bg-zinc-900 border-b border-zinc-800 text-zinc-300 text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-3 overflow-hidden">
          <span className="flex items-center gap-1.5 text-zinc-400">
            <Truck className="w-3.5 h-3.5 text-white" />
            <span className="text-white font-semibold">TCS / Trax COD</span>
          </span>
          <span className="hidden sm:inline text-zinc-600">|</span>
          <span className="truncate">{settings.announcementText}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Mobile Menu Toggle & Brand Logo */}
          <div className="flex items-center gap-3 lg:gap-8">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <a 
              href="#"
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-10 h-10 bg-white text-black font-extrabold flex items-center justify-center rounded-sm tracking-tighter text-xl font-display group-hover:bg-zinc-200 transition-transform group-hover:scale-105">
                GZ
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white font-display uppercase">
                  {settings.storeName}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-zinc-400 font-mono -mt-1">
                  PAKISTAN • EST. 2024
                </span>
              </div>
            </a>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = (['all', 'featured', 'new', 'sale'].includes(link.id) && activeFilter === link.id);
              return (
                <button
                  key={link.id}
                  id={`nav-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-2 text-sm font-medium tracking-wide uppercase transition-all rounded-md ${
                    isActive 
                      ? 'text-white bg-zinc-900 border border-zinc-700' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Actions (Search, WhatsApp, Admin, Cart) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input Toggle */}
            <div className="relative">
              {showSearchInput ? (
                <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-full px-3 py-1.5 text-sm w-44 sm:w-60 transition-all">
                  <Search className="w-4 h-4 text-zinc-400 mr-2 flex-shrink-0" />
                  <input
                    id="search-shoes-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sneakers, boots..."
                    autoFocus
                    className="bg-transparent text-white placeholder-zinc-500 focus:outline-none w-full text-xs"
                  />
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchInput(false);
                    }}
                    className="text-zinc-400 hover:text-white ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  id="search-toggle-btn"
                  onClick={() => setShowSearchInput(true)}
                  className="p-2.5 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900 transition-colors"
                  title="Search shoes"
                  aria-label="Search shoes"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Quick WhatsApp Support Link */}
            <a
              id="header-whatsapp-link"
              href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Hello ${settings.storeName}! I have an inquiry about shoes.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-950/40 text-emerald-400 border border-emerald-800/60 rounded-full hover:bg-emerald-900/50 transition-all"
              title="WhatsApp Order Helpline"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>WhatsApp: {settings.whatsappDisplayNumber}</span>
            </a>

            {/* Admin / Customize Panel Button */}
            <button
              id="open-admin-btn"
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-all hover:text-white"
              title="Open Store Customization & Product Admin"
            >
              <Settings className="w-4 h-4 text-zinc-300" />
              <span className="hidden sm:inline">Admin / Customize</span>
            </button>

            {/* Cart Drawer Trigger */}
            <button
              id="header-cart-btn"
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center justify-center p-2.5 bg-white text-black hover:bg-zinc-200 rounded-lg font-bold transition-transform active:scale-95"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-600 text-white rounded-full text-xs font-black flex items-center justify-center border-2 border-black animate-scaleIn">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="lg:hidden border-t border-zinc-800 bg-black/95 px-4 pt-4 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold tracking-wide uppercase transition-colors ${
                  activeFilter === link.id
                    ? 'bg-white text-black font-bold'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2">
            <a
              href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Hello ${settings.storeName}! I want to place an order.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Order on WhatsApp ({settings.whatsappDisplayNumber})</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-lg text-sm font-medium"
            >
              <Settings className="w-4 h-4" />
              <span>Store Admin & Customizer</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
