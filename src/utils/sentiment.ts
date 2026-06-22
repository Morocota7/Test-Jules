// Hoisted to Sets for O(1) lookup performance and avoid re-creation on every call
const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text based on predefined keywords.
 * Optimized to O(N) where N is the number of words in the text by using Sets for O(1) lookups.
 */
export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);

  let posMatches = 0;
  let negMatches = 0;

  // Single pass through keywords for better performance
  for (const word of keywords) {
    if (POSITIVE_WORDS.has(word)) {
      posMatches++;
    } else if (NEGATIVE_WORDS.has(word)) {
      negMatches++;
    }
  }

  return posMatches > negMatches ? "positive" : negMatches > posMatches ? "negative" : "neutral";
};
