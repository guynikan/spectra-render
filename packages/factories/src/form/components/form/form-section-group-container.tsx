export interface FormSectionGroupContainerProps {
  children?: React.ReactNode;
}

export function FormSectionGroupContainer({ children, ...props }: FormSectionGroupContainerProps) {
  return (
    <div
      style={{
        paddingTop: '0px !important',
      }}
    >
      <div {...props}>
        {children}
      </div>
    </div>
  );
}
