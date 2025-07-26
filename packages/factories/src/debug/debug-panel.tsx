'use client';

import { useState } from 'react';
import { useDebug } from './debug-context';
import { JSONTree } from 'react-json-tree';

type TabType = 'timeline' | 'components' | 'expressions' | 'middleware' | 'reactions';

const theme = {
  scheme: 'monokai',
  base00: '#272822',
  base01: '#383830',
  base02: '#49483e',
  base03: '#75715e',
  base04: '#a59f85',
  base05: '#f8f8f2',
  base06: '#f5f4f1',
  base07: '#f9f8f5',
  base08: '#f92672',
  base09: '#fd971f',
  base0A: '#f4bf75',
  base0B: '#a6e22e',
  base0C: '#a1efe4',
  base0D: '#66d9ef',
  base0E: '#ae81ff',
  base0F: '#cc6633',
};

function LogItem({ log }: { log: any }) {
  return (
    <div
      style={{
        marginBottom: '16px',
        backgroundColor: '#272822',
        borderRadius: '8px',
        padding: '16px',
        overflow: 'auto',
        maxWidth: '100%',
        boxSizing: 'border-box',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <span style={{ color: '#a59f85' }}>
          [{new Date(log.timestamp).toLocaleTimeString()}]
        </span>
        <span style={{ color: '#66d9ef' }}>
          {log.type} :
        </span>
        {log.componentKey && (
          <span style={{ color: '#a6e22e' }}>
            {log.componentKey}
          </span>
        )}
      </div>
      <div style={{ overflow: 'auto', maxWidth: '100%' }}>
        <JSONTree data={log.data} theme={theme} invertTheme={false} />
      </div>
    </div>
  );
}

function TimelineTab() {
  const { buffer } = useDebug();
  const { logs } = buffer.getLogs();

  return (
    <div>
      {logs.map((log, index) => (
        <LogItem key={index} log={log} />
      ))}
    </div>
  );
}

function MiddlewareTab() {
  const { buffer } = useDebug();
  const { logs } = buffer.getLogs();
  const middlewareLogs = logs.filter((log) => log.type === 'middleware');

  return (
    <div>
      {middlewareLogs.map((log, index) => (
        <LogItem key={index} log={log} />
      ))}
    </div>
  );
}

function ReactionsTab() {
  const { buffer } = useDebug();
  const { logs } = buffer.getLogs();
  const reactionLogs = logs.filter((log) => log.type === 'reaction');
  const [defaultOpen, setDefaultOpen] = useState(true);
  const [declarativeOpen, setDeclarativeOpen] = useState(true);

  return (
    <div>
      <div
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          cursor: 'pointer', 
          marginBottom: '8px',
          color: '#f5f4f1' 
        }}
        onClick={() => setDefaultOpen((v) => !v)}
      >
        <button
          style={{
            background: 'none',
            border: 'none',
            color: '#f5f4f1',
            fontSize: '16px',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          {defaultOpen ? '▼' : '▶'}
        </button>
        <h3 style={{ margin: 0, color: '#f5f4f1' }}>Default Reactions</h3>
      </div>
      {defaultOpen && (
        <div>
          {reactionLogs
            .filter((log) => log.data.type === 'default')
            .map((log, index) => (
              <LogItem key={index} log={log} />
            ))}
        </div>
      )}

      <div
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          cursor: 'pointer', 
          marginTop: '16px',
          marginBottom: '8px',
          color: '#f5f4f1' 
        }}
        onClick={() => setDeclarativeOpen((v) => !v)}
      >
        <button
          style={{
            background: 'none',
            border: 'none',
            color: '#f5f4f1',
            fontSize: '16px',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          {declarativeOpen ? '▼' : '▶'}
        </button>
        <h3 style={{ margin: 0, color: '#f5f4f1' }}>Declarative Reactions</h3>
      </div>
      {declarativeOpen && (
        <div>
          {reactionLogs
            .filter((log) => log.data.type === 'declarative')
            .map((log, index) => (
              <LogItem key={index} log={log} />
            ))}
        </div>
      )}
    </div>
  );
}

export function DebugPanel() {
  const { isEnabled } = useDebug();
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('timeline');

  if (process.env.NODE_ENV !== 'development' || !isEnabled) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '80px',
        right: '16px',
        width: isMinimized ? 'calc(100% - 20px)' : '600px',
        height: isMinimized ? 'calc(100% - 100px)' : '400px',
        backgroundColor: '#272822',
        zIndex: 9999,
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
        borderRadius: '8px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          borderBottom: '1px solid #49483e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#272822',
          padding: '8px',
        }}
      >
        <div style={{ display: 'flex' }}>
          {(['timeline', 'middleware', 'reactions'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? '#49483e' : 'none',
                border: 'none',
                color: '#f5f4f1',
                padding: '8px 16px',
                cursor: 'pointer',
                borderRadius: '4px',
                marginRight: '4px',
                textTransform: 'capitalize',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <button
          onClick={() => setIsMinimized(!isMinimized)}
          style={{
            background: 'none',
            border: 'none',
            color: '#f5f4f1',
            fontSize: '16px',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          {isMinimized ? '▲' : '▼'}
        </button>
      </div>

      <div 
        style={{ 
          padding: '16px', 
          height: 'calc(100% - 48px)', 
          overflow: 'auto', 
          backgroundColor: '#484a41' 
        }}
      >
        {activeTab === 'timeline' && <TimelineTab />}
        {activeTab === 'middleware' && <MiddlewareTab />}
        {activeTab === 'reactions' && <ReactionsTab />}
      </div>
    </div>
  );
}
