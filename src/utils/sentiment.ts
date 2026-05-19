import { SentimentType } from "@/types";

// Hoisted keyword sets for O(1) lookups
const POSITIVE_KEYWORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_KEYWORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

/**
 * Optimized sentiment analysis using a single-pass loop and Set lookups.
 * Complexity: O(N) where N is the number of words in the text.
 */
export const analyzeSentiment = (text: string): SentimentType => {
  if (!text) return "neutral";

  const words = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  // Single-pass loop is more efficient than multiple .filter() calls
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (!word) continue;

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
