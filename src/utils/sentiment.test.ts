import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for positive text', () => {
    expect(analyzeSentiment('Excelente servicio, me encanta!')).toBe('positive');
  });

  it('should return negative for negative text', () => {
    expect(analyzeSentiment('El producto está roto y es muy lento')).toBe('negative');
  });

  it('should return neutral for neutral text', () => {
    expect(analyzeSentiment('Hola, ¿cómo estás?')).toBe('neutral');
  });

  it('should handle mixed sentiment', () => {
    expect(analyzeSentiment('Es bueno pero tiene un problema')).toBe('neutral');
    expect(analyzeSentiment('Es bueno genial excelente pero tiene un problema')).toBe('positive');
  });
});
