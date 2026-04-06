import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, ShoppingBag, Users, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const CHART_COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)'];

export default function DashboardPage() {
  const { transactions, products, customers, alerts } = useStore();

  const totalRevenue = transactions.reduce((s, t) => s + t.total, 0);
  const totalTransactions = transactions.length;
  const avgTicket = totalTransactions ? totalRevenue / totalTransactions : 0;
  const activeAlerts = alerts.filter((a) => a.status === 'active').length;
  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;

  // Mock sales data for charts
  const dailySales = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      revenue: 800 + Math.floor(Math.random() * 1200),
      transactions: 15 + Math.floor(Math.random() * 30),
    };
  });

  const categoryData = ['Beverages', 'Dairy', 'Snacks', 'Bakery', 'Produce'].map((cat) => ({
    name: cat,
    value: 100 + Math.floor(Math.random() * 500),
  }));

  const hourlyData = Array.from({ length: 12 }, (_, i) => ({
    hour: `${8 + i}:00`,
    customers: Math.floor(Math.random() * 40) + 5,
  }));

  const kpis = [
    { label: "Today's Revenue", value: `$${(1200 + totalRevenue).toFixed(2)}`, icon: DollarSign, trend: '+12.5%', up: true, gradient: 'gradient-primary' },
    { label: 'Transactions', value: `${42 + totalTransactions}`, icon: ShoppingBag, trend: '+8.3%', up: true, gradient: 'gradient-success' },
    { label: 'Avg. Ticket', value: `$${(28.5 + avgTicket).toFixed(2)}`, icon: TrendingUp, trend: '+3.1%', up: true, gradient: 'bg-accent' },
    { label: 'Active Alerts', value: `${activeAlerts}`, icon: AlertTriangle, trend: activeAlerts > 3 ? 'High' : 'Normal', up: activeAlerts <= 3, gradient: 'gradient-danger' },
  ];

  const insights = [
    { text: '🔥 Peak hours today: 11 AM - 1 PM with 45% of daily sales', type: 'info' },
    { text: '⚠️ High theft risk detected during evening hours (6-8 PM)', type: 'warning' },
    { text: '📈 Top selling product: Organic Whole Milk (+23% vs last week)', type: 'success' },
    { text: `📦 ${lowStockCount} products below reorder level`, type: lowStockCount > 3 ? 'warning' : 'info' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Business intelligence & AI insights</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{kpi.label}</p>
                <p className="text-2xl font-bold mt-1">{kpi.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${kpi.gradient} flex items-center justify-center`}>
                <kpi.icon className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3">
              {kpi.up ? <ArrowUpRight className="w-3.5 h-3.5 text-success" /> : <ArrowDownRight className="w-3.5 h-3.5 text-destructive" />}
              <span className={`text-xs font-medium ${kpi.up ? 'text-success' : 'text-destructive'}`}>{kpi.trend}</span>
              <span className="text-xs text-muted-foreground ml-1">vs last week</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Revenue Trend (7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailySales}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Customer Traffic</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="hour" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Line type="monotone" dataKey="customers" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Pie */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {categoryData.map((c, i) => (
              <div key={c.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2 h-2 rounded-full" style={{ background: CHART_COLORS[i] }} />
                {c.name}
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold mb-4">🧠 AI Insights</h3>
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg text-sm border ${
                  insight.type === 'warning' ? 'bg-warning/5 border-warning/20 text-warning' :
                  insight.type === 'success' ? 'bg-success/5 border-success/20 text-success' :
                  'bg-info/5 border-info/20 text-info'
                }`}
              >
                {insight.text}
              </div>
            ))}
          </div>

          {/* Top Products */}
          <h3 className="text-sm font-semibold mt-6 mb-3">Top Products</h3>
          <div className="space-y-2">
            {products.slice(0, 5).map((p, i) => (
              <div key={p.id} className="flex items-center justify-between text-sm py-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold">{i + 1}</span>
                  <span className="truncate">{p.name}</span>
                </div>
                <span className="font-medium">${p.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
