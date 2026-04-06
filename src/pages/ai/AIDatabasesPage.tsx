import { motion } from 'framer-motion';
import { Database, HardDrive, Clock, Activity, RefreshCw, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store';
import { toast } from 'sonner';

interface DBCollection {
  name: string;
  records: number;
  size: string;
  lastUpdated: string;
  growthRate: string;
  status: 'healthy' | 'warning' | 'error';
}

export default function AIDatabasesPage() {
  const { products, transactions, customers, alerts } = useStore();

  const collections: DBCollection[] = [
    { name: 'sm_products', records: products.length, size: '2.4 MB', lastUpdated: '2 min ago', growthRate: '+3/day', status: 'healthy' },
    { name: 'sm_transactions', records: transactions.length + 1247, size: '18.7 MB', lastUpdated: 'Just now', growthRate: '+42/day', status: 'healthy' },
    { name: 'sm_customers', records: customers.length + 234, size: '1.8 MB', lastUpdated: '5 min ago', growthRate: '+5/day', status: 'healthy' },
    { name: 'sm_alerts', records: alerts.length + 3892, size: '45.2 MB', lastUpdated: 'Just now', growthRate: '+120/day', status: 'warning' },
    { name: 'sm_detections', records: 24567, size: '128.5 MB', lastUpdated: 'Just now', growthRate: '+1.2K/day', status: 'healthy' },
    { name: 'sm_sessions', records: 89, size: '0.3 MB', lastUpdated: '1 min ago', growthRate: '+8/day', status: 'healthy' },
    { name: 'sm_ai_models', records: 5, size: '0.1 MB', lastUpdated: '1 day ago', growthRate: 'Stable', status: 'healthy' },
    { name: 'sm_incidents', records: 156, size: '3.4 MB', lastUpdated: '15 min ago', growthRate: '+12/day', status: 'healthy' },
  ];

  const storageData = [
    { name: 'Detections', size: 128 },
    { name: 'Alerts', size: 45 },
    { name: 'Transactions', size: 19 },
    { name: 'Incidents', size: 3 },
    { name: 'Products', size: 2 },
    { name: 'Customers', size: 2 },
    { name: 'Other', size: 1 },
  ];

  const totalSize = '200.4 MB';
  const totalRecords = collections.reduce((s, c) => s + c.records, 0).toLocaleString();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Database className="w-6 h-6 text-primary" /> AI Databases</h1>
          <p className="text-sm text-muted-foreground">Data storage management & IndexedDB analytics</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => toast.success('Database optimized')}><RefreshCw className="w-4 h-4 mr-1" /> Optimize</Button>
          <Button size="sm" variant="outline" onClick={() => toast.success('Backup started')}><Download className="w-4 h-4 mr-1" /> Backup</Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Collections', value: collections.length.toString(), icon: Database },
          { label: 'Total Records', value: totalRecords, icon: HardDrive },
          { label: 'Storage Used', value: totalSize, icon: Activity },
          { label: 'Last Sync', value: 'Just now', icon: Clock },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <s.icon className="w-5 h-5 text-primary mb-2" />
            <p className="text-xl font-bold">{s.value}</p>
            <p className="text-[11px] text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Storage Breakdown */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">💾 Storage Breakdown (MB)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={storageData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} width={90} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Bar dataKey="size" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Collections Table */}
        <div className="glass-card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4">📦 Collections</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-2 text-muted-foreground font-medium">Collection</th>
                  <th className="text-right p-2 text-muted-foreground font-medium">Records</th>
                  <th className="text-right p-2 text-muted-foreground font-medium">Size</th>
                  <th className="text-right p-2 text-muted-foreground font-medium">Growth</th>
                  <th className="text-left p-2 text-muted-foreground font-medium">Updated</th>
                  <th className="text-center p-2 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {collections.map((c) => (
                  <tr key={c.name} className="border-b border-border/50 hover:bg-secondary/30">
                    <td className="p-2 font-mono text-xs font-medium">{c.name}</td>
                    <td className="p-2 text-right">{c.records.toLocaleString()}</td>
                    <td className="p-2 text-right text-muted-foreground">{c.size}</td>
                    <td className="p-2 text-right text-xs text-primary">{c.growthRate}</td>
                    <td className="p-2 text-xs text-muted-foreground">{c.lastUpdated}</td>
                    <td className="p-2 text-center">
                      <span className={`w-2 h-2 rounded-full inline-block ${c.status === 'healthy' ? 'bg-success' : c.status === 'warning' ? 'bg-warning' : 'bg-destructive'}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
