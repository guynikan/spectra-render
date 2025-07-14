'use client';

import { getComponentRegistry, defaultTypeRenderers } from '../registry/component-registry';
import { applyMiddlewares } from '../middlewares/apply';
import { MiddlewareFn } from '../middlewares/types';
import { UnknownComponent } from '../components/unknown-component';
import { useFormContext } from 'react-hook-form';
import { useFormFactory } from '../contexts/form-factory-context';
import { useDebug } from '../../debug/debug-context';

interface ComponentRendererProps {
  componentKey: string;
  schema: any;
  parentProps?: any;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  componentKey,
  schema,
  parentProps = {},
}) => {
  const { watch } = useFormContext();
  const debug = useDebug();
  const { components = {}, externalContext = {} } = useFormFactory();
  const formState = watch();

  const registry = getComponentRegistry();

  const { 'x-component': componentName, 'x-component-props': componentProps = {} } = schema;
  const isCustom = schema['x-custom'];

  let config;
  if (isCustom && components[componentKey]) {
    config = components[componentKey];
  } else {
    config = components[componentName] ?? registry[componentName];
  }

  if (!config) {
    console.error(
      `Component ${isCustom && components[componentKey] ? componentKey : componentName} not registered`,
    );
    return (
      <UnknownComponent
        componentName={isCustom && components[componentKey] ? componentKey : componentName}
      />
    );
  }

  const ComponentToRender = config.component;

  const baseProps = {
    ...config.defaultProps,
    ...componentProps,
    ...parentProps,
  };

  const globalMiddlewarePipeline: MiddlewareFn[] = [];

  const mergedProps = applyMiddlewares(baseProps, schema, globalMiddlewarePipeline, {
    formState,
    externalContext,
    debug,
  });

  const Renderer = config.renderer || (config.type ? defaultTypeRenderers[config.type] : null);

  if (!Renderer) {
    console.error(`No renderer found for component ${componentName}`);
    return <UnknownComponent componentName={componentName} />;
  }

  return (
    <Renderer
      componentKey={componentKey}
      schema={schema}
      ComponentToRender={ComponentToRender}
      mergedProps={mergedProps}
    />
  );
};
