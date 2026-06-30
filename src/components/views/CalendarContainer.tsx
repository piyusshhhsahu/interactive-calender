import { useCalendarStore } from '../../store/useCalendarStore';
import { MonthView } from './MonthView';
import { WeekView } from './WeekView';
import { DayView } from './DayView';
import { AgendaView } from './AgendaView';
import { DashboardView } from './DashboardView';

export function CalendarContainer() {
  const { currentView } = useCalendarStore();

  switch (currentView) {
    case 'dashboard':
      return <DashboardView />;
    case 'month':
      return <MonthView />;
    case 'week':
      return <WeekView />;
    case 'day':
      return <DayView />;
    case 'agenda':
      return <AgendaView />;
    default:
      return null;
  }
}
