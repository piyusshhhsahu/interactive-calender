import { useCalendarStore } from '../../store/useCalendarStore';
import { startOfWeek, endOfWeek, eachDayOfInterval, format, isToday } from 'date-fns';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export function WeekView() {
  const { selectedDate, events } = useCalendarStore();
  const currentDate = new Date(selectedDate);
  
  const startDate = startOfWeek(currentDate, { weekStartsOn: 0 });
  const endDate = endOfWeek(currentDate, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: startDate, end: endDate });
  
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex flex-col h-full bg-card/60 backdrop-blur-md border border-border/50 shadow-sm rounded-xl overflow-hidden">
      <div className="flex-1 overflow-x-auto custom-scrollbar flex flex-col">
        <div className="min-w-[700px] h-full flex flex-col">
          {/* Header */}
      <div className="flex border-b border-border/50 bg-secondary/20 ml-16">
        {days.map((day) => {
          const isCurrentDay = isToday(day);
          return (
            <div key={day.toString()} className="flex-1 py-3 text-center border-l border-border/50 first:border-l-0">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {format(day, 'EEE')}
              </div>
              <div className={clsx(
                "w-8 h-8 mx-auto mt-1 flex items-center justify-center rounded-full text-lg font-medium",
                isCurrentDay ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground"
              )}>
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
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
        
        {/* Days */}
        <div className="flex-1 flex relative">
          {days.map(day => (
            <div key={day.toString()} className="flex-1 border-l border-border/50 first:border-l-0 relative">
              {hours.map(hour => (
                <div key={hour} className="h-16 border-b border-border/30 hover:bg-secondary/10 cursor-pointer" />
              ))}
              
              {/* Event Overlays would go here based on math */}
              {events.filter(e => new Date(e.startDate).getDate() === day.getDate() && new Date(e.startDate).getMonth() === day.getMonth()).map(event => {
                const eDate = new Date(event.startDate);
                const eEndDate = new Date(event.endDate);
                const top = (eDate.getHours() * 64) + (eDate.getMinutes() / 60 * 64);
                const duration = (eEndDate.getTime() - eDate.getTime()) / (1000 * 60 * 60);
                const height = Math.max(duration * 64, 20); // Min height 20px
                
                return (
                  <motion.div
                    layoutId={`event-${event.id}`}
                    key={event.id}
                    className="absolute left-1 right-1 rounded-md px-2 py-1 text-xs font-medium border overflow-hidden"
                    style={{
                      top: `${top}px`,
                      height: `${height}px`,
                      backgroundColor: `${event.color}15`,
                      color: event.color,
                      borderColor: `${event.color}30`,
                      zIndex: 10
                    }}
                  >
                    {event.title}
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}
