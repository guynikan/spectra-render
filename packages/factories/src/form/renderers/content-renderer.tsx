import React from 'react';
import type { RendererProps } from '../registry/component-registry';

/**
 * Content renderer for static content components like titles, text, etc.
 * This renderer handles components that display content with optional slots.
 */
export const ContentRenderer: React.FC<RendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { 'x-content': content, 'x-slots': slots } = schema;

  // Render slots if available (simplified version - will be enhanced later)
  const renderedSlots = slots ? renderSlots(slots) : {};

  // Build children with content and slots
  const children = (
    <>
      {renderedSlots?.startAdornment && (
        <span style={{ marginRight: 8, display: 'inline-flex' }}>
          {renderedSlots.startAdornment}
        </span>
      )}
      {content}
      {renderedSlots?.endAdornment && (
        <span style={{ marginLeft: 8, display: 'inline-flex' }}>
          {renderedSlots.endAdornment}
        </span>
      )}
    </>
  );

  return (
    <ComponentToRender key={componentKey} {...mergedProps}>
      {children}
    </ComponentToRender>
  );
};

/**
 * Render slots for content components.
 * This is a simplified version - will be enhanced when the slot system is migrated.
 */
function renderSlots(slots: Record<string, any>): Record<string, React.ReactNode> {
  const result: Record<string, React.ReactNode> = {};

  Object.entries(slots).forEach(([slotName, slotSchema]) => {
    const { 'x-component': componentName, 'x-component-props': componentProps = {} } = slotSchema;
    
    // For now, render a simple placeholder
    // This will be enhanced when the full component registry is available
    result[slotName] = (
      <span key={slotName} data-slot={slotName} data-component={componentName}>
        {componentProps?.text || componentProps?.title || `[${componentName}]`}
      </span>
    );
  });

  return result;
} 