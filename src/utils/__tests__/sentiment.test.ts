import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive words', () => {
    expect(analyzeSentiment('¡Gracias, excelente servicio!')).toBe('positive');
    expect(analyzeSentiment('Me encanta este producto, es genial')).toBe('positive');
  });

  it('should return negative for negative words', () => {
    expect(analyzeSentiment('Tengo un problema, el producto está roto')).toBe('negative');
    expect(analyzeSentiment('Es el peor servicio, muy lento y mal')).toBe('negative');
  });

  it('should return neutral when balanced or no matches', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
    expect(analyzeSentiment('Gracias, pero tengo un problema')).toBe('neutral'); // 1 pos, 1 neg
  });

  it('should handle empty input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });

  it('should be case-insensitive', () => {
    expect(analyzeSentiment('GRACIAS')).toBe('positive');
    expect(analyzeSentiment('MALO')).toBe('neutral'); // "malo" is not in NEGATIVE_WORDS, but "mal" is.
    expect(analyzeSentiment('MAL')).toBe('negative');
  });
});
