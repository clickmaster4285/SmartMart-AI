import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, Cart, CartItem, Transaction, Customer, Alert, Settings, Role, Discount } from '@/types';
import { mockProducts, mockCustomers } from '@/services/mockData';

interface AppState {
  // Auth / Role
  currentRole: Role;
  setRole: (role: Role) => void;

  // Products
  products: Product[];
  setProducts: (p: Product[]) => void;
  updateProduct: (p: Product) => void;

  // Multi-cart
  carts: Cart[];
  activeCartId: string;
  setActiveCart: (id: string) => void;
  addCart: () => void;
  removeCart: (id: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartItemQty: (productId: string, qty: number) => void;
  applyItemDiscount: (productId: string, discount: Discount) => void;
  clearCart: () => void;
  getActiveCart: () => Cart;

  // Transactions
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;

  // Customers
  customers: Customer[];
  addCustomer: (c: Customer) => void;
  updateCustomer: (c: Customer) => void;

  // Alerts
  alerts: Alert[];
  addAlert: (a: Alert) => void;
  resolveAlert: (id: string) => void;
  ignoreAlert: (id: string) => void;

  // Settings
  settings: Settings;
  updateSettings: (s: Partial<Settings>) => void;

  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const defaultCart: Cart = { id: 'cart-1', items: [], createdAt: new Date().toISOString() };

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentRole: 'admin',
      setRole: (role) => set({ currentRole: role }),

      products: mockProducts,
      setProducts: (products) => set({ products }),
      updateProduct: (p) => set((s) => ({ products: s.products.map((x) => (x.id === p.id ? p : x)) })),

      carts: [defaultCart],
      activeCartId: 'cart-1',
      setActiveCart: (id) => set({ activeCartId: id }),
      addCart: () => {
        const id = `cart-${Date.now()}`;
        set((s) => ({ carts: [...s.carts, { id, items: [], createdAt: new Date().toISOString() }], activeCartId: id }));
      },
      removeCart: (id) =>
        set((s) => {
          const carts = s.carts.filter((c) => c.id !== id);
          if (carts.length === 0) carts.push({ ...defaultCart, id: `cart-${Date.now()}` });
          return { carts, activeCartId: s.activeCartId === id ? carts[0].id : s.activeCartId };
        }),
      addToCart: (product, quantity = 1) =>
        set((s) => ({
          carts: s.carts.map((c) => {
            if (c.id !== s.activeCartId) return c;
            const existing = c.items.find((i) => i.product.id === product.id);
            if (existing) {
              return { ...c, items: c.items.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i)) };
            }
            return { ...c, items: [...c.items, { product, quantity }] };
          }),
        })),
      removeFromCart: (productId) =>
        set((s) => ({
          carts: s.carts.map((c) => (c.id !== s.activeCartId ? c : { ...c, items: c.items.filter((i) => i.product.id !== productId) })),
        })),
      updateCartItemQty: (productId, qty) =>
        set((s) => ({
          carts: s.carts.map((c) =>
            c.id !== s.activeCartId ? c : { ...c, items: c.items.map((i) => (i.product.id === productId ? { ...i, quantity: Math.max(1, qty) } : i)) }
          ),
        })),
      applyItemDiscount: (productId, discount) =>
        set((s) => ({
          carts: s.carts.map((c) =>
            c.id !== s.activeCartId ? c : { ...c, items: c.items.map((i) => (i.product.id === productId ? { ...i, discount } : i)) }
          ),
        })),
      clearCart: () =>
        set((s) => ({
          carts: s.carts.map((c) => (c.id !== s.activeCartId ? c : { ...c, items: [] })),
        })),
      getActiveCart: () => {
        const s = get();
        return s.carts.find((c) => c.id === s.activeCartId) || s.carts[0];
      },

      transactions: [],
      addTransaction: (t) => set((s) => ({ transactions: [t, ...s.transactions] })),

      customers: mockCustomers,
      addCustomer: (c) => set((s) => ({ customers: [...s.customers, c] })),
      updateCustomer: (c) => set((s) => ({ customers: s.customers.map((x) => (x.id === c.id ? c : x)) })),

      alerts: [],
      addAlert: (a) => set((s) => ({ alerts: [a, ...s.alerts].slice(0, 200) })),
      resolveAlert: (id) => set((s) => ({ alerts: s.alerts.map((a) => (a.id === id ? { ...a, status: 'resolved' } : a)) })),
      ignoreAlert: (id) => set((s) => ({ alerts: s.alerts.map((a) => (a.id === id ? { ...a, status: 'ignored' } : a)) })),

      settings: {
        taxRate: 8.5,
        currency: 'USD',
        storeName: 'SmartMart',
        aiSensitivity: 70,
        motionThreshold: 50,
        loiterTimeThreshold: 30,
        alertSoundEnabled: true,
        theme: 'dark',
      },
      updateSettings: (s) => set((prev) => ({ settings: { ...prev.settings, ...s } })),

      sidebarOpen: true,
      setSidebarOpen: (v) => set({ sidebarOpen: v }),
    }),
    {
      name: 'sm_store',
      partialize: (state) => ({
        currentRole: state.currentRole,
        products: state.products,
        carts: state.carts,
        activeCartId: state.activeCartId,
        transactions: state.transactions,
        customers: state.customers,
        alerts: state.alerts,
        settings: state.settings,
      }),
    }
  )
);
