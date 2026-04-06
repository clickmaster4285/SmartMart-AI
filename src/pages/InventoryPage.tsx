import { useState } from 'react';
import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Search, Package, AlertTriangle, Plus, Edit2, Download, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import Fuse from 'fuse.js';
import type { Product } from '@/types';

export default function InventoryPage() {
  const { products, updateProduct, setProducts } = useStore();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [editForm, setEditForm] = useState({ name: '', price: '', stock: '', category: '' });

  const fuse = new Fuse(products, { keys: ['name', 'sku', 'category'], threshold: 0.3 });
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const filtered = search
    ? fuse.search(search).map((r) => r.item)
    : catFilter === 'All' ? products : products.filter((p) => p.category === catFilter);

  const lowStockProducts = products.filter((p) => p.stock <= p.lowStockThreshold);

  const handleEdit = (p: Product) => {
    setEditProduct(p);
    setEditForm({ name: p.name, price: p.price.toString(), stock: p.stock.toString(), category: p.category });
  };

  const handleSave = () => {
    if (!editProduct) return;
    updateProduct({ ...editProduct, name: editForm.name, price: parseFloat(editForm.price), stock: parseInt(editForm.stock), category: editForm.category });
    setEditProduct(null);
    toast.success('Product updated');
  };

  const handleExport = () => {
    const csv = ['SKU,Name,Price,Stock,Category', ...products.map((p) => `${p.sku},${p.name},${p.price},${p.stock},${p.category}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'inventory.csv'; a.click();
    toast.success('Inventory exported');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inventory</h1>
          <p className="text-sm text-muted-foreground">{products.length} products • {lowStockProducts.length} low stock</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={handleExport}><Download className="w-4 h-4 mr-1" /> Export CSV</Button>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="glass-card p-4 border border-warning/20 bg-warning/5">
          <div className="flex items-center gap-2 text-warning mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">Low Stock Alert</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStockProducts.map((p) => (
              <span key={p.id} className="text-xs px-2 py-1 rounded-full bg-warning/10 text-warning">{p.name} ({p.stock})</span>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
        {categories.map((cat) => (
          <button key={cat} onClick={() => { setCatFilter(cat); setSearch(''); }} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${catFilter === cat ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Product Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left p-3 font-medium text-muted-foreground">Product</th>
                <th className="text-left p-3 font-medium text-muted-foreground">SKU</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Category</th>
                <th className="text-right p-3 font-medium text-muted-foreground">Price</th>
                <th className="text-right p-3 font-medium text-muted-foreground">Cost</th>
                <th className="text-right p-3 font-medium text-muted-foreground">Stock</th>
                <th className="text-right p-3 font-medium text-muted-foreground">Margin</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const margin = ((p.price - p.cost) / p.price * 100).toFixed(1);
                const isLow = p.stock <= p.lowStockThreshold;
                return (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="p-3 font-medium">{p.name}</td>
                    <td className="p-3 text-muted-foreground">{p.sku}</td>
                    <td className="p-3"><span className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary">{p.category}</span></td>
                    <td className="p-3 text-right font-medium">${p.price.toFixed(2)}</td>
                    <td className="p-3 text-right text-muted-foreground">${p.cost.toFixed(2)}</td>
                    <td className={`p-3 text-right font-medium ${isLow ? 'text-destructive' : ''}`}>{p.stock}</td>
                    <td className="p-3 text-right text-success">{margin}%</td>
                    <td className="p-3 text-center">
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(p)}><Edit2 className="w-3.5 h-3.5" /></Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editProduct} onOpenChange={() => setEditProduct(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Edit Product</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground">Name</label>
              <Input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground">Price</label>
                <Input type="number" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Stock</label>
                <Input type="number" value={editForm.stock} onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })} />
              </div>
            </div>
            <Button onClick={handleSave} className="w-full">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
