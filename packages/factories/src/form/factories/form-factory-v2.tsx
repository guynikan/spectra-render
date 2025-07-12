import React from 'react';
import type { FormSchema } from '../schemas/form-schema.types';
import type { ComponentConfig } from '../registry/component-registry';
import { FormFactoryProvider, useFormFactory } from '../contexts/form-factory-context';
import { ComponentRenderer } from '../renderers/component-renderer';

/**
 * Props for the Form Factory V2 component.
 */
export interface FormFactoryV2Props {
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
  /** Additional CSS class name */
  className?: string;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Additional props to pass to the root container */
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
}

/**
 * Internal component that renders the form sections.
 * This component assumes it's already within a FormFactoryProvider.
 */
const FormFactoryRenderer: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
}> = ({ className, style, containerProps }) => {
  const { schema, externalContext, onError } = useFormFactory();

  // Sort properties by order if specified in x-ui
  const sortedSections = getSortedFormSections(schema.properties);

  return (
    <div 
      className={className}
      style={style}
      data-form-factory="v2"
      {...containerProps}
    >
      {sortedSections.map(([sectionKey, sectionSchema]) => (
        <ComponentRenderer
          key={sectionKey}
          componentKey={sectionKey}
          schema={sectionSchema}
          externalContext={externalContext}
          onError={onError}
        />
      ))}
    </div>
  );
};

/**
 * Form Factory V2 - The main component for rendering dynamic forms.
 * 
 * This component automatically provides the necessary context and renders
 * all form sections based on the provided schema.
 * 
 * @example
 * ```tsx
 * <FormFactoryV2 
 *   schema={formSchema}
 *   components={customComponents}
 *   externalContext={{ user, tenant }}
 *   debug={true}
 * />
 * ```
 */
export const FormFactoryV2: React.FC<FormFactoryV2Props> = ({
  schema,
  components,
  externalContext,
  debug = false,
  onError,
  className,
  style,
  containerProps,
}) => {
  // Validate schema
  if (!schema || typeof schema !== 'object') {
    const error = new Error('FormFactoryV2 requires a valid schema object');
    console.error(error);
    if (onError) {
      onError(error, 'root');
    }
    return (
      <div className="form-factory-error">
        <p>Invalid schema provided to FormFactoryV2</p>
      </div>
    );
  }

  if (schema.type !== 'object') {
    const error = new Error('FormFactoryV2 schema must have type: "object"');
    console.error(error);
    if (onError) {
      onError(error, 'root');
    }
    return (
      <div className="form-factory-error">
        <p>Schema must have type: "object"</p>
      </div>
    );
  }

  if (!schema.properties || typeof schema.properties !== 'object') {
    const error = new Error('FormFactoryV2 schema must have properties object');
    console.error(error);
    if (onError) {
      onError(error, 'root');
    }
    return (
      <div className="form-factory-error">
        <p>Schema must have properties object</p>
      </div>
    );
  }

  return (
    <FormFactoryProvider
      schema={schema}
      components={components}
      externalContext={externalContext}
      debug={debug}
      onError={onError}
    >
      <FormFactoryRenderer
        className={className}
        style={style}
        containerProps={containerProps}
      />
    </FormFactoryProvider>
  );
};

/**
 * Get sorted form sections based on their order configuration.
 */
function getSortedFormSections(properties: FormSchema['properties']): Array<[string, any]> {
  return Object.entries(properties).sort(([, a], [, b]) => {
    const orderA = a?.['x-ui']?.order ?? 0;
    const orderB = b?.['x-ui']?.order ?? 0;
    return orderA - orderB;
  });
}

// Export commonly used types for convenience
export type { FormSchema } from '../schemas/form-schema.types';
export type { ComponentConfig } from '../registry/component-registry'; 