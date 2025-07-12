/**
 * TypeScript definitions for Form Schema JSON Schema
 * 
 * @note This file corresponds to form-schema.json and defines the structure
 * of dynamic forms for the Form Factory system.
 */

/**
 * Schema principal do formulário declarativo. Espera um objeto com chave 'type' e um conjunto de seções dentro de 'properties'.
 */
export interface FormSchema {
  /**
   * Tipo raiz do schema. Sempre será 'object'.
   */
  type: 'object';
  /**
   * Conjunto de seções do formulário. Cada chave representa uma seção identificada por um nome único.
   */
  properties: {
    [k: string]: FormSectionContainer;
  };
}

/**
 * Container de uma seção do formulário. Agrupa campos ou grupos visuais.
 */
export interface FormSectionContainer {
  /**
   * Sempre deve ser 'object'. Define que esta chave representa uma estrutura de objeto.
   */
  type: 'object';
  /**
   * Nome do componente visual que será renderizado para esta seção.
   */
  'x-component': 'FormSectionContainer';
  /**
   * Props adicionais passadas para o componente visual da seção.
   */
  'x-component-props'?: {
    [k: string]: unknown;
  };
  /**
   * Configurações de layout e estilo visual da seção.
   */
  'x-ui'?: {
    /**
     * Ordem de exibição da seção dentro do formulário.
     */
    order: number;
  };
  /**
   * Elementos internos da seção: título e/ou grupos de campos.
   */
  properties: {
    [k: string]: FormSectionTitle | FormSectionGroupContainer;
  };
}

/**
 * Título exibido no topo de uma seção. Pode conter slots visuais adicionais.
 */
export interface FormSectionTitle {
  /**
   * Sempre deve ser 'object'.
   */
  type: 'object';
  /**
   * Nome do componente visual do título.
   */
  'x-component': 'FormSectionTitle';
  /**
   * Props adicionais para estilização e configuração do título.
   */
  'x-component-props'?: {
    [k: string]: unknown;
  };
  /**
   * Texto que será exibido como título da seção.
   */
  'x-content': string;
  /**
   * Slots visuais opcionais que acompanham o título (ex: tooltip ou ícones).
   */
  'x-slots'?: {
    [k: string]: {
      /**
       * Nome do componente visual do slot.
       */
      'x-component': string;
      /**
       * Props para customização do slot.
       */
      'x-component-props'?: {
        [k: string]: unknown;
      };
    };
  };
}

/**
 * Agrupador de blocos de campos. Pode conter múltiplos 'FormSectionGroup'.
 */
export interface FormSectionGroupContainer {
  /**
   * Sempre deve ser 'object'.
   */
  type: 'object';
  /**
   * Nome do componente que agrupa os grupos de campos.
   */
  'x-component': 'FormSectionGroupContainer';
  /**
   * Props de configuração visual para o agrupador.
   */
  'x-component-props'?: {
    [k: string]: unknown;
  };
  /**
   * Cada chave representa um grupo de campos.
   */
  properties: {
    [k: string]: FormSectionGroup;
  };
}

/**
 * Grupo visual de campos dentro de uma seção.
 */
export interface FormSectionGroup {
  /**
   * Sempre deve ser 'object'.
   */
  type: 'object';
  /**
   * Componente visual que organiza os campos em linhas.
   */
  'x-component': 'FormSectionGroup';
  /**
   * Props para configuração de layout do grupo (ex: colunas).
   */
  'x-component-props'?: {
    [k: string]: unknown;
  };
  /**
   * Conjunto de campos do grupo.
   */
  properties: {
    [k: string]: FormField;
  };
}

/**
 * Campo de entrada do formulário (input, select, etc).
 */
export interface FormField {
  /**
   * Tipo de dado representado (ex: 'string', 'number', etc).
   */
  type: string;
  /**
   * Componente visual usado para este campo. Deve ser um dos componentes de campo registrados no component-registry.
   */
  'x-component': 
    | 'InputText'
    | 'InputSelect'
    | 'InputCheckbox'
    | 'DatePicker'
    | 'InputCpf'
    | 'InputPhone'
    | 'InputAutocomplete';
  /**
   * Props específicas do componente, como label, placeholder, mask, options, etc.
   */
  'x-component-props'?: {
    [k: string]: unknown;
  };
  /**
   * Configurações de layout e estilo visual do campo.
   */
  'x-ui': {
    /**
     * Tamanho do campo por breakpoint (estilo Material UI).
     */
    grid: {
      /**
       * Tamanho do campo em telas médias.
       */
      md: number;
      /**
       * Tamanho do campo em telas pequenas.
       */
      xs: number;
    };
    /**
     * Ordem de exibição do campo dentro do grupo.
     */
    order?: number;
  };
  /**
   * Mapa de reações reativas. Cada chave representa uma prop do componente (ex: visible, disabled, options) cujo valor pode ser booleano ou uma expressão dinâmica (string com '{{ }}').
   */
  'x-reactions'?: {
    [k: string]: boolean | string;
  };
  /**
   * Regras de validação do campo, incluindo expressões condicionais. Afetam diretamente o estado de erro do campo.
   */
  'x-rules'?: {
    [k: string]: unknown;
  };
}

// Type unions for easier type checks
export type FormComponent = 
  | FormSectionContainer
  | FormSectionTitle
  | FormSectionGroupContainer
  | FormSectionGroup
  | FormField;

export type FormFieldComponent = 
  | 'InputText'
  | 'InputSelect'
  | 'InputCheckbox'
  | 'DatePicker'
  | 'InputCpf'
  | 'InputPhone'
  | 'InputAutocomplete';

export type FormLayoutComponent = 
  | 'FormSectionContainer'
  | 'FormSectionTitle'
  | 'FormSectionGroupContainer'
  | 'FormSectionGroup';

// Component type categories for registry
export type FormComponentType = 'field' | 'container' | 'content' | 'addon'; 