interface Props {
  answers: string[];
}

const blacklist = [
  "no",
  "No.",
  "none",
  "n/a",
  "idk",
  "i don't know",
  "i dont know",
  "/",
  "-",
  ".",
  "x",
  "na",
];

const cleanText = (s: string): boolean => {
  if (!s) return false;

  const lower = s.toLowerCase().trim();
  if (blacklist.includes(lower)) return false;
  if (lower.length < 2) return false;
  if (!/[a-z0-9]/i.test(lower)) return false;

  return true;
};

const detectTags = (text: string): string[] => {
  const t = text.toLowerCase();
  const tags: string[] = [];

  if (t.includes("assignment")) tags.push("Assignments");
  if (t.includes("lab") || t.includes("help")) tags.push("Guidance");
  if (t.includes("learn") || t.includes("new")) tags.push("Learning");
  if (t.includes("code") || t.includes("program")) tags.push("Programming");
  if (t.includes("practical")) tags.push("Practical");
  if (t.includes("discussion") || t.includes("group")) tags.push("Group Work");
  if (t.includes("freedom")) tags.push("Freedom");
  if (t.includes("slow")) tags.push("Pace");

  return tags;
};

export default function TextAnswers({ answers }: Props) {
  const filtered = answers.filter(cleanText);

  return (
    <div className="space-y-4">
      {filtered.length === 0 && (
        <p className="text-gray-500 italic">No comments.</p>
      )}

      {filtered.map((txt, i) => {
        const tags = detectTags(txt);

        return (
          <div
            key={i}
            className="bg-gray-50 p-4 rounded border border-gray-200"
          >
            <p>{txt}</p>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
