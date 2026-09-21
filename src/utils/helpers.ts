import { CartItem, Product, StoreSettings } from '../types';

export function formatPrice(amount: number, symbol: string = 'Rs.'): string {
  return `${symbol} ${amount.toLocaleString('en-PK')}`;
}

export function cleanWhatsAppNumber(phone: string): string {
  // Remove non-digit chars
  const digits = phone.replace(/\D/g, '');
  // If starts with 0 (e.g. 03001234567), change 0 to 92
  if (digits.startsWith('0') && digits.length === 11) {
    return '92' + digits.slice(1);
  }
  // If starts with 92
  if (digits.startsWith('92')) {
    return digits;
  }
  return digits;
}

export function generateProductWhatsAppLink(
  product: Product,
  selectedSize: number | null,
  settings: StoreSettings
): string {
  const phone = cleanWhatsAppNumber(settings.whatsappNumber);
  const sizeText = selectedSize ? `Size EU ${selectedSize}` : 'Standard Size (Need guidance)';
  const message = `Hello *${settings.storeName}*! 👋\n\nI want to order the following shoes:\n👟 *Product:* ${product.name}\n📏 *Selected Size:* ${sizeText}\n🏷️ *Price:* ${formatPrice(product.salePrice, settings.currencySymbol)}\n\nPlease confirm availability and Cash on Delivery delivery details. Thank you!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function generateCartWhatsAppLink(
  items: CartItem[],
  subtotal: number,
  shippingFee: number,
  total: number,
  settings: StoreSettings,
  customerInfo?: { name: string; phone: string; address: string; city: string; notes?: string }
): string {
  const phone = cleanWhatsAppNumber(settings.whatsappNumber);

  let message = `🛒 *NEW ORDER - ${settings.storeName.toUpperCase()}*\n`;
  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `*ORDER ITEMS:*\n`;

  items.forEach((item, index) => {
    message += `${index + 1}. *${item.product.name}*\n   Size: EU ${item.selectedSize} | Qty: ${item.quantity} | ${formatPrice(item.product.salePrice * item.quantity, settings.currencySymbol)}\n`;
  });

  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `*Subtotal:* ${formatPrice(subtotal, settings.currencySymbol)}\n`;
  message += `*Delivery (TCS/Trax COD):* ${shippingFee === 0 ? 'FREE (Special Offer)' : formatPrice(shippingFee, settings.currencySymbol)}\n`;
  message += `*TOTAL CASH ON DELIVERY:* ${formatPrice(total, settings.currencySymbol)}\n`;

  if (customerInfo && customerInfo.name) {
    message += `━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `*CUSTOMER DETAILS:*\n`;
    message += `👤 *Name:* ${customerInfo.name}\n`;
    message += `📱 *Phone:* ${customerInfo.phone}\n`;
    message += `📍 *Address:* ${customerInfo.address}\n`;
    message += `🏙️ *City:* ${customerInfo.city}\n`;
    if (customerInfo.notes) {
      message += `📝 *Notes:* ${customerInfo.notes}\n`;
    }
  }

  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `Please confirm my order and share the tracking details once dispatched!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
