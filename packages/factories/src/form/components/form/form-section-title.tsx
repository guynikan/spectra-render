import { Grid, Typography, TypographyProps } from '@mui/material';

export interface FormSectionTitleProps extends TypographyProps {
  children?: React.ReactNode;
}

export function FormSectionTitle({ children, ...props }: FormSectionTitleProps) {
  return (
    <Grid item xs={12}>
      <Typography data-component-name="FormSectionTitle" {...props}>
        {children}
      </Typography>
    </Grid>
  );
}
