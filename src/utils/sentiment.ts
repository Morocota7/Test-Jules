/**
 * Analyzes the sentiment of a given text based on keywords.
 * Optimization: Uses Sets for O(1) keyword lookups instead of O(M) array includes.
 * Complexity: O(N + M) where N is number of words in text and M is number of keywords.
 */
export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  const positive = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
  const negative = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (word) {
      if (positive.has(word)) posMatches++;
      else if (negative.has(word)) negMatches++;
    }
  }

  return posMatches > negMatches ? "positive" : negMatches > posMatches ? "negative" : "neutral";
};
