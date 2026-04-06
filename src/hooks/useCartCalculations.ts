import { useStore } from '@/store';
import type { CartItem } from '@/types';

export function useCartCalculations() {
  const { getActiveCart, settings } = useStore();
  const cart = getActiveCart();
  
  const subtotal = cart.items.reduce((sum, item) => {
    const price = item.product.price * item.quantity;
    if (item.discount) {
      if (item.discount.type === 'percentage') return sum + price * (1 - item.discount.value / 100);
      if (item.discount.type === 'fixed') return sum + Math.max(0, price - item.discount.value);
    }
    return sum + price;
  }, 0);

  const taxAmount = subtotal * (settings.taxRate / 100);
  const total = subtotal + taxAmount;
  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  const getItemTotal = (item: CartItem) => {
    const price = item.product.price * item.quantity;
    if (item.discount) {
      if (item.discount.type === 'percentage') return price * (1 - item.discount.value / 100);
      if (item.discount.type === 'fixed') return Math.max(0, price - item.discount.value);
    }
    return price;
  };

  return { subtotal, taxAmount, total, itemCount, getItemTotal, cart };
}
