import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';

/**
 * Debug log entry structure
 */
export interface DebugLog {
  type: 'middleware' | 'reaction' | 'expression' | 'component-renderer' | 'form-action';
  componentKey?: string;
  data: {
    before?: any;
    after?: any;
    expression?: string;
    result?: any;
    context?: any;
    type?: 'default' | 'declarative';
    [key: string]: any;
  };
  timestamp: number;
}

/**
 * Debug log buffer for managing debug logs with size limits
 */
export class DebugLogBuffer {
  private logs: DebugLog[] = [];
  private readonly maxSize: number;
  private removedCount = 0;

  constructor(maxSize = 100) {
    this.maxSize = maxSize;
  }

  /**
   * Add a new log entry
   */
  add(log: DebugLog) {
    if (this.logs.length >= this.maxSize) {
      this.logs.shift();
      this.removedCount++;
    }
    this.logs.push(log);
  }

  /**
   * Clear all logs
   */
  clear() {
    this.logs = [];
    this.removedCount = 0;
  }

  /**
   * Get all logs with metadata
   */
  getLogs() {
    return {
      logs: this.logs,
      removedCount: this.removedCount,
      totalProcessed: this.removedCount + this.logs.length,
    };
  }

  /**
   * Get logs filtered by type
   */
  getLogsByType(type: DebugLog['type']) {
    return this.logs.filter((log) => log.type === type);
  }

  /**
   * Get logs filtered by component key
   */
  getLogsByComponent(componentKey: string) {
    return this.logs.filter((log) => log.componentKey === componentKey);
  }

  /**
   * Get logs filtered by time range
   */
  getLogsByTimeRange(startTime: number, endTime: number) {
    return this.logs.filter((log) => log.timestamp >= startTime && log.timestamp <= endTime);
  }
}

/**
 * Debug configuration options
 */
export interface DebugConfig {
  /** Enable debug mode */
  enabled?: boolean;
  /** Maximum number of logs to store */
  maxLogs?: number;
  /** Environment check function */
  isDevelopment?: () => boolean;
  /** Custom log filter function */
  logFilter?: (log: DebugLog) => boolean;
}

/**
 * Debug context value
 */
export interface DebugContextValue {
  isEnabled: boolean;
  config: DebugConfig;
  buffer: DebugLogBuffer;
  toggleDebug: () => void;
  setEnabled: (enabled: boolean) => void;
  addLog: (log: Omit<DebugLog, 'timestamp'>) => void;
}

const DebugContext = createContext<DebugContextValue | null>(null);

/**
 * Props for the DebugProvider
 */
export interface DebugProviderProps {
  children: ReactNode;
  config?: DebugConfig;
}

/**
 * Debug provider component that manages debug state and logging
 */
export function DebugProvider({ children, config = {} }: DebugProviderProps) {
  const defaultConfig: DebugConfig = {
    enabled: false,
    maxLogs: 100,
    isDevelopment: () => process.env.NODE_ENV === 'development',
    logFilter: () => true,
    ...config,
  };

  const [isEnabled, setIsEnabled] = useState(defaultConfig.enabled || false);
  const buffer = useMemo(() => new DebugLogBuffer(defaultConfig.maxLogs), [defaultConfig.maxLogs]);

  const addLog = (log: Omit<DebugLog, 'timestamp'>) => {
    if (!isEnabled) return;
    if (!defaultConfig.isDevelopment?.()) return;
    
    const fullLog: DebugLog = {
      ...log,
      timestamp: Date.now(),
    };

    if (defaultConfig.logFilter?.(fullLog)) {
      buffer.add(fullLog);
    }
  };

  const value = useMemo(
    () => ({
      isEnabled,
      config: defaultConfig,
      buffer,
      toggleDebug: () => setIsEnabled((prev) => !prev),
      setEnabled: setIsEnabled,
      addLog,
    }),
    [isEnabled, defaultConfig, buffer, addLog],
  );

  return <DebugContext.Provider value={value}>{children}</DebugContext.Provider>;
}

/**
 * Hook to access debug context
 */
export function useDebug(): DebugContextValue {
  const context = useContext(DebugContext);
  if (!context) {
    throw new Error('useDebug must be used within a DebugProvider');
  }
  return context;
}

/**
 * Higher-order function to create a debug-enabled component
 */
export function withDebug<T extends {}>(Component: React.ComponentType<T>) {
  return function DebugEnabledComponent(props: T) {
    const { isEnabled, config } = useDebug();
    
    if (!isEnabled || !config.isDevelopment?.()) {
      return null;
    }

    return <Component {...props} />;
  };
}

/**
 * Debug utilities for common logging scenarios
 */
export const DebugUtils = {
  /**
   * Log a middleware execution
   */
  logMiddleware: (
    debug: DebugContextValue,
    componentKey: string,
    before: any,
    after: any,
    context?: any,
  ) => {
    debug.addLog({
      type: 'middleware',
      componentKey,
      data: { before, after, context },
    });
  },

  /**
   * Log a reaction execution
   */
  logReaction: (
    debug: DebugContextValue,
    componentKey: string,
    type: 'default' | 'declarative',
    expression?: string,
    result?: any,
    context?: any,
  ) => {
    debug.addLog({
      type: 'reaction',
      componentKey,
      data: { type, expression, result, context },
    });
  },

  /**
   * Log a component render
   */
  logComponentRender: (
    debug: DebugContextValue,
    componentKey: string,
    props: any,
    context?: any,
  ) => {
    debug.addLog({
      type: 'component-renderer',
      componentKey,
      data: { props, context },
    });
  },
}; 