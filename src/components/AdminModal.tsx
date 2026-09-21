import React, { useState } from 'react';
import { 
  X, Plus, Trash2, Edit3, Save, RefreshCw, Upload, Image as ImageIcon, 
  Check, Store, Package, ShoppingCart, MessageSquare, AlertCircle, ArrowLeft
} from 'lucide-react';
import { Product, StoreSettings, CustomerOrder, ProductCategory } from '../types';
import { PRESET_SHOE_IMAGES } from '../data/initialData';
import { formatPrice } from '../utils/helpers';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  settings: StoreSettings;
  orders: CustomerOrder[];
  onSaveProducts: (products: Product[]) => void;
  onSaveSettings: (settings: StoreSettings) => void;
  onResetDefaults: () => void;
  onDeleteOrder: (orderId: string) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  products,
  settings,
  orders,
  onSaveProducts,
  onSaveSettings,
  onResetDefaults,
  onDeleteOrder,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'products' | 'store' | 'orders'>('products');
  const [successToast, setSuccessToast] = useState('');

  // Editing or adding product state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Product form fields
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<ProductCategory>('Sneakers');
  const [prodDescription, setProdDescription] = useState('');
  const [prodImage, setProdImage] = useState('');
  const [prodOriginalPrice, setProdOriginalPrice] = useState<number>(5000);
  const [prodSalePrice, setProdSalePrice] = useState<number>(3999);
  const [prodDiscount, setProdDiscount] = useState<number>(20);
  const [prodSizes, setProdSizes] = useState<number[]>([40, 41, 42, 43, 44]);
  const [prodIsNewArrival, setProdIsNewArrival] = useState(true);
  const [prodIsSale, setProdIsSale] = useState(true);
  const [prodIsFeatured, setProdIsFeatured] = useState(true);
  const [prodColorway, setProdColorway] = useState('Triple Black');
  const [prodMaterial, setProdMaterial] = useState('Breathable Mesh & Rubber Sole');

  // Store settings form fields
  const [storeForm, setStoreForm] = useState<StoreSettings>({ ...settings });

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  // Auto calculate discount percentage when prices change
  const handleOriginalPriceChange = (val: number) => {
    setProdOriginalPrice(val);
    if (val > 0 && prodSalePrice > 0) {
      const disc = Math.max(0, Math.round(((val - prodSalePrice) / val) * 100));
      setProdDiscount(disc);
    }
  };

  const handleSalePriceChange = (val: number) => {
    setProdSalePrice(val);
    if (prodOriginalPrice > 0 && val > 0) {
      const disc = Math.max(0, Math.round(((prodOriginalPrice - val) / prodOriginalPrice) * 100));
      setProdDiscount(disc);
    }
  };

  const handleSizeToggle = (size: number) => {
    if (prodSizes.includes(size)) {
      if (prodSizes.length === 1) return; // Keep at least one size
      setProdSizes(prodSizes.filter(s => s !== size));
    } else {
      setProdSizes([...prodSizes, size].sort((a, b) => a - b));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setProdImage(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const startEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setIsAddingNew(false);
    setProdName(prod.name);
    setProdCategory(prod.category);
    setProdDescription(prod.description);
    setProdImage(prod.image);
    setProdOriginalPrice(prod.originalPrice);
    setProdSalePrice(prod.salePrice);
    setProdDiscount(prod.discountPercentage);
    setProdSizes(prod.sizes);
    setProdIsNewArrival(prod.isNewArrival);
    setProdIsSale(prod.isSale);
    setProdIsFeatured(prod.isFeatured);
    setProdColorway(prod.colorway || '');
    setProdMaterial(prod.material || '');
  };

  const startAddNewProduct = () => {
    setEditingProductId(null);
    setIsAddingNew(true);
    setProdName('');
    setProdCategory('Sneakers');
    setProdDescription('High-performance streetwear shoe with durable sole.');
    setProdImage(PRESET_SHOE_IMAGES[0].url);
    setProdOriginalPrice(6000);
    setProdSalePrice(4500);
    setProdDiscount(25);
    setProdSizes([40, 41, 42, 43, 44]);
    setProdIsNewArrival(true);
    setProdIsSale(true);
    setProdIsFeatured(true);
    setProdColorway('Monochrome Black & White');
    setProdMaterial('Vegan Leather & Rubber');
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;

    if (isAddingNew) {
      const newProduct: Product = {
        id: `genz-custom-${Date.now()}`,
        name: prodName,
        category: prodCategory,
        description: prodDescription,
        image: prodImage || PRESET_SHOE_IMAGES[0].url,
        originalPrice: Number(prodOriginalPrice),
        salePrice: Number(prodSalePrice),
        discountPercentage: Number(prodDiscount),
        sizes: prodSizes,
        isNewArrival: prodIsNewArrival,
        isSale: prodIsSale,
        isFeatured: prodIsFeatured,
        inStock: true,
        colorway: prodColorway,
        material: prodMaterial,
      };
      onSaveProducts([newProduct, ...products]);
      showToast(`Product "${prodName}" added successfully!`);
      setIsAddingNew(false);
    } else if (editingProductId) {
      const updated = products.map((p) => {
        if (p.id === editingProductId) {
          return {
            ...p,
            name: prodName,
            category: prodCategory,
            description: prodDescription,
            image: prodImage,
            originalPrice: Number(prodOriginalPrice),
            salePrice: Number(prodSalePrice),
            discountPercentage: Number(prodDiscount),
            sizes: prodSizes,
            isNewArrival: prodIsNewArrival,
            isSale: prodIsSale,
            isFeatured: prodIsFeatured,
            colorway: prodColorway,
            material: prodMaterial,
          };
        }
        return p;
      });
      onSaveProducts(updated);
      showToast(`Product "${prodName}" updated successfully!`);
      setEditingProductId(null);
    }
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      const updated = products.filter(p => p.id !== id);
      onSaveProducts(updated);
      showToast(`Product "${name}" deleted.`);
      if (editingProductId === id) setEditingProductId(null);
    }
  };

  const handleSaveStoreSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(storeForm);
    showToast('Store settings & branding saved successfully!');
  };

  const availableSizeList = [38, 39, 40, 41, 42, 43, 44, 45, 46];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl my-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toast message banner */}
        {successToast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-full shadow-2xl flex items-center gap-2 animate-bounce">
            <Check className="w-4 h-4" />
            <span>{successToast}</span>
          </div>
        )}

        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-800 flex items-center justify-between bg-black/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white font-display">
                Genz Footwear • Store Customizer
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Live admin panel • All changes persist directly in browser storage
            </p>
          </div>

          <button
            id="close-admin-modal"
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900 border border-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 border-b border-zinc-800 flex gap-2 sm:gap-4 bg-zinc-950">
          <button
            onClick={() => {
              setActiveTab('products');
              setEditingProductId(null);
              setIsAddingNew(false);
            }}
            className={`py-3 px-3 text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'products'
                ? 'border-white text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Products ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('store')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'store'
                ? 'border-white text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Store Branding & WhatsApp</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3 px-3 text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'orders'
                ? 'border-white text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Orders ({orders.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          
          {/* TAB 1: PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              {/* If editing or adding new product form */}
              {(isAddingNew || editingProductId) ? (
                <form onSubmit={handleSaveProduct} className="space-y-6 bg-zinc-900/60 p-5 sm:p-6 rounded-2xl border border-zinc-800">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingNew(false);
                        setEditingProductId(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-white"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Product List</span>
                    </button>
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      {isAddingNew ? 'Add New Footwear Item' : `Editing: ${prodName}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        placeholder="e.g. Cyber Runner V3"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Category *
                      </label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value as ProductCategory)}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                      >
                        <option value="Sneakers">Sneakers</option>
                        <option value="Streetwear">Streetwear</option>
                        <option value="Boots">Boots</option>
                        <option value="Loafers">Loafers</option>
                        <option value="Running">Running</option>
                        <option value="Slides">Slides</option>
                      </select>
                    </div>

                    {/* Price and Auto-Discount */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Original Price (Rs.) *
                      </label>
                      <input
                        type="number"
                        min="100"
                        required
                        value={prodOriginalPrice}
                        onChange={(e) => handleOriginalPriceChange(Number(e.target.value))}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Sale Price (Rs.) *
                      </label>
                      <input
                        type="number"
                        min="100"
                        required
                        value={prodSalePrice}
                        onChange={(e) => handleSalePriceChange(Number(e.target.value))}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    {/* Auto Discount Badge */}
                    <div className="md:col-span-2 p-3 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center justify-between text-xs">
                      <span className="text-zinc-400">
                        Automatically Calculated Discount:
                      </span>
                      <span className="px-3 py-1 bg-red-600 text-white font-extrabold rounded-md uppercase">
                        {prodDiscount}% OFF (Save {formatPrice(Math.max(0, prodOriginalPrice - prodSalePrice), settings.currencySymbol)})
                      </span>
                    </div>

                    {/* Image Options: URL or Presets or Upload */}
                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-xs font-semibold text-zinc-300">
                        Product Photo (Upload or Paste URL or Pick Preset) *
                      </label>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          value={prodImage}
                          onChange={(e) => setProdImage(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                        />

                        {/* File Upload trigger */}
                        <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload File</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Image Preview & Quick Presets */}
                      <div className="flex items-center gap-3 pt-2">
                        {prodImage && (
                          <div className="w-16 h-16 rounded-xl overflow-hidden border border-zinc-700 flex-shrink-0 bg-black">
                            <img src={prodImage} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-[11px] text-zinc-400 mb-1">Or select a quick sneaker preset photo:</p>
                          <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                            {PRESET_SHOE_IMAGES.map((preset, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setProdImage(preset.url)}
                                className={`text-[10px] px-2 py-1 rounded border transition-colors ${
                                  prodImage === preset.url
                                    ? 'bg-white text-black font-bold border-white'
                                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white'
                                }`}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Shoe Sizes Selector */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                        Available Sizes (EU) - Click to toggle:
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {availableSizeList.map((size) => {
                          const isSelected = prodSizes.includes(size);
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeToggle(size)}
                              className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                                isSelected
                                  ? 'bg-white text-black font-extrabold shadow scale-105'
                                  : 'bg-zinc-950 text-zinc-500 border border-zinc-800 hover:text-zinc-300'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Product Description
                      </label>
                      <textarea
                        rows={2}
                        value={prodDescription}
                        onChange={(e) => setProdDescription(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none resize-none"
                      />
                    </div>

                    {/* Colorway & Material */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Colorway
                      </label>
                      <input
                        type="text"
                        value={prodColorway}
                        onChange={(e) => setProdColorway(e.target.value)}
                        placeholder="e.g. Panda Monochrome / Jet Black"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Material & Sole Specs
                      </label>
                      <input
                        type="text"
                        value={prodMaterial}
                        onChange={(e) => setProdMaterial(e.target.value)}
                        placeholder="e.g. Full-grain vegan leather & EVA sole"
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none"
                      />
                    </div>

                    {/* Badges / Checkboxes */}
                    <div className="md:col-span-2 flex flex-wrap gap-4 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-200">
                        <input
                          type="checkbox"
                          checked={prodIsNewArrival}
                          onChange={(e) => setProdIsNewArrival(e.target.checked)}
                          className="w-4 h-4 rounded accent-white"
                        />
                        <span>Mark as <strong>New Arrival</strong></span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-200">
                        <input
                          type="checkbox"
                          checked={prodIsSale}
                          onChange={(e) => setProdIsSale(e.target.checked)}
                          className="w-4 h-4 rounded accent-white"
                        />
                        <span>Mark as <strong>Sale Item</strong></span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-200">
                        <input
                          type="checkbox"
                          checked={prodIsFeatured}
                          onChange={(e) => setProdIsFeatured(e.target.checked)}
                          className="w-4 h-4 rounded accent-white"
                        />
                        <span>Mark as <strong>Featured Drop</strong></span>
                      </label>
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-zinc-800 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingNew(false);
                        setEditingProductId(null);
                      }}
                      className="px-5 py-2.5 rounded-xl border border-zinc-700 text-xs font-semibold text-zinc-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isAddingNew ? 'Add Product to Store' : 'Save Changes'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Products List View */
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-white uppercase tracking-wider">
                        Store Shoe Inventory ({products.length} items)
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Edit prices, upload shoe pictures, add sizes, or remove products.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onResetDefaults}
                        className="px-3.5 py-2 rounded-xl border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                        title="Reset products to default sample catalog"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reset Catalog</span>
                      </button>

                      <button
                        type="button"
                        onClick={startAddNewProduct}
                        className="px-4 py-2 bg-white text-black hover:bg-zinc-200 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Shoe</span>
                      </button>
                    </div>
                  </div>

                  {/* Products Grid / Table */}
                  <div className="grid grid-cols-1 divide-y divide-zinc-800/80 bg-zinc-900/40 rounded-2xl border border-zinc-800 overflow-hidden">
                    {products.map((prod) => (
                      <div
                        key={prod.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-900/80 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-14 h-14 rounded-xl object-cover bg-black flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-sm font-bold text-white truncate">
                                {prod.name}
                              </h4>
                              {prod.isNewArrival && (
                                <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-900/50">
                                  NEW
                                </span>
                              )}
                              {prod.isSale && (
                                <span className="text-[10px] font-extrabold text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded border border-red-900/50">
                                  SALE -{prod.discountPercentage}%
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5 flex-wrap">
                              <span className="font-semibold text-white">
                                {formatPrice(prod.salePrice, settings.currencySymbol)}
                              </span>
                              <span className="line-through text-zinc-500">
                                {formatPrice(prod.originalPrice, settings.currencySymbol)}
                              </span>
                              <span>•</span>
                              <span>Sizes: {prod.sizes.join(', ')}</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => startEditProduct(prod)}
                            className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(prod.id, prod.name)}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-zinc-800 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: STORE SETTINGS & BRANDING */}
          {activeTab === 'store' && (
            <form onSubmit={handleSaveStoreSettings} className="space-y-6 max-w-3xl">
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">
                  Store Identity & Contact Details
                </h3>
                <p className="text-xs text-zinc-400">
                  Configure your store name, homepage banner headlines, and WhatsApp order phone number.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Store Logo / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={storeForm.storeName}
                    onChange={(e) => setStoreForm({ ...storeForm, storeName: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Brand Tagline
                  </label>
                  <input
                    type="text"
                    value={storeForm.tagline}
                    onChange={(e) => setStoreForm({ ...storeForm, tagline: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                {/* WhatsApp configuration */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    WhatsApp Order Number (Digits only, starting with 92) *
                  </label>
                  <input
                    type="text"
                    required
                    value={storeForm.whatsappNumber}
                    onChange={(e) => setStoreForm({ ...storeForm, whatsappNumber: e.target.value.replace(/\D/g, '') })}
                    placeholder="e.g. 923001234567"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                  <span className="text-[10px] text-zinc-400">Used for direct wa.me order clicks</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    WhatsApp Display Number (Friendly Format)
                  </label>
                  <input
                    type="text"
                    value={storeForm.whatsappDisplayNumber}
                    onChange={(e) => setStoreForm({ ...storeForm, whatsappDisplayNumber: e.target.value })}
                    placeholder="e.g. +92 300 1234567"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                {/* Hero section customization */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Homepage Hero Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={storeForm.heroTitle}
                    onChange={(e) => setStoreForm({ ...storeForm, heroTitle: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Homepage Hero Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={storeForm.heroSubtitle}
                    onChange={(e) => setStoreForm({ ...storeForm, heroSubtitle: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                  />
                </div>

                {/* Announcement Bar */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Top Announcement Bar Ticker
                  </label>
                  <input
                    type="text"
                    value={storeForm.announcementText}
                    onChange={(e) => setStoreForm({ ...storeForm, announcementText: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                {/* Shipping info */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Free Shipping Minimum (Rs.)
                  </label>
                  <input
                    type="number"
                    value={storeForm.freeShippingMin}
                    onChange={(e) => setStoreForm({ ...storeForm, freeShippingMin: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Standard Delivery Fee (Rs.)
                  </label>
                  <input
                    type="number"
                    value={storeForm.standardShippingFee}
                    onChange={(e) => setStoreForm({ ...storeForm, standardShippingFee: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                {/* About section text */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    About Section Headline
                  </label>
                  <input
                    type="text"
                    value={storeForm.aboutTitle}
                    onChange={(e) => setStoreForm({ ...storeForm, aboutTitle: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    About Genz Footwear Story
                  </label>
                  <textarea
                    rows={3}
                    value={storeForm.aboutText}
                    onChange={(e) => setStoreForm({ ...storeForm, aboutText: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2 text-xs text-white focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={storeForm.supportEmail}
                    onChange={(e) => setStoreForm({ ...storeForm, supportEmail: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Store Office / Warehouses in Pakistan
                  </label>
                  <input
                    type="text"
                    value={storeForm.storeAddress}
                    onChange={(e) => setStoreForm({ ...storeForm, storeAddress: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-white rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

              </div>

              <div className="pt-4 border-t border-zinc-800 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-black hover:bg-zinc-200 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Store Settings</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: RECEIVED ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">
                    Customer COD Orders Log ({orders.length})
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Orders placed via website checkout for dispatch across Pakistan.
                  </p>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12 bg-zinc-900/30 rounded-2xl border border-zinc-800 space-y-2">
                  <ShoppingCart className="w-8 h-8 text-zinc-600 mx-auto" />
                  <p className="text-sm font-bold text-white">No orders received yet</p>
                  <p className="text-xs text-zinc-500">Test placing an order using the Cash on Delivery bag drawer.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div 
                      key={order.id}
                      className="p-4 bg-zinc-900/60 rounded-2xl border border-zinc-800 text-xs space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                        <div>
                          <span className="font-extrabold text-white text-sm">{order.id}</span>
                          <span className="text-zinc-500 ml-2">
                            {new Date(order.createdAt).toLocaleDateString('en-PK', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold border border-emerald-800/60">
                            {order.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => onDeleteOrder(order.id)}
                            className="text-zinc-500 hover:text-red-400"
                            title="Delete order"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-zinc-300">
                        <div>
                          <p className="text-zinc-500 text-[11px]">Customer</p>
                          <p className="font-bold text-white">{order.customerName}</p>
                          <a 
                            href={`https://wa.me/${order.phone.replace(/\D/g, '')}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-emerald-400 hover:underline flex items-center gap-1 mt-0.5 font-mono"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>{order.phone}</span>
                          </a>
                        </div>

                        <div>
                          <p className="text-zinc-500 text-[11px]">Destination</p>
                          <p className="font-medium">{order.city}</p>
                          <p className="text-zinc-400 truncate">{order.address}</p>
                        </div>

                        <div>
                          <p className="text-zinc-500 text-[11px]">Order Total</p>
                          <p className="text-sm font-extrabold text-emerald-400">
                            {formatPrice(order.total, settings.currencySymbol)}
                          </p>
                          <p className="text-[11px] text-zinc-400">
                            {order.items.length} item(s) • COD
                          </p>
                        </div>
                      </div>

                      {/* Items details */}
                      <div className="pt-2 border-t border-zinc-800/60 text-zinc-400 text-[11px] flex flex-wrap gap-2">
                        {order.items.map((i, idx) => (
                          <span key={idx} className="bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                            {i.product.name} (EU {i.selectedSize}) x {i.quantity}
                          </span>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
