import React, { useState, useEffect } from 'react';
import type { RendererProps } from '../registry/component-registry';

/**
 * Field renderer for form input components like InputText, DatePicker, etc.
 * This renderer handles form fields with validation, reactions, and middleware.
 */
export const FieldRenderer: React.FC<RendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const [dynamicProps, setDynamicProps] = useState<Record<string, any>>({});

  // Process field-specific props
  const baseFieldProps = {
    name: componentKey,
    'data-test-id': componentKey,
    'data-field-type': schema['x-component'],
    ...mergedProps,
  };

  // Apply field middleware (placeholder - will be enhanced when middleware system is migrated)
  const processedFieldProps = applyFieldMiddleware(baseFieldProps, schema, {
    componentKey,
    formContext: mergedProps.formContext,
    externalContext: mergedProps.externalContext,
  });

  // Handle reactions (placeholder - will be enhanced when reactions system is migrated)
  useEffect(() => {
    if (schema['x-reactions']) {
      const reactions = processReactions(schema['x-reactions'], {
        componentKey,
        formContext: mergedProps.formContext,
        externalContext: mergedProps.externalContext,
      });
      setDynamicProps(reactions);
    }
  }, [schema, componentKey, mergedProps.formContext, mergedProps.externalContext]);

  // Get layout configuration
  const layoutConfig = schema['x-ui'] || {};

  // Final props with dynamic reactions applied
  const finalProps = {
    ...processedFieldProps,
    ...dynamicProps,
  };

  return (
    <FormFieldWrapper layoutConfig={layoutConfig} componentKey={componentKey}>
      <ComponentToRender {...finalProps} />
    </FormFieldWrapper>
  );
};

/**
 * Wrapper component for form fields that handles layout and styling.
 */
interface FormFieldWrapperProps {
  layoutConfig: Record<string, any>;
  componentKey: string;
  children: React.ReactNode;
}

const FormFieldWrapper: React.FC<FormFieldWrapperProps> = ({
  layoutConfig,
  componentKey,
  children,
}) => {
  const { grid, order, ...otherLayoutProps } = layoutConfig;

  // Build CSS classes based on layout config
  const className = buildFieldClassName(grid, order);

  return (
    <div
      className={className}
      data-field-key={componentKey}
      data-order={order}
      style={{ order }}
      {...otherLayoutProps}
    >
      {children}
    </div>
  );
};

/**
 * Build CSS class name for field layout.
 * This is a simplified version - will be enhanced based on the UI framework used.
 */
function buildFieldClassName(grid?: { xs?: number; md?: number }, order?: number): string {
  const classes = ['form-field'];

  if (grid?.xs) {
    classes.push(`form-field-xs-${grid.xs}`);
  }

  if (grid?.md) {
    classes.push(`form-field-md-${grid.md}`);
  }

  if (order !== undefined) {
    classes.push(`form-field-order-${order}`);
  }

  return classes.join(' ');
}

/**
 * Apply field-specific middleware transformations.
 * This is a placeholder - will be enhanced when the middleware system is migrated.
 */
function applyFieldMiddleware(
  props: Record<string, any>,
  schema: any,
  context: {
    componentKey: string;
    formContext?: any;
    externalContext: Record<string, any>;
  }
): Record<string, any> {
  let processedProps = { ...props };

  // Apply basic field transformations
  if (schema['x-component-props']) {
    processedProps = { ...processedProps, ...schema['x-component-props'] };
  }

  // Apply validation rules (placeholder)
  if (schema['x-rules']) {
    processedProps.rules = processFieldRules(schema['x-rules'], context);
  }

  // Apply component-specific middleware based on type
  const componentType = schema['x-component'];
  if (componentType === 'InputCpf' || componentType === 'InputPhone') {
    processedProps = applyMaskMiddleware(processedProps, componentType);
  }

  return processedProps;
}

/**
 * Process field validation rules.
 * This is a placeholder - will be enhanced when the rules system is migrated.
 */
function processFieldRules(rules: any, context: any): any {
  // Placeholder implementation
  return rules;
}

/**
 * Apply mask middleware for specific input types.
 * This is a placeholder - will be enhanced when the middleware system is migrated.
 */
function applyMaskMiddleware(props: Record<string, any>, componentType: string): Record<string, any> {
  const masks = {
    InputCpf: '000.000.000-00',
    InputPhone: '(00) 00000-0000',
  };

  const mask = masks[componentType as keyof typeof masks];
  if (mask) {
    return { ...props, mask };
  }

  return props;
}

/**
 * Process reactions for dynamic field behavior.
 * This is a placeholder - will be enhanced when the reactions system is migrated.
 */
function processReactions(
  reactions: Record<string, any>,
  context: {
    componentKey: string;
    formContext?: any;
    externalContext: Record<string, any>;
  }
): Record<string, any> {
  // Placeholder implementation
  // In the real implementation, this would evaluate expressions and return dynamic props
  return {};
} 