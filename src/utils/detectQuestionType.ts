export function detectQuestionType(
  rawAnswers: string[],
  optionLabels?: string[]
): "likert" | "difficulty" | "range" | "text" {

  const LIKERT = [
    "strongly agree",
    "agree",
    "neutral",
    "disagree",
    "strongly disagree",
  ];

  const DIFFICULTY = [
    "much too easy",
    "somewhat easy",
    "just right",
    "somewhat challenging",
    "too challenging",
  ];

  const RANGES = ["1-5", "5-10", "10-15", "15+"];

  // -----------------------------
  // 1️⃣ If grouped question → detect from header labels
  // -----------------------------
  if (optionLabels && optionLabels.length > 1) {
    const normalized = optionLabels.map(l =>
      l.toLowerCase().trim()
    );

    if (normalized.every(l => DIFFICULTY.includes(l))) {
      return "difficulty";
    }

    if (normalized.every(l => RANGES.includes(l))) {
      return "range";
    }
  }

  // -----------------------------
  // 2️⃣ Numeric Likert (Q01)
  // -----------------------------
  const cleaned = rawAnswers
    .map(a => String(a).trim())
    .filter(a =>
      a &&
      a !== "-" &&
      a !== "/" &&
      a.toLowerCase() !== "n/a"
    );

  if (cleaned.length === 0) return "text";

  const numericCount = cleaned.filter(a => {
    const num = Number(a);
    return !isNaN(num) && num >= 1 && num <= 5;
  }).length;

  if (numericCount > cleaned.length * 0.6) {
    return "likert";
  }

  // -----------------------------
  // 3️⃣ Default
  // -----------------------------
  return "text";
}