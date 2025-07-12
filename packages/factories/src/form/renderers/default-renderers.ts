import type { FormComponentType } from '../schemas/form-schema.types';
import type { RendererProps } from '../registry/component-registry';
import { FieldRenderer } from './field-renderer';
import { ContainerRenderer } from './container-renderer';
import { ContentRenderer } from './content-renderer';
import { AddonRenderer } from './addon-renderer';

/**
 * Default renderers for each component type.
 * These renderers are automatically assigned to components based on their type.
 */
export const defaultRenderers: Record<FormComponentType, React.ComponentType<RendererProps>> = {
  field: FieldRenderer,
  container: ContainerRenderer,
  content: ContentRenderer,
  addon: AddonRenderer,
};

/**
 * Get the default renderer for a given component type.
 */
export function getDefaultRenderer(type?: FormComponentType): React.ComponentType<RendererProps> | undefined {
  if (!type) return undefined;
  return defaultRenderers[type];
}

/**
 * Check if a component type has a default renderer.
 */
export function hasDefaultRenderer(type?: FormComponentType): boolean {
  return type ? type in defaultRenderers : false;
}

/**
 * Get all available default renderer types.
 */
export function getAvailableRendererTypes(): FormComponentType[] {
  return Object.keys(defaultRenderers) as FormComponentType[];
} 