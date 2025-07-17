/**
 * TypeScript definitions for Menu Schema JSON Schema
 * 
 * @note This file corresponds to menu-schema.json and defines the structure
 * of dynamic menus for the Menu Factory system.
 */

/**
 * Schema principal do menu declarativo. Espera um objeto com chave 'type' e um conjunto de itens dentro de 'properties'.
 */
export interface MenuSchema {
  /**
   * Tipo raiz do schema. Sempre será 'object'.
   */
  type: 'object';
  /**
   * Nome do componente visual que será renderizado para o menu.
   */
  'x-component': 'MenuContainer';
  /**
   * Props adicionais passadas para o componente visual do menu.
   */
  'x-component-props'?: {
    /**
     * Orientação do menu.
     */
    orientation?: 'horizontal' | 'vertical';
    /**
     * Variante visual do menu.
     */
    variant?: 'sideMenu' | 'tabs' | 'breadcrumb';
    /**
     * Propriedades de estilo Material UI.
     */
    sx?: {
      [k: string]: unknown;
    };
    [k: string]: unknown;
  };
  /**
   * Configurações de layout e estilo visual do menu.
   */
  'x-ui'?: {
    /**
     * Ordem de exibição do menu.
     */
    order?: number;
  };
  /**
   * Conjunto de itens do menu. Cada chave representa um item identificado por um nome único.
   */
  properties: {
    [k: string]: MenuItemContainer;
  };
}

/**
 * Container de um item do menu. Pode ser um link, botão ou dropdown.
 */
export interface MenuItemContainer {
  /**
   * Sempre deve ser 'object'. Define que esta chave representa uma estrutura de objeto.
   */
  type: 'object';
  /**
   * Nome do componente visual que será renderizado para este item.
   */
  'x-component': 'MenuLink' | 'MenuButton' | 'MenuDropdown';
  /**
   * Props específicas do componente do item de menu.
   */
  'x-component-props'?: {
    /**
     * Texto do item de menu. Suporta variáveis {variableName} e $external.variableName.
     */
    label?: string;
    /**
     * URL de destino (para MenuLink).
     */
    href?: string;
    /**
     * Target do link (para MenuLink).
     */
    target?: '_blank' | '_self' | '_parent' | '_top';
    /**
     * Ícone do item de menu.
     */
    icon?: string;
    /**
     * Se o item está ativo/selecionado.
     */
    active?: boolean;
    /**
     * Se o item está desabilitado.
     */
    disabled?: boolean;
    /**
     * Propriedades de estilo Material UI.
     */
    sx?: {
      [k: string]: unknown;
    };
    [k: string]: unknown;
  };
  /**
   * Configurações de layout e estilo visual do item.
   */
  'x-ui'?: {
    /**
     * Ordem de exibição do item.
     */
    order?: number;
  };
  /**
   * Subitens do menu (para MenuDropdown).
   */
  properties?: {
    [k: string]: MenuItemContainer;
  };
} 