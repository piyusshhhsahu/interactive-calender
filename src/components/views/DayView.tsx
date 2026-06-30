import { useCalendarStore } from '../../store/useCalendarStore';
import { format, isToday } from 'date-fns';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export function DayView() {
  const { selectedDate, events } = useCalendarStore();
  const currentDate = new Date(selectedDate);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex flex-col h-full bg-card/60 backdrop-blur-md border border-border/50 shadow-sm rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex border-b border-border/50 bg-secondary/20 ml-16">
        <div className="flex-1 py-3 text-center border-l border-border/50">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {format(currentDate, 'EEEE')}
          </div>
          <div className={clsx(
            "w-10 h-10 mx-auto mt-2 flex items-center justify-center rounded-full text-xl font-medium",
            isToday(currentDate) ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground"
          )}>
            {format(currentDate, 'd')}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex">
        {/* Time labels */}
        <div className="w-16 flex flex-col border-r border-border/50 bg-background/50 sticky left-0 z-10">
          {hours.map(hour => (
            <div key={hour} className="h-16 border-b border-border/30 text-xs text-muted-foreground text-right pr-2 py-1">
              {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
            </div>
          ))}
        </div>
        
        {/* Day Column */}
        <div className="flex-1 relative">
          {hours.map(hour => (
            <div key={hour} className="h-16 border-b border-border/30 hover:bg-secondary/10 cursor-pointer" />
          ))}
          
          {/* Events */}
          {events.filter(e => new Date(e.startDate).getDate() === currentDate.getDate() && new Date(e.startDate).getMonth() === currentDate.getMonth()).map(event => {
            const eDate = new Date(event.startDate);
            const eEndDate = new Date(event.endDate);
            const top = (eDate.getHours() * 64) + (eDate.getMinutes() / 60 * 64);
            const duration = (eEndDate.getTime() - eDate.getTime()) / (1000 * 60 * 60);
            const height = Math.max(duration * 64, 20);
            
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                layoutId={`event-${event.id}`}
                key={event.id}
                className="absolute left-2 right-4 rounded-md p-3 text-sm font-medium border overflow-hidden shadow-sm backdrop-blur-sm cursor-pointer hover:z-20"
                style={{
                  top: `${top}px`,
                  height: `${height}px`,
                  backgroundColor: `${event.color}25`,
                  color: event.color,
                  borderColor: `${event.color}40`,
                  zIndex: 10
                }}
              >
                <div className="font-semibold">{event.title}</div>
                <div className="text-xs opacity-80 mt-1">
                  {format(eDate, 'h:mm a')} - {format(eEndDate, 'h:mm a')}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
