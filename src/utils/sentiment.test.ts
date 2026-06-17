
import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for texts with positive words', () => {
    expect(analyzeSentiment('muchas gracias por todo excelente')).toBe('positive');
    expect(analyzeSentiment('es genial y me encanta')).toBe('positive');
  });

  it('should return negative for texts with negative words', () => {
    expect(analyzeSentiment('tengo un problema con el pedido')).toBe('negative');
    expect(analyzeSentiment('el servicio es muy lento y malo')).toBe('negative');
  });

  it('should return neutral for balanced or unknown words', () => {
    expect(analyzeSentiment('hola que tal')).toBe('neutral');
    expect(analyzeSentiment('gracias pero hay un problema')).toBe('neutral');
  });

  it('should handle empty or null input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
    // @ts-ignore
    expect(analyzeSentiment(null)).toBe('neutral');
  });

  it('should handle punctuation correctly', () => {
    expect(analyzeSentiment('¡Gracias! Excelente servicio.')).toBe('positive');
    expect(analyzeSentiment('¿Problema? Mal.')).toBe('negative');
  });
});
