import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Cog, Plus, Trash2, ToggleLeft, ToggleRight, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { useState } from 'react';

interface Rule {
  id: string;
  name: string;
  description: string;
  type: 'motion' | 'loitering' | 'intrusion' | 'object' | 'crowd';
  enabled: boolean;
  sensitivity: number;
  threshold: number;
  action: string;
}

const defaultRules: Rule[] = [
  { id: 'r1', name: 'Motion Detection', description: 'Detect rapid or unusual movement patterns', type: 'motion', enabled: true, sensitivity: 70, threshold: 50, action: 'Alert + Log' },
  { id: 'r2', name: 'Loitering Detection', description: 'Alert when person stays in zone > threshold', type: 'loitering', enabled: true, sensitivity: 60, threshold: 30, action: 'Alert' },
  { id: 'r3', name: 'Intrusion Detection', description: 'Unauthorized access to restricted areas', type: 'intrusion', enabled: true, sensitivity: 90, threshold: 10, action: 'Critical Alert + Sound' },
  { id: 'r4', name: 'Object Removal', description: 'Detect when high-value items are removed', type: 'object', enabled: true, sensitivity: 80, threshold: 5, action: 'Alert + Snapshot' },
  { id: 'r5', name: 'Crowd Detection', description: 'Alert when crowd density exceeds threshold', type: 'crowd', enabled: false, sensitivity: 50, threshold: 15, action: 'Warning' },
];

const typeColors: Record<string, string> = {
  motion: 'bg-primary/10 text-primary',
  loitering: 'bg-warning/10 text-warning',
  intrusion: 'bg-destructive/10 text-destructive',
  object: 'bg-accent/10 text-accent',
  crowd: 'bg-info/10 text-info',
};

export default function AIRulesPage() {
  const [rules, setRules] = useState(defaultRules);

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
    toast.success('Rule updated');
  };

  const updateSensitivity = (id: string, val: number) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, sensitivity: val } : r)));
  };

  const updateThreshold = (id: string, val: number) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, threshold: val } : r)));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Cog className="w-6 h-6 text-primary" /> AI Rules & Configuration</h1>
          <p className="text-sm text-muted-foreground">Configure detection rules, thresholds, and automated actions</p>
        </div>
        <Button size="sm" onClick={() => toast.success('All rules saved')}><Save className="w-4 h-4 mr-1" /> Save All</Button>
      </div>

      {/* Rules Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Total Rules', value: rules.length },
          { label: 'Active', value: rules.filter((r) => r.enabled).length },
          { label: 'Disabled', value: rules.filter((r) => !r.enabled).length },
          { label: 'Avg Sensitivity', value: `${Math.round(rules.reduce((s, r) => s + r.sensitivity, 0) / rules.length)}%` },
          { label: 'Triggers Today', value: '47' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 text-center">
            <p className="text-xl font-bold">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Rules List */}
      <div className="space-y-3">
        {rules.map((rule, i) => (
          <motion.div key={rule.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className={`glass-card p-5 transition-opacity ${rule.enabled ? '' : 'opacity-60'}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <Switch checked={rule.enabled} onCheckedChange={() => toggleRule(rule.id)} />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm">{rule.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${typeColors[rule.type]}`}>{rule.type}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{rule.description}</p>
                </div>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground">{rule.action}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Sensitivity</span>
                  <span className="font-medium">{rule.sensitivity}%</span>
                </div>
                <Slider value={[rule.sensitivity]} onValueChange={([v]) => updateSensitivity(rule.id, v)} min={10} max={100} step={5} disabled={!rule.enabled} />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Threshold (seconds)</span>
                  <span className="font-medium">{rule.threshold}s</span>
                </div>
                <Slider value={[rule.threshold]} onValueChange={([v]) => updateThreshold(rule.id, v)} min={1} max={120} step={1} disabled={!rule.enabled} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
