
import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive words', () => {
    expect(analyzeSentiment('muchas gracias excelente')).toBe('positive');
    expect(analyzeSentiment('esto es genial y me encanta')).toBe('positive');
    expect(analyzeSentiment('perfecto todo bueno')).toBe('positive');
  });

  it('should return negative for negative words', () => {
    expect(analyzeSentiment('tengo un problema y un error')).toBe('negative');
    expect(analyzeSentiment('el producto está roto y es muy malo')).toBe('negative');
    expect(analyzeSentiment('queja por servicio lento y lo peor')).toBe('negative');
  });

  it('should return neutral for balanced or unknown words', () => {
    expect(analyzeSentiment('hola como estas')).toBe('neutral');
    expect(analyzeSentiment('quiero saber mas sobre el producto')).toBe('neutral');
    expect(analyzeSentiment('bueno pero hay un problema')).toBe('neutral'); // 1 pos, 1 neg
  });

  it('should handle empty or null input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });

  it('should be case insensitive', () => {
    expect(analyzeSentiment('EXCELENTE')).toBe('positive');
    expect(analyzeSentiment('ERROR')).toBe('negative');
  });

  it('should handle punctuation', () => {
    expect(analyzeSentiment('¡Gracias! Excelente.')).toBe('positive');
    expect(analyzeSentiment('¿Problema? Error.')).toBe('negative');
  });
});
