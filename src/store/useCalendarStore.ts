import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CalendarState } from '../types/calendar';

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set) => ({
      events: [],
      selectedDate: new Date().toISOString(),
      currentView: 'month',
      settings: {
        theme: 'system',
        accentColor: '#aa3bff',
        startDayOfWeek: 0,
        use24HourFormat: false,
      },

      addEvent: (event) =>
        set((state) => ({
          events: [
            ...state.events,
            { ...event, id: crypto.randomUUID() },
          ],
        })),

      updateEvent: (id, updatedEvent) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === id ? { ...event, ...updatedEvent } : event
          ),
        })),

      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),

      duplicateEvent: (id) =>
        set((state) => {
          const eventToDuplicate = state.events.find((e) => e.id === id);
          if (!eventToDuplicate) return state;
          
          return {
            events: [
              ...state.events,
              { ...eventToDuplicate, id: crypto.randomUUID(), title: `${eventToDuplicate.title} (Copy)` },
            ],
          };
        }),

      setSelectedDate: (date) => set({ selectedDate: date }),
      
      setCurrentView: (view) => set({ currentView: view }),
      
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
    }),
    {
      name: 'calendar-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({
        events: state.events,
        settings: state.settings,
        // We do NOT persist selectedDate or currentView so the app resets to Today and Dashboard on refresh.
      }),
    }
  )
);
