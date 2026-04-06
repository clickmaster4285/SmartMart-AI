import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Clock, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)', 'hsl(199, 89%, 48%)'];

export default function AIAnalyticsPage() {
  const { alerts, transactions, products } = useStore();

  const detectionAccuracy = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    truePositive: 80 + Math.floor(Math.random() * 15),
    falsePositive: 2 + Math.floor(Math.random() * 8),
  }));

  const responseTimeData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    avgResponse: 0.8 + Math.random() * 1.5,
    p95Response: 1.5 + Math.random() * 3,
  }));

  const alertsByCamera = [
    { name: 'Entrance', alerts: 145, resolved: 138 },
    { name: 'Checkout', alerts: 98, resolved: 91 },
    { name: 'Aisle 3-4', alerts: 167, resolved: 155 },
    { name: 'Storage', alerts: 23, resolved: 22 },
  ];

  const severityDistribution = [
    { name: 'Low', value: 40 },
    { name: 'Medium', value: 30 },
    { name: 'High', value: 20 },
    { name: 'Critical', value: 10 },
  ];

  const weeklyDetectionTrend = Array.from({ length: 12 }, (_, i) => ({
    week: `W${i + 1}`,
    detections: 800 + Math.floor(Math.random() * 400),
    incidents: 20 + Math.floor(Math.random() * 30),
  }));

  const performanceMetrics = [
    { label: 'Detection Rate', value: '94.2%', trend: '+1.3%', up: true },
    { label: 'False Positive Rate', value: '3.8%', trend: '-0.5%', up: true },
    { label: 'Avg Response Time', value: '1.2s', trend: '-0.3s', up: true },
    { label: 'System Uptime', value: '99.7%', trend: '+0.1%', up: true },
    { label: 'Incidents Resolved', value: '96.1%', trend: '+2.4%', up: true },
    { label: 'Alerts/Hour', value: '12.5', trend: '+3.2', up: false },
  ];

  const insights = [
    { text: '🎯 Detection accuracy improved by 1.3% this week due to model retraining', category: 'Performance' },
    { text: '⚠️ Camera Aisle 3-4 has the highest alert density — consider adding coverage', category: 'Infrastructure' },
    { text: '📉 False positive rate decreased after threshold adjustment on March 28', category: 'Optimization' },
    { text: '🔥 Peak detection hours: 11 AM - 2 PM and 5 PM - 7 PM', category: 'Pattern' },
    { text: '💡 Recommend increasing loiter threshold to 45s to reduce noise in checkout zone', category: 'Suggestion' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2"><BarChart3 className="w-6 h-6 text-primary" /> AI Analytics & Insights</h1>
        <p className="text-sm text-muted-foreground">Deep-dive analytics, trends, and AI-generated recommendations</p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {performanceMetrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-3">
            <p className="text-[11px] text-muted-foreground">{m.label}</p>
            <p className="text-lg font-bold mt-0.5">{m.value}</p>
            <div className="flex items-center gap-1 mt-1">
              {m.up ? <ArrowUpRight className="w-3 h-3 text-success" /> : <ArrowDownRight className="w-3 h-3 text-destructive" />}
              <span className={`text-[10px] font-medium ${m.up ? 'text-success' : 'text-destructive'}`}>{m.trend}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📈 Detection Accuracy (30 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={detectionAccuracy}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Area type="monotone" dataKey="truePositive" stroke="hsl(var(--success))" fill="hsl(var(--success) / 0.15)" name="True Positive %" />
              <Area type="monotone" dataKey="falsePositive" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.15)" name="False Positive %" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">⏱️ Response Time Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} interval={3} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Line type="monotone" dataKey="avgResponse" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Avg (s)" />
              <Line type="monotone" dataKey="p95Response" stroke="hsl(var(--warning))" strokeWidth={2} dot={false} strokeDasharray="5 5" name="P95 (s)" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📊 Alerts by Camera</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={alertsByCamera}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Bar dataKey="alerts" fill="hsl(var(--destructive) / 0.6)" radius={[4, 4, 0, 0]} name="Total Alerts" />
              <Bar dataKey="resolved" fill="hsl(var(--success) / 0.6)" radius={[4, 4, 0, 0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🎯 Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={severityDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {severityDistribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-1 justify-center">
            {severityDistribution.map((s, i) => (
              <span key={s.name} className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />{s.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🧠 AI Recommendations</h3>
          <div className="space-y-2">
            {insights.map((insight, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-secondary/50 border border-border/50">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">{insight.category}</span>
                <p className="text-xs mt-1.5 leading-relaxed">{insight.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Weekly Trend */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-4">📅 12-Week Detection & Incident Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyDetectionTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="week" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
            <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Bar dataKey="detections" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="incidents" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
