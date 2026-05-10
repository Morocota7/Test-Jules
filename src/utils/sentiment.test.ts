import { describe, it, expect } from 'vitest';
import { analyzeSentiment } from './sentiment';

describe('analyzeSentiment', () => {
  it('should return "positive" for texts with more positive keywords', () => {
    expect(analyzeSentiment('Muchas gracias por el excelente servicio, me encanta')).toBe('positive');
  });

  it('should return "negative" for texts with more negative keywords', () => {
    expect(analyzeSentiment('Tengo un problema y un error, el servicio es mal y lento')).toBe('negative');
  });

  it('should return "neutral" when there are equal positive and negative keywords', () => {
    expect(analyzeSentiment('bueno pero mal')).toBe('neutral');
  });

  it('should return "neutral" for texts with no keywords', () => {
    expect(analyzeSentiment('hola que tal')).toBe('neutral');
  });

  it('should be case insensitive', () => {
    expect(analyzeSentiment('GRACIAS EXCELENTE')).toBe('positive');
  });
});
