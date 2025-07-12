/**
 * Middlewares de validação genéricos
 */
import { MiddlewareFn, MiddlewareConfig, createComponentMiddleware } from './index';

/**
 * Função de validação genérica
 */
export type ValidationFn = (value: any) => boolean | string;

/**
 * Configuração para middleware de validação
 */
export interface ValidationMiddlewareConfig {
  componentName: string;
  validationName: string;
  validationFn: ValidationFn;
  mask?: string;
  pattern?: RegExp;
  priority?: number;
  required?: boolean;
}

/**
 * Cria um middleware de validação genérico
 */
export function createValidationMiddleware(
  config: ValidationMiddlewareConfig
): MiddlewareConfig {
  const middleware: MiddlewareFn = (props, schema, context) => {
    const newProps = {
      ...props,
    };

    // Adiciona máscara se especificada
    if (config.mask) {
      newProps.mask = props.mask || config.mask;
    }

    // Adiciona regras de validação
    newProps.rules = {
      ...props.rules,
    };

    // Adiciona pattern se especificado
    if (config.pattern) {
      newProps.rules.pattern = {
        value: config.pattern,
        message: `Formato inválido para ${config.componentName}`,
      };
    }

    // Adiciona validação customizada
    if (config.validationFn) {
      newProps.rules.validate = {
        ...props.rules?.validate,
        [config.validationName]: (value: any) => {
          // Se não é obrigatório e está vazio, passa
          if (!config.required && (!value || value === '')) {
            return true;
          }
          
          // Se é obrigatório ou tem valor, valida
          if (config.required || value) {
            return config.validationFn(value);
          }
          
          return true;
        },
      };
    }

    return newProps;
  };

  return createComponentMiddleware(
    `validation-${config.componentName}`,
    config.componentName,
    middleware,
    config.priority
  );
}

/**
 * Validador de CPF genérico
 */
export function validateCPF(cpf: string): boolean | string {
  if (!cpf) return 'CPF é obrigatório';
  
  // Remove formatação
  const cleanCPF = cpf.replace(/\D/g, '');
  
  // Validação básica
  if (cleanCPF.length !== 11) return 'CPF deve ter 11 dígitos';
  if (/^(\d)\1{10}$/.test(cleanCPF)) return 'CPF inválido';
  
  // Validação dos dígitos verificadores
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  
  let remainder = 11 - (sum % 11);
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(9))) return 'CPF inválido';
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  
  remainder = 11 - (sum % 11);
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(10))) return 'CPF inválido';
  
  return true;
}

/**
 * Validador de CNPJ genérico
 */
export function validateCNPJ(cnpj: string): boolean | string {
  if (!cnpj) return 'CNPJ é obrigatório';
  
  // Remove formatação
  const cleanCNPJ = cnpj.replace(/\D/g, '');
  
  // Validação básica
  if (cleanCNPJ.length !== 14) return 'CNPJ deve ter 14 dígitos';
  if (/^(\d)\1{13}$/.test(cleanCNPJ)) return 'CNPJ inválido';
  
  // Validação dos dígitos verificadores
  let sum = 0;
  let weight = 2;
  
  for (let i = 11; i >= 0; i--) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }
  
  let remainder = sum % 11;
  const firstDigit = remainder < 2 ? 0 : 11 - remainder;
  
  if (firstDigit !== parseInt(cleanCNPJ.charAt(12))) return 'CNPJ inválido';
  
  sum = 0;
  weight = 2;
  
  for (let i = 12; i >= 0; i--) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }
  
  remainder = sum % 11;
  const secondDigit = remainder < 2 ? 0 : 11 - remainder;
  
  if (secondDigit !== parseInt(cleanCNPJ.charAt(13))) return 'CNPJ inválido';
  
  return true;
}

/**
 * Validador de email genérico
 */
export function validateEmail(email: string): boolean | string {
  if (!email) return 'Email é obrigatório';
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) || 'Email inválido';
}

/**
 * Validador de telefone genérico
 */
export function validatePhone(phone: string): boolean | string {
  if (!phone) return 'Telefone é obrigatório';
  
  // Remove formatação
  const cleanPhone = phone.replace(/\D/g, '');
  
  // Validação básica (10 ou 11 dígitos)
  if (cleanPhone.length < 10 || cleanPhone.length > 11) {
    return 'Telefone deve ter 10 ou 11 dígitos';
  }
  
  return true;
}

/**
 * Middlewares pré-configurados
 */
export const cpfValidationMiddleware = createValidationMiddleware({
  componentName: 'InputCpf',
  validationName: 'cpf',
  validationFn: validateCPF,
  mask: '000.000.000-00',
  priority: 10,
  required: true,
});

export const cnpjValidationMiddleware = createValidationMiddleware({
  componentName: 'InputCnpj',
  validationName: 'cnpj',
  validationFn: validateCNPJ,
  mask: '00.000.000/0000-00',
  priority: 10,
  required: true,
});

export const phoneValidationMiddleware = createValidationMiddleware({
  componentName: 'InputPhone',
  validationName: 'phone',
  validationFn: validatePhone,
  mask: '(00)00000-0000',
  pattern: /^\(\d{2}\)\d{5}-\d{4}$/,
  priority: 10,
  required: true,
});

export const emailValidationMiddleware = createValidationMiddleware({
  componentName: 'InputEmail',
  validationName: 'email',
  validationFn: validateEmail,
  priority: 10,
  required: true,
});

/**
 * Conjunto de middlewares de validação padrão
 */
export const standardValidationMiddlewares = [
  cpfValidationMiddleware,
  cnpjValidationMiddleware,
  phoneValidationMiddleware,
  emailValidationMiddleware,
]; 