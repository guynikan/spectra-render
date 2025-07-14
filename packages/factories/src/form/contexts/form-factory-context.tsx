import React, { createContext, useContext, ReactNode } from 'react';
import type { FormSchema } from '../schemas/form-schema.types';
import type { ComponentConfig } from '../registry/component-registry';

/**
 * Context value for the Form Factory.
 */
export interface FormFactoryContextType {
  /** The form schema being rendered */
  schema: FormSchema;
  /** Custom component configurations */
  components?: Record<string, ComponentConfig>;
  /** External context data available to all components */
  externalContext?: Record<string, any>;
}

/**
 * React Context for Form Factory configuration and state.
 */
export const FormFactoryContext = createContext<FormFactoryContextType | undefined>(undefined);

/**
 * Props for the Form Factory Provider.
 */
export interface FormFactoryProviderProps {
  /** The form schema to render */
  schema: FormSchema;
  /** Custom component configurations */
  components?: Record<string, ComponentConfig>;
  /** External context data available to all components */
  externalContext?: Record<string, any>;
  /** Child components */
  children: ReactNode;
}

/**
 * Provider component for Form Factory context.
 */
export const FormFactoryProvider: React.FC<FormFactoryProviderProps> = ({
  schema,
  components,
  externalContext,
  children,
}) => {
  const value: FormFactoryContextType = {
    schema,
    components,
    externalContext,
  };

  return (
    <FormFactoryContext.Provider value={value}>
      {children}
    </FormFactoryContext.Provider>
  );
};

/**
 * Hook to access the Form Factory context.
 * Must be used within a FormFactoryProvider.
 */
export function useFormFactory(): FormFactoryContextType {
  const context = useContext(FormFactoryContext);
  if (!context) {
    throw new Error('useFormFactory deve ser usado dentro de um FormFactoryProvider');
  }
  return context;
}

/**
 * Hook to access only the form schema.
 */
export function useFormSchema(): FormSchema {
  const { schema } = useFormFactory();
  return schema;
}

/**
 * Hook to access custom components.
 */
export function useFormComponents(): Record<string, ComponentConfig> | undefined {
  const { components } = useFormFactory();
  return components;
}

/**
 * Hook to access external context.
 */
export function useExternalContext(): Record<string, any> | undefined {
  const { externalContext } = useFormFactory();
  return externalContext;
} 