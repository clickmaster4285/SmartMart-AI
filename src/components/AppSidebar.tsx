import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import {
  ShoppingCart, LayoutDashboard, Package, Users, Camera, Bell,
  Settings, ChevronLeft, ChevronRight, Shield, Zap, ChevronDown,
  Brain, Eye, Cpu, BookOpen, AlertOctagon, Database, BarChart3,
  Activity, Monitor, Cog
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface NavItem {
  to: string;
  icon: React.ElementType;
  label: string;
  roles: string[];
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'cashier', 'security'] },
  { to: '/pos', icon: ShoppingCart, label: 'Point of Sale', roles: ['admin', 'cashier'] },
  { to: '/inventory', icon: Package, label: 'Inventory', roles: ['admin'] },
  { to: '/customers', icon: Users, label: 'Customers', roles: ['admin', 'cashier'] },
  {
    to: '#ai', icon: Brain, label: 'AI Monitoring & Analytics', roles: ['admin', 'security'],
    children: [
      { to: '/ai/dashboard', icon: Monitor, label: 'Dashboard', roles: ['admin', 'security'] },
      { to: '/ai/models', icon: Cpu, label: 'AI Models', roles: ['admin', 'security'] },
      { to: '/ai/computer-vision', icon: Eye, label: 'AI Computer Vision', roles: ['admin', 'security'] },
      { to: '/ai/surveillance', icon: Camera, label: 'AI Surveillance & Monitoring', roles: ['admin', 'security'] },
      { to: '/ai/rules', icon: Cog, label: 'AI Rules & Configuration', roles: ['admin'] },
      { to: '/ai/incidents', icon: AlertOctagon, label: 'AI Incident Management', roles: ['admin', 'security'] },
      { to: '/ai/databases', icon: Database, label: 'AI Databases', roles: ['admin'] },
      { to: '/ai/alerts', icon: Bell, label: 'AI Monitoring & Alerts', roles: ['admin', 'security'] },
      { to: '/ai/analytics', icon: BarChart3, label: 'AI Analytics & Insights', roles: ['admin', 'security'] },
    ],
  },
  { to: '/surveillance', icon: Camera, label: 'Live Surveillance', roles: ['admin', 'security'] },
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
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({ '#ai': true });

  const filteredNav = navItems.filter((item) => item.roles.includes(currentRole));

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isChildActive = (item: NavItem) => {
    if (!item.children) return false;
    return item.children.some((c) => location.pathname === c.to);
  };

  const renderNavItem = (item: NavItem, depth = 0) => {
    const isActive = location.pathname === item.to;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedGroups[item.to] ?? false;
    const childActive = isChildActive(item);

    if (hasChildren) {
      return (
        <div key={item.to}>
          <button
            onClick={() => {
              if (sidebarOpen) toggleGroup(item.to);
              else setSidebarOpen(true);
            }}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 w-full text-left group',
              childActive
                ? 'bg-sidebar-accent text-sidebar-primary'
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
                  className="text-sm font-medium whitespace-nowrap flex-1 truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {sidebarOpen && (
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4 flex-shrink-0 text-sidebar-foreground/50" />
              </motion.div>
            )}
          </button>
          <AnimatePresence>
            {isExpanded && sidebarOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="ml-3 pl-3 border-l border-sidebar-border/50 mt-1 space-y-0.5">
                  {item.children!.filter((c) => c.roles.includes(currentRole)).map((child) => {
                    const isChildItemActive = location.pathname === child.to;
                    return (
                      <RouterNavLink
                        key={child.to}
                        to={child.to}
                        className={cn(
                          'flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 text-sm',
                          isChildItemActive
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                        )}
                      >
                        <child.icon className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{child.label}</span>
                        {child.to === '/ai/alerts' && activeAlerts > 0 && (
                          <span className="ml-auto min-w-[18px] h-[18px] rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center px-1">
                            {activeAlerts}
                          </span>
                        )}
                      </RouterNavLink>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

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
  };

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 280 : 72 }}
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
        {filteredNav.map((item) => renderNavItem(item))}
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
