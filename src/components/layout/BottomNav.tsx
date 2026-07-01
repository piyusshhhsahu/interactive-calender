import { Calendar as CalendarIcon, Clock, LayoutDashboard, CalendarDays } from 'lucide-react';
import { useCalendarStore } from '../../store/useCalendarStore';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export function BottomNav() {
  const { currentView, setCurrentView } = useCalendarStore();

  const navItems = [
    { name: 'Dash', icon: LayoutDashboard, view: 'dashboard' },
    { name: 'Month', icon: CalendarIcon, view: 'month' },
    { name: 'Week', icon: CalendarDays, view: 'week' },
    { name: 'Day', icon: Clock, view: 'day' },
    { name: 'Agenda', icon: CalendarDays, view: 'agenda' },
  ];

  return (
    <motion.nav 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass border-t border-border/50 flex items-center justify-around px-1 z-50 pb-1"
    >
      {navItems.map((item) => {
        const isActive = currentView === item.view;
        return (
          <button
            key={item.name}
            onClick={() => setCurrentView(item.view as any)}
            className={clsx(
              'flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200',
              isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <div className={clsx(
              "p-1.5 rounded-full transition-all duration-200",
              isActive ? "bg-primary/20" : "bg-transparent"
            )}>
              <item.icon size={20} />
            </div>
            <span className={clsx("text-[10px] font-medium", isActive && "font-bold")}>
              {item.name}
            </span>
          </button>
        );
      })}
    </motion.nav>
  );
}
