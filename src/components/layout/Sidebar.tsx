import { Calendar as CalendarIcon, Clock, Settings, LayoutDashboard, CalendarDays } from 'lucide-react';
import { useCalendarStore } from '../../store/useCalendarStore';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { SettingsPanel } from './SettingsPanel';
import { AnalogClock } from '../widgets/AnalogClock';

export function Sidebar() {
  const { currentView, setCurrentView } = useCalendarStore();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
    { name: 'Month', icon: CalendarIcon, view: 'month' },
    { name: 'Week', icon: CalendarDays, view: 'week' },
    { name: 'Day', icon: Clock, view: 'day' },
    { name: 'Agenda', icon: CalendarDays, view: 'agenda' },
  ];

  return (
    <>
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 glass border-r h-full hidden md:flex flex-col p-4 space-y-8 z-10"
      >
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
            <CalendarIcon size={20} />
          </div>
          <span className="font-semibold text-lg tracking-tight">Calendar</span>
        </div>

        <nav className="flex-1 space-y-1">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
            Views
          </div>
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.name}
                onClick={() => setCurrentView(item.view as any)}
                className={clsx(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                )}
              >
                <item.icon size={18} className={clsx(isActive && 'text-primary')} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-border/50 space-y-4">
          <AnalogClock />
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all duration-200"
          >
            <Settings size={18} />
            Settings
          </button>
        </div>
      </motion.aside>
      
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}
