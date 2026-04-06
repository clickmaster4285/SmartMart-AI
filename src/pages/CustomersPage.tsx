import { useState } from 'react';
import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Search, Users, Crown, Star, Award, Plus, Edit2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import type { Customer } from '@/types';

const tierConfig = {
  Silver: { icon: Award, color: 'text-muted-foreground', bg: 'bg-secondary' },
  Gold: { icon: Star, color: 'text-warning', bg: 'bg-warning/10' },
  Platinum: { icon: Crown, color: 'text-accent', bg: 'bg-accent/10' },
};

export default function CustomersPage() {
  const { customers, addCustomer, updateCustomer, transactions } = useStore();
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const filtered = search
    ? customers.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()))
    : customers;

  const handleAdd = () => {
    if (!form.name || !form.email) { toast.error('Name and email required'); return; }
    const c: Customer = {
      id: `c-${Date.now()}`, name: form.name, email: form.email, phone: form.phone,
      tier: 'Silver', loyaltyPoints: 0, totalSpent: 0, purchaseCount: 0, createdAt: new Date().toISOString(),
    };
    addCustomer(c);
    setShowAdd(false);
    setForm({ name: '', email: '', phone: '' });
    toast.success('Customer added');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-sm text-muted-foreground">{customers.length} customers • Mini CRM</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd(true)}><Plus className="w-4 h-4 mr-1" /> Add Customer</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {(['Silver', 'Gold', 'Platinum'] as const).map((tier) => {
          const config = tierConfig[tier];
          const count = customers.filter((c) => c.tier === tier).length;
          return (
            <div key={tier} className="glass-card p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
                <config.icon className={`w-5 h-5 ${config.color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{tier} Members</p>
                <p className="text-xl font-bold">{count}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {/* Customer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map((c, i) => {
          const config = tierConfig[c.tier];
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-xs text-muted-foreground">{c.email}</p>
                </div>
                <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${config.bg} ${config.color}`}>
                  <config.icon className="w-3 h-3" /> {c.tier}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold">{c.purchaseCount}</p>
                  <p className="text-[10px] text-muted-foreground">Purchases</p>
                </div>
                <div>
                  <p className="text-lg font-bold">${c.totalSpent.toFixed(0)}</p>
                  <p className="text-[10px] text-muted-foreground">Total Spent</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-primary">{c.loyaltyPoints}</p>
                  <p className="text-[10px] text-muted-foreground">Points</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Add Customer</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <Button onClick={handleAdd} className="w-full">Add Customer</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
