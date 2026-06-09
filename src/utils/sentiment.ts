const POSITIVE_KEYWORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_KEYWORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text.
 * Optimized with Set lookups O(1) and single-pass iteration.
 */
export const analyzeSentiment = (text: string) => {
  const keywords = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (POSITIVE_KEYWORDS.has(word)) {
      posMatches++;
    } else if (NEGATIVE_KEYWORDS.has(word)) {
      negMatches++;
    }
  }

  if (posMatches > negMatches) return "positive";
  if (negMatches > posMatches) return "negative";
  return "neutral";
};
