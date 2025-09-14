'use client';

import React from 'react';
import { applyMiddlewares } from '../../form/middlewares/apply';
import { MiddlewareFn } from '../../form/middlewares/types';
import { resolveSpec, type ResolutionSuccess } from './resolution/spec-resolver';
import type { RenderSpec } from '../registry/component-registry';

export interface RendererProps {
  componentKey: string;
  schema: any;
  parentProps?: any;
}

export interface FactorySetupResult {
  components: Record<string, RenderSpec>;
  renderers?: Partial<Record<string, React.ComponentType<any>>>;
  externalContext: Record<string, any>;
  state: any;
  middlewares: MiddlewareFn[];
  debug?: any;
}

export function RendererOrchestrator(
  getFactorySetup: () => FactorySetupResult
) {
  return function Renderer({ componentKey, schema, parentProps = {} }: RendererProps) {
    const { components, renderers: localRenderers, externalContext, state, middlewares, debug } = getFactorySetup();
    
    // Parse schema
    const { 'x-component-props': componentProps = {} } = schema;

    // 🔧 UNIFIED SPEC RESOLUTION: Component + Renderer + Error Handling  
    const resolution = resolveSpec(
      schema, 
      componentKey, 
      components, 
      localRenderers, 
      debug?.enabled
    );
    
    // If resolution failed, UnknownComponent is returned directly
    if (React.isValidElement(resolution)) {
      return resolution;
    }

    // Extract successful resolution (type narrowing)
    const { renderSpec, componentToRender, rendererComponent } = resolution as ResolutionSuccess;

    // Props Processing
    const baseProps = {
      ...renderSpec.defaultProps,
      ...parentProps,
      ...(Object.keys(componentProps).length > 0 ? { 'x-component-props': componentProps } : {}),
    };

    // Middleware Application
    const mergedProps = applyMiddlewares(baseProps, schema, middlewares, {
      formState: state,
      externalContext,
      debug,
    });

    // Final Rendering
    const RendererComponent = rendererComponent;
    return (
      <RendererComponent
        componentKey={componentKey}
        schema={schema}
        ComponentToRender={componentToRender}
        mergedProps={mergedProps}
      />
    );
  };
} 