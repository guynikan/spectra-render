'use client';

import { MenuSchema } from '../schemas';
import { MenuComponentRenderer } from './menu-component-renderer';

interface MenuContainerRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: React.ComponentType<any>;
  mergedProps: any;
}

export function getOrderedProperties(properties: MenuSchema["properties"]) {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.["x-ui"]?.order ?? 0;
    const orderB = b?.["x-ui"]?.order ?? 0;
    return orderA - orderB;
  });
}

export const MenuContainerRenderer: React.FC<MenuContainerRendererProps> = ({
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
    // Don't pass container-specific props like x-component-props, x-ui, variant, etc.
  };
  
  return (
    <ComponentToRender key={componentKey} {...mergedProps}>
      {getOrderedProperties(properties).map(([childKey, childSchema]) => (
        <MenuComponentRenderer
          key={childKey}
          componentKey={childKey}
          schema={childSchema}
          parentProps={childParentProps}
        />
      ))}
    </ComponentToRender>
  );
};