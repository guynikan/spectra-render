import React, { ReactNode } from 'react';
import {
  useForm,
  FormProvider,
  UseFormReturn,
  FieldValues,
  DefaultValues,
  SubmitHandler,
} from 'react-hook-form';
import type { FormSchema } from '../schemas/form-schema.types';
import { buildInitialValuesFromSchema } from '../../shared/utils/build-initial-values';
import { FormFactoryProvider } from '../contexts/form-factory-context';
import { DebugProvider, DebugButton, DebugPanel } from '../../debug';
import type { DebugConfig } from '../../debug';

/**
 * Props for the FormComposer component.
 */
export interface FormComposerProps<TFormValues extends FieldValues = any> {
  /** The form schema to render */
  schema: FormSchema;
  /** Initial values for the form fields */
  initialValues?: Partial<TFormValues>;
  /** Submit handler for the form */
  onSubmit: SubmitHandler<TFormValues>;
  /** Validation mode for the form */
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit' | 'onTouched' | 'all';
  /** Re-validation mode for the form */
  reValidateMode?: 'onChange' | 'onBlur' | 'onSubmit';
  /** Custom component configurations */
  components?: Record<string, any>;
  /** External context data available to all components */
  externalContext?: Record<string, any>;
  /** Debug mode flag */
  debug?: boolean;
  /** Debug configuration */
  debugConfig?: DebugConfig;
  /** Show debug button */
  showDebugButton?: boolean;
  /** Show debug panel */
  showDebugPanel?: boolean;
  /** Error handler for form rendering errors */
  onError?: (error: Error, componentKey: string) => void;
  /** Child render function that receives form context */
  children: (params: {
    formContext: UseFormReturn<TFormValues>;
    handleSubmit: UseFormReturn<TFormValues>['handleSubmit'];
  }) => ReactNode;
}

/**
 * FormComposer - A higher-order component that provides form state management
 * and context for Form Factory components.
 * 
 * This component sets up the necessary providers and form context for rendering
 * dynamic forms using React Hook Form and the Form Factory system.
 * 
 * @example
 * ```tsx
 * <FormComposer
 *   schema={formSchema}
 *   initialValues={initialData}
 *   onSubmit={handleSubmit}
 * >
 *   {({ formContext, handleSubmit }) => (
 *     <form onSubmit={handleSubmit}>
 *       <FormFactoryV2 
 *         components={customComponents}
 *         externalContext={externalContext}
 *       />
 *       <button type="submit">Submit</button>
 *     </form>
 *   )}
 * </FormComposer>
 * ```
 */
export function FormComposer<TFormValues extends FieldValues = any>({
  schema,
  initialValues = {},
  onSubmit,
  validationMode = 'onChange',
  reValidateMode = 'onChange',
  components,
  externalContext,
  debug = false,
  debugConfig,
  showDebugButton = true,
  showDebugPanel = true,
  onError,
  children,
}: FormComposerProps<TFormValues>) {
  // Validate schema
  if (!schema || typeof schema !== 'object') {
    const error = new Error('FormComposer requires a valid schema object');
    console.error(error);
    if (onError) {
      onError(error, 'root');
    }
    return null;
  }

  // Build default values from schema and merge with provided initial values
  const defaultValues = {
    ...buildInitialValuesFromSchema(schema),
    ...initialValues,
  } as DefaultValues<TFormValues>;

  // Set up form context with React Hook Form
  const formContext = useForm<TFormValues>({
    defaultValues,
    mode: validationMode,
    reValidateMode,
    shouldUseNativeValidation: false,
    shouldUnregister: false,
  });

  const handleSubmit = formContext.handleSubmit(onSubmit);

  // Configure debug with form composer settings
  const mergedDebugConfig: DebugConfig = {
    enabled: debug,
    ...debugConfig,
  };

  return (
    <DebugProvider config={mergedDebugConfig}>
      <FormFactoryProvider
        schema={schema}
        components={components}
        externalContext={externalContext}
        debug={debug}
        onError={onError}
      >
        <FormProvider {...formContext}>
          {children({ formContext, handleSubmit: formContext.handleSubmit })}
          {/* Optional debug components */}
          {debug && showDebugButton && <DebugButton />}
          {debug && showDebugPanel && <DebugPanel />}
        </FormProvider>
      </FormFactoryProvider>
    </DebugProvider>
  );
}

// Export types for convenience
export type { FormSchema } from '../schemas/form-schema.types';
export type { UseFormReturn, FieldValues, SubmitHandler } from 'react-hook-form';
export type { DebugConfig } from '../../debug'; 