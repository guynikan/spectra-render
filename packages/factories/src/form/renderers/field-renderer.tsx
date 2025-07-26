'use client';

import { useState } from 'react';
import { MiddlewareFn } from '../middlewares/types';
import { applyMiddlewares } from '../middlewares/apply';
import { withCpfValidation } from '../middlewares/with-cpf-validation';
import { withRules } from '../middlewares/withRules';
import { withDateRulesToProps } from '../middlewares/with-date-rules-to-props';
import { withOptions } from '../middlewares/with-options';
import { useReactions } from '../reactions/use-reactions';
import { useFormFactory } from '../contexts/form-factory-context';
import { useDebug } from '../../debug/debug-context';
import { withPhoneValidation } from '../middlewares/with-phone-validation';
import { useFormContext } from 'react-hook-form';

interface FieldRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: (props: any) => JSX.Element;
  mergedProps: any;
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { components = {}, externalContext = {} } = useFormFactory();
  const formContext = useFormContext();
  const formValues = formContext.watch();
  const [dynamicProps, setDynamicProps] = useState({});
  const debug = useDebug();

  const fieldMiddlewarePipeline: MiddlewareFn[] = [
    withCpfValidation,
    withRules,
    withDateRulesToProps,
    withOptions,
    withPhoneValidation,
  ];

  const baseFieldProps = {
    name: componentKey,
    'data-test-id': componentKey,
    ...mergedProps,
  };

  const processedFieldProps = applyMiddlewares(baseFieldProps, schema, fieldMiddlewarePipeline, {
    formState: formValues,
    externalContext,
    debug,
  });

  useReactions({
    fieldKey: componentKey,
    schema,
    setFieldProps: (key, props) => {
      if (key === componentKey) {
        setDynamicProps((prev) => ({ ...prev, ...props }));
      }
    },
  });

  const FormFieldComponent = components.FormField?.render || (({ children }: { children: React.ReactNode }) => children);

  return (
    <FormFieldComponent key={componentKey} {...(schema['x-ui'] || {})}>
      <ComponentToRender {...processedFieldProps} {...dynamicProps} />
    </FormFieldComponent>
  );
};
