
import { SentimentType } from "@/types";

// Hoisted keyword Sets for O(1) lookup performance
const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Analyzes the sentiment of a given text based on keyword matching.
 * Performance: O(N) where N is the number of words in the text.
 */
export const analyzeSentiment = (text: string): SentimentType => {
  if (!text) return "neutral";

  // Split by non-word characters and filter out empty strings
  const words = text.toLowerCase().split(/\W+/);

  let positiveMatches = 0;
  let negativeMatches = 0;

  // Single pass through the words
  for (const word of words) {
    if (!word) continue;
    if (POSITIVE_WORDS.has(word)) {
      positiveMatches++;
    } else if (NEGATIVE_WORDS.has(word)) {
      negativeMatches++;
    }
  }

  if (positiveMatches > negativeMatches) return "positive";
  if (negativeMatches > positiveMatches) return "negative";

  return "neutral";
};
