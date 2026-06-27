const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text.
 * Optimization: Uses Sets for O(1) keyword lookup and a single-pass loop over keywords.
 * Complexity: O(N) where N is the number of words in the text.
 */
export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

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
