import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCalendarStore } from '../../store/useCalendarStore';
import { FloatingActionButton } from '../events/FloatingActionButton';
import { EventModal } from '../events/EventModal';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { currentView } = useCalendarStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-[100dvh] w-full bg-background overflow-hidden relative z-0">
      {/* Animated Background Blobs */}
      <motion.div 
        animate={{ 
          x: [0, 30, -20, 0], 
          y: [0, -50, 20, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: "easeInOut" }}
        className="absolute -top-[10%] -left-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-primary/20 blur-[80px] -z-10"
      />
      <motion.div 
        animate={{ 
          x: [0, -30, 20, 0], 
          y: [0, 50, -20, 0],
          scale: [1, 0.9, 1.1, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: "easeInOut", delay: 10 }}
        className="absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-chart-2/20 blur-[80px] -z-10"
      />

      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Header />
        <main className="flex-1 overflow-hidden relative bg-card/30">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 p-3 md:p-6 pb-20 md:pb-6 flex flex-col"
            >
              {children}
            </motion.div>
          </AnimatePresence>
          
          <FloatingActionButton onClick={() => setIsModalOpen(true)} />
        </main>
      </div>
      
      
      <BottomNav />
      <EventModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
