'use client';

import { createContext, useContext } from 'react';
import type { ComponentConfig } from '../../shared/registry/component-registry';
import type { FormSchema } from '../schemas/form-schema.types';

interface FormFactoryContextType {
  schema: FormSchema;
  components?: Record<string, ComponentConfig>;
  renderers?: Partial<Record<string, React.ComponentType<any>>>;
  externalContext?: Record<string, any>;
}

const FormFactoryContext = createContext<FormFactoryContextType | null>(null);

export const useFormFactoryContext = () => {
  const context = useContext(FormFactoryContext);
  if (!context) {
    throw new Error('useFormFactoryContext must be used within a FormFactoryContext.Provider');
  }
  return context;
};

export { FormFactoryContext }; 