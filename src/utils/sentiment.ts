const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text based on keywords.
 * Optimized with O(1) Set lookups and a single-pass loop.
 *
 * @param text The text to analyze
 * @returns "positive" | "negative" | "neutral"
 */
export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);

  let posMatches = 0;
  let negMatches = 0;

  // Single pass over keywords for better performance
  for (const word of keywords) {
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
