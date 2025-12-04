export function detectQuestionType(rawAnswers: string[]): 
  "likert" | "difficulty" | "range" | "text"
{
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

  // Filter meaningful answers
  const answers = rawAnswers
    .map(a => a.toLowerCase().trim())
    .filter(a =>
      a &&
      a !== "-" &&
      a !== "/" &&
      a !== "n/a" &&
      a !== "no" &&
      a !== "none"
    );

  if (answers.length === 0) return "text";

  // Likert detection
  const likertCount = answers.filter(a => 
    LIKERT.includes(a)
  ).length;

  if (likertCount > answers.length * 0.6) return "likert";

  // Difficulty detection
  const diffCount = answers.filter(a => 
    DIFFICULTY.includes(a)
  ).length;

  if (diffCount > answers.length * 0.6) return "difficulty";

  // Range detection
  const rangeCount = answers.filter(a =>
    RANGES.includes(a)
  ).length;

  if (rangeCount > answers.length * 0.8) return "range";

  // default
  return "text";
}
