'use client';

import React from 'react';
import { getComponentRegistry, defaultTypeRenderers, ComponentType } from '../registry/component-registry';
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
  externalContext: Record<string, any>;
  state: any;
  middlewares: MiddlewareFn[];
  debug?: any;
}

export function createComponentRenderer(
  getFactoryContext: () => FactoryContext,
  factoryType: 'form' | 'menu' = 'form'
) {
  return function ComponentRenderer({ componentKey, schema, parentProps = {} }: ComponentRendererProps) {
    const { components, externalContext, state, middlewares, debug } = getFactoryContext();
    
    // Get registry with correct factory type
    const registry = getComponentRegistry(factoryType);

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
      ...componentProps,
      ...parentProps,
    };

    const mergedProps = applyMiddlewares(baseProps, schema, middlewares, {
      formState: state,
      externalContext,
      debug,
    });

    const Renderer = config.renderer || (config.type && config.type in defaultTypeRenderers ? defaultTypeRenderers[config.type as ComponentType] : null);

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