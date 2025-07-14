import jexl from 'jexl';
import dayjs from 'dayjs';

// Criando e configurando o JEXL
const jexlInstance = jexl;

// Configurando funções de data
jexlInstance.addFunction('now', () => {
  return dayjs();
});

jexlInstance.addFunction('subtract', (data: dayjs.Dayjs, periodo: string) => {
  const match = periodo.match(/(\d+)([y|m|d])/);
  if (!match) {
    return data;
  }

  const [, quantidade, unidade] = match;
  const num = parseInt(quantidade);

  let result: dayjs.Dayjs;
  switch (unidade) {
    case 'y':
      result = data.subtract(num, 'year');
      break;
    case 'm':
      result = data.subtract(num, 'month');
      break;
    case 'd':
      result = data.subtract(num, 'day');
      break;
    default:
      result = data;
  }

  return result;
});

// Exportando a instância configurada
export const Jexl = jexlInstance; 