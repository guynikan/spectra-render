import React from 'react';
import type { RendererProps } from '../registry/component-registry';

/**
 * Addon renderer for auxiliary components like tooltips, icons, buttons, etc.
 * This renderer handles simple pass-through components that don't need special processing.
 */
export const AddonRenderer: React.FC<RendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  // For addon components, we typically just pass through the props
  return <ComponentToRender key={componentKey} {...mergedProps} />;
}; 