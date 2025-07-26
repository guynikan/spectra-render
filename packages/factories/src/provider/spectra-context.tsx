import React, { createContext } from 'react';

export type ComponentType = 'field' | 'field-wrapper' | 'container' | 'content' | 'addon' | 'menu-item';

export interface ComponentConfig {
  component: React.ComponentType<any>;
  type: ComponentType;
  displayName?: string;
  renderer?: React.ComponentType<any>;
}

export interface DebugConfig {
  enabled: boolean;
  logComponentResolution?: boolean;
}

export interface SpectraContextType {
  components: Record<string, ComponentConfig>;
  renderers: Record<ComponentType, React.ComponentType<any>>;
  debug: DebugConfig;
  schema?: any; // Form schema for reactions and other uses
}

export const SpectraContext = createContext<SpectraContextType | null>(null); 