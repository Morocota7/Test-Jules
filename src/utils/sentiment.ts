const positiveWords = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const negativeWords = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text based on a pre-defined set of keywords.
 * Optimized to O(N) complexity using Set for O(1) lookups and a single pass.
 *
 * @param text The input text to analyze
 * @returns 'positive' | 'negative' | 'neutral'
 */
export const analyzeSentiment = (text: string): "positive" | "negative" | "neutral" => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  // Single pass through the keywords for maximum efficiency
  for (const word of keywords) {
    if (word === "") continue;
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
