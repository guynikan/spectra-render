"use client";

import { MenuSchema } from "../schemas/menu-schema.types";
import { MenuSetup } from "../renderers/menu-setup";
import { RenderSpec } from "../../shared/registry/component-registry";
import { SpectraProvider } from "@/provider/spectra-provider";
import type { ComponentType } from "../../shared/registry/renderer-registry";

interface MenuFactoryProps {
  schema: MenuSchema;
  components?: Record<string, RenderSpec>;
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
      <MenuSetup 
        key={rootComponentKey} 
        componentKey={rootComponentKey} 
        schema={schema} 
      />
    </SpectraProvider>
  );
}
