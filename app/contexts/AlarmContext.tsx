'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface AlarmContextType {
  alarmTime: Date | null;
  setAlarmTime: (time: Date | null) => void;
}

const AlarmContext = createContext<AlarmContextType | undefined>(undefined);

export function AlarmProvider({ children }: { children: ReactNode }) {
  const [alarmTime, setAlarmTime] = useState<Date | null>(null);

  return (
    <AlarmContext.Provider value={{ alarmTime, setAlarmTime }}>
      {children}
    </AlarmContext.Provider>
  );
}

export function useAlarm() {
  const context = useContext(AlarmContext);
  if (context === undefined) {
    throw new Error('useAlarm must be used within an AlarmProvider');
  }
  return context;
}