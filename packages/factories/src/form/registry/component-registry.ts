import React from 'react';
import type { FormComponentType } from '../schemas/form-schema.types';

/**
 * Configuration object for registering a component in the form factory.
 */
export interface ComponentConfig {
  /** The React component to render */
  component: React.ComponentType<any>;
  /** The type category of the component */
  type?: FormComponentType;
  /** Display name for debugging */
  displayName?: string;
  /** Default props applied to the component */
  defaultProps?: Record<string, any>;
  /** Custom renderer for this component */
  renderer?: React.ComponentType<any>;
}

/**
 * Props passed to component renderers.
 */
export interface RendererProps {
  componentKey: string;
  schema: any; // Will be properly typed when we migrate schema types
  ComponentToRender: React.ComponentType<any>;
  mergedProps: Record<string, any>;
}

/**
 * Factory function to create a properly configured component config.
 * Automatically assigns default renderers and props based on component type.
 */
export function createComponentConfig(
  config: Omit<ComponentConfig, 'renderer'> & { renderer?: React.ComponentType<any> },
): ComponentConfig {
  return {
    ...config,
    renderer: config.renderer || (config.type ? getDefaultRenderer(config.type) : undefined),
    defaultProps: {
      ...getDefaultPropsForType(config.type),
      ...config.defaultProps,
    },
  };
}

// Import the default renderers system
import { getDefaultRenderer as getDefaultRendererFromSystem } from '../renderers/default-renderers';

/**
 * Get the default renderer for a given component type.
 */
function getDefaultRenderer(type: FormComponentType): React.ComponentType<any> | undefined {
  return getDefaultRendererFromSystem(type);
}

/**
 * Get default props for a component type.
 */
function getDefaultPropsForType(type?: FormComponentType): Record<string, any> {
  if (!type) return {};
  
  const defaultTypeProps: Record<FormComponentType, Record<string, any>> = {
    field: { fullWidth: true },
    container: {},
    content: {},
    addon: {},
  };
  
  return defaultTypeProps[type] || {};
}

/**
 * Base component registry class for managing form components.
 * Provides type-safe registration and retrieval of components.
 */
export class FormComponentRegistry {
  private registry = new Map<string, ComponentConfig>();
  private overrides = new Map<string, Partial<ComponentConfig>>();

  /**
   * Register a component in the registry.
   */
  register(name: string, config: ComponentConfig): void {
    this.registry.set(name, config);
  }

  /**
   * Register multiple components at once.
   */
  registerMany(components: Record<string, ComponentConfig>): void {
    Object.entries(components).forEach(([name, config]) => {
      this.register(name, config);
    });
  }

  /**
   * Add or update component overrides (for customization).
   */
  override(name: string, config: Partial<ComponentConfig>): void {
    this.overrides.set(name, {
      ...this.overrides.get(name),
      ...config,
    });
  }

  /**
   * Get a component configuration by name.
   */
  get(name: string): ComponentConfig | undefined {
    const base = this.registry.get(name);
    if (!base) return undefined;

    const override = this.overrides.get(name);
    if (!override) return base;

    return {
      ...base,
      ...override,
      defaultProps: {
        ...base.defaultProps,
        ...override.defaultProps,
      },
    };
  }

  /**
   * Get all registered components with overrides applied.
   */
  getAll(): Record<string, ComponentConfig> {
    const result: Record<string, ComponentConfig> = {};
    
    for (const [name] of this.registry) {
      const config = this.get(name);
      if (config) {
        result[name] = config;
      }
    }
    
    return result;
  }

  /**
   * Check if a component is registered.
   */
  has(name: string): boolean {
    return this.registry.has(name);
  }

  /**
   * Remove a component from the registry.
   */
  unregister(name: string): boolean {
    this.overrides.delete(name);
    return this.registry.delete(name);
  }

  /**
   * Clear all overrides.
   */
  clearOverrides(): void {
    this.overrides.clear();
  }

  /**
   * Get all component names.
   */
  getComponentNames(): string[] {
    return Array.from(this.registry.keys());
  }

  /**
   * Get components by type.
   */
  getByType(type: FormComponentType): Record<string, ComponentConfig> {
    const result: Record<string, ComponentConfig> = {};
    
    for (const [name] of this.registry) {
      const config = this.get(name);
      if (config?.type === type) {
        result[name] = config;
      }
    }
    
    return result;
  }
}

// Global registry instance
const globalFormRegistry = new FormComponentRegistry();

/**
 * Register a component in the global form registry.
 */
export function registerFormComponent(name: string, config: ComponentConfig): void {
  globalFormRegistry.register(name, config);
}

/**
 * Register multiple components in the global form registry.
 */
export function registerFormComponents(components: Record<string, ComponentConfig>): void {
  globalFormRegistry.registerMany(components);
}

/**
 * Add component overrides to the global form registry.
 */
export function overrideFormComponent(name: string, config: Partial<ComponentConfig>): void {
  globalFormRegistry.override(name, config);
}

/**
 * Get the global form component registry.
 */
export function getFormComponentRegistry(): FormComponentRegistry {
  return globalFormRegistry;
}

/**
 * Get a component from the global registry.
 */
export function getFormComponent(name: string): ComponentConfig | undefined {
  return globalFormRegistry.get(name);
}

/**
 * Get all components from the global registry.
 */
export function getAllFormComponents(): Record<string, ComponentConfig> {
  return globalFormRegistry.getAll();
}

/**
 * Legacy compatibility function - maintains API compatibility.
 * @deprecated Use getFormComponentRegistry().getAll() instead
 */
export function getComponentRegistry(): Record<string, ComponentConfig> {
  return getAllFormComponents();
}

/**
 * Legacy compatibility function - maintains API compatibility.
 * @deprecated Use registerFormComponent instead
 */
export function registerComponent(name: string, config: Partial<ComponentConfig>): void {
  if (globalFormRegistry.has(name)) {
    globalFormRegistry.override(name, config);
  } else {
    // If it's a new component, we need a full config
    const fullConfig = config as ComponentConfig;
    globalFormRegistry.register(name, fullConfig);
  }
} 