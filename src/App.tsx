import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "@/components/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import POSPage from "@/pages/POSPage";
import InventoryPage from "@/pages/InventoryPage";
import CustomersPage from "@/pages/CustomersPage";
import SurveillancePage from "@/pages/SurveillancePage";
import AlertsPage from "@/pages/AlertsPage";
import SettingsPage from "@/pages/SettingsPage";
import AIDashboardPage from "@/pages/ai/AIDashboardPage";
import AIModelsPage from "@/pages/ai/AIModelsPage";
import AIComputerVisionPage from "@/pages/ai/AIComputerVisionPage";
import AIRulesPage from "@/pages/ai/AIRulesPage";
import AIIncidentsPage from "@/pages/ai/AIIncidentsPage";
import AIDatabasesPage from "@/pages/ai/AIDatabasesPage";
import AIMonitoringAlertsPage from "@/pages/ai/AIMonitoringAlertsPage";
import AIAnalyticsPage from "@/pages/ai/AIAnalyticsPage";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { useStore } from "@/store";

const queryClient = new QueryClient();

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { settings } = useStore();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings.theme]);
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/pos" element={<POSPage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/customers" element={<CustomersPage />} />
              <Route path="/surveillance" element={<SurveillancePage />} />
              <Route path="/alerts" element={<AlertsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              {/* AI Module Routes */}
              <Route path="/ai/dashboard" element={<AIDashboardPage />} />
              <Route path="/ai/models" element={<AIModelsPage />} />
              <Route path="/ai/computer-vision" element={<AIComputerVisionPage />} />
              <Route path="/ai/surveillance" element={<SurveillancePage />} />
              <Route path="/ai/rules" element={<AIRulesPage />} />
              <Route path="/ai/incidents" element={<AIIncidentsPage />} />
              <Route path="/ai/databases" element={<AIDatabasesPage />} />
              <Route path="/ai/alerts" element={<AIMonitoringAlertsPage />} />
              <Route path="/ai/analytics" element={<AIAnalyticsPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
