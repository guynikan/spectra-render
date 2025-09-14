"use client";

import { MenuSchema } from "../schemas/menu-schema.types";
import { MenuComponentRenderer } from "../renderers/menu-component-renderer";
import { ComponentConfig } from "../../shared/registry/component-registry";
import { SpectraProvider } from "@/provider/spectra-provider";
import type { ComponentType } from "../../shared/registry/renderer-registry";

interface MenuFactoryProps {
  schema: MenuSchema;
  components?: Record<string, ComponentConfig>;
  renderers?: Partial<Record<ComponentType, React.ComponentType<any>>>;
  externalContext?: Record<string, any>;
}

export function MenuFactory({
  schema,
  components = {},
  renderers = {},
  externalContext = {},
}: MenuFactoryProps) {
  const rootComponentKey = (schema as any)['x-component'];
  
  return (
    <SpectraProvider
      components={components}
      renderers={renderers}
      schema={schema}
      externalContext={externalContext}
    >
      <MenuComponentRenderer 
        key={rootComponentKey} 
        componentKey={rootComponentKey} 
        schema={schema} 
      />
    </SpectraProvider>
  );
}
