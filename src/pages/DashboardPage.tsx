import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, ShoppingBag, Users, AlertTriangle, ArrowUpRight, ArrowDownRight, Brain, Eye, Camera, Package, Bell, Shield, Activity, Cpu, Database } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Link } from 'react-router-dom';

const CHART_COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)', 'hsl(199, 89%, 48%)'];

export default function DashboardPage() {
  const { transactions, products, customers, alerts } = useStore();

  const totalRevenue = transactions.reduce((s, t) => s + t.total, 0);
  const totalTransactions = transactions.length;
  const activeAlerts = alerts.filter((a) => a.status === 'active').length;
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical' && a.status === 'active').length;
  const lowStockCount = products.filter((p) => p.stock <= p.lowStockThreshold).length;

  const dailySales = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return { day: d.toLocaleDateString('en-US', { weekday: 'short' }), revenue: 800 + Math.floor(Math.random() * 1200), transactions: 15 + Math.floor(Math.random() * 30) };
  });

  const categoryData = ['Beverages', 'Dairy', 'Snacks', 'Bakery', 'Produce'].map((cat) => ({ name: cat, value: 100 + Math.floor(Math.random() * 500) }));
  const hourlyData = Array.from({ length: 12 }, (_, i) => ({ hour: `${8 + i}:00`, customers: Math.floor(Math.random() * 40) + 5 }));

  const detectionTimeline = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`, detections: Math.floor(Math.random() * 40) + 5, suspicious: Math.floor(Math.random() * 8)
  }));

  const aiModelStatus = [
    { name: 'Person Detection', accuracy: 94, status: 'active' },
    { name: 'Behavior Analysis', accuracy: 87, status: 'active' },
    { name: 'Object Tracking', accuracy: 91, status: 'active' },
    { name: 'Anomaly Detection', accuracy: 82, status: 'active' },
    { name: 'Face Recognition', accuracy: 96, status: 'active' },
  ];

  const incidentSummary = [
    { type: 'Loitering', count: 12, trend: '+3' },
    { type: 'Rapid Movement', count: 8, trend: '-2' },
    { type: 'Object Removal', count: 3, trend: '+1' },
    { type: 'Unauthorized Access', count: 1, trend: '0' },
  ];

  const radarData = [
    { metric: 'Accuracy', value: 92 },
    { metric: 'Speed', value: 85 },
    { metric: 'Uptime', value: 98 },
    { metric: 'Sensitivity', value: 78 },
    { metric: 'Coverage', value: 88 },
    { metric: 'Response', value: 91 },
  ];

  const cameraStats = [
    { cam: 'Entrance', status: 'online', detections: 234, load: 78 },
    { cam: 'Checkout', status: 'online', detections: 189, load: 65 },
    { cam: 'Aisle 3-4', status: 'online', detections: 312, load: 82 },
    { cam: 'Storage', status: 'offline', detections: 0, load: 0 },
  ];

  const kpis = [
    { label: "Today's Revenue", value: `$${(1200 + totalRevenue).toFixed(2)}`, icon: DollarSign, trend: '+12.5%', up: true, gradient: 'gradient-primary' },
    { label: 'Transactions', value: `${42 + totalTransactions}`, icon: ShoppingBag, trend: '+8.3%', up: true, gradient: 'gradient-success' },
    { label: 'Customers', value: `${customers.length}`, icon: Users, trend: '+5', up: true, gradient: 'bg-accent' },
    { label: 'Products', value: `${products.length}`, icon: Package, trend: `${lowStockCount} low`, up: lowStockCount <= 3, gradient: 'bg-info' },
    { label: 'AI Detections', value: '1,247', icon: Eye, trend: 'Today', up: true, gradient: 'bg-warning' },
    { label: 'Active Alerts', value: `${activeAlerts}`, icon: AlertTriangle, trend: `${criticalAlerts} critical`, up: activeAlerts <= 3, gradient: 'gradient-danger' },
  ];

  const moduleLinks = [
    { to: '/pos', icon: ShoppingBag, label: 'Point of Sale', desc: 'Multi-cart checkout system', color: 'text-primary' },
    { to: '/inventory', icon: Package, label: 'Inventory', desc: `${products.length} products • ${lowStockCount} low stock`, color: 'text-info' },
    { to: '/customers', icon: Users, label: 'Customers', desc: `${customers.length} registered customers`, color: 'text-accent' },
    { to: '/ai/dashboard', icon: Brain, label: 'AI Dashboard', desc: '5 models active', color: 'text-primary' },
    { to: '/ai/models', icon: Cpu, label: 'AI Models', desc: 'Model performance & registry', color: 'text-accent' },
    { to: '/ai/computer-vision', icon: Eye, label: 'Computer Vision', desc: 'Object detection & zones', color: 'text-warning' },
    { to: '/surveillance', icon: Camera, label: 'Surveillance', desc: '3/4 cameras online', color: 'text-success' },
    { to: '/ai/incidents', icon: Shield, label: 'Incidents', desc: `${incidentSummary.reduce((s, i) => s + i.count, 0)} total incidents`, color: 'text-destructive' },
    { to: '/ai/analytics', icon: TrendingUp, label: 'AI Analytics', desc: 'Deep-dive analytics', color: 'text-primary' },
    { to: '/ai/databases', icon: Database, label: 'Databases', desc: '200.4 MB stored', color: 'text-muted-foreground' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Command Center</h1>
        <p className="text-sm text-muted-foreground">Complete business & AI security overview</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <div className="flex items-start justify-between mb-2">
              <div className={`w-9 h-9 rounded-lg ${kpi.gradient} flex items-center justify-center`}>
                <kpi.icon className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="flex items-center gap-0.5">
                {kpi.up ? <ArrowUpRight className="w-3 h-3 text-success" /> : <ArrowDownRight className="w-3 h-3 text-destructive" />}
                <span className={`text-[10px] font-medium ${kpi.up ? 'text-success' : 'text-destructive'}`}>{kpi.trend}</span>
              </div>
            </div>
            <p className="text-xl font-bold">{kpi.value}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Module Quick Links */}
      <div>
        <h2 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">All Modules</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {moduleLinks.map((m, i) => (
            <Link key={m.to} to={m.to}>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.03 }} className="glass-card-hover p-3 group cursor-pointer">
                <m.icon className={`w-5 h-5 ${m.color} mb-2 group-hover:scale-110 transition-transform`} />
                <p className="text-xs font-semibold">{m.label}</p>
                <p className="text-[10px] text-muted-foreground truncate">{m.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Business Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">💰 Revenue Trend (7 Days)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailySales}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🧠 AI Detection Timeline (24h)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={detectionTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} interval={3} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Area type="monotone" dataKey="detections" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.15)" />
              <Area type="monotone" dataKey="suspicious" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.15)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Middle Row: Categories, AI Radar, Camera Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🛒 Sales by Category</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
                {categoryData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-1 justify-center">
            {categoryData.map((c, i) => (
              <span key={c.name} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ background: CHART_COLORS[i] }} />{c.name}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🎯 AI System Health</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <PolarRadiusAxis tick={{ fontSize: 8 }} domain={[0, 100]} />
              <Radar name="System" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📹 Camera Status</h3>
          <div className="space-y-3">
            {cameraStats.map((cam) => (
              <div key={cam.cam} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${cam.status === 'online' ? 'bg-success' : 'bg-destructive'}`} />
                    {cam.cam}
                  </span>
                  <span className="text-muted-foreground">{cam.detections} det.</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${cam.load}%` }} transition={{ duration: 1, delay: 0.6 }} className={`h-full rounded-full ${cam.load > 80 ? 'bg-warning' : cam.load > 0 ? 'bg-primary' : 'bg-muted'}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Incident Summary */}
          <h3 className="text-sm font-semibold mt-5 mb-3">🚨 Incident Summary</h3>
          <div className="space-y-1.5">
            {incidentSummary.map((inc) => (
              <div key={inc.type} className="flex items-center justify-between text-xs p-1.5 rounded bg-secondary/50">
                <span>{inc.type}</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{inc.count}</span>
                  <span className={`text-[10px] ${inc.trend.startsWith('+') ? 'text-destructive' : inc.trend === '0' ? 'text-muted-foreground' : 'text-success'}`}>{inc.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom: AI Models + Insights + Customer Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-3">🤖 AI Model Status</h3>
          <div className="space-y-2">
            {aiModelStatus.map((m) => (
              <div key={m.name} className="flex items-center justify-between text-sm p-2 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span className="text-xs font-medium">{m.name}</span>
                </div>
                <span className="text-xs text-success font-medium">{m.accuracy}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-3">👥 Customer Traffic</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Line type="monotone" dataKey="customers" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-3">🧠 AI Insights</h3>
          <div className="space-y-2">
            {[
              { text: '🔥 Peak hours: 11 AM - 1 PM (45% of sales)', type: 'info' },
              { text: '⚠️ High theft risk 6-8 PM', type: 'warning' },
              { text: '📈 Top product: Organic Whole Milk (+23%)', type: 'success' },
              { text: `📦 ${lowStockCount} products below reorder`, type: lowStockCount > 3 ? 'warning' : 'info' },
              { text: '🎯 AI accuracy improved +1.3% this week', type: 'success' },
            ].map((insight, i) => (
              <div key={i} className={`p-2 rounded-lg text-xs border ${
                insight.type === 'warning' ? 'bg-warning/5 border-warning/20 text-warning' :
                insight.type === 'success' ? 'bg-success/5 border-success/20 text-success' :
                'bg-info/5 border-info/20 text-info'
              }`}>
                {insight.text}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Inventory Snapshot */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold">📦 Inventory Snapshot</h3>
          <Link to="/inventory" className="text-xs text-primary hover:underline">View All →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-2 text-muted-foreground font-medium">Product</th>
                <th className="text-left p-2 text-muted-foreground font-medium">Category</th>
                <th className="text-right p-2 text-muted-foreground font-medium">Price</th>
                <th className="text-right p-2 text-muted-foreground font-medium">Stock</th>
                <th className="text-right p-2 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 8).map((p) => (
                <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/30">
                  <td className="p-2 font-medium text-xs">{p.name}</td>
                  <td className="p-2"><span className="px-1.5 py-0.5 rounded-full text-[10px] bg-primary/10 text-primary">{p.category}</span></td>
                  <td className="p-2 text-right text-xs">${p.price.toFixed(2)}</td>
                  <td className="p-2 text-right text-xs font-medium">{p.stock}</td>
                  <td className="p-2 text-right">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${p.stock <= p.lowStockThreshold ? 'bg-destructive/10 text-destructive' : 'bg-success/10 text-success'}`}>
                      {p.stock <= p.lowStockThreshold ? 'Low' : 'OK'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
