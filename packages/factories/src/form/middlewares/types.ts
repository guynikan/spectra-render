import { DebugContextValue } from '../../debug/debug-context';

export type MiddlewareFn = (
  props: Record<string, any>,
  schema: any,
  context: {
    formState: Record<string, any>;
    externalContext: Record<string, any>;
    debug: DebugContextValue;
  },
) => Record<string, any>; 