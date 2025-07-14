'use client';

import { useState } from 'react';
import {
  Box,
  IconButton,
  Paper,
  Tab,
  Tabs,
  Typography,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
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
    <ListItem
      disableGutters
      sx={{
        mb: 2,
        backgroundColor: '#272822',
        borderRadius: 2,
        boxShadow: 2,
        p: 2,
        overflow: 'auto',
        maxWidth: '100%',
        boxSizing: 'border-box',
        display: 'block',
      }}
    >
      <ListItemText
        primary={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography component="span" color="text.secondary">
              [{new Date(log.timestamp).toLocaleTimeString()}]
            </Typography>
            <Typography component="span" color="primary.main">
              {log.type} :
            </Typography>
            {log.componentKey && (
              <Typography component="span" color="info.main">
                {log.componentKey}
              </Typography>
            )}
          </Box>
        }
        secondary={
          <Box sx={{ mt: 1, overflow: 'auto', maxWidth: '100%' }}>
            <JSONTree data={log.data} theme={theme} invertTheme={false} />
          </Box>
        }
      />
    </ListItem>
  );
}

function TimelineTab() {
  const { buffer } = useDebug();
  const { logs } = buffer.getLogs();

  return (
    <List>
      {logs.map((log, index) => (
        <LogItem key={index} log={log} />
      ))}
    </List>
  );
}

function MiddlewareTab() {
  const { buffer } = useDebug();
  const { logs } = buffer.getLogs();
  const middlewareLogs = logs.filter((log) => log.type === 'middleware');

  return (
    <List>
      {middlewareLogs.map((log, index) => (
        <LogItem key={index} log={log} />
      ))}
    </List>
  );
}

function ReactionsTab() {
  const { buffer } = useDebug();
  const { logs } = buffer.getLogs();
  const reactionLogs = logs.filter((log) => log.type === 'reaction');
  const [defaultOpen, setDefaultOpen] = useState(true);
  const [declarativeOpen, setDeclarativeOpen] = useState(true);

  return (
    <Box>
      <Box
        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', mb: 1 }}
        onClick={() => setDefaultOpen((v) => !v)}
      >
        <IconButton size="small" sx={{ color: '#f5f4f1' }}>
          {defaultOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
        <Typography variant="h6" sx={{ color: '#f5f4f1' }}>
          Default Reactions
        </Typography>
      </Box>
      {defaultOpen && (
        <List>
          {reactionLogs
            .filter((log) => log.data.type === 'default')
            .map((log, index) => (
              <LogItem key={index} log={log} />
            ))}
        </List>
      )}

      <Box
        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', mt: 2, mb: 1 }}
        onClick={() => setDeclarativeOpen((v) => !v)}
      >
        <IconButton size="small" sx={{ color: '#f5f4f1' }}>
          {declarativeOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
        <Typography variant="h6" sx={{ color: '#f5f4f1' }}>
          Declarative Reactions
        </Typography>
      </Box>
      {declarativeOpen && (
        <List>
          {reactionLogs
            .filter((log) => log.data.type === 'declarative')
            .map((log, index) => (
              <LogItem key={index} log={log} />
            ))}
        </List>
      )}
    </Box>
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
    <Paper
      sx={{
        position: 'fixed',
        bottom: 80,
        right: 16,
        width: isMinimized ? 'calc(100% - 20px)' : 600,
        height: isMinimized ? 'calc(100% - 100px)' : 400,
        backgroundColor: '#272822',
        zIndex: 9999,
        boxShadow: 3,
      }}
    >
      <Box
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'space-between',
          backgroundColor: '#272822',
        }}
      >
        <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}>
          <Tab label="Timeline" value="timeline" sx={{ color: '#f5f4f1' }} />
          <Tab label="Middleware" value="middleware" sx={{ color: '#f5f4f1' }} />
          <Tab label="Reactions" value="reactions" sx={{ color: '#f5f4f1' }} />
        </Tabs>
        <IconButton onClick={() => setIsMinimized(!isMinimized)} sx={{ color: '#f5f4f1' }}>
          {isMinimized ? <ExpandMoreIcon /> : <ExpandLessIcon />}
        </IconButton>
      </Box>

      <Box sx={{ p: 2, height: 'calc(100% - 48px)', overflow: 'auto', backgroundColor: '#484a41' }}>
        {activeTab === 'timeline' && <TimelineTab />}
        {activeTab === 'middleware' && <MiddlewareTab />}
        {activeTab === 'reactions' && <ReactionsTab />}
      </Box>
    </Paper>
  );
}
