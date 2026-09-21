import React, { useState } from 'react';
import { X, ShoppingBag, MessageSquare, Truck, ShieldCheck, Check, Info } from 'lucide-react';
import { Product, StoreSettings } from '../types';
import { formatPrice, generateProductWhatsAppLink } from '../utils/helpers';

interface ProductModalProps {
  product: Product | null;
  settings: StoreSettings;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  settings,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!isOpen || !product) return null;

  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[0] || 41);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1600);
  };

  const handleWhatsApp = () => {
    const link = generateProductWhatsAppLink(product, selectedSize, settings);
    window.open(link, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-product-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-black/70 hover:bg-black text-white rounded-full transition-colors border border-zinc-700"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left: Product Image */}
          <div className="relative aspect-square md:aspect-auto md:h-full bg-zinc-900 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.discountPercentage > 0 && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white font-black text-xs rounded-md uppercase tracking-wider">
                -{product.discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* Right: Details & Buying Flow */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-widest text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded">
                  {product.category}
                </span>
                {product.isNewArrival && (
                  <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-900/50">
                    New Arrival
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display uppercase tracking-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-white">
                  {formatPrice(product.salePrice, settings.currencySymbol)}
                </span>
                {product.originalPrice > product.salePrice && (
                  <span className="text-base text-zinc-500 line-through">
                    {formatPrice(product.originalPrice, settings.currencySymbol)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="text-xs font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-900/40">
                    Save {formatPrice(product.originalPrice - product.salePrice, settings.currencySymbol)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed">
                {product.description}
              </p>

              {/* Extra specifications */}
              {(product.material || product.colorway) && (
                <div className="text-xs text-zinc-400 space-y-1 bg-zinc-900/50 p-3 rounded-xl border border-zinc-800">
                  {product.colorway && <p><strong className="text-zinc-200">Colorway:</strong> {product.colorway}</p>}
                  {product.material && <p><strong className="text-zinc-200">Material & Sole:</strong> {product.material}</p>}
                </div>
              )}

              {/* Size Selection */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                    Select Your Size:
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 underline underline-offset-4"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Pakistan Size Guide</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
                        selectedSize === size
                          ? 'bg-white text-black font-extrabold shadow-md scale-105'
                          : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                      }`}
                    >
                      EU {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Guide Info Table popup */}
              {showSizeGuide && (
                <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-700 text-xs space-y-2">
                  <p className="font-bold text-white uppercase tracking-wider">Pakistan Shoe Size Chart</p>
                  <div className="grid grid-cols-3 gap-1 text-[11px] text-zinc-300 text-center border-t border-zinc-800 pt-2">
                    <span className="font-bold text-zinc-400">EU Size</span>
                    <span className="font-bold text-zinc-400">UK / Pak Size</span>
                    <span className="font-bold text-zinc-400">Foot (cm)</span>
                    <span>EU 39</span><span>UK 6</span><span>24.5 cm</span>
                    <span>EU 40</span><span>UK 6.5</span><span>25.0 cm</span>
                    <span>EU 41</span><span>UK 7.5</span><span>26.0 cm</span>
                    <span>EU 42</span><span>UK 8</span><span>26.5 cm</span>
                    <span>EU 43</span><span>UK 9</span><span>27.5 cm</span>
                    <span>EU 44</span><span>UK 10</span><span>28.0 cm</span>
                    <span>EU 45</span><span>UK 11</span><span>29.0 cm</span>
                  </div>
                </div>
              )}

              {/* Delivery info */}
              <div className="pt-2 flex items-center gap-2 text-xs text-zinc-400">
                <Truck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Cash on Delivery: 2-4 working days across Pakistan</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 ${
                  isAddedRecently
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-black hover:bg-zinc-200'
                }`}
              >
                {isAddedRecently ? (
                  <>
                    <Check className="w-5 h-5 stroke-[3]" />
                    <span>Added To Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add To Cart (Size EU {selectedSize})</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="w-full py-3.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
                <span>Instant Order on WhatsApp</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
