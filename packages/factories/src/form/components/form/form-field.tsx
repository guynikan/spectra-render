import { Grid, GridProps } from '@mui/material';
import { ReactNode } from 'react';

export interface FormFieldProps extends GridProps {
  children: ReactNode;
  grid?: Partial<GridProps>;
}

export function FormField({ children, grid = {}, ...props }: FormFieldProps) {
  return (
    <Grid item data-component-name="FormField" {...grid} {...props}>
      {children}
    </Grid>
  );
}
