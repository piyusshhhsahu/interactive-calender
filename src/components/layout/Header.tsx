import { ChevronLeft, ChevronRight, Search, Bell } from 'lucide-react';
import { useCalendarStore } from '../../store/useCalendarStore';
import { format, addMonths, subMonths } from 'date-fns';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HOLIDAYS } from '../../constants/holidays';

export function Header() {
  const { selectedDate, setSelectedDate, setCurrentView, events } = useCalendarStore();
  const dateObj = new Date(selectedDate);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    const results: Array<{ title: string; date: Date; type: string }> = [];

    // Search in user events
    events.forEach(event => {
      if (event.title.toLowerCase().includes(query) || event.description?.toLowerCase().includes(query)) {
        results.push({
          title: event.title,
          date: new Date(event.startDate),
          type: 'Event'
        });
      }
    });

    // Search in holidays (for current year)
    const currentYear = new Date().getFullYear();
    HOLIDAYS.forEach(holiday => {
      if (holiday.name.toLowerCase().includes(query)) {
        const holidayDate = new Date(currentYear, holiday.month - 1, holiday.day);
        results.push({
          title: holiday.name,
          date: holidayDate,
          type: 'Holiday'
        });
      }
    });

    return results.slice(0, 10); // Limit to 10 results
  }, [searchQuery, events]);

  const handleResultClick = (date: Date) => {
    setSelectedDate(date.toISOString());
    setCurrentView('day');
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const handlePrev = () => {
    setSelectedDate(subMonths(dateObj, 1).toISOString());
  };

  const handleNext = () => {
    setSelectedDate(addMonths(dateObj, 1).toISOString());
  };

  const handleToday = () => {
    setSelectedDate(new Date().toISOString());
  };

  return (
    <header className="h-16 border-b glass flex items-center justify-between px-4 md:px-6 z-10 sticky top-0">
      <div className="flex items-center gap-2 md:gap-6">
        <div className="flex items-center gap-2 md:gap-4">
          <h2 className="text-lg md:text-xl font-semibold w-auto md:w-40 truncate">
            {format(dateObj, 'MMM yyyy')}
          </h2>
          <div className="flex items-center gap-1 bg-secondary/30 rounded-lg p-1">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-md hover:bg-background/80 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleToday}
              className="hidden sm:block px-3 py-1.5 text-sm font-medium rounded-md hover:bg-background/80 transition-colors"
            >
              Today
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-md hover:bg-background/80 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block z-50">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <input
            type="text"
            placeholder="Search events... (Ctrl+F)"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            className="w-64 pl-9 pr-4 py-2 bg-secondary/30 border-transparent focus:bg-background border focus:border-primary/30 rounded-full text-sm outline-none transition-all duration-200"
          />
          
          {/* Search Results Dropdown */}
          <AnimatePresence>
            {isSearchOpen && searchQuery.length > 0 && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsSearchOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 w-80 right-0 glass border border-border/50 rounded-xl shadow-xl overflow-hidden z-50 flex flex-col max-h-[400px]"
                >
                  <div className="p-2 text-xs font-semibold text-muted-foreground bg-secondary/20 border-b border-border/50 uppercase tracking-wider">
                    Search Results
                  </div>
                  <div className="overflow-y-auto custom-scrollbar p-2 space-y-1">
                    {searchResults.length === 0 ? (
                      <div className="p-4 text-center text-sm text-muted-foreground">
                        No results found for "{searchQuery}"
                      </div>
                    ) : (
                      searchResults.map((result, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleResultClick(result.date)}
                          className="w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{result.title}</span>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                              {result.type}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {format(result.date, 'MMMM do, yyyy')}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
        <button className="p-2 rounded-full hover:bg-secondary/50 text-muted-foreground transition-colors relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full ring-2 ring-background"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-blue-500 text-white flex items-center justify-center text-sm font-semibold shadow-sm cursor-pointer hover:opacity-90 transition-opacity">
          JD
        </div>
      </div>
    </header>
  );
}
