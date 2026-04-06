import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Brain, Eye, Camera, AlertOctagon, Activity, Zap, Download, CalendarDays } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Button } from '@/components/ui/button';

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(262, 83%, 58%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 84%, 60%)', 'hsl(199, 89%, 48%)'];

export default function AIDashboardPage() {
  const { alerts, transactions } = useStore();
  const activeAlerts = alerts.filter((a) => a.status === 'active').length;
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical').length;

  const today = new Date();
  const dateRangeLabel = `${new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000).toLocaleDateString()} - ${today.toLocaleDateString()}`;

  // "Project analytics" style metrics (derived from store where possible, otherwise mocked)
  const revenueToday = transactions.reduce((s, t) => s + t.total, 0);
  const ordersToday = transactions.length;
  const avgOrderValue = ordersToday ? Math.round((revenueToday / ordersToday) * 100) / 100 : 0;
  const conversionRate = ordersToday ? Math.min(9.9, Math.max(1.2, (ordersToday / 200) * 100)) : 0; // lightweight placeholder

  const projectKpis = [
    { label: 'Revenue (Today)', value: `$${revenueToday.toFixed(2)}`, sub: `${ordersToday} orders`, color: 'text-primary' },
    { label: 'Avg Order Value', value: `$${avgOrderValue.toFixed(2)}`, sub: 'POS activity', color: 'text-success' },
    { label: 'Active Alerts', value: `${activeAlerts}`, sub: `${criticalAlerts} critical`, color: 'text-destructive' },
    { label: 'Conversion Rate', value: `${conversionRate.toFixed(1)}%`, sub: 'Estimated', color: 'text-warning' },
  ];

  const genderDistribution = [
    { name: 'Male', value: 58 },
    { name: 'Female', value: 39 },
    { name: 'Other', value: 3 },
  ];

  const ageGroupComparison = [
    { group: '18-24', users: 420 },
    { group: '25-34', users: 680 },
    { group: '35-44', users: 510 },
    { group: '45-54', users: 300 },
    { group: '55+', users: 190 },
  ];

  const trafficTrend = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const base = 800 + Math.floor(Math.random() * 250);
    return {
      day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      visitors: base,
      sessions: Math.floor(base * (0.9 + Math.random() * 0.25)),
    };
  });

  const regionDistribution = [
    { name: 'North', value: 34 },
    { name: 'South', value: 22 },
    { name: 'East', value: 28 },
    { name: 'West', value: 16 },
  ];

  const topPages = [
    { page: 'AI Dashboard', views: 1240, trend: '+8%' },
    { page: 'Live Surveillance', views: 980, trend: '+4%' },
    { page: 'AI Alerts', views: 910, trend: '+11%' },
    { page: 'Incident Management', views: 640, trend: '-2%' },
    { page: 'AI Analytics', views: 590, trend: '+6%' },
  ];

  const activityLog = [
    { title: 'Model “Person Detection” ran inference', meta: '2m ago', level: 'info' as const },
    { title: 'Critical alert generated on cam1', meta: '7m ago', level: 'critical' as const },
    { title: 'Incident marked as resolved', meta: '18m ago', level: 'success' as const },
    { title: 'Camera “Storage” offline detected', meta: '34m ago', level: 'warning' as const },
  ];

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
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="w-7 h-7 text-primary" /> AI Monitoring Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">Comprehensive AI system overview & real-time analytics</p>
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
            <CalendarDays className="w-3.5 h-3.5" />
            {dateRangeLabel}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const blob = new Blob([JSON.stringify({ kpis, projectKpis, modelPerformance }, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'ai_dashboard_export.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            <Download className="w-4 h-4 mr-1" /> Export
          </Button>
        </div>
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

      {/* Project Analytics Overview (from reference dashboard) */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div>
            <h3 className="text-sm font-semibold">Dashboard Overview</h3>
            <p className="text-xs text-muted-foreground">High-level analytics modules consolidated into the AI dashboard</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {projectKpis.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.04 }}
              className="rounded-xl border border-border/60 bg-secondary/20 p-4"
            >
              <p className={`text-xl font-bold ${k.color}`}>{k.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{k.label}</p>
              <p className="text-[10px] text-muted-foreground/70">{k.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <div className="rounded-xl border border-border/60 bg-card/40 p-4">
            <h4 className="text-xs font-semibold mb-2">Gender Distribution</h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={genderDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {genderDistribution.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-2 mt-1">
              {genderDistribution.map((g, idx) => (
                <div key={g.name} className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: COLORS[idx % COLORS.length] }} />
                  {g.name}: <span className="text-foreground/80">{g.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/40 p-4 lg:col-span-2">
            <h4 className="text-xs font-semibold mb-2">Age Group Comparison</h4>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={ageGroupComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="group" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="users" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <div className="rounded-xl border border-border/60 bg-card/40 p-4 lg:col-span-2">
            <h4 className="text-xs font-semibold mb-2">Web Traffic</h4>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={trafficTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} interval={2} />
                <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="visitors" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="sessions" stroke="hsl(var(--success))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2 justify-center">
              {[{ label: 'Visitors', color: 'bg-primary' }, { label: 'Sessions', color: 'bg-success' }].map((l) => (
                <span key={l.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className={`w-2 h-2 rounded-full ${l.color}`} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/40 p-4">
            <h4 className="text-xs font-semibold mb-3">Users by Region</h4>
            <div className="space-y-3">
              {regionDistribution.map((r) => (
                <div key={r.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{r.name}</span>
                    <span className="font-medium">{r.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${r.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <div className="rounded-xl border border-border/60 bg-card/40 p-4">
            <h4 className="text-xs font-semibold mb-3">Top Pages / Modules</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60">
                    <th className="text-left p-2 font-medium text-muted-foreground">Page</th>
                    <th className="text-right p-2 font-medium text-muted-foreground">Views</th>
                    <th className="text-right p-2 font-medium text-muted-foreground">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {topPages.map((p) => (
                    <tr key={p.page} className="border-b border-border/40 hover:bg-secondary/20">
                      <td className="p-2 font-medium">{p.page}</td>
                      <td className="p-2 text-right text-muted-foreground">{p.views.toLocaleString()}</td>
                      <td className={`p-2 text-right text-xs ${p.trend.startsWith('-') ? 'text-destructive' : 'text-success'}`}>{p.trend}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/40 p-4">
            <h4 className="text-xs font-semibold mb-3">Activity Log</h4>
            <div className="space-y-2">
              {activityLog.map((a) => (
                <div
                  key={a.title}
                  className={`p-3 rounded-lg border text-sm ${
                    a.level === 'critical'
                      ? 'bg-destructive/5 border-destructive/20'
                      : a.level === 'warning'
                        ? 'bg-warning/5 border-warning/20'
                        : a.level === 'success'
                          ? 'bg-success/5 border-success/20'
                          : 'bg-info/5 border-info/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium truncate">{a.title}</p>
                    <span className="text-[10px] text-muted-foreground flex-shrink-0">{a.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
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
