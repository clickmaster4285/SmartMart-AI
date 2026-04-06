import { motion } from 'framer-motion';
import { Cpu, Activity, Zap, RefreshCw, TrendingUp, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useState } from 'react';

const models = [
  { id: 'm1', name: 'PersonDetect v3.2', type: 'Object Detection', accuracy: 94.2, latency: 12, status: 'active', version: '3.2.1', lastTrained: '2026-03-15', epochs: 150, dataset: '45,000 images' },
  { id: 'm2', name: 'BehaviorNet v2.1', type: 'Behavior Analysis', accuracy: 87.5, latency: 28, status: 'active', version: '2.1.0', lastTrained: '2026-03-20', epochs: 200, dataset: '12,000 sequences' },
  { id: 'm3', name: 'AnomalyScope v1.8', type: 'Anomaly Detection', accuracy: 82.3, latency: 15, status: 'active', version: '1.8.3', lastTrained: '2026-02-28', epochs: 100, dataset: '8,500 scenarios' },
  { id: 'm4', name: 'ObjectTrack v4.0', type: 'Object Tracking', accuracy: 91.7, latency: 18, status: 'active', version: '4.0.0', lastTrained: '2026-03-25', epochs: 180, dataset: '30,000 frames' },
  { id: 'm5', name: 'FaceID v2.5', type: 'Face Recognition', accuracy: 96.1, latency: 35, status: 'active', version: '2.5.2', lastTrained: '2026-04-01', epochs: 250, dataset: '100,000 faces' },
];

export default function AIModelsPage() {
  const [selectedModel, setSelectedModel] = useState(models[0]);

  const performanceHistory = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    accuracy: selectedModel.accuracy - 5 + Math.random() * 8,
    latency: selectedModel.latency - 3 + Math.random() * 8,
  }));

  const inferenceLoad = Array.from({ length: 12 }, (_, i) => ({
    hour: `${8 + i}:00`,
    inferences: 100 + Math.floor(Math.random() * 500),
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><Cpu className="w-6 h-6 text-primary" /> AI Models</h1>
          <p className="text-sm text-muted-foreground">{models.length} models deployed • All systems operational</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => toast.success('Model sync initiated')}>
          <RefreshCw className="w-4 h-4 mr-1" /> Sync Models
        </Button>
      </div>

      {/* Model Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {models.map((model, i) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedModel(model)}
            className={`glass-card p-4 cursor-pointer transition-all ${selectedModel.id === model.id ? 'ring-2 ring-primary' : 'hover:shadow-lg'}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-sm">{model.name}</h3>
                <p className="text-xs text-muted-foreground">{model.type}</p>
              </div>
              <span className="flex items-center gap-1 text-xs text-success">
                <CheckCircle className="w-3 h-3" /> Active
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-lg font-bold text-primary">{model.accuracy}%</p>
                <p className="text-[10px] text-muted-foreground">Accuracy</p>
              </div>
              <div>
                <p className="text-lg font-bold">{model.latency}ms</p>
                <p className="text-[10px] text-muted-foreground">Latency</p>
              </div>
              <div>
                <p className="text-lg font-bold">{model.epochs}</p>
                <p className="text-[10px] text-muted-foreground">Epochs</p>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-border/50 text-[10px] text-muted-foreground flex justify-between">
              <span>v{model.version}</span>
              <span>Dataset: {model.dataset}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Selected Model Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">📈 {selectedModel.name} — Accuracy Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis domain={[75, 100]} tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Line type="monotone" dataKey="accuracy" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">⚡ Inference Load (Today)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={inferenceLoad}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Bar dataKey="inferences" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Model Info Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-4">Model Registry</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-2 text-muted-foreground font-medium">Model</th>
                <th className="text-left p-2 text-muted-foreground font-medium">Type</th>
                <th className="text-left p-2 text-muted-foreground font-medium">Version</th>
                <th className="text-right p-2 text-muted-foreground font-medium">Accuracy</th>
                <th className="text-right p-2 text-muted-foreground font-medium">Latency</th>
                <th className="text-left p-2 text-muted-foreground font-medium">Last Trained</th>
                <th className="text-left p-2 text-muted-foreground font-medium">Dataset</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m) => (
                <tr key={m.id} className="border-b border-border/50 hover:bg-secondary/30">
                  <td className="p-2 font-medium">{m.name}</td>
                  <td className="p-2 text-muted-foreground">{m.type}</td>
                  <td className="p-2"><span className="px-1.5 py-0.5 rounded bg-secondary text-xs">v{m.version}</span></td>
                  <td className="p-2 text-right font-medium text-success">{m.accuracy}%</td>
                  <td className="p-2 text-right">{m.latency}ms</td>
                  <td className="p-2 text-muted-foreground text-xs">{m.lastTrained}</td>
                  <td className="p-2 text-muted-foreground text-xs">{m.dataset}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
