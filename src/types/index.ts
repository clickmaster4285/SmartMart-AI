export type Role = 'admin' | 'cashier' | 'security';

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  cost: number;
  category: string;
  stock: number;
  lowStockThreshold: number;
  variants?: ProductVariant[];
  image?: string;
  barcode: string;
  expiryDate?: string;
  supplier?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  priceModifier: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: ProductVariant;
  discount?: Discount;
}

export interface Cart {
  id: string;
  items: CartItem[];
  customerId?: string;
  customerName?: string;
  createdAt: string;
}

export interface Discount {
  type: 'percentage' | 'fixed' | 'coupon';
  value: number;
  code?: string;
}

export interface Transaction {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'split';
  customerId?: string;
  customerName?: string;
  cashierId: string;
  timestamp: string;
  status: 'completed' | 'refunded' | 'voided';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'Silver' | 'Gold' | 'Platinum';
  loyaltyPoints: number;
  totalSpent: number;
  purchaseCount: number;
  createdAt: string;
}

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface Alert {
  id: string;
  type: string;
  message: string;
  severity: AlertSeverity;
  cameraId: string;
  timestamp: string;
  status: 'active' | 'resolved' | 'ignored';
  confidence: number;
  snapshot?: string;
}

export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline';
}

export interface DailySales {
  date: string;
  revenue: number;
  transactions: number;
  avgTicket: number;
}

export interface Settings {
  taxRate: number;
  currency: string;
  storeName: string;
  aiSensitivity: number;
  motionThreshold: number;
  loiterTimeThreshold: number;
  alertSoundEnabled: boolean;
  theme: 'light' | 'dark';
}
