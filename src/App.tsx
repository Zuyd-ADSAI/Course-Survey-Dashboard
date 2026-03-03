import { useState } from "react";
import * as XLSX from "xlsx";
import type { Question } from "./types";
import QuestionCard from "./components/QuestionCard";
import { parseSurveySheet } from "./utils/parseSurveySheet";

export default function App() {
  const [courseName, setCourseName] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const buf = await file.arrayBuffer();
    const workbook = XLSX.read(buf);

    const { courseName, questions } = parseSurveySheet(
      workbook,
      file.name
    );

    setCourseName(courseName);
    setQuestions(questions);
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
