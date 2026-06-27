import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive words', () => {
    expect(analyzeSentiment('Muchas gracias, es excelente')).toBe('positive');
    expect(analyzeSentiment('Me encanta, es perfecto')).toBe('positive');
  });

  it('should return negative for negative words', () => {
    expect(analyzeSentiment('Tengo un problema, esto es muy lento')).toBe('negative');
    expect(analyzeSentiment('Es el peor error, está roto')).toBe('negative');
  });

  it('should return neutral for balanced or unknown words', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
    expect(analyzeSentiment('bueno pero lento')).toBe('neutral');
  });

  it('should handle empty text', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });
});
