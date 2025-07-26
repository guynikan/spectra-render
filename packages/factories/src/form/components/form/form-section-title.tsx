export interface FormSectionTitleProps {
  children?: React.ReactNode;
}

export function FormSectionTitle({ children, ...props }: FormSectionTitleProps) {
  return (
    <div data-component-name="FormSectionTitle" {...props}>
      {children}
    </div>
  );
}
