import { useCalendarStore } from '../../store/useCalendarStore';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

export function AgendaView() {
  const { events } = useCalendarStore();

  // Sort events by date
  const sortedEvents = [...events].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  
  // Group by date
  const groupedEvents = sortedEvents.reduce((acc, event) => {
    const dateStr = format(new Date(event.startDate), 'yyyy-MM-dd');
    if (!acc[dateStr]) acc[dateStr] = [];
    acc[dateStr].push(event);
    return acc;
  }, {} as Record<string, typeof events>);

  return (
    <div className="flex flex-col h-full bg-card/60 backdrop-blur-md border border-border/50 shadow-sm rounded-xl overflow-hidden p-6">
      <h2 className="text-2xl font-semibold mb-6">Upcoming Agenda</h2>
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-8">
        {Object.keys(groupedEvents).length === 0 ? (
          <div className="text-center text-muted-foreground mt-20">
            No upcoming events found.
          </div>
        ) : (
          Object.keys(groupedEvents).map(dateStr => {
            const date = new Date(dateStr);
            return (
              <div key={dateStr} className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-foreground">
                    {format(date, 'dd')}
                  </div>
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      {format(date, 'EEEE')}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {format(date, 'MMMM yyyy')}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3 pl-12 border-l-2 border-border/50 ml-4 relative">
                  <div className="absolute top-0 -left-1.5 w-3 h-3 rounded-full bg-border" />
                  
                  {groupedEvents[dateStr].map((event, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileHover={{ scale: 1.01, x: 4 }}
                      transition={{ delay: i * 0.05 }}
                      key={event.id}
                      className="glass-card p-4 rounded-xl cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: event.color }} />
                      <div className="flex justify-between items-start pl-2">
                        <div>
                          <h4 className="font-semibold text-lg">{event.title}</h4>
                          {event.description && (
                            <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{event.description}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium" style={{ color: event.color }}>
                            {format(new Date(event.startDate), 'h:mm a')}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            to {format(new Date(event.endDate), 'h:mm a')}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
