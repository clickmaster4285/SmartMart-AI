import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import clip0 from '@/assets/taged.mp4';
import clip1 from '@/assets/2.mp4';

interface DetectionZone {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  color: string;
}

export default function AIComputerVisionPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [confidenceThreshold, setConfidenceThreshold] = useState([70]);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [showZones, setShowZones] = useState(true);
  const [useLiveCamera, setUseLiveCamera] = useState(false);
  const [hasCamera, setHasCamera] = useState(false);
  const [clipIndex, setClipIndex] = useState(0);
  const animRef = useRef<number>(0);
  const clips = [
    { src: clip0, label: 'taged.mp4' },
    { src: clip1, label: '2.mp4' },
  ];
  const currentClip = clips[clipIndex];

  const zones: DetectionZone[] = [
    { id: 'z1', x: 50, y: 60, w: 200, h: 150, label: 'Entrance Zone', color: 'hsla(217, 91%, 60%, 0.3)' },
    { id: 'z2', x: 400, y: 100, w: 250, h: 200, label: 'High-Value Area', color: 'hsla(0, 84%, 60%, 0.3)' },
    { id: 'z3', x: 150, y: 280, w: 300, h: 100, label: 'Checkout Zone', color: 'hsla(142, 71%, 45%, 0.3)' },
  ];

  const detections = [
    { id: 1, class: 'Person', confidence: 94, x: 120, y: 80, w: 55, h: 130 },
    { id: 2, class: 'Person', confidence: 87, x: 320, y: 120, w: 50, h: 120 },
    { id: 3, class: 'Bag', confidence: 78, x: 450, y: 200, w: 40, h: 35 },
    { id: 4, class: 'Person', confidence: 91, x: 550, y: 150, w: 60, h: 135 },
    { id: 5, class: 'Suspicious', confidence: 82, x: 200, y: 180, w: 55, h: 130 },
  ];

  useEffect(() => {
    let stream: MediaStream | null = null;
    const v = videoRef.current;
    if (!v) return;

    const start = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        v.srcObject = stream;
        await v.play();
        setHasCamera(true);
      } catch {
        setHasCamera(false);
      }
    };

    if (useLiveCamera) start();
    else {
      setHasCamera(false);
      v.srcObject = null;
    }

    return () => {
      if (stream) stream.getTracks().forEach((t) => t.stop());
      if (v.srcObject) v.srcObject = null;
    };
  }, [useLiveCamera]);

  useEffect(() => {
    if (!useLiveCamera) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const v = videoRef.current;

    const draw = () => {
      const t = Date.now() / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background: webcam if available; otherwise local demo video; fallback to simulated
      if (useLiveCamera && hasCamera && v && v.readyState >= 2) {
        ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
        // Subtle darken for readability
        ctx.fillStyle = 'hsla(220, 20%, 8%, 0.35)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = `hsl(220, 20%, ${7 + Math.sin(t * 0.5) * 1}%)`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Grid
      ctx.strokeStyle = 'hsla(217, 91%, 60%, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

      // Activity Zones
      if (showZones) {
        zones.forEach((zone) => {
          ctx.fillStyle = zone.color;
          ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
          ctx.strokeStyle = zone.color.replace('0.3', '0.7');
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
          ctx.setLineDash([]);
          ctx.fillStyle = 'hsla(0, 0%, 100%, 0.7)';
          ctx.font = '10px Inter';
          ctx.fillText(zone.label, zone.x + 4, zone.y + 12);
        });
      }

      // Heatmap
      if (showHeatmap) {
        const spots = [[200, 150, 100], [450, 200, 120], [350, 300, 80]];
        spots.forEach(([cx, cy, r]) => {
          const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
          grad.addColorStop(0, 'hsla(0, 100%, 50%, 0.12)');
          grad.addColorStop(0.4, 'hsla(38, 100%, 50%, 0.06)');
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        });
      }

      // Bounding Boxes
      if (showBoundingBoxes) {
        detections.forEach((d) => {
          if (d.confidence < confidenceThreshold[0]) return;

          // Animate position slightly
          const ox = Math.sin(t * 1.5 + d.id) * 3;
          const oy = Math.cos(t * 1.2 + d.id) * 2;
          const x = d.x + ox;
          const y = d.y + oy;

          const isSuspicious = d.class === 'Suspicious';
          const color = isSuspicious ? 'hsla(0, 84%, 60%, 0.9)' : d.class === 'Bag' ? 'hsla(38, 92%, 50%, 0.8)' : 'hsla(142, 71%, 45%, 0.7)';
          const bgColor = isSuspicious ? 'hsla(0, 84%, 60%, 0.1)' : 'hsla(142, 71%, 45%, 0.05)';

          ctx.fillStyle = bgColor;
          ctx.fillRect(x, y, d.w, d.h);

          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, d.w, d.h);

          // Corners
          const cl = 8;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x, y + cl); ctx.lineTo(x, y); ctx.lineTo(x + cl, y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x + d.w - cl, y); ctx.lineTo(x + d.w, y); ctx.lineTo(x + d.w, y + cl); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x, y + d.h - cl); ctx.lineTo(x, y + d.h); ctx.lineTo(x + cl, y + d.h); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x + d.w - cl, y + d.h); ctx.lineTo(x + d.w, y + d.h); ctx.lineTo(x + d.w, y + d.h - cl); ctx.stroke();

          // Label
          const label = `${d.class} ${d.confidence}%`;
          ctx.font = 'bold 10px Inter';
          const tw = ctx.measureText(label).width;
          ctx.fillStyle = color;
          ctx.fillRect(x, y - 16, tw + 8, 15);
          ctx.fillStyle = '#fff';
          ctx.fillText(label, x + 4, y - 4);

          // Crosshair for suspicious
          if (isSuspicious) {
            ctx.strokeStyle = `hsla(0, 84%, 60%, ${0.3 + Math.sin(t * 4) * 0.3})`;
            ctx.lineWidth = 1;
            const cx = x + d.w / 2, cy = y + d.h / 2;
            ctx.beginPath(); ctx.moveTo(cx - 15, cy); ctx.lineTo(cx + 15, cy); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx, cy - 15); ctx.lineTo(cx, cy + 15); ctx.stroke();
            ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.stroke();
          }
        });
      }

      // HUD
      ctx.fillStyle = 'hsla(0, 0%, 100%, 0.7)';
      ctx.font = '11px Inter';
      ctx.fillText(`CV Engine Active | Threshold: ${confidenceThreshold[0]}% | Objects: ${detections.filter((d) => d.confidence >= confidenceThreshold[0]).length}`, 10, 20);
      ctx.fillText(new Date().toLocaleTimeString(), canvas.width - 75, 20);
      if (!hasCamera) {
        ctx.fillStyle = 'hsla(38, 92%, 50%, 0.9)';
        ctx.font = '10px Inter';
        ctx.fillText('Demo feed (no camera permission)', 10, 38);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [confidenceThreshold, showHeatmap, showBoundingBoxes, showZones, useLiveCamera, hasCamera]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2"><Eye className="w-6 h-6 text-primary" /> AI Computer Vision</h1>
        <p className="text-sm text-muted-foreground">Object detection, tracking & activity zone analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <div className="glass-card overflow-hidden">
            {useLiveCamera ? (
              <>
                {/* Hidden webcam stream for canvas background */}
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="hidden"
                  controls={false}
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                />
                <canvas ref={canvasRef} width={720} height={420} className="w-full" />
              </>
            ) : (
              <video
                className="w-full aspect-[12/7] object-cover"
                src={currentClip.src}
                autoPlay
                muted
                playsInline
                controls={false}
                preload="auto"
                controlsList="nodownload noremoteplayback noplaybackrate"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
                onEnded={() => setClipIndex((i) => (i + 1) % clips.length)}
              />
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3">⚙️ CV Controls</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-medium flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-primary" /> Live Video Feed
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {useLiveCamera && hasCamera ? 'Using webcam (demo)' : useLiveCamera ? 'No camera permission (overlay still runs)' : `Playing assets playlist: ${currentClip.label}`}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => setUseLiveCamera((p) => !p)}>
                  {useLiveCamera ? 'Disable' : 'Enable'}
                </Button>
              </div>
              {!useLiveCamera && (
                <div className="text-[11px] px-2 py-1 rounded-md border border-primary/30 bg-primary/10 text-primary">
                  Now Playing: {currentClip.label}
                </div>
              )}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-muted-foreground">Confidence Threshold</span>
                  <span className="font-medium">{confidenceThreshold[0]}%</span>
                </div>
                <Slider value={confidenceThreshold} onValueChange={setConfidenceThreshold} min={30} max={99} step={5} />
              </div>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs">Bounding Boxes</span>
                <input type="checkbox" checked={showBoundingBoxes} onChange={(e) => setShowBoundingBoxes(e.target.checked)} className="accent-primary" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs">Heatmap Overlay</span>
                <input type="checkbox" checked={showHeatmap} onChange={(e) => setShowHeatmap(e.target.checked)} className="accent-primary" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs">Activity Zones</span>
                <input type="checkbox" checked={showZones} onChange={(e) => setShowZones(e.target.checked)} className="accent-primary" />
              </label>
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3">🎯 Live Detections</h3>
            <div className="space-y-2">
              {detections.filter((d) => d.confidence >= confidenceThreshold[0]).map((d) => (
                <div key={d.id} className={`p-2 rounded-lg text-xs border ${d.class === 'Suspicious' ? 'bg-destructive/5 border-destructive/20' : 'bg-secondary/50 border-border/50'}`}>
                  <div className="flex justify-between">
                    <span className="font-medium">{d.class}</span>
                    <span className={d.confidence >= 90 ? 'text-success' : 'text-warning'}>{d.confidence}%</span>
                  </div>
                  <span className="text-muted-foreground">Pos: ({d.x}, {d.y})</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold mb-3">📊 Zone Activity</h3>
            <div className="space-y-2">
              {zones.map((z) => (
                <div key={z.id} className="flex items-center justify-between text-xs p-2 bg-secondary/50 rounded-lg">
                  <span>{z.label}</span>
                  <span className="font-medium">{Math.floor(Math.random() * 20 + 5)} events</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
