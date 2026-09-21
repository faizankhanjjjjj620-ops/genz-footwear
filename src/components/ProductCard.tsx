import React, { useState } from 'react';
import { ShoppingBag, Eye, MessageSquare, Check, Sparkles } from 'lucide-react';
import { Product, StoreSettings } from '../types';
import { formatPrice, generateProductWhatsAppLink } from '../utils/helpers';

interface ProductCardProps {
  product: Product;
  settings: StoreSettings;
  onAddToCart: (product: Product, size: number) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  settings,
  onAddToCart,
  onQuickView,
}) => {
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[0] || 41);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1600);
  };

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = generateProductWhatsAppLink(product, selectedSize, settings);
    window.open(link, '_blank');
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-zinc-950 border border-zinc-800/80 hover:border-zinc-500 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
    >
      {/* Product Image Stage */}
      <div 
        className="relative aspect-square w-full overflow-hidden bg-zinc-900 cursor-pointer"
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Gradient Overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.discountPercentage > 0 && (
            <span className="px-2.5 py-1 bg-red-600 text-white font-extrabold text-[11px] rounded-md tracking-wider uppercase shadow-md">
              -{product.discountPercentage}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 bg-white text-black font-extrabold text-[10px] rounded-md tracking-wider uppercase shadow-md flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 fill-black" />
              NEW
            </span>
          )}
          {product.isSale && !product.discountPercentage && (
            <span className="px-2 py-0.5 bg-amber-500 text-black font-black text-[10px] rounded-md tracking-wider uppercase">
              SALE
            </span>
          )}
        </div>

        {/* Quick View Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black text-white rounded-full backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all hover:scale-110 shadow-lg"
          title="Quick View Details"
          aria-label="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Category label at bottom of image */}
        <div className="absolute bottom-2.5 left-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Details Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        
        {/* Title */}
        <h3 
          onClick={() => onQuickView(product)}
          className="text-base sm:text-lg font-bold text-white tracking-tight line-clamp-1 hover:text-zinc-300 cursor-pointer transition-colors"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Colorway / Description snippet */}
        <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
          {product.colorway || product.description}
        </p>

        {/* Price Display */}
        <div className="flex items-baseline gap-2.5 mt-3">
          <span className="text-lg sm:text-xl font-extrabold text-white">
            {formatPrice(product.salePrice, settings.currencySymbol)}
          </span>
          {product.originalPrice > product.salePrice && (
            <span className="text-xs text-zinc-500 line-through font-medium">
              {formatPrice(product.originalPrice, settings.currencySymbol)}
            </span>
          )}
        </div>

        {/* Size Selection Chips */}
        <div className="mt-4 pt-3 border-t border-zinc-800/80">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Select Size (EU):
            </span>
            <span className="text-[11px] font-semibold text-white">
              EU {selectedSize}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                  selectedSize === size
                    ? 'bg-white text-black font-extrabold shadow-sm scale-105'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons: Add to Cart + WhatsApp Order */}
        <div className="mt-5 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          
          {/* Add to Cart */}
          <button
            id={`add-to-cart-${product.id}`}
            type="button"
            onClick={handleAddToCart}
            className={`w-full py-3 px-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
              isAddedRecently
                ? 'bg-emerald-600 text-white'
                : 'bg-white text-black hover:bg-zinc-200'
            }`}
          >
            {isAddedRecently ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart</span>
              </>
            )}
          </button>

          {/* WhatsApp Direct Order Button */}
          <button
            id={`whatsapp-order-${product.id}`}
            type="button"
            onClick={handleWhatsAppOrder}
            className="w-full py-3 px-3 rounded-xl font-bold text-xs tracking-wide bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-400 border border-emerald-800/80 flex items-center justify-center gap-1.5 transition-all active:scale-95"
            title="Instant Order on WhatsApp with pre-selected size"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-400 text-transparent" />
            <span>Order WhatsApp</span>
          </button>

        </div>
      </div>
    </div>
  );
};
