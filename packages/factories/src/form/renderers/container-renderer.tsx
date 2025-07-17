'use client';

import { FormComponentRenderer } from './form-component-renderer';

interface ContainerRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: React.ComponentType<any>;
  mergedProps: any;
}

export const ContainerRenderer: React.FC<ContainerRendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { properties } = schema;

  if (!properties) {
    return null;
  }

  return (
    <ComponentToRender key={componentKey} {...mergedProps}>
      {Object.entries(properties).map(([childKey, childSchema]) => (
        <FormComponentRenderer
          key={childKey}
          componentKey={childKey}
          schema={childSchema}
          parentProps={mergedProps}
        />
      ))}
    </ComponentToRender>
  );
};
