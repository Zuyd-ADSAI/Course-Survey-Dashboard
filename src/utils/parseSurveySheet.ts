import * as XLSX from "xlsx";
import type { Question } from "../types";
import { detectQuestionType } from "./detectQuestionType";

export function parseSurveySheet(
  workbook: XLSX.WorkBook,
  fileName?: string
): { courseName: string; questions: Question[] } {
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json<any[]>(sheet, { header: 1 });

  if (!raw.length) {
    return { courseName: "Course Dashboard", questions: [] };
  }

  const headers = raw[0];
  const responseRows = raw.slice(1);

  const questionStartIndex = 9; // Skip A–I system columns

  const questions: Question[] = [];
  const seenGroupedQuestions = new Set<string>();

  headers.slice(questionStartIndex).forEach((header: string, index) => {
    if (!header) return;

    const colIndex = index + questionStartIndex;

    const [rawKey, optionLabel] = header.split("->");

    const questionCodeMatch = rawKey.match(/^Q(\d+)_/);
    const questionNumber = questionCodeMatch
      ? parseInt(questionCodeMatch[1], 10)
      : null;

    const cleanLabel = (text: string) =>
      text
        .replace(/^Q\d+_/, "")
        .replace(/_/g, " ")
        .trim();

    // ==========================
    // ✅ Q01 → each column separate (Likert numeric)
    // ==========================
    if (questionNumber === 1) {
      const questionText = optionLabel ?? cleanLabel(rawKey);

      const answers = responseRows.map((row) =>
        String(row[colIndex] ?? "").trim()
      );

      questions.push({
        question: questionText,
        answers,
        type: detectQuestionType(answers), // no option labels
      });

      return;
    }

    // ==========================
    // ✅ Grouped multi-column (Difficulty / Range)
    // ==========================
    const isGrouped = header.includes("->");

    // 🛑 Skip columns of already processed grouped questions
    if (isGrouped && seenGroupedQuestions.has(rawKey)) {
      return;
    }

    if (isGrouped) {
      const groupedColumns = headers
        .map((h, i) => ({ h, i }))
        .filter(({ h }) => h && h.startsWith(rawKey + "->"));

      if (groupedColumns.length > 1) {
        const optionLabels = groupedColumns.map(
          ({ h }) => h.split("->")[1]
        );

        const answers = responseRows.map((row) => {
          const selected = groupedColumns
            .map(({ h, i }) => {
              const option = h.split("->")[1];
              return Number(row[i]) === 1 ? option : null;
            })
            .filter(Boolean);

          return selected.join(", ");
        });

        questions.push({
          question: cleanLabel(rawKey),
          answers,
          type: detectQuestionType(answers, optionLabels),
        });

        seenGroupedQuestions.add(rawKey);
        return;
      }
    }

    // ==========================
    // ✅ Single column question (Text)
    // ==========================
    const answers = responseRows.map((row) =>
      String(row[colIndex] ?? "").trim()
    );

    questions.push({
      question: cleanLabel(rawKey),
      answers,
      type: detectQuestionType(answers), // no option labels
    });
  });

  const courseName = fileName
    ? fileName.replace(".xlsx", "").replace(/_/g, " ")
    : "Course Dashboard";

  return { courseName, questions };
}