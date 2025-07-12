import React, { useState, useMemo } from 'react';
import { useDebug, withDebug, DebugLog } from './debug-context';

/**
 * Debug panel tab types
 */
export type DebugPanelTab = 'timeline' | 'middleware' | 'reactions' | 'components' | 'custom';

/**
 * Props for custom tab renderer
 */
export interface CustomTabRendererProps {
  logs: DebugLog[];
  activeTab: DebugPanelTab;
  onTabChange: (tab: DebugPanelTab) => void;
}

/**
 * Props for the DebugPanel component
 */
export interface DebugPanelProps {
  /** Custom CSS classes */
  className?: string;
  /** Custom styles */
  style?: React.CSSProperties;
  /** Position of the panel */
  position?: 'fixed' | 'relative' | 'absolute';
  /** Panel positioning styles */
  positioning?: React.CSSProperties;
  /** Available tabs */
  tabs?: DebugPanelTab[];
  /** Custom tab renderer */
  CustomTabRenderer?: React.ComponentType<CustomTabRendererProps>;
  /** Custom log item renderer */
  CustomLogRenderer?: React.ComponentType<{ log: DebugLog; index: number }>;
  /** Panel width */
  width?: number | string;
  /** Panel height */
  height?: number | string;
  /** Initially minimized */
  initialMinimized?: boolean;
  /** Enable JSON pretty printing */
  enableJsonPrettify?: boolean;
}

/**
 * Default panel styles
 */
const defaultPanelStyles: React.CSSProperties = {
  position: 'fixed',
  bottom: '80px',
  right: '16px',
  width: '600px',
  height: '400px',
  backgroundColor: '#1e1e1e',
  color: '#ffffff',
  borderRadius: '8px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
  zIndex: 9998,
  fontFamily: 'monospace',
  fontSize: '12px',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
};

/**
 * Tab button styles
 */
const tabStyles: React.CSSProperties = {
  padding: '8px 16px',
  border: 'none',
  backgroundColor: 'transparent',
  color: '#ffffff',
  cursor: 'pointer',
  borderBottom: '2px solid transparent',
  transition: 'all 0.2s ease',
};

const activeTabStyles: React.CSSProperties = {
  ...tabStyles,
  borderBottomColor: '#2196f3',
  backgroundColor: 'rgba(33, 150, 243, 0.1)',
};

/**
 * Format timestamp for display
 */
function formatTimestamp(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString();
}

/**
 * Default log item renderer
 */
const DefaultLogRenderer: React.FC<{ log: DebugLog; index: number }> = ({ log, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div
      key={index}
      style={{
        marginBottom: '8px',
        padding: '8px',
        backgroundColor: '#2d2d2d',
        borderRadius: '4px',
        borderLeft: '3px solid #2196f3',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
        }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ color: '#888' }}>[{formatTimestamp(log.timestamp)}]</span>
          <span style={{ color: '#4caf50', fontWeight: 'bold' }}>{log.type}</span>
          {log.componentKey && (
            <span style={{ color: '#ff9800' }}>{log.componentKey}</span>
          )}
        </div>
        <span style={{ color: '#888' }}>{isExpanded ? '▼' : '▶'}</span>
      </div>
      
      {isExpanded && (
        <div style={{ marginTop: '8px', fontSize: '11px' }}>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {JSON.stringify(log.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

/**
 * Debug panel component - Internal implementation
 */
const DebugPanelImpl: React.FC<DebugPanelProps> = ({
  className = '',
  style = {},
  position = 'fixed',
  positioning = {},
  tabs = ['timeline', 'middleware', 'reactions'],
  CustomTabRenderer,
  CustomLogRenderer = DefaultLogRenderer,
  width = 600,
  height = 400,
  initialMinimized = false,
  enableJsonPrettify = true,
}) => {
  const { buffer, isEnabled } = useDebug();
  const [activeTab, setActiveTab] = useState<DebugPanelTab>('timeline');
  const [isMinimized, setIsMinimized] = useState(initialMinimized);

  // Get logs based on active tab
  const filteredLogs = useMemo(() => {
    const { logs } = buffer.getLogs();
    
    switch (activeTab) {
      case 'middleware':
        return logs.filter(log => log.type === 'middleware');
      case 'reactions':
        return logs.filter(log => log.type === 'reaction');
      case 'components':
        return logs.filter(log => log.type === 'component-renderer');
      case 'timeline':
      default:
        return logs;
    }
  }, [buffer, activeTab]);

  // Merge styles
  const panelStyles: React.CSSProperties = {
    ...defaultPanelStyles,
    position,
    width,
    height: isMinimized ? '40px' : height,
    ...positioning,
    ...style,
  };

  if (!isEnabled) {
    return null;
  }

  return (
    <div className={className} style={panelStyles}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#333',
          padding: '8px 16px',
          borderBottom: '1px solid #555',
        }}
      >
        <div style={{ display: 'flex', gap: '4px' }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              style={activeTab === tab ? activeTabStyles : tabStyles}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            style={{
              ...tabStyles,
              padding: '4px 8px',
              backgroundColor: '#444',
              borderRadius: '4px',
            }}
            onClick={() => buffer.clear()}
            title="Clear logs"
          >
            Clear
          </button>
          <button
            style={{
              ...tabStyles,
              padding: '4px 8px',
              backgroundColor: '#444',
              borderRadius: '4px',
            }}
            onClick={() => setIsMinimized(!isMinimized)}
            title={isMinimized ? 'Expand' : 'Minimize'}
          >
            {isMinimized ? '▲' : '▼'}
          </button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div
          style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            backgroundColor: '#1e1e1e',
          }}
        >
          {CustomTabRenderer ? (
            <CustomTabRenderer
              logs={filteredLogs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          ) : (
            <div>
              {filteredLogs.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
                  No logs available for {activeTab}
                </div>
              ) : (
                filteredLogs.map((log, index) => (
                  <CustomLogRenderer key={index} log={log} index={index} />
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Debug panel component that only renders in development mode
 * and when debug is enabled.
 * 
 * @example
 * ```tsx
 * // Basic usage
 * <DebugPanel />
 * 
 * // With custom styling and tabs
 * <DebugPanel 
 *   tabs={['timeline', 'middleware']}
 *   style={{ width: '800px', height: '600px' }}
 * />
 * 
 * // With custom renderers
 * <DebugPanel 
 *   CustomLogRenderer={MyCustomLogRenderer}
 *   CustomTabRenderer={MyCustomTabRenderer}
 * />
 * ```
 */
export const DebugPanel = withDebug(DebugPanelImpl);

/**
 * Debug panel that always renders (for custom visibility control)
 */
export const AlwaysVisibleDebugPanel = DebugPanelImpl; 