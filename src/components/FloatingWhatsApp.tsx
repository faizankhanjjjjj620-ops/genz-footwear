import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { StoreSettings } from '../types';

interface FloatingWhatsAppProps {
  settings: StoreSettings;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ settings }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      {/* Tooltip / Popup Notification */}
      {showTooltip && (
        <div className="relative bg-zinc-900 border border-zinc-700 text-white p-3 rounded-2xl shadow-2xl max-w-xs text-xs flex items-start gap-2.5 animate-fadeIn">
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-zinc-500 hover:text-white absolute top-2 right-2 p-0.5"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1 flex-shrink-0 animate-ping" />
          <div className="pr-3">
            <p className="font-bold text-white uppercase text-[11px] tracking-wider">Order on WhatsApp</p>
            <p className="text-zinc-400 text-[11px] mt-0.5">Need size advice or Cash on Delivery help? Chat with us live.</p>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <a
        id="floating-whatsapp-btn"
        href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Salam ${settings.storeName}! I want to place an order.`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-4 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-[0_10px_25px_rgba(16,185,129,0.4)] transition-all hover:scale-105 active:scale-95 font-bold text-xs uppercase tracking-wider"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </div>
  );
};
