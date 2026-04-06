import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { Settings, Sliders, Bell, Camera, Download, RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { settings, updateSettings, transactions, alerts, products, customers } = useStore();

  const handleExportAll = () => {
    const data = { settings, transactions, alerts, products, customers, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'smartmart_backup.json'; a.click();
    toast.success('Data exported');
  };

  const handleReset = () => {
    localStorage.removeItem('sm_store');
    window.location.reload();
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Configure your SmartMart AI POS system</p>
      </div>

      {/* Store Settings */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-semibold flex items-center gap-2"><Settings className="w-4 h-4" /> Store Configuration</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground">Store Name</label>
            <Input value={settings.storeName} onChange={(e) => updateSettings({ storeName: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Currency</label>
            <Input value={settings.currency} onChange={(e) => updateSettings({ currency: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Tax Rate (%)</label>
            <Input type="number" value={settings.taxRate} onChange={(e) => updateSettings({ taxRate: parseFloat(e.target.value) || 0 })} />
          </div>
        </div>
      </motion.div>

      {/* AI Settings */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-semibold flex items-center gap-2"><Sliders className="w-4 h-4" /> AI Configuration</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-muted-foreground">AI Sensitivity</span>
              <span className="font-medium">{settings.aiSensitivity}%</span>
            </div>
            <Slider value={[settings.aiSensitivity]} onValueChange={([v]) => updateSettings({ aiSensitivity: v })} min={0} max={100} step={5} />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-muted-foreground">Motion Threshold</span>
              <span className="font-medium">{settings.motionThreshold}%</span>
            </div>
            <Slider value={[settings.motionThreshold]} onValueChange={([v]) => updateSettings({ motionThreshold: v })} min={0} max={100} step={5} />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-muted-foreground">Loiter Time Threshold (seconds)</span>
              <span className="font-medium">{settings.loiterTimeThreshold}s</span>
            </div>
            <Slider value={[settings.loiterTimeThreshold]} onValueChange={([v]) => updateSettings({ loiterTimeThreshold: v })} min={5} max={120} step={5} />
          </div>
        </div>
      </motion.div>

      {/* Alert Settings */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-semibold flex items-center gap-2"><Bell className="w-4 h-4" /> Alert Settings</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Alert Sounds</p>
            <p className="text-xs text-muted-foreground">Play sound on new alerts</p>
          </div>
          <Switch checked={settings.alertSoundEnabled} onCheckedChange={(v) => updateSettings({ alertSoundEnabled: v })} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Dark Mode</p>
            <p className="text-xs text-muted-foreground">Toggle dark/light theme</p>
          </div>
          <Switch
            checked={settings.theme === 'dark'}
            onCheckedChange={(v) => {
              updateSettings({ theme: v ? 'dark' : 'light' });
              document.documentElement.classList.toggle('dark', v);
            }}
          />
        </div>
      </motion.div>

      {/* Data Management */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5 space-y-4">
        <h3 className="text-sm font-semibold">Data Management</h3>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleExportAll}><Download className="w-4 h-4 mr-1" /> Export All Data</Button>
          <Button variant="destructive" onClick={handleReset}><RotateCcw className="w-4 h-4 mr-1" /> Reset All Data</Button>
        </div>
      </motion.div>
    </div>
  );
}
