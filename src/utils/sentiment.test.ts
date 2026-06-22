import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for texts with more positive words', () => {
    expect(analyzeSentiment('Muchas gracias por el excelente servicio, me encanta!')).toBe('positive');
  });

  it('should return negative for texts with more negative words', () => {
    expect(analyzeSentiment('Tengo un problema, el producto está roto y es el peor que he tenido')).toBe('negative');
  });

  it('should return neutral for balanced or unknown texts', () => {
    expect(analyzeSentiment('Hola, me gustaría saber el precio')).toBe('neutral');
    expect(analyzeSentiment('Bueno pero con problema')).toBe('neutral');
  });

  it('should handle empty input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });

  it('should be case insensitive', () => {
    expect(analyzeSentiment('EXCELENTE')).toBe('positive');
    expect(analyzeSentiment('MALO')).toBe('neutral'); // "malo" is not in our negative list, "mal" is.
    expect(analyzeSentiment('MAL')).toBe('negative');
  });
});
