import { SentimentType } from "../types";

// BOLT OPTIMIZATION: Use Sets for O(1) lookup complexity
const POSITIVE_KEYWORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto", "increíble", "buena", "bien"]);
const NEGATIVE_KEYWORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor", "dañado", "horrible", "malo"]);

/**
 * Analyzes the sentiment of a text string based on predefined keywords.
 * BOLT OPTIMIZATION: Implemented as a single-pass O(N) loop over words with O(1) Set lookups.
 * @param text The text to analyze
 * @returns SentimentType: 'positive', 'negative', or 'neutral'
 */
export const analyzeSentiment = (text: string): SentimentType => {
  if (!text) return "neutral";

  // Normalize text and split into words (handling basic punctuation)
  const words = text.toLowerCase().split(/\W+/);

  let positiveMatches = 0;
  let negativeMatches = 0;

  // Single pass through words
  for (const word of words) {
    if (word.length < 3) continue; // Skip very short words for better accuracy

    if (POSITIVE_KEYWORDS.has(word)) {
      positiveMatches++;
    } else if (NEGATIVE_KEYWORDS.has(word)) {
      negativeMatches++;
    }
  }

  if (positiveMatches > negativeMatches) return "positive";
  if (negativeMatches > positiveMatches) return "negative";

  return "neutral";
};
