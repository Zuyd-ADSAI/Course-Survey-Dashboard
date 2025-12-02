
# 📊 Course Survey Dashboard

A modern, interactive **React + TypeScript + Vite + TailwindCSS + D3.js** dashboard that visualizes student course evaluations from an uploaded **Excel (.xlsx)** file.

This dashboard processes survey responses and presents:

- Likert charts (Strongly Agree → Strongly Disagree)
- Difficulty scale charts (Too Easy ↔ Too Challenging)
- Range charts (1–5, 5–10, 10–15, 15+)
- Cleaned + enriched free-text responses with tagging
- Automatic question normalization and cleanup

Everything happens **locally in the browser** — no backend required.

---

## 🚀 Features

### 📁 Excel Upload.
- Upload any `.xlsx` file structured like your course evaluation.
- The file is **never stored** — only processed in browser memory.

### 🧠 Automatic Question Detection
The dashboard reads:
- **Row 1:** Course name  
- **Row 2:** Question headers  
- **Row 3+:** Student responses  

Column classification:

| Columns | Type |
|--------|------|
| A–I (0–8) | Likert scale |
| J (9) | Difficulty scale |
| K–L (10–11) | Ranges |
| M–P (12–15) | Free text |

### 📊 Interactive D3 Visualizations
- Animated bar charts  
- Intelligent color scales (good → bad or U-shaped difficulty scale)
- Smooth transitions  
- Clean Tailwind styling  

### 📝 Enriched Text Review Section
- Removes meaningless responses (`"no"`, `"idk"`, `/`, `-`, etc.)
- Adds keyword-based **topic tags**
- Clean, readable UI for comments

### ✨ Smart Question Cleanup
Automatically removes:
- Repeated prefixes  
- Trailing numbers  
- Excess whitespace  
- Ensures first letter is capitalized

---

## 🛠️ Tech Stack

- **React** (TypeScript)
- **Vite**
- **TailwindCSS 4**
- **D3.js**
- **xlsx** (Excel parser)

---

## 📦 Installation

```sh
npm install
npm run dev
```

App runs at:

👉 http://localhost:5173/

---

## 📥 Excel Format

| Row | Meaning |
|-----|---------|
| **1** | Course name |
| **2** | Question headers |
| **3+** | Student responses |

Your file is **processed only in memory** and removed automatically.

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── QuestionCard.tsx
│   ├── LikertChart.tsx
│   ├── DifficultyChart.tsx
│   ├── RangeChart.tsx
│   ├── TextAnswers.tsx
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🔧 Customization

You can modify:

- color scales  
- tag detection  
- text filters  
- question classification  
- chart types  

---

## 🔐 Privacy

- 100% client-side  
- No data is uploaded  
- Safe for student feedback  

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 🤝 Contributing

PRs and feature suggestions are welcome!
