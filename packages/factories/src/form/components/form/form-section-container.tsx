export interface FormSectionContainerProps {
  children?: React.ReactNode;
}

export function FormSectionContainer({ children }: FormSectionContainerProps) {
  return (
    <div data-component-name="FormSectionContainer">
      {children}
    </div>
  );
}
