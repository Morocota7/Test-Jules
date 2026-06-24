const positiveKeywords = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const negativeKeywords = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text based on keywords.
 * Optimized to O(N) complexity using Sets for constant-time lookups.
 */
export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const words = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of words) {
    if (positiveKeywords.has(word)) {
      posMatches++;
    } else if (negativeKeywords.has(word)) {
      negMatches++;
    }
  }

  if (posMatches > negMatches) return "positive";
  if (negMatches > posMatches) return "negative";
  return "neutral";
};
