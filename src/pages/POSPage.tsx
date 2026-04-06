import { useState, useRef, useEffect, useCallback } from 'react';
import { useStore } from '@/store';
import { useCartCalculations } from '@/hooks/useCartCalculations';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Minus, Trash2, ShoppingCart, Printer, X, CreditCard, Banknote, Receipt, Tag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import Fuse from 'fuse.js';
import ReceiptPreview from '@/components/ReceiptPreview';
import type { Transaction, Discount } from '@/types';

export default function POSPage() {
  const { products, addToCart, removeFromCart, updateCartItemQty, clearCart, addTransaction, carts, activeCartId, setActiveCart, addCart, removeCart, settings, applyItemDiscount } = useStore();
  const { subtotal, taxAmount, total, itemCount, getItemTotal, cart } = useCartCalculations();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null);
  const [discountDialog, setDiscountDialog] = useState<string | null>(null);
  const [discountValue, setDiscountValue] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const searchRef = useRef<HTMLInputElement>(null);

  const fuse = new Fuse(products, { keys: ['name', 'sku', 'barcode', 'category'], threshold: 0.3 });
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = search
    ? fuse.search(search).map((r) => r.item)
    : selectedCategory === 'All'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'F2') { e.preventDefault(); searchRef.current?.focus(); }
      if (e.key === 'F9') { e.preventDefault(); handleCheckout('cash'); }
      if (e.key === 'F10') { e.preventDefault(); handleCheckout('card'); }
      if (e.key === 'Escape') { setSearch(''); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Barcode scanner simulation
  useEffect(() => {
    let buffer = '';
    let timeout: NodeJS.Timeout;
    const handler = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      if (e.key === 'Enter' && buffer.length > 3) {
        const product = products.find((p) => p.barcode === buffer);
        if (product) { addToCart(product); toast.success(`Added ${product.name}`); }
        else toast.error(`Product not found: ${buffer}`);
        buffer = '';
        return;
      }
      if (e.key.length === 1) {
        buffer += e.key;
        clearTimeout(timeout);
        timeout = setTimeout(() => { buffer = ''; }, 300);
      }
    };
    window.addEventListener('keydown', handler);
    return () => { window.removeEventListener('keydown', handler); clearTimeout(timeout); };
  }, [products, addToCart]);

  const handleCheckout = useCallback((method: 'cash' | 'card') => {
    if (cart.items.length === 0) { toast.error('Cart is empty'); return; }
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      items: cart.items,
      subtotal, tax: taxAmount, discount: 0, total,
      paymentMethod: method,
      cashierId: 'cashier-1',
      timestamp: new Date().toISOString(),
      status: 'completed',
    };
    addTransaction(tx);
    setLastTransaction(tx);
    clearCart();
    setShowReceipt(true);
    toast.success(`Payment of $${total.toFixed(2)} processed via ${method}`);
  }, [cart, subtotal, taxAmount, total, addTransaction, clearCart]);

  const handleApplyDiscount = (productId: string) => {
    const val = parseFloat(discountValue);
    if (isNaN(val) || val <= 0) { toast.error('Invalid discount'); return; }
    const discount: Discount = { type: discountType, value: val };
    applyItemDiscount(productId, discount);
    setDiscountDialog(null);
    setDiscountValue('');
    toast.success('Discount applied');
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Products Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              ref={searchRef}
              placeholder="Search products or scan barcode (F2)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-thin pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setSearch(''); }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredProducts.map((product) => (
              <motion.button
                key={product.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { addToCart(product); toast.success(`Added ${product.name}`); }}
                className="glass-card p-4 text-left transition-all hover:shadow-lg group"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{product.category}</span>
                  {product.stock <= product.lowStockThreshold && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-destructive/10 text-destructive">Low</span>
                  )}
                </div>
                <h3 className="text-sm font-medium mb-1 line-clamp-2">{product.name}</h3>
                <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-1">Stock: {product.stock}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Panel */}
      <div className="w-96 flex flex-col glass-card p-4">
        {/* Cart Tabs */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto scrollbar-thin pb-1">
          {carts.map((c) => (
            <div key={c.id} className="flex items-center gap-1">
              <button
                onClick={() => setActiveCart(c.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  c.id === activeCartId ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                }`}
              >
                <ShoppingCart className="w-3 h-3 inline mr-1" />
                Cart {c.items.length > 0 ? `(${c.items.length})` : ''}
              </button>
              {carts.length > 1 && (
                <button onClick={() => removeCart(c.id)} className="text-muted-foreground hover:text-destructive">
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
          <button onClick={addCart} className="px-2 py-1 rounded-md text-xs bg-secondary hover:bg-accent transition-colors">
            <Plus className="w-3 h-3" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2">
          <AnimatePresence>
            {cart.items.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-3 p-2 rounded-lg bg-secondary/50"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.product.name}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>${item.product.price.toFixed(2)} × {item.quantity}</span>
                    {item.discount && (
                      <span className="text-success">
                        -{item.discount.type === 'percentage' ? `${item.discount.value}%` : `$${item.discount.value}`}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateCartItemQty(item.product.id, item.quantity - 1)} className="w-6 h-6 rounded bg-secondary flex items-center justify-center hover:bg-accent">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateCartItemQty(item.product.id, item.quantity + 1)} className="w-6 h-6 rounded bg-secondary flex items-center justify-center hover:bg-accent">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">${getItemTotal(item).toFixed(2)}</p>
                  <div className="flex gap-1">
                    <button onClick={() => setDiscountDialog(item.product.id)} className="text-muted-foreground hover:text-primary">
                      <Tag className="w-3 h-3" />
                    </button>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {cart.items.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
              <ShoppingCart className="w-10 h-10 mb-2 opacity-30" />
              <p className="text-sm">Cart is empty</p>
              <p className="text-xs">Scan a barcode or click a product</p>
            </div>
          )}
        </div>

        {/* Totals */}
        <div className="border-t border-border pt-3 mt-3 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal ({itemCount} items)</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax ({settings.taxRate}%)</span>
            <span>${taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-1">
            <span>Total</span>
            <span className="gradient-text">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <Button onClick={() => handleCheckout('cash')} disabled={cart.items.length === 0} className="gradient-primary text-primary-foreground hover:opacity-90">
            <Banknote className="w-4 h-4 mr-1" /> Cash (F9)
          </Button>
          <Button onClick={() => handleCheckout('card')} disabled={cart.items.length === 0} variant="outline">
            <CreditCard className="w-4 h-4 mr-1" /> Card (F10)
          </Button>
        </div>
        <Button onClick={clearCart} variant="ghost" size="sm" className="mt-2 text-muted-foreground">
          Clear Cart
        </Button>
      </div>

      {/* Discount Dialog */}
      <Dialog open={!!discountDialog} onOpenChange={() => setDiscountDialog(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Apply Discount</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button size="sm" variant={discountType === 'percentage' ? 'default' : 'outline'} onClick={() => setDiscountType('percentage')}>Percentage</Button>
              <Button size="sm" variant={discountType === 'fixed' ? 'default' : 'outline'} onClick={() => setDiscountType('fixed')}>Fixed ($)</Button>
            </div>
            <Input placeholder={discountType === 'percentage' ? 'Enter %' : 'Enter $'} value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} type="number" />
            <Button onClick={() => discountDialog && handleApplyDiscount(discountDialog)} className="w-full">Apply</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Receipt className="w-5 h-5" /> Receipt</DialogTitle>
          </DialogHeader>
          {lastTransaction && <ReceiptPreview transaction={lastTransaction} />}
          <div className="flex gap-2 mt-4">
            <Button onClick={() => window.print()} className="flex-1"><Printer className="w-4 h-4 mr-1" /> Print</Button>
            <Button variant="outline" onClick={() => setShowReceipt(false)} className="flex-1">Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
