export type EventCategory = 'Personal' | 'Work' | 'Meeting' | 'Birthday' | 'Study' | 'Exam' | 'Other';
export type EventPriority = 'Low' | 'Medium' | 'High';

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: string; // ISO string
  endDate: string; // ISO string
  allDay: boolean;
  category: EventCategory;
  priority: EventPriority;
  color: string;
  location?: string;
  notes?: string;
  guests?: string[];
  reminder?: number; // Minutes before
  completed?: boolean;
}

export type ViewType = 'dashboard' | 'month' | 'week' | 'day' | 'agenda';

export interface CalendarSettings {
  theme: 'light' | 'dark' | 'system';
  accentColor: string;
  startDayOfWeek: 0 | 1; // 0 = Sunday, 1 = Monday
  use24HourFormat: boolean;
}

export interface CalendarState {
  events: CalendarEvent[];
  selectedDate: string; // ISO string for the currently viewed date
  currentView: ViewType;
  settings: CalendarSettings;
  
  // Actions
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (id: string, event: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  duplicateEvent: (id: string) => void;
  
  setSelectedDate: (date: string) => void;
  setCurrentView: (view: ViewType) => void;
  updateSettings: (settings: Partial<CalendarSettings>) => void;
}
