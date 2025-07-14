import { Grid, GridProps } from '@mui/material';
import { ReactNode } from 'react';

export interface FormSectionGroupProps extends Omit<GridProps, 'container'> {
  children: ReactNode;
}

export function FormSectionGroup({ children, mt = '0' }: FormSectionGroupProps) {
  return (
    <Grid container mt={mt} data-component-name="FormSectionGroup" rowSpacing={2} columnSpacing={2}>
      {children}
    </Grid>
  );
}
