const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor", "dañado"]);

/**
 * Analyzes the sentiment of a given text based on keyword matching.
 * Optimized with Sets for O(1) lookups and a single-pass loop.
 */
export const analyzeSentiment = (text: string): "positive" | "negative" | "neutral" => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of keywords) {
    if (word && POSITIVE_WORDS.has(word)) {
      posMatches++;
    } else if (word && NEGATIVE_WORDS.has(word)) {
      negMatches++;
    }
  }

  if (posMatches > negMatches) return "positive";
  if (negMatches > posMatches) return "negative";
  return "neutral";
};
