/**
 * Sentiment analysis utility optimized for performance.
 * - Uses Sets for O(1) keyword lookups.
 * - Single-pass loop over keywords to minimize iterations.
 */

const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor", "dañado"]);

export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (word === "") continue;
    if (POSITIVE_WORDS.has(word)) {
      posMatches++;
    } else if (NEGATIVE_WORDS.has(word)) {
      negMatches++;
    }
  }

  if (posMatches > negMatches) return "positive";
  if (negMatches > posMatches) return "negative";
  return "neutral";
};
