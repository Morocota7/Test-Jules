const positiveKeywords = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const negativeKeywords = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text based on keywords.
 * Optimized with Sets for O(1) lookups and single-pass iteration.
 */
export const analyzeSentiment = (text: string) => {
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
