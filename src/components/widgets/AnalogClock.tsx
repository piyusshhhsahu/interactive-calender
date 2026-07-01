import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function AnalogClock() {
  const [time, setTime] = useState(new Date());

  const [isAnalog, setIsAnalog] = useState(true);

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hoursDegrees = (hours / 12) * 360 + (minutes / 60) * 30;
  const minutesDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
  const secondsDegrees = (seconds / 60) * 360;

  return (
    <div 
      className="flex flex-col items-center justify-center p-4 bg-secondary/20 rounded-2xl border border-border/50 cursor-pointer hover:bg-secondary/30 transition-colors"
      onClick={() => setIsAnalog(!isAnalog)}
    >
      {isAnalog ? (
        <div className="relative w-32 h-32 rounded-full border-4 border-primary/20 shadow-inner bg-card flex items-center justify-center">
          {/* Clock Center */}
          <div className="absolute w-2 h-2 rounded-full bg-primary z-10" />
          
          {/* Hour Hand */}
          <motion.div
            className="absolute w-1 h-10 bg-foreground rounded-full origin-bottom"
            style={{ bottom: '50%', rotate: hoursDegrees }}
            initial={false}
            animate={{ rotate: hoursDegrees }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
          
          {/* Minute Hand */}
          <motion.div
            className="absolute w-0.5 h-14 bg-muted-foreground rounded-full origin-bottom"
            style={{ bottom: '50%', rotate: minutesDegrees }}
            initial={false}
            animate={{ rotate: minutesDegrees }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
          
          {/* Second Hand */}
          <motion.div
            className="absolute w-[1px] h-14 bg-primary rounded-full origin-bottom"
            style={{ bottom: '50%', rotate: secondsDegrees }}
            initial={false}
            animate={{ rotate: secondsDegrees }}
            transition={{ type: 'tween', ease: 'linear', duration: 1 }}
          />

          {/* 12, 3, 6, 9 Markers */}
          <div className="absolute top-1 text-[10px] font-bold text-muted-foreground/50">12</div>
          <div className="absolute right-2 text-[10px] font-bold text-muted-foreground/50">3</div>
          <div className="absolute bottom-1 text-[10px] font-bold text-muted-foreground/50">6</div>
          <div className="absolute left-2 text-[10px] font-bold text-muted-foreground/50">9</div>
        </div>
      ) : (
        <div className="w-32 h-32 flex flex-col items-center justify-center bg-card rounded-2xl border border-border/50 shadow-inner">
          <div className="text-3xl font-bold tracking-tighter text-primary">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-xs font-semibold text-muted-foreground uppercase mt-1">
            {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
          </div>
        </div>
      )}
      <div className="mt-3 text-sm font-semibold tracking-wider text-muted-foreground">
        {isAnalog ? time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Tap for Analog"}
      </div>
    </div>
  );
}
