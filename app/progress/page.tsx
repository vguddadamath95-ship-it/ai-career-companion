"use client";

import { useState } from "react";

export default function ProgressPage() {
  const [tasks, setTasks] = useState([
    { name: "Python Basics", completed: true },
    { name: "Machine Learning", completed: false },
    { name: "Deep Learning", completed: false },
    { name: "AI Project", completed: false },
  ]);

  const toggleTask = (index: number) => {
    const updated = [...tasks];

    updated[index].completed =
      !updated[index].completed;

    setTasks(updated);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Progress Tracker
      </h1>

      <div className="space-y-4">
        {tasks.map((task, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-lg bg-slate-900 p-4"
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(index)}
            />

            <span>{task.name}</span>
          </div>
        ))}
      </div>
    </main>
  );
}