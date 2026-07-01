import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon, Clock, AlignLeft, Tag } from 'lucide-react';
import { useCalendarStore } from '../../store/useCalendarStore';
import { format } from 'date-fns';
import type { EventCategory, EventPriority } from '../../types/calendar';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EventModal({ isOpen, onClose }: EventModalProps) {
  const { addEvent, selectedDate } = useCalendarStore();
  
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(format(new Date(selectedDate), 'yyyy-MM-dd'));
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [description, setDescription] = useState('');
  const [category] = useState<EventCategory>('Work');
  const [color, setColor] = useState('#aa3bff');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const startDateTime = new Date(`${date}T${startTime}`);
    const endDateTime = new Date(`${date}T${endTime}`);

    addEvent({
      title,
      description,
      startDate: startDateTime.toISOString(),
      endDate: endDateTime.toISOString(),
      allDay: false,
      category,
      priority: 'Medium' as EventPriority,
      color,
      completed: false,
    });
    
    // Reset and close
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 40 }}
            transition={{ type: "spring", damping: 15, stiffness: 300, bounce: 0.6 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-card border border-border shadow-2xl rounded-2xl z-50 overflow-hidden"
          >
            <div className="flex justify-between items-center p-4 border-b border-border/50 bg-secondary/30">
              <h2 className="text-lg font-semibold">New Event</h2>
              <button onClick={onClose} className="p-1.5 rounded-full hover:bg-background/80 transition-colors text-muted-foreground">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <input
                type="text"
                placeholder="Event title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xl font-semibold bg-transparent border-none outline-none placeholder:text-muted-foreground/50 pb-2"
                autoFocus
                required
              />

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CalendarIcon className="text-muted-foreground" size={18} />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="flex-1 bg-secondary/30 border border-transparent focus:bg-background focus:border-primary/50 rounded-lg px-3 py-2 text-sm outline-none transition-all"
                  />
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="text-muted-foreground" size={18} />
                  <div className="flex flex-1 items-center gap-2">
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="flex-1 bg-secondary/30 border border-transparent focus:bg-background focus:border-primary/50 rounded-lg px-3 py-2 text-sm outline-none transition-all"
                    />
                    <span className="text-muted-foreground text-sm">to</span>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="flex-1 bg-secondary/30 border border-transparent focus:bg-background focus:border-primary/50 rounded-lg px-3 py-2 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <AlignLeft className="text-muted-foreground mt-2" size={18} />
                  <textarea
                    placeholder="Add description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="flex-1 bg-secondary/30 border border-transparent focus:bg-background focus:border-primary/50 rounded-lg px-3 py-2 text-sm outline-none transition-all resize-none h-20 custom-scrollbar"
                  />
                </div>
                
                <div className="flex items-center gap-3 pt-2">
                  <Tag className="text-muted-foreground" size={18} />
                  <div className="flex gap-2">
                    {['#aa3bff', '#3b82f6', '#ef4444', '#10b981', '#f59e0b'].map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-offset-2 ring-offset-card' : 'hover:scale-110'}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
                >
                  Save Event
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
