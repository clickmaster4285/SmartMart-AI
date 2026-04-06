import type { Product, Customer } from '@/types';

const categories = ['Beverages', 'Snacks', 'Dairy', 'Bakery', 'Produce', 'Meat', 'Frozen', 'Personal Care'];

export const mockProducts: Product[] = [
  { id: 'p1', name: 'Organic Whole Milk', sku: 'MLK001', price: 4.99, cost: 2.50, category: 'Dairy', stock: 85, lowStockThreshold: 20, barcode: '100001', expiryDate: '2025-06-15' },
  { id: 'p2', name: 'Sourdough Bread', sku: 'BRD001', price: 5.49, cost: 2.00, category: 'Bakery', stock: 42, lowStockThreshold: 10, barcode: '100002', expiryDate: '2025-04-20' },
  { id: 'p3', name: 'Premium Coffee Beans', sku: 'COF001', price: 14.99, cost: 7.00, category: 'Beverages', stock: 120, lowStockThreshold: 15, barcode: '100003' },
  { id: 'p4', name: 'Greek Yogurt', sku: 'YGT001', price: 3.49, cost: 1.50, category: 'Dairy', stock: 65, lowStockThreshold: 15, barcode: '100004', expiryDate: '2025-05-10' },
  { id: 'p5', name: 'Sparkling Water 6-Pack', sku: 'WAT001', price: 6.99, cost: 3.00, category: 'Beverages', stock: 200, lowStockThreshold: 30, barcode: '100005' },
  { id: 'p6', name: 'Gourmet Dark Chocolate', sku: 'CHO001', price: 8.99, cost: 4.00, category: 'Snacks', stock: 55, lowStockThreshold: 10, barcode: '100006' },
  { id: 'p7', name: 'Fresh Strawberries', sku: 'STR001', price: 4.49, cost: 2.00, category: 'Produce', stock: 30, lowStockThreshold: 10, barcode: '100007', expiryDate: '2025-04-12' },
  { id: 'p8', name: 'Atlantic Salmon Fillet', sku: 'SAL001', price: 12.99, cost: 7.50, category: 'Meat', stock: 18, lowStockThreshold: 5, barcode: '100008', expiryDate: '2025-04-10' },
  { id: 'p9', name: 'Frozen Pizza Margherita', sku: 'PIZ001', price: 7.99, cost: 3.50, category: 'Frozen', stock: 45, lowStockThreshold: 10, barcode: '100009' },
  { id: 'p10', name: 'Organic Shampoo', sku: 'SHP001', price: 9.99, cost: 4.50, category: 'Personal Care', stock: 60, lowStockThreshold: 10, barcode: '100010' },
  { id: 'p11', name: 'Avocados (3 pack)', sku: 'AVO001', price: 5.99, cost: 3.00, category: 'Produce', stock: 25, lowStockThreshold: 8, barcode: '100011' },
  { id: 'p12', name: 'Potato Chips Family Size', sku: 'CHP001', price: 4.29, cost: 1.80, category: 'Snacks', stock: 90, lowStockThreshold: 20, barcode: '100012' },
  { id: 'p13', name: 'Orange Juice 1L', sku: 'OJ001', price: 3.99, cost: 1.70, category: 'Beverages', stock: 70, lowStockThreshold: 15, barcode: '100013', expiryDate: '2025-05-20' },
  { id: 'p14', name: 'Cheddar Cheese Block', sku: 'CHS001', price: 6.49, cost: 3.20, category: 'Dairy', stock: 35, lowStockThreshold: 8, barcode: '100014', expiryDate: '2025-07-01' },
  { id: 'p15', name: 'Hand Sanitizer 500ml', sku: 'SAN001', price: 5.99, cost: 2.50, category: 'Personal Care', stock: 110, lowStockThreshold: 20, barcode: '100015' },
  { id: 'p16', name: 'Croissants (4 pack)', sku: 'CRO001', price: 6.99, cost: 2.80, category: 'Bakery', stock: 22, lowStockThreshold: 5, barcode: '100016', expiryDate: '2025-04-09' },
];

export const mockCustomers: Customer[] = [
  { id: 'c1', name: 'Emma Thompson', email: 'emma@email.com', phone: '555-0101', tier: 'Platinum', loyaltyPoints: 2450, totalSpent: 4890.50, purchaseCount: 67, createdAt: '2024-01-15' },
  { id: 'c2', name: 'James Wilson', email: 'james@email.com', phone: '555-0102', tier: 'Gold', loyaltyPoints: 1200, totalSpent: 2340.00, purchaseCount: 34, createdAt: '2024-03-20' },
  { id: 'c3', name: 'Sofia Rodriguez', email: 'sofia@email.com', phone: '555-0103', tier: 'Silver', loyaltyPoints: 450, totalSpent: 890.00, purchaseCount: 12, createdAt: '2024-06-10' },
  { id: 'c4', name: 'Michael Chen', email: 'michael@email.com', phone: '555-0104', tier: 'Gold', loyaltyPoints: 980, totalSpent: 1960.00, purchaseCount: 28, createdAt: '2024-02-05' },
  { id: 'c5', name: 'Olivia Davis', email: 'olivia@email.com', phone: '555-0105', tier: 'Silver', loyaltyPoints: 320, totalSpent: 640.00, purchaseCount: 9, createdAt: '2024-08-15' },
];

export const mockCameras = [
  { id: 'cam1', name: 'Entrance', location: 'Main Door', status: 'online' as const },
  { id: 'cam2', name: 'Checkout Area', location: 'Registers 1-4', status: 'online' as const },
  { id: 'cam3', name: 'Aisle 3-4', location: 'Snacks & Beverages', status: 'online' as const },
  { id: 'cam4', name: 'Storage Room', location: 'Back Area', status: 'offline' as const },
];
