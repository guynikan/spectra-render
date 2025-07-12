import React from 'react';
import type { RendererProps } from '../registry/component-registry';
import { ComponentRenderer } from './component-renderer';

/**
 * Container renderer for layout components that contain other components.
 * This renderer handles components like FormSectionContainer, FormSectionGroup, etc.
 */
export const ContainerRenderer: React.FC<RendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { properties } = schema;

  // If no properties, render just the container component
  if (!properties || typeof properties !== 'object') {
    return <ComponentToRender key={componentKey} {...mergedProps} />;
  }

  // Sort properties by order if specified in x-ui
  const sortedEntries = Object.entries(properties).sort(([, aSchema], [, bSchema]) => {
    const aOrder = (aSchema as any)?.['x-ui']?.order ?? 0;
    const bOrder = (bSchema as any)?.['x-ui']?.order ?? 0;
    return aOrder - bOrder;
  });

  return (
    <ComponentToRender key={componentKey} {...mergedProps}>
      {sortedEntries.map(([childKey, childSchema]) => (
        <ComponentRenderer
          key={childKey}
          componentKey={childKey}
          schema={childSchema as any}
          parentProps={mergedProps}
          formContext={mergedProps.formContext}
          externalContext={mergedProps.externalContext}
        />
      ))}
    </ComponentToRender>
  );
}; 