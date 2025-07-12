import React from 'react';
import type { ComponentConfig, RendererProps } from '../registry/component-registry';
import { getFormComponentRegistry } from '../registry/component-registry';
import type { FormComponent } from '../schemas/form-schema.types';

/**
 * Props for the ComponentRenderer component.
 */
export interface ComponentRendererProps {
  componentKey: string;
  schema: FormComponent & { [key: string]: any };
  parentProps?: Record<string, any>;
  formContext?: any; // Will be properly typed when form context is migrated
  externalContext?: Record<string, any>;
  onError?: (error: Error, componentKey: string) => void;
}

/**
 * Unknown component fallback when a component is not found in the registry.
 */
export const UnknownComponent: React.FC<{ componentName: string }> = ({ componentName }) => (
  <div
    style={{
      padding: '16px',
      backgroundColor: '#fff3cd',
      border: '1px solid #ffeaa7',
      borderRadius: '4px',
      color: '#856404',
    }}
  >
    <strong>Unknown Component:</strong> "{componentName}" is not registered in the component registry.
  </div>
);

/**
 * Main component renderer that orchestrates the rendering of form components.
 * This is the core renderer that determines which specific renderer to use
 * based on the component's configuration.
 */
export const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  componentKey,
  schema,
  parentProps = {},
  formContext,
  externalContext = {},
  onError,
}) => {
  try {
    const registry = getFormComponentRegistry();
    
    const { 'x-component': componentName, 'x-component-props': componentProps = {} } = schema;
    const isCustomComponent = schema['x-custom'];

    // Try to get component config - first check for custom overrides, then registry
    let config: ComponentConfig | undefined;
    
    if (isCustomComponent && componentKey) {
      // For custom components, we might need to look up by key instead of name
      config = registry.get(componentKey);
    }
    
    if (!config) {
      config = registry.get(componentName);
    }

    if (!config) {
      const error = new Error(
        `Component "${isCustomComponent ? componentKey : componentName}" not found in registry`
      );
      
      console.error(error.message);
      
      if (onError) {
        onError(error, componentKey);
      }
      
      return (
        <UnknownComponent
          componentName={isCustomComponent ? componentKey : componentName}
        />
      );
    }

    const ComponentToRender = config.component;

    // Merge props in order of precedence: defaults < component props < parent props
    const baseProps = {
      ...config.defaultProps,
      ...componentProps,
      ...parentProps,
    };

    // Apply any middleware transformations (placeholder for now)
    const mergedProps = applyMiddleware(baseProps, schema, {
      formContext,
      externalContext,
      componentKey,
    });

    // Get the appropriate renderer for this component type
    const Renderer = config.renderer || getDefaultRenderer(config.type);

    if (!Renderer) {
      const error = new Error(`No renderer found for component "${componentName}"`);
      console.error(error.message);
      
      if (onError) {
        onError(error, componentKey);
      }
      
      return <UnknownComponent componentName={componentName} />;
    }

    return (
      <Renderer
        componentKey={componentKey}
        schema={schema}
        ComponentToRender={ComponentToRender}
        mergedProps={mergedProps}
      />
    );
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error(`Error rendering component "${componentKey}":`, err);
    
    if (onError) {
      onError(err, componentKey);
    }
    
    return <UnknownComponent componentName={componentKey} />;
  }
};

/**
 * Placeholder middleware system - will be enhanced when middleware system is migrated.
 */
function applyMiddleware(
  props: Record<string, any>,
  schema: any,
  context: {
    formContext?: any;
    externalContext: Record<string, any>;
    componentKey: string;
  }
): Record<string, any> {
  // Basic middleware pipeline - will be expanded
  return {
    ...props,
    'data-component-key': context.componentKey,
    'data-component': schema['x-component'],
  };
}

// Import the default renderers system
import { getDefaultRenderer as getDefaultRendererFromSystem } from './default-renderers';

/**
 * Get default renderer for a component type.
 */
function getDefaultRenderer(type?: string): React.ComponentType<RendererProps> | undefined {
  return getDefaultRendererFromSystem(type as any);
} 