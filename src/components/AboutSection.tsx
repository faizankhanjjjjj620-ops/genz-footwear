import React from 'react';
import { StoreSettings } from '../types';
import { ShieldCheck, Award, Zap, HeartHandshake, MapPin } from 'lucide-react';

interface AboutSectionProps {
  settings: StoreSettings;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings }) => {
  return (
    <section id="about-section" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-3 sm:space-y-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                <img
                  src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
                  alt="Crafting Genz Sneaker"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
                <p className="text-2xl sm:text-3xl font-black text-white font-display">10,000+</p>
                <p className="text-[11px] uppercase font-bold tracking-widest text-zinc-400 mt-0.5">
                  Pairs Delivered in PK
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-6">
              <div className="p-4 rounded-2xl bg-white text-black text-center shadow-xl">
                <p className="text-2xl sm:text-3xl font-black font-display">4.9 / 5.0</p>
                <p className="text-[11px] uppercase font-bold tracking-widest text-zinc-700 mt-0.5">
                  Verified Ratings
                </p>
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                <img
                  src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"
                  alt="Genz Minimalist Footwear"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* Text Story & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300 uppercase tracking-widest">
              <span>OUR STORY & PHILOSOPHY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display uppercase leading-tight">
              {settings.aboutTitle}
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {settings.aboutText}
            </p>

            {/* Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
              <div className="flex gap-3 items-start">
                <div className="p-2.5 rounded-xl bg-zinc-900 text-white border border-zinc-800 flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Durability First</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Reinforced stitching and dense abrasion-proof rubber outsoles engineered for urban conditions.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2.5 rounded-xl bg-zinc-900 text-white border border-zinc-800 flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Tailored Sizing</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Calibrated specifically for Pakistani foot profiles with true-to-size EU 39 to 46 lasts.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2.5 rounded-xl bg-zinc-900 text-white border border-zinc-800 flex-shrink-0">
                  <HeartHandshake className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Customer Trust</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Direct WhatsApp order confirmations, parcel inspection allowances, and rapid 7-day size swaps.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2.5 rounded-xl bg-zinc-900 text-white border border-zinc-800 flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Nationwide Logistics</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Daily pickups dispatched via TCS, Trax, and Leopards covering 250+ cities across Pakistan.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
