"use client";

import { useState } from "react";

export default function CoachPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askCoach = () => {
  if (
    question.toLowerCase().includes("data scientist")
  ) {
    setAnswer(`
1. Learn Python
2. Learn Statistics
3. Learn Machine Learning
4. Build Data Science Projects
5. Learn SQL
    `);
  } else if (
    question.toLowerCase().includes("web")
  ) {
    setAnswer(`
1. Learn HTML
2. Learn CSS
3. Learn JavaScript
4. Learn React
5. Learn Node.js
    `);
  } else {
    setAnswer(`
1. Improve Programming Skills
2. Build Real Projects
3. Create Portfolio
4. Network with Professionals
5. Apply for Internships
    `);
  }
};
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        AI Career Coach
      </h1>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a career question..."
        className="w-full rounded-lg bg-slate-900 p-3 mb-4"
      />

      <button
        onClick={askCoach}
        className="rounded-lg bg-blue-600 px-6 py-3"
      >
        Ask AI Coach
      </button>

      {answer && (
        <div className="mt-6 rounded-lg bg-slate-900 p-6">
          <pre className="whitespace-pre-wrap">
            {answer}
          </pre>
        </div>
      )}
    </main>
  );
}