'use client';

import { useDebug } from './debug-context';

export function DebugButton() {
  const { isEnabled, toggleDebug } = useDebug();

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleDebug();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title={isEnabled ? 'Desativar Debug' : 'Ativar Debug'}
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        zIndex: 9999,
        backgroundColor: isEnabled ? '#1976d2' : '#ffffff',
        color: isEnabled ? '#ffffff' : '#000000',
        border: '1px solid #ccc',
        borderRadius: '50%',
        width: '48px',
        height: '48px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      }}
    >
      🐛
    </button>
  );
}
