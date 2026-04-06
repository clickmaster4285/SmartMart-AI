import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Monitor, Brain, Eye, Camera, Cog, AlertOctagon, Database, Bell, BarChart3, Activity, TrendingUp, Shield, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)', 'hsl(199, 89%, 48%)'];

export default function AIDashboardPage() {
  const { alerts, products, transactions } = useStore();
  const activeAlerts = alerts.filter((a) => a.status === 'active').length;
  const resolvedAlerts = alerts.filter((a) => a.status === 'resolved').length;
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical').length;

  const modelPerformance = [
    { name: 'Person Detection', accuracy: 94, speed: 85, reliability: 91 },
    { name: 'Behavior Analysis', accuracy: 87, speed: 78, reliability: 84 },
    { name: 'Object Tracking', accuracy: 91, speed: 82, reliability: 88 },
    { name: 'Anomaly Detection', accuracy: 82, speed: 90, reliability: 79 },
    { name: 'Face Recognition', accuracy: 96, speed: 72, reliability: 93 },
  ];

  const detectionTimeline = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    detections: Math.floor(Math.random() * 40) + 5,
    suspicious: Math.floor(Math.random() * 8),
    incidents: Math.floor(Math.random() * 3),
  }));

  const incidentTypes = [
    { name: 'Loitering', value: 35 },
    { name: 'Shoplifting', value: 22 },
    { name: 'Rapid Movement', value: 18 },
    { name: 'Unattended Bag', value: 12 },
    { name: 'Unauthorized Access', value: 8 },
    { name: 'Other', value: 5 },
  ];

  const cameraLoad = [
    { cam: 'Entrance', load: 78, detections: 234, uptime: 99.9 },
    { cam: 'Checkout', load: 65, detections: 189, uptime: 99.7 },
    { cam: 'Aisle 3-4', load: 82, detections: 312, uptime: 98.5 },
    { cam: 'Storage', load: 0, detections: 0, uptime: 0 },
  ];

  const radarData = [
    { metric: 'Accuracy', value: 92 },
    { metric: 'Speed', value: 85 },
    { metric: 'Uptime', value: 98 },
    { metric: 'Sensitivity', value: 78 },
    { metric: 'Coverage', value: 88 },
    { metric: 'Response', value: 91 },
  ];

  const weeklyTrend = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      detections: 150 + Math.floor(Math.random() * 200),
      incidents: 5 + Math.floor(Math.random() * 15),
      resolved: 3 + Math.floor(Math.random() * 12),
    };
  });

  const kpis = [
    { label: 'AI Models Active', value: '5', icon: Brain, sub: 'All operational', gradient: 'gradient-primary' },
    { label: 'Total Detections', value: '1,247', icon: Eye, sub: 'Today', gradient: 'bg-accent' },
    { label: 'Active Incidents', value: `${activeAlerts}`, icon: AlertOctagon, sub: `${criticalAlerts} critical`, gradient: 'gradient-danger' },
    { label: 'Avg Response Time', value: '1.2s', icon: Zap, sub: '-0.3s vs yesterday', gradient: 'gradient-success' },
    { label: 'Cameras Online', value: '3/4', icon: Camera, sub: '1 offline', gradient: 'bg-warning' },
    { label: 'System Health', value: '98.5%', icon: Activity, sub: 'Excellent', gradient: 'gradient-primary' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Brain className="w-7 h-7 text-primary" /> AI Monitoring Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">Comprehensive AI system overview & real-time analytics</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4">
            <div className={`w-9 h-9 rounded-lg ${kpi.gradient} flex items-center justify-center mb-3`}>
              <kpi.icon className="w-4.5 h-4.5 text-primary-foreground" />
            </div>
            <p className="text-xl font-bold">{kpi.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{kpi.label}</p>
            <p className="text-[10px] text-muted-foreground/70">{kpi.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📊 24h Detection Timeline</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={detectionTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} interval={3} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="detections" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
              <Area type="monotone" dataKey="suspicious" stackId="2" stroke="hsl(var(--warning))" fill="hsl(var(--warning) / 0.2)" />
              <Area type="monotone" dataKey="incidents" stackId="3" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.2)" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 justify-center">
            {[{ label: 'Detections', color: 'bg-primary' }, { label: 'Suspicious', color: 'bg-warning' }, { label: 'Incidents', color: 'bg-destructive' }].map((l) => (
              <span key={l.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className={`w-2 h-2 rounded-full ${l.color}`} />{l.label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📈 Weekly Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="detections" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="incidents" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Incident Types Pie */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🔍 Incident Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={incidentTypes} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {incidentTypes.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-2">
            {incidentTypes.map((t, i) => (
              <span key={t.name} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />{t.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* AI System Radar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">🧠 AI System Health</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <PolarRadiusAxis tick={{ fontSize: 9 }} domain={[0, 100]} />
              <Radar name="System" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Camera Load */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📹 Camera Status</h3>
          <div className="space-y-3">
            {cameraLoad.map((cam) => (
              <div key={cam.cam} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{cam.cam}</span>
                  <span className={`text-xs ${cam.uptime > 0 ? 'text-success' : 'text-destructive'}`}>
                    {cam.uptime > 0 ? `${cam.uptime}% uptime` : 'Offline'}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cam.load}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full rounded-full ${cam.load > 80 ? 'bg-warning' : cam.load > 0 ? 'bg-primary' : 'bg-destructive'}`}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Load: {cam.load}%</span>
                  <span>{cam.detections} detections</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Model Performance Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-4">🤖 AI Model Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 font-medium text-muted-foreground">Model</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Accuracy</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Speed</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Reliability</th>
                <th className="text-center p-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {modelPerformance.map((m) => (
                <tr key={m.name} className="border-b border-border/50 hover:bg-secondary/30">
                  <td className="p-3 font-medium">{m.name}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.accuracy >= 90 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{m.accuracy}%</span>
                  </td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.speed >= 80 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{m.speed}%</span>
                  </td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.reliability >= 85 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{m.reliability}%</span>
                  </td>
                  <td className="p-3 text-center">
                    <span className="flex items-center justify-center gap-1.5 text-xs text-success">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" /> Active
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
