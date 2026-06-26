const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a text based on keyword matches.
 * Performance: O(N) where N is the number of words in the text.
 * Uses Set for O(1) lookups and hoists word sets to avoid re-allocation.
 */
export const analyzeSentiment = (text: string): "positive" | "negative" | "neutral" => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (POSITIVE_WORDS.has(word)) posMatches++;
    else if (NEGATIVE_WORDS.has(word)) negMatches++;
  }

  if (posMatches > negMatches) return "positive";
  if (negMatches > posMatches) return "negative";
  return "neutral";
};
