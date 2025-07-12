// Debug context and utilities
export {
  DebugProvider,
  useDebug,
  withDebug,
  DebugLogBuffer,
  DebugUtils,
} from './debug-context';

export type {
  DebugLog,
  DebugConfig,
  DebugContextValue,
  DebugProviderProps,
} from './debug-context';

// Debug components
export {
  DebugButton,
  AlwaysVisibleDebugButton,
} from './debug-button';

export type {
  DebugButtonProps,
} from './debug-button';

export {
  DebugPanel,
  AlwaysVisibleDebugPanel,
} from './debug-panel';

export type {
  DebugPanelProps,
  DebugPanelTab,
  CustomTabRendererProps,
} from './debug-panel';

// Debug system information
export const DebugSystem = {
  version: '2.0.0',
  status: 'completed',
  features: [
    'Framework-agnostic debug context',
    'Configurable debug logging',
    'Optional debug button component',
    'Extensible debug panel',
    'HOC for conditional rendering',
    'Utility functions for common scenarios',
  ],
}; 