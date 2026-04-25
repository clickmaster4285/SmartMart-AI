import { useState, useRef, useCallback, useEffect } from 'react';
import { useStore } from '@/store';
import { mockCameras } from '@/services/mockData';
import { Camera, Circle, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';
import clip0 from '@/assets/2.mp4';

interface PredictionBox {
  id: string;
  label: string;
  confidence: number;
  x: number;
  y: number;
  w: number;
  h: number;
  critical?: boolean;
  zone?: string;
  age?: number;
}

export default function SurveillancePage() {
  const { alerts } = useStore();
  const [activeCam, setActiveCam] = useState('cam1');
  const [snapshots, setSnapshots] = useState<string[]>([]);
  const [clipIndex, setClipIndex] = useState(0);
  const [sensitivity, setSensitivity] = useState(55);
  const [predictions, setPredictions] = useState<PredictionBox[]>([]);
  const [readings, setReadings] = useState({ fps: 29, latency: 38, avgConfidence: 0, motionLevel: 'Low' });
  const streamVideoRef = useRef<HTMLVideoElement>(null);
  const modelRef = useRef<cocoSsd.ObjectDetection | null>(null);
  const clips = [{ src: clip0, label: '2.mp4' }];
  const currentClip = clips[clipIndex];
  const minScore = Math.max(0.2, Math.min(0.8, 0.85 - sensitivity / 100));

  useEffect(() => {
    const video = streamVideoRef.current;
    if (!video) return;

    const tryPlay = () => {
      void video.play().catch(() => {
        // Browser autoplay policies can reject temporarily; retry on next events.
      });
    };

    tryPlay();
    const onVisibility = () => {
      if (!document.hidden) tryPlay();
    };

    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    video.addEventListener('stalled', tryPlay);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('stalled', tryPlay);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [currentClip.src]);

  useEffect(() => {
    let cancelled = false;
    let interval: ReturnType<typeof setInterval> | null = null;
    let frames = 0;
    let fpsWindowStart = performance.now();
    const video = streamVideoRef.current;

    const run = async () => {
      if (!modelRef.current) {
        modelRef.current = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
      }
      if (cancelled || !video) return;

      interval = setInterval(async () => {
        if (!modelRef.current || video.readyState < 2 || video.videoWidth === 0) return;
        const started = performance.now();
        const preds = await modelRef.current.detect(video, 12, minScore);
        const people = preds.filter((p) => p.class === 'person').slice(0, 4);

        const mapped: PredictionBox[] = people.map((p, i) => {
          const [xPx, yPx, wPx, hPx] = p.bbox;
          const x = (xPx / video.videoWidth) * 100;
          const y = (yPx / video.videoHeight) * 100;
          const w = (wPx / video.videoWidth) * 100;
          const h = (hPx / video.videoHeight) * 100;
          const confidence = Math.round(p.score * 100);
          const centerX = x + w / 2;
          const zone = centerX < 33 ? 'Entrance Rack' : centerX < 66 ? 'Middle Aisle' : 'Right Section';
          return {
            id: `trk-${i + 1}`,
            label: 'Person',
            confidence,
            x,
            y,
            w,
            h,
            critical: confidence >= 92,
            zone,
          };
        });

        frames++;
        const now = performance.now();
        const elapsed = now - fpsWindowStart;
        const fps = elapsed > 0 ? Math.round((frames * 1000) / elapsed) : 0;
        if (elapsed > 1000) {
          frames = 0;
          fpsWindowStart = now;
        }

        const avg = mapped.length
          ? Math.round(mapped.reduce((s, p) => s + p.confidence, 0) / mapped.length)
          : 0;
        const motionLevel = avg > 88 ? 'High' : avg > 74 ? 'Medium' : 'Low';

        setPredictions(mapped);
        setReadings({
          fps: Math.max(1, Math.min(30, fps || 2)),
          latency: Math.max(8, Math.round(performance.now() - started)),
          avgConfidence: avg,
          motionLevel,
        });
      }, 500);
    };

    run();
    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, [activeCam, clipIndex, minScore]);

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
                src={currentClip.src}
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                preload="metadata"
                controlsList="nodownload noremoteplayback noplaybackrate"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                onEnded={() => setClipIndex((i) => (i + 1) % clips.length)}
              />
              <div className="w-full rounded-t-xl relative z-10 aspect-[12/7]" />
              {predictions.map((p) => (
                <div
                  key={p.id}
                  className="absolute z-20"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%` }}
                >
                  <div
                    className={`w-full h-full border-2 rounded-sm ${p.critical ? 'border-destructive bg-destructive/10' : 'border-emerald-400 bg-emerald-500/10'}`}
                  />
                  <div
                    className={`absolute -top-5 left-0 text-[10px] px-1.5 py-0.5 rounded text-white font-medium ${p.critical ? 'bg-destructive' : 'bg-emerald-500'}`}
                  >
                    {p.id} {p.label} {p.confidence}%
                  </div>
                  {p.zone && (
                    <div className="absolute -bottom-5 left-0 text-[10px] px-1.5 py-0.5 rounded bg-black/60 text-white border border-white/20">
                      {p.zone}
                    </div>
                  )}
                </div>
              ))}
              <div className="absolute top-3 left-3 z-20 px-2 py-1 rounded-md bg-primary/20 text-primary text-xs border border-primary/40">
                Now Playing: {currentClip.label}
              </div>
              <div className="absolute bottom-3 left-3 z-20 px-2 py-1 rounded-md bg-black/45 text-white text-xs border border-white/20">
                Readings: {readings.fps} FPS | {readings.latency} ms | {readings.avgConfidence}% avg
              </div>
              <div className="absolute bottom-3 right-3 z-20 px-2 py-1 rounded-md bg-black/45 text-white text-xs border border-white/20">
                Sensitivity: {sensitivity}%
              </div>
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
                <span className="font-medium">Assets Playlist (1 clip)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mode</span>
                <span className="font-medium">Live Stream Preview</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Predictions</span>
                <span className="font-medium">{predictions.length} people detected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Inference FPS</span>
                <span className="font-medium">{readings.fps}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Latency</span>
                <span className="font-medium">{readings.latency} ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Motion Level</span>
                <span className={`font-medium ${readings.motionLevel === 'High' ? 'text-destructive' : readings.motionLevel === 'Medium' ? 'text-warning' : 'text-success'}`}>
                  {readings.motionLevel}
                </span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Detection Sensitivity</span>
                  <span className="font-medium">{sensitivity}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={90}
                  value={sensitivity}
                  onChange={(e) => setSensitivity(Number(e.target.value))}
                  className="w-full accent-primary"
                />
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
