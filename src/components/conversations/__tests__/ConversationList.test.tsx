
import { describe, it, expect } from 'vitest';
import { formatLastActivity } from '../ConversationList';

describe('ConversationList helpers', () => {
  describe('formatLastActivity', () => {
    it('formats minutes ago', () => {
      const now = new Date();
      const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
      expect(formatLastActivity(fiveMinutesAgo)).toBe('Hace 5 min');
    });

    it('formats hours ago', () => {
      const now = new Date();
      const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
      expect(formatLastActivity(twoHoursAgo)).toBe('Hace 2 horas');
    });

    it('formats days ago', () => {
      const now = new Date();
      const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
      expect(formatLastActivity(threeDaysAgo)).toBe('Hace 3 días');
    });

    it('formats just now', () => {
      const now = new Date();
      expect(formatLastActivity(now)).toBe('Ahora mismo');
    });
  });
});
