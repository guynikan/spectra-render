import { MiddlewareFn } from '../../form/middlewares/types';

export const withExternalVariables: MiddlewareFn = (
  props: Record<string, any>,
  schema: any,
  context: {
    formState: Record<string, any>;
    externalContext: Record<string, any>;
    debug?: any;
  },
) => {
  const { externalContext = {} } = context;

  function processValue(value: any): any {
    if (typeof value === 'string') {
      return processStringWithExternals(value, externalContext);
    }

    if (Array.isArray(value)) {
      return value.map(processValue);
    }

    if (value && typeof value === 'object') {
      const processed: Record<string, any> = {};
      for (const [key, val] of Object.entries(value)) {
        processed[key] = processValue(val);
      }
      return processed;
    }

    return value;
  }

  const processedProps: Record<string, any> = {};
  for (const [key, value] of Object.entries(props)) {
    processedProps[key] = processValue(value);
  }

  if (schema['x-component-props']) {
    processedProps['x-component-props'] = processValue(schema['x-component-props']);
  }

  if (schema['x-ui']) {
    processedProps['x-ui'] = processValue(schema['x-ui']);
  }

  return processedProps;
};

function processStringWithExternals(str: string, externalContext: Record<string, any>): string {
  return str
    .replace(/\{([^}]+)\}/g, (match, key) => {
      return externalContext[key] || match;
    })
    .replace(/\$external\.([a-zA-Z_$][a-zA-Z0-9_$]*)/g, (match, key) => {
      return externalContext[key] || match;
    });
} 