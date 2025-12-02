import LikertChart from "./LikertChart";
import DifficultyChart from "./DifficultyChart";
import RangeChart from "./RangeChart";
import TextAnswers from "./TextAnswers";
import type { Question } from "../types";

export default function QuestionCard({
  question,
  answers,
  type,
}: Question) {
  const cleanQuestion = question
    .replace(/^Some general questions about the course\.?\s*/i, "")
    .replace(/\d+\s*$/, "")
    .replace(/^\s*([a-z])/, (_, f) => f.toUpperCase())
    .trim();

  return (
    <div className="bg-white p-6 shadow rounded-xl">
      <h2 className="text-2xl font-semibold mb-6">{cleanQuestion}</h2>

      {type === "likert" && <LikertChart answers={answers} />}
      {type === "difficulty" && <DifficultyChart answers={answers} />}
      {type === "range" && <RangeChart answers={answers} />}
      {type === "text" && <TextAnswers answers={answers} />}
    </div>
  );
}
