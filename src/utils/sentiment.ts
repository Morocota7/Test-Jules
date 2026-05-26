
/**
 * Analyzes the sentiment of a given text.
 * Optimized with Set for O(1) keyword lookups and O(N) complexity overall.
 */
export const analyzeSentiment = (text: string) => {
  if (!text) return "neutral";

  const keywords = text.toLowerCase().split(/\W+/);
  const positive = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto", "maravilloso", "recomiendo"]);
  const negative = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor", "dañado", "defectuoso"]);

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
