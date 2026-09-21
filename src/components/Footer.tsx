import React from 'react';
import { StoreSettings } from '../types';
import { Truck, ShieldCheck, RefreshCw, Settings, MessageSquare } from 'lucide-react';

interface FooterProps {
  settings: StoreSettings;
  onOpenAdmin: () => void;
  onFilterSelect: (filter: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenAdmin, onFilterSelect }) => {
  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-400 text-xs">
      
      {/* Upper Features Bar */}
      <div className="border-b border-zinc-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white uppercase text-xs">Cash on Delivery</p>
              <p className="text-[11px] text-zinc-500">Pay cash at your doorstep in PK</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white uppercase text-xs">7-Day Size Exchange</p>
              <p className="text-[11px] text-zinc-500">Hassle-free size replacement</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white uppercase text-xs">Premium Quality</p>
              <p className="text-[11px] text-zinc-500">Hand-finished & tested materials</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-bold text-white uppercase text-xs">WhatsApp Concierge</p>
              <p className="text-[11px] text-zinc-500">Quick replies & size guidance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-black font-extrabold flex items-center justify-center rounded-sm text-base font-display">
                GZ
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-display uppercase">
                {settings.storeName}
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              {settings.tagline}. Handcrafted sneakers, streetwear shoes, and formal footwear tailored for urban life in Pakistan.
            </p>
            <div className="text-[11px] text-zinc-500 space-y-1">
              <p>📍 {settings.storeAddress}</p>
              <p>💬 WhatsApp Helpline: {settings.whatsappDisplayNumber}</p>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-bold text-white uppercase text-xs tracking-wider">Collections</p>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onFilterSelect('all')}
                  className="hover:text-white transition-colors"
                >
                  All Shoes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onFilterSelect('new')}
                  className="hover:text-white transition-colors"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onFilterSelect('sale')}
                  className="hover:text-white transition-colors"
                >
                  Sale Discounts
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onFilterSelect('Sneakers')}
                  className="hover:text-white transition-colors"
                >
                  Sneakers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onFilterSelect('Boots')}
                  className="hover:text-white transition-colors"
                >
                  Boots & Chelsea
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onFilterSelect('Loafers')}
                  className="hover:text-white transition-colors"
                >
                  Loafers
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-bold text-white uppercase text-xs tracking-wider">Customer Care</p>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about-section" className="hover:text-white transition-colors">
                  About Genz
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-white transition-colors">
                  Size Guide & FAQs
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('Hi! I need help with tracking my order.')}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Track Delivery
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('Hi! I would like to exchange my shoe size.')}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Size Exchange
                </a>
              </li>
            </ul>
          </div>

          {/* Pakistan Courier & Payment Badges */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-bold text-white uppercase text-xs tracking-wider">Payment & Logistics</p>
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              <span className="px-2 py-1 bg-zinc-900 border border-zinc-800 text-white rounded">
                Cash on Delivery (COD)
              </span>
              <span className="px-2 py-1 bg-zinc-900 border border-zinc-800 text-white rounded">
                TCS Express
              </span>
              <span className="px-2 py-1 bg-zinc-900 border border-zinc-800 text-white rounded">
                Trax Logistics
              </span>
              <span className="px-2 py-1 bg-zinc-900 border border-zinc-800 text-white rounded">
                JazzCash / EasyPaisa
              </span>
              <span className="px-2 py-1 bg-zinc-900 border border-zinc-800 text-white rounded">
                Bank Transfer
              </span>
            </div>

            <div className="pt-2">
              <button
                id="footer-admin-btn"
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white rounded-lg text-[11px] transition-colors"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Admin & Store Customizer</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-zinc-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-zinc-500 text-[11px]">
          <p>© {new Date().getFullYear()} {settings.storeName}. All rights reserved across Pakistan.</p>
          <p>Engineered for Next-Gen Footwear Culture.</p>
        </div>

      </div>

    </footer>
  );
};
