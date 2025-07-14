'use client';

import { ReactNode } from 'react';
import {
  useForm,
  FormProvider,
  UseFormReturn,
  FieldValues,
  DefaultValues,
  SubmitHandler,
} from 'react-hook-form';
import { FormContainer } from 'react-hook-form-mui';
import type { FormSchema } from '../schemas/form-schema.types';
import { buildInitialValuesFromSchema } from '../../shared/utils/build-initial-values';
import { FormFactoryContext } from '../contexts/form-factory-context';
import { DebugProvider } from '../../debug/debug-context';
import { DebugPanel } from '../../debug/debug-panel';
import { DebugButton } from '../../debug/debug-button';

interface FormComposerProps<TFormValues extends FieldValues = any> {
  schema: FormSchema;
  initialValues?: Partial<TFormValues>;
  onSubmit: SubmitHandler<TFormValues>;
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit' | 'onTouched' | 'all';
  reValidateMode?: 'onChange' | 'onBlur' | 'onSubmit';
  children: (params: {
    formContext: UseFormReturn<TFormValues>;
    handleSubmit: UseFormReturn<TFormValues>['handleSubmit'];
  }) => ReactNode;
}

export function FormComposer<TFormValues extends FieldValues = any>({
  schema,
  initialValues = {},
  onSubmit,
  validationMode = 'onChange',
  reValidateMode = 'onChange',
  children,
}: FormComposerProps<TFormValues>) {
  const defaultValues = {
    ...buildInitialValuesFromSchema(schema),
    ...initialValues,
  } as DefaultValues<TFormValues>;

  const formContext = useForm<TFormValues>({
    defaultValues,
    mode: validationMode,
    reValidateMode,
    shouldUseNativeValidation: false,
    shouldUnregister: false,
  });

  const handleSubmit = formContext.handleSubmit(onSubmit);

  return (
    <DebugProvider>
      <FormFactoryContext.Provider value={{ 
        schema,
      }}>
        <FormProvider {...formContext}>
          <FormContainer formContext={formContext} handleSubmit={handleSubmit}>
            {children({ formContext, handleSubmit: formContext.handleSubmit })}
            <DebugButton />
            <DebugPanel />
          </FormContainer>
        </FormProvider>
      </FormFactoryContext.Provider>
    </DebugProvider>
  );
} 