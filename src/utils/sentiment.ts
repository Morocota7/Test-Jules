const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text.
 * Optimized with Sets for O(1) keyword lookups.
 */
export const analyzeSentiment = (text: string) => {
  const keywords = text.toLowerCase().split(/\W+/);

  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (POSITIVE_WORDS.has(word)) posMatches++;
    else if (NEGATIVE_WORDS.has(word)) negMatches++;
  }

  return posMatches > negMatches ? "positive" : negMatches > posMatches ? "negative" : "neutral";
};
