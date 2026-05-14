const positiveKeywords = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const negativeKeywords = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text.
 * Optimized with Sets for O(1) keyword lookups and a single pass over the tokens.
 */
export const analyzeSentiment = (text: string) => {
  const keywords = text.toLowerCase().split(/\W+/);

  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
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
