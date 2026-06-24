import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for texts with more positive words', () => {
    expect(analyzeSentiment('Muchas gracias por el excelente servicio, es genial')).toBe('positive');
    expect(analyzeSentiment('Perfecto, me encanta')).toBe('positive');
  });

  it('should return negative for texts with more negative words', () => {
    expect(analyzeSentiment('Tengo un problema, el servicio es muy lento y malo')).toBe('negative');
    expect(analyzeSentiment('Es el peor error, estoy muy queja')).toBe('negative');
  });

  it('should return neutral for balanced texts or texts with no keywords', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
    expect(analyzeSentiment('Gracias, pero tengo un problema')).toBe('neutral');
  });

  it('should handle empty or null input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
    // @ts-ignore
    expect(analyzeSentiment(null)).toBe('neutral');
  });

  it('should be case insensitive', () => {
    expect(analyzeSentiment('GRACIAS EXCELENTE')).toBe('positive');
    expect(analyzeSentiment('ERROR MALO')).toBe('negative');
  });
});
