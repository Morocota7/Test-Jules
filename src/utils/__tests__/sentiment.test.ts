
import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from '../sentiment';

describe('analyzeSentiment', () => {
  it('should identify positive sentiment', () => {
    expect(analyzeSentiment('¡Muchas gracias, excelente servicio!')).toBe('positive');
    expect(analyzeSentiment('Me encanta este producto, es genial')).toBe('positive');
  });

  it('should identify negative sentiment', () => {
    expect(analyzeSentiment('Tengo un problema con mi pedido, llegó dañado')).toBe('negative');
    expect(analyzeSentiment('Es el peor servicio, muy lento y con errores')).toBe('negative');
  });

  it('should identify neutral sentiment', () => {
    expect(analyzeSentiment('Hola, ¿qué tal?')).toBe('neutral');
    expect(analyzeSentiment('Necesito información sobre los horarios')).toBe('neutral');
  });

  it('should handle mixed sentiment (majority wins)', () => {
    // 2 positive, 1 negative -> positive
    expect(analyzeSentiment('Gracias por la ayuda, aunque el envío fue lento, el producto es bueno')).toBe('positive');

    // 1 positive, 2 negative -> negative
    expect(analyzeSentiment('El producto es bueno pero llegó roto y con error en la factura')).toBe('negative');
  });

  it('should handle empty or null input', () => {
    expect(analyzeSentiment('')).toBe('neutral');
    // @ts-ignore
    expect(analyzeSentiment(null)).toBe('neutral');
  });
});
