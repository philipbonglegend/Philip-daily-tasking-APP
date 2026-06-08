import React, { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Helper to format date: "6th June 2026, Monday 1:02pm"
  const formatDate = (date) => {
    const day = date.getDate();
    const suffix =
      ["st", "nd", "rd"][((((day + 90) % 100) - 10) % 10) - 1] || "th";
    const dateStr = `${day}${suffix} ${date.toLocaleString("default", {
      month: "long",
    })} ${date.getFullYear()}`;
    const timeStr =
      date.toLocaleString("default", { weekday: "long" }) +
      " " +
      date
        .toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
        .toLowerCase();
    return `${dateStr}, ${timeStr}`;
  };

  const addTask = () => {
    if (input) {
      setTasks([
        ...tasks,
        { text: input, completed: false, createdAt: new Date() },
      ]);
      setInput("");
    }
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    newTasks[index].doneAt = newTasks[index].completed ? new Date() : null;
    setTasks(newTasks);
  };

  const now = new Date();
  const startOfWeek = new Date();
  startOfWeek.setDate(now.getDate() - now.getDay() + 1);
  startOfWeek.setHours(0, 0, 0, 0);

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
      }}
    >
      <h1>Task Tracker - {formatDate(now)}</h1>

      <input
        style={{ width: "70%", padding: "8px" }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new job..."
      />
      <button style={{ marginLeft: "10px", padding: "8px" }} onClick={addTask}>
        Add
      </button>

      <h3>Outstanding Tasks</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks
          .filter((t) => !t.completed)
          .map((task, index) => (
            <li key={index} style={{ marginBottom: "10px" }}>
              {task.text}
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "#666",
                  marginLeft: "10px",
                }}
              >
                {formatDate(task.createdAt)}
              </span>
              <button
                style={{ marginLeft: "15px" }}
                onClick={() => toggleTask(tasks.indexOf(task))}
              >
                Done
              </button>
            </li>
          ))}
      </ul>

      <hr />
      <h3>Task DONE</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks
          .filter((t) => t.completed && t.doneAt >= startOfWeek)
          .map((task, index) => (
            <li key={index} style={{ color: "#888", marginBottom: "8px" }}>
              {task.text}
              <span style={{ fontSize: "0.65rem", marginLeft: "10px" }}>
                {formatDate(task.doneAt)}
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}
