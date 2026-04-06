import type { Transaction } from '@/types';
import { useStore } from '@/store';

interface Props {
  transaction: Transaction;
}

export default function ReceiptPreview({ transaction }: Props) {
  const { settings } = useStore();

  return (
    <div className="receipt-paper mx-auto">
      <div className="text-center mb-3">
        <p className="text-sm font-bold">{settings.storeName}</p>
        <p className="text-[10px]">SmartMart AI POS System</p>
        <p className="text-[10px]">123 Commerce Ave, Retail City</p>
        <p className="text-[10px]">Tel: (555) 123-4567</p>
      </div>

      <div className="border-t border-dashed border-border my-2" />

      <div className="flex justify-between text-[10px] mb-1">
        <span>Date: {new Date(transaction.timestamp).toLocaleDateString()}</span>
        <span>Time: {new Date(transaction.timestamp).toLocaleTimeString()}</span>
      </div>
      <p className="text-[10px] mb-2">Receipt #: {transaction.id.slice(0, 12)}</p>

      <div className="border-t border-dashed border-border my-2" />

      <table className="w-full text-[10px]">
        <thead>
          <tr className="border-b border-dashed border-border">
            <th className="text-left py-1">Item</th>
            <th className="text-center py-1">Qty</th>
            <th className="text-right py-1">Price</th>
          </tr>
        </thead>
        <tbody>
          {transaction.items.map((item) => (
            <tr key={item.product.id}>
              <td className="py-0.5 pr-2 truncate max-w-[140px]">{item.product.name}</td>
              <td className="text-center py-0.5">{item.quantity}</td>
              <td className="text-right py-0.5">${(item.product.price * item.quantity).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t border-dashed border-border my-2" />

      <div className="space-y-0.5 text-[10px]">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${transaction.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax</span>
          <span>${transaction.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm font-bold pt-1">
          <span>TOTAL</span>
          <span>${transaction.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="border-t border-dashed border-border my-2" />

      <div className="text-[10px]">
        <p>Payment: {transaction.paymentMethod.toUpperCase()}</p>
      </div>

      <div className="border-t border-dashed border-border my-2" />

      <div className="text-center text-[10px] mt-2">
        <p>Thank you for shopping with us!</p>
        <p className="mt-1">★ Powered by SmartMart AI ★</p>
      </div>
    </div>
  );
}
