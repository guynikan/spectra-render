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

function getOrderedProperties(properties: MenuSchema["properties"]) {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.["x-ui"]?.order ?? 0;
    const orderB = b?.["x-ui"]?.order ?? 0;
    return orderA - orderB;
  });
}

export function MenuFactory({
  schema,
  components = {},
  renderers = {},
  externalContext = {},
}: MenuFactoryProps) {
  return (
    <SpectraProvider
      components={components}
      renderers={renderers}
      schema={schema}
      externalContext={externalContext}
    >
      {getOrderedProperties(schema.properties).map(([key, section]) => (
        <MenuComponentRenderer key={key} componentKey={key} schema={section} />
      ))}
    </SpectraProvider>
  );
}
