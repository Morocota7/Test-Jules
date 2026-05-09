import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive words', () => {
    expect(analyzeSentiment('gracias excelente')).toBe('positive');
  });

  it('should return negative for negative words', () => {
    expect(analyzeSentiment('problema error mal')).toBe('negative');
  });

  it('should return neutral for balanced words', () => {
    expect(analyzeSentiment('gracias problema')).toBe('neutral');
  });

  it('should return neutral for unknown words', () => {
    expect(analyzeSentiment('hola mundo')).toBe('neutral');
  });

  it('should return neutral for empty string', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });

  it('should handle punctuation', () => {
    expect(analyzeSentiment('Gracias, excelente!')).toBe('positive');
  });

  it('should handle case insensitivity', () => {
    expect(analyzeSentiment('GRACIAS EXCELENTE')).toBe('positive');
  });
});
