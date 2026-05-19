import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { DEVICES, AUTOMATIONS, TODAY_STATS, Device, Automation } from '@/constants/mockData';

interface EcoState {
  devices: Device[];
  automations: Automation[];
  stats: typeof TODAY_STATS;
}

interface EcoContextType extends EcoState {
  toggleDevice: (id: string, value: boolean) => void;
  toggleAutomation: (id: string, value: boolean) => void;
}

const EcoContext = createContext<EcoContextType | undefined>(undefined);

export function EcoProvider({ children }: { children: ReactNode }) {
  const [devices, setDevices] = useState<Device[]>(DEVICES);
  const [automations, setAutomations] = useState<Automation[]>(AUTOMATIONS);
  
  // Recalculate stats dynamically based on active devices
  const stats = useMemo(() => {
    const currentKw = devices.reduce((sum, d) => sum + (d.isOn ? d.watts : 0), 0) / 1000;
    
    return {
      ...TODAY_STATS,
      currentKw,
      // For the prototype, we let the static values stay the same,
      // but dynamic ones like current power draw change!
    };
  }, [devices]);

  const toggleDevice = (id: string, value: boolean) => {
    setDevices((prev) => 
      prev.map(d => d.id === id ? { ...d, isOn: value } : d)
    );
  };

  const toggleAutomation = (id: string, value: boolean) => {
    setAutomations((prev) => 
      prev.map(a => a.id === id ? { ...a, isActive: value } : a)
    );
  };

  return (
    <EcoContext.Provider value={{ devices, automations, stats, toggleDevice, toggleAutomation }}>
      {children}
    </EcoContext.Provider>
  );
}

export function useEcoStore() {
  const context = useContext(EcoContext);
  if (!context) {
    throw new Error('useEcoStore must be used within an EcoProvider');
  }
  return context;
}
