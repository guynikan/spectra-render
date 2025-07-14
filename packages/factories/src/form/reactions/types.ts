import { UseFormReturn } from 'react-hook-form';
import { FormSchema } from '../schemas/form-schema.types';
import { DebugContextValue } from '../../debug/debug-context';

export interface RuntimeReactionContext {
  fieldKey: string;
  schema: any;
  fullSchema: FormSchema;
  form: UseFormReturn;
  setFieldProps: (fieldKey: string, props: Record<string, any>) => void;
  debug?: DebugContextValue;
}

export type DefaultReaction = (context: RuntimeReactionContext) => void; 