// Optimization: Use Sets for O(1) lookup and hoist them to avoid re-creation
const POSITIVE_WORDS = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"]);
const NEGATIVE_WORDS = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor"]);

export const analyzeSentiment = (text: string) => {
  // Optimization: Single pass over the words to count matches
  const words = text.toLowerCase().split(/\W+/);
  let posMatches = 0;
  let negMatches = 0;

  for (const word of words) {
    if (POSITIVE_WORDS.has(word)) {
      posMatches++;
    } else if (NEGATIVE_WORDS.has(word)) {
      negMatches++;
    }
  }

  return posMatches > negMatches ? "positive" : negMatches > posMatches ? "negative" : "neutral";
};
