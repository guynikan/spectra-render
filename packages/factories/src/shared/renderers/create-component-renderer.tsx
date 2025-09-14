'use client';

import React from 'react';
import { getComponentRegistry } from '../registry/component-registry';
import { getRendererForType, ComponentType } from '../registry/renderer-registry';
import { applyMiddlewares } from '../../form/middlewares/apply';
import { MiddlewareFn } from '../../form/middlewares/types';
import { UnknownComponent } from '../../form/components/unknown-component';

export interface ComponentRendererProps {
  componentKey: string;
  schema: any;
  parentProps?: any;
}

export interface FactoryContext {
  components: Record<string, any>;
  renderers?: Partial<Record<string, React.ComponentType<any>>>;
  externalContext: Record<string, any>;
  state: any;
  middlewares: MiddlewareFn[];
  debug?: any;
}

export function createComponentRenderer(
  getFactoryContext: () => FactoryContext
) {
  return function ComponentRenderer({ componentKey, schema, parentProps = {} }: ComponentRendererProps) {
    const { components, renderers: localRenderers, externalContext, state, middlewares, debug } = getFactoryContext();
    
    // Get unified registry
    const registry = getComponentRegistry(undefined, components);

    const { 'x-component': componentName, 'x-component-props': componentProps = {} } = schema;
    const isCustom = schema['x-custom'];

    let config;
    if (isCustom && components[componentKey]) {
      config = components[componentKey];
    } else {
      config = components[componentName] ?? registry[componentName];
    }

    if (!config) {
      const displayName = isCustom && components[componentKey] ? componentKey : componentName;
      console.error(`Unknown Component: "${displayName}" is not registered in the component registry.`);
      return <UnknownComponent componentName={displayName} />;
    }

    const ComponentToRender = config.render || config.component;

    const baseProps = {
      ...config.defaultProps,
      ...parentProps,
      ...(Object.keys(componentProps).length > 0 ? { 'x-component-props': componentProps } : {}),
    };

    const mergedProps = applyMiddlewares(baseProps, schema, middlewares, {
      formState: state,
      externalContext,
      debug,
    });
    
    // Use centralized renderer registry with hierarchical resolution
    const Renderer = config.renderer || (config.type 
      ? getRendererForType(config.type as ComponentType, undefined, localRenderers, debug?.enabled)
      : null
    );

    if (!Renderer) {
      console.error(`No renderer found for component ${componentName}`);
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
  };
} 