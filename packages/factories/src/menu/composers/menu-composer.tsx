'use client';

import { ReactNode } from 'react';
import { MenuFactoryContext } from '../contexts/menu-factory-context';
import { MenuSchema } from '../schemas/menu-schema.types';

interface MenuComposerProps {
  schema: MenuSchema;
  externalContext?: Record<string, any>;
  status?: 'loading' | 'idle' | 'error';
  children: (params: {
    menuContext: {
      schema: MenuSchema;
      status?: 'loading' | 'idle' | 'error';
      externalContext?: Record<string, any>;
    };
  }) => ReactNode;
}

export function MenuComposer({
  schema,
  externalContext,
  status = 'idle',
  children,
}: MenuComposerProps) {
  const menuContext = {
    schema,
    status,
    externalContext,
  };

  const teste = {
    contributionName: 'teste',
    ...externalContext,
  };

  return (
    <MenuFactoryContext.Provider value={{ schema, externalContext: teste, status }}>
      {children({ menuContext })}
    </MenuFactoryContext.Provider>
  );
}
