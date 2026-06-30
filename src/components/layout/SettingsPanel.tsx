import { motion, AnimatePresence } from 'framer-motion';
import { X, Moon, Sun, Monitor, Download, Upload, Palette } from 'lucide-react';
import { useCalendarStore } from '../../store/useCalendarStore';
import { clsx } from 'clsx';
import { useRef } from 'react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { settings, updateSettings, events } = useCalendarStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const themes = [
    { name: 'Light', value: 'light', icon: Sun },
    { name: 'Dark', value: 'dark', icon: Moon },
    { name: 'System', value: 'system', icon: Monitor },
  ] as const;

  const colors = [
    { name: 'Purple', value: '#aa3bff' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Amber', value: '#f59e0b' },
    { name: 'Rose', value: '#e11d48' },
  ];

  const handleExport = () => {
    const data = JSON.stringify({ events, settings }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `calendar-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.events && Array.isArray(data.events)) {
          // In a real app we'd validate the schema deeply here
          useCalendarStore.setState((state) => ({
            ...state,
            events: data.events,
            settings: data.settings || state.settings
          }));
          alert('Data imported successfully!');
        } else {
          alert('Invalid backup file format.');
        }
      } catch (err) {
        alert('Failed to parse backup file.');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%', boxShadow: '-20px 0 25px -5px rgba(0, 0, 0, 0)' }}
            animate={{ x: 0, boxShadow: '-20px 0 25px -5px rgba(0, 0, 0, 0.1)' }}
            exit={{ x: '100%', boxShadow: '-20px 0 25px -5px rgba(0, 0, 0, 0)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm glass border-l border-border/50 z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-border/50">
              <h2 className="text-xl font-semibold">Settings</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-secondary/80 text-muted-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
              {/* Theme Settings */}
              <section className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Appearance</h3>
                <div className="grid grid-cols-3 gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => updateSettings({ theme: t.value })}
                      className={clsx(
                        "flex flex-col items-center justify-center p-3 gap-2 rounded-xl border transition-all duration-200",
                        settings.theme === t.value 
                          ? "border-primary bg-primary/10 text-primary shadow-sm" 
                          : "border-border/50 hover:bg-secondary/50 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <t.icon size={20} />
                      <span className="text-xs font-medium">{t.name}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Accent Color Settings */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  <Palette size={16} />
                  Accent Color
                </div>
                <div className="flex flex-wrap gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => updateSettings({ accentColor: c.value })}
                      className={clsx(
                        "w-10 h-10 rounded-full transition-all duration-200 flex items-center justify-center",
                        settings.accentColor === c.value ? "scale-110 ring-2 ring-offset-2 ring-offset-background" : "hover:scale-105"
                      )}
                      style={{ backgroundColor: c.value, '--tw-ring-color': c.value } as any}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Note: Global accent color changes require some additional CSS variable wiring which is partially implemented.
                </p>
              </section>

              {/* Data Management */}
              <section className="space-y-4 pt-4 border-t border-border/50">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Data Management</h3>
                
                <button
                  onClick={handleExport}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-border/50 hover:bg-secondary/50 transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <Download size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Export Data</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Download your calendar as JSON</div>
                  </div>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-border/50 hover:bg-secondary/50 transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <Upload size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Import Data</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Restore events from a backup</div>
                  </div>
                </button>
                <input 
                  type="file" 
                  accept=".json" 
                  ref={fileInputRef} 
                  onChange={handleImport} 
                  className="hidden" 
                />
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
