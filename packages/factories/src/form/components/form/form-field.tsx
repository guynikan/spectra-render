import { ReactNode } from 'react';

export interface FormFieldProps {
  children: ReactNode;
}

export function FormField({ children, ...props }: FormFieldProps) {
  return (
    <div data-component-name="FormField" {...props}>
      {children}
    </div>
  );
}
