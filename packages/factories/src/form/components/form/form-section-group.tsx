import { ReactNode } from 'react';

export interface FormSectionGroupProps {
  children: ReactNode;
}

export function FormSectionGroup({ children, ...props }: FormSectionGroupProps) {
  return (
    <div data-component-name="FormSectionGroup" {...props}>
      {children}
    </div>
  );
}
