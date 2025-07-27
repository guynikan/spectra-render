import React, { useMemo, useContext } from 'react';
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
  externalContext?: Record<string, any>; // Global external context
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

export function SpectraProvider({ 
  children, 
  components = {}, 
  renderers = {}, 
  debug = defaultDebugConfig, 
  schema,
  externalContext = {}
}: SpectraProviderProps) {

  const parentContext = useContext(SpectraContext);

  const contextValue = useMemo<SpectraContextType>(() => {
    // If we have a parent context, merge with it (hierarchical override)
    if (parentContext) {
      return {
        components: { ...parentContext.components, ...components },
        renderers: { ...parentContext.renderers, ...renderers } as Record<ComponentType, React.ComponentType<any>>,
        debug: { ...parentContext.debug, ...debug },
        schema: schema || parentContext.schema,
        externalContext: { ...parentContext.externalContext, ...externalContext },
      };
    }

    // If we're the root provider, use defaults
    const mergedRenderers = { ...defaultRenderers, ...renderers };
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