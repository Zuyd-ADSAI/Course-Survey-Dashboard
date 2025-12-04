import { useState } from "react";
import * as XLSX from "xlsx";
import type { Question } from "./types";
import QuestionCard from "./components/QuestionCard";
import { detectQuestionType } from "./utils/detectQuestionType";

export default function App() {
  const [courseName, setCourseName] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const buf = await file.arrayBuffer();
    const workbook = XLSX.read(buf);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const raw = XLSX.utils.sheet_to_json<any[]>(sheet, { header: 1 });

    // Row 1 = course name
    setCourseName(raw[0][0] || "Course Dashboard");

    const questionHeaders = raw[1];
    const responseRows = raw.slice(2);

    // 🔥 Detect question types dynamically
    const parsed: Question[] = questionHeaders.map(
      (question: string, col: number) => {
        const answers = responseRows.map((r) =>
          String(r[col] ?? "").trim()
        );

        const type = detectQuestionType(answers);

        return { question, answers, type };
      }
    );

    setQuestions(parsed);
  };

  return (
    <div className="max-w-6xl mx-auto p-10 space-y-12">
      <header className="bg-white p-8 rounded-xl shadow text-center">
        <h1 className="text-4xl font-bold">{courseName}</h1>
        <p className="text-gray-600 mt-2">Course Survey Dashboard</p>
      </header>

      <div>
        <input
          type="file"
          accept=".xlsx"
          onChange={handleUpload}
          className="p-3 border rounded-lg bg-white shadow"
        />
      </div>

      <div className="space-y-12">
        {questions.map((q, idx) => (
          <QuestionCard key={idx} {...q} />
        ))}
      </div>
    </div>
  );
}
