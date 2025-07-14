import { Box, BoxProps, Grid } from '@mui/material';

export interface FormSectionContainerProps {
  containerProps?: BoxProps;
  children?: React.ReactNode;
}

export function FormSectionContainer({ containerProps, children }: FormSectionContainerProps) {
  return (
    <Grid container spacing={3} mb={3} data-component-name="FormSectionContainer">
      {children}
    </Grid>
  );
}
