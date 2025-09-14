'use client';

import { FormSetup } from './form-setup';
import { FormSchema } from '../schemas/form-schema.types';

interface FormContainerRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: React.ComponentType<any>;
  mergedProps: any;
}

export function getOrderedProperties(properties: FormSchema["properties"]) {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.["x-ui"]?.order ?? 0;
    const orderB = b?.["x-ui"]?.order ?? 0;
    return orderA - orderB;
  });
}

export const FormContainerRenderer: React.FC<FormContainerRendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { properties } = schema;

  if (!properties) {
    return null;
  }

  const childParentProps = {
    context: mergedProps.context,
    // Don't pass container-specific props like x-component-props, x-ui, etc.
  };

  return (
    <ComponentToRender key={componentKey} {...mergedProps}>
      {getOrderedProperties(properties).map(([childKey, childSchema]) => (
        <FormSetup
          key={childKey}
          componentKey={childKey}
          schema={childSchema}
          parentProps={childParentProps}
        />
      ))}
    </ComponentToRender>
  );
};
