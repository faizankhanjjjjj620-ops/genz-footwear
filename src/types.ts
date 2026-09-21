export type ProductCategory = 'Sneakers' | 'Streetwear' | 'Loafers' | 'Boots' | 'Running' | 'Slides';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  discountPercentage: number;
  sizes: number[];
  isNewArrival: boolean;
  isSale: boolean;
  isFeatured: boolean;
  inStock: boolean;
  colorway?: string;
  material?: string;
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  quantity: number;
}

export interface CustomerOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered';
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  whatsappNumber: string; // e.g. "923001234567"
  whatsappDisplayNumber: string; // e.g. "+92 300 1234567"
  supportEmail: string;
  deliveryInfo: string;
  currencySymbol: string;
  freeShippingMin: number;
  standardShippingFee: number;
  announcementText: string;
  aboutTitle: string;
  aboutText: string;
  storeAddress: string;
}
