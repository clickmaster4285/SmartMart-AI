import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import {
  ShoppingCart, LayoutDashboard, Package, Users, Camera, Bell,
  Settings, ChevronLeft, ChevronRight, Shield, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'cashier', 'security'] },
  { to: '/pos', icon: ShoppingCart, label: 'Point of Sale', roles: ['admin', 'cashier'] },
  { to: '/inventory', icon: Package, label: 'Inventory', roles: ['admin'] },
  { to: '/customers', icon: Users, label: 'Customers', roles: ['admin', 'cashier'] },
  { to: '/surveillance', icon: Camera, label: 'Surveillance', roles: ['admin', 'security'] },
  { to: '/alerts', icon: Bell, label: 'Alerts', roles: ['admin', 'security'] },
  { to: '/settings', icon: Settings, label: 'Settings', roles: ['admin'] },
];

const roleConfig = {
  admin: { label: 'Admin', color: 'bg-primary' },
  cashier: { label: 'Cashier', color: 'bg-success' },
  security: { label: 'Security', color: 'bg-warning' },
};

export default function AppSidebar() {
  const { sidebarOpen, setSidebarOpen, currentRole, setRole, alerts } = useStore();
  const location = useLocation();
  const activeAlerts = alerts.filter((a) => a.status === 'active').length;

  const filteredNav = navItems.filter((item) => item.roles.includes(currentRole));

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 260 : 72 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="h-screen bg-sidebar border-r border-sidebar-border flex flex-col sticky top-0 z-40 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="font-bold text-sidebar-accent-foreground whitespace-nowrap overflow-hidden"
              >
                SmartMart AI
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="ml-auto p-1.5 rounded-md hover:bg-sidebar-accent text-sidebar-foreground transition-colors flex-shrink-0"
        >
          {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto scrollbar-thin">
        {filteredNav.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <RouterNavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-md'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {item.to === '/alerts' && activeAlerts > 0 && (
                <span className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[20px] h-5 rounded-full bg-destructive text-destructive-foreground text-xs font-bold flex items-center justify-center px-1">
                  {activeAlerts}
                </span>
              )}
            </RouterNavLink>
          );
        })}
      </nav>

      {/* Role Switcher */}
      <div className="p-3 border-t border-sidebar-border">
        <div className={cn('flex items-center gap-2', sidebarOpen ? '' : 'justify-center')}>
          <button
            onClick={() => {
              const roles: Array<'admin' | 'cashier' | 'security'> = ['admin', 'cashier', 'security'];
              const idx = roles.indexOf(currentRole);
              setRole(roles[(idx + 1) % roles.length]);
            }}
            className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-sidebar-accent transition-colors w-full"
          >
            <Shield className="w-4 h-4 flex-shrink-0 text-sidebar-foreground" />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 min-w-0"
                >
                  <span className={cn('w-2 h-2 rounded-full', roleConfig[currentRole].color)} />
                  <span className="text-xs text-sidebar-foreground truncate">{roleConfig[currentRole].label}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
