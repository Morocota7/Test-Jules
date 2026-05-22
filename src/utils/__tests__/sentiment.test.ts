import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should return positive for texts with positive keywords', () => {
    expect(analyzeSentiment('Muchas gracias por la excelente atención')).toBe('positive');
    expect(analyzeSentiment('¡Me encanta este producto, es genial!')).toBe('positive');
  });

  it('should return negative for texts with negative keywords', () => {
    expect(analyzeSentiment('Tengo un problema con mi pedido, llegó roto')).toBe('negative');
    expect(analyzeSentiment('El servicio es muy lento y la calidad es la peor')).toBe('negative');
  });

  it('should return neutral for texts without keywords', () => {
    expect(analyzeSentiment('Hola, ¿cuál es el precio?')).toBe('neutral');
    expect(analyzeSentiment('Quisiera información sobre el envío')).toBe('neutral');
  });

  it('should handle mixed sentiment by returning neutral or dominant', () => {
    expect(analyzeSentiment('Es bueno pero tiene un problema')).toBe('neutral');
    expect(analyzeSentiment('Excelente pero un poco lento el servicio')).toBe('neutral');
  });

  it('should handle empty or null input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
  });
});
