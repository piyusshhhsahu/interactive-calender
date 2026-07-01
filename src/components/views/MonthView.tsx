import { useCalendarStore } from '../../store/useCalendarStore';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  format, 
  isSameMonth, 
  isToday 
} from 'date-fns';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { getHolidayForDate } from '../../constants/holidays';

// Helper components for DnD
function DroppableDay({ id, children, className }: { id: string, children: React.ReactNode, className: string }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className={clsx(className, isOver && "bg-primary/10 ring-2 ring-primary ring-inset")}>
      {children}
    </div>
  );
}

function DraggableEvent({ event, children }: { event: any, children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: event.id,
    data: { event }
  });
  
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 50,
  } : undefined;

  return (
    <motion.div 
      layoutId={`event-${event.id}`}
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes}
      className={clsx("cursor-grab active:cursor-grabbing", isDragging && "opacity-50")}
    >
      {children}
    </motion.div>
  );
}

export function MonthView() {
  const { selectedDate, events, updateEvent } = useCalendarStore();
  const currentDate = new Date(selectedDate);
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sunday as start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const dateFormat = 'd';
  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.02 }
    }
  };

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;
    
    const eventId = active.id as string;
    const targetDateStr = over.id as string;
    
    const event = events.find(ev => ev.id === eventId);
    if (!event) return;

    // Calculate new start and end dates based on the drop target
    const oldStart = new Date(event.startDate);
    const oldEnd = new Date(event.endDate);
    const duration = oldEnd.getTime() - oldStart.getTime();

    const newStart = new Date(targetDateStr);
    newStart.setHours(oldStart.getHours(), oldStart.getMinutes(), oldStart.getSeconds());
    
    const newEnd = new Date(newStart.getTime() + duration);

    updateEvent(eventId, {
      startDate: newStart.toISOString(),
      endDate: newEnd.toISOString()
    });
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex flex-col h-full bg-card/60 backdrop-blur-md border border-border/50 shadow-sm rounded-xl overflow-hidden">
        <div className="flex-1 overflow-x-auto custom-scrollbar">
          <div className="min-w-[700px] h-full flex flex-col">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 border-b border-border/50 bg-secondary/20">
              {weekDays.map((day) => (
                <div key={day} className="py-2 text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex-1 grid grid-cols-7 grid-rows-5 lg:grid-rows-auto"
            >
        {days.map((day, i) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isCurrentDay = isToday(day);
          const holidayName = getHolidayForDate(day);
          
          // Get events for this day
          const dayEvents = events.filter(e => {
            const eDate = new Date(e.startDate);
            return eDate.getDate() === day.getDate() && 
                   eDate.getMonth() === day.getMonth() && 
                   eDate.getFullYear() === day.getFullYear();
          });

          return (
            <DroppableDay 
              id={day.toISOString()}
              key={day.toString()} 
              className={clsx(
                "min-h-[100px] border-r border-b border-border/30 p-1 flex flex-col transition-colors cursor-pointer",
                !isCurrentMonth ? "bg-secondary/5 text-muted-foreground/50" : "hover:bg-secondary/10",
                i % 7 === 6 && "border-r-0"
              )}
            >
              <div className="flex flex-col items-end p-1">
                <span className={clsx(
                  "w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium",
                  isCurrentDay ? "bg-primary text-primary-foreground shadow-sm" : 
                  !isCurrentMonth ? "text-muted-foreground/50" : "text-foreground hover:bg-secondary"
                )}>
                  {format(day, dateFormat)}
                </span>
                {holidayName && (
                  <span className="text-[10px] font-semibold text-rose-500 mt-0.5 px-1 truncate max-w-full text-right bg-rose-500/10 rounded-sm">
                    {holidayName}
                  </span>
                )}
              </div>
              
              <div className="flex-1 overflow-y-auto mt-1 space-y-1 px-1 custom-scrollbar">
                {dayEvents.slice(0, 3).map(event => (
                  <DraggableEvent key={event.id} event={event}>
                    <div 
                      className="text-xs px-2 py-1 rounded-md truncate font-medium border"
                      style={{ 
                        backgroundColor: `${event.color}15`,
                        color: event.color,
                        borderColor: `${event.color}30`
                      }}
                    >
                      {event.title}
                    </div>
                  </DraggableEvent>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-muted-foreground font-medium pl-1">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </DroppableDay>
          );
        })}
            </motion.div>
          </div>
        </div>
      </div>
    </DndContext>
  );
}
