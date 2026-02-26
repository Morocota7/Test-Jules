export const analyzeSentiment = (text: string) => {
  const keywords = text.toLowerCase().split(/\W+/);
  const positive = ["gracias", "excelente", "bueno", "genial", "encanta", "perfecto"];
  const negative = ["problema", "error", "mal", "queja", "roto", "lento", "peor"];

  const posMatches = keywords.filter(w => positive.includes(w)).length;
  const negMatches = keywords.filter(w => negative.includes(w)).length;

  return posMatches > negMatches ? "positive" : negMatches > posMatches ? "negative" : "neutral";
};
