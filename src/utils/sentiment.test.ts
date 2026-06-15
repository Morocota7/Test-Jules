import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive text', () => {
    expect(analyzeSentiment('¡Gracias! El servicio es excelente y muy bueno.')).toBe('positive');
  });

  it('should return negative for negative text', () => {
    expect(analyzeSentiment('Tengo un problema, el producto está roto y es muy lento.')).toBe('negative');
  });

  it('should return neutral for neutral text', () => {
    expect(analyzeSentiment('Hola, me gustaría saber el horario de apertura.')).toBe('neutral');
  });

  it('should return neutral for balanced text', () => {
    expect(analyzeSentiment('Gracias por la ayuda, pero el servicio fue lento.')).toBe('neutral');
  });

  it('should return neutral for empty text', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });
});
