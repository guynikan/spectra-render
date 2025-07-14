'use client';

import { IconButton, Tooltip } from '@mui/material';
import { BugReport as BugReportIcon } from '@mui/icons-material';
import { useDebug } from './debug-context';

export function DebugButton() {
  const { isEnabled, toggleDebug } = useDebug();

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <Tooltip title={isEnabled ? 'Desativar Debug' : 'Ativar Debug'}>
      <IconButton
        onClick={toggleDebug}
        color={isEnabled ? 'primary' : 'default'}
        sx={{
          position: 'fixed',
          bottom: 16,
          left: 16,
          zIndex: 9999,
          backgroundColor: 'background.paper',
          boxShadow: 3,
          '&:hover': {
            backgroundColor: 'action.hover',
          },
          width: 48,
          height: 48,
        }}
      >
        <BugReportIcon />
      </IconButton>
    </Tooltip>
  );
}
