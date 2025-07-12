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
  /** Debug mode flag */
  debug?: boolean;
  /** Error handler for component rendering errors */
  onError?: (error: Error, componentKey: string) => void;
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
  /** Debug mode flag */
  debug?: boolean;
  /** Error handler for component rendering errors */
  onError?: (error: Error, componentKey: string) => void;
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
  debug = false,
  onError,
  children,
}) => {
  const contextValue: FormFactoryContextType = {
    schema,
    components,
    externalContext,
    debug,
    onError,
  };

  return (
    <FormFactoryContext.Provider value={contextValue}>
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
    throw new Error(
      'useFormFactory must be used within a FormFactoryProvider. ' +
      'Make sure to wrap your component with <FormFactoryProvider> or use <FormFactoryV2> which provides the context automatically.'
    );
  }
  
  return context;
}

/**
 * Hook to access the form schema from the context.
 */
export function useFormSchema(): FormSchema {
  const { schema } = useFormFactory();
  return schema;
}

/**
 * Hook to access custom components from the context.
 */
export function useFormComponents(): Record<string, ComponentConfig> | undefined {
  const { components } = useFormFactory();
  return components;
}

/**
 * Hook to access external context data.
 */
export function useExternalContext(): Record<string, any> | undefined {
  const { externalContext } = useFormFactory();
  return externalContext;
}

/**
 * Hook to check if debug mode is enabled.
 */
export function useFormDebug(): boolean {
  const { debug } = useFormFactory();
  return debug || false;
}

/**
 * Hook to access the error handler.
 */
export function useFormErrorHandler(): ((error: Error, componentKey: string) => void) | undefined {
  const { onError } = useFormFactory();
  return onError;
} 