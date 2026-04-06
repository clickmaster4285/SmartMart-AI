import { useState, useRef, useEffect, useCallback } from 'react';
import { useStore } from '@/store';
import { mockCameras } from '@/services/mockData';
import { motion } from 'framer-motion';
import { Camera, Circle, AlertTriangle, Maximize2, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface DetectedPerson {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
  suspicious: boolean;
}

export default function SurveillancePage() {
  const { alerts } = useStore();
  const [activeCam, setActiveCam] = useState('cam1');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const [persons, setPersons] = useState<DetectedPerson[]>([]);
  const [snapshots, setSnapshots] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCamera, setHasCamera] = useState(false);

  // Try to get camera
  useEffect(() => {
    navigator.mediaDevices?.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) { videoRef.current.srcObject = stream; setHasCamera(true); }
      })
      .catch(() => setHasCamera(false));
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  // Simulated person detection
  useEffect(() => {
    const interval = setInterval(() => {
      const count = 1 + Math.floor(Math.random() * 3);
      const newPersons: DetectedPerson[] = Array.from({ length: count }, (_, i) => ({
        id: `person-${i}`,
        x: 50 + Math.random() * 500,
        y: 50 + Math.random() * 250,
        width: 60 + Math.random() * 40,
        height: 120 + Math.random() * 60,
        label: Math.random() > 0.7 ? 'Suspicious' : 'Person',
        confidence: 60 + Math.floor(Math.random() * 40),
        suspicious: Math.random() > 0.7,
      }));
      setPersons(newPersons);
    }, 3000);
    return () => clearInterval(interval);
  }, [activeCam]);

  // Draw canvas overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw simulated background noise
      const time = Date.now() / 1000;
      ctx.fillStyle = `hsla(220, 20%, ${8 + Math.sin(time) * 2}%, 0.95)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid overlay
      ctx.strokeStyle = 'hsla(217, 91%, 60%, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Camera info overlay
      const cam = mockCameras.find((c) => c.id === activeCam);
      ctx.fillStyle = 'hsla(0, 0%, 100%, 0.8)';
      ctx.font = '12px Inter, monospace';
      ctx.fillText(`📹 ${cam?.name || ''} — ${cam?.location || ''}`, 12, 24);
      ctx.fillText(`${new Date().toLocaleTimeString()}`, canvas.width - 80, 24);

      // Recording indicator
      ctx.fillStyle = `hsla(0, 84%, 60%, ${0.5 + Math.sin(time * 3) * 0.5})`;
      ctx.beginPath();
      ctx.arc(canvas.width - 90, 19, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'hsla(0, 84%, 60%, 0.9)';
      ctx.fillText('REC', canvas.width - 82, 24);

      // Draw bounding boxes
      persons.forEach((p) => {
        const color = p.suspicious ? 'hsla(0, 84%, 60%, 0.9)' : 'hsla(142, 71%, 45%, 0.7)';
        const bgColor = p.suspicious ? 'hsla(0, 84%, 60%, 0.15)' : 'hsla(142, 71%, 45%, 0.08)';

        // Box fill
        ctx.fillStyle = bgColor;
        ctx.fillRect(p.x, p.y, p.width, p.height);

        // Box border
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.setLineDash(p.suspicious ? [] : [5, 5]);
        ctx.strokeRect(p.x, p.y, p.width, p.height);
        ctx.setLineDash([]);

        // Corner accents
        const cornerLen = 10;
        ctx.lineWidth = 3;
        // Top-left
        ctx.beginPath(); ctx.moveTo(p.x, p.y + cornerLen); ctx.lineTo(p.x, p.y); ctx.lineTo(p.x + cornerLen, p.y); ctx.stroke();
        // Top-right
        ctx.beginPath(); ctx.moveTo(p.x + p.width - cornerLen, p.y); ctx.lineTo(p.x + p.width, p.y); ctx.lineTo(p.x + p.width, p.y + cornerLen); ctx.stroke();
        // Bottom-left
        ctx.beginPath(); ctx.moveTo(p.x, p.y + p.height - cornerLen); ctx.lineTo(p.x, p.y + p.height); ctx.lineTo(p.x + cornerLen, p.y + p.height); ctx.stroke();
        // Bottom-right
        ctx.beginPath(); ctx.moveTo(p.x + p.width - cornerLen, p.y + p.height); ctx.lineTo(p.x + p.width, p.y + p.height); ctx.lineTo(p.x + p.width, p.y + p.height - cornerLen); ctx.stroke();

        // Label
        const label = `${p.label} ${p.confidence}%`;
        ctx.font = 'bold 11px Inter, monospace';
        const tw = ctx.measureText(label).width;
        ctx.fillStyle = color;
        ctx.fillRect(p.x, p.y - 20, tw + 12, 18);
        ctx.fillStyle = '#fff';
        ctx.fillText(label, p.x + 6, p.y - 6);

        // Pulse effect for suspicious
        if (p.suspicious) {
          const pulse = Math.sin(time * 4) * 0.3 + 0.3;
          ctx.strokeStyle = `hsla(0, 84%, 60%, ${pulse})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(p.x - 4, p.y - 4, p.width + 8, p.height + 8);
        }
      });

      // Heatmap simulation (subtle)
      const gradient = ctx.createRadialGradient(350, 200, 20, 350, 200, 150);
      gradient.addColorStop(0, 'hsla(0, 100%, 50%, 0.08)');
      gradient.addColorStop(0.5, 'hsla(38, 100%, 50%, 0.04)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [persons, activeCam]);

  const takeSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    setSnapshots((prev) => [dataUrl, ...prev].slice(0, 10));
    toast.success('Snapshot captured');
  }, []);

  const recentAlerts = alerts.filter((a) => a.cameraId === activeCam).slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">AI Surveillance</h1>
          <p className="text-sm text-muted-foreground">Real-time monitoring with AI detection</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={takeSnapshot}>
            <ImageIcon className="w-4 h-4 mr-1" /> Snapshot
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Main Feed */}
        <div className="lg:col-span-3">
          <div className="glass-card overflow-hidden">
            <div className="relative">
              <canvas ref={canvasRef} width={720} height={420} className="w-full rounded-t-xl" />
              <video ref={videoRef} autoPlay playsInline muted className="hidden" />
              {/* Live badge */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-destructive/90 text-destructive-foreground text-xs font-medium">
                <Circle className="w-2 h-2 fill-current animate-pulse" /> LIVE
              </div>
            </div>

            {/* Camera selector */}
            <div className="flex gap-2 p-3 border-t border-border overflow-x-auto">
              {mockCameras.map((cam) => (
                <button
                  key={cam.id}
                  onClick={() => setActiveCam(cam.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    activeCam === cam.id ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-accent'
                  } ${cam.status === 'offline' ? 'opacity-50' : ''}`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  {cam.name}
                  <span className={`w-1.5 h-1.5 rounded-full ${cam.status === 'online' ? 'bg-success' : 'bg-destructive'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          {/* Detection Stats */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" /> Detection Stats
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Persons Detected</span>
                <span className="font-medium">{persons.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Suspicious</span>
                <span className="font-medium text-destructive">{persons.filter((p) => p.suspicious).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Confidence</span>
                <span className="font-medium">{persons.length ? Math.round(persons.reduce((s, p) => s + p.confidence, 0) / persons.length) : 0}%</span>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3">Recent Alerts</h3>
            <div className="space-y-2">
              {recentAlerts.length === 0 && <p className="text-xs text-muted-foreground">No alerts for this camera</p>}
              {recentAlerts.map((alert) => (
                <div key={alert.id} className={`p-2 rounded-lg text-xs border ${
                  alert.severity === 'critical' ? 'bg-destructive/5 border-destructive/20' :
                  alert.severity === 'high' ? 'bg-warning/5 border-warning/20' :
                  'bg-info/5 border-info/20'
                }`}>
                  <p className="font-medium">{alert.message}</p>
                  <p className="text-muted-foreground mt-0.5">{new Date(alert.timestamp).toLocaleTimeString()}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Snapshots */}
          {snapshots.length > 0 && (
            <div className="glass-card p-4">
              <h3 className="text-sm font-semibold mb-3">Snapshots</h3>
              <div className="grid grid-cols-2 gap-2">
                {snapshots.slice(0, 4).map((snap, i) => (
                  <img key={i} src={snap} alt={`Snapshot ${i + 1}`} className="rounded-lg w-full h-16 object-cover border border-border" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Security Guard View */}
      <div className="lg:hidden glass-card p-4">
        <h3 className="text-sm font-semibold mb-3">🛡️ Quick Response</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" className="gradient-danger text-primary-foreground">🚨 Alert Team</Button>
          <Button size="sm" variant="outline">📞 Call Manager</Button>
          <Button size="sm" variant="outline">📝 Log Incident</Button>
          <Button size="sm" variant="outline">🔒 Lock Doors</Button>
        </div>
      </div>
    </div>
  );
}
