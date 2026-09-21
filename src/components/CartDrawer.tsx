import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageSquare, ArrowRight, CheckCircle2, Truck, ShieldCheck } from 'lucide-react';
import { CartItem, StoreSettings, CustomerOrder } from '../types';
import { formatPrice, generateCartWhatsAppLink } from '../utils/helpers';
import { PAKISTAN_CITIES } from '../data/initialData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  settings: StoreSettings;
  onUpdateQuantity: (productId: string, size: number, newQty: number) => void;
  onRemoveItem: (productId: string, size: number) => void;
  onClearCart: () => void;
  onSaveOrder: (order: CustomerOrder) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  settings,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSaveOrder,
}) => {
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<CustomerOrder | null>(null);

  // Checkout form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(PAKISTAN_CITIES[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.salePrice * item.quantity, 0);
  const isFreeShipping = subtotal >= settings.freeShippingMin;
  const shippingFee = items.length === 0 ? 0 : (isFreeShipping ? 0 : settings.standardShippingFee);
  const total = subtotal + shippingFee;
  const diffForFree = Math.max(0, settings.freeShippingMin - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / settings.freeShippingMin) * 100));

  const handleDirectWhatsAppCart = () => {
    if (items.length === 0) return;
    const link = generateCartWhatsAppLink(items, subtotal, shippingFee, total, settings);
    window.open(link, '_blank');
  };

  const handlePlaceCodOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid Pakistani phone number (e.g. 0300 1234567)');
      return;
    }
    if (!address.trim()) {
      setErrorMsg('Please enter your complete delivery street address');
      return;
    }

    setErrorMsg('');

    const newOrder: CustomerOrder = {
      id: `GZ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      customerName: name,
      phone,
      address,
      city,
      notes,
      items: [...items],
      subtotal,
      shippingFee,
      total,
      status: 'Confirmed',
    };

    onSaveOrder(newOrder);
    setOrderPlaced(newOrder);

    // Open WhatsApp with complete formatted invoice
    const link = generateCartWhatsAppLink(items, subtotal, shippingFee, total, settings, {
      name,
      phone,
      address,
      city,
      notes,
    });
    window.open(link, '_blank');

    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-800 text-white flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-black/50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-white" />
              <h2 className="text-lg font-bold uppercase tracking-wider font-display">
                Your Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              id="close-cart-drawer"
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          {items.length > 0 && !orderPlaced && (
            <div className="px-5 py-3 bg-zinc-900/70 border-b border-zinc-800/80">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-zinc-300">
                  {isFreeShipping ? (
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <Truck className="w-3.5 h-3.5" /> FREE Nationwide Delivery Unlocked!
                    </span>
                  ) : (
                    <span>Add <strong className="text-white">{formatPrice(diffForFree, settings.currencySymbol)}</strong> more for FREE Shipping</span>
                  )}
                </span>
                <span className="text-zinc-500 font-mono text-[11px]">{freeShippingProgress}%</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${isFreeShipping ? 'bg-emerald-500' : 'bg-white'}`}
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {orderPlaced ? (
              /* Success Screen */
              <div className="text-center py-12 px-4 space-y-4">
                <div className="w-16 h-16 bg-emerald-950/70 border border-emerald-500/50 rounded-full flex items-center justify-center mx-auto text-emerald-400 shadow-xl">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black uppercase font-display text-white">Order Received!</h3>
                <p className="text-xs text-zinc-400">Order ID: <strong className="text-white">{orderPlaced.id}</strong></p>
                <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800 text-left text-xs space-y-2 text-zinc-300">
                  <p><strong className="text-white">Customer:</strong> {orderPlaced.customerName}</p>
                  <p><strong className="text-white">Phone:</strong> {orderPlaced.phone}</p>
                  <p><strong className="text-white">Address:</strong> {orderPlaced.address}, {orderPlaced.city}</p>
                  <p><strong className="text-white">Amount (COD):</strong> {formatPrice(orderPlaced.total, settings.currencySymbol)}</p>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  We have dispatched your order details to our WhatsApp dispatch desk. You will receive tracking details via SMS/WhatsApp once shipped.
                </p>
                <div className="pt-4 flex flex-col gap-2">
                  <a
                    href={generateCartWhatsAppLink(orderPlaced.items, orderPlaced.subtotal, orderPlaced.shippingFee, orderPlaced.total, settings, {
                      name: orderPlaced.customerName,
                      phone: orderPlaced.phone,
                      address: orderPlaced.address,
                      city: orderPlaced.city,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>View in WhatsApp Chat</span>
                  </a>
                  <button
                    onClick={() => {
                      setOrderPlaced(null);
                      setShowCheckoutForm(false);
                      onClose();
                    }}
                    className="w-full py-2.5 bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-xl text-xs font-semibold"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              /* Empty State */
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-600">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-lg font-bold text-white uppercase font-display">Your bag is empty</p>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  Explore our footwear catalog and add the freshest sneakers to your cart.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-6 py-3 bg-white text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : showCheckoutForm ? (
              /* COD Delivery Address Form */
              <form onSubmit={handlePlaceCodOrder} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Cash On Delivery Details
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCheckoutForm(false)}
                    className="text-xs text-zinc-400 hover:text-white underline"
                  >
                    Back to Bag
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 rounded-xl text-xs">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ali Ahmed"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300 1234567"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-zinc-500">We send tracking updates via WhatsApp</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    City (Pakistan) *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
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
                    Complete Street Address & House # *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/Apartment #, Street, Area/Sector..."
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Special Delivery Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Call before delivery, delivery after 2 PM"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Confirm Order (Pay Cash on Delivery)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              /* Items List */
              items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}`}
                  className="flex gap-3 bg-zinc-900/60 border border-zinc-800/80 p-3 rounded-2xl"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl object-cover bg-zinc-950 flex-shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                          className="text-zinc-500 hover:text-red-400 p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-semibold text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded">
                          EU {item.selectedSize}
                        </span>
                        <span className="text-xs font-bold text-white">
                          {formatPrice(item.product.salePrice, settings.currencySymbol)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-zinc-800 rounded-lg bg-zinc-950">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                          className="p-1 hover:text-white text-zinc-400"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                          className="p-1 hover:text-white text-zinc-400"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-extrabold text-white">
                        {formatPrice(item.product.salePrice * item.quantity, settings.currencySymbol)}
                      </span>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Totals & Checkout Actions */}
          {items.length > 0 && !orderPlaced && !showCheckoutForm && (
            <div className="p-5 border-t border-zinc-800 bg-black/60 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">{formatPrice(subtotal, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping (Pakistan)</span>
                  <span className="font-semibold text-white">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-400 font-bold uppercase">FREE</span>
                    ) : (
                      formatPrice(shippingFee, settings.currencySymbol)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-zinc-800">
                  <span>Total (Cash on Delivery)</span>
                  <span className="text-base text-emerald-400">{formatPrice(total, settings.currencySymbol)}</span>
                </div>
              </div>

              {/* Two Easy Action Pathways */}
              <div className="space-y-2 pt-1">
                {/* 1. Complete COD Checkout Form */}
                <button
                  type="button"
                  id="cart-checkout-cod-btn"
                  onClick={() => setShowCheckoutForm(true)}
                  className="w-full py-3.5 bg-white text-black hover:bg-zinc-200 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Checkout with Cash on Delivery</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* 2. Direct 1-Click WhatsApp Send */}
                <button
                  type="button"
                  id="cart-whatsapp-order-btn"
                  onClick={handleDirectWhatsAppCart}
                  className="w-full py-3 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-400 border border-emerald-800/80 font-bold text-xs rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                  title="Direct WhatsApp order with all items"
                >
                  <MessageSquare className="w-4 h-4 fill-emerald-400 text-transparent" />
                  <span>Send Bag to WhatsApp</span>
                </button>
              </div>

              <div className="text-center">
                <span className="text-[10px] text-zinc-500 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
                  Safe parcel delivery across Pakistan • Pay at doorstep
                </span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
