'use client';

import { createContext, useContext } from 'react';
import { ComponentConfig } from '../../shared/registry/component-registry';
import { MenuSchema } from '../schemas/menu-schema.types';

interface MenuFactoryContextType {
  schema: MenuSchema;
  externalContext?: Record<string, any>;
  components?: Record<string, ComponentConfig>;
  status?: 'loading' | 'idle' | 'error';
}

export const MenuFactoryContext = createContext<MenuFactoryContextType | undefined>(undefined);

export function useMenuFactory() {
  const context = useContext(MenuFactoryContext);
  if (!context) {
    throw new Error('useMenuFactory deve ser usado dentro de um MenuFactoryProvider');
  }
  return context;
} 