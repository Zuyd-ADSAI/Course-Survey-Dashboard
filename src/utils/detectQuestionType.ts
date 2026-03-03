export function detectQuestionType(
  rawAnswers: string[],
  optionLabels?: string[]
): "likert" | "difficulty" | "range" | "text" {

  const DIFFICULTY = [
    "much too easy",
    "somewhat easy",
    "just right",
    "somewhat challenging",
    "too challenging",
  ];

  const RANGES = ["1-5", "5-10", "10-15", "15+"];

  // -----------------------------
  // 1️⃣ Grouped questions → detect from header labels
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
  // 2️⃣ Likert numeric detection
  // -----------------------------
  const cleaned = rawAnswers
    .map(a => String(a).trim())
    .filter(a => a && a !== "-" && a !== "/" && a.toLowerCase() !== "n/a");

  if (cleaned.length > 0) {
    const allLikertNumbers = cleaned.every(a => {
      const num = Number(a);
      return !isNaN(num) && num >= 1 && num <= 5;
    });

    if (allLikertNumbers) {
      return "likert";
    }
  }

  // -----------------------------
  // 3️⃣ Default
  // -----------------------------
  return "text";
}