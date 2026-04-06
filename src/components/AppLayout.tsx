import { Outlet } from 'react-router-dom';
import AppSidebar from './AppSidebar';
import { useAISimulation } from '@/hooks/useAISimulation';
import { Bell } from 'lucide-react';
import { useStore } from '@/store';

export default function AppLayout() {
  useAISimulation();
  const { alerts, settings } = useStore();
  const activeAlerts = alerts.filter((a) => a.status === 'active').length;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border bg-card/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
          <h2 className="text-sm font-medium text-muted-foreground">{settings.storeName} AI POS</h2>
          <div className="flex items-center gap-4">
            {activeAlerts > 0 && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium animate-pulse-glow">
                <Bell className="w-3.5 h-3.5" />
                {activeAlerts} active alert{activeAlerts > 1 ? 's' : ''}
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
