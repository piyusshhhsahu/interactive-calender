import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Plus, Check } from 'lucide-react';
import { useCalendarStore } from '../../store/useCalendarStore';

const SUGGESTIONS = [
  "How about a 30-min reading session?",
  "Time for a quick stretch and water break?",
  "Schedule a catch-up call with a friend?",
  "Plan your week ahead this evening?",
  "Take a 15-minute meditation break?",
];

export function MagicSuggestions() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [displayText, setDisplayText] = useState('');
  const [added, setAdded] = useState(false);
  const { addEvent } = useCalendarStore();

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    if (isTyping) {
      const targetText = SUGGESTIONS[currentIndex];
      if (displayText.length < targetText.length) {
        timeout = setTimeout(() => {
          setDisplayText(targetText.slice(0, displayText.length + 1));
        }, 50); // Typing speed
      } else {
        timeout = setTimeout(() => setIsTyping(false), 4000); // Wait before erasing
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 30); // Erasing speed
      } else {
        setCurrentIndex((prev) => (prev + 1) % SUGGESTIONS.length);
        setIsTyping(true);
        setAdded(false);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentIndex]);

  const handleAddSuggestion = () => {
    if (added) return;
    
    const now = new Date();
    const startDate = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour from now
    const endDate = new Date(startDate.getTime() + 30 * 60 * 1000); // 30 min duration
    
    addEvent({
      title: SUGGESTIONS[currentIndex].replace('?', ''),
      description: 'Magic suggestion added via AI assistant.',
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      allDay: false,
      category: 'Personal',
      priority: 'Medium',
      color: '#aa3bff',
      completed: false
    });
    
    setAdded(true);
  };

  return (
    <div className="glass border border-primary/20 rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden group">
      {/* Background glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-colors" />
      
      <div className="flex items-center gap-2 text-primary font-semibold text-sm">
        <Sparkles size={16} className="animate-pulse" />
        <span>Magic Suggestions</span>
      </div>
      
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-h-[40px] text-sm text-foreground/90 font-medium">
          {displayText}
          <motion.span 
            animate={{ opacity: [1, 0] }} 
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-1.5 h-4 ml-1 bg-primary align-middle"
          />
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddSuggestion}
          disabled={added || displayText.length < 5}
          className="shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.div
                key="check"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
              >
                <Check size={18} />
              </motion.div>
            ) : (
              <motion.div
                key="plus"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
              >
                <Plus size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
