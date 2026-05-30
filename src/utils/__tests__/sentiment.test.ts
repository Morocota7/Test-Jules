import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for texts with positive keywords', () => {
    expect(analyzeSentiment('Muchas gracias por la excelente atención')).toBe('positive');
    expect(analyzeSentiment('Es genial y perfecto')).toBe('positive');
  });

  it('should return negative for texts with negative keywords', () => {
    expect(analyzeSentiment('Tengo un problema con el error que sale')).toBe('negative');
    expect(analyzeSentiment('El servicio es muy lento y malo')).toBe('negative');
  });

  it('should return neutral for balanced or keyword-free texts', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
    expect(analyzeSentiment('El problema fue resuelto, gracias')).toBe('neutral'); // 1 pos, 1 neg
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

  it('should ignore punctuation', () => {
    expect(analyzeSentiment('¡Gracias! Todo perfecto...')).toBe('positive');
    expect(analyzeSentiment('Error, problema.')).toBe('negative');
  });
});
