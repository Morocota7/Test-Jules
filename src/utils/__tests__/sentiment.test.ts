import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive keywords', () => {
    expect(analyzeSentiment('Muchas gracias por la excelente atención, fue genial')).toBe('positive');
  });

  it('should return negative for negative keywords', () => {
    expect(analyzeSentiment('Tengo un problema y un error, es el peor servicio')).toBe('negative');
  });

  it('should return neutral when positive and negative matches are equal', () => {
    expect(analyzeSentiment('Gracias pero tengo un problema')).toBe('neutral');
  });

  it('should return neutral for text without keywords', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
  });

  it('should handle empty string', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });

  it('should be case insensitive', () => {
    expect(analyzeSentiment('GRACIAS EXCELENTE')).toBe('positive');
  });

  it('should handle punctuation correctly', () => {
    expect(analyzeSentiment('gracias! excelente?')).toBe('positive');
  });
});
