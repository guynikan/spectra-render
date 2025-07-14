import React from 'react';

export interface UnknownComponentProps {
  componentName: string;
}

export const UnknownComponent: React.FC<UnknownComponentProps> = ({ componentName }) => (
  <div
    style={{
      padding: '16px',
      backgroundColor: '#fff3cd',
      border: '1px solid #ffeaa7',
      borderRadius: '4px',
      color: '#856404',
    }}
  >
    <strong>Unknown Component:</strong> "{componentName}" is not registered in the component registry.
  </div>
); 