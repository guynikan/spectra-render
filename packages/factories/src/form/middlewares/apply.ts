import { MiddlewareFn } from './types';
import { DebugContextValue } from '../../debug/debug-context';

export const applyMiddlewares = (
  props: Record<string, any>,
  schema: any,
  middlewares: MiddlewareFn[],
  context: {
    formState: Record<string, any>;
    externalContext: Record<string, any>;
    debug: DebugContextValue;
  },
) => {
  return middlewares.reduce((acc, middleware) => {
    const transformedProps = middleware(acc, schema, context);

    return {
      context,
      ...acc,
      ...transformedProps,
    };
  }, props);
}; 