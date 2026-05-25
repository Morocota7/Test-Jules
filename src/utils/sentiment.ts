import { SentimentType } from "@/types";

/**
 * Sentiment analysis utility.
 * Optimized with Set for O(1) keyword lookups and single-pass analysis.
 * Performance: O(N) where N is number of words in text.
 */

const positiveWords = new Set([
  "gracias", "excelente", "bueno", "genial", "encanta", "perfecto",
  "bien", "super", "maravilloso", "increíble", "gustó", "recomiendo"
]);

const negativeWords = new Set([
  "problema", "error", "mal", "queja", "roto", "lento", "peor",
  "dañado", "fallo", "horrible", "malo", "desagradable", "tarde"
]);

export const analyzeSentiment = (text: string): SentimentType => {
  if (!text) return "neutral";

  const words = text.toLowerCase().split(/\W+/);
  let score = 0;

  for (const word of words) {
    if (positiveWords.has(word)) {
      score++;
    } else if (negativeWords.has(word)) {
      score--;
    }
  }

  if (score > 0) return "positive";
  if (score < 0) return "negative";
  return "neutral";
};
