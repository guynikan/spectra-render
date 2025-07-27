import React, { useMemo, useContext } from 'react';
import { SpectraContext, SpectraContextType, DebugConfig } from './spectra-context';
import { ComponentConfig } from '../shared/registry/component-registry';
import { ComponentType, getRendererRegistry } from '../shared/registry/renderer-registry';

export interface SpectraProviderProps {
  children: React.ReactNode;
  components?: Record<string, ComponentConfig>;
  renderers?: Partial<Record<ComponentType, React.ComponentType<any>>>;
  debug?: DebugConfig;
  schema?: any; // Form schema for reactions and context access
  externalContext?: Record<string, any>; // Global external context
}

const defaultDebugConfig: DebugConfig = {
  enabled: false,
  logComponentResolution: false,
};

export function SpectraProvider({ 
  children, 
  components = {}, 
  renderers = {}, 
  debug = defaultDebugConfig, 
  schema,
  externalContext = {}
}: SpectraProviderProps) {

  // Check if we're nested inside another SpectraProvider (Material-UI pattern)
  const parentContext = useContext(SpectraContext);

  const contextValue = useMemo<SpectraContextType>(() => {
    // If we have a parent context, merge with it (hierarchical override)
    if (parentContext) {
      // Use renderer registry for hierarchical merging
      const mergedRenderers = getRendererRegistry(parentContext.renderers, renderers);
      
      return {
        components: { ...parentContext.components, ...components },
        renderers: mergedRenderers,
        debug: { ...parentContext.debug, ...debug },
        schema: schema || parentContext.schema,
        externalContext: { ...parentContext.externalContext, ...externalContext },
      };
    }

    // If we're the root provider, use renderer registry with defaults
    const mergedRenderers = getRendererRegistry(undefined, renderers);
    const mergedDebug = { ...defaultDebugConfig, ...debug };

    return {
      components,
      renderers: mergedRenderers,
      debug: mergedDebug,
      schema,
      externalContext,
    };
  }, [parentContext, components, renderers, debug, schema, externalContext]);

  return (
    <SpectraContext.Provider value={contextValue}>
      {children}
    </SpectraContext.Provider>
  );
} 