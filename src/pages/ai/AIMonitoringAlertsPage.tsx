import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Bell, Check, X, Filter, Volume2, VolumeX, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { AlertSeverity } from '@/types';

const sevColors: Record<AlertSeverity, string> = {
  low: 'bg-info/10 border-info/20 text-info',
  medium: 'bg-warning/10 border-warning/20 text-warning',
  high: 'bg-destructive/10 border-destructive/20 text-destructive',
  critical: 'bg-destructive/20 border-destructive/40 text-destructive',
};

export default function AIMonitoringAlertsPage() {
  const { alerts, resolveAlert, ignoreAlert, settings, updateSettings } = useStore();
  const [filter, setFilter] = useState<'all' | AlertSeverity>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'resolved'>('all');

  const filtered = alerts.filter((a) => {
    if (filter !== 'all' && a.severity !== filter) return false;
    if (statusFilter === 'active' && a.status !== 'active') return false;
    if (statusFilter === 'resolved' && a.status !== 'resolved') return false;
    return true;
  });

  const stats = {
    total: alerts.length,
    active: alerts.filter((a) => a.status === 'active').length,
    critical: alerts.filter((a) => a.severity === 'critical' && a.status === 'active').length,
    avgConfidence: alerts.length ? Math.round(alerts.reduce((s, a) => s + a.confidence, 0) / alerts.length) : 0,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Bell className="w-6 h-6 text-warning" /> AI Monitoring & Alerts</h1>
          <p className="text-sm text-muted-foreground">Real-time AI-generated alerts and monitoring feed</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => updateSettings({ alertSoundEnabled: !settings.alertSoundEnabled })}>
          {settings.alertSoundEnabled ? <Volume2 className="w-4 h-4 mr-1" /> : <VolumeX className="w-4 h-4 mr-1" />}
          {settings.alertSoundEnabled ? 'Sound On' : 'Sound Off'}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="glass-card p-4 text-center"><p className="text-2xl font-bold">{stats.total}</p><p className="text-[11px] text-muted-foreground">Total Alerts</p></div>
        <div className="glass-card p-4 text-center"><p className="text-2xl font-bold text-warning">{stats.active}</p><p className="text-[11px] text-muted-foreground">Active</p></div>
        <div className="glass-card p-4 text-center"><p className="text-2xl font-bold text-destructive">{stats.critical}</p><p className="text-[11px] text-muted-foreground">Critical</p></div>
        <div className="glass-card p-4 text-center"><p className="text-2xl font-bold text-primary">{stats.avgConfidence}%</p><p className="text-[11px] text-muted-foreground">Avg Confidence</p></div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'active', 'resolved'] as const).map((f) => (
          <button key={f} onClick={() => setStatusFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize ${statusFilter === f ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {f}
          </button>
        ))}
        <span className="w-px h-6 bg-border self-center" />
        {(['all', 'low', 'medium', 'high', 'critical'] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize ${filter === s ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Alert Timeline */}
      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="glass-card p-10 text-center text-muted-foreground ml-10">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" /> No alerts match filters
            </div>
          )}
          {filtered.slice(0, 50).map((alert, i) => (
            <motion.div key={alert.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }} className="flex items-start gap-3 ml-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                alert.severity === 'critical' ? 'bg-destructive' : alert.severity === 'high' ? 'bg-destructive/70' : alert.severity === 'medium' ? 'bg-warning' : 'bg-info'
              }`}>
                <Bell className="w-3 h-3 text-primary-foreground" />
              </div>
              <div className={`glass-card p-3 flex-1 border ${alert.status === 'active' ? sevColors[alert.severity] : 'opacity-50'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full uppercase font-medium ${sevColors[alert.severity]}`}>{alert.severity}</span>
                      <span className="text-[10px] text-muted-foreground">{alert.cameraId}</span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Confidence: {alert.confidence}%</p>
                  </div>
                  {alert.status === 'active' && (
                    <div className="flex gap-1 flex-shrink-0">
                      <Button size="sm" variant="ghost" className="h-6 w-6 p-0 text-success" onClick={() => resolveAlert(alert.id)}><Check className="w-3 h-3" /></Button>
                      <Button size="sm" variant="ghost" className="h-6 w-6 p-0 text-muted-foreground" onClick={() => ignoreAlert(alert.id)}><X className="w-3 h-3" /></Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
