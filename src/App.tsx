import { MainLayout } from './components/layout/MainLayout';
import { useCalendarStore } from './store/useCalendarStore';
import { useEffect } from 'react';
import { CalendarContainer } from './components/views/CalendarContainer';

function App() {
  const { settings } = useCalendarStore();

  useEffect(() => {
    // Apply theme
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (settings.theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(settings.theme);
    }
  }, [settings.theme]);

  return (
    <MainLayout>
      <CalendarContainer />
    </MainLayout>
  );
}

export default App;
