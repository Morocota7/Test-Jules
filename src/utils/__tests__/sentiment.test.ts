import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive text', () => {
    expect(analyzeSentiment('Muchas gracias por el excelente servicio')).toBe('positive');
  });

  it('should return negative for negative text', () => {
    expect(analyzeSentiment('Tengo un problema y un error muy mal')).toBe('negative');
  });

  it('should return neutral for neutral text', () => {
    expect(analyzeSentiment('Hola, me gustaría saber más')).toBe('neutral');
  });

  it('should handle ties as neutral', () => {
    expect(analyzeSentiment('gracias pero hay un problema')).toBe('neutral');
  });
});
