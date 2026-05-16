import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for texts with more positive words', () => {
    expect(analyzeSentiment('Muchas gracias, excelente servicio')).toBe('positive');
    expect(analyzeSentiment('Me encanta, es genial')).toBe('positive');
  });

  it('should return negative for texts with more negative words', () => {
    expect(analyzeSentiment('Tengo un problema, el servicio es muy lento')).toBe('negative');
    expect(analyzeSentiment('Es el peor error que he visto, está roto')).toBe('negative');
  });

  it('should return neutral for balanced or empty texts', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
    expect(analyzeSentiment('')).toBe('neutral');
    expect(analyzeSentiment('Gracias, pero hay un problema')).toBe('neutral');
  });

  it('should handle case insensitivity and non-word characters', () => {
    expect(analyzeSentiment('EXCELENTE!!!')).toBe('positive');
    expect(analyzeSentiment('pRoBlEmA...')).toBe('negative');
  });
});
