import React, { useState } from 'react';
import { StoreSettings } from '../types';
import { MessageSquare, Mail, MapPin, Clock, Send, HelpCircle, PhoneCall, Check } from 'lucide-react';
import { PAKISTAN_CITIES } from '../data/initialData';

interface ContactSectionProps {
  settings: StoreSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings }) => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryCity, setInquiryCity] = useState(PAKISTAN_CITIES[0]);
  const [inquiryShoe, setInquiryShoe] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [sentToast, setSentToast] = useState(false);

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const fullMsg = `Salam ${settings.storeName}!\n\nName: ${inquiryName}\nCity: ${inquiryCity}\nShoe Inquiry: ${inquiryShoe || 'General sizing & availability'}\nMessage: ${inquiryMessage}`;
    const link = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(fullMsg)}`;
    window.open(link, '_blank');
    setSentToast(true);
    setTimeout(() => setSentToast(false), 3000);
  };

  const faqs = [
    {
      q: 'How does Cash on Delivery (COD) work?',
      a: 'You only pay the courier rider in cash once your Genz Footwear parcel reaches your doorstep. No advance card payment needed!'
    },
    {
      q: 'How long does delivery take in Pakistan?',
      a: 'Deliveries to Karachi, Lahore, Islamabad, and Rawalpindi typically take 2-3 working days. Other cities and suburban areas take 3-4 working days via TCS/Trax.'
    },
    {
      q: 'What if the shoe size doesn’t fit me properly?',
      a: 'We offer an easy 7-day size exchange guarantee across Pakistan. Simply text our WhatsApp team with your order ID, and we will arrange a replacement size swap.'
    },
    {
      q: 'Can I order directly on WhatsApp instead of the website?',
      a: 'Yes, 100%! Click any "Order on WhatsApp" button or message us directly with your shoe name and size to place your order within 60 seconds.'
    }
  ];

  return (
    <section id="contact-section" className="py-20 bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300 uppercase tracking-widest">
            <span>Customer Concierge</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-display uppercase">
            Get In Touch & Order
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Have questions about shoe sizing, bulk orders, or order status? We are active daily on WhatsApp to assist footwear lovers across Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Direct Contact & FAQs */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Direct WhatsApp Callout Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Instant Order Desk
                </span>
                <span className="text-[11px] text-zinc-400">10:00 AM - 11:00 PM PKT</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white font-display uppercase">
                Chat or Order on WhatsApp
              </h3>
              
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Connect directly with our customer desk in Pakistan. Share a screenshot of any shoe to confirm sizing and initiate Cash on Delivery dispatch.
              </p>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Salam ${settings.storeName}! I want to order shoes.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl transition-all shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2.5 active:scale-95"
                >
                  <MessageSquare className="w-5 h-5 fill-white" />
                  <span>WhatsApp: {settings.whatsappDisplayNumber}</span>
                </a>
              </div>
            </div>

            {/* Quick Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
                <Mail className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Email Support</p>
                  <p className="text-xs font-semibold text-white mt-0.5">{settings.supportEmail}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Main Hubs</p>
                  <p className="text-xs font-semibold text-white mt-0.5">Karachi, Lahore & Islamabad</p>
                </div>
              </div>
            </div>

            {/* FAQs Accordion/List */}
            <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-zinc-400" />
                <span>Frequently Asked Questions</span>
              </h4>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-zinc-800/80 pb-3 last:border-0 last:pb-0">
                    <p className="text-xs font-bold text-white">{faq.q}</p>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Quick WhatsApp Order Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-6">
              <div>
                <h3 className="text-xl font-black uppercase text-white font-display">
                  Quick Inquiry / Order Desk
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill this quick form to instantly launch your personalized order inquiry on WhatsApp.
                </p>
              </div>

              {sentToast && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-600/80 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Launching your WhatsApp chat...</span>
                </div>
              )}

              <form onSubmit={handleSendInquiry} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Usman Tariq"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    City (Pakistan) *
                  </label>
                  <select
                    value={inquiryCity}
                    onChange={(e) => setInquiryCity(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c} className="bg-zinc-900 text-white">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Shoe Name or Model Interested In
                  </label>
                  <input
                    type="text"
                    value={inquiryShoe}
                    onChange={(e) => setInquiryShoe(e.target.value)}
                    placeholder="e.g. Phantom Stealth Low-Top, Cyber Runner..."
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={3}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Ask about size fitting, delivery timeline to your city, or bulk discounts..."
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-white text-black hover:bg-zinc-200 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry to WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
