'use client';

import { createContext, useContext, useState, useMemo, ReactNode } from 'react';

export interface DebugLog {
  type: 'middleware' | 'reaction' | 'expression' | 'component-renderer';
  componentKey?: string;
  data: {
    before?: any;
    after?: any;
    expression?: string;
    result?: any;
    context?: any;
    type?: 'default' | 'declarative';
  };
  timestamp: number;
}

class DebugLogBuffer {
  private logs: DebugLog[] = [];
  private readonly maxSize = 100;
  private removedCount = 0;

  add(log: DebugLog) {
    if (this.logs.length >= this.maxSize) {
      this.logs.shift();
      this.removedCount++;
    }
    this.logs.push(log);
  }

  clear() {
    this.logs = [];
    this.removedCount = 0;
  }

  getLogs() {
    return {
      logs: this.logs,
      removedCount: this.removedCount,
      totalProcessed: this.removedCount + this.logs.length,
    };
  }

  getLogsByType(type: DebugLog['type']) {
    return this.logs.filter((log) => log.type === type);
  }

  getLogsByComponent(componentKey: string) {
    return this.logs.filter((log) => log.componentKey === componentKey);
  }
}

export interface DebugContextValue {
  isEnabled: boolean;
  buffer: DebugLogBuffer;
  toggleDebug: () => void;
}

const DebugContext = createContext<DebugContextValue | null>(null);

export function DebugProvider({ children }: { children: ReactNode }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const buffer = useMemo(() => new DebugLogBuffer(), []);

  const value = useMemo(
    () => ({
      isEnabled,
      buffer,
      toggleDebug: () => setIsEnabled((prev) => !prev),
    }),
    [isEnabled, buffer],
  );

  return <DebugContext.Provider value={value}>{children}</DebugContext.Provider>;
}

export function useDebug() {
  const context = useContext(DebugContext);
  if (!context) {
    throw new Error('useDebug must be used within a DebugProvider');
  }
  return context;
}
