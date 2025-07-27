import { ComponentConfig } from '../shared/registry/component-registry';
import { ComponentType } from '../shared/registry/renderer-registry';
import React, { createContext } from 'react';

export interface DebugConfig {
  enabled: boolean;
  logComponentResolution?: boolean;
}

export interface SpectraContextType {
  components: Record<string, ComponentConfig>;
  renderers: Record<ComponentType, React.ComponentType<any>>;
  debug: DebugConfig;
  schema?: any; // Form schema for reactions and other uses
  externalContext?: Record<string, any>; // External context
}

export const SpectraContext = createContext<SpectraContextType | null>(null); 