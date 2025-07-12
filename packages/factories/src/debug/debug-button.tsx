import React from 'react';
import { useDebug, withDebug } from './debug-context';

/**
 * Props for the DebugButton component
 */
export interface DebugButtonProps {
  /** Custom button text */
  text?: string;
  /** Custom CSS classes */
  className?: string;
  /** Custom styles */
  style?: React.CSSProperties;
  /** Custom button component to use instead of default */
  ButtonComponent?: React.ComponentType<any>;
  /** Additional props to pass to the button */
  buttonProps?: Record<string, any>;
  /** Position of the button */
  position?: 'fixed' | 'relative' | 'absolute';
  /** Button positioning styles */
  positioning?: React.CSSProperties;
}

/**
 * Default button styles for the debug button
 */
const defaultButtonStyles: React.CSSProperties = {
  position: 'fixed',
  bottom: '16px',
  left: '16px',
  zIndex: 9999,
  padding: '8px 12px',
  backgroundColor: '#2196f3',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '12px',
  fontWeight: 'bold',
  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  transition: 'all 0.2s ease',
};

/**
 * Debug button component - Internal implementation
 */
const DebugButtonImpl: React.FC<DebugButtonProps> = ({
  text = 'Debug',
  className = '',
  style = {},
  ButtonComponent,
  buttonProps = {},
  position = 'fixed',
  positioning = {},
}) => {
  const { isEnabled, toggleDebug } = useDebug();

  // Merge styles
  const buttonStyles = {
    ...defaultButtonStyles,
    position,
    ...positioning,
    ...style,
    backgroundColor: isEnabled ? '#4caf50' : '#2196f3',
  };

  const handleClick = () => {
    toggleDebug();
  };

  // Use custom button component if provided
  if (ButtonComponent) {
    return (
      <ButtonComponent
        onClick={handleClick}
        className={className}
        style={buttonStyles}
        {...buttonProps}
      >
        {text} {isEnabled ? '●' : '○'}
      </ButtonComponent>
    );
  }

  // Default button implementation
  return (
    <button
      onClick={handleClick}
      className={className}
      style={buttonStyles}
      title={isEnabled ? 'Disable Debug' : 'Enable Debug'}
      {...buttonProps}
    >
      {text} {isEnabled ? '●' : '○'}
    </button>
  );
};

/**
 * Debug button component that only renders in development mode
 * and when debug is available.
 * 
 * @example
 * ```tsx
 * // Basic usage
 * <DebugButton />
 * 
 * // With custom styling
 * <DebugButton 
 *   text="Debug Mode"
 *   style={{ bottom: '20px', right: '20px' }}
 * />
 * 
 * // With custom button component
 * <DebugButton 
 *   ButtonComponent={MyCustomButton}
 *   buttonProps={{ variant: 'contained' }}
 * />
 * ```
 */
export const DebugButton = withDebug(DebugButtonImpl);

/**
 * Debug button that always renders (for custom visibility control)
 */
export const AlwaysVisibleDebugButton = DebugButtonImpl; 