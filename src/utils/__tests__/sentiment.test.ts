import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive text', () => {
    expect(analyzeSentiment('Muchas gracias, es excelente')).toBe('positive');
    expect(analyzeSentiment('Me encanta este producto, es perfecto')).toBe('positive');
  });

  it('should return negative for negative text', () => {
    expect(analyzeSentiment('Tengo un problema con mi pedido, el producto está roto')).toBe('negative');
    expect(analyzeSentiment('Es el peor servicio, muy lento y con muchos errores')).toBe('negative');
  });

  it('should return neutral for neutral text', () => {
    expect(analyzeSentiment('Hola, me gustaría saber el horario')).toBe('neutral');
  });

  it('should return neutral for balanced text', () => {
    // 1 positive ("gracias"), 1 negative ("problema")
    expect(analyzeSentiment('Hay un problema pero gracias')).toBe('neutral');
  });

  it('should handle empty or null text', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });

  it('should be case-insensitive', () => {
    expect(analyzeSentiment('GRACIAS')).toBe('positive');
    expect(analyzeSentiment('ERROR')).toBe('negative');
  });
});
