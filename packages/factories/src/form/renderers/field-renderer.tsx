'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { FormField } from '../components/form/form-field';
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

interface FieldRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: React.ComponentType<any>;
  mergedProps: any;
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const { watch } = useFormContext();
  const { externalContext = {} } = useFormFactory();
  const formValues = watch();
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

  return (
    <FormField key={componentKey} {...(schema['x-ui'] || {})}>
      <ComponentToRender {...processedFieldProps} {...dynamicProps} />
    </FormField>
  );
};
