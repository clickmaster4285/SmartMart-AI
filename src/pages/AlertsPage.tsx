import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Bell, Check, X, AlertTriangle, Info, ShieldAlert, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { AlertSeverity } from '@/types';

const severityConfig: Record<AlertSeverity, { color: string; icon: typeof AlertTriangle; bg: string }> = {
  low: { color: 'text-info', icon: Info, bg: 'bg-info/10 border-info/20' },
  medium: { color: 'text-warning', icon: AlertTriangle, bg: 'bg-warning/10 border-warning/20' },
  high: { color: 'text-destructive', icon: ShieldAlert, bg: 'bg-destructive/10 border-destructive/20' },
  critical: { color: 'text-destructive', icon: ShieldAlert, bg: 'bg-destructive/15 border-destructive/30' },
};

export default function AlertsPage() {
  const { alerts, resolveAlert, ignoreAlert } = useStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('all');
  const [severityFilter, setSeverityFilter] = useState<AlertSeverity | 'all'>('all');

  const filtered = alerts.filter((a) => {
    if (filter === 'active' && a.status !== 'active') return false;
    if (filter === 'resolved' && a.status !== 'resolved') return false;
    if (severityFilter !== 'all' && a.severity !== severityFilter) return false;
    return true;
  });

  const activeCount = alerts.filter((a) => a.status === 'active').length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Alert Center</h1>
          <p className="text-sm text-muted-foreground">{activeCount} active alerts</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => {
          const data = JSON.stringify(alerts, null, 2);
          const blob = new Blob([data], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'alert_logs.json'; a.click();
        }}>
          Export Logs
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'active', 'resolved'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${filter === f ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {f}
          </button>
        ))}
        <div className="w-px h-6 bg-border self-center mx-1" />
        {(['all', 'low', 'medium', 'high', 'critical'] as const).map((s) => (
          <button key={s} onClick={() => setSeverityFilter(s)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${severityFilter === s ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Alert List */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="glass-card p-10 text-center text-muted-foreground">
            <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No alerts found</p>
          </div>
        )}
        {filtered.map((alert, i) => {
          const config = severityConfig[alert.severity];
          const Icon = config.icon;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className={`glass-card p-4 border ${alert.status === 'active' ? config.bg : 'opacity-60'}`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${config.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium uppercase ${config.bg} ${config.color}`}>
                      {alert.severity}
                    </span>
                    <span className="text-xs text-muted-foreground">{alert.cameraId}</span>
                    <span className="text-xs text-muted-foreground">• {new Date(alert.timestamp).toLocaleTimeString()}</span>
                    {alert.status !== 'active' && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground capitalize">{alert.status}</span>
                    )}
                  </div>
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">Confidence: {alert.confidence}%</p>
                </div>
                {alert.status === 'active' && (
                  <div className="flex gap-1 flex-shrink-0">
                    <Button size="sm" variant="ghost" onClick={() => resolveAlert(alert.id)} className="h-8 text-success hover:text-success">
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => ignoreAlert(alert.id)} className="h-8 text-muted-foreground">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
