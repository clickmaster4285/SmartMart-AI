import { useCallback, useEffect, useRef } from 'react';
import { useStore } from '@/store';
import type { Alert, AlertSeverity } from '@/types';

const suspiciousMessages = [
  'Loitering detected near exit',
  'Rapid movement in aisle 3',
  'Unattended bag detected',
  'Multiple items concealed',
  'Unusual activity at checkout',
  'Person lingering near high-value items',
  'Possible shoplifting behavior',
  'Unauthorized access attempt',
];

const severities: AlertSeverity[] = ['low', 'medium', 'high', 'critical'];

export function useAISimulation() {
  const { addAlert, settings } = useStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const generateAlert = useCallback(() => {
    const shouldAlert = Math.random() * 100 < settings.aiSensitivity / 3;
    if (!shouldAlert) return;

    const severity = severities[Math.floor(Math.random() * severities.length)];
    const confidence = 50 + Math.floor(Math.random() * 50);
    const cameraId = `cam${Math.floor(Math.random() * 3) + 1}`;

    const alert: Alert = {
      id: `alert-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'ai_detection',
      message: suspiciousMessages[Math.floor(Math.random() * suspiciousMessages.length)],
      severity,
      cameraId,
      timestamp: new Date().toISOString(),
      status: 'active',
      confidence,
    };

    addAlert(alert);
  }, [addAlert, settings.aiSensitivity]);

  useEffect(() => {
    intervalRef.current = setInterval(generateAlert, 8000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [generateAlert]);

  return { generateAlert };
}
