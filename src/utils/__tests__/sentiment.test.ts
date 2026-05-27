
import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive words', () => {
    expect(analyzeSentiment('gracias excelente')).toBe('positive');
  });

  it('should return negative for negative words', () => {
    expect(analyzeSentiment('problema mal')).toBe('negative');
  });

  it('should return neutral for neutral words or balanced words', () => {
    expect(analyzeSentiment('hola')).toBe('neutral');
    expect(analyzeSentiment('gracias pero hay un problema')).toBe('neutral');
  });
});
