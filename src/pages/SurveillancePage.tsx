import { useState, useRef, useCallback } from 'react';
import { useStore } from '@/store';
import { mockCameras } from '@/services/mockData';
import { Camera, Circle, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import shopliftingVideo from '@/assets/shoplifting.mp4';

export default function SurveillancePage() {
  const { alerts } = useStore();
  const [activeCam, setActiveCam] = useState('cam1');
  const [snapshots, setSnapshots] = useState<string[]>([]);
  const streamVideoRef = useRef<HTMLVideoElement>(null);

  const takeSnapshot = useCallback(() => {
    const video = streamVideoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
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
              <video
                ref={streamVideoRef}
                className="absolute inset-0 h-full w-full object-cover rounded-t-xl"
                src={shopliftingVideo}
                autoPlay
                muted
                loop
                playsInline
                controls={false}
                preload="auto"
                controlsList="nodownload noremoteplayback noplaybackrate"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
              />
              <div className="w-full rounded-t-xl relative z-10 aspect-[12/7]" />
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
          {/* Feed Stats */}
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Circle className="w-3 h-3 text-destructive fill-current animate-pulse" /> Feed Status
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Source</span>
                <span className="font-medium">Local Demo Video</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mode</span>
                <span className="font-medium">Live Stream Preview</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Predictions</span>
                <span className="font-medium text-muted-foreground">Disabled</span>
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
