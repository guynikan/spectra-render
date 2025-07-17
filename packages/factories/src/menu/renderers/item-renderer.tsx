'use client';

import { useState } from 'react';

interface ItemRendererProps {
  componentKey: string;
  schema: any;
  ComponentToRender: React.ComponentType<any>;
  mergedProps: any;
}

export const ItemRenderer: React.FC<ItemRendererProps> = ({
  componentKey,
  schema,
  ComponentToRender,
  mergedProps,
}) => {
  const [dynamicProps, setDynamicProps] = useState({});

  const baseFieldProps = {
    name: componentKey,
    'data-test-id': componentKey,
    ...schema,
    ...mergedProps,
  };

  return (
    <>
      <ComponentToRender {...baseFieldProps} {...dynamicProps} />
    </>
  );
};