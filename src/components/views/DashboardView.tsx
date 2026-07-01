import { useCalendarStore } from '../../store/useCalendarStore';
import { isToday, isThisWeek, parseISO } from 'date-fns';
import { CalendarDays, CheckCircle2, Clock, Calendar as CalendarIcon, CheckSquare, Square } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useState } from 'react';
import { MagicSuggestions } from '../widgets/MagicSuggestions';

export function DashboardView() {
  const { events } = useCalendarStore();
  
  const todayEvents = events.filter(e => {
    try {
      if (!e.startDate) return false;
      return isToday(parseISO(e.startDate));
    } catch { return false; }
  });
  const weekEvents = events.filter(e => {
    try {
      if (!e.startDate) return false;
      return isThisWeek(parseISO(e.startDate));
    } catch { return false; }
  });

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Review PRs', completed: false },
    { id: 2, title: 'Update dependencies', completed: false },
    { id: 3, title: 'Write documentation', completed: false },
  ]);

  const stats = [
    { label: "Today's Events", value: todayEvents.length, icon: CalendarIcon, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'This Week', value: weekEvents.length, icon: CalendarDays, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Pending Tasks', value: tasks.filter(t => !t.completed).length, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Completed', value: tasks.filter(t => t.completed).length, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  ];

  const handleTaskComplete = (id: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id && !t.completed) {
        // Fire confetti!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#aa3bff', '#3b82f6', '#10b981']
        });
        return { ...t, completed: true };
      }
      if (t.id === id && t.completed) {
        return { ...t, completed: false }; // Allow unchecking
      }
      return t;
    }));
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Here is a quick overview of your schedule.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
            <div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="my-2">
        <MagicSuggestions />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        <div className="glass-card rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Pending Tasks</h3>
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
            {tasks.map(task => (
              <motion.div 
                key={task.id} 
                layout
                className="p-3 rounded-lg border border-border/50 flex items-center gap-3 bg-secondary/20 cursor-pointer hover:bg-secondary/40 transition-colors"
                onClick={() => handleTaskComplete(task.id)}
              >
                <div className={task.completed ? 'text-emerald-500' : 'text-muted-foreground'}>
                  {task.completed ? <CheckSquare size={20} /> : <Square size={20} />}
                </div>
                <div className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                  {task.title}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-blue-500/10" />
          <div className="relative z-10 text-center">
            <h3 className="text-2xl font-bold mb-2">Weekly Progress</h3>
            <div className="w-48 h-48 flex items-center justify-center mx-auto my-6 relative">
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 192 192">
                {/* Background Track */}
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-primary/20"
                />
                {/* Progress Circle */}
                <motion.circle
                  initial={{ strokeDashoffset: 527 }}
                  animate={{ strokeDashoffset: 180 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                  cx="96"
                  cy="96"
                  r="84"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-primary"
                  strokeDasharray="527"
                  strokeLinecap="round"
                />
              </svg>
              <div className="text-4xl font-bold relative z-10">65%</div>
            </div>
            <p className="text-muted-foreground">You are doing great this week!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
