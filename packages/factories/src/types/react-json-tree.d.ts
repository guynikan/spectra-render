declare module 'react-json-tree' {
  import { ComponentType } from 'react';

  export interface JSONTreeTheme {
    scheme?: string;
    base00?: string;
    base01?: string;
    base02?: string;
    base03?: string;
    base04?: string;
    base05?: string;
    base06?: string;
    base07?: string;
    base08?: string;
    base09?: string;
    base0A?: string;
    base0B?: string;
    base0C?: string;
    base0D?: string;
    base0E?: string;
    base0F?: string;
  }

  export interface JSONTreeProps {
    data: any;
    theme?: JSONTreeTheme | string;
    invertTheme?: boolean;
    hideRoot?: boolean;
    shouldExpandNode?: (keyPath: (string | number)[], data: any, level: number) => boolean;
    getItemString?: (type: string, data: any, itemType: string, itemString: string) => React.ReactNode;
    labelRenderer?: (keyPath: (string | number)[], nodeType: string, expanded: boolean, expandable: boolean) => React.ReactNode;
    valueRenderer?: (valueAsString: string, value: any, ...keyPath: (string | number)[]) => React.ReactNode;
    postprocessValue?: (value: any) => any;
    isCustomNode?: (value: any) => boolean;
    collectionLimit?: number;
    sortObjectKeys?: boolean | ((a: any, b: any) => number);
  }

  export const JSONTree: ComponentType<JSONTreeProps>;
} 