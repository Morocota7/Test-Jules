const POSITIVE_KEYWORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_KEYWORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text.
 * Optimized to O(N) complexity where N is the number of words.
 * Uses Sets for O(1) keyword lookups.
 */
export const analyzeSentiment = (text: string): "positive" | "negative" | "neutral" => {
  if (!text) return "neutral";

  const words = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of words) {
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
