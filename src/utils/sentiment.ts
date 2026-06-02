export const analyzeSentiment = (text: string) => {
  const words = text.toLowerCase().split(/\W+/);

  // Use Sets for O(1) lookups
  const positive = new Set(["gracias", "excelente", "bueno", "genial", "encanta", "perfecto", "maravilloso", "bien"]);
  const negative = new Set(["problema", "error", "mal", "queja", "roto", "lento", "peor", "dañado", "horrible"]);

  let posMatches = 0;
  let negMatches = 0;

  // Single pass through the words
  for (const word of words) {
    if (positive.has(word)) posMatches++;
    else if (negative.has(word)) negMatches++;
  }

  return posMatches > negMatches ? "positive" : negMatches > posMatches ? "negative" : "neutral";
};
