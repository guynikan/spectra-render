'use client';

import React from 'react';
import { getComponentRegistry, getRendererRegistry, ComponentType } from '../registry/component-registry';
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
    
    // Get unified registry and use provided renderers (already merged in form-component-renderer)
    const registry = getComponentRegistry(undefined, components);
    const renderers = localRenderers || getRendererRegistry();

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

    const Renderer = (config.type ? renderers[config.type as ComponentType] : null) || config.renderer;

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