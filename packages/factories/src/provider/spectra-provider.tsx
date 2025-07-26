import React, { useMemo, useEffect } from 'react';
import { SpectraContext, SpectraContextType, ComponentType, DebugConfig } from './spectra-context';
import { ComponentConfig } from '../shared/registry/component-registry';

interface BaseRendererProps {
  children?: React.ReactNode;
}

interface AddonRendererProps {
  ComponentToRender: React.ComponentType<any>;
  [key: string]: any;
}

type RendererComponent<T = BaseRendererProps> = React.ComponentType<T>;

export interface SpectraProviderProps {
  children: React.ReactNode;
  components?: Record<string, ComponentConfig>;
  renderers?: Partial<Record<ComponentType, React.ComponentType<any>>>;
  debug?: DebugConfig;
  schema?: any; // Form schema for reactions and context access
}

const defaultRenderers: Record<ComponentType, React.ComponentType<any>> = {
  field: ({ children }: BaseRendererProps) => <>{children}</>,
  'field-wrapper': ({ children }: BaseRendererProps) => <>{children}</>,
  container: ({ children }: BaseRendererProps) => <>{children}</>,
  content: ({ children }: BaseRendererProps) => <>{children}</>,
  addon: ({ ComponentToRender, ...props }: AddonRendererProps) => <ComponentToRender {...props} />,
  'menu-item': ({ children }: BaseRendererProps) => <>{children}</>,
};

const defaultDebugConfig: DebugConfig = {
  enabled: false,
  logComponentResolution: false,
};

export function SpectraProvider({ children, components = {}, renderers = {}, debug = defaultDebugConfig, schema }: SpectraProviderProps) {

  const contextValue = useMemo<SpectraContextType>(() => {
    const mergedRenderers = { ...defaultRenderers, ...renderers };
    const mergedDebug = { ...defaultDebugConfig, ...debug };

    const value = {
      components,
      renderers: mergedRenderers,
      debug: mergedDebug,
      schema,
    };

    return value;
  }, [components, renderers, debug, schema]);

  return (
    <SpectraContext.Provider value={contextValue}>
      {children}
    </SpectraContext.Provider>
  );
} 