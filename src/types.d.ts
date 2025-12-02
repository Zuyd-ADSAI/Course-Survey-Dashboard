export type Question = {
  question: string;
  answers: string[];
  type: "likert" | "difficulty" | "range" | "text";
};