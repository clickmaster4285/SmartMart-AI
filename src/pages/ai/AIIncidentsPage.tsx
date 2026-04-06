import { useState } from 'react';
import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { AlertOctagon, Clock, Check, X, Eye, Filter, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface Incident {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  camera: string;
  detectedAt: string;
  resolvedAt?: string;
  assignee: string;
  confidence: number;
  type: string;
}

const mockIncidents: Incident[] = [
  { id: 'INC-001', title: 'Suspicious loitering at entrance', description: 'Individual detected loitering near main entrance for over 5 minutes during off-hours', severity: 'high', status: 'open', camera: 'Entrance', detectedAt: '2026-04-06T14:32:00', assignee: 'Security Team', confidence: 89, type: 'Loitering' },
  { id: 'INC-002', title: 'Rapid movement detected in Aisle 3', description: 'Unusual rapid movement pattern detected that may indicate shoplifting behavior', severity: 'medium', status: 'investigating', camera: 'Aisle 3-4', detectedAt: '2026-04-06T13:15:00', assignee: 'Guard A', confidence: 76, type: 'Rapid Movement' },
  { id: 'INC-003', title: 'Object removal from display', description: 'High-value item removed from locked display case without staff authorization', severity: 'critical', status: 'open', camera: 'Checkout Area', detectedAt: '2026-04-06T12:48:00', assignee: 'Manager', confidence: 94, type: 'Theft' },
  { id: 'INC-004', title: 'Unauthorized access attempt', description: 'Person attempted to access storage room without authorization badge', severity: 'high', status: 'resolved', camera: 'Storage Room', detectedAt: '2026-04-06T10:20:00', resolvedAt: '2026-04-06T10:35:00', assignee: 'Guard B', confidence: 91, type: 'Intrusion' },
  { id: 'INC-005', title: 'Crowd density warning', description: 'Customer density near checkout exceeded safe threshold', severity: 'low', status: 'closed', camera: 'Checkout Area', detectedAt: '2026-04-06T09:00:00', resolvedAt: '2026-04-06T09:15:00', assignee: 'Floor Manager', confidence: 85, type: 'Crowd' },
  { id: 'INC-006', title: 'Unattended bag detected', description: 'Bag left unattended near entrance for over 10 minutes', severity: 'medium', status: 'investigating', camera: 'Entrance', detectedAt: '2026-04-06T15:05:00', assignee: 'Security Team', confidence: 72, type: 'Unattended Object' },
];

const sevColors = {
  low: 'bg-info/10 text-info border-info/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  high: 'bg-destructive/10 text-destructive border-destructive/20',
  critical: 'bg-destructive/20 text-destructive border-destructive/40',
};

const statusColors = {
  open: 'bg-destructive/10 text-destructive',
  investigating: 'bg-warning/10 text-warning',
  resolved: 'bg-success/10 text-success',
  closed: 'bg-secondary text-muted-foreground',
};

export default function AIIncidentsPage() {
  const [incidents, setIncidents] = useState(mockIncidents);
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? incidents : incidents.filter((i) => i.status === filter);
  const openCount = incidents.filter((i) => i.status === 'open').length;
  const criticalCount = incidents.filter((i) => i.severity === 'critical' && i.status !== 'closed').length;

  const updateStatus = (id: string, status: Incident['status']) => {
    setIncidents((prev) => prev.map((i) => (i.id === id ? { ...i, status, resolvedAt: status === 'resolved' ? new Date().toISOString() : i.resolvedAt } : i)));
    toast.success(`Incident ${id} marked as ${status}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><AlertOctagon className="w-6 h-6 text-destructive" /> AI Incident Management</h1>
          <p className="text-sm text-muted-foreground">{openCount} open incidents • {criticalCount} critical</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => {
          const data = JSON.stringify(incidents, null, 2);
          const blob = new Blob([data], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a'); a.href = url; a.download = 'incidents_report.json'; a.click();
          toast.success('Incident report exported');
        }}>
          <FileText className="w-4 h-4 mr-1" /> Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Open', value: incidents.filter((i) => i.status === 'open').length, color: 'text-destructive' },
          { label: 'Investigating', value: incidents.filter((i) => i.status === 'investigating').length, color: 'text-warning' },
          { label: 'Resolved', value: incidents.filter((i) => i.status === 'resolved').length, color: 'text-success' },
          { label: 'Closed', value: incidents.filter((i) => i.status === 'closed').length, color: 'text-muted-foreground' },
        ].map((s) => (
          <div key={s.label} className="glass-card p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto">
        {['all', 'open', 'investigating', 'resolved', 'closed'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${filter === f ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            {f}
          </button>
        ))}
      </div>

      {/* Incident List */}
      <div className="space-y-3">
        {filtered.map((inc, i) => (
          <motion.div key={inc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className={`glass-card p-4 border ${sevColors[inc.severity]}`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{inc.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium uppercase ${sevColors[inc.severity]}`}>{inc.severity}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${statusColors[inc.status]}`}>{inc.status}</span>
                  <span className="text-[10px] text-muted-foreground">📹 {inc.camera}</span>
                </div>
                <h3 className="font-semibold text-sm">{inc.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{inc.description}</p>
                <div className="flex items-center gap-4 mt-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(inc.detectedAt).toLocaleTimeString()}</span>
                  <span>Confidence: {inc.confidence}%</span>
                  <span>Assigned: {inc.assignee}</span>
                  <span>Type: {inc.type}</span>
                </div>
              </div>
              {(inc.status === 'open' || inc.status === 'investigating') && (
                <div className="flex gap-1 flex-shrink-0 ml-3">
                  {inc.status === 'open' && (
                    <Button size="sm" variant="ghost" className="h-7 text-xs text-warning" onClick={() => updateStatus(inc.id, 'investigating')}>
                      <Eye className="w-3 h-3 mr-1" /> Investigate
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="h-7 text-xs text-success" onClick={() => updateStatus(inc.id, 'resolved')}>
                    <Check className="w-3 h-3 mr-1" /> Resolve
                  </Button>
                  <Button size="sm" variant="ghost" className="h-7 text-xs text-muted-foreground" onClick={() => updateStatus(inc.id, 'closed')}>
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
