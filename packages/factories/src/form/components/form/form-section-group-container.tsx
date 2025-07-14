import { Grid, GridProps } from '@mui/material';

export interface FormSectionGroupContainerProps extends GridProps {
  children?: React.ReactNode;
}

export function FormSectionGroupContainer({ children, ...props }: FormSectionGroupContainerProps) {
  return (
    <Grid
      item
      xs={12}
      data-component-name="FormSectionGroupContainer"
      sx={{
        paddingTop: '0px !important',
      }}
    >
      <Grid container direction="column" mt={0} {...props}>
        {children}
      </Grid>
    </Grid>
  );
}
