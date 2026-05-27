
const positiveWords = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const negativeWords = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text.
 * Optimized with O(1) Set lookups and a single pass over keywords (O(N)).
 */
export const analyzeSentiment = (text: string) => {
  const keywords = text.toLowerCase().split(/\W+/);

  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (positiveWords.has(word)) {
      posMatches++;
    } else if (negativeWords.has(word)) {
      negMatches++;
    }
  }

  if (posMatches > negMatches) return "positive";
  if (negMatches > posMatches) return "negative";
  return "neutral";
};
